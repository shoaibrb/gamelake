import type { GuideSet } from "./types";

const fr: GuideSet = {
  labels: { howToPlay: "Comment jouer", tips: "Astuces pour gagner", faq: "Questions fréquentes", controls: "Commandes", modes: "Modes de jeu" },
  games: {
    starbattle: {
      intro:
        "Jouez à Star Battle gratuitement : un casse-tête logique où chaque ligne, chaque colonne et chaque couleur contient exactement une étoile, sans que deux étoiles se touchent. Facile 6×6, Moyen 8×8, Difficile 10×10 et une grille du jour chaque jour, toutes solubles par la logique.",
      howTo: [
        "Placez une étoile dans chaque ligne, chaque colonne et chaque zone de couleur.",
        "Les étoiles ne se touchent jamais, même en diagonale.",
        "Touchez une case une fois pour un point (pas d'étoile ici) et deux fois pour une étoile ; glissez pour pointer une ligne.",
        "Quand la dernière étoile est posée sans enfreindre de règle, le vitrail s'illumine.",
      ],
      tips: [
        "Commencez par les plus petites zones : une couleur à peu de cases limite la place de son étoile.",
        "Chaque étoile élimine sa ligne, sa colonne, sa couleur et les huit cases autour : pointez-les tout de suite.",
        "Si deux couleurs ne tiennent que dans les deux mêmes lignes, aucune autre couleur ne peut y mettre son étoile.",
        "Bloqué ? Touchez Hops pour Apprends-moi : il montre l'étape suivante et explique pourquoi.",
      ],
      faq: [
        ["Qu'est-ce que Star Battle ?", "Un casse-tête logique sur une grille découpée en zones de couleur. On place des étoiles pour que chaque ligne, colonne et zone en ait une, sans qu'elles se touchent."],
        ["Est-ce le même que le jeu des reines ?", "Il suit les mêmes règles que les célèbres grilles de reines : une par ligne, colonne et zone, sans contact. Ici il porte son nom d'origine, Star Battle."],
        ["Faut-il deviner ?", "Non. Chaque grille a une seule solution, vérifiée par un solveur qui n'utilise que la logique."],
        ["Y a-t-il une grille du jour ?", "Oui. Une nouvelle grille 8×8 sort chaque jour à minuit, la même pour tous."],
        ["À quoi servent les points ?", "Un point marque une case où une étoile ne peut pas aller. Pointer les cases éliminées est le moyen le plus rapide de voir où va la prochaine étoile."],
      ],
    },
    wordhive: {
      intro:
        "Jouez à Ruche de mots gratuitement : sept lettres dans une alvéole, et vous formez autant de mots que possible, toujours avec la lettre dorée du centre. Une ruche du jour chaque jour et autant d'entraînements que vous voulez.",
      howTo: [
        "Touchez les lettres (ou tapez-les) pour former un mot de 4 lettres ou plus, puis Valider.",
        "Chaque mot contient la lettre dorée du centre ; les autres peuvent servir plusieurs fois.",
        "Un mot de 4 lettres vaut 1 point, les plus longs un point par lettre, et un mot avec les sept lettres rapporte 7 de plus.",
        "Montez de Nouvelle venue à Reine de la ruche. Abeille ouvrière termine la ruche, et vous pouvez continuer.",
      ],
      tips: [
        "Cherchez des fins fréquentes comme -ER, -ANT, -ION ou -EUR avec les lettres de la ruche.",
        "Mélangez les lettres extérieures : un nouvel ordre fait apparaître des mots.",
        "Visez tôt le mot qui utilise les sept lettres : c'est lui qui rapporte le plus.",
        "Touchez Hops pour Apprends-moi : il donne les deux premières lettres et la longueur d'un mot manquant.",
      ],
      faq: [
        ["Comment jouer à Ruche de mots ?", "Formez des mots avec les sept lettres de l'alvéole. Chaque mot fait au moins 4 lettres et contient la lettre du centre."],
        ["Est-ce comme le jeu Spelling Bee ?", "C'est la même idée que les jeux de lettres de type spelling bee : sept lettres, une lettre centrale obligatoire et des rangs selon le score."],
        ["Quels mots sont acceptés ?", "Les mots courants du dictionnaire. Les accents ne comptent pas ; noms propres, sigles et grossièretés sont exclus."],
        ["Est-ce gratuit ?", "Oui. Jouez gratuitement dans le navigateur, avec une nouvelle ruche chaque jour."],
        ["Qu'est-ce qu'un pangramme ?", "Un mot qui utilise les sept lettres de la ruche au moins une fois. Chaque ruche en contient au moins un, et il rapporte 7 points de bonus."],
      ],
    },
    tangram: {
      intro:
        "Jouez au tangram en ligne gratuitement : remplissez chaque forme avec les sept pièces classiques, deux grands triangles, un moyen, deux petits, un carré et un parallélogramme. Des centaines de formes, trois niveaux et un tangram du jour chaque jour.",
      howTo: [
        "Glissez les sept pièces du plateau dans la forme sombre.",
        "Touchez une pièce pour la tourner d'un huitième de tour ; Retourner inverse le parallélogramme.",
        "Les pièces s'aimantent aux coins quand elles sont proches.",
        "La forme est résolue quand elle est entièrement remplie sans rien qui dépasse.",
      ],
      tips: [
        "Placez d'abord les deux grands triangles : ils couvrent la moitié de chaque forme.",
        "Repérez les angles de 45° : seul un triangle ou le parallélogramme peut les remplir.",
        "Gardez le carré et les petits triangles pour les derniers trous.",
        "En Facile, les traits dans la forme montrent la place de chaque pièce.",
      ],
      faq: [
        ["Quelles sont les sept pièces du tangram ?", "Deux grands triangles, un triangle moyen, deux petits triangles, un carré et un parallélogramme, tous découpés dans un même carré."],
        ["Faut-il utiliser les sept pièces ?", "Oui. Chaque forme utilise les sept pièces, sans chevauchement."],
        ["Y a-t-il une seule solution ?", "Parfois plusieurs. Tout assemblage qui remplit exactement la forme compte."],
        ["Le tangram est-il bien pour les enfants ?", "Oui. Il développe le sens des formes et de l'espace, et le niveau Facile montre des traits d'aide."],
        ["Qu'est-ce qu'un tangram ?", "Un casse-tête chinois : un carré découpé en sept pièces plates qu'on assemble, sans les superposer, pour remplir une forme. GameLake propose plus de 500 formes et un tangram du jour identique pour tous."],
        ["Qu'est-ce qui change entre Facile, Moyen et Difficile ?", "Facile dessine les jointures dans la forme, Moyen les cache, et Difficile fait aussi tourner les pièces dans le plateau : à vous de trouver l'angle de chacune."],
      ],
    },
    spotdiff: {
      intro:
        "Joue gratuitement au Jeu des différences : deux images semblent identiques, mais quelques détails ont changé. Touche chaque différence sur l'une ou l'autre pour réussir le niveau. Les niveaux ne se répètent jamais et se jouent dans le style que tu portes : Pages de BD, Atelier aquarelle ou Diorama en pâte à modeler.",
      howTo: [
        "Passe d'une image à l'autre. Un objet peut manquer, changer de couleur ou de forme, être plus grand ou plus petit, déplacé, tourné dans l'autre sens, ou il peut y en avoir plus ou moins.",
        "Touche la différence sur l'une des images. Un cercle la marque sur les deux et les points sous les images comptent celles qui restent.",
        "Une touche ratée ajoute 5 secondes : regarde avant de toucher. Trouve-les toutes pour finir le niveau.",
        "Facile a 5 grandes différences, Normal 7 et Difficile 9 plus petites et plus fines. Le défi du jour est une image Normal pour tous, un essai par jour.",
      ],
      tips: [
        "Travaille par bandes : compare le haut des deux images, puis le milieu, puis le bas, un objet à la fois.",
        "Vérifie d'abord les couleurs, puis compte (livres, fleurs, bougies), puis regarde de quel côté les choses sont tournées.",
        "En Difficile, cherche les petits changements : une couleur voisine, un objet un peu plus petit, un livre en moins.",
        "Bloqué ? Touche Hops : il entoure la zone où se cache une différence. Cette partie n'entre pas au classement.",
      ],
      faq: [
        ["Comment jouer au jeu des différences ?", "Compare deux images presque identiques et touche chaque endroit où elles diffèrent. Trouve-les toutes pour finir ; une touche ratée ajoute 5 secondes."],
        ["Combien y a-t-il de différences ?", "5 en Facile, 7 en Normal et 9 en Difficile. L'image du jour en a 7."],
        ["Les niveaux se répètent-ils ?", "Non. Chaque niveau a sa scène et ses différences : le niveau 12 est le même pour tous, mais jamais le même que le 13."],
        ["Comment débloquer les autres styles ?", "Pages de BD est gratuit. L'Atelier aquarelle s'ouvre au niveau 10 et le Diorama en pâte à modeler au niveau 20 ; choisis-les sur la carte de départ ou dans Profil › Récompenses."],
        ["Peut-on jouer entre amis ?", "Oui. En ligne, 2 à 4 joueurs partagent une image : le premier qui touche une différence la gagne, et une touche ratée te gèle 2 secondes. Celui qui en trouve le plus gagne."],
      ],
    },
    hidden: {"intro": "Jouez aux objets cachés gratuitement en ligne : une image pleine de choses et une liste d'objets à trouver. Zoomez, fouillez les étagères et sous les tables, et touchez chaque objet quand vous le voyez. Les niveaux ne se répètent jamais et se jouent dans trois styles à débloquer.", "howTo": ["Choisissez la difficulté : Facile cache 6 objets, Normal 8 et Difficile 10, plus petits et mieux cachés.", "Regardez la liste, puis cherchez dans l'image. Pincez ou utilisez la molette pour zoomer, faites glisser pour vous déplacer ; la mini-carte montre où vous êtes.", "Touchez un objet quand vous le voyez. Il est rayé de la liste et entouré dans l'image.", "Une erreur ajoute 5 secondes à votre temps. Trouvez tout pour finir le niveau."], "tips": ["Parcourez chaque étagère, comptoir et sol de gauche à droite au lieu de regarder partout à la fois.", "Cherchez la forme, pas la couleur : les objets peuvent être de n'importe quelle couleur.", "Un objet peut se cacher derrière un autre : s'il est à moitié couvert, le haut dépasse presque toujours.", "Bloqué ? Touchez Hops : il entoure la zone où se trouve un objet, et le niveau devient un entraînement."], "faq": [["Ce jeu d'objets cachés est-il gratuit ?", "Oui. Tous les niveaux, l'image du jour et le jeu en ligne sont gratuits, sans téléchargement."], ["Les niveaux se répètent-ils ?", "Non. Chaque niveau est construit dans l'un des 30 décors, avec un autre désordre et d'autres objets à trouver."], ["Puis-je jouer avec des amis ?", "Oui. En ligne, 2 à 4 personnes cherchent dans la même image ; le premier qui touche un objet le gagne, et une erreur vous gèle 2 secondes."], ["Comment débloquer les autres styles ?", "Le Cabinet de curiosités et le Marché aux autocollants sont gratuits dès le départ ; les Dessins au crayon s'ouvrent au niveau 20."]]},
    applegame: {
      intro:
        "Jouez gratuitement au Jeu des Pommes : tracez un cadre sur des pommes dont les nombres font exactement 10 et elles sortent de la caisse. Vous avez 2 minutes pour en cueillir le plus possible, dans une caisse de 170.",
      howTo: [
        "Appuyez sur la caisse et glissez pour tracer un cadre. Chaque pomme dont le centre est dans le cadre compte.",
        "Si les nombres du cadre font exactement 10, les pommes sortent et chacune rapporte un point. Tout autre total ne fait rien.",
        "Un cadre peut contenir deux pommes ou dix : 1 + 9, 2 + 3 + 5 et 1 + 1 + 2 + 2 + 4 marchent. Les cases vides ne comptent pas.",
        "Classique dure 2 minutes. Détente n'a pas de chrono et s'arrête quand plus aucun cadre ne fait 10. Le défi du jour est la même caisse pour tous, avec des pommes dorées qui comptent double.",
      ],
      tips: [
        "Les grands cadres avec beaucoup de petits nombres rapportent le plus : prenez-les tant que les petits nombres sont encore voisins.",
        "Gardez les paires faciles (9 + 1, 8 + 2) pour plus tard ; elles bloquent rarement quoi que ce soit.",
        "Retirer des pommes ouvre des trous, et un cadre peut enjamber un trou pour réunir des pommes éloignées.",
        "Touchez Hops pour Apprends-moi : il entoure un cadre qui fait 10 et lit l'addition.",
      ],
      faq: [
        ["Comment jouer au jeu des pommes ?", "Tracez un cadre sur des pommes pour que leurs nombres fassent exactement 10. Ces pommes disparaissent et chacune rapporte un point. Faites-en le plus possible en 2 minutes."],
        ["Quel est un bon score ?", "60 pommes donnent une étoile, 90 deux et 120 trois. Vider toute la caisse est très rare."],
        ["Un cadre peut-il passer sur des cases vides ?", "Oui. Seules les pommes encore dans le cadre sont additionnées : un cadre peut enjamber des trous."],
        ["Puis-je jouer contre un ami ?", "Oui. Défiez un ami en ligne : vous avez la même caisse, et celui qui cueille le plus de pommes en 2 minutes gagne."],
      ],
    },
    reaction: {
      intro:
        "Testez votre temps de réaction gratuitement : attendez que l'écran passe du rouge au vert, puis touchez le plus vite possible. Après cinq essais, vous obtenez votre temps de réaction moyen en millisecondes. La plupart des gens se situent entre 200 et 300 ms.",
      howTo: [
        "Touchez pour commencer. L'écran devient rouge : ne bougez pas et attendez.",
        "Après une attente au hasard, il passe au vert. Touchez (ou appuyez sur une touche) dès que vous le voyez.",
        "Si vous touchez alors qu'il est encore rouge, l'essai compte comme trop tôt. Cinq essais font un test, et votre moyenne est le résultat.",
        "Choisissez le test au départ : Vue (rouge puis vert), Son (touchez quand vous entendez un bip) ou Visée (touchez une cible qui apparaît n'importe où à l'écran).",
      ],
      tips: [
        "Regardez le centre de l'écran, pas votre doigt, et gardez le doigt juste au-dessus de la vitre.",
        "N'essayez pas de deviner l'instant : l'attente change à chaque fois et toucher trop tôt coûte l'essai.",
        "Un ordinateur avec souris ou clavier est en général quelques millisecondes plus rapide qu'un écran tactile.",
        "Pour la plupart des gens, l'ouïe est plus rapide que la vue. Essayez les deux et comparez.",
      ],
      faq: [
        ["Quel est un bon temps de réaction ?", "Au test Vue, moins de 200 ms est très rapide, 200 à 250 ms est rapide, et la plupart des gens ont une moyenne entre 250 et 300 ms."],
        ["Pourquoi mon temps change-t-il d'un essai à l'autre ?", "L'attention, la fatigue et l'appareil jouent tous un rôle. C'est pour cela que le test prend la moyenne de cinq essais et non le meilleur."],
        ["Mon téléphone change-t-il le résultat ?", "Un peu. Les écrans et les dalles tactiles ajoutent quelques millisecondes. Comparez vos temps sur le même appareil."],
        ["Puis-je affronter un ami ?", "Oui. Défiez un ami en ligne : vous recevez tous les deux les cinq mêmes signaux au même moment, et les touches les plus rapides gagnent."],
      ],
    },
    wordtiles: {
      intro:
        "Joue gratuitement au Jeu de Lettres : le grand classique des jeux de mots sur plateau, où tu formes des mots croisés avec sept lettres. Pose tes lettres sur une seule ligne pour rejoindre les mots déjà sur le plateau, vise les cases colorées pour doubler ou tripler une lettre ou le mot entier, et place tes sept lettres d'un coup pour 50 points de bonus. Joue contre Hops en Facile, Normal ou Difficile, passe le téléphone à deux en gardant les lettres cachées, ou joue en ligne de 2 à 4 avec un lien. Chaque mot est vérifié dans le dictionnaire de la langue de la page, et le sac est mélangé une seule fois au départ, de la même façon pour tous.",
      howTo: [
        "Choisis le niveau de Hops, 2 joueurs sur un appareil ou En ligne, puis appuie sur Jouer. Tu reçois sept lettres ; le premier mot passe par l'étoile du centre.",
        "Fais glisser les lettres du chevalet vers le plateau, ou touche une lettre puis une case. Touche une lettre posée pour la reprendre. Les lettres d'un coup vont sur une ligne ou une colonne, sans trou.",
        "Le bouton Jouer affiche ce que vaut le coup. Appuie : chaque nouveau mot est vérifié et compté, et ton chevalet se remplit depuis le sac.",
        "Bloqué ? Change quelques lettres (tant qu'il en reste au moins sept dans le sac) ou passe. Quand le sac est vide et que quelqu'un pose sa dernière lettre, la partie s'arrête et le meilleur score gagne.",
      ],
      tips: [
        "Bleu clair double la lettre, bleu foncé la triple, rose clair double le mot et rose vif le triple. Pose ta lettre la plus chère sur une case lettre qui forme deux mots.",
        "Les petits mots collés le long d'un autre comptent deux fois : chaque lettre forme aussi un petit mot croisé.",
        "Garde un chevalet équilibré : environ trois voyelles et quatre consonnes. Change tôt un chevalet plein de lettres en double.",
        "N'ouvre pas une case mot triple au joueur suivant. Si ton coup en laisse une à portée, cherche un endroit plus calme.",
        "Poser les sept lettres rapporte 50 points de plus : garde des lettres courantes comme E, S et R pour viser un mot de sept lettres.",
      ],
      faq: [
        ["Comment jouer au Jeu de Lettres ?", "Chacun son tour, forme des mots sur un plateau de 15 × 15 avec les sept lettres de ton chevalet. Les lettres se posent sur une ligne et rejoignent les mots déjà posés, le premier mot passe par l'étoile du centre et chaque mot doit être dans le dictionnaire. Les cases colorées multiplient les points, et le meilleur score gagne."],
        ["À quoi sert le joker ?", "Il y a deux jokers dans le sac. Un joker devient la lettre que tu choisis en le posant, mais il vaut 0 point."],
        ["Quand la partie se termine-t-elle ?", "Quand le sac est vide et qu'un joueur pose sa dernière lettre : il gagne les points restés sur les chevalets des autres, qui les perdent. Elle s'arrête aussi après six tours de suite sans points."],
        ["Quels mots sont acceptés ?", "Ceux de la liste de mots de la langue de la page : mots courants et leurs formes habituelles, d'au moins deux lettres. Pas de noms propres, d'abréviations ni de gros mots."],
        ["Peut-on jouer en ligne avec des amis ?", "Oui. Appuie sur En ligne sur la carte de départ pour créer une table et partager le lien, ou utilise la partie rapide. De 2 à 4 personnes, 90 secondes par tour ; si le temps s'écoule tu passes, et Hops prend les places libres."],
        ["Est-ce gratuit ?", "Oui, gratuit sur téléphone et ordinateur, sans compte ni téléchargement."],
      ],
    },
    wordchain: {
      intro:
        "Joue gratuitement à la chaîne de mots : dis un mot qui commence par la dernière lettre du mot précédent, sans répétition et en moins de 15 secondes. Affronte Hops en Facile, Normal ou Difficile, passe le téléphone entre 2 et 4 joueurs ou tente le défi du jour : le même mot de départ pour tous et 60 secondes pour faire la plus longue chaîne.",
      howTo: [
        "Choisis le niveau de Hops, ou le nombre de joueurs sur le même appareil, et appuie sur Jouer.",
        "Tape un mot qui commence par la lettre en rouge à la fin du dernier mot, puis appuie sur Entrée.",
        "Hops (ou le joueur suivant) répond avec un mot qui commence par ta dernière lettre, et ainsi de suite.",
        "Temps écoulé, abandon ou adversaire sans mot : la chaîne s'arrête. Les mots longs donnent de plus grands sceaux.",
      ],
      tips: [
        "Termine sur des lettres par lesquelles peu de mots commencent, comme x ou z. Hops n'a lui aussi que 15 secondes.",
        "Garde quelques mots sûrs en tête pour les lettres courantes comme e et s, pour ne jamais sécher.",
        "Les mots longs rapportent plus, mais un mot court qui finit sur une lettre difficile peut gagner la partie.",
        "En Difficile, Hops peut jouer un mot piège que presque rien ne suit. Pense à l'endroit où ton mot le laisse.",
      ],
      faq: [
        ["Quels mots sont permis ?", "Les mots du dictionnaire du jeu d'au moins trois lettres. Les noms propres et les répétitions ne comptent pas."],
        ["Les accents comptent-ils ?", "Non. é compte comme e : après « café », un mot commençant par e est valable."],
        ["Qu'est-ce qu'un mot piège ?", "Un mot qu'aucun mot du dictionnaire ne peut suivre. En Facile et Normal il est refusé pour que la partie reste équitable ; en Difficile on peut le jouer."],
        ["Y a-t-il un défi du jour ?", "Oui. Chaque jour, tout le monde a le même mot de départ et tu enchaînes seul pendant 60 secondes. Tes points vont au classement du jour."],
        ["Peut-on jouer à la chaîne de mots en ligne avec des amis ?", "Oui. Appuie sur En ligne sur la carte de départ pour créer une table et envoyer le lien à tes amis, ou utilise Partie rapide pour jouer avec quelqu’un qui joue dans ta langue. De 2 à 4 personnes jouent chacune leur tour ; si ton temps est écoulé ou si tu abandonnes, tu es éliminé, et le dernier en jeu gagne. Hops prend les places vides."],
      ],
    },
    arrowwords: {
      intro:
        "Joue gratuitement aux mots fléchés en ligne : les définitions sont dans la grille, et chaque case définition montre d'une flèche le mot qu'elle définit, à l'horizontale ou à la verticale. Choisis la force 1, 2 ou 3 (grilles de 9, 11 et 13 cases), fais la grille du jour, la même pour tout le monde, ou défie un ami : vous recevez la même grille, et le premier qui la remplit sans faute gagne. Sans compte, sans téléchargement, sur téléphone comme sur ordinateur.",
      howTo: [
        "Touche une case bleue (une définition) ou n'importe quelle case blanche pour choisir un mot. La flèche indique où le mot commence et dans quel sens il va : → horizontal, ↓ vertical.",
        "Tape la réponse au clavier. Les cases du mot passent en jaune et le curseur avance tout seul après chaque lettre.",
        "Touche de nouveau la même case, ou appuie sur Espace, pour passer du mot horizontal au mot vertical qui s'y croisent. Tab passe au mot suivant.",
        "Remplis toutes les cases. Quand la grille est pleine, le jeu la vérifie : les lettres fausses sont barrées en rouge, et une grille sans faute est terminée.",
      ],
      tips: [
        "Commence par les petits mots : les réponses de deux ou trois lettres donnent des lettres aux mots plus longs qui les croisent.",
        "Les mots fléchés écrivent sans accents ni cédille : ÉTÉ s'écrit ETE et GARÇON s'écrit GARCON.",
        "Sur ordinateur, Vérifier la grille barre les lettres fausses sans rien révéler. Sers-t'en avant d'être complètement bloqué.",
        "Toujours bloqué ? Touche le visage de Hops : il écrit une bonne lettre, mais la grille compte alors comme un entraînement.",
      ],
      faq: [
        ["Comment jouer aux mots fléchés ?", "Choisis une définition, suis sa flèche et écris le mot dans les cases qu'elle désigne. Les mots se croisent comme dans des mots croisés, donc chaque réponse aide à trouver les autres. Remplis toutes les cases sans faute pour finir la grille."],
        ["Quelle est la différence entre mots fléchés et mots croisés ?", "Dans les mots croisés, les définitions sont dans une liste numérotée à côté de la grille. Dans les mots fléchés, elles sont dans la grille elle-même, et une flèche montre le mot de chacune."],
        ["Que veut dire force 1, force 2 ou force 3 ?", "C'est la difficulté de la grille. Ici, la force 1 est une grille de 9 × 9 avec une douzaine de mots, la force 2 une grille de 11 × 11 et la force 3 une grille de 13 × 13 avec environ 25 mots."],
        ["Les mots fléchés sont-ils gratuits ?", "Oui. Toutes les grilles sont gratuites, sans compte ni téléchargement, sur téléphone et sur ordinateur."],
        ["Y a-t-il une grille du jour ?", "Oui. Chaque jour, tout le monde reçoit la même grille de 9 × 9. Tu as un seul essai, et la finir garde ta série de jours."],
      ],
    },
    guessfootballer: {
      intro:
        "Joue gratuitement à Devine le Footballeur : chaque jour, un joueur mystère t'attend dans une fiche de recruteur et tu as 8 essais pour le trouver. Chaque nom tenté donne cinq indices : pays, ligue, club, poste et année de naissance. Vert c'est pareil, orange c'est proche, et les flèches disent s'il est plus jeune ou plus vieux. Un nouveau joueur chaque jour pour tout le monde, un mode illimité pour continuer, et JOUER UN MATCH t'oppose à un adversaire qui cherche le même joueur : le moins d'essais gagne.",
      howTo: [
        "Tape le nom d'un footballeur et choisis-le dans la liste. Seuls les joueurs des clubs de Premier League, LaLiga, Serie A, Bundesliga et Ligue 1 sont dans la fiche.",
        "Lis les cinq cases. Vert avec ✓ : identique. Orange : proche (même confédération, né à 2 ans près, ou un club où le mystère a joué).",
        "La case de l'année a une flèche : vers le haut, le mystère est né plus tard ; vers le bas, plus tôt.",
        "Tu as 8 essais. Hops donne deux indices par jour : le numéro de maillot, puis la première lettre du nom sur le maillot.",
      ],
      tips: [
        "Commence par un joueur connu d'une grande ligue : un seul essai peut donner la ligue, le poste et l'âge.",
        "Quand la ligue est verte, essaie des joueurs de clubs différents de cette ligue et regarde la case club : orange veut dire qu'il y a joué.",
        "Le poste est juste ou faux : choisis des essais qui testent aussi le poste dont tu doutes.",
        "En match, le temps ne compte qu'à égalité d'essais : réfléchis avant chaque nom.",
      ],
      faq: [
        ["Comment jouer à Devine le Footballeur ?", "Tape un footballeur des cinq grands championnats européens et le jeu montre à quel point il est proche du joueur mystère : pays, ligue, club, poste et année de naissance. Trouve-le en 8 essais."],
        ["D'où vient la liste des joueurs ?", "De Wikidata, la base de connaissances libre : plus de 2 000 joueurs avec un club actuel dans les cinq grandes ligues."],
        ["C'est gratuit ?", "Oui, sur téléphone et ordinateur, sans téléchargement. JOUER UN MATCH trouve un adversaire en quelques secondes."],
      ],
    },
    footballbingo: {
      intro:
        "Joue au Bingo Foot gratuitement : toutes les 7 secondes, une vignette de footballeur sort et tu la colles sur une page d'album de 16 cases. Chaque case demande quelque chose : un club où il a joué, son pays, le championnat où il joue aujourd'hui, son poste, la décennie de sa naissance ou un trophée comme la Coupe du monde ou la Ligue des champions. Remplis la page avant de perdre tes 3 vies. Chaque jour, une nouvelle page pour tout le monde, et JOUER UN MATCH t'oppose à un adversaire avec la même page et le même paquet.",
      howTo: [
        "Ouvre le paquet. Le panneau LED montre la vignette appelée, son chrono de 7 secondes et combien des 24 vignettes sont sorties.",
        "Glisse la vignette sur une case où elle va, ou touche la case. Un club compte s'il y joue ou y a joué ; le championnat est celui d'aujourd'hui.",
        "Une mauvaise case déchire une de tes 3 vies. Trop lent, la vignette retourne au fond du paquet ; la deuxième fois, elle disparaît.",
        "Deux échanges renvoient une vignette tout de suite. Chaque bonne vignette d'affilée fait monter ta série jusqu'à x5.",
      ],
      tips: [
        "Remplis d'abord les cases difficiles : un petit club ou un trophée vont à peu de joueurs.",
        "Chaque case a au moins un joueur à elle dans le paquet.",
        "Une mauvaise case n'arrête pas le chrono : dans le doute, un échange coûte moins qu'une vie.",
      ],
      faq: [
        ["Comment jouer au bingo foot ?", "Toutes les 7 secondes, un footballeur sort et tu le colles sur une case qui lui va : club, pays, championnat, poste, décennie ou trophée. Remplis les 16 cases avant de perdre 3 vies."],
        ["Y a-t-il un nouveau bingo chaque jour ?", "Oui. La page du jour est la même pour tous et tu as un essai."],
      ],
    },
    goalkeeper: {
      intro:
        "Joue gratuitement à Gardien de but en ligne : tu gardes la cage sous les projecteurs par une nuit de pluie et une file de tireurs vient te défier l'un après l'autre. Chacun prend son élan à sa façon, et l'élan est ton meilleur indice : un long élan, c'est la puissance ; un élan lent, un tir placé ou un piqué ; une course en biais enroule le ballon vers l'extérieur. Plonge, capte, ramasse un ballon au ras du sol ou détourne en corner une frappe en pleine lucarne. Trois buts et ta partie s'arrête. JOUER te trouve un adversaire qui garde sa cage face aux mêmes tirs : celui qui arrête le plus gagne.",
      howTo: [
        "Sur mobile, tiens-le à l'horizontale et glisse du gardien vers l'endroit où part le ballon : plus le geste est long, plus il s'étire. Une touche brève le fait rester grand pour un tir sur lui.",
        "Sur ordinateur, appuie sur les flèches ou Z Q S D (deux ensemble pour un coin, par exemple haut et gauche), clique sur le point du but à couvrir ou appuie sur Espace pour rester grand.",
        "Tu peux te décider avant la frappe : il choisit son côté et part au moment où le tireur frappe. Si tu attends la frappe, il part tout de suite, un peu plus vite quand le ballon est déjà proche, mais pas au-delà.",
        "Deux gants sur le ballon le gardent : prise, prise en plongeon ou ballon ramassé au sol. Un seul gant ou le bout des doigts le repousse. Repousser à côté du poteau ou au-dessus de la barre reste un arrêt.",
        "Chaque arrêt vaut 100 points ; un ballon capté ajoute 30, un arrêt du bout des doigts 50 et un arrêt dans la lucarne 50. Les arrêts d'affilée font monter le multiplicateur de série jusqu'à cinq fois.",
      ],
      tips: [
        "Regarde les hanches du tireur dans les derniers pas. Elles indiquent presque toujours où part le ballon, mais celles du Filou mentent : contre lui, attends la frappe.",
        "Les tirs à ras de terre près du poteau sont les plus durs à atteindre. Contre le Renard, descends tôt plutôt que tard.",
        "Les tirs de loin flottent et plongent à la fin. Ne plonge pas dès que tu vois le ballon : laisse-lui un instant.",
        "Un ballon que tu ne peux pas capter vaut mieux repoussé sur le côté que remis au centre. Vise un peu à l'extérieur de sa trajectoire.",
        "L'Arrêt du jour compte quinze tirs, les mêmes pour tout le monde. Hops peut montrer où chaque tir franchit la ligne, mais ta partie devient alors un entraînement.",
      ],
      faq: [
        ["Comment jouer au jeu de gardien de but ?", "Glisse (sur mobile) ou utilise les flèches ou un clic (sur ordinateur) pour plonger vers l'endroit où part le tir, et touche ou appuie sur Espace pour rester grand. Arrête le plus de tirs d'affilée possible ; trois buts mettent fin à la partie."],
        ["Y a-t-il un nouveau défi de gardien chaque jour ?", "Oui. L'Arrêt du jour donne à tout le monde les mêmes quinze tirs, une fois par jour, et tes points vont au classement du jour."],
        ["Contre qui je joue ?", "JOUER te trouve un adversaire qui affronte exactement les mêmes tirs que toi ; celui qui fait le plus d'arrêts gagne et le résultat compte au classement en ligne. Jouer avec un ami te donne un code à envoyer à quelqu'un que tu connais."],
        ["C'est gratuit ?", "Oui. Gardien de but est gratuit sur mobile et ordinateur, sans téléchargement ni inscription pour jouer."],
      ],
    },
    footballquiz: {
      intro:
        "Joue au Quiz Foot gratuitement : une séance de tirs au but où chaque tir est une question sur les footballeurs. Les quatre réponses sont dans les coins du but ; la bonne, c'est but, une mauvaise, le gardien l'arrête. Les questions portent sur les clubs d'un joueur, sa sélection, son championnat actuel, son poste, l'âge, les effectifs et les vainqueurs de la Coupe du monde ou de la Ligue des champions. Tire les dix penaltys du jour ou joue un match : cinq tirs chacun, puis mort subite.",
      howTo: [
        "Lis la question et touche la réponse dans le coin où tu veux tirer. Sur ordinateur, appuie aussi sur 1 à 4.",
        "Tu as 8 secondes par tir. Bonne réponse, c'est but ; mauvaise ou aucune, c'est arrêté.",
        "En match, chacun son tour. Sur le tir de l'adversaire, réponds juste avant lui et tu l'arrêtes.",
        "Après cinq tirs chacun, le plus de buts gagne ; à égalité, mort subite.",
      ],
      tips: [
        "Les questions de club comptent tous les clubs où il a joué.",
        "Le championnat, c'est celui où il joue aujourd'hui.",
        "Sur le tir de l'adversaire, la vitesse fait tout.",
      ],
      faq: [
        ["Comment marche la séance de tirs au but du quiz ?", "Chaque penalty est une question à quatre réponses dans les coins. Bonne réponse, c'est but ; mauvaise, c'est arrêté."],
        ["Y a-t-il un nouveau quiz chaque jour ?", "Oui, dix tirs identiques pour tous, un essai par jour."],
      ],
    },
    gkquiz: {
      intro:
        "Joue gratuitement au quiz de culture générale : dix questions par jour de sciences, histoire, géographie, arts et livres, sport, nature, cuisine et espace. Chaque question a quatre réponses et 15 secondes ; une bonne réponse rapporte 100 points et jusqu'à 50 de plus pour la vitesse, et après chacune une anecdote s'affiche. Le quiz du jour est le même pour tout le monde et change à minuit, les parties d'entraînement sont toujours ouvertes et JOUER UN MATCH t'oppose à un adversaire sur les mêmes dix questions.",
      howTo: [
        "Lis la question et touche l'une des quatre réponses avant la fin du temps. Sur ordinateur, tu peux aussi appuyer sur 1 à 4.",
        "Une bonne réponse rapporte 100 points et jusqu'à 50 de plus pour la vitesse. Une mauvaise réponse ou pas de réponse ne rapporte rien.",
        "Après chaque réponse, la bonne passe au vert et une anecdote s'affiche. Touche Suivante pour continuer.",
        "Une fois par jour, Hops peut barrer deux mauvaises réponses dans le quiz du jour ou une partie d'entraînement. Une bonne réponse avec son aide rapporte moitié moins.",
      ],
      tips: [
        "Réponds dès que tu es sûr : le bonus de vitesse baisse chaque seconde et ça compte sur dix questions.",
        "Lis les quatre réponses avant de toucher. Les mauvaises ont l'air justes, comme un pays voisin ou un peintre de la même époque.",
        "Garde l'aide de Hops pour un thème difficile : tu ne l'as qu'une fois par jour.",
        "L'index sur ordinateur (ou la carte de fin sur mobile) montre les thèmes réussis. Entraîne-toi sur ceux que tu as ratés.",
      ],
      faq: [
        ["Comment marche le quiz de culture générale ?", "Chaque jour, dix questions de huit thèmes, avec quatre réponses et 15 secondes pour choisir. Une bonne réponse vaut 100 points plus jusqu'à 50 pour la vitesse, donc le maximum est 1 500."],
        ["Y a-t-il un nouveau quiz chaque jour ?", "Oui. Les dix questions du jour sont les mêmes pour tous et changent à minuit. Les 200 questions passent dans un nouvel ordre à chaque tour, tu ne reverras donc pas la même avant des semaines."],
        ["Peut-on jouer avec un ami ?", "Oui. Jouer avec un ami te donne un code et un lien ; vous avez les mêmes dix questions, même dans deux langues différentes, et le plus de points gagne."],
        ["Qui écrit les questions ?", "Elles sont écrites pour GameLake et vérifiées dans des ouvrages de référence, avec une anecdote pour chaque réponse. Chaque question existe dans les douze langues du site."],
      ],
    },
    footballgrid: {
      intro:
        "Joue gratuitement à Football Grid : un morpion foot où chaque case est une question. Chaque ligne et chaque colonne est un pays, un club ou un exploit comme gagner la Coupe du monde, et tu dois trouver un footballeur qui colle aux deux. Une nouvelle grille sort chaque jour pour tout le monde, plus tes réponses sont rares plus ton score est bon, et JOUER UN MATCH t'oppose à un adversaire en 1 contre 1 où trois cases alignées gagnent.",
      howTo: [
        "Touche une case vide. Les écussons en haut de la colonne et au début de la ligne disent ce qu'il faut : un club à ses couleurs, le drapeau d'un pays ou un trophée.",
        "Tape un nom et choisis-le dans la liste. Il compte s'il a joué au club (à n'importe quel moment de sa carrière), représente le pays ou a gagné le trophée.",
        "La grille du jour donne douze essais pour neuf cases : un mauvais nom coûte un essai et chaque joueur ne sert qu'une fois.",
        "JOUER UN MATCH trouve un adversaire. Vous jouez chacun votre tour : touche une case libre et nomme un joueur pour la prendre. Un mauvais nom ou 20 secondes de silence passent le tour, et trois cases alignées (ou le plus de cases) gagnent.",
      ],
      tips: [
        "Commence par la case que tu connais le mieux. Chaque case remplie ouvre la grille et garde des essais pour les difficiles.",
        "Pense aux joueurs qui ont beaucoup bougé : un attaquant globe-trotteur peut coller à deux clubs à la fois.",
        "La rareté, c'est la part des joueurs qui ont choisi le même nom. Une star est sûre ; un oublié rapporte plus.",
        "En match, la case du milieu est dans quatre lignes : prends-la tôt, et bloque la case dont ton adversaire a besoin avant de viser la tienne.",
      ],
      faq: [
        ["Comment jouer au morpion foot ?", "Chaque case est au croisement d'une ligne et d'une colonne. Trouve un footballeur qui colle aux deux, par exemple un Brésilien passé par le Real Madrid. Dans la grille du jour tu remplis les neuf cases ; en match, deux joueurs prennent des cases à tour de rôle et trois alignées gagnent."],
        ["D'où vient la liste des joueurs ?", "De Wikidata et des listes de vainqueurs de la Coupe du monde et de la Ligue des champions de Wikipédia : plus de 23 000 footballeurs passés par les 48 plus grands clubs."],
        ["Que veut dire le pourcentage ?", "Il montre combien de joueurs du jour ont choisi ce footballeur pour cette case. 5 % ou moins, c'est rare, et ta rareté additionne toutes les cases (100 pour une case ratée) : plus c'est bas, mieux c'est."],
        ["C'est gratuit, et qui est mon adversaire ?", "C'est gratuit sur mobile et ordinateur, sans téléchargement. JOUER UN MATCH te trouve un adversaire en quelques secondes et Jouer avec un ami te donne un code à envoyer."],
      ],
    },
    colorlines: {
      intro:
        "Joue gratuitement à Lignes de couleurs : déplace des boules de verre sur un plateau de 9 × 9 et aligne cinq boules ou plus d'une même couleur en ligne, en colonne ou en diagonale pour les effacer et marquer des points. Chaque coup qui n'efface rien fait entrer trois nouvelles boules, et le plateau se remplit peu à peu. Choisis Facile, Normal ou Difficile, joue le plateau du jour ou défie un ami sur 75 coups avec les mêmes boules.",
      howTo: [
        "Touche une boule pour la soulever, puis une case vide. Elle n'y va que si un chemin de cases vides relie les deux (haut, bas, gauche ou droite).",
        "Aligne cinq boules ou plus de la même couleur en ligne, en colonne ou en diagonale : elles disparaissent et rapportent des points.",
        "Si ton coup n'efface rien, les trois boules de la file tombent sur des cases vides au hasard.",
        "La partie s'arrête quand le plateau est plein. Facile utilise cinq couleurs, Normal six et Difficile sept.",
      ],
      tips: [
        "Garde le centre libre : les boules coincées dans les coins bougent mal.",
        "Prépare deux ou trois lignes à la fois, à une ou deux boules du but.",
        "Regarde les trois suivantes avant de jouer et garde de la place pour la couleur qui arrive.",
        "Bloqué ? Touche le visage de Hops : il montre un bon coup, mais la partie compte comme un entraînement.",
      ],
      faq: [
        ["Comment jouer à Lignes de couleurs ?", "À chaque tour, déplace une boule vers une case vide qu'elle peut atteindre. Cinq boules ou plus d'une couleur alignées disparaissent et rapportent des points. Sans effacement, trois boules entrent ; la partie finit quand le plateau est plein."],
        ["Combien de points par ligne ?", "Cinq boules rapportent 10 points, six 12, sept 16, huit 22 et neuf 30."],
        ["Est-ce gratuit ?", "Oui, gratuit sur téléphone et ordinateur, sans compte ni téléchargement."],
        ["Comment marche le défi ?", "Toi et un ami recevez les mêmes boules aux mêmes endroits. Chacun joue 75 coups et le meilleur score gagne."],
      ],
    },
    colorbynumber: {
      intro:
        "Joue au coloriage magique gratuitement en ligne : choisis une couleur, colorie chaque case qui porte son numéro et regarde le dessin apparaître. 25 dessins créés pour GameLake en trois tailles, un nouveau dessin chaque jour et un mode pour colorier le même dessin avec jusqu'à quatre amis.",
      howTo: [
        "Choisis une taille sur la carte de départ (20, 32 ou 48 cases de côté) et un dessin dans la galerie, ou appuie sur Commencer à colorier.",
        "Touche une couleur. Ses cases s'éclairent d'une teinte douce pour que tu les trouves.",
        "Touche une case avec ce numéro pour la colorier, ou glisse sur toute une zone. Seules les cases au bon numéro prennent la couleur.",
        "Quand une couleur est finie, la suivante est choisie pour toi. Colorie toutes les cases pour finir le dessin.",
      ],
      tips: [
        "Glisse le long des rangées : un seul geste colorie toutes les bonnes cases sous ton doigt et saute les autres.",
        "Pince, utilise la molette ou les touches + et - pour zoomer sur les grands dessins de 48 × 48 ; les touches 1 à 9 choisissent les couleurs.",
        "Il te manque les dernières cases ? Touche Hops : il montre la plus proche et l'amène à l'écran.",
        "Ta progression est gardée sur chaque dessin : tu peux en laisser un à moitié et y revenir plus tard.",
      ],
      faq: [
        ["Comment fonctionne le coloriage magique ?", "Chaque case du dessin porte un numéro, et chaque numéro correspond à une couleur de la liste. Choisis une couleur, colorie toutes ses cases, et le dessin apparaît au fil des couleurs."],
        ["C'est gratuit ?", "Oui. Tous les dessins et toutes les tailles sont gratuits, sans compte ni téléchargement, sur téléphone ou ordinateur."],
        ["Puis-je colorier avec des amis ?", "Oui. Choisis Colorier ensemble, envoie le lien, et jusqu'à quatre personnes colorient le même dessin en même temps, chacune avec un pinceau et un curseur que les autres voient. Hops colorie aux places vides."],
        ["Y a-t-il un dessin du jour ?", "Oui. Tout le monde reçoit le même dessin chaque jour en taille Normal. Termine-le pour garder ta série quotidienne."],
      ],
    },
    stop: {
      intro:
        "Joue au Petit Bac en ligne gratuitement : une lettre, huit catégories et une course pour tout remplir. Écris un pays, une ville, un animal et plus encore qui commencent par la lettre, puis appuie sur STOP avant les autres. Contre Hops en Facile, Normal ou Difficile, avec la lettre du jour ou en ligne de 2 à 8 amis.",
      howTo: [
        "Choisis le niveau de Hops et appuie sur Jouer. Une lettre apparaît sur la tuile dorée.",
        "Écris une réponse par catégorie qui commence par cette lettre. La coche verte indique qu'elle commence bien.",
        "Quand les huit sont remplies, appuie sur STOP. Les autres ont trois secondes pour finir leur mot.",
        "Puis on compare : une réponse que personne d'autre n'a vaut 10, une réponse partagée 5, une case vide ou fausse 0. Une partie se joue en cinq lettres.",
      ],
      tips: [
        "Remplis d'abord les catégories faciles (prénoms, pays, animaux), puis reviens aux plus dures.",
        "Les réponses originales rapportent double : Malte bat Maroc si tout le monde écrit Maroc.",
        "Surveille les autres : si quelqu'un approche des huit, mieux vaut écrire quelque chose partout que chercher le mot parfait.",
        "Couleurs et objets de la maison sont courts pour certaines lettres. Les nuances comptent : mauve, moutarde, marron.",
      ],
      faq: [
        ["Comment jouer au Petit Bac ?", "On tire une lettre et chacun écrit un mot par catégorie qui commence par elle : pays, ville, animal, prénom… Le premier qui a tout rempli dit STOP, et les réponses uniques rapportent le plus."],
        ["Le Petit Bac en ligne est-il gratuit ?", "Oui, entièrement, sans inscription ni téléchargement. Une feuille et un crayon ne sont plus nécessaires."],
        ["Et si ma réponse n'est pas acceptée ?", "Hops vérifie les réponses dans son carnet. Si la tienne existe mais n'y est pas, touche Je la compte : elle rapporte des points et la partie devient un entraînement pour garder le classement juste."],
        ["Peut-on jouer en ligne entre amis ?", "Oui. Touche En ligne sur la carte de départ et envoie le lien. De 2 à 8 joueurs reçoivent la même lettre, personne ne voit les mots des autres avant la fin et chacun peut barrer une réponse douteuse. Hops prend les places libres."],
        ["Y a-t-il un défi du jour ?", "Oui. Chaque jour, tout le monde a la même lettre et les mêmes catégories, avec 90 secondes pour les remplir. Tes points vont au classement du jour."],
      ],
    },
    yutnori: {
      intro:
        "Joue gratuitement au Yut Nori en ligne, le jeu de plateau coréen du Nouvel An lunaire (Seollal). Lance quatre bâtons de bois, fais avancer tes quatre pions sur le plateau de 29 cases et ramène-les tous avant les autres. Affronte Hops en Facile, Normal ou Difficile, joue à 2 à 4 sur un même appareil ou avec des amis en ligne.",
      howTo: [
        "Appuie sur Lancer les bâtons. Les faces plates tournées vers le haut donnent le coup : Do 1, Gae 2, Geol 3, Yut 4 (les quatre) et Mo 5 (aucune). Si seul le bâton marqué tombe à plat, c'est Back-do : une case en arrière.",
        "Yut et Mo font rejouer, un tour peut donc garder plusieurs lancers. Utilise-les dans l'ordre que tu veux : choisis un lancer, puis touche le pion. Sur téléphone, le premier toucher montre où il arrive, le second le déplace.",
        "Arrive sur un pion adverse pour le renvoyer au départ et rejoue. Arrive sur un de tes pions pour les empiler : ils avancent ensemble ensuite.",
        "Arrête-toi pile sur un coin et ce pion prendra le raccourci par le centre. Dépasse le coin de départ et le pion est rentré. Le premier à rentrer ses quatre pions gagne.",
      ],
      tips: [
        "S'arrêter sur le premier coin (5 cases) est le meilleur coup : la diagonale par le centre raccourcit le tour de 20 cases à 11.",
        "Les piles vont vite mais sont risquées : une capture renvoie tous leurs pions au départ.",
        "Garde Back-do pour un pion juste après le départ : une case en arrière le place sur le coin de départ, à un pas de la maison.",
        "Avec plusieurs lancers en réserve, utilise le grand pour atteindre un coin et garde les petits pour capturer.",
      ],
      faq: [
        ["Combien de pions a chaque joueur ?", "Quatre. Ils attendent à côté du plateau jusqu'à ce qu'un lancer les fasse entrer."],
        ["Qu'est-ce que Back-do ?", "Quand seul le bâton marqué tombe face plate en haut : un pion recule d'une case. Sans pion sur le plateau, rien ne se passe."],
        ["Puis-je jouer avec des amis ?", "Oui. Jusqu'à quatre joueurs à tour de rôle sur un appareil, ou en ligne : invite des amis ou lance une partie rapide, Hops prend les places libres."],
        ["Est-ce équitable ?", "Chaque lancer est aléatoire. En ligne, c'est la table qui lance les bâtons, donc personne ne choisit son lancer."],
      ],
    },
    shogi: {
      intro:
        "Jouez au shogi gratuitement en ligne, les échecs japonais. Chaque camp a un roi, deux ors, deux argents, deux cavaliers, deux lances, une tour, un fou et neuf pions sur un plateau de 9 sur 9. Ce qui le rend unique : les pièces prises changent de camp et peuvent être reparachutées sur le plateau. Jouez contre Hops en Facile, Normal ou Difficile, à deux sur un appareil ou avec un ami en ligne.",
      howTo: [
        "Choisissez le niveau de Hops et appuyez sur Jouer. Vous êtes sente (▲) et commencez par le bas.",
        "Touchez une de vos pièces : les cases vertes montrent où elle peut aller. Touchez-en une pour jouer.",
        "Les pièces prises vont sur votre support (komadai). À votre tour, touchez-en une puis une case vide pour la parachuter.",
        "Quand une pièce entre, joue ou sort des trois dernières rangées, vous pouvez la promouvoir : le plateau vous le demande. Pions, lances et cavaliers qui n'auraient plus de coup doivent se promouvoir.",
        "Matez le roi pour gagner. Interdit de laisser son roi en échec, d'avoir deux pions non promus sur une colonne ou de mater en parachutant un pion.",
      ],
      tips: [
        "Construisez un château : mettez votre roi d'un côté, derrière ors et argents, avant d'attaquer.",
        "La tour et le fou sont vos pièces les plus fortes ; promus, ils deviennent dragon et cheval-dragon, qui avancent aussi d'une case dans toutes les directions.",
        "Une pièce en réserve vaut souvent plus qu'une pièce sur le plateau : elle tombe exactement là où ça fait mal.",
        "Utilisez Indice pour apprendre : Hops montre un bon coup et explique pourquoi. Annuler reprend votre dernier coup.",
      ],
      faq: [
        ["En quoi le shogi diffère-t-il des échecs ?", "Les pièces prises reviennent dans votre camp, la plupart se promeuvent dans les trois dernières rangées, et il n'y a ni roque ni pat : sans coup légal, on a perdu."],
        ["À quoi sert la promotion ?", "Pion, lance, cavalier et argent se déplacent comme un or une fois promus. La tour gagne un pas en diagonale (dragon), le fou un pas en ligne (cheval-dragon). L'or et le roi ne se promeuvent pas."],
        ["Qu'est-ce que le nifu ?", "Vous ne pouvez pas avoir deux pions non promus sur la même colonne : impossible de parachuter un pion là où vous en avez déjà un."],
        ["Et si la même position revient ?", "Quatre fois la même position, c'est le sennichite, une nulle, sauf si un camp a donné échec à chaque coup : ce camp perd."],
      ],
    },
    go: {
      intro:
        "Jouez au go gratuitement en ligne, l'ancien jeu de territoire. Deux joueurs posent tour à tour des pierres noires et blanches sur les intersections ; les pierres ne bougent jamais, mais un groupe sans point vide à côté est capturé. Celui qui entoure le plus de goban gagne. Jouez en 9×9, 13×13 ou 19×19 contre Hops en Facile, Normal ou Difficile, à deux sur un appareil ou avec un ami en ligne.",
      howTo: [
        "Choisissez la taille du goban et le niveau de Hops, puis appuyez sur Jouer. Vous avez Noir et commencez.",
        "Touchez une intersection pour poser une pierre (sur téléphone, le premier toucher la montre et le second la pose).",
        "Les points vides autour d'un groupe sont ses libertés. Occupez la dernière et le groupe est capturé : ses pierres vont dans votre bol comme prisonniers.",
        "Vous ne pouvez pas jouer une pierre sans liberté sauf si elle capture, ni reprendre aussitôt une pierre seule (ko) : jouez d'abord ailleurs.",
        "Quand il ne reste rien de gros, passez. Deux passes de suite terminent la partie : territoire et prisonniers comptent, et Blanc reçoit 6,5 points de komi pour jouer en second.",
      ],
      tips: [
        "Commencez par les coins, puis les bords : c'est là que les pierres font du territoire au moindre effort.",
        "Gardez vos groupes reliés et laissez à chacun la place de deux yeux séparés : un groupe à deux yeux ne peut jamais être capturé.",
        "Avant d'attaquer, comptez les libertés. Le camp qui en a le plus gagne en général la course aux libertés.",
        "Utilisez l'indice pour apprendre : Hops marque un bon point et explique pourquoi. Annuler reprend votre dernier coup. Commencez en 9×9.",
      ],
      faq: [
        ["Comment gagne-t-on au go ?", "Avec le plus de points à la fin : les points vides entourés par vos pierres (territoire) plus les pierres capturées. Blanc ajoute 6,5 points de komi, donc pas d'égalité."],
        ["Qu'est-ce que le ko ?", "Quand une pierre seule en capture une seule et pourrait être reprise aussitôt, l'adversaire doit d'abord jouer ailleurs. La partie ne peut ainsi pas tourner en rond."],
        ["Sur quel goban commencer ?", "Le 9×9 dure une dizaine de minutes et apprend vite les règles. Le 13×13 est l'étape suivante, et le 19×19 est le grand goban des tournois."],
        ["Comment compte-t-on les pierres mortes ?", "Quand les deux joueurs passent, GameLake compte le goban : les pierres qui ne peuvent pas s'échapper sont retirées comme prisonniers et leurs points comptent comme territoire. L'écran de fin montre le territoire de chacun."],
      ],
    },
    janggi: {
      intro:
        "Joue gratuitement au Janggi en ligne, les échecs coréens. Chaque camp a un général dans un palais, deux gardes, deux éléphants, deux chevaux, deux chars, deux canons et cinq soldats sur un plateau de 9 sur 10 points. Coince le général adverse avant que le tien tombe. Affronte Hops en Facile, Normal ou Difficile, joue à deux sur un appareil ou avec un ami en ligne.",
      howTo: [
        "Choisis le niveau de Hops et ta disposition (de quel côté partent chevaux et éléphants), puis appuie sur Jouer. Le vert (Cho) commence.",
        "Touche une de tes pièces : les points montrent où elle peut aller, un anneau marque ce que tu peux prendre. Touche un point pour jouer.",
        "Le général et les gardes restent dans le palais et avancent d'un point sur ses lignes, diagonales comprises. Le char va en ligne aussi loin qu'il veut. Le canon doit sauter exactement une pièce, jamais un autre canon.",
        "Le cheval fait un pas droit et un en diagonale ; l'éléphant un droit et deux en diagonale. Une pièce sur le chemin les bloque. Les soldats vont en avant ou sur le côté.",
        "L'échec et mat gagne. Hors échec, tu peux passer. Si les généraux se font face sur une colonne libre, le coup suivant doit rompre ça, sinon la partie se joue aux points.",
      ],
      tips: [
        "Les chars sont tes pièces les plus fortes : ouvre leurs colonnes tôt et amène-les au centre.",
        "Le canon a besoin d'un écran. Garde une pièce devant lui pour attaquer, et retire l'écran quand un canon adverse te vise.",
        "Surveille les diagonales du palais : chars, canons et soldats s'en servent pour entrer.",
        "Échange des pièces quand tu mènes aux points ; le rouge (Han) part avec 1,5 point d'avance pour jouer en second.",
      ],
      faq: [
        ["Le Janggi, c'est comme les échecs chinois ?", "Ils ont un ancêtre commun et presque les mêmes pièces, mais le Janggi n'a pas de fleuve, le canon saute toujours pour bouger, les éléphants vont plus loin et le général part du centre du palais."],
        ["Combien valent les pièces ?", "Char 13, canon 7, cheval 5, éléphant 3, garde 3, soldat 2. Le rouge ajoute 1,5 pour jouer en second, donc pas d'égalité."],
        ["Puis-je passer mon tour ?", "Oui, si tu n'es pas en échec. Si les deux camps passent à la suite, la partie se joue aux points."],
        ["C'est quoi le bikjang ?", "Quand les deux généraux se font face sur une colonne sans rien entre eux. L'autre camp doit rompre ça au coup suivant ; sinon, la partie se joue aux points."],
      ],
    },
    lanternnight: {
      intro:
        "Joue gratuitement à Lantern Night : un jeu idle clicker de réactions en chaîne, dans une ville de canaux en 3D un soir de fête. La ville commence dans le noir, avec quelques lanternes en papier sur une corde et une lanterne sur poteau sur le quai. Touche une lanterne et sa lueur allume toutes les lanternes à sa portée ; elles allument leurs voisines et la flamme court. Chaque lanterne allumée rapporte de la lumière, et chacune dans une chaîne rapporte un peu plus que la précédente : une touche bien placée vaut plus que cent touches rapides. Dépense la lumière en lanternes, en portée et en allumeurs qui continuent pendant ton absence. Les longues chaînes envoient des lanternes au ciel et, quand le ciel est plein, la fête part dans une nouvelle ville. Sans téléchargement.",
      howTo: [
        "Appuie sur Jouer et touche une lanterne. Sa lueur allume ses voisines, qui allument les suivantes : la longueur de la chaîne s'affiche au-dessus de la ville.",
        "Ouvre l'onglet Lanternes en bas et achète des lanternes en papier. Chacune s'ajoute sur les cordes à côté des autres, et les chaînes s'allongent. Lanternes sur poteau, lumières du pont, lanternes flottantes, lanternes cerf-volant et grande lanterne s'ouvrent à mesure que tu gagnes de la lumière.",
        "Une lanterne allumée brûle quelques secondes, s'éteint et peut être rallumée. Une lanterne encore allumée transmet la flamme, mais ne rapporte rien.",
        "L'onglet Ville améliore toutes les lanternes : Lueur plus longue porte plus loin, Papier plus clair multiplie la lumière, Flamme lente les garde allumées et Tambour de fête fait rapporter plus aux longues chaînes.",
        "L'onglet Aides embauche des allumeurs. Ils allument une lanterne toutes les quelques secondes et continuent à mi-vitesse jusqu'à huit heures pendant ton absence.",
        "Les chaînes de 40 lanternes ou plus envoient une lanterne au ciel et rapportent un quart de plus. Quand le ciel est plein, touche Prochaine fête et choisis la ville suivante.",
      ],
      tips: [
        "Si deux groupes de lanternes ne se relient pas, un niveau de Lueur plus longue suffit souvent à en faire une seule grande chaîne.",
        "Attends que les lanternes s'éteignent avant de toucher à nouveau : un groupe allumé ne rapporte rien.",
        "Embauche vite un allumeur : même un seul garde la ville productive.",
        "Les lanternes cerf-volant portent trois fois plus loin et font passer la chaîne sur l'autre rive.",
        "Bloqué ? Touche Hops : Teach me entoure la lanterne qui lance la plus longue chaîne ou l'achat qui se rembourse le plus vite.",
      ],
      faq: [
        ["Qu'est-ce qu'un jeu idle clicker ?", "Un jeu où l'on commence par toucher, puis où l'on dépense ses gains dans des choses qui rapportent toutes seules, si bien qu'il avance même en ton absence. Dans Lantern Night, la monnaie est la lumière."],
        ["Comment marchent les chaînes ?", "Chaque lanterne a une portée. Une lanterne allumée allume toutes les lanternes éteintes à sa portée, l'une après l'autre, et chacune rapporte un peu plus que la précédente."],
        ["Que garde-t-on quand la fête change de ville ?", "Un bonus durable de 50 % de lumière par fête terminée, ton carnet des lanternes et tes records. Lumière, lanternes et améliorations repartent de zéro dans une ville au tracé différent."],
        ["Qu'est-ce que le carnet des lanternes ?", "Les chaînes de 20 lanternes ou plus trouvent parfois un modèle. Il y en a 30, et chacun ajoute 3 % de lumière pour de bon."],
        ["Le jeu continue-t-il quand je le ferme ?", "Oui, si tu as des allumeurs : ils allument des lanternes à mi-vitesse jusqu'à huit heures (plus avec Longue nuit)."],
        ["Puis-je jouer contre un ami ?", "Oui. Défie un ami vous donne la même ville pendant trois minutes ; celui qui gagne le plus de lumière l'emporte."],
      ],
    },
    candycounter: {
      intro:
        "Joue gratuitement à Candy Counter : un jeu idle clicker dans une boutique de bonbons. Tu commences avec une petite échoppe et un comptoir vide. Touche le comptoir pour tirer du sucre, dépense-le en machines à bonbons qui font du sucre toutes seules, et fais grandir l'échoppe en boutique, en magasin de bonbons, en confiserie et enfin en palais des douceurs. Chaque machine a son parfum, et deux machines côte à côte font un mélange : fraise à côté de citron donne une limonade rose, chocolat à côté de menthe donne du chocolat menthe. Fais glisser les machines le long du comptoir pour trouver les 21 mélanges, sers les commandes, lance le coup de feu, puis ouvre une boutique dans une plus grande ville avec des étoiles de sucre qui restent pour de bon. Rien à télécharger, et les machines continuent de travailler pendant ton absence.",
      howTo: [
        "Appuie sur Jouer et touche le comptoir : chaque touche tire du sucre. Espace ou Entrée au clavier font pareil.",
        "Ouvre l'onglet Machines en bas et achète le crochet à caramel. Il fait du sucre chaque seconde. L'acheter encore monte son niveau ; tous les 25 niveaux, il double.",
        "Chaque étape de la boutique a de la place pour plus de machines : deux à l'échoppe, quatre à la boutique, cinq au magasin de bonbons et sept à la confiserie.",
        "Deux machines voisines font un mélange et produisent toutes les deux plus. Fais glisser une machine à gauche ou à droite pour changer ses voisines. Les étiquettes du comptoir montrent chaque mélange et combien il multiplie.",
        "La première fois que deux parfums sont côte à côte, le mélange entre dans le livre de recettes : +4 % de sucre pour de bon, dans toutes les boutiques que tu ouvriras.",
        "De temps en temps, un client demande un mélange. Place ces deux parfums côte à côte et touche Servir avant la fin de la barre.",
        "Le coup de feu se remplit pendant que tu joues. Lance-le pour cinq fois plus de sucre pendant 30 secondes. Au palais des douceurs, tu peux ouvrir une boutique dans une plus grande ville et gagner des étoiles de sucre (+50 % de sucre chacune, pour de bon).",
      ],
      tips: [
        "Place ta plus grosse machine entre les deux parfums qui se marient le mieux avec elle : chaque machine compte les mélanges de ses deux côtés.",
        "Orange au chocolat et chocolat menthe sont les mélanges les plus forts. La vanille va bien avec presque tout.",
        "Essaie de nouvelles paires tôt. Chaque mélange du livre de recettes donne +4 % de sucre pour de bon, même si tu sépares ensuite les machines.",
        "Garde le coup de feu pour juste après un gros achat, quand tes machines produisent le plus.",
        "Les commandes paient bien : quand une arrive, déplace une machine, sers, puis remets-la si tu veux.",
        "Bloqué ? Touche Hops : Teach me montre la machine à déplacer et où, la commande à servir ou l'achat qui se rembourse le plus vite.",
      ],
      faq: [
        ["C'est quoi, un jeu idle clicker ?", "Un jeu où tu commences par toucher l'écran, puis tu dépenses ce que tu gagnes en choses qui continuent de rapporter toutes seules, si bien qu'il avance même quand tu n'es pas là. Dans Candy Counter, l'argent, c'est le sucre, et ce que tu construis, c'est une boutique de bonbons."],
        ["Comment marchent les mélanges ?", "Chaque machine a un parfum. Deux machines côte à côte sur le comptoir font un mélange, et elles produisent toutes les deux plus : de ×1,25 pour un mélange doux jusqu'à ×2 pour l'orange au chocolat ou le chocolat menthe. Une machine au milieu compte les mélanges de ses deux côtés."],
        ["Combien y a-t-il de mélanges ?", "21 : toutes les paires des sept parfums (fraise, citron, orange, myrtille, vanille, chocolat et menthe). Le livre de recettes montre ceux que tu as trouvés."],
        ["Qu'est-ce que je garde en ouvrant une nouvelle boutique ?", "Les étoiles de sucre, le livre de recettes et les améliorations. Le sucre et les machines repartent de zéro, et la nouvelle boutique grandit plus vite."],
        ["Le jeu continue-t-il quand je le ferme ?", "Oui. À ton retour, tes machines ont fait du sucre à mi-vitesse pendant jusqu'à huit heures (plus avec les Sacs de sucre)."],
        ["Où ma progression est-elle sauvegardée ?", "Dans ce navigateur toutes les quelques secondes, et sur ton compte GameLake si tu en as un, pour continuer sur un autre appareil."],
        ["Le jeu est-il le même pour tout le monde ?", "Oui. Les prix, les commandes et le coup de feu suivent des règles fixes ; rien ne change selon combien ou combien de fois tu joues."],
      ],
    },
    starseed: {
      intro:
        "Jouez gratuitement à Starseed : un jeu idle clicker dans un système stellaire en 3D plus vrai que nature. Vous commencez en petite naine rouge. Touchez n'importe où et votre étoile attire de la poussière d'étoile ; dépensez-la en mondes qui en extraient tout seuls, et regardez votre étoile devenir étoile jaune, étoile blanche puis géante bleue. Glissez les orbites des mondes jusqu'à la résonance pour qu'ils se multiplient entre eux, touchez l'étoile quand ils s'alignent pour une éruption ×10, attrapez des comètes pour des bonus et devenez supernova pour repartir d'une étoile plus grande avec des graines d'étoile qui restent pour toujours. Les planètes portent les vraies cartes de Mars, de la Terre, de Saturne, de Jupiter et de Neptune. Sans téléchargement, et vos mondes continuent de travailler pendant votre absence.",
      howTo: [
        "Appuyez sur Jouer et touchez n'importe où dans le système : chaque touche attire de la poussière d'étoile vers votre étoile. Espace ou Entrée sur un clavier font pareil.",
        "Ouvrez l'onglet Mondes dans la barre du bas et achetez un monde rocheux. Il extrait de la poussière d'étoile chaque seconde. Les mondes de glace, à anneaux, lointains, océans et les géantes gazeuses s'ouvrent à mesure que l'étoile grandit. Une lune double le monde autour duquel elle tourne.",
        "Glissez un monde vers l'intérieur ou l'extérieur. Quand deux orbites voisines se calent en 2 : 1 ou 3 : 2, l'orbite devient dorée et tout ce que vous produisez est multiplié. Le panneau Résonance montre chaque paire.",
        "Les mondes accordés s'alignent toutes les 90 secondes. Touchez l'étoile au bon moment pour une éruption ×10 (×3 si vous êtes un peu en avance ou en retard).",
        "Touchez les comètes quand elles traversent le système : chacune rapporte un paquet de poussière d'étoile et parfois un bonus.",
        "L'onglet Étoile améliore l'étoile elle-même : des touches plus fortes, une couronne qui touche pour vous, plus de comètes, une résonance plus forte et un temps d'absence plus long.",
        "À 500B de masse, votre géante bleue peut devenir supernova. Vous gagnez des graines d'étoile (+50 % de poussière chacune, pour toujours) et repartez d'un nouveau système plus rapide.",
      ],
      tips: [
        "Accordez tôt. Deux mondes en 2 : 1 rendent déjà tout 1,5 fois plus fort, et chaque nouvelle paire multiplie encore.",
        "Toutes les paires ne tiennent pas en 2 : 1 : la place est limitée. En mélangeant 2 : 1 et 3 : 2, les six mondes tiennent accordés.",
        "Gardez un œil sur l'horloge d'alignement en haut à droite et le doigt prêt : une éruption parfaite multiplie tout par dix pendant 15 secondes.",
        "Les lunes coûtent peu pour ce qu'elles font. Achetez-en une dès qu'un monde pèse lourd dans votre production.",
        "Gardez vos bonus pour le bon moment : une Éruption solaire juste après un gros achat, Orbites verrouillées pendant que vous réorganisez vos mondes.",
        "Attendre un peu au-delà de 500B donne plus de graines. Plus de graines rendent le système suivant bien plus rapide.",
        "Vous ne savez plus quoi faire ? Touchez Hops : Apprends-moi montre la comète à attraper, l'orbite à glisser ou l'achat le plus vite rentabilisé.",
      ],
      faq: [
        ["Qu'est-ce qu'un jeu idle clicker ?", "Un jeu où l'on commence par toucher, puis où l'on dépense ses gains en choses qui continuent de rapporter toutes seules, si bien que le jeu avance pendant votre absence. Dans Starseed, la monnaie est la poussière d'étoile et ce que vous construisez est un système stellaire."],
        ["Qu'est-ce que la résonance orbitale ?", "Dans les vrais systèmes, des planètes voisines tournent souvent selon des rapports simples, comme Neptune et Pluton en 3 : 2. Dans Starseed, deux mondes dont les orbites se calent en 2 : 1 ou 3 : 2 multiplient toute votre poussière d'étoile."],
        ["Que garde-t-on après une supernova ?", "Vos graines d'étoile, la vie trouvée par vos mondes océans, vos bonus et les améliorations de l'étoile. Les mondes et la poussière repartent de zéro, et le nouveau système grandit plus vite."],
        ["Le jeu continue-t-il quand je le ferme ?", "Oui. À votre retour, vos mondes ont extrait à mi-vitesse pendant jusqu'à huit heures (plus avec Longue nuit)."],
        ["Les planètes sont-elles réelles ?", "La Terre, oui : elle utilise les cartes Blue Marble et Black Marble de la NASA, éclairées par votre étoile. Les autres mondes ont été créés pour GameLake, d'après Mars, Saturne, Jupiter, Neptune, une planète naine glacée et la Lune."],
        ["Où ma progression est-elle enregistrée ?", "Dans ce navigateur toutes les quelques secondes, et sur votre compte GameLake si vous en avez un, pour continuer sur un autre appareil."],
        ["Le jeu est-il le même pour tout le monde ?", "Oui. Les prix, les comètes et les alignements suivent des règles fixes ; rien ne change selon combien ou à quelle fréquence vous jouez."],
      ],
    },
    puddle: {
      intro:
        "Joue gratuitement à De la Flaque à la Mer : un jeu idle clicker dans une vallée 3D réaliste. Touche le nuage pour faire pleuvoir sur une petite flaque, dépense les gouttes en bruine, ruisseaux, rivières et cascades qui pleuvent toutes seules, et regarde l'eau devenir mare, lac, grand lac puis mer. Chaque goutte reste dans la vallée : dépenser ne fait jamais baisser l'eau, et la caméra recule à chaque fois qu'elle grandit. Sans téléchargement, et la vallée continue de pleuvoir pendant ton absence.",
      howTo: [
        "Appuie sur Jouer puis touche le nuage (ou n'importe où dans la vallée). Chaque toucher fait pleuvoir des gouttes ; au clavier, Espace ou Entrée font pareil.",
        "Dans l'onglet Pluie, achète de la pluie qui tombe toute seule : bruine et rosée d'abord, puis ruisseaux, sources, rivières, cascades, fonte des glaciers, moussons et marées à mesure que l'eau grandit.",
        "Fais aussi grandir le nuage : chaque niveau rend chaque toucher plus fort.",
        "Dans l'onglet Vallée, achète des choses pour la vallée : pierres, roseaux, ponton, canards, barque et plus. Chacune apparaît dans la vallée et renforce toute la pluie.",
        "Quand le bouton d'orage est chargé, appuie dessus (ou S) pour 30 secondes de pluie cinq fois plus forte.",
        "L'échelle à gauche montre flaque, mare, lac, grand lac et mer. Zoome avec + et −, la molette ou deux doigts.",
      ],
      tips: [
        "Achète tôt et souvent : la pluie qui tombe toute seule fait grandir l'eau même quand tu ne touches pas.",
        "Les choses de la vallée multiplient tout ; elles valent souvent mieux qu'un niveau de pluie de plus.",
        "Touche beaucoup dans les premières minutes : au début, presque toute la pluie vient de tes touchers.",
        "Garde l'orage pour juste après un gros achat de pluie : il multiplie tout.",
        "Touche souvent pour remplir le carnet : chaque trouvaille ajoute 3 % à toute la pluie.",
        "Tu ne sais pas quoi acheter ? Touche Hops : Apprends-moi montre l'achat qui se rembourse le plus vite.",
        "Reviens plus tard : pendant ton absence, la vallée pleut à moitié de sa vitesse jusqu'à huit heures.",
      ],
      faq: [
        ["Qu'est-ce qu'un jeu idle clicker ?", "Un jeu où l'on commence en touchant l'écran, puis on dépense ses gains dans des choses qui rapportent toutes seules : il avance même quand on n'est pas là. Ici, l'argent, ce sont des gouttes, et ce qu'on construit, c'est un lac."],
        ["Dépenser des gouttes fait-il rétrécir le lac ?", "Non. L'eau grandit avec toutes les gouttes jamais récoltées ; celles que tu as ne servent qu'à acheter."],
        ["Le jeu continue-t-il quand je le ferme ?", "Oui. À ton retour, la vallée a plu à moitié de sa vitesse pendant jusqu'à huit heures."],
        ["Qu'est-ce que le carnet de la vallée ?", "Une collection de 28 trouvailles : oiseaux, poissons, plantes, animaux et objets curieux. Elles apparaissent quand tu touches, et chacune rend la pluie 3 % plus forte."],
      ],
    },
    maze: {
      intro:
        "Joue gratuitement à un labyrinthe en ligne : mène la lanterne à travers un labyrinthe de haies la nuit, de la lanterne de pierre d'un coin jusqu'à la porte de lune de l'autre. Chaque labyrinthe a une seule sortie. Choisis Facile, Normal ou Difficile (une nuit noire où seule ta lanterne éclaire), essaie le labyrinthe du jour ou affronte un ami dans le même labyrinthe.",
      howTo: [
        "Choisis une taille sur la carte de départ et appuie sur Jouer.",
        "Glisse ton doigt ou ta souris le long des allées. La lanterne suit l'allée sous ton doigt et ne traverse jamais une haie. Au clavier, une flèche te mène jusqu'au prochain carrefour.",
        "Trouve la porte de lune dans le coin opposé. Le chrono démarre à ton premier mouvement et s'arrête à la porte.",
        "Des lucioles attendent dans certaines impasses. Attrapes-en la moitié pour une deuxième étoile et toutes pour la troisième.",
      ],
      tips: [
        "Regarde avant d'avancer : suis une allée des yeux et vérifie qu'elle mène à la porte avant de la prendre.",
        "Dans une impasse, reviens au dernier carrefour. La traînée lumineuse raccourcit quand tu reviens, tu vois donc toujours d'où tu viens.",
        "En Difficile, la nuit est noire. Avance par petits pas et guette le bord de la lumière de la lanterne pour voir les ouvertures.",
        "Bloqué ? Apprends-moi éclaire les prochains pas vers la sortie, mais cette partie ne compte pas au classement.",
      ],
      faq: [
        ["Y a-t-il toujours une sortie ?", "Oui. Chaque labyrinthe est fait pour qu'il y ait un seul chemin entre deux endroits, donc il y a toujours un chemin du départ à la porte."],
        ["Le labyrinthe du jour est-il le même pour tous ?", "Oui. Tout le monde a le même labyrinthe Normal chaque jour, avec un seul essai. Ton temps va au classement du jour."],
        ["À quoi servent les lucioles ?", "Elles sont facultatives. Sortir donne une étoile, la moitié des lucioles une deuxième et toutes la troisième. Les classements ne comptent que ton temps."],
        ["Puis-je jouer contre un ami ?", "Oui. Défie un ami en ligne : vous recevez le même labyrinthe au même moment, et le premier à la porte de lune gagne."],
      ],
    },
    typing: {
      intro:
        "Entraînez-vous à taper gratuitement : tapez la ligne sur le papier aussi vite et aussi juste que possible, et voyez votre vitesse en mots par minute et votre précision. Choisissez la position des touches, des mots courants, des phrases courtes ou des textes longs, et essayez le défi du jour : cinq phrases, les mêmes pour tous.",
      howTo: [
        "Choisissez un type d'exercice sur la carte de départ et appuyez sur Jouer.",
        "Tapez la ligne du papier dans la case en dessous. Le chrono démarre à la première touche.",
        "Les lettres justes deviennent vertes, les fausses rouges. Vous pouvez corriger avec Retour arrière, mais l'erreur compte dans votre précision.",
        "Une ligne finie, la suivante apparaît. À la fin, vous voyez votre vitesse, votre précision, votre temps et les lettres les plus ratées.",
      ],
      tips: [
        "Posez les index sur le F et le J ; les petits reliefs de ces touches permettent de les trouver sans regarder.",
        "Regardez l'écran, pas le clavier. Sur ordinateur, la carte sous le papier allume la touche suivante et le doigt qui l'appuie.",
        "Ralentissez jusqu'à ne presque plus faire d'erreurs. La précision crée les habitudes qui rendent rapide.",
        "Si vous regardez le clavier en tapant, commencez par Position des touches.",
      ],
      faq: [
        ["Quelle est une bonne vitesse de frappe ?", "Environ 40 mots par minute, c'est la moyenne. 60 ou plus, c'est rapide, et beaucoup de professionnels atteignent 70 à 90."],
        ["Comment la vitesse est-elle comptée ?", "Chaque frappe juste compte, et 5 frappes font un mot. Les erreurs laissées dans une ligne ne comptent pas pour la vitesse."],
        ["Ça marche sur téléphone ?", "Oui. Le clavier du téléphone tape dans la case. La carte du clavier ne s'affiche que sur ordinateur, et Position des touches demande un vrai clavier."],
        ["Puis-je affronter un ami ?", "Oui. Défiez un ami en ligne : vous tapez les trois mêmes phrases et le premier qui finit gagne."],
      ],
    },
    fruitmerge: {
      intro:
        "Jouez au jeu de la pastèque gratuitement : lâchez des fruits dans la caisse ; quand deux fruits pareils se touchent, ils fusionnent en un plus gros, de la cerise jusqu'à la pastèque. Gardez les fruits sous la ligne rouge le plus longtemps possible.",
      howTo: [
        "Déplacez-vous au-dessus de la caisse et touchez (ou appuyez sur Espace) pour lâcher le fruit.",
        "Deux fruits pareils qui se touchent fusionnent en celui du dessus.",
        "Les gros fruits rapportent plus ; la pastèque est le plus gros.",
        "La partie s'arrête quand des fruits restent au-dessus de la ligne rouge.",
      ],
      tips: [
        "Gardez les gros fruits au fond et sur les côtés, les petits au milieu.",
        "Regardez le fruit suivant (dans le panier) avant de lâcher.",
        "Lâchez les petits fruits à côté de leur jumeau pour qu'ils fusionnent aussitôt.",
        "Touchez Hops pour Apprends-moi : il montre un bon endroit pour le fruit en main.",
      ],
      faq: [
        ["Comment faire une pastèque ?", "En fusionnant deux melons. Chaque fruit fusionne avec son jumeau en celui du dessus : cerise, fraise, raisin, citron, orange, pomme, poire, pêche, ananas, melon, pastèque."],
        ["Est-ce le jeu de la pastèque ?", "Oui, il se joue comme le célèbre jeu de fusion de fruits : lâchez, fusionnez et visez la pastèque."],
        ["Quand la partie s'arrête-t-elle ?", "Quand un fruit reste deux secondes au-dessus de la ligne rouge."],
        ["Y a-t-il une partie du jour ?", "Oui. La caisse du jour donne à tous les mêmes fruits dans le même ordre, avec un essai par jour."],
        ["Que veut dire suika ?", "Suika signifie pastèque en japonais, d'où le nom Suika Game du jeu de fusion de fruits d'origine. Le Jeu de la Pastèque se joue pareil : fusionnez jusqu'à la pastèque."],
        ["Le jeu choisit-il les fruits pour me faire perdre ?", "Non. Les fruits arrivent dans un ordre aléatoire fixe qui ne regarde jamais votre caisse : une bonne partie dépend de l'endroit où vous les lâchez."],
      ],
    },
    lingle: {
      intro: "Joue gratuitement à Endless Lingle : trouve un mot de cinq lettres en six essais, puis le suivant, puis le suivant, jusqu'à ce que tu en rates un. Trouve vite et les essais en trop passent au mot suivant. Créé par Bastiaan Burghardt.",
      howTo: [
        "Tape un vrai mot de cinq lettres et valide. Vert : lettre bien placée. Doré (avec un point) : dans le mot, mais ailleurs. Gris : absente.",
        "Trouve le mot en six essais et le suivant apparaît juste en dessous. La grille garde tous les mots trouvés.",
        "S'il te reste des essais, jusqu'à trois passent au mot suivant. Ils apparaissent en lignes pointillées et en +1, +2 ou +3 au compteur.",
        "La partie s'arrête au premier mot que tu ne trouves pas. Ton score, c'est le nombre de mots trouvés d'affilée.",
      ],
      tips: [
        "Trouver en trois ou quatre essais rapporte deux fois : tu marques plus tôt et tu mets des essais de côté pour un mot difficile.",
        "Commence par un mot de cinq lettres différentes et courantes, puis essaie cinq nouvelles lettres au deuxième essai.",
        "Bloqué ? « Apprends-moi » montre un mot qui colle à tous les indices ; la partie compte alors comme entraînement.",
      ],
      faq: [
        ["Endless Lingle est-il gratuit ?", "Oui. Joue gratuitement dans le navigateur du téléphone, de la tablette ou de l'ordinateur, sans téléchargement."],
        ["Qui a créé Endless Lingle ?", "Bastiaan Burghardt, un créateur indépendant néerlandais. L'original est sur endlesslingle.com."],
        ["Comment marchent les essais bonus ?", "Si tu trouves avant le sixième essai, ceux que tu n'as pas utilisés passent au mot suivant, jusqu'à trois."],
      ],
    },
    wordguess: {
      intro:
        "Mot mystère est un jeu de lettres gratuit en ligne : trouvez le mot caché de 5 lettres en 6 essais. Après chaque proposition, les couleurs vous disent quelles lettres sont bien placées, mal placées ou absentes, comme dans les jeux de mots télévisés. Un nouveau mot du jour chaque jour, et des parties d'entraînement à volonté.",
      howTo: [
        "Tapez un vrai mot de 5 lettres avec le clavier à l'écran (ou celui de l'ordinateur) et appuyez sur Valider.",
        "Chaque case change de couleur : vert signifie que la lettre est bien placée, doré (avec un petit point) qu'elle est dans le mot mais ailleurs, et gris qu'elle n'y est pas.",
        "Servez-vous de ces indices pour la proposition suivante. Vous avez 6 essais pour trouver le mot.",
        "Les accents ne comptent pas : on écrit ARBRE, ECOLE ou FORET sans accent.",
        "Le mot du jour est le même pour tous et change chaque jour. Facile, Moyen et Difficile sont des parties d'entraînement à rejouer autant que vous voulez. En Difficile, il faut réutiliser tous les indices trouvés.",
      ],
      tips: [
        "Commencez par un mot de cinq lettres différentes et fréquentes, comme TAIRE, CARTE ou LITRE.",
        "Au deuxième essai, testez de nouvelles lettres au lieu de reprendre celles qui sont sorties grises.",
        "Les lettres E, R, A et I reviennent très souvent (le E est dans près de trois mots sur quatre) : découvrez-les tôt.",
        "Bloqué ? Touchez Apprends-moi (Facile et Moyen) : Hops explique ce que vous savez et propose un mot qui respecte tous les indices.",
      ],
      faq: [
        ["Est-ce gratuit ?", "Oui. Jouez gratuitement dans le navigateur sur téléphone, tablette ou ordinateur, sans téléchargement ni compte."],
        ["Quand le mot du jour change-t-il ?", "À minuit, heure locale. Tous les joueurs en français ont le même mot : comparez vos résultats avec le bouton Partager."],
        ["Que veulent dire les couleurs ?", "Vert : bonne lettre, bonne place. Doré avec un point : la lettre est dans le mot mais ailleurs. Gris : la lettre n'est pas dans le mot."],
        ["Faut-il taper les accents ?", "Non. Les accents et la cédille sont ignorés : tapez simplement les lettres."],
        ["Peut-on jouer plus d'un mot par jour ?", "Oui. Le mot du jour ne change qu'une fois par jour, mais Facile, Moyen et Difficile vous donnent un nouveau mot d'entraînement quand vous voulez."],
        ["Est-ce que Mot mystère ressemble à Motus ?", "Oui, c'est le même principe que le jeu télévisé Motus : tu cherches un mot caché lettre par lettre, et les couleurs t'indiquent les lettres bien placées, mal placées ou absentes. Ici, tu joues seul ou en ligne contre un ami, gratuitement, avec un nouveau mot chaque jour."],
      ],
    },
    battleship: {
      intro:
        "Jouez à la Bataille navale gratuitement en ligne contre Hops la tortue : cachez vos bateaux en bois sur la carte marine, puis tirez chacun votre tour jusqu'à ce qu'une flotte soit coulée. Le grand classique du jeu de devinette naval, pensé pour le mobile. Vous pouvez aussi jouer à la bataille navale en ligne avec un ami : envoyez-lui un lien et il vous rejoint depuis son téléphone ou son ordinateur.",
      howTo: [
        "Hops et vous cachez chacun cinq bateaux sur une carte marine de 10×10, de 5, 4, 3, 3 et 2 cases. Les bateaux ne se touchent jamais.",
        "Appuyez sur Mélanger les bateaux jusqu'à ce que la disposition vous plaise, puis sur Lancer la bataille.",
        "Touchez une case des eaux de Hops pour tirer. Un marqueur orange signale un bateau touché, un anneau blanc un tir dans l'eau.",
        "Si vous touchez un bateau (ou le coulez), vous rejouez. Après un tir dans l'eau, c'est au tour de Hops de tirer sur vos eaux.",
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
        ["Est-ce le jeu classique où l'on coule des navires ?", "Oui. C'est le grand classique du jeu de devinette naval, joué ici sur une carte marine avec des bateaux-jouets."],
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
        "Jouez gratuitement à Block Puzzle, le jeu de blocs : glissez des blocs de verre coloré sur un vitrail de 9×9, remplissez lignes, colonnes et carrés 3×3 pour les effacer et enchaînez les combos pour un gros score. Sans téléchargement, pensé pour le mobile, avec un défi du jour. Si vous aimez Block Blast, vous retrouverez ici le même plaisir de remplir et d'effacer des lignes, gratuitement dans votre navigateur.",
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
        ["Le jeu donne-t-il exprès de mauvaises pièces ?", "Non. Les pièces viennent seulement de la graine et du mélange fixe de la difficulté, les mêmes pour tous. Le jeu ne regarde jamais votre façon de jouer pour vous compliquer la vie ; il vérifie seulement la grille pour ne jamais vous donner un plateau où rien ne rentre. Seul votre talent compte."],
      ],
    },
    mahjong: {
      intro:
        "Jouez au mahjong gratuit en ligne, sans téléchargement : le grand classique du Mahjong Solitaire, dans le style Porcelaine et Pivoine de GameLake : les classiques caractères, cercles et bambous peints comme de la porcelaine bleue et blanche, dans un salon de thé paisible. Chaque plateau est conçu pour pouvoir être entièrement vidé.",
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
        ["Quelles tuiles puis-je associer ?", "Des tuiles identiques, par exemple deux 5 de cercles. Les quatre fleurs s'associent toutes entre elles, tout comme les quatre saisons."],
        ["Ce jeu de Mahjong est-il gratuit ?", "Oui. Jouez au mahjong gratuit dans votre navigateur, sur téléphone, tablette ou ordinateur, sans téléchargement ni inscription."],
        ["Existe-t-il un mahjong du jour ?", "Oui. Le plateau Quotidien est le même pour tout le monde ce jour-là et possède son propre classement."],
        ["Quelle différence entre le Mahjong et le Mahjong solitaire ?", "Le Mahjong classique se joue à quatre : on pioche et on défausse des tuiles pour former des mains. Le Mahjong solitaire reprend les mêmes tuiles pour un puzzle en solo : associer des paires de tuiles libres jusqu'à vider le plateau."],
        ["Le Mahjong est-il difficile à apprendre ?", "Le Mahjong solitaire s'apprend en une minute : touchez deux tuiles identiques libres (rien dessus, un côté ouvert). Les fleurs vont ensemble, les saisons aussi, et en Facile les tuiles bloquées sont assombries."],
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
        ["Qu'est-ce que le Spider Solitaire ?", "Une réussite à deux jeux et dix colonnes. On forme des suites du Roi à l'As, et chaque suite complète d'une même couleur quitte la table."],
        ["Y a-t-il un Spider Solitaire du jour ?", "Oui. La donne du jour se joue à deux couleurs, elle est la même pour tous ce jour-là et a son propre classement."],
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
        ["Qu'est-ce que le FreeCell ?", "Une réussite à un jeu où les 52 cartes sont distribuées face visible en huit colonnes, avec quatre cellules libres pour y poser des cartes. Rien n'est caché et il n'y a pas de pioche : on gagne en planifiant, pas par chance."],
        ["Y a-t-il un FreeCell du jour ?", "Oui. La donne du jour est la même pour tous ce jour-là et a son propre classement."],
      ],
    },
    minesweeper: {
      intro:
        "Le Démineur classique, refait pour les téléphones : dégagez la grille sans déterrer les mines cachées sous les cases. Chaque grille se résout par la seule logique, vous n'avez jamais à deviner.",
      howTo: [
        "Touchez n'importe quelle case pour creuser. Le premier coup est toujours sans danger et ouvre souvent un grand morceau du champ.",
        "Un chiffre indique combien de mines touchent cette case, diagonales comprises.",
        "Quand vous êtes sûr qu'une case cache une mine, faites un appui long (ou clic droit sur ordinateur) pour planter un drapeau.",
        "Ouvrez toutes les cases sûres pour dégager le champ. Déterrer une mine termine la partie.",
        "Choisissez Facile (9×9, 10 mines), Moyen (14×10, 21) ou Difficile (18×12, 36), ou jouez le champ du jour, le même pour tous.",
      ],
      tips: [
        "Partez des bords de la zone ouverte : un 1 qui ne touche qu'une case fermée veut dire que cette case est une mine.",
        "Si un chiffre a déjà toutes ses mines marquées, toutes les autres cases autour de lui sont sûres.",
        "Repérez les motifs 1-2-1 et 1-2-2-1 le long des bords : ils se résolvent toujours de la même façon.",
        "Bloqué ? Touchez Apprends-moi : Hops éclaire les chiffres à lire et les cases qu'ils décident, explique pourquoi, et le trèfle porte-bonheur vous sauve une fois par partie.",
      ],
      faq: [
        ["Ce Démineur est-il gratuit ?", "Oui. Le Démineur de GameLake est gratuit dans le navigateur, sur téléphone, tablette et ordinateur, sans téléchargement ni inscription."],
        ["Faut-il parfois deviner ?", "Non. Chaque grille est générée pour se résoudre par la logique dès le premier coup."],
        ["Comment poser un drapeau sur téléphone ?", "Faites un appui long sur une case, ou passez le bouton de mode sur Drapeau et touchez."],
        ["Qu'est-ce que le champ du jour ?", "Une grille par jour, la même pour tous les joueurs. Votre temps et votre score vont dans le classement du jour, et la résoudre chaque jour fait grandir votre série."],
        ["Que veulent dire les chiffres du Démineur ?", "Chaque chiffre indique combien de mines touchent cette case, en comptant les huit voisines, diagonales comprises. Un 1 à côté d'une seule case fermée signifie qu'elle cache une mine."],
        ["Comment jouer au Démineur ?", "Touchez une case pour creuser ; la première est toujours sûre. Servez-vous des chiffres pour déduire où sont les mines, posez des drapeaux et ouvrez toutes les cases sûres pour gagner."],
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
        ["Comment jouer au sudoku ?", "Remplissez la grille de 9×9 pour que chaque ligne, chaque colonne et chaque carré de 3×3 contienne les chiffres de 1 à 9 une seule fois. Commencez par les lignes et carrés les plus remplis : ils offrent le moins de choix."],
        ["Le sudoku est-il bon pour le cerveau ?", "C'est un bon exercice quotidien de logique, de concentration et de mémoire de travail, surtout si vous raisonnez au lieu de deviner. C'est un loisir agréable, pas un traitement médical."],
      ],
    },
    wordsearch: {
      intro:
        "Des mots mêlés gratuits, avec des grilles à thème en huit langues. Retrouvez tous les mots cachés dans la grille de lettres, des grilles tranquilles de 8×8 jusqu'aux grilles corsées de 12×12 où les mots partent dans tous les sens.",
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
    memory: {
      intro:
        "Jouez au jeu de mémoire gratuitement en ligne : retournez deux cartes à la fois et trouvez toutes les paires. Choisissez un plateau de 6 à 18 paires avec des trésors de bazar (les cartes Cartes postales cosmiques et Explorateur des îles se débloquent en montant de niveau), battez votre record en Solo, défiez Hops en Facile, Moyen ou Difficile, jouez entre amis sur le même appareil ou en ligne, et tentez le défi du jour, le même pour tous.",
      howTo: [
        "Toutes les cartes commencent face cachée. Touchez une carte pour la retourner, puis une deuxième.",
        "Si les deux images sont identiques, la paire est à vous et vous rejouez. Sinon, les deux cartes se retournent : retenez leur place !",
        "En Solo, videz le plateau en un minimum de coups. Moins de coups rapportent plus d'étoiles, et votre record est gardé pour chaque taille.",
        "Contre Hops ou entre amis, chacun joue à son tour. Celui qui a le plus de paires quand la dernière est trouvée gagne.",
        "Le défi du jour a les mêmes 12 paires pour tout le monde ce jour-là : comparez vos coups avec vos amis.",
      ],
      tips: [
        "Commencez par un coin et avancez dans l'ordre : des places voisines se retiennent mieux que des cartes prises au hasard.",
        "Nommez les images à mesure qu'elles apparaissent (héron en haut à gauche, canard au milieu) pour mieux les retenir.",
        "Si la paire de votre première carte n'est pas encore sortie, retournez une carte que personne n'a vue : vous apprenez quelque chose à coup sûr.",
        "Suivez aussi les tours de Hops : chaque carte qu'il retourne est une information gratuite pour vous.",
        "Bloqué ? Touchez Apprends-moi : Hops vous montre une paire déjà vue ou vous dit quelle carte essayer.",
      ],
      faq: [
        ["Comment jouer au jeu de mémoire ?", "Toutes les cartes sont posées face cachée. À chaque tour, on en retourne deux. Une paire identique est à vous et vous rejouez ; deux images différentes se retournent. Quand toutes les paires sont trouvées, celui qui en a le plus gagne."],
        ["Combien de cartes compte un jeu de mémoire ?", "Ici, vous choisissez : 12 cartes (6 paires), 16 (8 paires), 20 (10 paires), 24 (12 paires) ou 36 cartes (18 paires). Les petits plateaux conviennent aux jeunes enfants ; 36 cartes, c'est un vrai entraînement."],
        ["Le jeu de mémoire est-il bon pour les enfants ?", "Oui. Chercher des paires entraîne la mémoire à court terme, la concentration et l'attention, et les images ne demandent pas de savoir lire. Commencez avec 6 paires, puis augmentez."],
        ["Quelle est la meilleure stratégie ?", "Retournez des cartes inconnues tant que vous ne connaissez aucune paire, et prenez d'abord les paires déjà vues. Retenez aussi les cartes retournées par vos adversaires."],
        ["Peut-on jouer entre amis ?", "Oui. Choisissez Entre amis pour 2 à 4 joueurs chacun leur tour sur le même appareil, ou En ligne pour jouer avec des amis où qu'ils soient grâce à un lien ou un code, ou en partie rapide."],
      ],
    },
    drawtogether: {
      intro:
        "Jouez gratuitement à Dessiner à deux : deux personnes dessinent le même tableau en même temps, chacune sur son téléphone ou son ordinateur, et voient les traits de l'autre apparaître en direct. Des outils simples et rapides (stylo, feutre transparent, craie grasse, arc-en-ciel, tampons et remplissage) qui restent fluides même quand le dessin devient très détaillé, et un lien d'invitation gratuit sans inscription. Vous pouvez aussi dessiner seul sur cet appareil et enregistrer l'image.",
      howTo: [
        "Choisissez En ligne, créez une table et envoyez le lien à l'autre. Dès qu'il l'ouvre, vous êtes sur la même toile.",
        "Choisissez un outil sous la toile : Stylo, Feutre, Craie grasse, Arc-en-ciel, Tampons, Gomme ou Remplir. Touchez ensuite une couleur, ou la dernière pour mélanger la vôtre.",
        "Peignez au doigt, à la souris ou au stylet. Les traits de l'autre apparaissent pendant qu'il dessine, avec son nom près de son pinceau.",
        "Annuler ne retire que vos propres traits. Le bouton de menu permet de changer de papier ou de recommencer une toile vierge (en ligne, vous dites oui tous les deux).",
        "Touchez Enregistrer pour garder le tableau fini sur votre appareil. Rien n'est envoyé en ligne.",
      ],
      tips: [
        "Coloriez d'abord les grandes zones au Feutre transparent, puis tracez les contours par-dessus au Stylo.",
        "Dessinez une forme fermée au Stylo et remplissez-la d'un toucher. Les Tampons sèment des cœurs, des étoiles ou des fleurs le long d'un trait.",
        "Zoomez à deux doigts pour les petits détails et touchez le pourcentage pour revoir tout le dessin.",
        "En panne d'idée ? Touchez Une idée ? et Hops vous propose quelque chose à peindre ensemble.",
        "Partagez le travail : l'un peint le fond, l'autre le sujet. Une jolie façon de se parler sans mots.",
      ],
      faq: [
        ["Peut-on dessiner à deux sur la même toile en ligne ?", "Oui. Choisissez **En ligne**, créez une table et envoyez le lien. Chacun peint sur son appareil et vous voyez les traits de l'autre au fur et à mesure, sans compte ni appli."],
        ["Dessiner à deux est-il gratuit ?", "Oui, c'est gratuit dans le navigateur sur téléphone, tablette et ordinateur. Pas d'achats, rien à installer."],
        ["L'autre peut-il annuler mes traits ?", "Non. Annuler ne retire que vos propres traits, jamais ceux de l'autre. Vous pouvez tous les deux utiliser la gomme partout sur le dessin, comme sur du papier."],
        ["Comment enregistrer notre dessin ?", "Touchez **Enregistrer**. L'image est créée sur votre appareil, avec le papier choisi, puis enregistrée ou partagée. Elle n'est envoyée nulle part."],
        ["Que se passe-t-il si l'autre s'en va ?", "Le tableau reste. Vous pouvez continuer seul ou l'inviter à nouveau : la nouvelle table reprend le même tableau."],
      ],
    },
    lovetester: {
      intro:
        "Jouez gratuitement au Love Tester : une machine à amour d'arcade rétro pour deux. Au lieu de deviner à partir de vos prénoms, elle teste quelque chose de vrai : savez-vous taper sur le même temps ? Chacun a son bouton ; plus vos tapes tombent ensemble, plus la jauge chauffe, de Glacial à Âmes sœurs. Sur un téléphone ou un clavier, ou sur deux téléphones avec un lien.",
      howTo: [
        "Entrez vos prénoms, choisissez un rythme (Slow, Coup de foudre pop ou Speed dating) et appuyez sur Lancer la machine.",
        "Après le décompte, des anneaux filent vers le cœur. Tape ton bouton quand un anneau l'atteint. Au clavier, le bouton gauche est A et le droit L.",
        "Chaque temps note l'écart entre vos deux tapes et avec le temps. Des tapes ensemble remplissent la jauge le plus vite.",
        "Après 30 secondes, la machine rend son verdict : niveau d'amour, part de temps en rythme, meilleure série et qui tape plutôt en avance ou en retard.",
      ],
      tips: [
        "Regardez le même anneau, pas le pouce de l'autre.",
        "Commencez par le Slow, puis passez à plus rapide une fois le temps trouvé.",
        "Comptez le temps à voix haute ensemble. Ça marche mieux qu'on ne croit.",
      ],
      faq: [
        ["Comment marche le Love Tester ?", "Il mesure le rythme, pas les prénoms. À chaque temps vous tapez tous les deux ; plus vos tapes sont proches entre elles et du temps, plus le score d'amour monte."],
        ["Peut-on jouer sur deux téléphones ?", "Oui. Choisissez En ligne et envoie le lien à l'autre. Vous appuyez tous les deux sur Prêt et la machine vous lance en même temps."],
        ["Comment avoir 100 % au test d'amour ?", "Tapez en même temps que votre partenaire, pile sur le rythme, pendant toute la manche. Plus vos tapes tombent ensemble, plus la jauge chauffe ; restez synchronisés jusqu'au bout et la machine annonce Âmes sœurs."],
      ],
    },
    escaperoom: {
      intro:
        "Joue gratuitement à un escape game en ligne à deux dans ton navigateur : La maison de l'horloger. Tu es enfermé dans le bureau, ton ami dans l'atelier d'à côté, et chaque pièce détient les indices des cadenas de l'autre. Lis-lui tes horloges, qu'il te lise ses bocaux, passez-vous un engrenage et une clé par la trappe, puis tournez vos poignées ensemble pour sortir. Environ 20 minutes, sans téléchargement, chaque pièce en vraie 3D. Quatre affaires à résoudre : La maison de l'horloger, Le Train de nuit (deux compartiments d'un train de nuit), Suite 214 (deux suites d'un grand hôtel des années 1920) et la plus corsée, La Galerie de nuit : un musée après la fermeture, trois salles et quatorze cadenas.",
      howTo: [
        "Choisis une affaire, appuie sur Jouer avec un ami et envoie le lien d'invitation. Vous avez chacun l'une de ses deux pièces.",
        "Fais glisser pour regarder tout autour de la pièce et touche ce qui attire ton œil pour le voir de près. Les cadenas s'ouvrent depuis les gros plans.",
        "Tes indices ouvrent ses cadenas et les siens les tiens : parlez-vous dans le tube acoustique, envoyez un message rapide ou appelez-vous.",
        "Passez-vous des objets par la trappe du mur. Quand les deux portes sont ouvertes, tournez vos poignées au même moment pour vous échapper.",
      ],
      tips: [
        "Décris exactement ce que tu vois : tailles, couleurs, symboles et ordre des choses comptent.",
        "Bloqués ? Chaque cadenas a trois indices, du coup de pouce à la réponse. Tous les trois indices, une étoile s'envole.",
        "Jouez sur un ordinateur et un téléphone, ou deux téléphones sur le même canapé : chacun a besoin de son écran.",
      ],
      faq: [
        ["Comment jouer à un escape game en ligne à deux ?", "Chaque joueur ouvre sa pièce sur son appareil. Les indices des cadenas d'une pièce sont dans l'autre : vous vous décrivez ce que vous voyez et vous passez des objets par une trappe jusqu'à ouvrir les deux portes."],
        ["Cet escape game en ligne est-il gratuit ?", "Oui. Il est gratuit, tourne dans le navigateur sur téléphone et ordinateur, sans téléchargement ni compte."],
        ["Peut-on jouer à l'escape game seul ?", "Oui. Appuie sur Jouer seul sur n'importe quelle affaire et tu joues les deux pièces toi-même : touche le bouton de pièce en haut pour changer, et ce que tu passes par la trappe arrive directement dans ton autre pièce. Une serrure qui demande les deux te laisse 15 secondes pour aller d'une porte à l'autre. Les évasions en solo comptent dans le même classement que celles à deux."],
        ["Combien de temps dure une partie ?", "La plupart des duos s'échappent de la maison de l'horloger en 15 à 30 minutes. Finissez en moins de 18 minutes avec peu d'indices pour trois étoiles."],
        ["Combien d'affaires y a-t-il ?", "Quatre : La maison de l'horloger, Le Train de nuit, Suite 214 et La Galerie de nuit. Chacune a ses pièces, ses énigmes et sa façon de faire passer les objets : une trappe, le jour sous une porte, un monte-plats ou une fente des objets trouvés."],
        ["Pourquoi La Galerie de nuit est-elle difficile ?", "Chaque indice est partagé entre les deux salles : personne n'ouvre un cadenas seul. Trois mauvais codes d'affilée bloquent ce cadenas 20 secondes, les indices s'ouvrent au bout de trois minutes et chacun ajoute deux minutes à votre temps. À la fin, vous vous retrouvez dans la salle forte et tirez les deux leviers à moins de deux secondes d'écart."],
      ],
    },
    twotruths: {
      intro:
        "Jouez gratuitement à Deux vérités et un mensonge en ligne : le grand classique pour mieux se connaître, en couple, entre amis ou en soirée. Écrivez trois choses sur vous, deux vraies et une fausse, et les autres essaient de trouver le mensonge. En panne d'idées ? Touchez Donne-moi une idée pour des débuts de phrase tirés de cinq packs, de Entre amis à Soirée. Faites tourner un seul téléphone, ou jouez chacun sur le vôtre avec un lien d'invitation.",
      howTo: [
        "Ajoutez les prénoms (de 2 à 8), choisissez un pack et le nombre de tours par joueur, puis touchez Ouvrir le dossier.",
        "Celui qui raconte écrit trois phrases sur lui, indique le mensonge et valide. Les autres ne regardent pas.",
        "Passez le téléphone : chacun choisit la phrase qu'il pense fausse. Vous pouvez d'abord poser une question à celui qui raconte.",
        "Le mensonge est tamponné : 10 points pour chaque joueur qui l'a trouvé, 10 pour celui qui raconte par joueur berné. Ensuite, il raconte l'histoire d'une des vérités.",
      ],
      tips: [
        "Les meilleurs mensonges sont banals : un petit détail crédible vaut mieux qu'une histoire folle.",
        "Faites sonner une vérité si improbable qu'on la prend pour le mensonge.",
        "En ligne, tout le monde écrit en même temps : un tour va vite même à huit.",
      ],
      faq: [
        ["Comment jouer à Deux vérités et un mensonge ?", "Chaque joueur dit trois phrases sur lui : deux sont vraies, une est fausse. Les autres devinent laquelle est le mensonge. Le trouver rapporte des points à celui qui devine ; berner les autres en rapporte à celui qui raconte."],
        ["Quelles idées pour deux vérités et un mensonge ?", "Les petits faits précis marchent le mieux : votre premier job, un plat que vous détestez, un endroit où vous êtes allé. Touchez Donne-moi une idée dans le jeu pour des débuts de phrase sur l'enfance, les voyages, le couple et plus."],
        ["Peut-on jouer à Deux vérités et un mensonge en ligne ?", "Oui. Choisissez En ligne, invitez vos amis ou votre partenaire avec un lien, et chacun joue sur son téléphone. C'est gratuit, sans téléchargement."],
      ],
    },
    minddial: {
      intro:
        "Jouez gratuitement à Mind Dial : un jeu d'indices pour 2 à 8 joueurs. Chaque carte est une échelle entre deux contraires, comme Froid et Chaud. Un joueur voit en secret où se trouve la cible et donne un indice ; les autres tournent l'aiguille pour la retrouver. On marque en équipe, idéal en couple, entre amis ou en famille. Faites tourner un téléphone ou jouez sur plusieurs avec un lien.",
      howTo: [
        "Ajoutez les prénoms (de 2 à 8), choisissez 6 ou 10 cartes et appuyez sur Commencer.",
        "Celui qui donne l'indice prend le téléphone, regarde la cible secrète et trouve un indice qui correspond à ce point de l'échelle. Il le dit à voix haute ou l'écrit.",
        "Passez le téléphone : les autres lisent l'indice, placent l'aiguille où ils pensent que se trouve la cible et valident.",
        "La cible apparaît : 4 points dans le mille, 3 proche, 2 pas loin. Le donneur d'indice change à chaque carte. On additionne les points de l'équipe à la fin.",
      ],
      tips: [
        "Un bon indice se situe entre les deux : de Froid à Chaud, « soupe » pointe plus chaud que « glace ».",
        "Discutez avant de valider. Débattre de l'aiguille, c'est la moitié du plaisir.",
        "Sur plusieurs téléphones, chacun place son aiguille et l'équipe prend la moyenne.",
      ],
      faq: [
        ["Comment jouer à Mind Dial ?", "Un joueur voit un point caché sur une échelle entre deux contraires et donne un indice. Les autres tournent l'aiguille là où ils pensent qu'il est. Plus c'est proche, plus toute l'équipe marque."],
        ["Combien de joueurs ?", "De 2 à 8, sur un téléphone partagé ou chacun sur le sien avec un lien d'invitation."],
        ["C'est gratuit ?", "Oui, gratuit et dans le navigateur, sans téléchargement ni compte."],
      ],
    },
    mash: {
      intro:
        "Jouez à MASH en ligne gratuitement : le grand classique du jeu d'avenir sur papier de la cour de récré, sur une feuille de cahier. MASH, ce sont les quatre logements en anglais : Mansion, Apartment, Shack, House (manoir, appart, cabane, maison). Remplis quatre choix pour la lune de miel, le métier, l'animal, le véhicule et la sortie idéale (ou garde nos idées), dessine la spirale, et MASH compte jusqu'à ton avenir. En couple ? Écrivez les choix de l'autre, fous rires garantis.",
      howTo: [
        "Écris de qui c'est l'avenir et remplis quatre choix par ligne, ou touche le dé pour de nouvelles idées.",
        "Appuie sur Dessiner la spirale puis sur Stop quand tu veux. Le nombre d'anneaux est ton chiffre magique.",
        "MASH compte à travers tous les choix et barre chaque fois celui où il tombe, en sautant les lignes déjà réduites à un seul.",
        "Quand chaque ligne n'a plus qu'un choix, c'est ton avenir. Partage-le, relance, ou fais celui de l'autre.",
      ],
      tips: [
        "Mélange choix de rêve et choix absurdes : les avenirs drôles sont les meilleurs à partager.",
        "En couple : écris en secret les choix de l'autre, puis laisse-le dessiner la spirale.",
      ],
      faq: [
        ["Que veut dire MASH ?", "Les initiales anglaises de Mansion, Apartment, Shack et House : les quatre endroits où tu pourrais vivre. Les autres lignes, c'est toi qui choisis."],
        ["Comment marche le décompte ?", "Ton chiffre magique compte à travers tous les choix restants et barre celui où il tombe, jusqu'à ce que chaque ligne n'en ait plus qu'un."],
        ["Qu'est-ce que le jeu MASH ?", "Un jeu de divination sur papier venu des cours d'école : vous écrivez des choix pour votre maison, votre métier, votre animal et plus, tracez une spirale pour obtenir un nombre magique et comptez jusqu'à un seul avenir. C'est juste pour rire."],
        ["Comment jouer au MASH sur papier ?", "Écrivez MASH en haut, quatre choix dans chaque liste, puis tracez une spirale jusqu'à ce qu'on dise stop et comptez ses tours. Comptez les choix avec ce nombre en barrant celui où vous tombez, jusqu'à ce qu'il en reste un par liste."],
      ],
    },
    fortune: {
      intro:
        "Joue gratuitement à la cocotte en papier : le classique de la cour de récré, fait pour deux. L'un manie le papier, l'autre choisit une couleur et deux chiffres, et le dernier rabat révèle une prédiction. Quatre packs (Amour, Notre avenir, Gages à deux et Idées de sorties), ou écris tes huit prédictions et envoie le lien à ton partenaire.",
      howTo: [
        "Choisis un pack. Ton partenaire choisit une des quatre couleurs.",
        "La cocotte s'ouvre une fois par lettre de la couleur, en largeur puis en hauteur. Ton partenaire choisit un des chiffres visibles.",
        "Elle s'ouvre autant de fois. Ton partenaire choisit un dernier chiffre et ce rabat se soulève sur la prédiction.",
        "Rejoue avec la même cocotte ou plie-en une nouvelle avec huit prédictions neuves.",
      ],
      tips: [
        "Chacun son tour : l'un manie le papier, l'autre choisit, puis on échange.",
        "Gages à deux et Idées de sorties sont faits pour être vécus : essayez-en un ce soir.",
        "Crée la tienne : écris huit phrases douces et envoie le lien pour que ton partenaire ouvre la cocotte que tu as pliée.",
      ],
      faq: [
        ["Comment marche une cocotte en papier ?", "On choisit une couleur et elle s'ouvre une fois par lettre, un chiffre et elle s'ouvre autant de fois, puis un dernier chiffre dont on soulève le rabat pour lire la prédiction."],
        ["Puis-je écrire mes propres prédictions ?", "Oui. Choisis Crée la tienne, écris huit prédictions et joue avec ou envoie le lien à ton partenaire."],
        ["C'est gratuit ?", "Oui. C'est gratuit dans le navigateur, sur téléphone ou ordinateur, sans téléchargement."],
        ["Comment faire une cocotte en papier ?", "Prenez un carré de papier, pliez les quatre coins vers le centre, retournez-le et pliez de nouveau les coins au centre. Pliez-le en deux dans les deux sens, puis glissez vos doigts dans les quatre poches. Écrivez des couleurs dehors, des chiffres dedans et un message sous chaque rabat."],
        ["Qu'écrire dans une cocotte en papier ?", "Des couleurs sur les quatre faces extérieures, huit chiffres à l'intérieur et huit messages sous les rabats : questions, gages ou idées de sortie. Ici, vous pouvez choisir un thème ou écrire vos huit messages."],
      ],
    },
    coupleshow: {
      intro:
        "Joue gratuitement au Show des couples : un jeu télé rétro à deux, dans l'esprit des quiz de jeunes mariés, sur un seul téléphone. À chaque question, la personne concernée choisit en secret sa propre réponse, passe le téléphone, et son partenaire devine. Bonne réponse : 10 points en manche 1, 20 en manche 2 et 30 en finale. Trois manches, douze questions, deux pupitres et un gros buzzer rouge.",
      howTo: [
        "Tapez vos prénoms et appuyez sur Lancer le show.",
        "La carte dit de qui parle la question. Cette personne choisit sa réponse pendant que l'autre ne regarde pas.",
        "Passez le téléphone. Le partenaire devine ; bonne réponse = les points de la manche.",
        "Appuyez sur le buzzer pour la question suivante. Après trois manches, la finale montre combien vous en avez trouvé.",
      ],
      tips: [
        "Ne réfléchissez pas trop : la première intuition est souvent la bonne.",
        "Parlez de chaque erreur. Les surprises sont le meilleur moment.",
        "La manche 3 parle de vous deux et compte triple : tout peut basculer.",
      ],
      faq: [
        ["Comment jouer à un jeu télé de couples à la maison ?", "L'un répond en secret à une question sur lui-même, l'autre devine, et une bonne réponse rapporte des points. Le Show des couples gère les questions, les tours et les scores sur un seul téléphone."],
        ["Est-ce qu'on marque tous les deux ?", "Oui. Celui qui devine juste gagne les points, donc vous marquez tous les deux."],
        ["C'est gratuit ?", "Oui. C'est gratuit dans le navigateur, sans téléchargement ni inscription."],
        ["Comment jouer à un quiz de couple à la maison ?", "L'un répond en secret à une question sur lui-même, l'autre essaie de deviner ; si ça correspond, il marque des points. Le Show des couples gère les questions, les tours et les points sur un seul téléphone."],
        ["Combien y a-t-il de questions ?", "Chaque show compte trois manches de quatre questions, tirées d'un ensemble plus grand : le suivant pose d'autres questions."],
      ],
    },
    duet: {
      intro:
        "Rythme en Duo est un jeu de rythme gratuit à deux, dans ton navigateur. L'un joue la mélodie au keytar, l'autre la batterie, et les notes descendent deux pistes en rythme avec la musique. Les notes dorées de duo descendent les deux pistes en même temps : jouez-les ensemble pour remplir l'Harmonie et lancer le mode Duo, qui double les points. 24 morceaux originaux, de la valse au disco, trois difficultés et un groupe de tortues. Jouez sur un clavier, sur un téléphone avec trois touches chacun, ou en ligne sur deux téléphones avec un lien d'invitation.",
      howTo: [
        "Le joueur 1 (rose, la mélodie) joue avec Q, S et D. Le joueur 2 (bleu, la batterie) joue avec J, K et L ou les flèches. Sur téléphone, chacun a trois touches en bas.",
        "Appuie sur la touche de la piste au moment où la note touche la ligne du bas. Parfait, Super et Bien rapportent des points ; une note qui passe est Raté.",
        "Les notes dorées tombent sur les deux pistes en même temps. Jouez-les ensemble et l'Harmonie grimpe ; les coups parfaits la remplissent aussi, les ratés la vident.",
        "Quand l'Harmonie est pleine, le mode Duo démarre : chaque point compte double pendant huit temps. Finissez le morceau pour une note de S à D ; chaque morceau ouvre le suivant.",
      ],
      tips: [
        "Écoutez autant que vous regardez : les notes de mélodie suivent l'air, celles de batterie suivent la grosse caisse, la caisse claire et le charleston.",
        "Comptez ensemble avant les notes dorées, à voix haute s'il le faut. Les réussir ensemble rapporte bien plus qu'un long combo en solo.",
        "Commencez en Facile : moins de notes, pas de charleston, et elles tombent plus lentement.",
      ],
      faq: [
        ["Peut-on jouer sur deux téléphones ?", "Oui. Choisis En ligne, crée une table et envoie le lien à ton partenaire : chacun joue sa partie sur son téléphone et le morceau démarre en même temps sur les deux."],
        ["Peut-on y jouer seul ?", "Non, Rythme en Duo se joue à deux : l'un fait la mélodie, l'autre la batterie. En ligne, tu peux jouer avec quelqu'un qui n'est pas à côté de toi."],
        ["Comment avoir un S ?", "Réussissez environ 94 % des notes à vous deux. Les coups parfaits comptent le plus, et garder l'Harmonie pleine double le score."],
      ],
    },
    armory: {
      intro:
        "Joue gratuitement à Armory Range : un jeu de tir à la première personne où tu montes une armurerie et nettoies un stand de tir. Achète des armes, lâche une arme sur sa jumelle pour l'améliorer et passe d'un petit pistolet à des fusils à lunette, une mitrailleuse à bande et un minigun : 16 modèles en trois séries, puis des étoiles à l'infini. Sur le stand, l'arme tire toute seule tant que le viseur est sur une cible : tout se joue sur où tu vises et quand tu recharges. Les tirs à la tête rapportent double, les séries multiplient tes pièces et la caisse de ravitaillement offre une arme toutes les quelques minutes. Sans téléchargement, sur ordinateur ou mobile.",
      howTo: [
        "Appuie sur Jouer pour lancer la mission suivante. Les ennemis entrent par les portes et se cachent derrière les caisses et les barils.",
        "Vise avec la souris, ou en glissant le doigt sur mobile. L'arme tire seule tant que le viseur est sur quelqu'un ; un clic ou le bouton maintenu tire aussi.",
        "L'anneau de chaque ennemi se remplit avant qu'il te tire dessus. Abats d'abord celui dont l'anneau est presque plein et garde ta barre de vie au-dessus de zéro.",
        "Appuie sur R (ou Recharger sur mobile) pour recharger. Rappuie quand la barre est dans la marque dorée pour un rechargement parfait : chargeur plein d'un coup et plus de dégâts jusqu'à ce qu'il soit vide.",
        "Ouvre l'Armurerie (le bouton en haut, ou E) pour acheter des armes. Lâche une arme sur sa jumelle pour monter d'un niveau et touche une arme pour la prendre en main. Chaque arme du râtelier rapporte aussi des pièces.",
        "L'onglet Munitions vend balles lourdes, chargeurs étendus, mains rapides et pointes creuses. Termine les missions pour des pièces et jusqu'à trois étoiles, et rejoue celles que tu as gagnées.",
      ],
      tips: [
        "Vise la tête : un tir à la tête fait double dégâts et une élimination à la tête rapporte double.",
        "Garde ta série : chaque trio d'éliminations sans être touché augmente ton multiplicateur de pièces, jusqu'à ×2,5.",
        "Fusionne une paire avant de racheter : les prix montent à chaque arme achetée, la fusion est gratuite.",
        "Ouvre la caisse de ravitaillement dès qu'elle tremble : elle donne une arme gratuite, parfois d'un niveau au-dessus.",
        "Les boucliers arrêtent les tirs au corps : attends la tête ou prends un fusil de précision.",
        "Au fusil de précision, un tir mortel à la tête zoome sur le stand, et un tir unique ralentit le temps un instant.",
        "Recharge entre les vagues, pas en plein combat, et vise la marque dorée à chaque fois.",
      ],
      faq: [
        ["Armory Range est-il gratuit ?", "Oui. Il se joue dans le navigateur sur gamelake.com, sans téléchargement ni inscription, sur ordinateur, tablette ou mobile."],
        ["Comment améliorer une arme ?", "Lâche une arme sur une autre du même niveau à l'armurerie. La paire devient une arme du niveau suivant, avec plus de dégâts et plus de pièces par seconde."],
        ["Combien y a-t-il d'armes ?", "Seize modèles, du pistolet Pip au minigun Spinner, en trois séries : Field, Mk II à anneau doré et Mk III à anneau cyan. Après le niveau 48, les armes gagnent des étoiles."],
        ["Je garde mes pièces si j'échoue ?", "Oui. Chaque élimination paie tout de suite et reste à toi, victoire ou défaite. Réussir la mission ajoute un bonus et jusqu'à trois étoiles."],
        ["Le jeu rapporte-t-il quand je ne joue pas ?", "Oui. Ton râtelier continue de rapporter à moitié du rythme pendant deux heures au plus, jeu fermé."],
        ["Faut-il cliquer pour tirer ?", "Non. L'arme tire seule tant que le viseur est sur une cible : tu te concentres sur la visée, la tête et le rechargement."],
        ["Puis-je jouer contre un ami ?", "Oui. Défie un ami vous donne les mêmes ennemis et la même arme prêtée pendant deux minutes ; les éliminations, les tirs à la tête et une fin rapide avec de la vie font la différence."],
      ],
    },
    riftpatrol: {
      intro:
        "Joue gratuitement à Rift Patrol : un jeu de tir sur rails où des monstres déferlent par des failles ouvertes tout le long d'une rue. La caméra te fait remonter la rue arrêt par arrêt et pivote vers l'endroit d'où ils sortent : une faille sur la chaussée, une déchirure près d'un garage, le portail d'une cour sombre ou un trou dans le ciel qui lâche un diablotin juste devant toi. Tu vises et tu tires. Quand un monstre va frapper, un viseur se resserre sur lui, vert, jaune puis rouge : tire avant qu'il se verrouille. Nettoie un arrêt et sa faille se referme. Les tirs à la tête remplissent la Rage, qui ralentit le temps. La carte 1 se termine avec le Roi Brute.",
      howTo: [
        "Appuie sur Jouer : la caméra remonte la Quatrième Rue jusqu'à la première faille.",
        "Vise et clique pour tirer, ou touche l'écran sur mobile. Six balles : R, clic droit ou le bouton Recharger.",
        "Quand un monstre va frapper, un viseur se resserre sur lui du vert au rouge. Tire avant qu'il se verrouille, sinon tu perds une vie.",
        "Nettoie chaque arrêt et la caméra pivote vers le suivant. À la fin, tire dans les yeux du Roi Brute quand il lève la masse.",
      ],
      tips: [
        "Vise la tête : dégâts et points doublés, et la Rage se remplit.",
        "Tire d'abord sur le viseur le plus rouge, pas sur le monstre le plus proche.",
        "Si une faille s'ouvre dans le ciel, un diablotin va tomber juste devant toi.",
        "Recharge pendant que la caméra avance, pas quand un viseur est rouge.",
      ],
      faq: [
        ["Rift Patrol est-il gratuit ?", "Oui. Il se joue dans le navigateur, sans téléchargement ni inscription, sur ordinateur ou mobile."],
        ["Que veut dire le viseur sur un monstre ?", "Qu'il va frapper. Il commence large et vert, se resserre en jaune et devient rouge juste avant le coup."],
        ["Comment battre le Roi Brute ?", "Tire dans ses yeux brillants quand il lève la masse : deux touches le sonnent. Abats les diablotins qu'il appelle."],
      ],
    },
    hardest: {
      intro:
        "Joue gratuitement au Jeu le Plus Dur : un jeu d'esquive vu de dessus où tu guides un cube rouge de la zone verte de départ jusqu'à l'arrivée dorée pendant que des sphères bleues balaient le sol selon des trajets fixes. Ramasse toutes les pièces, repose-toi sur les zones vertes et compte tes échecs sur 40 niveaux répartis en quatre mondes. Sans téléchargement, sur ordinateur comme sur téléphone.",
      howTo: [
        "Choisis un monde et un niveau sur l'écran de départ, puis appuie sur Jouer. Chaque niveau réussi ouvre le suivant.",
        "Déplace-toi avec les flèches ou ZQSD. Sur téléphone, pose le doigt n'importe où et fais-le glisser dans la direction voulue ; le cube avance tant que tu tiens et s'arrête quand tu lâches.",
        "Toucher une sphère bleue est un échec : tu reviens à la dernière zone verte atteinte et les pièces prises depuis reviennent à leur place. Un cube fantôme rouge marque l'endroit.",
        "Prends toutes les pièces dorées puis rejoins l'arrivée dorée pour réussir le niveau. Appuie sur R ou sur le bouton de redémarrage de la barre pour recommencer le niveau quand tu veux.",
      ],
      tips: [
        "Observe avant de bouger. Chaque sphère répète le même trajet à la même vitesse : un passage qui s'ouvre une fois s'ouvrira encore.",
        "Reste sur une zone verte jusqu'à ce que les sphères soient placées comme tu veux, puis pars d'une traite.",
        "Prends une pièce et retourne aussitôt sur une zone sûre : une pièce ne compte que quand tu atteins une zone verte avec elle.",
        "Suis une sphère dans son couloir au lieu d'aller à sa rencontre. Juste derrière une sphère, c'est l'endroit le plus sûr.",
        "Sers-toi des cubes fantômes. S'ils s'entassent à un endroit, c'est là que ton timing cloche.",
        "Aller en diagonale n'est pas plus rapide qu'en ligne droite : coupe un angle seulement si le chemin est vraiment plus court.",
        "Bloqué ? Apprends-moi envoie le fantôme de Hops dans le niveau à côté de toi. Suis-le une fois, puis essaie seul ; cette partie ne compte pas au classement.",
      ],
      faq: [
        ["Le jeu est-il juste ?", "Oui. Les sphères suivent des trajets fixes qui ne dépendent que du temps, jamais de ta position. Chaque niveau a été réussi par un joueur de test qui peut être un peu en avance ou en retard à chaque mouvement : tous se gagnent à l'adresse."],
        ["Les échecs coûtent-ils quelque chose ?", "Non. Les échecs sont comptés, pas punis. Sans échec tu gagnes trois étoiles, avec trois échecs au plus deux, sinon une."],
        ["Combien y a-t-il de niveaux ?", "Quarante niveaux en quatre mondes de dix : Patrouille, Engrenages, Labyrinthe et Tempête."],
        ["Puis-je jouer sur téléphone ?", "Oui. Tiens le téléphone à la verticale : le niveau pivote pour que le départ soit en bas ; fais glisser le doigt n'importe où pour te diriger."],
        ["Que compte le classement ?", "Les étoiles gagnées sur tous les niveaux réussis : moins d'échecs sur plus de niveaux te fait monter."],
      ],
    },
    streetfootball: {
      intro:
        "Foot de rue est un jeu de foot en 3D gratuit dans ton navigateur : un un contre un sur un terrain au cœur d'un vieil entrepôt. Cours, saute, joue de la tête, reprends le ballon de volée, tacle et remplis ta jauge Super pour une frappe en feu qui renverse l'adversaire. Appuie sur Jouer et tu trouves un adversaire en quelques secondes, ou envoie à un ami le lien de l'écran d'accueil pour jouer en ligne. Un match dure 90 secondes ; en cas d'égalité, le prochain but gagne. Sans téléchargement ni inscription.",
      howTo: [
        "Déplace-toi avec Q et D (ou les flèches) et saute avec Z. Le but que tu attaques est au fond ; le tien est derrière toi.",
        "Appuie sur Espace pour tirer. Au sol c'est une frappe au but, en l'air une volée. Maintiens vers le but pour une frappe forte et rasante, ou vers l'arrière pour un lob.",
        "Appuie sur E pour sauter et faire une tête. Une tête en haut du saut envoie le ballon vers le but.",
        "Appuie sur S pour tacler. Si tu touches le ballon en premier, il part ; si tu ne fais que renverser le joueur, c'est une faute. La deuxième faute vaut un carton jaune, la troisième un rouge, qui donne un but à l'adversaire.",
        "Ballon derrière toi, appuie sur Espace : à partir de la hauteur du genou c'est un retourné, au sol un pivot qui finit en frappe. En courant en arrière sur un ballon qui roule, tu pivotes avec lui tout seul.",
        "Chaque bonne touche remplit ta jauge Super. Pleine, ta prochaine frappe ou tête est un Super : le ballon prend feu et renverse celui qu'il touche.",
      ],
      tips: [
        "Ne poursuis pas le ballon jusque dans ta surface : dépasse-le et laisse le pivot le ressortir.",
        "Garde ton Super pour un ballon devant le but. S'il touche l'adversaire, il tombe, mais le ballon rebondit.",
        "Ne tacle que si tu arrives le premier sur le ballon. Après deux fautes, tu es à un tacle d'offrir un but.",
        "Les têtes gagnent les ballons hauts. Saute tôt quand le ballon redescend vers toi.",
      ],
      faq: [
        ["Je peux jouer avec un ami ?", "Oui. L'écran d'accueil a un lien prêt pour ton ami : envoie-le, et le match commence sur les deux écrans dès qu'il l'ouvre."],
        ["Je peux jouer sur mon téléphone ?", "Oui. Tourne le téléphone sur le côté ; les boutons à l'écran servent à bouger, sauter, faire une tête, tacler et tirer."],
        ["Pourquoi le ballon posé sur le but n'a pas compté ?", "Un but ne compte que si le ballon entre sous la barre. Le dessus de chaque but est fermé par un filet, et le ballon revient en jeu."],
        ["Le jeu est-il terminé ?", "C'est une version de test : nouvelle et encore en réglage. Si quelque chose cloche, dis-le-nous avec Signaler un problème sous le jeu."],
      ],
    },
    penalty: {
      intro:
        "Tirs au but est un jeu de penalty en 3D gratuit dans ton navigateur. Cinq tirs chacun contre Hops, puis mort subite : tu tires et tu gardes les buts. Glisse à travers le ballon pour placer ton tir, courbe ton geste pour l'enrouler en lucarne, ou tente une panenka face à un gardien qui part trop tôt. Dans les buts, lis la course d'élan du tireur et plonge à la frappe. Joue contre Hops en Facile, Normal ou Difficile, ou contre un ami en ligne avec un lien. Sans téléchargement, sans inscription et sans argent : juste du foot.",
      howTo: [
        "Pour tirer, glisse depuis le ballon vers l'endroit du but que tu vises. Plus tu glisses vite, plus la frappe est forte ; seul le dernier geste compte, alors lâche pendant que ton doigt bouge encore.",
        "Courbe ton geste pour enrouler le ballon : un geste qui s'arrondit vers la gauche l'envoie à gauche, vers la droite à droite. Un geste droit part droit.",
        "Appuie sur Panenka (ou maintiens Maj sur ordinateur) pour un ballon piqué qui retombe sous la barre, idéal contre un gardien qui part tôt.",
        "Dans les buts, glisse vers l'endroit où tu veux plonger. Pars à la frappe : trop tôt, un bon tireur le voit et change de côté.",
        "Chaque équipe tire cinq penalties. En cas d'égalité, mort subite : un tir chacun jusqu'à ce que l'un marque et l'autre rate.",
      ],
      tips: [
        "Ras de terre et fort dans un coin bat le gardien plus souvent qu'un tir mou en lucarne. Garde les lucarnes pour quand tu frappes vraiment fort.",
        "Varie tes côtés. En Normal et Difficile, Hops se souvient de tes tirs et commence à deviner juste.",
        "Regarde la course d'élan : une course large d'un côté envoie souvent le ballon en travers. Touche le visage de Hops pour un indice.",
      ],
      faq: [
        ["Je peux tirer des penalties contre un ami ?", "Oui. Choisis Jouer en ligne et envoie-lui le lien. Vous choisissez en même temps, le tir et le plongeon, puis le penalty se joue sur les deux écrans."],
        ["C'est un jeu d'argent ?", "Non. Tirs au but est un jeu de foot gratuit, sans argent, sans paris et sans gains. Tu joues pour le score et ta place au classement."],
        ["Je peux jouer sur mon téléphone ?", "Oui. Tiens le téléphone à la verticale et glisse avec le pouce. Sur ordinateur, ça se joue à la souris."],
        ["Comment je donne de l'effet au ballon ?", "Fais un geste courbé. Plus il s'arrondit, plus le ballon tourne, comme le montre la jauge d'effet pendant que tu glisses."],
      ],
    },
    pool: {
      intro:
        "Billard est un jeu de billard américain (8-ball) gratuit, directement dans ton navigateur. Casse le triangle, choisis les pleines ou les rayées, dégage ta série et envoie la noire dans la blouse que tu as annoncée. La table se comporte comme une vraie : la bille blanche accepte l'effet rétro, l'effet coulé et l'effet latéral, les billes se transmettent un léger entraînement au contact et rebondissent franchement sur les bandes. Affronte Hops en Facile, Moyen ou Difficile, ou joue à deux sur le même téléphone. Sans téléchargement ni inscription.",
      howTo: [
        "Glisse n'importe où sur la table pour faire tourner la queue autour de la blanche. Ton doigt ne fait jamais sauter la queue : elle pivote selon la distance de ton glissement. Touche une bille pour viser droit dessus, et utilise la barre sous la table pour les micro-ajustements.",
        "Tire vers le bas la jauge de puissance à droite, puis relâche pour jouer. Plus tu tires, plus le coup part fort. En vue de dessus, tu peux aussi attraper la queue derrière la bille et la reculer.",
        "Touche la blanche dans le coin de l'écran pour donner de l'effet : frappe en bas pour un effet rétro (la blanche revient), en haut pour un effet coulé (elle suit), à gauche ou à droite pour un effet latéral.",
        "La première bille que tu empoches après la casse détermine ta série : pleines (1 à 7) ou rayées (9 à 15). Empoche les sept, puis la noire. Avant de jouer la noire, tu choisis sa blouse : si elle tombe ailleurs, tu perds la partie.",
        "Une faute donne la bille en main à ton adversaire : blanche empochée, mauvaise série touchée en premier, aucune bille touchée, ou aucune bille qui atteint une bande après le contact.",
      ],
      tips: [
        "Pense toujours au coup d'après : une fois la bille empochée, où va s'arrêter la blanche ? Un peu de rétro ou de coulé te laisse la bille suivante bien placée.",
        "À la casse, tape la bille de tête en plein et fort. Une casse molle laisse le triangle serré et offre une table ouverte à ton adversaire.",
        "Quand tu n'as aucune bonne bille à jouer, fais un coup défensif : cache la blanche derrière tes propres billes pour que ton adversaire n'ait aucun angle de tir.",
      ],
      faq: [
        ["Peut-on jouer au billard à deux ?", "Oui. Choisis le mode 2 joueurs et passe le téléphone à ton adversaire après chaque tour, ou partagez le même ordinateur."],
        ["Que se passe-t-il si j'empoche la noire trop tôt ?", "Tu perds la partie, comme au vrai billard américain. Seule exception : si la noire tombe à la casse, elle est remise sur la mouche."],
        ["Comment donner de l'effet à la bille blanche ?", "Touche la bille blanche dans le coin et déplace le point rouge : en bas pour le rétro, en haut pour le coulé, à gauche ou à droite pour l'effet latéral. La queue se place en conséquence."],
        ["Peut-on jouer sur mobile ?", "Oui. Billard se joue en mode portrait sur téléphone, avec la table à la verticale et les commandes sous tes pouces."],
      ],
    },
    seesaw: {
      intro:
        "Bascule est un jeu d'équilibre coopératif à deux, gratuit dans ton navigateur. Deux amis partagent une planche posée sur un appui : saute sur un bout et l'autre bout envoie ton partenaire en l'air. Sers-toi de ces lancers pour ramasser toutes les friandises de l'écran. Joue sur un clavier, sur un téléphone avec des boutons pour chacun, ou en ligne sur deux téléphones avec un lien. 36 niveaux dans trois mondes, avec des pingouins, des lapins ou le sel et le poivre.",
      howTo: [
        "Le joueur 1 bouge avec Q et D, saute avec Z et plonge avec S. Le joueur 2 utilise les flèches. Sur téléphone, chacun prend un côté de l'écran.",
        "Place-toi sur un bout de la bascule. Quand ton partenaire retombe sur l'autre bout, le tien se lève et te propulse en l'air.",
        "Plus la chute est forte, plus le lancer est haut : laisse-toi tomber d'un bloc haut ou appuie vers le bas en l'air pour plonger sur la planche.",
        "En vol, dirige-toi à gauche ou à droite pour attraper une friandise ou un rebord. Ramasse toutes les friandises pour finir le niveau ; sois rapide pour trois étoiles.",
      ],
      tips: [
        "Avant un lancer, vérifie que celui qui va voler est bien au bout de la planche : c'est là que ça lance le plus haut.",
        "Raté ? La planche reste penchée de ton côté, ton partenaire n'a qu'à resauter.",
        "Loin l'un de l'autre ? Choisis En ligne et envoie le lien : chacun joue sur son téléphone.",
      ],
      faq: [
        ["Peut-on jouer sur deux téléphones ?", "Oui. Choisis En ligne, crée une table et envoie le lien à ton partenaire : chacun joue sur son téléphone."],
        ["Peut-on jouer à deux sur un téléphone ?", "Oui. En Deux joueurs, chacun a ses boutons de son côté de l'écran : gauche, droite, sauter et plonger."],
        ["Comment avoir trois étoiles ?", "Ramasse toutes les friandises vite. Chaque niveau a un temps à battre : fais mieux pour trois étoiles, un peu plus lent pour deux."],
      ],
    },
    threelegged: {
      intro:
        "Course à trois jambes est un jeu gratuit de course à trois jambes en duo, directement dans le navigateur. Ton partenaire et toi avez les jambes intérieures attachées par un ruban rouge, et vous ne courez bien qu'en bougeant comme un seul : vous tapez tous les deux Pas à chaque temps de la musique et Saut ensemble devant chaque haie. Affrontez les équipes de Hops dans la Coupe de la fête du sport, en trois courses, sur un clavier (un ou deux duos), sur un téléphone à l'horizontale ou en ligne jusqu'à quatre duos, chacun sur son appareil. Sans téléchargement.",
      howTo: [
        "Tape Pas à chaque temps. Les temps alternent : sur LIÉ, les jambes attachées avancent, sur DEHORS, les jambes extérieures. Suis les cases de la piste des pas et tape quand chacune touche la ligne jaune.",
        "Vous tapez tous les deux à chaque temps. Pile dans le temps et ensemble, vous faites une grande foulée ; un peu à côté, vous vacillez et ralentissez ; un temps raté (ou deux tapes), vous trébuchez, et deux trébuches de suite vous font tomber tous les deux.",
        "Quand « Sautez ensemble ! » apparaît, tapez Saut tous les deux en moins d'un quart de seconde, juste avant la haie. Trop tard, et vous la percutez.",
        "Sur un clavier, le joueur 1 fait ses pas avec Q et saute avec Z, le joueur 2 fait ses pas avec L et saute avec I ; un second duo utilise V et F, N et J. Sur un téléphone à l'horizontale, chacun a un grand bouton Pas et un bouton Saut dans son coin.",
        "Une coupe compte trois courses : Échauffement, Les haies et La finale, un peu plus rapides à chaque fois. Chaque course donne 4, 3, 2 ou 1 points selon la place, et le duo qui a le plus de points gagne la coupe.",
      ],
      tips: [
        "Tape dans le temps, pas le plus vite possible : une tape en trop compte comme une trébuche.",
        "Comptez à voix haute, « lié, dehors, lié, dehors ». Les duos qui parlent restent en rythme.",
        "Une longue série de foulées dans le temps vous rend un peu plus rapides à chaque fois : une course propre bat une course affolée.",
      ],
      faq: [
        ["Combien de personnes peuvent jouer ?", "Deux joueurs forment un duo. Jouez un duo sur un téléphone, un ou deux sur un clavier, ou de 2 à 8 en ligne, deux par duo. Hops court dans les couloirs vides et fait équipe avec ceux qui viennent seuls."],
        ["Comment gagner une course à trois jambes ?", "En restant en rythme : vous bougez ensemble les jambes attachées, puis ensemble les jambes extérieures, sur un compte régulier. Des petits pas égaux battent les grands pas pressés, et se parler (« lié, dehors ») vous garde ensemble."],
        ["C'est gratuit ?", "Oui. C'est gratuit dans le navigateur sur téléphone et ordinateur, sans téléchargement ni inscription."],
        ["Peut-on jouer en ligne entre amis ?", "Oui. Choisis En ligne, invite tes amis avec un lien ou un code, ou lance une partie rapide. Chacun dirige une jambe d'un duo sur son appareil."],
      ],
    },
    dominorush: {
      intro:
        "Domino Rush est un jeu io gratuit pour 16 joueurs, directement dans ton navigateur, et chacun joue pour soi. Tu cours sur une grande piste de papier et, à chaque pas, tu poses un domino debout derrière toi : ta ligne. Les paquets par terre remplissent ta main. Renverse ta ligne et une vague la parcourt depuis le bout le plus proche de toi ; chaque domino qui tombe te rapporte un point. Un domino qui tombe renverse aussi tous ceux qui sont debout tout près, même ceux des autres, et ces points sont à toi : croise la ligne d'un rival avant de renverser. Mais si une vague lancée par quelqu'un d'autre remonte toute ta ligne pendant que tu es à son bout, tu es renversé. Joue maintenant pour arriver sur une piste déjà animée, ou ouvre une salle de fête et invite tes amis. Pas de chrono, pas de téléchargement, pas d'inscription.",
      howTo: [
        "Dirige avec la souris, les flèches ou ZQSD/WASD. Sur mobile, glisse n'importe où sur la piste et tu cours dans cette direction.",
        "Passe sur les paquets pour remplir ta main. Chaque paquet donne cinq dominos et, tant que tu en as, tu en poses un debout à chaque pas.",
        "Renverse avec Espace, un clic ou le gros bouton Renverser sur mobile. Une vague parcourt ta ligne depuis le bout le plus proche et chaque domino qui tombe rapporte un point. Ton domino suivant commence une nouvelle ligne.",
        "Un domino qui tombe renverse tout domino debout juste à côté, à qui qu'il soit. Croise la ligne d'un rival puis renverse : ta vague saute dans sa ligne et chacun de ses dominos qui tombe est un point pour toi.",
        "Surveille ta ligne. Quand ton coureur clignote en rouge, une vague que tu n'as pas lancée la remonte. Renverse tout de suite : ta propre vague depuis ton bout te protège.",
        "Si la vague d'un autre atteint le domino le plus récent de ta ligne pendant que tu es à côté, tu es renversé et tu vois ta carte de fin : points, plus grosse chute, meilleur rang et temps.",
      ],
      tips: [
        "Renverse souvent quand d'autres coureurs sont près. Une longue ligne rapporte gros, mais c'est aussi une longue mèche.",
        "Les meilleurs points viennent des lignes des autres. Cherche une longue ligne près de toi, traverse-la, puis renverse.",
        "Garde ta main pleine. Sans dominos, tu ne laisses pas de ligne et tu n'as rien à renverser.",
        "Les lignes qui se croisent tombent ensemble. Avant de traverser une longue ligne, pense à la vague qui pourrait l'atteindre en premier.",
        "Un anneau rouge autour de ton coureur, c'est le danger. Renverser tout de suite est presque toujours la réponse.",
      ],
      faq: [
        ["C'est quoi, Domino Rush ?", "Domino Rush est un jeu io de navigateur pour 16 joueurs. Tu poses une ligne de dominos en courant et tu la renverses pour marquer, et une vague peut sauter de ta ligne dans celles des autres."],
        ["Joue-t-on en équipes ?", "Non. Chacun joue pour soi. Hops occupe les places libres sous des noms ordinaires, donc la piste est toujours pleine."],
        ["Comment est-on éliminé ?", "Seulement par une vague lancée par quelqu'un d'autre. Si elle remonte ta ligne jusqu'à son domino le plus récent pendant que tu es à côté, tu es renversé. Renverser ta ligne d'abord te protège."],
        ["Je perds mes points si je suis renversé ?", "Non. Chaque domino tombé pour toi reste dans ton score. La partie s'arrête et ta carte de fin montre ton total."],
        ["Comment jouer avec des amis ?", "Choisis Salle de fête, invite tes amis avec le lien ou le code et choisis combien de places sont pour des personnes. Tout le monde court sur la même piste et Hops joue les places libres."],
        ["Domino Rush est-il gratuit ?", "Oui. Il est gratuit dans le navigateur sur téléphone, tablette et ordinateur, sans téléchargement ni inscription. Connecte-toi pour entrer au classement."],
      ],
    },
    shadowtag: {
      intro:
        "Shadow Tag est un jeu io de chat gratuit pour 16 joueurs, directement dans ton navigateur, et chacun joue pour soi. Le soleil traverse le ciel au-dessus d'une cour de récré et chaque joueur projette une ombre à l'opposé : longue le matin et au coucher, courte à midi, et plus longue quand on est plus grand. Pose ton ombre sur un rival et son éclat passe chez toi. Garde un joueur plus petit tout entier dans ton ombre un instant et il est attrapé, la moitié de son éclat est à toi. L'ombre des arbres protège, et la nuit personne ne peut être attrapé. Joue maintenant pour arriver dans une cour déjà animée, ou ouvre une salle de fête et invite tes amis. Pas de chrono, pas de téléchargement, pas d'inscription.",
      howTo: [
        "Dirige avec la souris, les flèches ou ZQSD/WASD. Sur mobile, glisse n'importe où dans la cour et tu cours dans cette direction.",
        "Passe sur les éclats de soleil répandus dans la cour pour les ramasser. Chacun ajoute de l'éclat, et plus d'éclat te fait grandir.",
        "Regarde le soleil en haut de l'écran. Les ombres pointent à l'opposé : vers l'ouest le matin, vers le nord à midi, vers l'est au coucher, et elles sont plus longues aux deux bouts de la journée.",
        "Place-toi pour que ton ombre tombe sur un autre joueur et son éclat passe dans le tien. Si un joueur plus petit est entièrement dans ton ombre un instant, il est attrapé et tu prends la moitié de son éclat.",
        "Évite l'ombre des plus grands. Un anneau se remplit autour de toi quand une ombre te couvre entièrement : fonce avant qu'il se ferme, ou cours sous un arbre, où rien ne peut te voler ni t'attraper.",
        "Fonce avec Espace, un clic ou le bouton rond Foncer sur mobile. C'est court et il faut un instant pour que ça revienne : sers-t'en pour fuir ou pour rattraper.",
        "Si tu es attrapé, tu vois ta carte de fin : ton plus grand éclat, combien tu en as attrapé, ton meilleur rang et ton temps au soleil.",
      ],
      tips: [
        "Chasse au lever et au coucher du soleil. Les ombres longues portent loin : c'est là que les grands attrapent les petits, et là qu'il faut se cacher quand on est petit.",
        "À midi, on ramasse des éclats à découvert sans grand risque : les ombres sont courtes et il est dur d'attraper qui que ce soit.",
        "Seul un plus grand peut t'attraper, mais n'importe quelle ombre peut te voler de l'éclat. Ne reste pas immobile près des autres.",
        "L'ombre des arbres tourne avec le soleil. Regarde où elle tombe avant de courir t'y abriter.",
        "Un très grand éclat s'échappe peu à peu derrière toi en éclats de soleil. Bouge et attrape encore pour rester en tête.",
      ],
      faq: [
        ["C'est quoi, Shadow Tag ?", "Shadow Tag est un jeu io de navigateur pour 16 joueurs où ce sont les ombres qui attrapent. Ton ombre vole l'éclat de ceux qu'elle couvre, et l'ombre d'un plus grand peut attraper un plus petit."],
        ["Joue-t-on en équipes ?", "Non. Chaque joueur joue pour soi. Hops occupe les places libres sous des noms ordinaires, donc la cour est toujours pleine."],
        ["Pourquoi je ne peux pas attraper un joueur plus grand que moi ?", "Pour attraper, il faut que l'autre joueur soit tout entier dans ton ombre, et une ombre n'est qu'un peu plus large que celui qui la projette. Tu peux quand même voler l'éclat d'un plus grand avec ton ombre."],
        ["Que se passe-t-il la nuit ?", "À la fin de chaque journée, le soleil se couche quelques secondes. La nuit il n'y a pas d'ombre, donc personne ne vole ni n'attrape, puis un nouveau matin commence."],
        ["Comment jouer avec des amis ?", "Choisis Salle de fête, invite tes amis avec le lien ou le code et choisis combien de places sont pour des personnes. Tout le monde court dans la même cour et Hops joue les places libres."],
        ["Shadow Tag est-il gratuit ?", "Oui. Il est gratuit dans le navigateur sur téléphone, tablette et ordinateur, sans téléchargement ni inscription. Connecte-toi pour mettre ton plus grand éclat au classement."],
      ],
    },
    fireflychoir: {
      intro:
        "Firefly Choir est un jeu io de rythme gratuit pour 16 joueurs, directement dans ton navigateur. Tu guides un chœur de lucioles dans un jardin clos à minuit, et tout le jardin suit un seul rythme. Clignote sur le temps et ton chœur chante : un anneau de lumière s'étend et toutes les lucioles sauvages à l'intérieur te rejoignent. Continue de clignoter en rythme pour faire une série, car plus elle est longue, plus ton chant est fort, et un chant plus fort près d'un autre chœur lui prend des lucioles. Clignote à contretemps et ta série perd un cran, tu te tais un instant : c'est le rythme qui gagne, pas la vitesse. Joue et tu arrives dans un jardin déjà en route, ou ouvre une salle de fête pour inviter tes amis. Sans chrono, sans téléchargement et sans inscription.",
      howTo: [
        "Dirige ta luciole de tête avec la souris, les flèches ou ZQSD. Sur téléphone, glisse n'importe où dans le jardin et ton chœur tourne dans ce sens.",
        "Écoute le rythme ou regarde l'anneau en pointillés autour de ton chœur : il se referme sur toi à chaque temps, et les points du bas comptent les temps de chaque phrase.",
        "Clignote sur le temps avec Espace, un clic ou le bouton rond Clignoter sur téléphone. Ton chœur chante et toutes les lucioles sauvages dans l'anneau de lumière le rejoignent.",
        "Clignote temps après temps pour faire une série. Chaque clignement en rythme joue une note plus aiguë, ton anneau va plus loin et ton chant devient plus fort.",
        "Chante près d'un autre chœur avec un chant plus fort et certaines de ses lucioles changent de camp. Un clignement à contretemps te fait perdre un cran de ta série et te rend muet un instant, et un chœur qui arrête de chanter se disperse peu à peu.",
        "Si tu es battu quand ton chœur est presque vide, il se disperse et tu vois ton bilan : ton plus grand chœur, la part du jardin illuminée, ta meilleure série et ton temps.",
      ],
      tips: [
        "Compte avec la musique : un, deux, trois, quatre. Un clignement régulier sur chaque temps vaut bien plus que taper vite, ce qui ne fait que te rendre muet.",
        "N'attaque un autre chœur que si ta série est plus longue que la sienne. Regarde avant de t'approcher.",
        "Les très grands chœurs volent plus lentement et se rattrapent facilement. Un petit chœur avec une longue série peut prendre des lucioles à un géant.",
        "Continue de clignoter même sans rien autour. Ta série reste prête pour le prochain combat et ton chœur ne se disperse pas.",
        "Active le son : le rythme tique doucement et les notes que tu chantes montent avec ta série, tu entends donc quand tu es en rythme.",
      ],
      faq: [
        ["Qu'est-ce que Firefly Choir ?", "Firefly Choir est un jeu io de navigateur qui se joue en rythme. Chaque joueur guide un chœur de lucioles, et clignoter en rythme est la façon d'en réunir plus et d'en prendre aux autres chœurs."],
        ["Taper vite, ça aide ?", "Non. Un clignement à contretemps te fait perdre un cran de ta série et te rend muet un instant, donc un rythme régulier gagne toujours."],
        ["Combien de personnes jouent dans un jardin ?", "Seize chœurs. Les gens arrivent quand ils veulent et Hops guide chaque chœur libre, donc le jardin est toujours plein."],
        ["Comment jouer avec des amis ?", "Choisis Salle de fête, invite tes amis avec le lien ou le code et choisis combien de places sont pour des personnes. Chacun guide son propre chœur."],
        ["Firefly Choir est-il gratuit ?", "Oui. Il est gratuit dans le navigateur sur téléphone, tablette et ordinateur, sans téléchargement ni inscription. Connecte-toi pour mettre ton plus grand chœur au classement."],
      ],
    },
    kitefight: {
      intro:
        "Kite Fight est un jeu io gratuit de combat de cerfs-volants pour 16 joueurs en équipes de deux, directement dans ton navigateur. Ton cerf-volant vole au-dessus d'une mer de nuages dorés et laisse son fil derrière lui. Ramasse des bobines pour allonger ce fil, puis coupe les cerfs-volants rivaux en traversant leurs fils. La partie dorée de chaque fil, juste à côté de son cerf-volant, c'est le cou : croise-la et ce cerf-volant s'envole pour de bon. Croise un fil plus loin et seule sa vieille extrémité tombe, en bobines que tout le monde peut ramasser. Joue tout de suite dans un ciel déjà en pleine partie, ou ouvre un salon et invite tes amis. Pas de chrono, pas de téléchargement, pas d'inscription.",
      howTo: [
        "Dirige à la souris, aux flèches ou avec ZQSD/WASD. Sur téléphone, fais glisser n'importe où dans le ciel et ton cerf-volant tourne dans cette direction.",
        "Ton cerf-volant ne s'arrête jamais. Partout où il passe il laisse son fil, et ce fil mesure le nombre affiché en haut de l'écran.",
        "Passe sur les bobines posées sur les nuages pour les ramasser : chacune ajoute un mètre de fil. Les bobines dorées viennent de fils coupés et disparaissent au bout d'une demi-minute.",
        "Traverse le fil d'un autre cerf-volant pour le couper. Le cou doré et scintillant près du cerf-volant le fait s'envoler ; plus loin, tu coupes la vieille extrémité, qui tombe en bobines.",
        "Maintiens Tirer (Espace, le clic gauche ou le bouton rond sur téléphone) pour voler plus vite. Tirer use du fil : garde-le pour fuir et pour attaquer.",
        "Le fil de ton coéquipier ne risque rien de ta part, ni le tien de la sienne. Quand on coupe ton cou, tu vois ta carte de fin : ton fil le plus long, les cerfs-volants coupés, ton temps en l'air et ton meilleur rang.",
      ],
      tips: [
        "Regarde où vont les cerfs-volants rivaux, pas seulement où ils sont. Si l'un vire vers ton cou doré, tourne fort ou tire.",
        "Un long fil rapporte gros mais c'est aussi une longue cible. Garde-le enroulé près de ton coéquipier.",
        "Coupe les vieilles extrémités des rivaux quand ils sont proches : les bobines tombent juste devant toi.",
        "Attaque un cou par le côté, pas de face, pour que ton propre cou reste derrière toi.",
        "Utilise Tirer par petites poussées. Deux secondes au bon moment valent mieux que dix secondes de fil gaspillé.",
      ],
      faq: [
        ["Qu'est-ce que Kite Fight ?", "Kite Fight est un jeu io de navigateur inspiré des combats de cerfs-volants traditionnels, où chacun essaie de couper le fil des autres. Ici, le fil de chaque cerf-volant est le chemin qu'il a parcouru, et le traverser avec ton cerf-volant le coupe."],
        ["C'est quoi la partie dorée du fil ?", "C'est le cou : les 15 derniers mètres de fil près de chaque cerf-volant. Croise le cou d'un rival et son cerf-volant s'envole ; garde le tien loin des autres."],
        ["Combien de personnes jouent dans un ciel ?", "Seize cerfs-volants, en huit équipes de deux. Les gens arrivent quand ils veulent et Hops fait voler chaque place libre, donc le ciel est toujours plein."],
        ["Comment jouer avec des amis ?", "Choisis Salon entre amis, invite-les avec le lien ou le code et choisis combien de places sont pour des personnes. Les amis assis côte à côte volent dans la même équipe."],
        ["Kite Fight est-il gratuit ?", "Oui. Il est gratuit dans le navigateur sur téléphone, tablette et ordinateur, sans téléchargement ni inscription. Connecte-toi pour mettre ton plus long fil au classement."],
      ],
    },
    goosquad: {
      intro:
        "Goo Squad est un jeu io gratuit pour 16 joueurs en équipes de deux, directement dans le navigateur. Chaque blob est une goutte de slime brillante sur un tapis de découpe vert : sors du territoire de ton équipe, trace une ligne et reviens pour conquérir tout ce qu'elle referme. Écrase tes rivaux en touchant leurs lignes, ranime ton coéquipier quand il se fait écraser et cousez vos boucles pour d'énormes conquêtes. En jouant, tu arrives dans une salle déjà en cours, ou ouvre une salle entre amis et invite-les. Pas de chrono, pas de téléchargement, pas d'inscription.",
      howTo: [
        "Dirige avec la souris, les flèches ou ZQSD/WASD. Sur téléphone, fais glisser n'importe où sur le tapis et ton blob part dans cette direction.",
        "Sur le territoire de ton équipe, tu es à l'abri. Dès que tu en sors, ton blob laisse une ligne de slime derrière lui.",
        "Reviens sur ton territoire : la ligne, et tout ce qu'elle coupe du bord du tapis, devient la slime de ton équipe. La zone rayée montre ce que tu prendrais en rentrant maintenant.",
        "Touche la ligne d'une autre équipe pour écraser ce blob. Si quelqu'un touche ta ligne, ou si tu coupes la tienne, c'est toi qui es écrasé.",
        "Quand la ligne de ton coéquipier touche la tienne, vous conquérez tous les deux d'un coup : une couture. Un blob écrasé laisse un fantôme 5 secondes ; ton coéquipier le ranime en le touchant, un adversaire le fait éclater. On ne peut ranimer qu'une fois toutes les 45 secondes.",
        "Quand ton fantôme disparaît, ta carte s'affiche : ta plus grande part du tapis, tes écrasés et ta durée. Rejouer te remet à côté de ton coéquipier.",
      ],
      tips: [
        "Commence par de petites boucles qui partent et reviennent tout près : les petites conquêtes sûres s'additionnent vite.",
        "Regarde qui approche de ta ligne, pas seulement où tu vas. Rentre dès qu'un rival se tourne vers toi.",
        "Préparez vos boucles à deux : l'un trace un côté, l'autre l'autre côté, et vous vous retrouvez au milieu pour coudre.",
        "Les rivaux sont les plus exposés loin de leur territoire, avec une longue ligne derrière eux. C'est le moment de la couper.",
        "Reste assez près de ton coéquipier pour le ranimer ; un blob ranimé garde le territoire et un bouclier de 3 secondes.",
      ],
      faq: [
        ["Qu'est-ce qu'un jeu io ?", "Un jeu io est un jeu multijoueur rapide dans le navigateur, où beaucoup de joueurs partagent une carte et où l'on peut entrer à tout moment. Goo Squad est un jeu io de territoire : tu t'agrandis en traçant des boucles et tu perds si quelqu'un coupe ta ligne."],
        ["Combien de personnes jouent dans une salle ?", "Seize : huit équipes de deux. Dans une salle entre amis, tes amis prennent des places et Hops occupe les places libres, donc la salle est toujours pleine."],
        ["Comment jouer avec des amis ?", "Choisis Salle entre amis, invite-les avec le lien ou le code et choisis combien de places sont pour des personnes. Les amis assis côte à côte sont dans la même équipe."],
        ["Le jeu a-t-il un chrono ?", "Pas de chrono pendant que tu joues, mais la salle se joue en manches. Quand la plus grande partie du tapis est prise, plus aucune base n'apparaît : écrasé, tu es éliminé sauf si ton partenaire te ranime, et la dernière équipe en jeu (ou la plus grande au bout de trois minutes) gagne la manche. Puis tout le monde repart sur un tapis vierge."],
        ["Goo Squad est-il gratuit ?", "Oui. Il est gratuit dans le navigateur sur téléphone, tablette et ordinateur, sans téléchargement ni inscription. Connecte-toi pour mettre ton plus grand territoire au classement."],
      ],
    },
    huddleup: {
      intro:
        "Huddle Up est un jeu d'ambiance en ligne gratuit pour 2 à 8 amis, directement dans le navigateur. Chacun joue un petit ami tout rond en argile, et un niveau ne se termine que quand vous avez tous passé la porte. Les caisses lourdes demandent plusieurs amis qui poussent en même temps, les rebords trop hauts demandent de monter sur la tête de quelqu'un, et les dalles ne gardent les grilles ouvertes que tant que quelqu'un reste dessus. Jouez jusqu'à quatre sur un clavier, à deux sur un téléphone à l'horizontale ou de 2 à 8 en ligne, chacun sur son appareil. Dix niveaux faits main dans les Collines du Couchant, sans téléchargement.",
      howTo: [
        "Déplace-toi à gauche et à droite et saute. Sur un clavier, le joueur 1 utilise Q, D et Z, le joueur 2 les flèches, le joueur 3 J, L et I, et le joueur 4 F, H et T. Sur un téléphone à l'horizontale, chaque ami a ses boutons de son côté.",
        "Prends la clé et porte-la à la porte. Une fois ouverte, tout le monde doit entrer : le niveau se termine quand le dernier ami est passé.",
        "Chaque caisse indique combien d'amis doivent la pousser ensemble (jamais plus que de joueurs). Poussée dans un trou, elle devient un pont ; contre un rebord, une marche.",
        "Si un rebord est trop haut, un ami reste immobile et un autre saute sur sa tête, puis plus haut.",
        "Les dalles ne gardent leur grille ouverte, ou leur pont en place, que tant qu'assez d'amis ou une caisse sont dessus. Les piques renvoient au départ celui qui les touche.",
      ],
      tips: [
        "Parlez avant de bouger : presque tous les niveaux demandent qu'un ami attende sur une dalle ou serve de marche.",
        "Ne monte pas sur un ami qui va sauter : ton poids bloque son saut.",
        "Trois étoiles : tout le monde dedans, personne ne tombe et vous battez le temps du niveau.",
      ],
      faq: [
        ["Combien de personnes peuvent jouer à Huddle Up ?", "De 2 à 8. Jusqu'à quatre sur un clavier, deux sur un téléphone, ou de 2 à 8 en ligne, chacun sur son appareil."],
        ["Comment jouer en ligne ?", "Choisis En ligne, puis invite tes amis avec un lien ou un code, ou utilise la partie rapide pour trouver un groupe. Chacun dirige son propre ami."],
        ["Huddle Up est-il gratuit ?", "Oui. Il est gratuit dans le navigateur sur téléphone et ordinateur, sans téléchargement ni inscription."],
        ["Que se passe-t-il si quelqu'un part en plein niveau ?", "Le niveau continue avec ceux qui restent, et les caisses et dalles demandent moins d'amis."],
      ],
    },
    cindercove: {
      intro:
        "Cinder Cove est un jeu de feu et d'eau gratuit à deux, directement dans le navigateur. Wick est fait de feu et Drip est faite d'eau : Wick traverse la lave, Drip la mer, et vous ne passez chaque île qu'en vous aidant. Jouez sur un clavier (ZQSD ou WASD et les flèches), sur un téléphone à l'horizontale avec une manette chacun, ou en ligne sur deux appareils, avec le lien d'un ami ou une partie rapide. Dix niveaux faits main sur les Îles du Phare, sans téléchargement.",
      howTo: [
        "Wick se déplace avec A et D et saute avec W (touches physiques Q, D et Z sur un clavier AZERTY). Drip utilise les flèches. Sur un téléphone à l'horizontale, les boutons de Wick sont à gauche et ceux de Drip à droite.",
        "La lave ne fait rien à Wick et la mer ne fait rien à Drip. Si l'un marche dans la flaque de l'autre, vous repartez tous les deux du début. Le goudron violet renvoie n'importe lequel.",
        "Wick ramasse les étincelles orange, Drip les perles bleues.",
        "Montez sur une plaque pour ouvrir sa grille ou allumer son pont lumineux. Souvent, l'un tient la plaque pendant que l'autre passe.",
        "Quand Wick se tient sur une bouche de vapeur, la vapeur monte et soulève Drip. Terminez avec chacun devant sa porte : celle au soleil pour Wick, celle aux vagues pour Drip.",
      ],
      tips: [
        "Parlez-vous : presque tous les niveaux demandent que l'un attende sur une plaque ou une bouche pendant que l'autre avance.",
        "La flaque de l'autre n'est jamais plus large qu'un saut : prenez de l'élan.",
        "Trois étoiles : rentrer, ramasser toutes les étincelles et perles, et battre le temps du niveau.",
      ],
      faq: [
        ["Cinder Cove est-il un jeu feu et eau ?", "Oui. C'est un jeu coopératif feu et eau original fait pour GameLake : l'un est le feu, l'autre l'eau, et chacun ne traverse que ses propres flaques."],
        ["Peut-on jouer sur deux appareils ?", "Oui. Choisis En ligne et envoie le lien à ton ami, ou lance une partie rapide pour jouer avec quelqu'un de nouveau. Chacun joue son personnage sur son appareil."],
        ["Peut-on jouer à deux sur un téléphone ?", "Oui. Tournez le téléphone à l'horizontale : les boutons de Wick sont à gauche, ceux de Drip à droite."],
        ["Cinder Cove ressemble-t-il à Fireboy and Watergirl ?", "Si tu aimes les énigmes de feu et d'eau comme Fireboy and Watergirl, Cinder Cove joue dans le même esprit : deux amis, l'un de feu et l'autre d'eau, chacun avec ses bassins, ses gemmes et sa porte. C'est un jeu original, avec ses propres personnages et niveaux, qui ne fait pas partie de cette série."],
      ],
    },
    heartstring: {
      intro:
        "Heartstring est un jeu de plateforme coopératif gratuit à deux, dans le navigateur. Rosa et Blu, deux petits esprits-lanternes, sont reliés par un fil lumineux, et chaque toit ne s'ouvre que lorsque vous atteignez tous les deux la porte-lanterne. Jouez sur un clavier (ZQSD et les flèches), sur un téléphone avec des boutons pour chacun, ou en ligne sur deux téléphones avec un lien. 48 niveaux faits main dans quatre mondes (Toits aux lanternes, Tour de l'horloge, Col enneigé et Nuit de fête), sans téléchargement.",
      howTo: [
        "Rosa avance avec Q et D, saute avec Z et tire avec S. Blu utilise les flèches. Sur téléphone, chacun prend un côté de l'écran.",
        "Le fil est court : quand il est tendu, il vous retient, et celui qui a les pieds sur un sol ferme retient celui qui est en l'air.",
        "Les blocs roses ne portent que Rosa et les bleus que Blu. La pierre porte les deux. Les murs roses arrêtent Rosa et laissent passer Blu, et les bleus l'inverse.",
        "Montez sur une dalle pour ouvrir sa grille ou allumer un pont de lumière. Les pics vous renvoient tous deux au début du niveau.",
        "Restez sur un sol ferme et maintenez Tirer pour ramener l'autre, même le long d'un mur trop haut pour sauter. Entrez tous les deux dans la porte pour finir et ramassez les trois étoiles en chemin.",
      ],
      tips: [
        "Parlez-vous : presque chaque niveau demande que l'un attende, tienne une dalle ou ancre le fil pendant que l'autre avance.",
        "Un rebord trop haut ? Celui qui peut grimper passe d'abord, puis hisse l'autre.",
        "Suspendu au fil ? Appuyez à gauche ou à droite pour vous balancer vers une étoile.",
      ],
      faq: [
        ["Peut-on jouer sur deux téléphones ?", "Oui. Choisis En ligne, crée une table et envoie le lien à ton partenaire : chacun joue sur son téléphone."],
        ["Peut-on jouer à deux sur un téléphone ?", "Oui. En Deux joueurs, chacun a ses boutons de son côté de l'écran : avancer, sauter et tirer."],
        ["Comment obtenir trois étoiles ?", "Ramassez les trois étoiles du niveau avant d'entrer tous les deux dans la porte. Certaines ne sont accessibles qu'à Rosa ou qu'à Blu."],
        ["Quoi de neuf dans Nuit de fête ?", "Des ballons qui te projettent en l'air (garde Sauter en atterrissant pour rebondir plus haut), des lanternes en papier qui allument les ponts quelques secondes et des crochets : garde Tirer en l'air pour t'y accrocher, et ton partenaire peut se balancer en dessous."],
      ],
    },
    thisorthat: {
      intro:
        "Jouez à Ceci ou Cela gratuitement en ligne avec votre partenaire : choisissez la carte que vous préférez, puis devinez celle qu'il ou elle a choisie. C'est une façon douce de découvrir à quel point vous vous connaissez, et un chouette jeu pour couples. Jouez sur un seul téléphone, ensemble en ligne avec un lien, ou tentez Les 5 du jour, les mêmes cinq questions pour tout le monde chaque jour. 100 questions en cinq packs : Quotidien, Rendez-vous, Voyage, Cuisine et Rêves.",
      howTo: [
        "Choisissez un pack de questions (ou Mélange) et le nombre de manches, puis touchez Commencer. Sur un seul téléphone, vous jouez à tour de rôle en vous passant l'appareil ; en ligne, chacun utilise le sien.",
        "À chaque manche, touchez la carte que vous préférez et validez. Votre choix reste secret jusqu'à la révélation.",
        "Devinez ensuite quelle carte votre partenaire a choisie. Chaque bonne réponse vous rapporte un point.",
        "La révélation montre les deux choix. Des choix identiques font un joli moment ; des choix différents, c'est une nouvelle question à poser.",
        "À la fin, Hops dit à quel point vous étiez en phase et propose un sujet dont parler. Touchez Continuer à découvrir pour une nouvelle série de questions.",
      ],
      tips: [
        "Il n'y a pas de mauvaise réponse. Un choix différent n'est pas un raté, c'est une histoire que vous ne connaissiez pas encore.",
        "Demandez pourquoi. Le meilleur du jeu, c'est la conversation après chaque révélation.",
        "Essayez un pack que vous ne choisiriez pas d'habitude : Rêves fait sortir de belles réponses et Rendez-vous va très bien pour un premier rendez-vous.",
        "Jouez Les 5 du jour ensemble chaque soir : cinq questions prennent environ trois minutes et changent tous les jours.",
        "En couple à distance ? Créez une table en ligne et envoyez le lien. Vous voyez les réponses de l'autre au même moment.",
      ],
      faq: [
        ["Comment jouer à Ceci ou Cela à deux ?", "Chaque manche montre deux cartes. Vous choisissez tous les deux en secret celle que vous préférez, puis vous devinez le choix de l'autre. Après la révélation, vous voyez les points communs, les surprises et qui a deviné juste."],
        ["Peut-on y jouer en ligne en couple ?", "Oui. Choisissez **En ligne**, créez une table et envoyez le lien à votre partenaire. Chacun joue sur son téléphone et les deux réponses sont révélées en même temps."],
        ["Y a-t-il une version quotidienne ?", "Oui. Les 5 du jour, ce sont cinq nouvelles questions chaque jour, les mêmes pour tous, qui comptent pour votre série quotidienne. Jouez-y ensemble sur un seul téléphone avec Même téléphone."],
        ["Combien y a-t-il de questions ?", "Il y a 100 questions en cinq packs : Quotidien, Rendez-vous, Voyage, Cuisine et Rêves. Une partie en utilise 8 ou 12, et le jeu évite celles vues récemment pour rester frais."],
        ["Et si nous choisissons souvent des choses différentes ?", "C'est bon signe, pas mauvais. Les choix différents sont le plus intéressant : chacun est une petite chose que vous venez de découvrir l'un sur l'autre."],
      ],
    },
    bingo: {
      intro:
        "Jouez au loto gratuitement en ligne : loto à 90 boules (cartons de 3 lignes, le loto traditionnel) ou bingo américain à 75 boules. Hops tire les numéros, vous les marquez et criez le premier pour chaque gain : quine, double quine et carton plein. Jouez contre Hops et ses amis, en ligne jusqu'à 8, ou utilisez le tirage pour un loto en famille avec des cartons à imprimer. Sans argent ni inscription.",
      howTo: [
        "Choisissez 90 ou 75 boules, un ou deux cartons et la vitesse, puis commencez.",
        "Hops tire une boule toutes les quelques secondes. Si le numéro est sur votre carton, touchez-le pour le marquer (ou activez Marquer tout seul).",
        "Le gain en jeu est allumé : quine, puis double quine, puis carton plein. Complétez-le et touchez le gros bouton avant les autres.",
        "Le mode Tirage sert au loto à la maison : tirez les boules, affichez le tableau sur la télé, lisez les numéros à voix haute et imprimez six cartons.",
      ],
      tips: [
        "Passez à deux cartons quand vous marquez vite.",
        "Apprends-moi allume les numéros oubliés et montre ce qu'il vous manque.",
        "Surveillez la ligne qui a le moins de numéros restants : c'est votre meilleure chance de quine.",
        "Les amis de Hops crient un instant après avoir gagné : rapide, le gain est à vous.",
      ],
      faq: [
        ["Comment jouer au loto ?", "Chaque joueur a un carton de numéros. On tire les boules une à une et chacun marque les numéros de son carton. Le premier à compléter le gain en jeu (une ligne, deux lignes ou tout le carton) le crie et gagne."],
        ["Qu'est-ce qu'une quine ?", "Une quine, c'est une ligne complète de 5 numéros sur le carton. La double quine, ce sont deux lignes, et le carton plein, les trois lignes."],
        ["Peut-on jouer au loto en ligne entre amis ?", "Oui. Choisissez En ligne puis Jouer avec un ami et envoyez le lien. Jusqu'à 8 joueurs ; la table tire les numéros et vérifie chaque gain."],
        ["Peut-on l'utiliser pour un loto en famille ?", "Oui. Le mode Tirage tire les boules, affiche les numéros sur un tableau, les lit à voix haute et imprime des cartons."],
        ["Faut-il payer ?", "Non. C'est pour le plaisir : gratuit, sans argent, sans pari et sans inscription."],
      ],
    },
    xmasquiz: {
      intro:
        "Jouez gratuitement au Quiz de Noël : 130 questions de Noël en cinq thèmes (traditions de Noël, films de Noël, chansons de Noël, devinettes et quiz emoji), avec quatre réponses et un chrono qui donne des points bonus. Jouez en solo, passez le téléphone autour de la table en mode Soirée, faites les cinq questions du jour chaque jour ou jouez en ligne jusqu'à 8 amis qui répondent en même temps. Chaque réponse est suivie d'une anecdote, sans inscription ni téléchargement.",
      howTo: [
        "Choisissez un thème : quiz de Noël, films, chansons, devinettes, emoji ou mélange, et 10, 15 ou 20 questions.",
        "Lisez la question et touchez l'une des quatre réponses avant la fin du chrono. Une bonne réponse vaut 100 points, plus jusqu'à 100 pour la vitesse.",
        "Après chaque question s'affichent la bonne réponse et une anecdote. Touchez Question suivante pour continuer.",
        "Mode Soirée : de 2 à 6 personnes jouent à tour de rôle sur un téléphone, chacun ses questions. En ligne : tout le monde répond à la même question en même temps, les premières bonnes réponses gagnent des points en plus.",
      ],
      tips: [
        "Lisez les quatre réponses avant de toucher : les mauvaises se ressemblent souvent.",
        "Au quiz emoji, lisez les emojis à voix haute : ils forment souvent le titre dans l'ordre.",
        "Les devinettes décrivent quelque chose qu'on voit à Noël : imaginez le salon le matin du 25.",
        "Bloqué ? Apprends-moi montre la réponse et son histoire (le quiz du jour se joue seul).",
      ],
      faq: [
        ["Quelles sont de bonnes questions pour un quiz de Noël ?", "Un bon quiz de Noël mélange traditions (où est né le sapin de Noël : en Allemagne), films (où s'envole la famille dans Maman, j'ai raté l'avion : Paris), chansons et devinettes. Il y en a 130 ici en cinq thèmes, chacune avec une anecdote."],
        ["Comment jouer en famille ?", "Choisissez Soirée, de 2 à 6 joueurs, et passez-vous le téléphone. Chacun répond à sa question, le meilleur score gagne. Ou jouez En ligne, chacun sur son téléphone."],
        ["Peut-on jouer en ligne ensemble ?", "Oui. Choisissez En ligne puis Jouer avec un ami, envoyez le lien : jusqu'à 8 personnes peuvent rejoindre. Tout le monde reçoit la même question en même temps, dans sa langue."],
        ["Y a-t-il un nouveau quiz chaque jour ?", "Oui. Le quiz du jour propose cinq nouvelles questions chaque jour, les mêmes pour tous, pour comparer vos scores."],
        ["Est-ce gratuit ?", "Oui. C'est gratuit dans le navigateur sur téléphone, tablette et ordinateur, sans compte ni téléchargement."],
      ],
    },
    hopsketch: {
      intro:
        "Jouez gratuitement à Hopsketch, un jeu de dessin à deviner pour 2 à 8 joueurs : à chaque tour, une personne choisit un mot et le dessine, et les autres font la course pour le taper. Les lettres bien placées remplissent vos cases, et le premier à taper le mot entier gagne le tour. En ligne, les amis rejoignent avec un lien depuis leur téléphone ou ordinateur ; sur un seul appareil, on se le passe. Chrono, indices de lettres et récompenses à la fin : un super jeu de soirée, sans inscription ni téléchargement.",
      howTo: [
        "Choisissez En ligne puis Jouer avec un ami, réglez le nombre de joueurs, de tours et de secondes, et envoyez le lien. L'hôte lance la partie quand tout le monde est là (ou jouez sur le Même appareil en vous le passant).",
        "À votre tour, choisissez un mot parmi trois : facile, moyen ou difficile. Les mots difficiles rapportent plus.",
        "Dessinez-le avant la fin du chrono. Ni lettres ni chiffres ! Vous avez un stylo, un feutre, le remplissage, une gomme, des couleurs et trois tailles.",
        "Les autres tapent leurs réponses. Les lettres bien placées remplissent vos propres cases et rapportent quelques points ; le premier à taper le mot entier gagne le tour. Les mauvaises réponses s'affichent pour tous, et Hops vous dit en privé quand vous êtes proche.",
        "Les cases montrent le nombre de lettres du mot, et des lettres apparaissent pour tous à mi-temps et quand il reste un quart. Quand tout le monde a dessiné, le meilleur score gagne.",
      ],
      tips: [
        "Dessinez d'abord la grande forme, puis un détail qui la trahit : des oreilles et des moustaches font d'un rond un chat.",
        "Pour les mots difficiles, dessinez les morceaux : « château de sable », c'est un seau de sable et un château.",
        "Devineurs : continuez à taper. Chaque lettre bien placée remplit vos cases, et une mauvaise réponse ne coûte rien.",
        "Regardez les tirets : le nombre de lettres et d'espaces réduit beaucoup les possibilités.",
      ],
      faq: [
        ["Comment jouer à devine le dessin ?", "Un joueur reçoit un mot secret et le dessine sans lettres ni chiffres ; les autres tapent leurs réponses. Les lettres bien placées se remplissent, et le premier à taper le mot entier gagne le tour et le plus de points. Chacun dessine à son tour."],
        ["Combien de personnes peuvent jouer ?", "De 2 à 8 joueurs. En ligne, chacun joue sur son appareil avec un lien d'invitation. Sur un seul appareil, l'artiste dessine et les autres tapent leurs réponses dessus à tour de rôle."],
        ["Comment marque-t-on des points ?", "Taper le mot gagne le tour : jusqu'à 150 points, moins à mesure que le temps passe. Avant cela, chaque lettre bien placée vaut 5 points. Les mots difficiles multiplient les points, et l'artiste reçoit la moitié des points du gagnant."],
        ["Hopsketch est-il gratuit ?", "Oui. Il est gratuit dans le navigateur sur téléphone, tablette et ordinateur, sans compte, sans téléchargement et sans publicité dans le jeu."],
        ["Peut-on jouer à dessiner et deviner en ligne entre amis ?", "Oui. Choisissez En ligne, puis Jouer avec un ami, et envoyez le lien ou le code. Jusqu'à 8 personnes peuvent rejoindre une table."],
      ],
    },
    hangman: {
      intro:
        "Jouez au pendu gratuitement en ligne : devinez le mot caché lettre par lettre avant que le bonhomme de la potence soit complet. Chaque mot vient avec une catégorie comme indice, par exemple Fruits ou Oiseaux. En Facile vous avez droit à 10 erreurs, en Normal à 7 et en Difficile à 5, avec un nouveau mot du jour chaque jour, un mode à deux sur le même appareil et des tables en ligne pour 2 à 6 amis.",
      howTo: [
        "À côté de la potence, un mot caché attend, une tuile par lettre. La catégorie au-dessus indique de quel genre de mot il s'agit.",
        "Touchez une lettre du clavier ou tapez-la. Si elle est dans le mot, elle apparaît dans toutes les cases où elle se trouve.",
        "Sinon, une partie de plus est dessinée : la tête, le corps, les bras et les jambes du bonhomme (en Facile, la potence se construit d'abord).",
        "Trouvez le mot entier avant d'épuiser vos erreurs. Un indice par manche dévoile une lettre, et les contours en pointillé montrent combien d'essais il reste.",
        "Moins d'erreurs rapportent plus d'étoiles. Le mot du jour est le même pour tout le monde ce jour-là ; à deux, l'un tape un mot secret que l'autre doit deviner.",
      ],
      tips: [
        "Commencez par les voyelles : E et A sont dans presque tous les mots et révèlent vite leur forme.",
        "Essayez ensuite les consonnes courantes, comme S, R, N, T et L, avant les rares comme K, W et Z.",
        "Servez-vous de la catégorie : dès que quelques lettres apparaissent, pensez aux mots de ce groupe qui collent aux cases.",
        "Bloqué ? Touchez Apprends-moi et Hops propose la lettre présente dans le plus de mots encore possibles.",
      ],
      faq: [
        ["Comment jouer au pendu ?", "Un joueur choisit un mot et trace un tiret par lettre ; l'autre propose des lettres. Une bonne lettre remplit ses cases, une mauvaise ajoute un trait au dessin. On gagne en trouvant le mot avant que le dessin soit terminé."],
        ["Par quelle lettre commencer au pendu ?", "Par le E, la lettre la plus fréquente en français, puis A, S, I et N. Les voyelles révèlent le plus vite la forme du mot."],
        ["Combien d'erreurs ai-je le droit de faire ?", "Ici, 10 en Facile (la potence est dessinée aussi), 7 en Normal et pour le mot du jour, et 5 en Difficile, où bras et jambes arrivent par deux."],
        ["Peut-on jouer au pendu à deux ?", "Oui. Choisissez 2 joueurs pour taper chacun votre tour un mot secret sur le même appareil, ou En ligne puis Jouer avec un ami pour jouer de 2 à 6 : une personne tape un mot secret, les autres proposent des lettres à tour de rôle, et le choix du mot passe à la personne suivante à chaque manche."],
      ],
    },
    wordladder: {
      intro:
        "Jouez gratuitement à l'Échelle de mots : transformez le mot de départ en mot d'arrivée en changeant une lettre à la fois, et chaque étape doit être un vrai mot, comme CHAT, CHAR, CHER, CHEF. Facile utilise des mots de 3 lettres, Moyen de 4 et Difficile de 5, avec une échelle du jour et des courses entre amis.",
      howTo: [
        "Vous partez du bas de l'échelle avec le mot de départ. Le mot d'arrivée attend tout en haut.",
        "Touchez une lettre de votre mot, puis sa nouvelle lettre sur le clavier. Si le mot existe, il devient le barreau suivant. Vous pouvez aussi taper un mot entier puis Entrée.",
        "Changez exactement une lettre par étape, sans déplacer les autres. Un mot absent de la liste, ou plus d'une lettre changée, est refusé.",
        "Le par est le plus petit nombre d'étapes possible. Arrivez dans le par pour trois étoiles ; Annuler retire une étape quand vous voulez.",
        "Montrer une étape joue le barreau suivant pour vous, mais coûte une étoile. L'échelle du jour fait 4 lettres et c'est la même pour tout le monde.",
      ],
      tips: [
        "Regardez d'abord le mot d'arrivée et comptez les lettres déjà en place. Changez les autres une par une.",
        "Les voyelles sont les plus dures à changer. Prévoyez tôt l'étape qui change une voyelle.",
        "Bloqué ? Changez pour une étape une lettre déjà bonne : un petit détour ouvre souvent le chemin.",
        "Écoutez Hops : il vous dit si une étape vous a rapproché, laissé au même point ou éloigné de l'arrivée.",
      ],
      faq: [
        ["Comment marche une échelle de mots ?", "On change une lettre à la fois pour aller du mot de départ au mot d'arrivée, et chaque mot intermédiaire doit exister. De CHAT à CHEF : CHAT, CHAR, CHER, CHEF."],
        ["Qui a inventé l'échelle de mots ?", "Lewis Carroll, l'auteur d'Alice au pays des merveilles, l'a publiée en 1879 sous le nom de « Doublets »."],
        ["L'Échelle de mots est-elle gratuite ?", "Oui. Elle est gratuite dans le navigateur, sur téléphone, tablette ou ordinateur, sans téléchargement ni compte."],
        ["Peut-on jouer avec un ami ?", "Oui. Choisissez Course, puis Jouer avec un ami pour envoyer un lien. Vous avez la même échelle et le premier arrivé gagne."],
      ],
    },
    groups: {
      intro:
        "Groupes de mots est un jeu gratuit d'associations : seize mots cachent quatre groupes de quatre, à vous de trouver ce qui les relie. Certains mots vont dans deux groupes, alors réfléchissez avant de valider. Quatre erreurs et la manche est finie. Niveaux de Facile à Difficile, une grille du jour chaque jour et des courses contre un ami.",
      howTo: [
        "Regardez les seize mots et repérez-en quatre qui ont quelque chose en commun : une sorte de chose, un mot qui complète une expression ou un motif caché.",
        "Touchez les quatre mots, puis Valider. Si c'est juste, ils deviennent une barre colorée avec le nom du groupe.",
        "Chaque erreur vous coûte une de vos quatre punaises rouges. Si trois des quatre étaient justes, Hops vous dit qu'il en manque un.",
        "Les groupes ont quatre niveaux : jaune (le plus facile), vert, bleu et rose (jeu de mots). Facile utilise les deux premiers ; Moyen, un de chaque ; Difficile, les plus retors.",
        "Mélanger change les mots de place et révèle souvent un lien. Avec Apprends-moi, Hops vous donne le groupe le plus facile qui reste et un de ses mots.",
      ],
      tips: [
        "Trouvez d'abord un mot qui ne peut aller que dans un seul groupe, puis construisez le groupe autour.",
        "Méfiez-vous des pièges : si cinq mots semblent aller dans un groupe, l'un d'eux appartient à un autre.",
        "Dites les mots avec un trou devant ou derrière, comme POISSON-___ ou ___ DE MER.",
        "Regardez à l'intérieur des mots longs : ils cachent parfois un animal, un nombre ou un autre mot. Le groupe rose est souvent un jeu de mots.",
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
        "Une grille de mots croisés gratuite chaque jour, pleine en 9×9, et de nouvelles grilles quand tu veux, en Facile, Moyen et Difficile. La grille est toujours pleine : le niveau change seulement la difficulté des mots et des définitions. Résous-la seul, affronte un ami sur la même grille ou remplissez-en une ensemble.",
      howTo: [
        "Choisis Facile, Moyen ou Difficile et appuie sur Jouer. Chaque niveau a la même grille 9×9 pleine ; les plus durs utilisent des mots plus rares et des définitions plus malicieuses.",
        "Touche une case et écris avec le clavier de l'écran ou le tien. Touche la même case une deuxième fois pour passer d'horizontal à vertical.",
        "La définition du mot en cours s'affiche au-dessus de la grille (à côté sur ordinateur). Ses flèches, ou Tab et Entrée, passent à la suivante.",
        "Vérifier marque en rouge les lettres fausses, Révéler remplit la case où tu es et Crayon écrit en gris quand tu hésites. Touche le chrono pour faire une pause : la grille se cache jusqu'à ton retour.",
        "Remplis toutes les cases correctement pour finir. Jouer avec un ami te donne un code : en Défi chacun résout la même grille et le plus rapide gagne, en Ensemble vous remplissez une seule grille côte à côte.",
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
        ["Comment commencer des mots croisés ?", "Lisez toutes les définitions une fois et remplissez d'abord celles dont vous êtes sûr, en commençant par les mots courts. Chaque réponse donne des lettres aux mots qui la croisent, et la suite devient plus facile."],
        ["Comment progresser aux mots croisés ?", "Jouez un peu chaque jour : la grille du jour prend quelques minutes. Utilisez Vérifier avant Révéler pour trouver la réponse vous-même, et passez de Facile à Difficile quand Facile devient rapide."],
      ],
    },
    bubbleshooter: {
      intro:
        "Jouez gratuitement à Bubble Shooter en ligne : visez avec le lanceur lumineux, rebondissez sur les bords et réunissez trois bulles de la même couleur pour les éclater. Des niveaux sans fin sur un plateau de nuit tout calme, chacun avec son objectif et un nombre de tirs limité : vider le plateau, libérer les lanternes prisonnières, faire tomber des bulles ou atteindre un score. Bulles spéciales, bonus gagnés en jouant et jusqu'à trois étoiles par niveau. Sans téléchargement, pensé pour le téléphone.",
      howTo: [
        "Glissez n'importe où au-dessus du lanceur pour viser et relâchez pour tirer. Sur écran tactile, vous pouvez aussi glisser de gauche à droite sur la bande du bas (là où sont les poches) et relâcher là, pour que votre pouce ne cache jamais la ligne de visée. Sur ordinateur, les flèches visent et la barre d'espace tire.",
        "La bulle se colle là où elle touche une autre bulle ou le plafond. Réunissez au moins trois bulles de la même couleur et elles éclatent. Les bulles qui ne tiennent plus à rien tombent dans les cinq poches à points du bas, qui valent 100, 250, 500, 250 et 100 points.",
        "Chaque niveau affiche en haut son objectif et vos tirs restants : vider le plateau, libérer les lanternes prisonnières (en faisant tomber leurs bulles), faire tomber un certain nombre de bulles ou atteindre un score. Les tirs qu'il vous reste quand vous gagnez rapportent un bonus.",
        "Touchez le lanceur (ou appuyez sur S) pour échanger avec la bulle suivante. Seules les couleurs encore présentes sur le plateau sortent.",
        "Les bulles spéciales arrivent petit à petit : bombe, arc-en-ciel, étoile, glace et enchaînée. Vos bonus (Boule de feu, Bombe, Arc-en-ciel et Visée longue) sont sous le plateau : touchez-en un, ou appuyez sur 1 à 4, pour le charger.",
        "Dans les niveaux plus avancés, le plafond descend d'une rangée tous les quelques tirs (dès le premier niveau en Difficile). Si une bulle franchit la ligne du bas, ou si vos tirs s'épuisent avant l'objectif, recommencez simplement le niveau.",
      ],
      tips: [
        "Coupez au lieu de seulement éclater : éclater les quelques bulles auxquelles pend une grosse grappe la fait tomber en entier, et chaque bulle qui tombe rapporte plus qu'une bulle éclatée.",
        "Faites tomber les grappes au milieu : les bulles tombent à peu près sous l'endroit où elles pendaient, et la poche du milieu vaut 500.",
        "Gardez le combo. Chaque tir d'affilée qui éclate quelque chose fait monter le multiplicateur, jusqu'au double des points : un tir qui n'éclate rien coûte donc plus qu'il n'y paraît.",
        "Servez-vous des bords. Un tir en rebond envoie votre bulle derrière les obstacles et dans des trous inaccessibles en ligne droite.",
        "Dégelez les bulles de glace et libérez les bulles enchaînées en éclatant quelque chose juste à côté avant de compter sur elles.",
        "Gardez vos bonus pour les niveaux qui en ont besoin : une Boule de feu au cœur d'un niveau Boss vaut bien plus que sur un plateau facile.",
        "Chaque couleur a son symbole (cœur, étoile, feuille, goutte, lune et fleur), vous pouvez donc aussi associer par forme. Bloqué ? Touchez Apprends-moi et Hops vous montre le meilleur tir.",
      ],
      faq: [
        ["Comment gagner à Bubble Shooter ?", "Atteignez l'objectif du niveau avant d'être à court de tirs et avant qu'une bulle ne franchisse la ligne du bas. Vider tout le plateau gagne toujours, quel que soit l'objectif. Visez les bulles qui retiennent de gros groupes : tout ce qui pend en dessous tombe d'un coup."],
        ["Combien y a-t-il de niveaux ?", "Il n'y a pas de fin. Facile, Moyen et Difficile sont chacun un parcours de niveaux 1, 2, 3 et ainsi de suite, et votre progression et vos étoiles sont enregistrées séparément pour chacun. Chaque niveau est construit à partir d'une forme (rangées, cœur, losange, arche, colonnes, zigzag, entonnoir, anneaux ou ailes) et il est le même pour tous les joueurs. La difficulté monte pas à pas, et un niveau sur 10 est un niveau Boss plus corsé."],
        ["Comment libérer les lanternes ?", "Les lanternes sont prisonnières de bulles qui ne s'associent à aucune couleur. Pour en libérer une, faites tomber sa bulle : éclatez ou coupez les bulles qui la relient au plafond, et elle se détache. Regardez ce qui retient la lanterne, pas la lanterne elle-même."],
        ["À quoi servent les bulles spéciales ?", "La bombe fait sauter deux anneaux de bulles autour d'elle quand votre tir la touche ou qu'une bulle voisine éclate. L'arc-en-ciel rejoint n'importe quel groupe de couleur. L'étoile éclate toutes les bulles de la couleur avec laquelle vous la touchez. La glace ne s'associe pas tant qu'une bulle voisine n'a pas éclaté pour la dégeler. L'enchaînée reste accrochée même quand tout autour se détache, jusqu'à ce qu'une bulle voisine éclate."],
        ["Comment obtenir des bonus ?", "Vous en avez quelques-uns au départ et vous en gagnez d'autres en jouant, jamais en payant : en finissant un niveau avec 3 étoiles pour la première fois, en finissant chaque 5e niveau et en gagnant le défi du jour. La Boule de feu traverse toutes les bulles sur son chemin en rebondissant sur les bords ; la Bombe explose là où elle atterrit ; l'Arc-en-ciel éclate tous les groupes de couleur qu'il touche ; la Visée longue affiche la ligne de visée complète et le point d'arrivée pendant 4 tirs."],
        ["Comment fonctionnent les étoiles ?", "Gagner un niveau donne une étoile. La barre d'étoiles en haut indique les scores de la deuxième et de la troisième. Les grosses chutes, la poche du milieu, les combos et les tirs restants (chacun rapporte un bonus) permettent d'en décrocher trois."],
        ["Quelle différence entre Facile, Moyen et Difficile ?", "Facile commence avec moins de couleurs, affiche la ligne de visée complète et ne fait descendre le plafond que bien plus tard. Moyen et Difficile commencent avec plus de couleurs et de rangées et affichent une ligne de visée plus courte ; en Difficile, le plafond descend tous les quelques tirs dès le premier niveau."],
        ["Y a-t-il un niveau du jour à Bubble Shooter ?", "Oui. Le défi du jour est un niveau spécial par jour, le même pour tous les joueurs, avec son propre classement. Le gagner rapporte aussi des bonus."],
        ["Bubble Shooter est-il gratuit ?", "Oui. Jouez gratuitement dans votre navigateur sur téléphone, tablette ou ordinateur, sans téléchargement, sans compte et sans rien à acheter."],
        ["Les daltoniens peuvent-ils jouer ?", "Oui. Chaque couleur de bulle porte aussi son propre symbole : vous pouvez associer les bulles par forme."],
      ],
    },
    watersort: {
      intro:
        "Jouez gratuitement à Water Sort en ligne : versez l'eau colorée d'un bocal à l'autre jusqu'à ce que chaque bocal ne contienne qu'une couleur. Un jeu de tri de couleurs apaisant avec des centaines de niveaux, un défi du jour, un bocal en plus quand il le faut et un bouton Apprends-moi qui montre le prochain versement. Sans téléchargement, pensé pour le mobile.",
      howTo: [
        "Touchez un bocal pour le prendre, puis touchez un autre bocal pour verser dedans.",
        "L'eau ne va que sur la même couleur ou dans un bocal vide. Toutes les couches de la couleur du dessus se versent ensemble, autant qu'il en rentre.",
        "Chaque bocal contient 4 couches. Un bocal plein d'une seule couleur reçoit un bouchon doré : il est terminé.",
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
    rivercrossing: {
      intro:
        "Jouez gratuitement à Traversée du fleuve en ligne : faites passer renards et poules de l'autre côté du fleuve dans une petite barque, sans que personne ne soit mangé. Un casse-tête de logique apaisant avec sept niveaux, du fermier et du renard jusqu'à six couples, des étoiles selon le nombre minimal de traversées, un fleuve du jour et un bouton Apprends-moi qui montre la prochaine traversée. Sans téléchargement, pensé pour le mobile.",
      howTo: [
        "Tout le monde commence sur la rive de départ (à gauche sur ordinateur, en bas sur téléphone). Touchez un animal pour le mettre dans la barque, ou touchez-le à nouveau dans la barque pour l'en faire sortir.",
        "Appuyez sur Traverser le fleuve. La barque gagne l'autre rive et les animaux débarquent.",
        "Ne laissez jamais sur une rive plus de renards que de poules, sinon les poules sont mangées. Hops vous prévient et la traversée ne compte pas.",
        "La barque ne porte que quelques animaux (le nombre est indiqué) et ne peut pas naviguer sans personne à bord. Au premier niveau, c'est le fermier qui rame : la barque peut donc partir vide, et le renard ne doit jamais rester seul avec la poule, ni la poule avec le maïs.",
        "Amenez tout le monde sur la rive sûre, à droite. Moins de traversées donnent plus d'étoiles : égalez le meilleur nombre possible (le par) pour en avoir trois. Terminez un niveau avec une étoile pour ouvrir le suivant.",
      ],
      tips: [
        "Vérifiez les deux rives après chaque traversée, pas seulement la barque : le danger est sur la rive que vous venez de quitter et sur celle que vous venez de rejoindre.",
        "Faire passer les renards en premier est souvent sans risque, car une rive sans poule peut accueillir autant de renards qu'on veut.",
        "Ramener un animal n'est pas une erreur. Presque toutes les solutions font revenir quelqu'un au moins une fois pour protéger les deux rives.",
        "Bloqué ? Appuyez sur Annuler pour reprendre une traversée, ou sur Apprends-moi : Hops charge la barque avec les prochains animaux d'une solution la plus courte et dit pourquoi.",
        "Le niveau 4, Trois et trois, est le casse-tête classique. Le meilleur résultat possible est de 11 traversées, et notre guide les montre toutes.",
      ],
      faq: [
        ["Comment jouer à Traversée du fleuve ?", "Touchez les animaux pour charger la barque, appuyez sur Traverser le fleuve et amenez tout le monde sur l'autre rive. Si une rive compte un jour plus de renards que de poules, les poules sont mangées : choisissez donc avec soin qui embarque."],
        ["Traversée du fleuve est-il le casse-tête des missionnaires et des cannibales ?", "Oui. Le niveau 4 est ce casse-tête classique, avec des poules à la place des missionnaires et des renards à la place des cannibales. Les autres niveaux sont le casse-tête du renard, de la poule et du maïs, et des versions plus grandes avec des barques plus grandes. Les joueurs le connaissent sous le nom de « Missionnaires et cannibales »."],
        ["Tous les niveaux ont-ils une solution ?", "Oui. Chaque niveau est vérifié par un solveur avant que vous le jouiez, et le par est le nombre de traversées de sa solution la plus courte. Apprends-moi montre toujours une traversée qui mène encore à la victoire, ou vous dit si la position est sans issue."],
        ["Comment fonctionne le fleuve du jour ?", "Chaque jour, un nouveau fleuve, le même pour tous les joueurs, avec son propre classement. Il change à minuit et ne revient pas avant plusieurs semaines."],
        ["Traversée du fleuve est-il gratuit ?", "Oui. Jouez gratuitement dans le navigateur sur mobile, tablette ou ordinateur, sans téléchargement ni compte."],
      ],
    },
    snake: {
      intro:
        "Le jeu du serpent classique, sur une pelouse de jardin. Dirigez le serpent, mangez des pommes, des baies et des poires dorées, et devenez le plus long possible sans vous mordre la queue.",
      howTo: [
        "Pour tourner, glissez le doigt sur le plateau, utilisez les flèches ou les touches W, A, S, D, ou touchez la croix à l'écran.",
        "Les pommes et les baies rapportent 10 points et vous allongent d'une case. Une poire dorée vaut 50 points et vous fait grandir de trois.",
        "Mangez vite, l'un après l'autre, pour faire grimper un multiplicateur de combo jusqu'à ×5.",
        "En Facile et en Moyen, vous pouvez traverser les bords pour réapparaître de l'autre côté. En Difficile, les bords sont des murs et le serpent va au plus vite.",
        "La partie se termine quand le serpent se mord (ou heurte un mur en Difficile). Atteignez une longueur de 10 pour que la partie compte comme une victoire.",
      ],
      tips: [
        "Quand vous êtes long, restez sur le pourtour du plateau et gardez le centre libre.",
        "Préparez votre virage avant d'arriver sur la nourriture, pas au dernier moment : c'est un virage serré à pleine vitesse qui met fin à la plupart des parties.",
        "Les poires dorées ne restent pas longtemps. Allez-y quand la voie est libre, pas en vous faufilant dans un passage étroit.",
      ],
      faq: [
        ["Peut-on jouer au snake sur téléphone ?", "Oui. Glissez le doigt n'importe où sur le plateau pour tourner, ou utilisez la croix directionnelle à l'écran."],
        ["Le jeu du serpent est-il gratuit ?", "Oui. Jouez gratuitement dans votre navigateur, sans téléchargement. Votre meilleur score est enregistré pour chaque vitesse."],
        ["Quelle est la différence entre les vitesses ?", "Facile est lent et permet de traverser les bords, Moyen est plus rapide, et Difficile est le plus rapide, avec des murs et plus de points."],
        ["Comment finir le jeu du serpent ?", "Le jeu du serpent n'a pas de dernier niveau : on joue pour le meilleur score, et atteindre une longueur de 10 compte comme une victoire. Pour aller loin, longez les bords quand le serpent est long et tournez avant la nourriture, pas dessus."],
        ["Comment marche le combo ?", "Mangez la nourriture suivante peu après la précédente et le multiplicateur grimpe jusqu'à ×5. Si vous tardez trop, il retombe à ×1."],
      ],
    },
    tictactoe: {
      intro:
        "Le morpion sur un plateau en argile douce : affrontez Hops la tortue sur trois niveaux, ou passez-vous le téléphone pour jouer à deux sur le même écran. Vous pouvez aussi jouer au morpion en ligne avec un ami : envoyez-lui un lien et il vous rejoint depuis son téléphone ou son ordinateur.",
      howTo: [
        "Vous avez le X à la craie blanche et Hops joue le O à la craie jaune. Chacun à votre tour, placez un symbole dans une case vide.",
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
    karuta: {
      intro:
        "Jouez gratuitement au karuta du Hyakunin Isshu, le jeu de cartes japonais fondé sur un recueil de 100 poèmes classiques. Le lecteur lit un poème et vous devez toucher avant Hops la carte qui porte sa seconde moitié. Avec le rōmaji, on peut jouer même sans lire le japonais.",
      howTo: [
        "Chaque côté dispose ses cartes (8, 12 ou 15 selon la difficulté). Une carte ne montre que la seconde moitié d'un poème, en kana.",
        "Le lecteur lit un poème : d'abord la première moitié, puis la seconde. Certains poèmes correspondent à des cartes absentes de la table : ce sont des cartes mortes.",
        "Touchez la bonne carte avant Hops. Si elle est de votre côté, elle quitte la table ; si vous la prenez du côté de Hops, vous lui envoyez une des vôtres.",
        "Toucher la mauvaise carte, ou n'importe quelle carte pendant une carte morte, est une faute : Hops vous envoie une de ses cartes et vous ne pouvez plus prendre ce poème.",
        "Le premier à vider son côté gagne.",
      ],
      tips: [
        "Chaque poème est fixé après ses premiers sons, les syllabes décisives (kimariji). Activez l'option pour les apprendre.",
        "Sept poèmes sont fixés dès le premier son : mu, su, me, fu, sa, ho, se. Commencez par eux.",
        "En Facile, vous pouvez attendre la seconde moitié ; en Difficile, Hops frappe juste après les syllabes décisives.",
      ],
      faq: [
        ["Qu'est-ce que le Hyakunin Isshu ?", "Un recueil de 100 poèmes de 100 poètes, réuni au XIIIe siècle. Son jeu de cartes, le karuta, est très populaire au Japon, surtout au Nouvel An."],
        ["Faut-il lire le japonais ?", "Non. Activez le rōmaji : le lecteur et les cartes affichent les poèmes en lettres latines."],
        ["Qu'est-ce qu'une carte morte ?", "Un poème dont la carte n'est pas sur la table. Il est lu aussi : ne touchez rien avant un poème que vous voyez."],
      ],
    },
    daifugo: {
      intro:
        "Jouez gratuitement au Président, le jeu de cartes appelé Daifugō (大富豪) au Japon. Débarrassez-vous de vos cartes avant les autres en battant chaque coup, nettoyez la table avec un 8 et renversez l'ordre avec une révolution. Affrontez trois adversaires en Facile, Moyen ou Difficile, en 3 ou 5 manches.",
      howTo: [
        "On distribue 53 cartes à quatre joueurs : les 52 et un joker. Celui qui a le 3 de carreau ouvre la première manche.",
        "On ouvre avec une carte, un groupe de même valeur (de 2 à 4) ou une suite de 3 cartes ou plus dans une couleur. Les suivants doivent jouer la même forme plus forte, ou passer.",
        "Le 3 est la plus faible, le 2 la plus forte ; le joker remplace n'importe quelle carte. Quand tous les autres passent, la table est nettoyée et le dernier à avoir joué rouvre.",
        "Tout coup avec un 8 nettoie la table aussitôt. Un carré déclenche une révolution : jusqu'à la suivante, les petites cartes battent les grandes.",
        "Le premier à finir devient Président, puis Vice-président, Pauvre et Misérable. À la manche suivante, le Misérable donne ses 2 meilleures cartes au Président et en reçoit 2 ; le Pauvre et le Vice-président en échangent 1.",
      ],
      tips: [
        "Posez tôt vos petites cartes isolées, pendant que les autres jouent encore bas.",
        "Gardez un 2 ou le joker pour reprendre la main au bon moment.",
        "Comptez les jokers et les 2 déjà joués : une fois partis, vos as dominent.",
      ],
      faq: [
        ["Le Président, c'est le Daifugō ?", "Oui. Daifugō (大富豪) est le nom japonais ; ailleurs on l'appelle le Président."],
        ["À quoi sert le 8 ?", "Tout coup contenant un 8 termine le tour aussitôt et vous rouvrez."],
        ["Qu'est-ce qu'une révolution ?", "Poser un carré renverse l'ordre : le 3 devient la plus forte et le 2 la plus faible, jusqu'à une autre révolution."],
      ],
    },
    tarot: {
      intro:
        "Joue au tarot gratuitement en ligne, le jeu de cartes des tables de café, à 3, 4 ou 5 joueurs. Avec les 78 cartes (quatre couleurs avec le cavalier, 21 atouts et l'Excuse), un joueur prend et joue contre les autres pour réaliser les points que demandent ses bouts. Joue contre Hops en Facile, Normal ou Difficile, ou en ligne avec tes amis, en 3, 5 ou 10 donnes.",
      howTo: [
        "Chacun reçoit le même nombre de cartes (24 à 3 joueurs, 18 à 4, 15 à 5) et quelques-unes vont face cachée au milieu : le chien.",
        "Chacun parle à son tour : Petite, Garde, Garde sans ou Garde contre, toujours plus haut, ou passe. Le plus fort enchérisseur est le preneur et joue seul contre les autres (à 5, il appelle un roi et celui qui l'a joue avec lui).",
        "En Petite ou en Garde, le preneur retourne le chien, le prend dans sa main et fait son écart du même nombre de cartes : ni roi ni bout. En Garde sans, le chien compte pour lui sans être vu ; en Garde contre, il va à la défense.",
        "Il faut fournir à la couleur demandée. Sans elle, tu dois couper, et monter au-dessus des atouts déjà joués si tu peux ; sans atout, tu défausses ce que tu veux. L'Excuse se joue à tout moment et ne se perd jamais.",
        "À la fin, le preneur compte les points de ses plis. Les trois bouts (le petit, le 21 et l'Excuse) fixent le contrat : 56 points sans bout, 51 avec un, 41 avec deux, 36 avec les trois. S'il réussit, chaque défenseur le paie ; s'il chute, c'est lui qui paie.",
      ],
      tips: [
        "Prends sur tes atouts et tes bouts : une dizaine d'atouts avec un ou deux bouts fait une bonne Garde à 4.",
        "En défense, charge les plis gagnés par ton camp avec tes rois et tes honneurs, et laisse le moins de points possible au preneur.",
        "Protège le petit : s'il tombe chez l'adversaire, le preneur perd un bout. Le mener au dernier pli rapporte la prime du petit au bout.",
      ],
      faq: [
        ["Comment compter les points au tarot ?", "Les bouts et les rois valent 4,5 points, les dames 3,5, les cavaliers 2,5, les valets 1,5 et les autres cartes 0,5, soit 91 en tout. Le preneur doit faire 36 à 56 points selon ses bouts ; la donne vaut 25 plus l'écart, multiplié par le contrat (×1, ×2, ×4 ou ×6)."],
        ["Qu'est-ce qu'une poignée ?", "Avec beaucoup d'atouts, tu peux les montrer en jouant ta première carte : 10, 13 ou 15 atouts à 4 joueurs (simple, double, triple poignée). Elle rapporte 20, 30 ou 40 points au camp qui gagne la donne."],
        ["Comment joue-t-on au tarot à 5 ?", "Chacun a 15 cartes et le chien en a 3. Le preneur appelle un roi : celui qui l'a joue avec lui, en secret jusqu'à ce que le roi tombe, et ils partagent le gain."],
        ["Peut-on jouer au tarot gratuitement contre l'ordinateur ?", "Oui : ici tu joues contre Hops à trois niveaux, sans inscription ni téléchargement, ou en ligne avec 2 à 4 amis."],
      ],
    },
    koikoi: {
      intro:
        "Jouez gratuitement au Koi-Koi, le grand classique à deux du hanafuda (les cartes à fleurs japonaises). Associez les cartes du même mois, réunissez des combinaisons appelées yaku et, quand vous en faites une, décidez : vous arrêter et marquer, ou annoncer koi-koi et continuer pour plus. Affrontez Hops en Facile, Moyen ou Difficile sur 3, 6 ou 12 mois.",
      howTo: [
        "Les 48 cartes montrent les fleurs de 12 mois, quatre cartes par mois. Chaque joueur reçoit 8 cartes et 8 autres sont posées face visible sur la table.",
        "À votre tour, jouez une carte. Si la table montre la même fleur (le même mois), vous prenez les deux ; si deux correspondent, choisissez-en une ; si trois correspondent, prenez les quatre. Sinon, votre carte reste sur la table.",
        "Puis la carte du dessus de la pioche est retournée et fait de même.",
        "Les cartes prises forment des combinaisons (yaku) : Trois lumières, Lespédèze-cerf-papillons, les rubans rouges à poème, les rubans bleus, 5 animaux, 5 rubans, 10 simples et d'autres.",
        "Quand vous faites une nouvelle combinaison, vous choisissez : Arrêter pour marquer maintenant, ou Koi-koi pour continuer. Si Hops marque avant vous après votre koi-koi, vous n'avez rien. 7 points ou plus comptent double.",
      ],
      tips: [
        "Les lumières et la coupe de saké valent le plus : prenez-les dès que possible.",
        "Surveillez les cartes de Hops : s'il lui manque une carte pour une combinaison, prenez-la ou ne la laissez pas sur la table.",
        "Annoncez koi-koi tôt avec un petit score ; arrêtez-vous quand Hops approche d'une combinaison ou que votre main s'épuise.",
      ],
      faq: [
        ["Comment jouer au Koi-Koi ?", "Jouez une carte pour prendre une carte du même mois sur la table, puis retournez la pioche et faites de même. Réunissez des yaku et, quand vous en faites un, arrêtez-vous ou annoncez koi-koi."],
        ["Que veut dire koi-koi ?", "« Viens, viens » : vous continuez pour marquer plus. Si l'adversaire marque avant vous, vous n'avez rien ce mois-là."],
        ["Quels sont les meilleurs yaku ?", "Cinq lumières (10 points), Quatre lumières (8), Quatre lumières sous la pluie (7), puis Trois lumières, Lespédèze-cerf-papillons et les rubans (5 chacun)."],
        ["Joue-t-on de l'argent ?", "Non. Ici le Koi-Koi se joue uniquement aux points contre Hops. Rien n'est misé ni acheté."],
      ],
    },
    gomoku: {
      intro:
        "Jouez au gomoku gratuitement en ligne, le jeu japonais du cinq en ligne (五目並べ). Chacun à son tour pose une pierre sur un plateau de 15×15, et le premier à en aligner cinq gagne. Affrontez Hops en Facile, Moyen ou Difficile, un ami sur le même appareil, ou quelqu'un en ligne grâce à un lien.",
      howTo: [
        "Le plateau compte 15 × 15 points. Un camp joue les noirs, l'autre les blancs, et les noirs commencent.",
        "Chacun à son tour pose une pierre sur un point libre. Les pierres ne bougent jamais et ne sont jamais prises.",
        "Le premier à aligner cinq pierres sans trou gagne : en ligne, en colonne ou en diagonale. Ici, six ou plus gagnent aussi (règles libres).",
        "Si le plateau se remplit sans alignement de cinq, la partie est nulle.",
        "Sur mobile, la première touche montre votre pierre et la seconde la pose : un doigt qui glisse ne vous coûte pas la partie. À la souris, un clic suffit.",
      ],
      tips: [
        "Commencez près du centre : une pierre là peut devenir un cinq dans toutes les directions.",
        "Surveillez le trois ouvert adverse (trois alignés avec les deux bouts libres). Fermez un bout tout de suite, sinon il devient un quatre ouvert impossible à arrêter.",
        "Un quatre ouvert gagne : il y a deux points pour le finir et un seul peut être bloqué.",
        "L'attaque la plus forte est la double menace, comme un quatre et un trois ouvert créés par une seule pierre. Cherchez les points où deux de vos lignes se croisent.",
        "Bloqué ? Touchez Apprends-moi : Hops montre un bon point et explique pourquoi, comme fermer un trois ou faire un quatre.",
      ],
      faq: [
        ["Comment gagner au gomoku ?", "En étant le premier à aligner cinq pierres sans trou, en ligne, en colonne ou en diagonale. Ici, six ou plus gagnent aussi."],
        ["Qui commence au gomoku ?", "Les noirs commencent toujours. Contre Hops, les couleurs s'échangent après chaque partie : vous jouez le premier coup une fois sur deux."],
        ["Qu'est-ce qu'un trois ouvert ?", "Trois de vos pierres alignées avec les deux bouts libres. Une pierre de plus fait un quatre ouvert, imparable : il faut donc répondre tout de suite."],
        ["Le gomoku, c'est le morpion à cinq ?", "Oui. Gomoku veut dire cinq pièces alignées en japonais. On l'appelle aussi morpion à cinq, gobang ou renju (le renju ajoute des règles pour les noirs)."],
        ["Puis-je jouer au gomoku avec un ami ?", "Oui. Choisissez 2 joueurs pour jouer sur le même téléphone ou ordinateur, ou En ligne pour envoyer un lien à un ami."],
      ],
    },
    connect4: {
      intro:
        "Jouez au 4 en ligne gratuitement en ligne contre Hops la tortue ou contre un ami. Lâchez vos jetons, bloquez votre adversaire et soyez le premier à en aligner quatre. C'est le jeu classique que beaucoup connaissent sous le nom de Puissance 4. Vous pouvez aussi jouer au 4 en ligne sur Internet avec un ami : envoyez-lui un lien et il vous rejoint depuis son téléphone ou son ordinateur.",
      howTo: [
        "Touchez une colonne pour y lâcher un jeton. Il tombe jusqu'à la case libre la plus basse.",
        "Vous jouez les jetons rouges et Hops les jaunes. Chacun à votre tour, un jeton à la fois.",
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
    towerdefense: {
      intro:
        "Joue gratuitement à Tower Defense en ligne et en 3D. Des squelettes sortent de portes en ruine et suivent les chemins d'une île en hexagones jusqu'à ton château. Bâtis archers, catapultes, mages et chevaliers sur les cases d'herbe au bord du chemin, améliore-les avec l'or gagné et tiens le château jusqu'à la dernière vague. Douze cartes faites à la main s'ouvrent l'une après l'autre, chacune avec ses rivières, ponts, collines et forêts, en Facile, Normal ou Difficile. Garde tes vies pour trois étoiles ou défends une carte avec un ami en ligne.",
      howTo: [
        "Choisis une carte et la difficulté. Facile donne 20 vies et plus d'or, Normal est le jeu classique, Difficile donne 10 vies et des vagues plus dures.",
        "Touche une case d'herbe ou de colline au bord du chemin, puis choisis une tour : Archers (tirs rapides sur un squelette), Catapulte (pierres lentes sur la foule), Mage (magie qui perce les boucliers et ralentit) ou Chevaliers (ils descendent sur le chemin, barrent la route et se battent).",
        "Appuie sur Lancer la première vague quand tu es prêt. Chaque squelette tombé rapporte de l'or ; chacun qui atteint le château coûte une vie, et le Seigneur des Os en coûte cinq.",
        "Touche une tour pour l'améliorer deux fois ou la vendre pour 70 % de son prix. La vague suivante arrive seule après une pause, ou lance-la plus tôt pour un bonus d'or.",
        "Tiens bon jusqu'à la dernière vague pour gagner la carte. Perds au plus un dixième de tes vies pour trois étoiles ; la carte suivante s'ouvre dès que tu gagnes.",
      ],
      tips: [
        "Bâtis là où le chemin tourne. Une tour à l'intérieur d'un virage voit les mêmes squelettes deux fois plus longtemps.",
        "Mélange les tours. Les porte-boucliers encaissent flèches et pierres : un ou deux mages paient dès la première vague de nécromanciens.",
        "Place les chevaliers juste devant tes meilleurs tireurs : chaque seconde où un squelette s'arrête pour se battre, tes tours le frappent.",
        "Les collines donnent 20 % de portée en plus, et l'anneau doré de l'indice de Hops montre la case qui couvre le plus de chemin.",
        "Améliore avant de t'étaler. Un archer de niveau 3 fait plus que deux nouveaux et ne prend pas de place au bord du chemin.",
      ],
      faq: [
        ["Ce Tower Defense est-il gratuit ?", "Oui. Il tourne dans le navigateur du téléphone, de la tablette ou de l'ordinateur, sans téléchargement, sans inscription et sans achat."],
        ["Que fait chaque tour ?", "Les archers tirent vite sur un squelette, la catapulte lance des pierres lentes qui frappent tout là où elles tombent, la magie du mage perce les boucliers et ralentit, et les chevaliers barrent le chemin et se battent. La magie frappe deux fois plus fort les nécromanciens."],
        ["Que sont les nécromanciens ?", "Des squelettes mages au chapeau rouge qui relèvent les squelettes tombés près d'eux toutes les quelques secondes. Abats-les en premier, de préférence avec une tour de mage."],
        ["Comment avoir trois étoiles ?", "Gagne la carte en perdant au plus un dixième de tes vies : deux en Facile ou Normal, une en Difficile. Chaque carte garde ses meilleures étoiles pour chaque difficulté."],
        ["Puis-je jouer à Tower Defense avec un ami ?", "Oui. Choisis Défendre ensemble sur la carte de départ et envoie le lien. Vous bâtissez sur la même île avec l'or en commun, et chacun peut lancer la vague suivante."],
        ["Les cartes sont-elles toutes pareilles ?", "Non. Les douze cartes forment trois mondes de quatre. Dans les Prés Verts, les tours sur les collines portent 20 % plus loin ; sur les routes verglacées du Col Gelé, les squelettes avancent 8 % plus vite, mais tu commences avec plus d’or ; dans les Hautes Terres d’Automne, les tours sur les collines portent 40 % plus loin : les hauteurs valent de l’or."],
      ],
    },
    dirtflip: {
      intro:
        "Joue à Dirt Flip, un jeu de moto gratuit en 3D. Pilote une moto tout-terrain sur une piste de tremplins en bois, de trous, de caisses, de troncs et de tonneaux, du départ jusqu'à l'arche d'arrivée. Penche-toi en arrière et en avant pour retomber sur les deux roues, fais des saltos pour enlever du temps au chrono et gagne jusqu'à trois étoiles sur chacun des 20 niveaux de deux mondes : la Crête des Pins sous le soleil du matin et l'Heure Dorée au coucher du soleil. Une nouvelle piste du jour chaque jour, et un Défi pour faire la course avec un ami sur le même niveau.",
      howTo: [
        "Garde les gaz pour avancer : le bouton corail GAS sur téléphone, ↑ ou W au clavier. Freine avec l'autre bouton, ↓ ou S.",
        "Penche-toi en arrière avec ← ou A (les boutons ‹ › à gauche sur téléphone) et en avant avec → ou D. En l'air toute la moto tourne ; au sol, penche-toi en arrière en gardant les gaz pour faire une roue arrière et sauter les troncs et les caisses.",
        "Retombe sur les deux roues, sur la terre ou un tremplin. Si la tête ou le dos du pilote touche quelque chose, c'est la chute et tu repars du dernier drapeau jaune.",
        "Chaque tour complet en l'air réussi à l'atterrissage enlève 1,5 seconde à ton temps. Passe l'arche d'arrivée pour finir le niveau.",
        "Finis vite pour les étoiles : la carte d'arrivée montre les temps pour trois et deux étoiles. Finir un niveau ouvre le suivant.",
      ],
      tips: [
        "Garde les gaz sur les tremplins : un décollage lent tombe avant la réception, dans le trou.",
        "Suis l'angle du tremplin de réception : baisse un peu le nez quand il descend.",
        "Ne fais des saltos que sur les grands sauts : il faut presque une seconde en l'air pour un tour.",
        "Freine avant les caisses si tu arrives trop vite, monte par la planche et redescends en te penchant un peu en arrière.",
        "Bloqué ? Touche Hops : son fantôme roule à côté de toi et montre quand il se penche (la course compte alors comme entraînement).",
      ],
      faq: [
        ["Dirt Flip est-il gratuit ?", "Oui. Il tourne dans le navigateur du téléphone, de la tablette et de l'ordinateur, sans téléchargement, sans inscription et sans achat."],
        ["Comment faire un salto à moto ?", "Maintiens la bascule en arrière (ou en avant) en l'air. La moto tourne tant que tu appuies ; relâche un peu avant la réception pour que les roues touchent en premier."],
        ["Que se passe-t-il quand je tombe ?", "Le pilote tombe et tu repars du dernier drapeau au bout d'une seconde. Le chrono continue : une chute coûte du temps, jamais le niveau."],
        ["Peut-on jouer sur téléphone ?", "Oui. Tourne le téléphone sur le côté : gaz et frein sous le pouce droit, les deux bascules sous le gauche."],
        ["Puis-je faire la course avec un ami ?", "Oui. Choisis Défi sur la carte de départ et envoie le lien. Vous roulez le même niveau au même moment, et le premier à l'arrivée gagne."],
        ["C'est quoi la piste du jour ?", "Un niveau par jour, le même pour tous, avec un seul essai. Ton temps va au classement du jour."],
      ],
    },
    goose: {
      intro:
        "Joue gratuitement au jeu de l'oie en ligne et en 3D. Soixante-trois cases montent en spirale sur une île jusqu'au château. Lance deux dés, grimpe la route et fais la course contre Hops et ses amis jusqu'à la case 63. Les oies t'emportent, et le pont, l'hôtellerie, le puits, le labyrinthe, la tour et la tempête changent ta route. Joue contre 1 à 3 adversaires, à 2 à 4 sur un même téléphone, ou en ligne avec un lien.",
      howTo: [
        "Appuie sur Lancer les dés. Les deux dés tombent sur la route et ton pion avance du total, case par case.",
        "Les oies sont sur les cases 5, 9, 14, 18, 23, 27, 32, 36, 41, 45, 50, 54 et 59. Tombe dessus et tu voles à nouveau du même nombre ; une autre oie, et ça continue.",
        "La case 6 est le pont : passe directement à la 12. La 19 est l'hôtellerie : tu passes un tour. La 31 est le puits : tu restes coincé jusqu'à ce qu'un autre y tombe, ou trois tours.",
        "La 42 est le labyrinthe et te renvoie à la 30. La 52 est la tour : deux tours enfermé. La 58 est la tempête, retour à la 46.",
        "Si tu tombes sur la case d'un autre pion, il retourne à la case d'où tu es parti.",
        "Atteins ou dépasse la 63 pour gagner. Un premier lancer de 6 et 3 saute à la 26, et 5 et 4 à la 53.",
      ],
      tips: [
        "Aucun choix à faire : les dés décident tout et la partie est juste pour tout le monde.",
        "À plusieurs, le puits fait moins peur : si un autre y tombe, tu es libéré.",
        "À la fin, chaque lancer compte : atteindre ou dépasser la 63 gagne, mais la 58 cache une tempête.",
        "Le bouton cible montre tout le plateau pour voir qui approche du château.",
        "Pour jouer en ligne, choisis En ligne, Jouer avec un ami et partage le lien. Jusqu'à quatre joueurs.",
      ],
      faq: [
        ["Quelles sont les règles du jeu de l'oie ?", "On lance deux dés et on avance. Les oies font avancer à nouveau du même nombre, le pont mène à la 12, l'hôtellerie fait passer un tour, le puits retient jusqu'à ce qu'un autre y tombe, le labyrinthe renvoie à la 30, la tour bloque deux tours et la tempête renvoie à la 46. Le premier à atteindre la 63 gagne."],
        ["Comment gagner au jeu de l'oie ?", "En étant le premier à atteindre la case 63. Ici, la dépasser compte aussi, donc une partie finit toujours ; la règle classique demande d'y tomber pile et fait reculer l'excédent."],
        ["Peut-on jouer au jeu de l'oie en ligne avec des amis ?", "Oui. Choisis En ligne, Jouer avec un ami et envoie le lien. De 2 à 4 joueurs ; la table lance les dés pour tout le monde."],
      ],
    },
    isolation: {
      intro:
        "Joue gratuitement à l'Isolation en ligne, le jeu de plateau que la Turquie appelle Abluka. Chaque tour a deux étapes : déplace ton pion d'une case dans l'une des huit directions, puis bloque une case vide pour le reste de la partie. Le plateau rétrécit à chaque tour, et celui qui ne peut plus bouger quand vient son tour perd. Affronte Hops en Facile, Normal ou Difficile, joue à deux sur le même écran ou en ligne avec un lien. Un match se joue en une manche ou au meilleur des trois ou cinq.",
      howTo: [
        "Le plateau compte 7 × 7 carreaux blancs dans un plateau de pierre. Ton pion jaune tournesol part du milieu de la rangée du bas, le pion bleu-vert du milieu de la rangée du haut.",
        "À ton tour, touche l'un des points foncés pour avancer ton pion d'une case : en ligne, en colonne ou en diagonale, sur une case libre où l'autre pion n'est pas.",
        "Touche ensuite n'importe quelle case vide du plateau pour la bloquer. Le carreau disparaît dans un trou sombre et personne ne pourra plus y aller.",
        "Si le joueur dont c'est le tour n'a plus aucune case libre à côté de son pion, il est encerclé et perd la manche. Gagne assez de manches pour remporter le match.",
      ],
      tips: [
        "Reste près du centre au début. En terrain dégagé tu as jusqu'à huit sorties ; au bord, cinq ; dans un coin, trois seulement.",
        "Bloque là où ça fait mal : la meilleure case est souvent juste à côté de l'autre pion, une case dont il aurait besoin pour s'échapper.",
        "Compte les sorties des deux côtés. Avant de jouer, regarde combien tu en gardes et combien il en restera à ton adversaire après ton blocage.",
        "Méfie-toi des murs. Quand les trous coupent le plateau en deux, celui qui se retrouve dans la plus grande zone gagne souvent.",
      ],
      faq: [
        ["Qu'est-ce que l'Abluka ?", "Abluka est le nom turc de ce jeu, vendu pendant des années comme jeu de plateau en bois : deux pions sur un petit plateau, un pas et un blocage par tour, jusqu'à ce que l'un soit encerclé. On l'appelle aussi Isolation."],
        ["Les pions se déplacent-ils comme une dame ?", "Non. Ici chaque pion avance d'exactement une case par tour dans l'une des huit directions, comme dans l'Abluka."],
        ["La partie peut-elle finir à égalité ?", "Non. Chaque tour retire une case, donc quelqu'un finit toujours encerclé. Si un coup enferme les deux pions, celui qui l'a joué gagne."],
        ["Quel est le niveau de Hops ?", "En Facile il bouge et bloque sans grand plan, en Normal il voit un tour plus loin, en Difficile il calcule plusieurs tours. Appuie sur Apprends-moi pour voir son meilleur coup ; la partie compte alors comme entraînement."],
        ["Puis-je jouer en ligne avec un ami ?", "Oui. Choisis En ligne, puis Jouer avec un ami, et envoie le lien. Partie rapide trouve quelqu'un d'autre qui cherche. Ton pion est toujours en bas de ton écran."],
      ],
    },
    reversi: {
      intro:
        "Jouez au Reversi gratuitement en ligne contre Hops la tortue ou contre un ami sur le même écran. Posez vos pions noirs pour encercler les blancs de Hops, retournez-les et finissez avec le plus de pions sur le plateau. Facile, Moyen et Difficile, avec un bouton Apprends-moi qui montre un bon coup et explique pourquoi. Vous pouvez aussi jouer au Reversi en ligne avec un ami : envoyez-lui un lien et il vous rejoint depuis son téléphone ou son ordinateur.",
      howTo: [
        "Le plateau est un tapis vert de 8×8 cases et commence avec quatre pions au centre, deux de chaque couleur. Vous jouez les noirs et commencez ; Hops joue les blancs.",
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
        "Pour jouer en ligne avec un ami, ouvrez l'onglet En ligne, choisissez Jouer avec un ami et envoyez-lui le lien. La partie commence dès qu'il l'ouvre. Avant de l'envoyer, vous choisissez la cadence : 1, 3 + 2, 5, 10, 10 + 5 ou 30 minutes, et votre ami la voit avant le premier coup. Les couleurs s'échangent à chaque partie, et la partie rapide se joue en 10 minutes plus 5 secondes par coup. Vous pouvez proposer nulle ou abandonner. Avec Partie rapide, vous affrontez la prochaine personne qui cherche un adversaire ; si personne n'arrive en 20 secondes, Hops prend la place.",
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
        "Jouez aux dames en ligne gratuitement contre Hops la tortue sur trois niveaux, ou contre un ami sur le même écran. Ici, ce sont les dames classiques sur 8×8 aux règles anglaises (dames américaines) : prise obligatoire, rafles et pions couronnés. Vous pouvez aussi jouer aux dames en ligne avec un ami : envoyez-lui un lien et il vous rejoint depuis son téléphone ou son ordinateur.",
      howTo: [
        "Vous jouez les pions noirs en bas et commencez ; Hops joue les pions ivoire. Les pièces se placent uniquement sur les cases rouge foncé.",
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
        "Jouez aux petits chevaux gratuitement en ligne contre Hops la tortue et ses amis, ou passez-vous le téléphone de 2 à 4 joueurs. Lancez le dé, faites sauter vos quatre pions sur le plateau et rentrez-les les premiers. Vous pouvez aussi jouer aux petits chevaux en ligne avec vos amis, de 2 à 4 joueurs : envoyez-leur un lien et ils vous rejoignent depuis leur téléphone ou leur ordinateur.",
      howTo: [
        "Choisissez Facile, Moyen ou Difficile pour jouer contre 1 à 3 robots, ou Entre amis pour jouer de 2 à 4 sur le même appareil. Choisissez le nombre de joueurs puis Commencer.",
        "Touchez le dé pour le lancer. Il faut un 6 pour sortir un pion de votre écurie sur sa case de départ.",
        "Touchez un pion qui brille pour l'avancer du nombre obtenu. S'il n'y a qu'un coup possible, il avance tout seul.",
        "Un 6 vous fait rejouer, mais trois 6 de suite font perdre le tour. Tombez sur un pion adverse pour le renvoyer à son écurie. Les étoiles et les cases de départ sont protégées.",
        "Faites le tour du plateau puis montez dans votre allée de couleur. Il faut le nombre exact pour arriver. Le premier à rentrer ses quatre pions gagne.",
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
        ["Combien de joueurs ?", "De deux à quatre. Contre 1, 2 ou 3 robots (Hops, Pip le canard et Shelly l'escargot), ou choisissez Entre amis et passez-vous l'appareil."],
        ["Les robots jouent-ils bien ?", "En Facile, ils jouent presque au hasard ; en Moyen, ils jouent correctement avec quelques erreurs ; en Difficile, ils cherchent toujours à prendre des pions, à se mettre à l'abri et à rentrer au plus vite."],
        ["Est-ce gratuit ?", "Oui. Jouez gratuitement dans le navigateur sur téléphone, tablette ou ordinateur, sans téléchargement ni compte. Votre partie est gardée si vous partez en cours de route."],
        ["Peut-on jouer aux petits chevaux en ligne avec des amis ?", "Oui. Choisissez En ligne puis Jouer avec un ami, et envoyez le lien par SMS ou messagerie. Votre ami le touche et la partie commence sur son téléphone ou son ordinateur. Une table accueille jusqu'à quatre personnes. Partie rapide vous trouve un adversaire au hasard, et vos victoires contre de vraies personnes entrent au classement En ligne."],
        ["Faut-il un compte pour jouer en ligne ?", "Non. C'est gratuit et sans inscription : GameLake donne automatiquement un pseudo d'invité à chaque joueur. Pas de chat libre, seulement quelques émojis sympathiques. Vous pouvez créer un compte plus tard pour retrouver votre progression sur un autre appareil."],
      ],
    },
    dominoes: {
      intro:
        "Jouez aux dominos en ligne gratuitement contre Hops la tortue. Dominos classiques avec pioche et jeu double-six : assortissez les bouts, videz votre main avant lui et atteignez 100 points, en Facile, Moyen ou Difficile. Vous préférez sans pioche ? Passez en dominos bloqués. Pensé pour le mobile, sans téléchargement. Vous pouvez aussi jouer aux dominos en ligne avec un ami : envoyez-lui un lien et il vous rejoint depuis son téléphone ou son ordinateur.",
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
        "Rochers de l'espace est un jeu de vaisseau spatial gratuit : pilotez un vaisseau néon dans un ciel étoilé de l'espace profond et cassez les rochers avant qu'ils ne vous percutent. Les gros rochers se brisent en moyens, les moyens en petits, et des soucoupes arrivent pour riposter. Jouez sur mobile ou sur ordinateur, tentez la vague du jour ou affrontez un ami en ligne.",
      howTo: [
        "Tournez avec les flèches gauche et droite (ou A et D), volez avec la flèche du haut (ou W) et tirez avec Espace. Sur mobile, choisissez Viser (touchez le ciel là où tirer, votre vaisseau se tourne et tire tout seul) ou Manette (tourner et voler à gauche, Tirer à droite).",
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
        ["Est-ce le jeu d'arcade original ?", "Non. Rochers de l'espace est un jeu GameLake dans l'esprit du classique d'arcade de 1979 Asteroids, avec des règles proches : inertie, bords qui se rejoignent, rochers qui se brisent, soucoupes et vaisseaux bonus."],
        ["Combien de points vaut chaque rocher ?", "Gros 20, moyen 50 et petit 100. Les soucoupes valent 200 (grande) ou 1 000 (petite)."],
        ["Qu'est-ce qui change entre Facile, Moyen et Difficile ?", "Facile donne 5 vaisseaux, des rochers plus lents, des soucoupes calmes et une zone d'impact plus petite. Moyen se joue comme en arcade. Difficile commence avec plus de rochers, plus rapides, et de petites soucoupes précises dès la vague 2."],
        ["Qu'est-ce que la vague du jour ?", "Chaque jour, tout le monde joue la même partie en Moyen, avec les mêmes rochers à chaque vague. Jouez-la pour garder votre série et comparer les scores."],
      ],
    },
    minigolf: {
      intro:
        "Joue au Mini-golf gratuitement en ligne en 3D sur quatre parcours de 9 trous : les pelouses et labyrinthes de haies du Parc des Haies, les labyrinthes de Ville Néon au-dessus d'une ville la nuit, les casse-tête de roche rouge des Mesas du Canyon et les champs de neige du Pic Gelé. Trouve ton chemin dans les labyrinthes, laisse-toi tomber des marches, passe au bon moment entre moulins, tondeuses, barres laser, boules de neige et bonshommes de neige qui marchent, et ramasse des objets dans les boîtes ?. Le Quotidien, ce sont six trous identiques pour tout le monde. Joue en ligne avec jusqu'à 8 amis sur le même trou, ou une partie contre Hops. Sans téléchargement, pensé pour les téléphones.",
      howTo: [
        "Tirez en arrière depuis votre balle, comme un lance-pierre : plus vous tirez, plus le putt est fort. Lâchez pour jouer. Sur ordinateur, les flèches visent et règlent la force, et Espace tire.",
        "Glissez n'importe où ailleurs pour tourner la caméra, et pincez ou utilisez la molette pour zoomer. 🔭 regarde plus loin, vers le trou suivant, et ⟲ ramène la caméra sur votre balle. Chaque trou commence par une vue d'ensemble pour préparer votre ligne.",
        "Mets la balle dans le trou en un minimum de coups. Chaque trou a un par, le nombre de coups dont un bon joueur a besoin ; les 9 trous du Parc des Haies font par 29. Termine au par ou en dessous pour trois étoiles.",
        "Une ouverture dans la bordure d'une marche laisse la balle tomber au niveau du dessous, sans pénalité. Les nids-de-poule coûtent un coup et remettent la balle là où tu as joué. Les massifs de fleurs, le sable et les congères la freinent fort, la glace la fait glisser, les accélérateurs la poussent, les bumpers la renvoient, et les tourniquets, les moulins et tout ce qui bouge la font dévier. En Facile et Moyen la balle est ramassée après 8 coups, en Difficile après 6.",
        "Passe dans une boîte ? pour gagner un objet (ton sac en contient trois) : la Balle fantôme traverse bumpers, moulins et obstacles qui bougent, le Trou aimant attire la balle de plus loin, la Balle collante s'arrête plus tôt et le Mulligan te fait rejouer ton dernier coup. Touche un objet pour l'activer pour ton prochain coup.",
      ],
      tips: [
        "La vitesse d'abord. Une balle qui roule lentement tombe ; une balle rapide touche le bord du trou et file plus loin. Visez pour finir un peu après le trou.",
        "Prenez les bandes. La balle repart de la bordure à peu près avec le même angle qu'à l'arrivée : vous pouvez la faire rebondir dans les virages et contourner les obstacles.",
        "Repère les ouvertures dans les bordures avant de jouer. Descendre au niveau du dessous est souvent le raccourci, mais pense à l'endroit où la balle va tomber et rouler.",
        "Regardez un moulin faire un tour, puis jouez pour que la balle arrive au passage quand les pales sont levées. Elle met un moment à arriver : jouez juste avant que le passage s'ouvre.",
        "Garde la Balle fantôme pour Porte du moulin et Allée des tondeuses, et la Balle collante pour les trous glacés où la balle filerait trop loin. Garde un Mulligan pour le coup qui finit dans un nid-de-poule.",
        "Bloqué ? Appuyez sur Apprends-moi : Hops prépare un putt avec la vraie physique, trace la ligne sur le parcours et l'explique. Touchez Jouer le coup de Hops pour le jouer. Une partie où Apprends-moi a aidé compte comme entraînement.",
      ],
      faq: [
        ["Comment joue-t-on au mini-golf ?", "Amenez la balle du départ jusqu'au trou en un minimum de coups, en la rejouant là où elle s'arrête. Chaque trou a un par, le score attendu d'un bon joueur. Après tous les trous, le total le plus bas gagne."],
        ["Que veut dire le par au mini-golf ?", "Le par est le nombre de coups dont un bon joueur devrait avoir besoin pour un trou, en général de 2 à 4 au mini-golf. Un sous le par est un birdie, deux sous le par un eagle, un au-dessus un bogey. Au Parc des Haies, les 9 trous font par 29."],
        ["Que se passe-t-il si la balle tombe dans l'eau ?", "Vous prenez un coup de pénalité et rejouez depuis l'endroit où vous avez tiré. Un plouf coûte donc deux coups en tout : le putt et la pénalité."],
        ["À quoi servent les caisses ? ?", "Passe dans une boîte pour gagner un objet. Ton sac en contient trois : une Balle fantôme (traverse bumpers, moulins et obstacles qui bougent pendant un coup), un Trou aimant (le trou attire la balle de plus loin), une Balle collante (elle s'arrête plus tôt) et un Mulligan (rejoue ton dernier coup)."],
        ["Peut-on jouer au mini-golf entre amis ?", "Oui. Choisis En ligne et partage le lien : jusqu'à 8 joueurs jouent le même trou en même temps sur n'importe quel parcours, avec un chrono à chaque trou, et Hops prend les places libres. Les balles se cognent, et les boîtes ? donnent aussi des objets de sabotage : Gel, Rafale, Brouillard, Échange, Boue et Mini trou. La Partie contre Hops, c'est le même jeu hors ligne contre trois Hops."],
        ["Quelle différence entre Facile, Moyen et Difficile ?", "Les trois se jouent sur les 9 trous. Facile montre des points là où la balle va rouler, rebonds compris, et les trous attirent la balle de plus loin. Moyen n'a que la flèche de visée (verte douce, jaune moyenne, rouge à fond). Difficile a une simple flèche blanche, des moulins et des obstacles mobiles plus rapides, et la balle est ramassée après 6 coups au lieu de 8."],
        ["Y a-t-il d'autres parcours de mini-golf ?", "Oui, quatre parcours de 9 trous, à choisir sur la carte des parcours qui s'ouvre avant chaque partie (et avec le bouton Menu) : le Parc des Haies, des pelouses de jardin avec labyrinthes de haies, tondeuses, arroseurs, moulins et massifs de fleurs ; Ville Néon, des labyrinthes qui flottent au-dessus d'une ville la nuit avec des barres qui tournent, des barres laser qui coulissent, des accélérateurs, des chutes et une gelée violette qui freine ; les Mesas du Canyon, des trous casse-tête qui descendent des mesas de roche rouge avec des chutes, des tremplins, des nids-de-poule, des passerelles en planches, des tourniquets, des wagonnets et des rochers qui dévalent ; et le Pic Gelé, des trous d'hiver qui montent et descendent des pentes enneigées, avec des boules de neige qui roulent, des bonshommes de neige qui marchent, des bumpers, des patinoires et des congères. Chaque parcours garde sa propre partie et ses records, et les tables en ligne peuvent choisir n'importe quel parcours. Le Quotidien se joue au Parc des Haies."],
        ["Comment marchent les tremplins et les ravins des Mesas du Canyon ?", "Un tremplin fait voler une balle rapide par-dessus un ravin ou un mur ; une balle lente roule simplement dessus. Les ravins n'ont pas de bordure : une balle qui y roule ou y retombe est perdue, coûte un coup et revient là où vous avez joué, comme dans l'eau. Traversez par les ponts de corde, ou tentez le saut."],
        ["Peut-on regarder tout un grand trou ?", "Oui. Faites glisser le parcours pour tourner la caméra, pincez ou utilisez la molette pour reculer et voir tout le trou, et glissez avec deux doigts (ou avec le clic droit ou Maj) pour vous déplacer sur le parcours. Le bouton ⟲ ramène la caméra sur votre balle."],
        ["Y a-t-il un parcours de mini-golf du jour ?", "Oui. Le Quotidien, ce sont six trous du Parc des Haies, les mêmes pour tous les joueurs ce jour-là, pour comparer tes scores avec tes amis."],
        ["Ce mini-golf est-il gratuit ?", "Oui. Jouez gratuitement dans votre navigateur sur téléphone, tablette ou ordinateur, sans téléchargement et sans compte."],
      ],
    },
    brickbreaker: {
      intro:
        "Jouez au casse-briques gratuitement en ligne : déplacez la plateau en bois, renvoyez la balle crème et cassez toutes les briques dans un petit café douillet. Des niveaux sans fin en Facile, Moyen et Difficile avec un boss tous les 10 niveaux, huit bonus, des réactions en chaîne de TNT, des combos jusqu'à ×5, un nouveau niveau du jour chaque jour et des courses aux points en ligne avec vos amis. Sans téléchargement, pensé pour le mobile.",
      howTo: [
        "Glissez n'importe où pour déplacer la raquette à gauche et à droite. Sur téléphone, vous pouvez aussi glisser le pouce dans la bande sous le plateau : il ne cache jamais la balle. Sur ordinateur, bougez la souris ou utilisez les flèches ou A et D.",
        "Touchez l'écran, cliquez ou appuyez sur Espace pour lancer la balle. L'endroit où elle touche la raquette décide de son angle : le milieu l'envoie tout droit, les bouts l'envoient sur le côté.",
        "Atteignez l'objectif du niveau : vider le plateau, libérer les chatons, ramasser les pièces, battre le boss ou atteindre un score. Les briques de couleur cèdent en un coup, l'acier en deux et le cristal en trois. Les murs ne cassent jamais : visez autour.",
        "Attrapez les capsules qui tombent des briques cassées : Raquette large, Trois balles, Balle lente, Raquette collante, Laser, Boule de feu, Bouclier et Aimant. Évitez les deux mauvaises : Rétrécir et Balle rapide.",
        "Si la balle tombe en bas, vous perdez une vie : 5 par niveau en Facile, 3 en Moyen et Difficile. Finissez un niveau pour gagner de 1 à 3 étoiles et ouvrir le suivant. P ou Échap met le jeu en pause.",
      ],
      tips: [
        "Visez avec les bouts de la raquette. Toucher la balle près d'un bord l'envoie très en biais, c'est comme ça qu'on atteint les côtés et les trous entre les murs.",
        "Faites passer la balle au-dessus des briques. Quand elle rebondit entre le mur du haut et l'arrière des briques, elle en casse plein toute seule et fait un gros combo.",
        "Le combo grandit tant que la balle casse des briques sans toucher la raquette : ×2 dès la 4e brique, ×3 dès la 7e, jusqu'à ×5. Les longs combos et les vies restantes rapportent plus d'étoiles.",
        "Touchez la TNT quand elle est à côté de briques solides ou d'autre TNT : une seule explosion peut déclencher toute une chaîne.",
        "Ne courez pas après chaque capsule. Gardez l'œil sur la balle, attrapez les bonnes quand elle est haut et laissez tomber Rétrécir et Balle rapide.",
        "Tous les 10 niveaux arrive un boss : une grosse créature en briques qui glisse en haut et encaisse beaucoup de coups. Évitez ce qu'il lâche ; avec Boule de feu ou Laser, le combat est bien plus court.",
        "Vous apprenez ? Appuyez sur Apprends-moi : Hops montre où la balle va tomber, où placer la raquette et quelle brique elle va toucher.",
      ],
      faq: [
        ["Comment jouer au casse-briques ?", "Placez la raquette sous la balle pour qu'elle rebondisse vers le haut et cassez les briques jusqu'à atteindre l'objectif du niveau. L'endroit où la balle tombe sur la raquette fixe son angle. Si elle tombe en bas, vous perdez une vie."],
        ["Comment viser au casse-briques ?", "Avec la partie de la raquette où tombe la balle. Le milieu l'envoie presque tout droit ; plus on s'approche d'un bout, plus elle part de ce côté. La Raquette collante retient la balle pour viser avant de la relancer."],
        ["À quoi servent les bonus ?", "Raquette large élargit la raquette, Trois balles vous donne trois balles, Balle lente la ralentit, Raquette collante la retient pour viser, Laser tire sur les briques du dessus, Boule de feu traverse les briques, Bouclier place sous la raquette une ligne qui sauve une balle et Aimant attire les capsules vers vous. Rétrécir et Balle rapide sont mauvaises : évitez-les."],
        ["Combien y a-t-il de niveaux ?", "Il n'y a pas de fin. Facile, Moyen et Difficile commencent par 5 niveaux faits main, puis de nouveaux niveaux arrivent, de plus en plus durs. Le niveau 25 est le même pour tout le monde, il y a un boss tous les 10 niveaux et la carte des niveaux permet de rejouer tous ceux que vous avez atteints."],
        ["Le casse-briques est-il gratuit ?", "Oui. Jouez gratuitement dans le navigateur du téléphone, de la tablette ou de l'ordinateur, sans téléchargement ni compte."],
        ["Y a-t-il un niveau du jour ?", "Oui. Un nouveau niveau du jour arrive chaque nuit à minuit. Il est le même pour tous, donc vous pouvez comparer vos scores avec vos amis et au classement."],
        ["Puis-je jouer contre un ami ?", "Oui. Choisissez Course, puis Jouer avec un ami et envoyez le lien. Vous avez les mêmes niveaux et les mêmes bonus pendant deux minutes et demie, et le meilleur score à la fin du temps gagne."],
      ],
    },
    pinball: {
      intro:
        "Un jeu de flipper gratuit sous un ciel étoilé, fait pour mobile et ordinateur. Envoyez la bille dans le couloir du télescope et l'orbite gauche, dans la Baie des Comètes et le Tourbillon, bloquez trois billes pour le multibille, enchaînez six missions et visez le meilleur score. Trois niveaux, une table du jour identique pour tous et une course en ligne de 3 minutes.",
      howTo: [
        "Lancez la bille avec le lanceur : glissez vers le bas sur la table puis lâchez (ou maintenez Espace et relâchez). Plus vous tirez, plus elle part fort.",
        "Touchez la moitié gauche ou droite de la table pour lever ce flip ; gardez le doigt pour le maintenir levé. Au clavier : ← et → (ou Z et M).",
        "Marquez des points sur les bumpers, les cibles, les orbites et la Baie des Comètes. Passez dans les quatre couloirs S-T-A-R du haut pour monter le multiplicateur, jusqu'à ×5.",
        "Faites tomber les trois cibles tombantes pour allumer le blocage du Tourbillon, puis envoyez une bille dans le Tourbillon pour la bloquer. À trois billes bloquées, le multibille commence : deux billes de plus arrivent et le Tourbillon paie un jackpot.",
        "Si la bille tombe entre les flips ou dans un des couloirs extérieurs, elle est perdue. Vous avez 3 billes (5 en Facile) ; la partie s'arrête quand la dernière tombe.",
      ],
      tips: [
        "Débutant ? Touchez Apprends-moi : Hops entoure le prochain tir à viser, met un point doré sur le flip et vous dit quand flipper. Les parties aidées sont de l'entraînement et ne comptent pas pour le record.",
        "Gardez un flip levé pour attraper la bille et l'arrêter. Vous pourrez ensuite viser tranquillement.",
        "L'endroit du flip décide du tir : près de la base, la bille monte presque tout droit ; près du bout, elle traverse la table.",
        "Les couloirs latéraux sont des tirs croisés : le flip gauche pour le couloir du télescope, le droit pour l'orbite gauche, en frappant près du bout. Il suffit d'atteindre la plaque en pointillés au pied : le trou éjecteur renvoie la bille en haut du couloir.",
        "Suivez la barre de mission au-dessus de la table : chaque mission vous montre les prochains tirs utiles et rapporte un gros bonus une fois réussie.",
        "Ne levez pas les deux flips en même temps par réflexe : cela ouvre un trou au milieu.",
        "Lancez avec la bonne force pour passer dans le couloir qui clignote : c'est un tir d'adresse à 5 000 points.",
        "Chaque coup de flip décale les couloirs allumés. Servez-vous-en pour placer le couloir éteint sous la bille.",
        "Écrivez M-O-O-N avec les quatre cibles de droite pour allumer les deux kickbacks, qui sauvent la bille dans les couloirs extérieurs.",
      ],
      faq: [
        ["Comment jouer au flipper ?", "Lancez la bille avec le lanceur, puis gardez-la en jeu avec les deux flips du bas. Chaque bumper, cible et couloir touché rapporte des points. Si la bille passe les flips, elle est perdue, et quand la dernière tombe la partie est finie. Le but : le meilleur score."],
        ["Comment utiliser les flips sur mobile ?", "Touchez et maintenez la moitié gauche de la table pour le flip gauche, la moitié droite pour le flip droit. Vous pouvez utiliser les deux pouces. Pour lancer, glissez vers le bas puis lâchez, ou touchez le couloir de lancement à droite."],
        ["Qu'est-ce que le multibille ?", "Faites tomber les trois cibles du milieu pour allumer le blocage du Tourbillon, puis envoyez-y la bille pour la bloquer. À trois billes bloquées, deux billes de plus sont lancées. Tant que vous en avez plusieurs, le Tourbillon paie un jackpot de 7 500 points (fois votre multiplicateur), et une orbite ou un tir dans la Baie des Comètes le rallume."],
        ["Qu'est-ce qu'un tir d'adresse ?", "Un des couloirs du haut clignote quand la bille est sur le lanceur. Lancez avec la bonne force pour que la bille y passe et gagnez 5 000 points."],
        ["Ce flipper a-t-il un tilt ?", "Non. Impossible ici de secouer ou de bousculer la table, donc vous ne perdez jamais une bille à cause d'un tilt. En Facile, le kickback reste en plus toujours allumé et une bille perdue vous est rendue plus longtemps après le lancement."],
        ["Ce jeu de flipper est-il gratuit ?", "Oui. Jouez gratuitement dans le navigateur sur mobile, tablette ou ordinateur, sans téléchargement ni compte."],
        ["Peut-on jouer au flipper en ligne contre quelqu'un ?", "Oui. Choisissez Course pour une course aux points de 3 minutes : vous avez la même table et la même chance, et le meilleur score l'emporte. Envoyez un lien pour jouer avec un ami."],
      ],
    },
    whackamole: {
      intro:
        "Tape-taupe, c'est le jeu de la taupe classique, dans un stand de fête foraine, la nuit : les taupes sortent des trous du comptoir et vous les tapez avec un maillet en mousse avant qu'elles ne replongent. Les taupes dorées rapportent plus, le bébé taupe qui dort fait perdre des points et chaque manche dure 60 secondes. Jouez gratuitement sur mobile ou ordinateur, tentez la manche du jour ou faites la course en ligne avec un ami.",
      howTo: [
        "Touchez (ou cliquez sur) une taupe pendant qu'elle est sortie de son trou. Sur ordinateur, vous pouvez aussi utiliser les touches A Z E, Q S D et W X C, une par trou, disposées comme les trous.",
        "Une taupe brune vaut 10 points et une taupe dorée à couronne vaut 50. Les dorées se cachent plus vite : visez-les d'abord.",
        "Ne tapez pas le bébé taupe au bonnet de nuit qui dort : il coûte 25 points et casse votre combo. Laissez-le redescendre.",
        "Tapez des taupes à la suite pour faire un combo : 5 d'affilée doublent vos points, 10 les triplent et 20 les multiplient par quatre. Si une taupe s'échappe, le combo repart à zéro. Taper un trou vide ne coûte rien.",
        "Les taupes sortent plus vite et se cachent plus tôt à mesure que les 60 secondes défilent. À la fin, vous gagnez des étoiles selon votre score : Facile a 6 trous, Moyen et Difficile en ont 9.",
      ],
      tips: [
        "Gardez le doigt ou le maillet près du centre : chaque trou est alors tout près.",
        "Quand deux taupes sont sorties, tapez d'abord celle qui est sortie en premier. C'est elle qui se cachera en premier.",
        "Prenez toujours la taupe dorée en premier : elle vaut cinq taupes brunes, et plus avec un combo.",
        "Quand un bonnet de nuit sort, regardez avant de taper. Le bébé taupe est plus petit et plus pâle qu'une taupe, les yeux fermés, avec un bonnet bleu.",
        "Le combo compte plus que n'importe quelle taupe : avec un combo de 20, chaque taupe vaut 40 points.",
        "Vous bloquez ? Activez Apprends-moi : Hops montre la prochaine taupe avant qu'elle sorte, vous prévient pour le bébé taupe et ralentit un peu la manche. Les manches guidées sont un entraînement et ne comptent pas comme record.",
      ],
      faq: [
        ["Comment jouer au tape-taupe ?", "Les taupes sortent de leurs trous un instant et il faut les taper avant qu'elles se cachent. Chaque taupe tapée rapporte des points. Sur GameLake, une manche dure 60 secondes, les taupes dorées valent 50 points, les brunes 10, et taper le bébé taupe en coûte 25."],
        ["Ce jeu de la taupe est-il gratuit ?", "Oui. Il est gratuit dans le navigateur du mobile, de la tablette ou de l'ordinateur, sans téléchargement et sans compte."],
        ["Comment faire un gros score ?", "Faites des combos. Cinq coups d'affilée doublent les points et vingt les multiplient par quatre : ne laisser filer aucune taupe vaut plus que la vitesse seule. Prenez toutes les taupes dorées et ne tapez jamais le bébé taupe."],
        ["Qu'est-ce qui change entre Facile, Moyen et Difficile ?", "Facile a 6 trous et des taupes lentes qui restent dehors presque deux secondes. Moyen a 9 trous et jusqu'à trois taupes à la fois. Difficile a 9 trous, des taupes qui se cachent en une demi-seconde vers la fin et plus de bébés taupes."],
        ["Peut-on jouer avec un ami ?", "Oui. Ouvrez l'onglet Course et envoyez le lien à votre ami, ou attendez une partie rapide. Vous avez exactement les mêmes taupes au même moment pendant 60 secondes, vous voyez le score de l'autre en direct et le plus de points gagne."],
        ["Qu'est-ce que la manche du jour ?", "Chaque jour, tout le monde joue la même manche Moyen, avec les mêmes taupes qui sortent des mêmes trous. Jouez-la pour garder votre série quotidienne et comparer vos scores."],
      ],
    },
    airhockey: {
      intro:
        "Jouez gratuitement au Air Hockey en ligne : faites glisser votre maillet brillant sur une table néon lumineuse et envoyez le palet blanc nacré dans le but de Hops. Le premier à 7 gagne. Courbez le palet avec de l'effet, lancez des tirs puissants, ramassez des bonus en mode Fête, affrontez Hops en Facile, Moyen ou Difficile, jouez à 2 sur le même appareil ou contre un ami en ligne en temps réel. Sans téléchargement, pensé pour le mobile.",
      howTo: [
        "Faites glisser votre maillet (le vert citron) sur votre moitié de table : celle du bas sur téléphone, celle de gauche sur ordinateur. À la souris, il suffit de la bouger ; vous pouvez aussi utiliser Z Q S D, W A S D ou les flèches. Sur téléphone, le plein écran agrandit la table.",
        "Envoyez la perle (le palet) dans le but de Hops, l'ouverture au bout de la table. Hops joue avec le maillet rose. Vous ne pouvez pas dépasser la ligne centrale : attendez que la perle vienne de votre côté.",
        "Frappez à travers la perle au lieu de juste la toucher : la vitesse de votre maillet passe dans la perle. Une frappe très forte donne un tir puissant : la perle brille d'une lueur ambrée, laisse une traînée et sa vitesse s'affiche en km/h. La jauge sur la bande de droite montre la force de la frappe ; le score s'affiche sur les plaques des joueurs à côté de la table.",
        "Frappez avec un geste de côté pour donner de l'effet à la perle : elle fait une courbe en chemin. L'effet s'atténue en route, et une bande en enlève presque tout.",
        "Protégez votre but entre deux tirs. Placez-vous sur la ligne entre la perle et le milieu de votre but, un peu en avant.",
        "Chaque but vaut un point, et le joueur qui vient d'encaisser sert ensuite. Le premier à 7 buts gagne le match, et le but de la victoire repasse au ralenti (touchez pour passer).",
      ],
      tips: [
        "Les tirs en bande battent un gardien au milieu : visez une bande latérale et la perle rentre avec un angle difficile à arrêter.",
        "Contournez celui qui bloque avec une courbe : une frappe de côté fait tourner la perle, donc un tir qui part vers le maillet de Hops peut le contourner. Tirez de plus près, car la courbe s'atténue avec la distance.",
        "Gardez les tirs puissants pour un coin libre. Une perle à pleine vitesse est dure à arrêter, mais elle revient aussi vite si elle touche son maillet.",
        "Ne poursuivez pas la perle dans le camp de Hops. Frappez, puis revenez tout de suite devant votre but.",
        "Ne poussez jamais la perle par devant vers votre propre but. Si elle est derrière votre maillet, contournez-la d'abord.",
        "En Facile, Hops ne sait pas lire les tirs en bande. En Difficile, si : alternez tirs droits, bandes et courbes pour le surprendre.",
        "En mode Fête, faites passer la perle sur les jetons lumineux : Deux perles vous donne une deuxième perle pendant 12 secondes, But géant élargit le but de Hops pendant 10 secondes et Bouclier place devant le vôtre une barrière qui arrête un tir.",
        "Vous apprenez ? Appuyez sur Apprends-moi : Hops indique où vous placer ou quel tir jouer, avec des pointillés pour la perle et une phrase pour expliquer pourquoi. La perle va un peu moins vite, et les matchs coachés sont de l'entraînement : ils ne comptent pas dans votre bilan.",
      ],
      faq: [
        ["Comment jouer au Air Hockey ?", "Chaque joueur a un maillet sur sa moitié de table. Envoyez le palet (ici, la perle) dans le but adverse et empêchez-le d'entrer dans le vôtre. Chaque but vaut un point, et le premier à 7 gagne."],
        ["Quelles sont les règles de base du hockey sur table ?", "Restez dans votre moitié, marquez en faisant entrer entièrement le palet dans l'autre but, et celui qui encaisse sert. Ici, un match se joue en 7 buts, comme une partie habituelle sur les vraies tables."],
        ["Comment gagner au air hockey ?", "Défendez d'abord : gardez votre maillet entre le palet et le milieu de votre but. Attaquez ensuite avec des tirs en bande, des tirs courbés et des tirs droits rapides du côté que l'adversaire ne couvre pas."],
        ["Comment faire une courbe avec le palet ?", "Déplacez votre maillet sur le côté au moment de frapper. Ce balayage donne de l'effet à la perle, qui se courbe en chemin. L'effet diminue peu à peu, et un rebond sur une bande en enlève presque tout."],
        ["Peut-on jouer au air hockey en ligne avec un ami ?", "Oui. Choisissez En ligne, puis Partie rapide pour affronter la prochaine personne qui cherche, ou invitez un ami avec le lien ou le code d'une table privée. Le match se joue en temps réel, en un contre un, et le premier à 7 gagne."],
        ["À quoi sert le mode Fête ?", "Fête est un match contre Hops avec des jetons bonus sur la table. Touchez-en un avec la perle pour obtenir Deux perles (une deuxième perle pendant 12 secondes), But géant (le but adverse s'élargit pendant 10 secondes) ou Bouclier (une barrière devant votre but pendant 10 secondes qui arrête un tir). Les matchs normaux n'ont pas de bonus."],
        ["Peut-on jouer à deux sur le même appareil ?", "Oui. Choisissez 2 joueurs. Sur téléphone, un joueur prend la moitié du bas et l'autre celle du haut. Sur ordinateur, le joueur 1 utilise la souris ou Z Q S D et le joueur 2 les flèches."],
        ["Le Air Hockey est-il gratuit ?", "Oui. Jouez gratuitement dans le navigateur de votre téléphone, tablette ou ordinateur, sans téléchargement ni compte."],
        ["Y a-t-il une version pour les enfants ?", "Oui. En Facile, Hops est lent et souvent en retard, donc les plus jeunes peuvent gagner, et Apprends-moi leur montre où se placer et où tirer."],
      ],
    },
    dinorun: {
      intro:
        "Jouez gratuitement au jeu du dinosaure : dans Dino Run, un adorable petit dino court sans s'arrêter sur un sentier volcanique. Sautez les roseaux, les rochers et les rondins, baissez-vous sous les libellules et allez le plus loin possible pendant que la vitesse monte et que le jour laisse place à la nuit. Sur mobile et ordinateur.",
      howTo: [
        "Touchez le sentier (ou appuyez sur Espace ou ↑) pour sauter. Maintenez pour un saut plus haut et plus long : il le faut pour les longs rondins et pour deux obstacles à la suite.",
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
        "Activez Apprends-moi pour vous entraîner : Hops marque le prochain obstacle et crie « sautez » ou « baissez-vous » au bon moment, avec la raison. Les courses guidées ne comptent pas pour le record.",
      ],
      faq: [
        ["Comment jouer au jeu du dinosaure ?", "Touchez l'écran ou appuyez sur Espace pour sauter, glissez vers le bas ou appuyez sur ↓ pour vous baisser. Sautez les roseaux, rochers et rondins, passez sous les libellules et courez le plus longtemps possible. Plus vous allez loin, plus le score est élevé."],
        ["Le jeu du dinosaure a-t-il une fin ?", "Non, c'est un jeu de course infinie : le parcours ne s'arrête jamais. La vitesse augmente jusqu'à un maximum, et la course se termine quand vous heurtez un obstacle."],
        ["Comment sauter plus haut ?", "Maintenez le saut (gardez le doigt sur l'écran ou la touche Espace enfoncée) au lieu de toucher brièvement. Plus vous maintenez, pendant un court instant, plus le saut est haut et long."],
        ["Peut-on faire la course avec un ami ?", "Oui. Choisissez Course pour courir le même parcours qu'un autre joueur en même temps. Vous voyez son dino fantôme à côté de vous, et celui qui va le plus loin gagne. Le serveur rejoue chaque saut pour vérifier la distance : impossible de tricher."],
        ["Est-ce gratuit ?", "Oui. Jouez gratuitement dans le navigateur sur mobile, tablette ou ordinateur, sans téléchargement ni compte."],
      ],
    },
    pingpong: {
      intro:
        "Jouez au ping-pong gratuitement en ligne : des échanges d'arcade rapides sur une table bleue de compétition dans un gymnase de club, vue d'en haut. Faites glisser votre raquette, ouvrez l'angle avec le bord, courbez la balle d'un geste et marquez quand la balle passe l'autre raquette. Affrontez Hops la tortue en Facile, Moyen ou Difficile, un ami sur le même appareil ou quelqu'un en ligne. Envie du vrai sport, avec des rebonds sur la table et des effets ? Essayez Tennis de table 3D.",
      howTo: [
        "Faites glisser votre raquette le long de votre côté de la table : glissez n'importe où sur téléphone, ou utilisez la souris (ou W/S, ↑/↓) sur ordinateur. Touchez, cliquez ou appuyez sur Espace pour servir.",
        "Allez chercher la balle avec la raquette. Le centre la renvoie droit ; plus elle touche près du bord, plus l'angle est ouvert.",
        "Bougez la raquette en frappant pour courber la balle. Les échanges accélèrent à mesure qu'ils durent.",
        "Vous marquez quand la balle passe la raquette adverse. Premier à 11 points, avec 2 points d'écart ; le service change tous les 2 points, puis à chaque point à partir de 10–10.",
      ],
      tips: [
        "Frappez avec le bord pour envoyer la balle dans les coins, puis visez l'autre côté avec la suivante.",
        "Bouger en frappant courbe la balle loin de la raquette adverse : idéal pour conclure, risqué quand vous êtes sous pression.",
        "Revenez au milieu de votre côté entre deux frappes pour atteindre les deux côtés.",
        "Vous débutez ? Appuyez sur Apprends-moi et Hops montre où va la balle et où placer la raquette. Les parties guidées sont de l'entraînement et ne vont pas au classement.",
      ],
      faq: [
        ["Comment jouer au ping-pong en ligne ?", "Faites glisser la raquette vers la balle et renvoyez-la au-delà de votre adversaire. Le bord de la raquette ouvre l'angle et bouger en frappant courbe la balle. Vous marquez quand la balle passe l'autre raquette ; le premier à 11 avec 2 points d'écart gagne."],
        ["Puis-je jouer au ping-pong avec un ami ?", "Oui. Choisissez 2 joueurs pour partager un appareil : sur téléphone, le joueur 1 glisse dans la moitié du bas et le joueur 2 dans celle du haut ; sur ordinateur, le joueur 1 utilise W et S, le joueur 2 les flèches. Ou choisissez En ligne, puis Jouer avec un ami, et envoyez le lien ; Partie rapide vous trouve un adversaire au hasard."],
        ["Quelle différence entre Ping-pong et Tennis de table 3D ?", "Ping-pong est le jeu d'arcade rapide vu d'en haut : la balle ne rebondit pas sur la table et vous marquez quand elle passe l'autre raquette. Tennis de table 3D est le vrai sport dans un club néon, vu depuis derrière votre raquette, avec rebonds, filet, lift, coupé et effet latéral, et une Tournée d'adversaires."],
        ["Ce jeu de ping-pong est-il gratuit ?", "Oui. Jouez gratuitement dans le navigateur sur téléphone, tablette ou ordinateur, sans téléchargement ni compte."],
      ],
    },
    stickragdoll: {
      intro:
        "Jouez à Ragdoll Ruckus, un jeu de combat de stickman ragdoll gratuit en ligne : huit combattants bâtons tout mous, chacun avec sa personnalité, sa provocation et une Spéciale délirante, se tapent dessus sur quatre décors. Enchaînez coups de poing et coups de pied, envoyez l'adversaire en l'air et continuez de frapper, saisissez et projetez, et ramassez les armes qui tombent, de la batte de baseball au poulet en caoutchouc. Battez un rival en Facile, Moyen ou Difficile, ou affrontez un ami ou un inconnu en ligne.",
      howTo: [
        "Choisissez votre combattant, un décor et si les armes tombent. Chaque combat se joue en 3 rounds gagnants à 2 : gagnez un round par K.-O. ou avec plus de vie à la fin du temps.",
        "Déplacez-vous, sautez et accroupissez-vous. Maintenez en arrière (loin de l'adversaire) pour parer ; touchez arrière pile au moment du coup pour le dévier. Accroupi et en arrière, vous bloquez les coups de pied bas. Touchez deux fois une direction pour courir.",
        "Poing plusieurs fois : jab, jab, direct, uppercut ; Pied termine l'enchaînement par un coup de pied retourné qui le fait rebondir sur le mur ; Projeter l'envoie en l'air pour sauter après lui et continuer en jonglant.",
        "Saisir fait une clé : coup de genou, puis projection. Les saisies passent la garde. Pris ? Appuyez vite sur Saisir pour vous libérer. Au sol ? Maintenez une direction pour rouler.",
        "La jauge de chi se remplit en combattant. Quand elle brille, appuyez sur Spécial. Si les armes sont activées, elles tombent sur le décor : placez-vous dessus et appuyez sur Saisir pour la prendre, Poing ou Pied pour frapper et Saisir à nouveau pour la lancer.",
      ],
      tips: [
        "Parez, puis punissez. Presque tous les enchaînements finissent par un gros coup qu'on voit venir : parez-le ou déviez-le, puis répliquez avant qu'il se remette.",
        "Saisissez celui qui ne fait que parer. La saisie traverse la garde et la projection l'envoie du côté où vous regardiez.",
        "Apprenez la Spéciale de votre combattant. Le Pic de Lag de Script se fige, se téléporte et le coup arrive en retard ; le Tour du Chapeau de Trickster vous rétrécit et vous ne pouvez plus attaquer ; Samon mange pour se soigner, mais le frapper en plein goûter vous vaut un coup de bidon à dégâts doubles ; la Paix Intérieure de Syla vous fait asseoir pendant qu'elle se soigne.",
        "Les armes s'usent après quelques coups et la chaise casse au premier. Lancez l'arme quand elle est presque usée, et attention aux peaux de banane.",
        "Vous débutez ? Activez Conseils du coach sur l'écran titre ou en pause : un conseil sur le combat vous dit quand parer, balayer, saisir ou lancer votre Spéciale. Les combats coachés sont de l'entraînement et ne comptent pas au classement.",
      ],
      faq: [
        ["Comment jouer à un jeu de combat de stickman ragdoll ?", "Déplacez-vous, sautez et accroupissez-vous, parez en maintenant la direction opposée à l'adversaire et attaquez avec Poing, Pied, Projeter et Saisir. Les coups s'enchaînent en combos et les bonshommes bâtons volent, rebondissent sur les murs et roulent. Gagnez 2 rounds pour remporter le combat."],
        ["Qui sont les combattants ?", "Huit : Script, sérieux et toujours en lag ; Trickster, le farceur au haut-de-forme ; Syla, que rien ne dérange ; Samon, qui a toujours faim ; Kuro, le magicien ; et trois nouveaux venus, Volt, Ronin et Juno. Ils se connaissent tous (sauf les nouveaux), alors ils discutent en se battant."],
        ["Quelles armes y a-t-il ?", "Une batte de baseball, une poêle, des nunchakus, un poulet en caoutchouc, une chaise pliante, une banane, un cône, un parapluie et un râteau, selon le décor. Chacune frappe à sa façon et s'use après quelques coups ; on peut aussi les lancer."],
        ["Peut-on jouer à Ragdoll Ruckus en ligne avec un ami ?", "Oui. Choisissez Jouer en ligne sur l'écran titre, puis Jouer avec un ami et envoyez le lien, ou Partie rapide pour affronter la prochaine personne qui cherche. Chacun choisit son combattant ; le décor et les armes viennent des réglages de la table."],
        ["Peut-on jouer sur téléphone ?", "Oui. Sur téléphone, un panneau de commandes s'affiche sous le combat : un stick pour bouger, sauter, s'accroupir et parer, et des boutons Poing, Pied, Projeter, Saisir, Spécial et Provoc, pour que vos pouces ne cachent jamais les combattants. Sur ordinateur : A et D pour bouger, W sauter, S s'accroupir, J poing, K pied, U projeter, O saisir, I spécial et E provocation."],
        ["Ragdoll Ruckus est-il gratuit ?", "Oui. Jouez gratuitement dans votre navigateur sur téléphone, tablette ou ordinateur, sans téléchargement ni compte."],
      ],
    },
    rooftop: {
      intro:
        "Rooftop Scramble est un jeu de parkour gratuit dans le navigateur : une course sans fin sur les toits de la ville, jusqu'à 8 joueurs. Change de couloir, saute les barrières et les vides, glisse sous les cordes à linge, tourne à chaque angle et garde une longueur d'avance sur la nuée de pigeons qui chasse les derniers. Joue en solo contre Hops, en Duos où les coéquipiers se propulsent l'un l'autre, ou crée un groupe et fais la course en ligne avec tes amis.",
      howTo: [
        "Sur téléphone, glisse à gauche ou à droite pour changer de couloir, vers le haut pour sauter et vers le bas pour glisser. Sur ordinateur, utilise ← → (A D) pour te déplacer, ↑ / W / Espace pour sauter et ↓ / S / Maj pour glisser.",
        "Chaque toit se termine par un angle. Glisse (ou appuie) vers le virage en arrivant : la flèche passe au vert quand le virage est pris en compte, et tu ressors de l'angle dans le couloir où tu es entré. Rate-le et tu fonces dans le mur.",
        "Q déséquilibre le coureur à côté de toi ou juste devant (en Duos, ça propulse ton coéquipier, et ça contre une poussée contre toi). E utilise ton bonus et R le donne à quelqu'un d'autre.",
        "Bonus : Turbo, Bouclier bulle et Double saut t'aident ; Grenade gluante et Patinoire font tomber ceux qui suivent ; Sac de pain et Ballon d'eau se lancent sur quelqu'un devant (un anneau rouge montre où ils tombent).",
        "La nuée de pigeons chasse l'arrière de la course et accélère avec le temps. Trop loin derrière, elle te rattrape. Le dernier coureur (ou la dernière équipe) encore en course gagne. Pour jouer entre amis, touche Jouer avec des amis, partage l'invitation, chacun touche une place et l'hôte lance la course ; Hops prend les places libres.",
      ],
      tips: [
        "Glisse pour le virage une seconde avant l'angle. Tu peux encore changer de couloir en arrivant : glisser vers le virage te décale d'un couloir et compte aussi comme virage.",
        "Le pain attire les pigeons sur celui qu'il touche, et sur toi si tu passes dans tes propres miettes.",
        "En Duos, colle-toi derrière ton coéquipier et appuie sur Q pour le propulser dans un grand bond en avant.",
        "Poussé ? Appuie sur Q à temps pour contrer et c'est ton rival qui tombe.",
        "Les caisses à l'arrière de la course contiennent plus d'objets à lancer, alors être derrière n'est pas la fin.",
      ],
      faq: [
        ["Combien de personnes peuvent jouer ensemble à Rooftop Scramble ?", "Jusqu'à 8 dans un groupe, en ligne. Hops court aux places libres, donc vous pouvez commencer à deux."],
        ["C'est quoi, Duos ?", "Des équipes de deux : ton coéquipier et toi passez l'un à travers l'autre, tes poussées ne le touchent jamais et vous pouvez vous propulser en avant. La dernière équipe encore en course gagne."],
        ["Peut-on jouer à Rooftop Scramble sur téléphone ?", "Oui. Le jeu est fait pour les glissements : gauche et droite pour changer de couloir et tourner, haut pour sauter, bas pour glisser, avec des boutons pour pousser et utiliser les bonus. Sur ordinateur, il se joue au clavier."],
        ["Rooftop Scramble est-il gratuit ?", "Oui. Joue gratuitement dans ton navigateur, sans téléchargement ni compte. Les pièces de tes courses achètent sweats et baskets dans Looks."],
      ],
    },
    drift: {
      intro:
        "Jouez à Drift Racing, un jeu de drift gratuit en ligne : huit voitures, deux tours et deux circuits en 3D, vus depuis derrière votre voiture. Courez sur le Circuit de Minuit, une ville néon la nuit, ou à Sakura City, des rues ensoleillées sous les cerisiers. Choisissez un coupé GT, une citadine ou une muscle car au garage, glissez dans les virages pour marquer des points de drift et remplir la nitro, boostez dans les lignes droites et évitez les murs et les autres voitures, car chaque choc vous coûte de la vitesse et votre combo. Affrontez Hops et six rivaux en Facile, Moyen ou Difficile, ou jusqu'à sept autres joueurs en ligne, sur téléphone ou ordinateur.",
      howTo: [
        "Sur téléphone, l'accélérateur est automatique : tournez avec les flèches. Sur ordinateur, ↑ pour accélérer, ↓ pour freiner et ← → pour tourner.",
        "Maintenez Drift (Espace sur ordinateur) en entrant dans le virage et continuez à braquer : l'arrière décroche et la voiture glisse. Relâchez et redressez pour retrouver l'adhérence.",
        "Drifter rapporte des points : plus d'angle et plus de vitesse rapportent plus, et le multiplicateur grimpe tant que vous tenez la glisse. Les points sont comptés à la fin du drift.",
        "Drifter remplit aussi la nitro. Touchez Turbo (Maj) dans une ligne droite pour un coup d'accélérateur.",
        "Les murs et les voitures ont des conséquences : un choc coûte de la vitesse, un gros choc vous fait partir en tête-à-queue et efface votre combo, et une touchette à l'arrière peut faire tourner un rival. Les flaques de deux virages adhèrent moins, et le dégagement au bord de la piste est lent et glissant. Bouclez les deux tours en tête pour gagner.",
      ],
      tips: [
        "Entrez un peu plus tôt dans le virage, touchez Drift et braquez dans la glisse. Trop d'angle vous freine : 30 à 40 degrés, c'est le plus rapide.",
        "Gardez la nitro pour la ligne droite de départ et la sortie de l'épingle, là où elle dure le plus longtemps.",
        "Dépassez à l'intérieur du virage. Toucher un rival à l'angle arrière le fait tourner, mais un gros choc efface aussi votre combo.",
        "Vous débutez ? Appuyez sur Apprends-moi : Hops annonce les virages et vous dit quand drifter et quand booster. Les courses guidées sont de l'entraînement et ne vont pas au classement.",
      ],
      faq: [
        ["Comment drifter dans Drift Racing ?", "Maintenez Drift (Espace sur ordinateur) en entrant dans le virage et continuez à braquer vers l'intérieur. L'arrière glisse : restez sur l'accélérateur et braquez pour tenir l'angle, puis relâchez Drift et redressez pour retrouver l'adhérence."],
        ["À quoi sert la nitro ?", "La nitro donne un coup de vitesse. Elle se remplit pendant que vous driftez : plus vous glissez, plus vous avez de turbo. Touchez Turbo (Maj) dans une ligne droite ; elle s'épuise en quelques secondes."],
        ["Que se passe-t-il si je percute quelque chose ?", "Toucher un mur coûte de la vitesse selon la force du choc, et un choc violent ou de biais fait tourner la voiture, fait perdre de la nitro et efface le combo de drift. Les voitures se percutent aussi : une poussée par l'arrière déplace la voiture de devant, et une touchette à l'angle arrière peut la faire tourner."],
        ["Drift Racing est-il gratuit ?", "Oui. Jouez gratuitement dans le navigateur sur téléphone, tablette ou ordinateur, sans téléchargement ni compte."],
        ["Quels circuits et quelles voitures y a-t-il ?", "Deux circuits : le Circuit de Minuit, une ville néon la nuit avec des flaques dans deux virages, et Sakura City, des rues ensoleillées façon Tokyo. Au garage, vous choisissez un coupé GT, une citadine ou une muscle car, chacune avec sa vitesse, son accélération et son adhérence, en huit couleurs."],
        ["Peut-on jouer à ce jeu de drift entre amis en ligne ?", "Oui. Choisissez En ligne, puis Jouer avec un ami et envoyez le lien, ou Partie rapide pour courir contre qui cherche une partie. Jusqu'à huit pilotes partagent le circuit, chacun dans la voiture choisie, et les bots de Hops prennent les places libres."],
        ["Drift Racing est-il débloqué ?", "Il tourne dans le navigateur sur gamelake.com, sans téléchargement, sans installation et sans compte. Vous pouvez aussi l'enregistrer avec Télécharger pour jouer hors ligne sur le lecteur : il marche alors sans internet (les courses en ligne demandent toujours une connexion)."],
      ],
    },
    tabletennis: {
      intro:
        "Jouez au tennis de table gratuitement en ligne dans un club néon : des lasers, un public qui agite des bâtons lumineux et une table qui brille, vue en 3D depuis derrière votre raquette. La balle a une vraie hauteur : elle rebondit sur la table, touche le filet et sort, donc chaque point se joue comme dans le vrai sport. Donnez du lift, du coupé et de l'effet latéral, remplissez la jauge de puissance et smashez. Grimpez dans la Tournée sans fin face à des adversaires au style bien à eux ou affrontez Hops la tortue en Facile, Moyen ou Difficile.",
      howTo: [
        "Déplacez votre raquette en largeur et vers l'avant ou l'arrière : glissez vers le haut pour avancer, vers le bas pour reculer (sur téléphone, glissez n'importe où sur l'écran ; sur ordinateur, avec la souris ou les flèches). Elle frappe la balle là où elle la rencontre après le rebond : avancez pour la prendre tôt. Touchez, cliquez ou appuyez sur Espace pour servir.",
        "Frappez la balle pour qu'elle rebondisse de l'autre côté du filet. Le centre de la raquette donne un renvoi sûr ; le bord envoie la balle large et peut la faire sortir de la table.",
        "L'effet vient de votre geste : poussez la raquette vers l'avant dans la balle (glissez vers le haut ou maintenez ↑) pour un lift, plus rapide, plus bas et plus long, et tirez-la vers l'arrière (↓) pour un coupé, plus lent, plus haut et plus court. Glissez à droite ou à gauche en frappant et la balle part de ce côté avec de l'effet latéral, en courbant dans l'air ; tirer un peu en arrière suffit pour un coupé.",
        "Vous perdez le point si votre balle touche le filet, sort ou rate la table, ou si elle rebondit deux fois de votre côté. Glissez en diagonale (vers l'avant et d'un côté) en frappant pour smasher ; vos renvois dans un échange remplissent aussi la jauge de puissance : quand elle est pleine, touchez SMASH (ou appuyez sur S) et votre prochaine frappe est un smash rapide et long.",
        "Les manches se jouent en 11 points, avec 2 points d'écart. Le service change tous les 2 points, puis à chaque point à partir de 10–10. Choisissez la Tournée, ou Facile, Moyen ou Difficile contre Hops.",
      ],
      tips: [
        "Jouez avec le centre de la raquette quand vous êtes sous pression. Le bord sert à conclure : il envoie la balle large, mais c'est aussi comme ça qu'elle finit hors de la table.",
        "Visez loin de votre adversaire. Une balle large l'attire d'un côté, et la suivante peut partir de l'autre.",
        "Variez les effets. Le lift arrive vite et long, le coupé tombe court et lent. Alterner les deux casse le rythme de l'adversaire.",
        "Gardez le smash pour la bonne balle. La jauge se remplit à chaque renvoi de l'échange : gardez d'abord la balle en jeu, puis smashez quand vous êtes bien placé. Un smash est très difficile à renvoyer.",
        "Apprenez à connaître les adversaires de la Tournée : Pinch le crabe courbe toutes ses balles, Hoot la chouette renvoie tout (soyez patient et jouez large), Zap la grenouille smashe les balles hautes (gardez les vôtres basses) et Dash le renard joue des amorties courtes.",
        "Vous débutez ? Appuyez sur Apprends-moi : Hops montre où la balle va rebondir et un anneau lumineux où placer la raquette, et explique le centre sûr, le bord et les effets. Les parties guidées sont de l'entraînement et ne vont pas au classement.",
      ],
      faq: [
        ["Comment jouer au ping-pong en ligne ?", "Faites glisser la raquette jusqu'à la balle et frappez-la pour qu'elle rebondisse de l'autre côté. Le centre de la raquette donne un renvoi sûr, le bord permet de jouer large, et pousser vers l'avant ou tirer vers l'arrière en frappant donne de l'effet. Vous marquez quand l'adversaire rate, touche le filet ou que la balle sort ; le premier à 11 avec deux points d'écart gagne."],
        ["Le ping-pong et le tennis de table, c'est la même chose ?", "Oui. Tennis de table est le nom officiel du sport et ping-pong son nom de tous les jours ; les règles sont les mêmes. Ce jeu les suit : la balle doit rebondir de l'autre côté, deux rebonds de votre côté font perdre le point, les manches se jouent en 11 points et le service change tous les 2 points."],
        ["Comment donner de l'effet à la balle ?", "L'effet vient de votre geste. Poussez la raquette vers l'avant dans la balle en frappant (glissez vers le haut ou maintenez ↑) pour un lift : la balle va plus vite, plus bas et plus loin. Tirez vers l'arrière (↓) pour un coupé : plus lent, plus haut et plus court. Glissez à droite ou à gauche en frappant et la balle part de ce côté, en courbant avec de l'effet latéral."],
        ["Qu'est-ce que la Tournée ?", "Une échelle sans fin d'adversaires : Pip le manchot joue un peu de tout, Pinch le crabe courbe toutes ses balles, Hoot la chouette renvoie tout, Zap la grenouille smashe les balles hautes et, plus tard, Dash le renard joue des amorties courtes. Tous les 5 matchs vient le boss, DJ Octo, en deux manches gagnantes. Les adversaires progressent à mesure que vous montez, chaque victoire rapporte de 1 à 3 étoiles (3 si l'adversaire marque en moyenne 3 points ou moins par manche, 2 pour 6 ou moins) et la carte de la Tournée permet de rejouer tout match déjà atteint."],
        ["Puis-je jouer au tennis de table en ligne avec un ami ?", "Oui. Choisissez En ligne, puis Jouer avec un ami, et envoyez le lien, ou choisissez Partie rapide pour affronter la prochaine personne qui cherche. Vous jouez du côté proche sur votre écran et votre ami sur le sien, coup par coup en temps réel, avec les mêmes effets et smashs. Premier à 11, avec 2 points d'écart."],
        ["Ce jeu de ping-pong est-il gratuit ?", "Oui. Jouez gratuitement dans le navigateur sur téléphone, tablette ou ordinateur, sans téléchargement ni compte. Le club a sa propre musique, et le plein écran agrandit la table."],
      ],
    },
    mancala: {
      intro:
        "Jouez au mancala gratuitement en ligne sur un plateau de bois sculpté. Prenez les billes de verre d'un de vos trous et semez-les autour du plateau, une par trou. Si la dernière tombe dans votre grenier, vous rejouez ; si elle tombe dans un de vos trous vides, vous capturez. Jouez contre Hops la tortue en facile, moyen ou difficile, à deux sur le même écran ou en ligne, ou relevez le défi du jour.",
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
        "Jouez à la Dame de pique gratuitement contre Hops la tortue et ses amis Pip et Shelly. Passez trois cartes, fournissez la couleur et évitez les cœurs et la dame de pique : chaque cœur vaut 1 point, la dame 13. Prenez les 26 et vous faites le grand chelem. La partie s'arrête quand quelqu'un atteint 100 points et le plus petit score gagne. Choisissez Facile, Moyen ou Difficile, essayez la donne du jour ou jouez en ligne avec 2 à 4 amis.",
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
        "Jouez au Spades gratuitement en ligne, en équipe avec Hops la tortue contre Pip et Shelly. Annoncez combien de plis vous ferez, fournissez la couleur et coupez à pique, qui bat toutes les autres couleurs. Réussissez l'annonce de votre équipe pour marquer 10 points par pli, évitez les plis en trop (le surplus), ou annoncez Nil et n'en faites aucun. La première équipe à 500 gagne, ou à 250 en partie courte. Choisissez Facile, Moyen ou Difficile, essayez la donne du jour ou jouez au Spades en ligne avec des amis.",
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
        "Jouez au Pyramide Solitaire gratuitement en ligne : 28 cartes face visible forment une pyramide de sept rangées, et vous la videz en retirant des paires de cartes dégagées qui font 13. Le Roi vaut 13 à lui seul. Chaque donne a été vérifiée par un solveur et peut être gagnée. Choisissez Facile, Moyen ou Difficile (combien de fois vous pouvez repasser le talon) ou jouez la donne du jour.",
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
    toepen: {"intro": "Jouez gratuitement à Toepen en ligne, le jeu de bistrot néerlandais où seul le dernier pli compte et où le bluff fait la moitié du plaisir. Vous affrontez Pip, Hops et Shelly avec quatre cartes chacun : remportez le quatrième pli et tous les autres prennent des points de pénalité. Lancez Toep! pour augmenter la mise, et observez qui suit et qui se couche. Atteignez la limite et vous êtes éliminé ; le dernier joueur en lice gagne. Du niveau facile au niveau difficile, ou jouez à Toepen en ligne entre amis.", "howTo": ["32 cartes, du 7 à l'As. Chacun reçoit 4 cartes et joue pour soi ; le jeu tourne vers la gauche.", "Les cartes se classent ainsi dans chaque couleur : 10, 9, 8, 7, As, Roi, Dame, Valet. Le 10 est la plus forte, le Valet la plus faible. Il n'y a pas d'atout.", "Fournissez à la couleur si vous le pouvez ; sinon, jouez n'importe quelle carte. La carte la plus forte de la couleur demandée remporte le pli et entame le suivant.", "Seul le quatrième pli compte : celui qui le remporte gagne la manche, et tous les autres joueurs encore en lice prennent des points de pénalité égaux à la mise.", "À votre tour, vous pouvez lancer Toep! : la mise augmente de 1. Les autres joueurs suivent alors ou se couchent ; se coucher coûte la mise d'avant le Toep!. Impossible de lancer Toep! deux fois de suite.", "Linge sale : si vos quatre cartes sont uniquement des As et des figures, vous pouvez les montrer et prendre quatre nouvelles cartes avant le début du jeu.", "À 10 points de pénalité (ou 15), vous êtes éliminé. Le dernier joueur en lice gagne la partie."], "tips": ["Gardez votre carte la plus forte pour le dernier pli et servez-vous des trois premiers pour vous débarrasser des cartes faibles.", "Gagner le troisième pli vous permet d'entamer le dernier : avec un 10 en main, cela vaut souvent la manche.", "Lancez Toep! quand vous avez le 10 d'une couleur que vous pouvez entamer, ou pour faire fuir les autres par un bluff quand la mise est encore basse.", "Couchez-vous tôt quand la mise est faible et que vos cartes sont mauvaises : suivre avec une main faible peut coûter plusieurs points d'un coup.", "Observez qui se couche : quand les joueurs forts abandonnent, une carte moyenne peut suffire à remporter le dernier pli.", "Vous débutez ? Activez le mode apprentissage : Hops vous dit s'il faut lancer Toep!, suivre ou vous coucher, ou met en évidence la carte à jouer, avec la raison en une ligne."], "faq": [["Comment jouer à Toepen ?", "Chaque joueur reçoit quatre cartes et on joue quatre plis, en fournissant à la couleur quand on le peut. Seul le dernier pli compte : son vainqueur gagne la manche et les autres prennent des points de pénalité. À son tour, chacun peut lancer Toep! pour augmenter la mise ; les autres suivent ou se couchent. On est éliminé à 10 points de pénalité, et le dernier joueur en lice gagne."], ["Quelle est la carte la plus forte au Toepen ?", "Le 10. Les cartes se classent ainsi : 10, 9, 8, 7, As, Roi, Dame, Valet. Le Valet est donc la carte la plus faible."], ["Que veut dire lancer Toep! (toepen) ?", "C'est augmenter la mise d'un point. Les autres joueurs décident alors de suivre, en risquant la mise plus élevée, ou de se coucher et de prendre la mise d'avant le Toep!."], ["Qu'est-ce que le linge sale (vuile was) ?", "Une main composée uniquement d'As, de Rois, de Dames et de Valets. Avant le début du jeu, vous pouvez la montrer et prendre quatre nouvelles cartes."], ["Puis-je jouer à Toepen en ligne avec des amis ?", "Oui. Choisissez En ligne, puis Jouer avec un ami, et envoyez le lien. De deux à quatre personnes peuvent jouer ; Hops occupe les places vides."], ["Toepen est-il gratuit ?", "Oui. Jouez gratuitement dans votre navigateur, sur téléphone, tablette ou ordinateur, sans téléchargement ni inscription."]]},
    plump: {"intro": "Jouez à Oh Hell gratuitement en ligne, le jeu de cartes où vous annoncez exactement combien de plis vous allez faire. Face à Pip, Hops et Shelly, chaque manche distribue une carte de moins, de 10 à 1 puis de nouveau jusqu'à 10. Comptez vos plis sûrs, faites votre annonce, puis faites exactement ce nombre : un pli de trop est aussi mauvais qu'un pli de moins. Jouez à Oh Hell avec atout retourné, ou passez au Plump suédois (sans atout) ou au Boerenbridge néerlandais, seul ou en ligne entre amis.", "howTo": ["Un jeu classique de 52 cartes, l'As est la carte la plus forte. Chacun joue pour soi ; le jeu tourne vers la gauche.", "À la manche 1, chacun reçoit 10 cartes, puis 9 à la manche 2, et ainsi de suite jusqu'à 1, avant de remonter jusqu'à 10 (19 manches, ou 10 en partie courte).", "La carte suivante du talon est retournée : sa couleur est l'atout de la manche (pas d'atout au Plump).", "En partant de la gauche du donneur, chacun annonce combien de plis il va faire. Le donneur annonce en dernier et ne peut pas annoncer un nombre qui ferait égaler le total des annonces au nombre de plis.", "Fournissez dans la couleur demandée si vous le pouvez ; sinon, jouez n'importe quelle carte. Le plus fort atout l'emporte, sinon la plus forte carte de la couleur demandée.", "Faites exactement votre annonce pour marquer 10 points plus les plis. Si vous la ratez, même d'un seul pli, vous ne marquez rien pour cette manche.", "Après la dernière manche, le total le plus élevé l'emporte."], "tips": ["Comptez les As et les gros atouts comme des plis sûrs ; les Rois seulement s'ils sont bien accompagnés dans leur couleur, ou dans les petites mains.", "Annoncer zéro est souvent le meilleur choix avec des petites cartes : défaussez alors vos cartes les plus fortes quand vous ne pouvez pas gagner.", "Une fois vos plis faits, laissez passer : jouez sous la carte qui gagne et défaussez vos grosses cartes sur les plis des autres.", "La restriction du donneur garantit que quelqu'un va rater son annonce : surveillez qui a besoin de plis et qui n'en veut aucun.", "Vous apprenez ? Appuyez sur « Apprendre » : Hops vous suggère une annonce en expliquant pourquoi, ou met en valeur la carte à jouer."], "faq": [["Comment jouer à Oh Hell ?", "À chaque manche, tout le monde reçoit le même nombre de cartes et annonce combien de plis il va faire. Ensuite on joue les plis, en fournissant dans la couleur demandée quand on le peut. Seuls les joueurs qui font exactement leur annonce marquent : 10 points plus le nombre de plis. Le nombre de cartes change à chaque manche, et le total le plus élevé à la fin l'emporte."], ["Pourquoi le donneur ne peut-il pas annoncer n'importe quel nombre ?", "Le donneur annonce en dernier et ne peut pas faire égaler le total des annonces au nombre de plis. Ainsi, au moins un joueur de la table ratera son annonce à chaque manche."], ["Qu'est-ce que le Plump ?", "C'est la version suédoise : pas d'atout, le plus gros annonceur entame, une annonce exacte rapporte 10 points plus les plis et un zéro réussi rapporte 5. Une annonce manquée s'appelle un « plump »."], ["Qu'est-ce que le Boerenbridge ?", "C'est la version néerlandaise : atout retourné, 10 points plus 2 par pli pour une annonce exacte, et −2 points par pli d'écart."], ["Peut-on jouer en ligne avec des amis ?", "Oui. Choisissez En ligne, puis Jouer avec un ami, et envoyez le lien. De deux à quatre personnes peuvent jouer ; Hops occupe les places vides. L'hôte choisit les règles et la durée."], ["Est-ce gratuit ?", "Oui. Jouez gratuitement dans votre navigateur, sur téléphone, tablette ou ordinateur, sans téléchargement ni inscription."]]},
    klaverjassen: {"intro": "Jouez gratuitement au Klaverjassen en ligne, le jeu de cartes des cafés néerlandais, avec Hops la tortue pour partenaire contre Pip et Shelly. Choisissez l'atout, fournissez la couleur, coupez et surcoupez, et marquez du roem avec les suites, le stuk et les carrés dans un pli. L'équipe qui a choisi l'atout doit marquer plus de la moitié des points, sinon elle est nat. Jouez une partie complète de 16 donnes (ou 8) avec les règles de Rotterdam ou d'Amsterdam, du niveau Facile à Difficile, ou jouez au Klaverjassen en ligne entre amis.", "howTo": ["32 cartes, du 7 à l'As. Vous et Hops (en face) jouez contre Pip et Shelly. Chacun reçoit 8 cartes et le jeu tourne vers la gauche.", "Une couleur est tirée. À tour de rôle, chacun la joue à l'atout ou passe. Si les quatre joueurs passent, le premier joueur (à gauche du donneur) doit choisir une autre couleur. Avec l'atout imposé, le premier joueur choisit toujours.", "Fournissez la couleur demandée. Quand on joue atout, montez à l'atout si vous le pouvez. Si vous ne pouvez pas fournir, vous devez couper, et surcouper si quelqu'un a déjà coupé. Vous ne pouvez sous-couper que si vous n'avez que des atouts.", "Règles de Rotterdam : coupez toujours quand vous ne pouvez pas fournir. Règles d'Amsterdam : quand votre partenaire gagne le pli, vous pouvez jouer n'importe quelle carte.", "Atouts : V 20, 9 14, A 11, 10 10, R 4, D 3. Autres couleurs : A 11, 10 10, R 4, D 3, V 2. Le dernier pli vaut 10 de plus : 162 au total.", "Le roem d'un pli revient à celui qui le remporte : trois à la suite 20, quatre à la suite 50, Roi + Dame d'atout (stuk) 20, quatre As, 10, Rois ou Dames 100, quatre Valets 200.", "L'équipe qui a choisi l'atout doit marquer plus de la moitié de tous les points, roem compris, sinon c'est nat : les autres marquent 162 plus tout le roem. Remporter les 8 plis, c'est un pit : 100 de roem en plus. Après 16 donnes, le total le plus élevé l'emporte."], "tips": ["Jouez avec le Valet d'atout et au moins deux autres atouts, idéalement le 9. Sans le Valet, il faut une main très forte.", "Quand votre équipe a choisi l'atout, jouez atout tôt pour les faire tomber des mains adverses, puis encaissez vos As.", "Quand Hops va sûrement gagner un pli, ajoutez des points : un 10 ou un As dont vous pouvez vous passer, ou une carte qui fait du roem.", "Surveillez le roem quand l'équipe adverse gagne le pli : ne lui offrez pas une suite ou un stuk si vous pouvez jouer autre chose.", "Comptez les atouts : il y en a 8. Une fois le Valet et le 9 tombés, votre As d'atout est maître.", "Vous apprenez ? Appuyez sur « Apprenez-moi » : Hops vous conseille de jouer ou de passer, ou met en évidence la carte à jouer, et explique pourquoi en une ligne. Les parties coachées sont de l'entraînement : elles ne comptent pas comme victoires."], "faq": [["Comment jouer au Klaverjassen ?", "Le Klaverjassen se joue à quatre, en deux équipes, avec 32 cartes. Une équipe choisit l'atout, puis chacun joue 8 plis en fournissant la couleur, ou en coupant quand il ne peut pas. Les points des cartes font 162 par donne, plus le roem. L'équipe qui a choisi l'atout doit marquer plus de la moitié, et après 16 donnes l'équipe qui a le plus de points gagne."], ["Qu'est-ce que le roem au Klaverjassen ?", "Ce sont des points bonus pour des combinaisons dans un même pli, marqués par l'équipe qui le remporte : trois cartes à la suite dans une couleur 20, quatre à la suite 50, Roi et Dame d'atout (stuk) 20, quatre As, 10, Rois ou Dames 100 et quatre Valets 200. Les suites vont 7 8 9 10 V D R A."], ["Que veut dire nat ?", "Si l'équipe qui a choisi l'atout ne marque pas plus de la moitié de tous les points (cartes plus roem), elle est nat : elle ne marque rien à cette donne et l'autre équipe reçoit les 162 points plus tout le roem."], ["Qu'est-ce qu'un pit ?", "Remporter les 8 plis. Un pit rapporte 100 de roem en plus des 162 points des cartes."], ["Quelle est la différence entre les règles de Rotterdam et d'Amsterdam ?", "Avec les règles de Rotterdam, vous devez toujours couper quand vous ne pouvez pas fournir la couleur. Avec les règles d'Amsterdam, vous n'êtes pas obligé de couper quand votre partenaire gagne déjà le pli. La sous-coupe est interdite dans les deux cas, sauf s'il ne vous reste que des atouts."], ["Peut-on jouer au Klaverjassen en ligne entre amis ?", "Oui. Choisissez En ligne, puis Jouer avec un ami, et envoyez le lien. À quatre, c'est deux contre deux ; à deux ou trois, Hops et ses amis occupent les places vides. Les parties en ligne font 8 donnes (16 si l'hôte le choisit), avec les règles de Rotterdam ou d'Amsterdam."], ["Le Klaverjassen est-il gratuit ?", "Oui. Jouez gratuitement dans votre navigateur, sur téléphone, tablette ou ordinateur, sans téléchargement ni inscription."]]},
    belote: {
      intro:
        "Jouez à la belote en ligne gratuitement, la belote classique comme au café, avec Hops la tortue comme partenaire contre Pip et Shelly. Prenez à la retourne ou passez, fournissez, coupez quand il le faut, annoncez belote et rebelote avec le roi et la dame d'atout. Le preneur doit faire plus de points que la défense, sinon il est dedans. La première équipe à 1000 points gagne (ou 500, ou 1500). Trois niveaux, les annonces en option, et des parties de belote en ligne entre amis.",
      howTo: [
        "32 cartes, du 7 à l'as. Vous et Hops (en face) contre Pip et Shelly. Chacun reçoit 5 cartes, puis on retourne la suivante.",
        "Prenez la couleur de la retourne comme atout, ou passez. Si tout le monde passe, au second tour on peut choisir une autre couleur.",
        "Le preneur reçoit la retourne et 2 cartes, les autres 3. On joue vers la droite.",
        "Fournissez. Sinon coupez, sauf si Hops est maître. Surcoupez un adversaire si vous le pouvez ; à l'atout, il faut monter.",
        "Atout : valet 20, 9 14, as 11, 10 10, roi 4, dame 3. Hors atout : as 11, 10 10, roi 4, dame 3, valet 2. Dix de der +10 : 162 en tout.",
        "Roi + dame d'atout : belote, +20. Le preneur doit faire plus que la défense, sinon il est dedans (162 aux autres). Tous les plis : capot, 252.",
      ],
      tips: [
        "Prenez avec le valet d'atout et au moins deux autres atouts, surtout le 9 ou l'as. Sans le valet, il faut un très beau jeu.",
        "Quand votre équipe a pris, faites tomber les atouts tôt, puis jouez vos as.",
        "Quand Hops est maître, chargez : donnez-lui un 10 ou un as dont vous n'avez pas besoin.",
        "N'entamez pas un 10 tant que l'as de la couleur n'est pas tombé : vous offririez 21 points aux adversaires.",
        "Comptez les atouts : il y en a 8. Une fois le valet et le 9 tombés, votre as d'atout est maître.",
        "Pour apprendre, appuyez sur Apprends-moi : Hops vous dit s'il faut prendre ou passer, ou montre la carte à jouer, en une phrase. Les parties aidées comptent comme entraînement, pas comme victoires.",
      ],
      faq: [
        ["Comment jouer à la belote ?", "La belote se joue à quatre, en deux équipes, avec 32 cartes. Après les enchères qui désignent l'atout, on joue 8 plis en fournissant et en coupant quand on n'a pas la couleur. Les cartes valent 162 points par donne, et l'équipe du preneur doit en faire plus que la défense. La première équipe à 1000 points gagne."],
        ["Combien valent les cartes à la belote ?", "À l'atout : valet 20, 9 14, as 11, 10 10, roi 4, dame 3, 8 et 7 rien. Hors atout : as 11, 10 10, roi 4, dame 3, valet 2, 9, 8 et 7 rien. Le dernier pli (dix de der) ajoute 10 points."],
        ["Que veut dire belote et rebelote ?", "Celui qui a le roi et la dame d'atout marque 20 points. Il dit belote en jouant la première des deux cartes et rebelote en jouant la seconde."],
        ["Qu'est-ce qu'être dedans à la belote ?", "Si l'équipe du preneur ne fait pas plus de points que la défense, elle est dedans : la défense marque les 162 points (et les annonces). En cas d'égalité, c'est un litige : la défense marque ses points et ceux du preneur vont aux gagnants de la donne suivante."],
        ["Qu'est-ce qu'un capot ?", "C'est faire les 8 plis. L'équipe qui fait capot marque 252 points au lieu de 162."],
        ["Peut-on jouer avec les annonces ?", "La partie se joue sans annonces par défaut, comme dans la plupart des salles en ligne. Activez-les avant la partie pour compter tierce (20), cinquante (50), cent (100) et carrés (100, 150 pour les 9, 200 pour les valets)."],
        ["Peut-on jouer à la belote en ligne entre amis ?", "Oui. Choisissez En ligne, puis Jouer avec un ami, et envoyez le lien. À quatre, c'est deux contre deux ; à deux ou trois, Hops et ses amis complètent la table. Les parties en ligne se jouent en 500 points. La partie rapide vous trouve d'autres joueurs."],
      ],
    },
    chinesecheckers: {
      intro:
        "Jouez aux dames chinoises gratuitement en ligne à 2, 3, 4 ou 6 joueurs : appuyez sur Jouer et le jeu vous trouve des adversaires, ou jouez tous sur le même appareil. Faites sauter vos dix billes à travers l'étoile à six branches et soyez le premier à remplir le triangle d'en face. Vous pouvez aussi jouer en ligne entre amis : envoyez votre code, ils rejoignent la partie depuis n'importe quel téléphone ou ordinateur.",
      howTo: [
        "Choisissez 2, 3, 4 ou 6 joueurs et appuyez sur Jouer au centre de l'étoile : la pointe de chaque joueur s'allume quand il s'assoit. Même appareil permet de jouer tous sur un seul téléphone ou ordinateur.",
        "À votre tour, déplacez une bille : touchez-la (ou faites-la glisser), puis touchez un anneau doré. Choisissez un saut et chaque bond de la chaîne est numéroté sur le plateau.",
        "Un pas amène la bille dans un trou vide juste à côté. Un saut passe par-dessus une bille de n'importe quelle couleur pour atterrir dans le trou vide juste derrière.",
        "Après un saut, vous pouvez continuer à sauter depuis votre point d'arrivée, autant de fois que possible et dans toutes les directions. Les billes sautées restent sur le plateau : on ne prend rien.",
        "Le premier à remplir le triangle opposé à son départ gagne. Si des billes adverses occupent encore votre arrivée, vous gagnez dès que tous ses trous sont remplis et qu'au moins une de ces billes est à vous.",
      ],
      tips: [
        "Construisez des échelles : des billes alignées avec un trou d'écart permettent d'enchaîner de longs sauts à travers l'étoile.",
        "Ne laissez pas de bille à la traîne. Une bille restée derrière vous coûtera beaucoup de petits pas à la fin.",
        "Les billes adverses servent aussi de tremplin : on peut sauter par-dessus n'importe quelle couleur.",
        "Remplissez d'abord la pointe de votre triangle d'arrivée, pour laisser de la place aux billes qui suivent.",
        "Sortez tôt vos billes de votre triangle de départ : avec la règle moderne, celles restées à la maison peuvent aider un adversaire à finir.",
        "Bloqué ? Appuyez sur Apprends-moi : Hops vous montre un bon coup et explique pourquoi, par exemple de combien de rangées une chaîne de sauts vous rapproche.",
        "Pour jouer en ligne entre amis, envoyez le code de l'écran d'accueil : il est prêt dès l'ouverture de la page. Chaque tour a une horloge, et si quelqu'un part, un autre joueur prend sa place.",
      ],
      faq: [
        ["Comment jouer aux dames chinoises ?", "Chaque joueur a 10 billes dans une pointe de l'étoile. À tour de rôle, on déplace une bille : un pas vers un trou voisin, ou des sauts par-dessus des billes isolées vers les trous vides juste derrière, autant à la suite que possible. Le premier qui remplit la pointe opposée gagne."],
        ["Peut-on sauter par-dessus ses propres billes ?", "Oui. On peut sauter par-dessus n'importe quelle bille, la sienne ou celle d'un adversaire, si le trou juste derrière est vide. On ne prend rien."],
        ["Peut-on faire un pas puis sauter dans le même tour ?", "Non. Un tour, c'est un seul pas, ou un ou plusieurs sauts à la suite. Après un pas, le tour est fini."],
        ["Et si un adversaire laisse des billes dans mon triangle d'arrivée ?", "GameLake applique la règle moderne la plus courante contre le blocage : vous gagnez dès que tous les trous de votre triangle d'arrivée sont remplis et qu'au moins une de ces billes est à vous. Garer des billes chez quelqu'un ne peut donc pas l'empêcher de gagner."],
        ["Une bille peut-elle ressortir du triangle d'arrivée ?", "Non. Une bille arrivée dans votre triangle d'arrivée peut encore s'y déplacer, mais elle ne peut plus en sortir."],
        ["Combien de joueurs peuvent jouer ?", "Deux, trois, quatre ou six. À deux, on part de pointes opposées ; à trois, d'une pointe sur deux ; à quatre, de deux paires opposées ; à six, on remplit toute l'étoile. La carte de chaque joueur se trouve à sa pointe, avec dix points pour les billes déjà arrivées."],
        ["Les dames chinoises viennent-elles de Chine ?", "Non. Le jeu a été inventé en Allemagne en 1892 sous le nom de Stern-Halma, une version en étoile du jeu de Halma. Le nom Chinese Checkers (dames chinoises) vient de vendeurs américains de la fin des années 1920."],
        ["Contre qui je joue ?", "Appuyez sur Jouer et le jeu vous trouve des adversaires pour le nombre de joueurs choisi. Chaque partie amène de nouveaux joueurs, à votre niveau. Choisissez Même appareil pour jouer entre amis sur un seul écran, où Hops peut vous montrer un bon coup."],
        ["Peut-on jouer aux dames chinoises en ligne entre amis ?", "Oui. Envoyez le code ou le lien depuis l'écran d'accueil ; jusqu'à six personnes peuvent s'asseoir à une table. Aucun compte n'est nécessaire."],
        ["Les dames chinoises sont-elles gratuites ?", "Oui. Jouez gratuitement dans votre navigateur, sur téléphone, tablette ou ordinateur, sans téléchargement ni compte. Votre partie est sauvegardée si vous la quittez en cours de route."],
      ],
    },
    batak: {
      intro:
        "Jouez au Batak gratuitement en ligne, le jeu de plis préféré des Turcs, contre Hops la tortue et ses amis de la mare Shelly et Pip. Remportez l'enchère, choisissez l'atout et faites au moins autant de plis que votre annonce, sinon vous chutez et perdez votre enchère. Jouez le Batak aux enchères (İhaleli Batak, chacun pour soi) ou le Batak en équipe (Eşli Batak) avec Hops, en Facile, Moyen ou Difficile, tentez la donne du jour ou jouez en ligne avec jusqu'à trois amis. Si vous connaissez le Spades ou le whist, vous serez en terrain connu.",
      howTo: [
        "Chacun reçoit 13 cartes. On joue vers la droite (dans le sens inverse des aiguilles d'une montre), comme en Turquie, et le joueur à droite du donneur parle en premier.",
        "L'enchère : annoncez combien de plis vous ferez, plus que la dernière annonce, ou passez. Les enchères commencent à 4 (7 en équipe) et vont jusqu'à 13. Qui passe est hors jeu ; si tout le monde passe, le donneur doit prendre à 4.",
        "Le plus offrant choisit la couleur d'atout et entame le premier pli. On ne peut pas entamer atout tant qu'aucun atout n'a été joué, sauf si vous n'avez plus que des atouts.",
        "Fournissez la couleur demandée et jouez plus fort que la plus haute carte de cette couleur sur la table si vous pouvez. Sans la couleur, vous devez couper, en surcoupant si possible. Sans l'une ni l'autre, jouez n'importe quelle carte.",
        "Le plus haut atout remporte le pli, sinon la plus haute carte de la couleur demandée. Chaque pli vaut 1 point. Le preneur qui réussit marque tous ses plis ; s'il chute, il perd son enchère. Les autres marquent leurs plis.",
        "Une partie dure 3, 5 ou 10 donnes (5 pour commencer). Le plus haut total gagne ; en cas d'égalité en tête, on joue une donne de plus.",
      ],
      tips: [
        "Comptez vos plis avec votre meilleure couleur à l'atout : les as, les rois accompagnés de leur as, les gros atouts et un pli de plus par atout au-delà du cinquième. N'annoncez que ce que vous pouvez compter.",
        "Remporter l'enchère vaut cher : vous choisissez l'atout et vous entamez. Mais une chute coûte toute l'enchère ; avec une main moyenne, laissez un autre prendre et ramassez vos plis.",
        "Preneur, faites tomber les atouts tôt : une fois l'atout ouvert, entamez vos gros atouts jusqu'à ce que les autres n'en aient plus. Vos as et votre longue couleur seront à l'abri.",
        "Profitez de l'obligation de monter : entamez une petite carte et tous ceux qui ont la couleur doivent jouer plus fort, leurs rois et dames tombent tôt.",
        "Repérez qui ne peut pas monter : un joueur qui fournit une petite carte a montré qu'il n'a rien de plus fort dans cette couleur.",
        "Court dans une couleur ? Une fois vide, vous devrez couper, et vos petits atouts feront des plis.",
        "Vous apprenez ? Touchez Apprends-moi : Hops propose l'enchère, l'atout ou la carte à jouer et explique pourquoi en une ligne. Les parties aidées comptent comme entraînement, pas comme victoires.",
      ],
      faq: [
        ["Comment jouer au Batak ?", "Quatre joueurs reçoivent 13 cartes et annoncent combien de plis ils feront. Le plus offrant choisit l'atout et entame. Il faut fournir et monter sur la carte posée si on peut, et couper quand on n'a plus la couleur. Le preneur marque ses plis s'il réussit et perd son enchère s'il chute ; les autres marquent leurs plis."],
        ["Qu'est-ce que l'İhaleli Batak ?", "C'est le Batak aux enchères, la version la plus jouée en Turquie : on enchérit pour avoir le droit de choisir l'atout et chacun joue pour soi. Sur GameLake, les enchères commencent à 4, le minimum le plus courant en ligne."],
        ["Faut-il monter au Batak ?", "Oui. Si vous avez la couleur demandée, vous devez jouer plus fort que la plus haute carte de cette couleur sur la table quand vous le pouvez. Sans la couleur, vous devez couper, et surcouper si un atout est déjà posé et que vous pouvez le battre."],
        ["Quand peut-on entamer atout ?", "Seulement quand un atout a déjà été joué lors d'un pli précédent (l'atout est ouvert), ou quand vous n'avez plus que des atouts."],
        ["Qu'est-ce que le Batak en équipe ?", "C'est l'Eşli Batak : vous et Hops, face à face, contre Shelly et Pip. Les plis de l'équipe comptent ensemble, contrat compris, et les enchères commencent à 7."],
        ["Peut-on jouer au Batak en ligne entre amis ?", "Oui. Choisissez En ligne, puis Jouer avec un ami, choisissez 2, 3 ou 4 joueurs et envoyez le lien. Les amis de la mare de Hops prennent les places libres et la table vérifie chaque enchère et chaque carte."],
        ["Qu'est-ce que la donne du jour ?", "Chaque jour, tout le monde reçoit les mêmes cartes pour une donne de Batak aux enchères. Le par est le score de Hops à votre place ; atteignez-le pour le battre."],
      ],
    },
    farkle: {
      intro:
        "Jouez gratuitement au Farkle en ligne, le grand classique des jeux de dés où l'on tente sa chance, aussi appelé 10 000 ou Dix mille. Lancez six dés, mettez de côté ceux qui marquent et décidez : relancer pour gagner plus, ou encaisser avant qu'un Farkle n'efface votre tour. Faites la course jusqu'à 10 000 contre Hops la tortue et ses amis, passez-vous le téléphone de 2 à 4 joueurs ou jouez au Farkle en ligne avec vos amis.",
      howTo: [
        "Choisissez Facile, Moyen ou Difficile pour jouer contre 1 à 3 bots, ou Entre amis pour vous passer un même appareil de 2 à 4 joueurs. Choisissez le nombre de joueurs et appuyez sur Commencer.",
        "Appuyez sur Lancer pour jeter six dés, puis touchez les dés qui marquent pour les mettre de côté : chaque 1 vaut 100, chaque 5 vaut 50 et un brelan vaut la valeur × 100 (trois 1 valent 1 000). Touchez un dé d'un brelan et les trois sont choisis.",
        "Les grosses combinaisons rapportent plus : quatre, cinq ou six dés identiques valent 1 000, 2 000 ou 3 000 ; une suite 1–6, trois paires ou un carré avec une paire valent 1 500 ; deux brelans valent 2 500. Touchez ? à côté du total du tour pour la liste complète.",
        "Ensuite, appuyez sur Lancer pour jeter les dés qui restent, ou sur Encaisser pour ajouter les points du tour à votre score. Un lancer sans aucun dé qui marque est un Farkle : vous perdez tout le tour. Si les six dés marquent, ce sont des dés chauds : relancez les six.",
        "Le premier à atteindre 10 000 fixe l'objectif et les autres ont un dernier tour pour le battre ; le meilleur score gagne. Dans le défi Du jour, tout le monde a les mêmes dés : marquez le plus possible en 5 tours et battez Hops.",
      ],
      tips: [
        "Avec 6 ou 5 dés, continuez : un Farkle n'arrive qu'environ 2 % ou 8 % du temps. Avec 2 dés, c'est 44 %, et avec 1 dé, 67 % : encaissez, sauf si le tour est encore petit.",
        "Vous n'êtes pas obligé de garder tous les dés qui marquent. Avec un 1 et un 5, ne garder que le 1 vous laisse cinq dés à lancer au lieu de quatre : c'est plus sûr et, en moyenne, ça rapporte plus.",
        "En retard vers la fin ? Prenez plus de risques. Très en avance ? Encaissez des tours plus petits et laissez les autres vous courir après.",
        "Au dernier tour, il faut battre le meneur : continuez à lancer jusqu'à le dépasser, car encaisser moins revient à perdre.",
        "Activez Apprends-moi et Hops vous dit quels dés garder et s'il vaut mieux relancer ou encaisser, avec le risque de Farkle.",
        "Vous préférez la règle maison où votre premier encaissement doit faire au moins 500 points ? Activez 500 pour ouvrir le score avant d'appuyer sur Commencer.",
        "Pour jouer en ligne avec des amis, ouvrez En ligne, choisissez Jouer avec un ami, prenez 2, 3 ou 4 joueurs et envoyez le lien. Hops peut prendre les places libres. C'est la table qui lance les dés pour tout le monde, donc personne ne peut tricher, et chaque coup a une horloge de 30 secondes.",
      ],
      faq: [
        ["Comment jouer au Farkle ?", "Lancez six dés et mettez de côté au moins un dé qui marque. Ensuite, relancez le reste pour grossir votre tour ou encaissez les points. Si un lancer ne contient rien qui marque, c'est un Farkle et les points du tour sont perdus. Le premier à 10 000 déclenche un dernier tour, et le meilleur score gagne."],
        ["Qu'est-ce qui marque au Farkle ?", "Chaque 1 vaut 100 et chaque 5 vaut 50. Un brelan vaut la valeur × 100, sauf trois 1, qui valent 1 000. Quatre, cinq et six dés identiques valent 1 000, 2 000 et 3 000. Une suite 1–6, trois paires ou un carré avec une paire valent 1 500, et deux brelans 2 500. Les dés qui marquent doivent venir du même lancer."],
        ["Qu'est-ce qu'un Farkle ?", "Un lancer où aucun dé ne marque : pas de 1, pas de 5, pas de brelan et aucune combinaison à six dés. Votre tour s'arrête aussitôt et tous les points mis de côté pendant ce tour sont perdus."],
        ["Que sont les dés chauds ?", "Quand vous avez mis de côté les six dés comme dés qui marquent dans un même tour, vous les reprenez tous et relancez six dés, en gardant les points déjà accumulés. Vous pouvez continuer tant que vous ne faites pas Farkle."],
        ["Quelle est la probabilité de faire Farkle ?", "Cela dépend du nombre de dés lancés : environ 2,3 % avec 6 dés, 7,7 % avec 5, 15,7 % avec 4, 27,8 % avec 3, 44,4 % avec 2 et 66,7 % avec 1."],
        ["Le Farkle, c'est le même jeu que le 10 000 ?", "Oui, ce sont des noms de la même famille de jeux de dés, et le barème varie un peu d'une table à l'autre. GameLake utilise le barème moderne le plus courant : le premier à 10 000 gagne, après un dernier tour."],
        ["Hops joue-t-il bien ?", "En Facile, il joue au feeling et encaisse à des seuils approximatifs. En Moyen, il garde tous les dés qui marquent et encaisse quand les points moyens le conseillent. En Difficile, il joue pour gagner : il garde parfois moins de dés pour en relancer plus, et choisit quand encaisser selon les dés restants et les scores de chacun."],
        ["Peut-on jouer au Farkle en ligne avec des amis ?", "Oui. Choisissez En ligne, puis Jouer avec un ami, prenez de 2 à 4 joueurs et envoyez le lien. Vos amis le touchent et rejoignent la partie depuis n'importe quel téléphone ou ordinateur, sans appli ni compte. Partie rapide vous trouve un adversaire."],
        ["Le Farkle est-il gratuit ?", "Oui. Jouez gratuitement dans le navigateur de votre téléphone, tablette ou ordinateur, sans téléchargement ni compte. Votre partie est sauvegardée si vous partez en cours de route."],
      ],
    },
    shutthebox: {
      intro:
        "Jouez à Ferme la Boîte gratuitement en ligne : lancez deux dés et abaissez les tuiles qui font le total, jusqu'à ce que plus rien ne colle. Les tuiles restées ouvertes font votre score, donc moins c'est mieux, et tout fermer vous fait gagner d'un coup. Jouez une manche seul, contre Hops et ses amis, en passant le téléphone, en ligne ou avec les dés du jour.",
      howTo: [
        "Lancez les dés. Tant qu'une tuile de 7 ou plus est encore ouverte, vous lancez deux dés ; quand elles sont toutes fermées, vous pouvez choisir un dé ou deux.",
        "Touchez des tuiles ouvertes dont la somme fait exactement le total, avec autant de tuiles que vous voulez (un 9 peut être 9, 8+1, 5+4 ou 6+2+1).",
        "Relancez et continuez à fermer. Quand aucune combinaison de tuiles ouvertes ne fait votre total, votre manche est finie.",
        "Votre score est la somme des tuiles encore ouvertes. Chacun joue une manche et le plus petit score gagne.",
        "Fermez toutes les tuiles et vous fermez la boîte : 0 point et victoire immédiate. La grande boîte a des tuiles de 1 à 12 pour une partie plus difficile.",
      ],
      tips: [
        "Fermez d'abord les grandes tuiles. Un 9 ou un 8 ne se ferment qu'avec un gros total, alors que les petites se combinent de mille façons.",
        "Quand vous avez le choix, gardez des nombres variés ouverts, pour que plus de lancers suivants collent.",
        "Une fois le 7, le 8 et le 9 fermés, lancez un seul dé dès que vos tuiles ouvertes font toutes 6 ou moins : les petits totaux collent bien plus souvent.",
        "Comptez ce qui reste : une manche qui finit à 4 bat une manche qui finit à 12, alors chaque tuile compte, même sans fermer la boîte.",
        "Bloqué ? Touchez Apprends-moi : Hops montre les meilleures tuiles pour votre lancer et dit à quelle fréquence le suivant collera encore.",
      ],
      faq: [
        ["Comment jouer à Ferme la Boîte ?", "Lancez deux dés et fermez des tuiles ouvertes qui font le total, une seule ou plusieurs. Continuez jusqu'à ce que plus rien ne colle. Les tuiles ouvertes font votre score et le plus petit score gagne."],
        ["Quand peut-on lancer un seul dé ?", "Sur GameLake, vous pouvez lancer un dé une fois le 7, le 8 et le 9 fermés (et les tuiles au-dessus dans la grande boîte). Avant, on lance toujours deux dés."],
        ["Que veut dire fermer la boîte ?", "C'est fermer toutes les tuiles. Votre score est de 0 et vous gagnez la partie tout de suite, quel que soit le score des autres."],
        ["Quelle est la meilleure stratégie ?", "Fermez les tuiles les plus hautes possibles, gardez des nombres variés ouverts et passez à un dé quand il ne reste que des petites tuiles. Apprends-moi montre le meilleur coup pour chaque lancer."],
        ["Peut-on jouer entre amis ?", "Oui. Passez le téléphone de 2 à 4 joueurs sur le même écran, ou choisissez En ligne et envoyez un lien. Vous pouvez aussi affronter Hops et ses amis ou jouer une manche seul."],
      ],
    },
    morris: {
      intro:
        "Jouez gratuitement au jeu du moulin en ligne, l'un des plus vieux jeux de plateau du monde. Posez vos neuf pions, faites-les glisser le long des lignes et alignez-en trois pour former un moulin et prendre un pion adverse. Appuyez sur Jouer pour trouver un adversaire, jouez avec un ami sur le même appareil, ou envoyez votre code pour jouer en ligne.",
      howTo: [
        "Le plateau a 24 points sur trois carrés reliés par quatre lignes. Vous jouez les blancs et commencez ; chaque camp a 9 pions.",
        "D'abord, chacun pose à son tour un pion sur un point libre, jusqu'à ce que les 18 soient sur le plateau.",
        "Ensuite, chacun fait glisser à son tour un de ses pions le long d'une ligne jusqu'au point libre voisin.",
        "Trois de vos pions alignés sur une ligne forment un moulin : touchez un pion adverse pour le retirer. Un pion dans un moulin est protégé, sauf si tous le sont.",
        "Quand un camp n'a plus que trois pions, il peut voler vers n'importe quel point libre (désactivez Voler sur l'écran d'accueil). Vous gagnez quand l'autre camp n'a plus que deux pions ou ne peut plus bouger.",
      ],
      tips: [
        "Pendant la pose, prenez les points où les lignes se croisent (le milieu des côtés) : ils ont quatre voisins, les coins seulement deux.",
        "Ne vous précipitez pas pour faire un moulin pendant la pose. Un pion qui coupe un alignement de deux de Hops vaut souvent plus.",
        "Construisez un double moulin : un pion qui va et vient entre deux moulins prend un pion à chaque coup.",
        "Gardez vos pions mobiles. Un joueur sans coup possible perd, même avec beaucoup de pions.",
        "Bloqué ? Touchez Apprends-moi : Hops montre un bon coup et explique pourquoi, comme bloquer un moulin ou en préparer un.",
      ],
      faq: [
        ["Comment gagner au jeu du moulin ?", "Laissez l'autre camp avec seulement deux pions, ou sans coup possible. Chaque moulin fermé lui prend un pion."],
        ["Qu'est-ce qu'un moulin ?", "Trois pions de la même couleur alignés sur une ligne. En le fermant, vous prenez un pion adverse, mais pas un pion qui est dans un moulin, sauf si tous le sont."],
        ["Que veut dire voler ?", "Quand un camp n'a plus que trois pions, il peut déplacer un pion vers n'importe quel point libre au lieu de suivre les lignes. Désactivez Voler sur l'écran d'accueil pour jouer sans cette règle."],
        ["Une partie peut-elle être nulle ?", "Oui. Une position répétée trois fois, ou 50 coups d'affilée sans moulin, donne une partie nulle."],
        ["Peut-on jouer avec un ami ?", "Oui. Choisissez Même appareil pour jouer sur un seul téléphone ou ordinateur, ou envoyez votre code depuis l'écran d'accueil pour jouer en ligne."],
      ],
    },    truco: {
      intro:
        "Jouez au truco gratuitement en ligne, le jeu de cartes et de bluff d'Argentine et d'Uruguay. À chaque main, vous recevez trois cartes du jeu espagnol : gagnez deux plis sur trois, annoncez l'envido pour votre meilleure paire d'une couleur et annoncez le truco pour faire monter la valeur de la main. Jouez contre Hops en Facile, Moyen ou Difficile, ou contre un ami en ligne.",
      howTo: [
        "Le truco se joue avec le jeu espagnol de 40 cartes : épées, bâtons, deniers et coupes, numérotées de 1 à 7 et de 10 à 12. Chacun reçoit trois cartes.",
        "Les cartes suivent un ordre spécial. De la plus forte à la plus faible : l'as d'épées, l'as de bâtons, le 7 d'épées, le 7 de deniers, les 3, les 2, les as de deniers et de coupes, les 12, les 11, les 10, les autres 7, les 6, les 5 et les 4.",
        "Chacun joue une carte par pli, la plus forte l'emporte. Gagnez deux plis sur trois pour remporter la main. Deux cartes de même force font égalité (parda) : le pli suivant décide.",
        "Au premier pli, avant de jouer votre carte, vous pouvez annoncer l'envido : le plus haut envido marque. Votre envido vaut 20 plus vos deux meilleures cartes d'une couleur (10, 11 et 12 valent 0), ou votre carte la plus haute si vous n'avez pas deux cartes de la même couleur.",
        "À votre tour, vous pouvez annoncer le truco : la main vaut alors 2. L'autre répond quiero (accepte), no quiero (vous marquez 1 et la main s'arrête) ou relance au retruco (3) ; vous pouvez relancer au vale cuatro (4). Le premier à 15 ou 30 gagne.",
      ],
      tips: [
        "Comptez votre envido dès que les cartes arrivent : à 27 ou plus, il vaut la peine d'annoncer ; à 30 ou plus, il est fort.",
        "L'envido passe en premier : si on annonce le truco au premier pli, vous pouvez répondre par l'envido et le truco attend.",
        "Ouvrez le premier pli avec une carte moyenne. Garder votre meilleure pour le deuxième pli gagne souvent la main.",
        "Un no quiero ne coûte que ce que valait la main avant l'annonce : refusez une grosse relance si vos cartes sont faibles.",
        "Bloqué ? Touchez Apprends-moi : Hops choisit une carte ou une annonce pour vous et vous explique pourquoi.",
      ],
      faq: [
        ["Quelle est la plus forte carte au truco ?", "L'as d'épées, puis l'as de bâtons, le 7 d'épées et le 7 de deniers. Viennent ensuite tous les 3 et tous les 2."],
        ["Comment compte-t-on l'envido ?", "Deux cartes de même couleur valent 20 plus leurs numéros, les 10, 11 et 12 comptant zéro : le maximum est donc 33 (le 7 et le 6 d'une couleur). Sans deux cartes de même couleur, votre envido est votre carte la plus haute."],
        ["Que se passe-t-il en cas d'égalité sur un pli ?", "Si le premier pli est nul, le deuxième décide de la main. Si vous gagnez le premier et que le deuxième est nul, la main est à vous. Si tous les plis sont nuls, celui qui a commencé la main gagne."],
        ["Que veulent dire quiero et no quiero ?", "Quiero accepte l'annonce, qui se joue. No quiero la refuse : celui qui a annoncé marque ce que valait la main ou l'envido avant l'annonce, et un truco refusé termine la main."],
        ["Puis-je jouer au truco avec un ami ?", "Oui. Choisissez En ligne et envoyez le lien à un ami ; l'hôte choisit une partie en 15 ou en 30 points."],
      ],
    },

    yatzy: {
      intro:
        "Jouez au Yams en ligne gratuitement, le grand classique des jeux de dés à cinq dés : lancez jusqu'à trois fois par tour, gardez les dés que vous voulez et remplissez les 13 cases de votre feuille, des As jusqu'au Yams, cinq dés pareils qui valent 50 points. Battez Hops la tortue en Facile, Moyen ou Difficile, passez-vous le téléphone de 2 à 4 joueurs, jouez en ligne entre amis ou tentez le défi Du jour, avec les mêmes dés pour tout le monde.",
      howTo: [
        "Choisissez Facile, Moyen ou Difficile pour jouer contre 1 à 3 bots, ou Entre amis pour vous passer un même appareil de 2 à 4 joueurs. Choisissez le nombre de joueurs, la feuille (Classique ou Scandinave) et appuyez sur Commencer.",
        "Appuyez sur Lancer pour jeter cinq dés. Touchez les dés à garder (ils se soulèvent et affichent Gardé), puis relancez les autres. Vous avez jusqu'à trois lancers par tour ; les points du bouton Lancer indiquent combien il en reste.",
        "Après chaque lancer, les cases libres de votre feuille montrent ce que les dés y rapporteraient. Touchez une case pour marquer. Chaque case ne sert qu'une fois, alors il faut parfois y mettre 0 : touchez-la deux fois pour la barrer.",
        "En haut : des As aux Six, on additionne les dés de ce chiffre. Avec 63 ou plus (trois de chaque), vous gagnez une prime de 35. En bas : Brelan et Carré (total des cinq dés), Full 25, Petite suite (quatre qui se suivent) 30, Grande suite (cinq qui se suivent) 40, Yams 50 et Chance (n'importe quel lancer, total des dés).",
        "Chaque Yams de plus après un 50 vaut +100 et sert de joker. Quand les 13 cases sont remplies, le meilleur total gagne. Les onglets en haut montrent le total de chacun ; touchez-en un pour voir la feuille de ce joueur.",
      ],
      tips: [
        "Visez trois dés de chaque chiffre en haut : ça fait juste 63 et la prime. Un carré de 5 ou de 6 en haut rattrape une case faible.",
        "Ne courez pas après une suite à partir d'une paire : gardez 3-4-5 ou 2-3-4-5, mais avec une paire et trois dés isolés, la paire vaut généralement mieux.",
        "Gardez la Chance comme filet de sécurité pour un gros lancer qui ne rentre nulle part, pas en début de partie pour un petit total.",
        "Quand un tour tourne mal, barrez une case qui vous rapporte peu, comme les As ou, en fin de partie, le Yams, plutôt qu'une case qui rapporte bien en moyenne.",
        "La Grande suite vaut 40 et le Full 25 quels que soient les chiffres : marquez-les dès que vous les sortez.",
        "Activez Apprends-moi et Hops vous dit quels dés garder ou quelle case marquer, avec la raison en une ligne. En Difficile, Hops joue selon l'espérance de points et c'est un adversaire coriace.",
        "Vous préférez les règles scandinaves ? Choisissez cette feuille avant de commencer : elle ajoute Paire et Double paire, seuls les dés pareils comptent, les suites sont 1-2-3-4-5 (15) et 2-3-4-5-6 (20) et la prime vaut 50.",
      ],
      faq: [
        ["Comment jouer au Yams ?", "À votre tour, lancez cinq dés jusqu'à trois fois en gardant ceux que vous voulez entre les lancers, puis inscrivez le résultat dans une des 13 cases de votre feuille. Chaque case sert une fois ; après 13 tours la feuille est pleine et le meilleur total gagne."],
        ["Comment compter les points au Yams ?", "Des As aux Six, on additionne les dés de ce chiffre, avec une prime de 35 à partir de 63. Brelan et Carré comptent les cinq dés, Full 25, Petite suite 30, Grande suite 40, Yams (cinq dés pareils) 50 et Chance le total des cinq dés."],
        ["Comment avoir la prime au Yams ?", "Si vos cases des As aux Six font 63 ou plus, vous gagnez 35 points de plus (50 au Yams scandinave). 63, c'est trois dés de chaque chiffre."],
        ["Que se passe-t-il si on fait un deuxième Yams ?", "Si votre case Yams contient déjà 50, chaque Yams de plus vaut +100. C'est aussi un joker : il va dans sa case du haut si elle est libre, sinon dans n'importe quelle case du bas, où le Full et les suites comptent pleine valeur."],
        ["Le Yams, c'est la même chose que le Yahtzee ?", "Oui, c'est le même jeu de cinq dés sous un autre nom. Ici, la feuille classique reprend les 13 cases habituelles et la feuille scandinave joue les règles nordiques avec paires et suites fixes."],
        ["Quelle est la probabilité de faire un Yams ?", "Avec trois lancers en gardant le chiffre le plus fréquent, environ 4,6 % des tours finissent avec cinq dés pareils. En un seul lancer, c'est seulement 6 sur 7 776, environ 0,08 %."],
        ["Quel est le score maximum au Yams ?", "Sans Yams supplémentaire, 375 avec la feuille classique et 374 avec la scandinave. Avec les +100 de chaque Yams en plus, la feuille classique peut monter bien plus haut."],
        ["Peut-on jouer au Yams en ligne entre amis ?", "Oui. Choisissez En ligne, puis Jouer avec un ami, de 2 à 4 joueurs, et envoyez le lien. La table lance les dés pour tout le monde, donc personne ne peut tricher, et Hops occupe les places libres."],
      ],
    },
    okey: {
      intro:
        "Jouez à l'Okey gratuitement en ligne, le jeu de tuiles turc qu'on joue dans tous les cafés : 106 tuiles et quatre joueurs. Vous jouez avec Hops la tortue et ses amis de la mare, Pip et Shelly. Piochez une tuile, jetez-en une, et soyez le premier à poser vos 14 tuiles en suites et en séries, ou en sept paires. L'okey est un joker, et l'indicateur vous dit quelle tuile c'est. Choisissez Facile, Moyen ou Difficile, ou jouez à l'Okey en ligne entre amis, jusqu'à quatre personnes par table.",
      howTo: [
        "Il y a 106 tuiles : les nombres de 1 à 13 en rouge, jaune, bleu et noir, deux de chaque, plus deux faux jokers. Après la donne, une tuile est retournée face visible : c'est l'indicateur.",
        "L'okey est la tuile qui suit l'indicateur dans la même couleur (après 13 vient 1). Les deux okeys sont des jokers et remplacent n'importe quelle tuile ; les faux jokers valent le nombre et la couleur de l'okey lui-même. Le centre de la table montre l'okey avec un liseré doré.",
        "Le premier joueur reçoit 15 tuiles et en jette une ; les autres en ont 14. On joue vers la droite. À votre tour, prenez la tuile du dessus de la pioche du centre ou celle que le joueur à votre gauche vient de jeter, puis jetez une tuile dans votre coin.",
        "Rangez votre chevalet. Une suite, c'est 3 tuiles ou plus de la même couleur qui se suivent (le 1 peut suivre le 13, comme dans 12-13-1) ; une série, c'est 3 ou 4 tuiles du même nombre de couleurs différentes. Faites glisser les tuiles pour les déplacer, ou touchez Suites, Séries ou Paires pour trier.",
        "Quand 14 tuiles forment des combinaisons, ou sept paires, touchez Terminer : votre 15e tuile va au centre et la manche est à vous. Tous les autres perdent 2 points ; 4 si vous terminez en jetant l'okey ou avec sept paires, et 8 pour les deux.",
        "À votre premier tour, si vous avez le jumeau de l'indicateur, touchez Montrer : tous les autres perdent 1 point. Tout le monde commence avec 20 points (10 en partie courte) ; quand quelqu'un tombe à 0, le meilleur score gagne.",
      ],
      tips: [
        "Trouvez d'abord l'okey : regardez l'indicateur, comptez un de plus dans sa couleur et gardez les deux okeys. En jeter un, c'est offrir un joker au joueur à votre droite.",
        "Gardez les paires qui s'allongent des deux côtés (un 5-6 rouge attend un 4 ou un 7) plutôt que les trous (un 5-7 rouge n'attend que le 6).",
        "Surveillez la tuile à votre gauche : la prendre montre à tous ce que vous collectionnez. Prenez-la quand elle complète une combinaison ou s'ajoute à une bonne paire.",
        "Ne nourrissez pas le joueur à votre droite. S'il a pris un 8 bleu, réfléchissez avant de jeter un 7 ou un 9 bleu, ou un autre 8.",
        "Comptez ce qui est sorti. Si les deux exemplaires d'une tuile sont dans les coins, la combinaison qui l'attend est morte : défaites-la d'abord.",
        "Avec cinq paires ou plus dès le début, viser les sept paires va souvent plus vite, et ça coûte 4 points à tous.",
        "Gardez l'okey pour la fin : terminer en jetant l'okey double votre gain.",
        "Vous apprenez ? Appuyez sur Apprends-moi : Hops montre la tuile à prendre ou à jeter, ou vous dit que vous pouvez terminer, et explique pourquoi en une phrase.",
      ],
      faq: [
        ["Comment jouer à l'Okey ?", "Quatre joueurs reçoivent 14 tuiles chacun, et le premier joueur 15. À tour de rôle, vous prenez une tuile au centre ou celle que votre voisin de gauche vient de jeter, puis vous en jetez une. Le premier qui range 14 tuiles en suites et séries, ou en sept paires, pose la 15e tuile au centre et gagne la manche."],
        ["Quelle est la tuile okey ?", "L'okey est la tuile qui suit l'indicateur retourné, dans la même couleur ; après 13 vient 1. Les deux exemplaires sont des jokers. Les deux faux jokers (sahte okey) prennent le nombre et la couleur de l'okey lui-même."],
        ["Le 13 et le 1 peuvent-ils se suivre dans une suite ?", "Oui. Le 1 peut suivre le 13 : 11-12-13-1 est une suite. Mais on ne fait pas le tour : 13-1-2 n'est pas une suite."],
        ["Comment compte-t-on les points à l'Okey ?", "Dans la partie classique aux points, chacun commence avec 20. Quand quelqu'un termine, chacun des autres perd 2. Terminer en jetant l'okey, ou avec sept paires, coûte 4 à tous, et les deux à la fois 8. Montrer le jumeau de l'indicateur à son premier tour coûte 1 aux autres. Quand un joueur tombe à 0, le meilleur score gagne."],
        ["Que veut dire montrer l'indicateur ?", "Si vous avez l'autre exemplaire de la tuile indicatrice, vous pouvez la montrer à votre premier tour : tous les autres perdent 1 point. Après votre premier tour, c'est trop tard."],
        ["Que se passe-t-il quand la pioche du centre est vide ?", "Si personne ne termine avant que la dernière tuile soit piochée puis jetée, la manche se termine sans gagnant et personne ne perd de points."],
        ["Peut-on jouer à l'Okey en ligne entre amis ?", "Oui. Choisissez En ligne, puis Jouer avec un ami, choisissez 2, 3 ou 4 joueurs et envoyez le lien. Les amis de la mare de Hops prennent les places libres : il y a toujours quatre chevalets. Partie rapide vous trouve un autre joueur."],
        ["Est-ce l'Okey 101 ?", "Non. C'est l'Okey standard, où l'on termine avec une main complète. L'Okey 101, où l'on ouvre avec des combinaisons valant 101 points, est un autre jeu."],
      ],
    },
    okey101: {
      intro:
        "Jouez gratuitement au 101 Okey en ligne, le jeu de tuiles turc où l'on ouvre sa main sur la table : 106 tuiles, quatre joueurs et une course pour tout poser. Vous jouez avec Hops la tortue et ses amis Pip et Shelly, en solo ou en équipe (eşli), et le total le plus bas après la dernière manche gagne. Ouvrez avec des suites et des séries de 101 points, ou cinq paires, puis complétez la table jusqu'à vider votre chevalet. Choisissez Facile, Moyen ou Difficile, ou jouez en ligne entre amis, jusqu'à quatre par table.",
      howTo: [
        "Il y a 106 tuiles : de 1 à 13 en rouge, jaune, bleu et noir, deux de chaque, plus deux faux jokers. Une tuile est retournée comme indicateur ; la suivante de sa couleur est l'okey, et les deux okeys sont des jokers. Les faux jokers valent la tuile de l'okey.",
        "Celui qui commence reçoit 22 tuiles et joue sans piocher ; les autres en ont 21. À votre tour, piochez au centre, ou prenez la tuile que le joueur à votre gauche vient de jeter, mais seulement si vous la posez sur la table ce tour-ci.",
        "Les combinaisons sont les suites (au moins trois tuiles qui se suivent dans une couleur ; le 1 est seulement en bas, donc 12-13-1 ne compte pas), les séries (trois ou quatre d'un même nombre en couleurs différentes) et les paires (deux tuiles identiques).",
        "Pour ouvrir, posez en un tour des suites et des séries d'au moins 101 points (additionnez les nombres ; un joker vaut la tuile qu'il remplace), ou cinq paires. Touchez les tuiles, Poser pour mettre chaque combinaison dans votre plateau, puis Ouvrir quand il affiche 101.",
        "Une fois ouvert, vous pouvez poser d'autres combinaisons de votre type et ajouter des tuiles à toute suite ou série de la table : touchez une tuile, puis la combinaison qui brille. Personne n'ajoute aux paires, et un joker posé reste à sa place.",
        "Finissez chaque tour en défaussant une tuile. Défausser un joker, ou une tuile qui va sur la table, coûte 101 points. Posez toutes vos tuiles sauf une et jetez la dernière pour gagner la manche : −101 pour vous, les autres comptent ce qui leur reste (202 s'ils n'ont pas ouvert). Finir avec l'okey ou après une ouverture par paires double tout ; tout poser en un tour (elden) vaut −202.",
      ],
      tips: [
        "Comptez avant d'ouvrir : le bouton Combis range vos meilleures suites et séries pour voir combien il manque jusqu'à 101.",
        "Les tuiles hautes ouvrent plus vite : une série de 13 vaut 39 à elle seule. Mais ce sont aussi celles qui coûtent le plus si quelqu'un finit.",
        "Gardez l'okey pour l'ouverture : il relie deux morceaux de suite, et un joker resté en main coûte 101.",
        "Avant de défausser, regardez la table : une tuile qui complète une suite ou une série est une erreur à 101 points. Le jeu vous prévient et redemande.",
        "Surveillez la tuile à votre gauche. On ne peut la prendre que pour la poser tout de suite : idéal quand elle complète votre ouverture.",
        "Ouvrir par paires est un pari : si vous finissez, tout le monde paie double, mais ce qui reste dans votre main compte double aussi.",
        "En équipe, aidez votre camp : ne jetez pas à l'adversaire de droite ce dont ses combinaisons ont besoin.",
        "Vous apprenez ? Touchez Apprends-moi : Hops montre la tuile à prendre, la combinaison à poser ou la tuile à jeter, et remplit votre plateau quand vous pouvez ouvrir.",
      ],
      faq: [
        ["Comment jouer au 101 Okey ?", "Chaque joueur a 21 tuiles (22 pour celui qui commence). À votre tour, vous piochez, posez des combinaisons si vous pouvez et défaussez une tuile. Vous ouvrez en posant en un tour des suites et séries d'au moins 101 points, ou cinq paires ; ensuite vous complétez la table. Celui qui pose tout sauf la tuile qu'il jette gagne la manche, et le total le plus bas gagne la partie."],
        ["Combien de points faut-il pour ouvrir au 101 ?", "101 points de suites et séries posées dans le même tour, en comptant le nombre de chaque tuile ; un joker vaut la tuile qu'il remplace. On peut aussi ouvrir avec cinq paires."],
        ["Comment compter les points au 101 Okey ?", "Le gagnant de la manche marque −101. Les autres comptent les nombres qu'il leur reste, ou 202 s'ils n'ont pas ouvert. Finir en jetant l'okey, ou après une ouverture par paires, double les points ; les deux à la fois les multiplient par quatre. Jeter un joker ou une tuile qui va sur la table ajoute 101 de pénalité."],
        ["Que se passe-t-il quand le centre est vide ?", "La manche s'arrête sans gagnant : chacun compte ses tuiles restantes (le double après une ouverture par paires), et 202 s'il n'a pas ouvert."],
        ["Le 13 et le 1 peuvent-ils se suivre ?", "Non. Au 101 Okey, le 1 est seulement en bas : 1-2-3 est une suite, 12-13-1 non."],
        ["Qu'est-ce que le 101 en équipe (eşli) ?", "Pip et vous jouez contre Hops et Shelly, assis face à face. Chacun marque comme d'habitude, le partenaire du gagnant marque 0 pour la manche, et l'équipe au total le plus bas gagne."],
        ["Peut-on jouer au 101 Okey en ligne entre amis ?", "Oui. Choisissez En ligne puis Jouer avec un ami, de 2 à 4 joueurs, en solo ou en équipe, en 3, 5 ou 11 manches, et envoyez le lien. Les amis de Hops prennent les places libres : il y a toujours quatre chevalets."],
        ["Est-ce la même chose que l'Okey ?", "Non. À l'Okey classique, on finit en rangeant 14 tuiles sur son chevalet. Au 101, on pose ses combinaisons sur la table, il faut 101 points pour ouvrir et on compte ce qui reste : le total le plus bas gagne."],
      ],
    },
    golf: {
      intro:
        "Jouez au Solitaire Golf gratuitement en ligne : 35 cartes visibles forment sept colonnes, et vous les videz en posant sur la défausse des cartes d'un rang au-dessus ou en dessous, quelle que soit la couleur. On joue sur neuf trous comme au vrai golf : chaque trou compte les cartes que vous laissez, donc moins, c'est mieux. Chaque donne ici a été vérifiée par un solveur et peut être vidée. Choisissez Facile, Moyen ou Difficile ou jouez le trou du jour.",
      howTo: [
        "La carte du bas de chaque colonne est libre. Posez-la sur la défausse si elle est d'un rang au-dessus ou en dessous de la carte du dessus : un 7 va sur un 6 ou un 8. La couleur ne compte pas.",
        "Touchez une carte libre pour la jouer, ou faites-la glisser sur la défausse. En Facile, les cartes qui conviennent s'allument.",
        "Si rien ne va, touchez la pioche pour retourner une nouvelle carte sur la défausse. Le badge de la pioche indique combien de cartes il lui reste.",
        "Les rois dépendent du niveau : en Facile, le roi et l'as se suivent (Q–K–A–2) ; en Moyen, une dame peut aller sur un roi mais rien ne boucle ; en Difficile, rien ne va sur un roi.",
        "Le trou se termine quand les colonnes sont vides, ou quand la pioche est épuisée et que rien ne va. Il compte les cartes restées dans les colonnes ; si vous les videz toutes, chaque carte de pioche inutilisée compte moins un.",
        "Un parcours fait neuf trous, chacun avec un par de 3, 4 ou 5. Votre carte de score entoure les birdies et encadre les bogeys. Finissez dans le par ou en dessous pour gagner le parcours.",
      ],
      tips: [
        "Quand deux cartes conviennent, prenez celle qui lance la plus longue série. Un 6 qui vous permet de jouer 5, 4 et 3 vaut mieux qu'un 6 qui ne mène nulle part.",
        "Attaquez d'abord les hautes colonnes. Une colonne de cinq cache quatre cartes encore hors d'atteinte ; les courtes se finissent vite ensuite.",
        "Comptez ce qui est parti : il y a quatre cartes de chaque rang. Si trois 8 sont déjà sur la défausse, un 7 ou un 9 qui attend un 8 aura peut-être besoin d'une autre sortie.",
        "Ménagez la pioche : une fois les colonnes vidées, chaque carte de pioche dont vous n'avez pas eu besoin retire un coup de plus à votre score.",
        "En Difficile, un roi sur la défausse arrête votre série : jouez les rois quand plus rien d'autre ne va.",
        "Bloqué ? Appuyez sur Apprends-moi : Hops demande au solveur le coup qui garde la table gagnable, le met en évidence et explique pourquoi en une phrase.",
      ],
      faq: [
        ["Comment jouer au Solitaire Golf ?", "Posez la carte du bas de l'une des sept colonnes sur la défausse quand elle est d'un rang au-dessus ou en dessous de la carte du dessus, quelle que soit la couleur. Si rien ne va, retournez une nouvelle carte de la pioche. Videz les 35 cartes pour le meilleur score du trou."],
        ["Comment se calcule le score au Solitaire Golf ?", "Comme au golf, moins c'est mieux. Un trou compte les cartes restées dans les colonnes ; si vous les videz toutes, chaque carte de pioche inutilisée compte moins un. Un parcours fait neuf trous, chacun avec un par de 3, 4 ou 5."],
        ["Peut-on jouer un roi sur un as au Solitaire Golf ?", "En Facile, oui : le roi et l'as se suivent, donc K sur A et A sur K conviennent. En Moyen, non, mais une dame peut aller sur un roi. En Difficile, rien ne va sur un roi : c'est la règle traditionnelle la plus stricte."],
        ["Toutes les parties de Solitaire Golf sont-elles gagnables ?", "Non. Avec les règles strictes, moins de la moitié des donnes au hasard peuvent être vidées. Chaque donne de GameLake a été vérifiée par un solveur selon les règles de son niveau, donc toutes sont gagnables."],
        ["Qu'est-ce que le trou du jour ?", "Tout le monde reçoit la même donne chaque jour, avec les règles du niveau Moyen et son propre par. Videz-la pour garder votre série quotidienne et comparer votre score avec vos amis."],
        ["Le Solitaire Golf est-il gratuit ?", "Oui. Jouez gratuitement dans votre navigateur sur téléphone, tablette ou ordinateur, sans téléchargement ni inscription."],
      ],
    },
    tripeaks: {
      intro:
        "Jouez au Solitaire TriPeaks gratuitement en ligne : 28 cartes forment trois pics qui se chevauchent, et vous les videz en jouant des cartes d'un rang au-dessus ou en dessous de la défausse, quelle que soit la couleur. Les longues séries rapportent de plus en plus et chaque sommet donne un bonus. Chaque donne ici a été vérifiée par un solveur et peut être gagnée. Choisissez Facile, Moyen ou Difficile ou jouez la donne du jour.",
      howTo: [
        "La rangée du bas, de dix cartes, commence face visible. Une carte se joue quand rien ne la recouvre : touchez-la ou faites-la glisser sur la défausse.",
        "Elle doit être d'un rang au-dessus ou en dessous de la carte du dessus : un 9 va sur un 8 ou un 10. La couleur ne compte pas. En Facile et Moyen, le roi et l'as se suivent (Q–K–A–2) ; en Difficile, non.",
        "Une carte cachée se retourne dès que les deux cartes qui la recouvrent sont parties.",
        "Si rien ne va, touchez la pioche pour retourner une nouvelle carte sur la défausse. Le badge de la pioche indique combien de cartes il lui reste.",
        "Chaque carte d'une série vaut 10 points de plus que la précédente, donc les longues séries rapportent gros ; tirer une carte lance une nouvelle série. Chaque sommet ajoute un bonus, et les cartes de pioche inutilisées comptent quand vous gagnez.",
        "Videz les trois pics pour gagner. Si la pioche est vide et que rien ne va, annulez quelques coups ou rejouez la donne.",
      ],
      tips: [
        "Jouez d'abord les cartes qui retournent des cartes cachées : chaque nouvelle carte est une chance de plus de prolonger la série.",
        "Avant de lancer une série, cherchez le chemin le plus long : 7, 8, 9, 10 rapporte bien plus que s'arrêter au 8.",
        "Quand deux cartes conviennent, gardez celle qui fera le meilleur pont plus tard, surtout si c'est la dernière de son rang sur la table.",
        "Travaillez les trois pics. Un pic négligé garde ses cartes cachées bloquées jusqu'à la fin.",
        "Ne tirez que si rien d'utile ne va : chaque carte de pioche dont vous n'avez pas besoin rapporte des points quand vous gagnez.",
        "Bloqué ? Appuyez sur Apprends-moi : Hops demande au solveur un coup qui garde la donne gagnable, le met en évidence et explique pourquoi en une phrase, sans dévoiler de carte cachée.",
      ],
      faq: [
        ["Comment jouer au Solitaire TriPeaks ?", "Jouez sur la défausse toute carte visible et non recouverte qui est d'un rang au-dessus ou en dessous de la carte du dessus, quelle que soit la couleur. Les cartes se retournent quand elles sont dégagées. Si rien ne va, retournez une carte de la pioche. Videz les trois pics pour gagner."],
        ["Un roi peut-il aller sur un as au TriPeaks ?", "En Facile et Moyen, oui : les rangs bouclent, donc un roi va sur un as ou une dame, et un as sur un roi ou un 2. En Difficile, ils ne bouclent pas."],
        ["Comment se calcule le score au TriPeaks ?", "Chaque carte d'une série rapporte 10 de plus que la précédente (10, 20, 30…), donc les longues séries paient ; tirer dans la pioche lance une nouvelle série. Chaque sommet donne 150 de bonus, le dernier 500, et chaque carte de pioche restante à la victoire ajoute 25. Finir vite donne un bonus, et le niveau Moyen et la donne du jour doublent le total ; Difficile le triple."],
        ["Toutes les parties de TriPeaks sont-elles gagnables ?", "Pas toutes les donnes au hasard, mais la plupart si l'on sait où est chaque carte. Chaque donne de GameLake a été vérifiée par un solveur selon les règles de son niveau, donc toutes sont gagnables."],
        ["Qu'est-ce que le TriPeaks du jour ?", "Tout le monde reçoit la même donne chaque jour, avec les règles du niveau Moyen. Videz-la pour garder votre série quotidienne et comparer votre score avec vos amis."],
        ["Le Solitaire TriPeaks est-il gratuit ?", "Oui. Jouez gratuitement dans votre navigateur sur téléphone, tablette ou ordinateur, sans téléchargement ni inscription."],
      ],
    },
    backgammon: {
      intro:
        "Jouez au backgammon gratuit en ligne sur un plateau de bois. Lancez les dés, faites courir vos 15 pions autour du plateau, frappez les pions seuls de l'adversaire et sortez les vôtres le premier. Jouez un match en 1, 3 ou 5 points contre Hops la tortue en facile, moyen ou difficile, avec ou sans videau, ou contre un ami sur le même écran ou en ligne.",
      howTo: [
        "Vous jouez les pions verts et les menez vers votre jan intérieur, en bas à droite, de la flèche 24 à la flèche 1. Hops joue les pions en bois dans l'autre sens.",
        "Pour commencer, chacun lance un dé. Le plus haut commence et joue les deux nombres. Ensuite, vos dés sont lancés pour vous au début de chaque tour.",
        "Touchez un pion puis une flèche qui brille, ou faites-le glisser. Chaque dé avance un pion d'autant de flèches, et les deux dés peuvent servir au même pion. Un double se joue quatre fois. Vous devez jouer les deux dés si possible, ou le plus fort si un seul peut être joué.",
        "Vous pouvez vous poser sur une flèche vide, sur vos propres pions ou sur un pion adverse seul (une dame découverte). S'y poser le frappe : il part sur la barre et doit rentrer par le jan intérieur adverse avant que tout autre pion bouge. Deux pions ou plus sur une flèche la bloquent.",
        "Annuler reprend un déplacement ; touchez Terminé à la fin de votre tour. Quand tous vos pions sont rentrés, sortez-les dans le plateau à droite. Le premier qui sort ses 15 pions gagne la partie.",
        "Une victoire vaut 1 point, un gammon (le perdant n'a sorti aucun pion) 2, et un backgammon (il a encore un pion sur la barre ou dans votre jan intérieur) 3. Avec le videau, vous pouvez doubler avant de lancer : l'adversaire accepte et joue pour le double, ou abandonne et perd la partie à la valeur actuelle.",
      ],
      tips: [
        "Faites des cases, surtout votre case 5, votre case 4 et la case 7 près de la barre. Deux pions ensemble ne peuvent pas être frappés et bloquent la route de Hops.",
        "Évitez de laisser un pion seul à six flèches ou moins des pions de Hops : environ un lancer sur trois le frappe. Plus loin, le risque baisse beaucoup.",
        "Construisez un barrage. Six cases d'affilée enferment complètement un pion, et quatre ou cinq rendent déjà la sortie difficile.",
        "Faites avancer tôt vos pions arrière, ou faites une ancre sur la case 5 ou 4 de Hops pour qu'ils aient toujours un refuge.",
        "Regardez le compte de points dans le plateau. Bien en avance dans la course ? Arrêtez de vous battre et rentrez. En retard ? Gardez votre ancre et attendez un tir.",
        "En retard avec un gammon qui menace ? Sortez vite au moins un pion : un seul pion sorti vous évite de perdre double.",
        "Doublez quand vous êtes nettement devant sans que la partie soit gagnée. Acceptez un double si vous gagnez encore environ une partie sur quatre.",
        "Bloqué ? Touchez Apprends-moi : Hops éclaire le meilleur coup pour votre lancer et l'explique en une ligne, et il vous dit aussi quand doubler, accepter ou abandonner. Les matchs guidés comptent comme entraînement.",
      ],
      faq: [
        ["Comment jouer au backgammon ?", "Chaque joueur a 15 pions qu'il fait avancer autour du plateau selon deux dés, vers son jan intérieur. On ne peut pas se poser sur une flèche tenue par deux pions adverses ou plus, et se poser sur un pion seul l'envoie sur la barre. Quand tous vos pions sont rentrés, vous les sortez. Le premier qui sort ses 15 pions gagne."],
        ["Comment gagner au backgammon ?", "Faites des cases pour bloquer l'adversaire, frappez ses pions seuls quand c'est sans danger, ne laissez pas les vôtres à portée et rentrez quand vous menez la course. Un barrage de plusieurs cases d'affilée peut enfermer les pions adverses jusqu'à la fin."],
        ["Qu'est-ce qu'un gammon et un backgammon ?", "Si vous sortez tous vos pions avant que l'adversaire en ait sorti un seul, vous gagnez un gammon, qui vaut 2 points. S'il a aussi encore un pion sur la barre ou dans votre jan intérieur, c'est un backgammon, qui vaut 3 points. Le videau multiplie ces valeurs."],
        ["Comment fonctionne le videau ?", "Avant de lancer, le joueur qui a le droit de doubler peut doubler l'enjeu. L'adversaire accepte, joue pour le double et récupère le videau (lui seul pourra doubler ensuite), ou abandonne et perd la partie à la valeur actuelle. En match, la partie qui suit le moment où quelqu'un arrive à un point de la victoire est la partie Crawford, jouée sans double."],
        ["Le backgammon, c'est le jacquet ?", "Ce sont deux jeux de la même famille, avec 15 pions et deux dés, mais ce jeu français a d'autres règles : les pions partent tous du même coin et on ne frappe pas. Ici, on joue le backgammon international."],
        ["Que se passe-t-il si je ne peux pas jouer ?", "Si aucun pion ne peut bouger avec votre lancer, votre tour passe. Si un seul des deux nombres peut être joué, vous jouez celui-là, et si l'un ou l'autre pouvait être joué mais pas les deux, vous devez jouer le plus fort."],
        ["Peut-on jouer au backgammon en ligne avec un ami ?", "Oui. Choisissez En ligne, puis Jouer avec un ami, et envoyez le lien. En ligne, on joue un match en 3 points avec le videau ; la table lance les dés et vérifie chaque coup. Vous avez 60 secondes par tour. La partie rapide vous trouve un adversaire, et si personne n'arrive en 20 secondes, Hops prend la place."],
        ["Hops est-il fort ?", "En facile, Hops joue large et fait des erreurs, idéal pour débuter. En moyen, il pèse tous les coups possibles de son lancer, et en difficile il regarde aussi comment vous pourriez répondre à chacun."],
        ["Le backgammon est-il gratuit ?", "Oui. Jouez gratuitement dans le navigateur sur téléphone, tablette ou ordinateur, sans téléchargement ni compte."],
      ],
    },
    dotsandboxes: {
      intro:
        "Jouez à la pipopipette gratuitement en ligne contre Hops la tortue, ou passez-vous le téléphone de 2 à 4 joueurs. Chacun son tour, tracez un trait entre deux points ; celui qui ferme le quatrième côté d'une case la gagne et rejoue. Choisissez une petite, moyenne ou grande grille, ou jouez à la pipopipette en ligne entre amis : envoyez un lien, ils rejoignent depuis n'importe quel téléphone ou ordinateur.",
      howTo: [
        "Choisissez Facile, Moyen ou Difficile pour jouer contre Hops (ses amis se joignent à 3 ou 4 joueurs), ou Entre amis pour jouer sur un seul appareil. Choisissez une grille de 3×3, 5×5 ou 7×7 cases et touchez Jouer.",
        "À votre tour, tracez un trait entre deux points voisins : touchez l'espace entre eux, ou glissez d'un point au suivant.",
        "Fermez le quatrième côté d'une case et elle est à vous : elle prend votre couleur et vous rejouez.",
        "Votre tour se termine par un trait qui ne ferme aucune case. Un trait qui donne un troisième côté à une case l'offre au joueur suivant.",
        "Quand toutes les cases sont prises, le joueur qui en a le plus gagne.",
      ],
      tips: [
        "En début de partie, ne tracez jamais le troisième côté d'une case : le joueur suivant la prend tout simplement.",
        "Tôt ou tard, chaque trait donne des cases. Donnez alors d'abord la chaîne la plus courte.",
        "Donnez une chaîne de deux cases par son trait du milieu : on ne pourra pas vous la rendre.",
        "Le coup double : quand votre adversaire ouvre une longue chaîne, prenez toutes les cases sauf les deux dernières et laissez-les avec un seul trait entre elles. Il les prend, mais doit ensuite vous ouvrir la chaîne suivante.",
        "Règle des longues chaînes (deux joueurs) : sur les trois grilles d'ici (un nombre pair de points), celui qui a commencé veut un nombre pair de longues chaînes (3 cases ou plus), l'autre un nombre impair. Battez-vous pour ça tant qu'il reste des traits sans risque.",
        "Garder le contrôle d'une boucle coûte deux fois plus cher : quatre cases au lieu de deux.",
        "Bloqué ? Touchez Apprends-moi : Hops montre un bon trait et explique pourquoi, par exemple « Ce trait ne donne rien ».",
        "Pour jouer en ligne entre amis, ouvrez l'onglet En ligne, choisissez Jouer avec un ami, 2, 3 ou 4 joueurs, et envoyez le lien. En ligne, on joue sur la grille 5×5, avec 30 secondes par trait.",
      ],
      faq: [
        ["Comment jouer à la pipopipette ?", "On part d'une grille de points. Chacun son tour, un joueur trace un trait entre deux points voisins. Celui qui trace le quatrième côté d'une case la gagne et rejoue. Quand toutes les cases sont prises, le plus de cases gagne."],
        ["Rejoue-t-on quand on ferme une case ?", "Oui. Si vous fermez une case (ou deux d'un coup), vous devez tracer un autre trait. Votre tour se termine par le premier trait qui ne ferme aucune case."],
        ["Quelle est la meilleure stratégie à la pipopipette ?", "Ne donnez pas de troisième côté tant que vous pouvez l'éviter. Quand chaque trait donne des cases, donnez d'abord les chaînes les plus courtes et gardez le contrôle des longues : dans chaque chaîne ouverte par l'adversaire, prenez tout sauf deux cases et rendez-lui ces deux-là, pour qu'il doive ouvrir la suivante."],
        ["Qu'est-ce que la règle des longues chaînes ?", "Une règle à deux joueurs qui indique qui aura les longues chaînes. Sur une grille avec un nombre pair de points, comme les trois grilles d'ici, le premier joueur veut un nombre pair de longues chaînes (3 cases ou plus) et le second un nombre impair."],
        ["Qu'est-ce que le coup double ?", "Quand vous prenez toutes les cases d'une chaîne sauf les deux dernières et les laissez avec un seul trait entre elles, l'adversaire ferme les deux d'un seul trait. Il doit ensuite rejouer et vous ouvre presque toujours une autre chaîne."],
        ["D'où vient le nom pipopipette ?", "Le mathématicien français Édouard Lucas a décrit le jeu en 1889 sous le nom de « La Pipopipette ». On l'appelle aussi le jeu des petits carrés. En anglais, c'est Dots and Boxes, en espagnol Timbiriche, en portugais Jogo dos Pontinhos, en turc Kutu Kapmaca et en allemand Käsekästchen."],
        ["Hops joue-t-il bien ?", "En Facile, il joue détendu et donne parfois des cases. En Moyen, il prend toutes les cases libres et évite les troisièmes côtés. En Difficile, il compte les chaînes et les boucles, se bat pour le contrôle avec la règle des longues chaînes et fait le coup double en fin de partie."],
        ["Peut-on jouer en ligne entre amis ?", "Oui. Choisissez En ligne, puis Jouer avec un ami, 2, 3 ou 4 joueurs, et envoyez le lien. Hops et ses amis prennent les places libres. Partie rapide vous trouve un autre joueur. Pas besoin de compte."],
        ["La pipopipette est-elle gratuite ?", "Oui. Jouez gratuitement dans le navigateur, sur téléphone, tablette ou ordinateur, sans téléchargement ni compte. Votre partie est sauvegardée si vous partez en cours de route."],
      ],
    },
    cribbage: {
      intro:
        "Jouez au cribbage gratuitement en ligne contre Hops, avec une vraie planche à fiches sur le lac. Écartez deux cartes au crib, marquez quinze, paires et suites en route vers 31, puis comptez votre main avec la carte de coupe pendant que Hops annonce à voix haute : quinze deux, quinze quatre. Le premier à 121 gagne. Choisissez Facile, Moyen ou Difficile, ou jouez en ligne avec un ami.",
      howTo: [
        "Hops et vous recevez 6 cartes chacun. Choisissez-en 2 à écarter au crib, une main en plus qui appartient au donneur. Le donneur change à chaque donne.",
        "Une carte du paquet est retournée : la carte de coupe. Elle compte comme cinquième carte pour les deux mains et pour le crib. Si c'est un valet, le donneur marque 2 (His Heels).",
        "Le jeu de la carte : en commençant par celui qui ne donne pas, posez chacun votre tour une carte pendant que le total grimpe. Atteindre 15 ou 31 vaut 2, une paire 2, un brelan 6, un carré 12 et une suite de trois cartes ou plus 1 par carte.",
        "Le total ne peut pas dépasser 31. Si vous ne pouvez pas jouer, c'est un Go et l'autre continue ; le dernier à poser marque 1 (2 pour 31 pile). Le total repart alors de 0, et la toute dernière carte vaut 1.",
        "Le décompte : celui qui ne donne pas compte d'abord, puis le donneur, puis le crib, toujours avec la carte de coupe. Chaque groupe de cartes faisant 15 vaut 2, chaque paire 2, chaque suite 1 par carte, 4 cartes de la même couleur en main 4 (5 avec la coupe ; le crib doit avoir les 5) et le valet de la couleur de la coupe 1 (His Nobs).",
        "Votre fiche arrière saute devant l'autre d'autant de trous que vous marquez de points. Le premier à 121 gagne aussitôt, même au milieu d'une donne. Gagnez avant que Hops atteigne 91 et c'est un skunk ; avant 61, un double skunk.",
      ],
      tips: [
        "Dans votre propre crib, écartez des cartes qui vont ensemble : un 5, une paire, deux cartes qui font 15 ou des cartes proches. Dans le crib de Hops, écartez des cartes éloignées, comme un roi et un 9, et jamais un 5 si vous pouvez l'éviter.",
        "Gardez les cartes qui marquent : les 5 avec des cartes de 10, les paires et les suites. Les cartes de 10 sont le 10, le valet, la dame et le roi : un 5 fait donc 15 avec beaucoup de coupes.",
        "Entamez avec une carte inférieure à 5 quand vous le pouvez : rien de ce que Hops posera ensuite ne fera 15.",
        "Évitez de laisser le total à 5 ou à 21 : seize cartes du paquet valent 10 et donneraient 15 ou 31 à Hops.",
        "Réfléchissez avant de faire la paire sur la carte de Hops : il peut répondre par un brelan pour 6.",
        "Gardez une petite carte pour la fin du total : elle peut vous rapporter 31 ou le point du Go.",
        "Vous apprenez ? Touchez Apprends-moi : Hops choisit les deux meilleures cartes à écarter, ou la meilleure carte à poser, et dit pourquoi. Les parties guidées comptent comme entraînement.",
        "Activez Rapide pour des tours et des décomptes plus vifs.",
      ],
      faq: [
        ["Comment jouer au cribbage ?", "Chaque joueur reçoit 6 cartes et en écarte 2 au crib du donneur, puis une carte de coupe est retournée. Chacun son tour, on pose des cartes sans dépasser 31 en marquant des points pour les quinze, les paires, les suites et la dernière carte. Ensuite, les deux mains et le crib sont comptés avec la coupe. Les points sont marqués sur une planche, et le premier à 121 gagne."],
        ["Comment compter une main au cribbage ?", "Chaque groupe de cartes faisant 15 vaut 2, chaque paire 2, chaque suite de trois cartes ou plus 1 par carte, 4 cartes de la même couleur en main 4 (5 si la coupe aussi) et le valet de la couleur de la coupe 1. On l'annonce au fur et à mesure : quinze deux, quinze quatre, une paire six…"],
        ["Quelle est la meilleure main au cribbage ?", "29 points : trois 5 et le valet de la quatrième couleur en main, avec le 5 de cette couleur en carte de coupe. Cela fait huit quinze, un carré et His Nobs."],
        ["Qu'est-ce qu'un skunk au cribbage ?", "Gagner avant que l'adversaire atteigne 91 points est un skunk, et avant 61 un double skunk. Les deux lignes sont tracées sur la planche, et la carte de fin l'indique."],
        ["Que sont His Heels et His Nobs ?", "His Heels : si la carte de coupe est un valet, le donneur marque 2 aussitôt. His Nobs : le valet de la même couleur que la coupe, dans une main ou le crib, vaut 1 au décompte."],
        ["Que veut dire Go au cribbage ?", "Quand vous ne pouvez pas poser de carte sans dépasser 31, vous dites Go. L'autre joueur pose les cartes qu'il peut, et le dernier à poser marque 1 (ou 2 pour 31 pile). Puis le total repart de zéro. Le jeu dit Go pour vous."],
        ["Puis-je jouer au cribbage en ligne avec un ami ?", "Oui. Choisissez En ligne, puis Jouer avec un ami, et envoyez le lien, ou lancez une Partie rapide. Chaque partie jusqu'à 121 est une manche. La table mélange et distribue, cache vos cartes jusqu'au décompte et vérifie chaque coup ; vous avez 30 secondes par tour. Si personne ne vient, Hops prend la place."],
        ["Hops joue-t-il bien ?", "En Facile, Hops garde ce qui marque tout de suite et pose ses cartes sans trop réfléchir. En Moyen, il tient compte de la coupe et évite de vous offrir des points. En Difficile, il évalue chaque écart sur les 46 coupes possibles, crib compris, et prépare son jeu jusqu'à la fin de la donne."],
        ["Le cribbage est-il gratuit ?", "Oui. Jouez gratuitement dans le navigateur du téléphone, de la tablette ou de l'ordinateur, sans téléchargement ni compte."],
      ],
    },
    burraco: {
      intro:
        "Joue gratuitement au Burraco contre Hops : le jeu de cartes italien de type rami pour deux, avec deux jeux et quatre jokers. Pose des suites et des brelans, forme un burraco de sept cartes, prends ton pozzetto et ferme le premier. Choisis une partie rapide à 1005 ou complète à 2005, et appuie sur Apprends-moi pour que Hops montre le meilleur coup. Joue en un contre un, en équipes (deux contre deux, avec Hops, Pip et Shelly aux autres places) ou en ligne avec des amis et d'autres joueurs.",
      howTo: [
        "Chaque joueur reçoit 13 cartes. Deux tas de 11 cartes, les pozzetti, attendent sur la table. Une carte lance la défausse et le reste forme la pioche.",
        "À ton tour, pioche une carte, ou prends toute la défausse si sa carte du dessus va dans une combinaison (il faut l'utiliser tout de suite).",
        "Pose des combinaisons : 3 cartes ou plus de même valeur, ou de même couleur à la suite (l'As peut être bas ou haut). Les jokers et les 2 sont des jokers, mais un seul par combinaison.",
        "Une combinaison de 7 cartes ou plus est un burraco : +200 points sans joker (propre), +100 avec (sale). Tu peux ajouter des cartes à tes combinaisons quand tu veux.",
        "Termine ton tour par une défausse. Quand tu vides ta main une première fois, tu prends ton pozzetto. Pour fermer pour de bon il faut un burraco sur la table : +100 et la manche est comptée. Le premier à l'objectif gagne.",
      ],
      tips: [
        "Prends la défausse quand elle est grosse ou que sa carte du dessus prolonge une combinaison : toutes ces cartes sont du matériel et des points en plus.",
        "Vise tôt un burraco propre : il vaut le double d'un sale, garde donc jokers et 2 pour les trous que tu ne peux pas combler autrement.",
        "Ne défausse pas une carte qui s'ajoute à une combinaison de la table, ni un joker sauf si tu y es obligé : Hops ramassera la pile.",
        "Observe ce que Hops prend et défausse. S'il prend sans cesse la pile, enterre les cartes qui vont avec ses combinaisons.",
        "Prends vite ton pozzetto. Si la manche finit sans lui, tu perds 100 points.",
        "Les cartes restant en main comptent contre toi : pose les hautes (As, jokers) avant la fin de la manche.",
        "Tu apprends ? Appuie sur Apprends-moi : Hops indique s'il faut piocher ou prendre la pile, quoi poser et quoi défausser, avec la raison en une ligne. Les parties guidées servent d'entraînement et ne comptent pas comme victoires.",
      ],
      faq: [
        ["Comment jouer au Burraco ?", "Deux joueurs reçoivent 13 cartes de deux jeux plus quatre jokers. À chaque tour tu pioches (ou tu prends la défausse), poses suites et brelans, puis défausses. Les combinaisons de 7 cartes sont des burracos qui rapportent de gros bonus. Prends ton pozzetto quand ta main est vide et ferme avec un burraco sur la table. Chaque manche est comptée et le premier à l'objectif gagne."],
        ["Qu'est-ce qu'un burraco ?", "Une combinaison de sept cartes ou plus. Le burraco propre n'a aucun joker et vaut +200 ; le sale utilise un joker ou un 2 comme remplaçant et vaut +100. Les cartes comptent en plus."],
        ["Qu'est-ce que le pozzetto ?", "Un tas séparé de 11 cartes pour chaque camp. Quand tu vides ta main (en posant ou en défaussant), tu prends ton pozzetto et tu continues. Si tu finis la manche sans l'avoir pris, tu perds 100 points."],
        ["Puis-je prendre la défausse quand je veux ?", "À ta pioche, si la carte du dessus peut être posée aussitôt, soit ajoutée à une combinaison que tu as déjà, soit avec deux cartes de ta main. Tu prends toute la pile et dois utiliser cette carte avant la fin du tour."],
        ["Comment compte-t-on au Burraco ?", "Chaque carte posée vaut sa valeur : As 15, 2 20, joker 30, du 8 au Roi 10, du 3 au 7 cinq. On ajoute les bonus de burraco (+200 propre, +100 sale), +100 pour la fermeture, puis on retire les cartes restantes et 100 si le pozzetto n'a jamais été pris."],
        ["Peut-on jouer au burraco en équipes ou en ligne ?", "Oui. Choisis Équipes (2 contre 2) pour la partie à quatre : toi et Hops contre Pip et Shelly, 11 cartes chacun, avec des combinaisons communes et un pozzetto par équipe. Appuie sur En ligne pour jouer avec un ami ou un autre joueur, à une table de deux ou de quatre ; Hops prend les places vides."],
      ],
    },
    scopa: {
      "intro": "Joue gratuitement à la Scopa en ligne contre Hops : le jeu de prise italien pour deux joueurs, ou quatre en équipes (2 contre 2). Joue une carte par tour avec le jeu italien de 40 cartes, prends les cartes de la table de même valeur ou dont la somme égale ta carte, et balaie la table pour faire une scopa. Marque des points avec le plus de cartes, le plus de deniers, le 7 de deniers et la meilleure primiera, et atteins 11 points pour gagner. Choisis Facile, Moyen ou Difficile, appuie sur Montre-moi pour un conseil, ou ouvre une table en ligne avec un ami.",
      "howTo": [
        "Le jeu italien compte 40 cartes en quatre couleurs (deniers, coupes, épées, bâtons) : As, 2 à 7, Valet (8), Cavalier (9) et Roi (10). Chaque joueur reçoit 3 cartes et 4 sont posées face visible sur la table.",
        "À ton tour, tu joues une carte. Si une carte de la table a la même valeur, tu dois la prendre (une seule, s’il y en a plusieurs).",
        "Sinon, tu prends un ensemble de cartes de la table dont la somme égale ta carte (tu choisis lesquelles), par exemple un 3 et un 4 avec un 7. Si tu ne peux rien prendre, ta carte reste sur la table.",
        "Ramasser toutes les cartes de la table, c’est une scopa (un balai) et ça rapporte un point (sauf avec la dernière carte d’une donne). Quand les deux mains sont vides, on redonne 3 cartes à chacun jusqu’à épuisement de la pioche ; celui qui a pris en dernier ramasse aussi les cartes restantes sur la table.",
        "Chaque donne rapporte un point pour le plus de cartes, un pour le plus de deniers, un pour le 7 de deniers (le settebello, « le sept de deniers ») et un pour la meilleure primiera, plus un point par scopa. Le premier à 11 gagne."
      ],
      "tips": [
        "Prends le 7 de deniers dès que tu peux : c’est un point à lui seul, et la plupart des sept comptent aussi pour la primiera.",
        "Ne laisse pas 10 ou moins au total sur la table : une seule carte de la bonne valeur peut la balayer pour une scopa.",
        "Pose des cartes de faible valeur qui ne sont pas des deniers, et garde les sept, les six et les deniers pour prendre.",
        "Quand tu peux prendre de deux façons, choisis l’ensemble qui contient le plus de deniers et de sept, pas forcément le plus de cartes.",
        "Compte les sept et les deniers déjà joués : ils décident de la primiera et du point des deniers.",
        "Tu apprends ? Appuie sur Montre-moi : Hops te montre la meilleure prise et l’explique. Les parties avec conseil servent à s’entraîner et ne comptent pas comme victoires."
      ],
      "faq": [
        [
          "Comment joue-t-on à la Scopa ?",
          "Chaque joueur tient 3 cartes et 4 sont sur la table. Tu joues une carte et tu prends une carte de la table de même valeur, ou des cartes de la table dont la somme égale la tienne ; si tu ne peux pas, elle reste sur la table. Vider la table, c’est une scopa. Les points vont au plus de cartes, au plus de deniers, au 7 de deniers, à la primiera et aux scope ; le premier à 11 gagne."
        ],
        [
          "Combien de cartes reçoit-on à la Scopa ?",
          "3 cartes chacun, avec un jeu italien de 40 cartes, et 4 cartes face visible sur la table. Quand les mains sont vides, on redonne 3 cartes à chacun jusqu’à ce que la pioche soit épuisée."
        ],
        [
          "Qu’est-ce qu’une scopa ?",
          "Ramasser toutes les cartes de la table en un seul coup. Ça rapporte un point, sauf avec la toute dernière carte de la donne."
        ],
        [
          "Qu’est-ce que la primiera ?",
          "Un point pour le meilleur ensemble de quatre cartes, une par couleur : 7 = 21, 6 = 18, As = 16, 5 = 15, 4 = 14, 3 = 13, 2 = 12 et figures = 10. Il faut une carte de chaque couleur pour concourir."
        ],
        [
          "Peut-on jouer à la Scopa à 4 joueurs ?",
          "Oui : 2 contre 2 en équipes, avec ton partenaire assis en face de toi. Les partenaires mettent leurs cartes et leurs points en commun."
        ]
      ]
    },
    tressette: {
      "intro": "Joue gratuitement au Tressette en ligne contre Hops : le grand classique italien de plis, sans atout, à deux ou à quatre en équipes (2 contre 2). Chacun tient 10 cartes du jeu italien de 40 cartes, la plus forte carte de la couleur demandée gagne le pli et le Trois bat même l’As. À deux, tu pioches dans la pioche après chaque pli ; quand elle est épuisée, et toujours à quatre, il faut fournir. Gagne des plis pleins d’As, de Trois et de Deux, garde un pli sûr pour la fin et atteins 21 points (ou 11 en partie courte). Choisis Facile, Moyen ou Difficile, touche Apprends-moi pour un conseil, ou ouvre une table en ligne avec un ami.",
      "howTo": [
        "Le jeu italien compte 40 cartes en quatre couleurs (deniers, coupes, épées, bâtons) : As, 2 à 7, Valet, Cavalier et Roi. Chaque joueur reçoit 10 cartes ; à deux, les 20 autres forment la pioche.",
        "Tu joues une carte par tour et la plus forte carte de la couleur demandée remporte le pli. L’ordre est 3, 2, As, Roi, Cavalier, Valet, 7, 6, 5, 4. Il n’y a pas d’atout : une carte d’une autre couleur ne gagne jamais.",
        "Le gagnant du pli ramasse les cartes, pioche en premier (à deux) et entame le pli suivant. Tant qu’il reste de la pioche, tu peux jouer n’importe quelle carte ; quand elle est épuisée, et toujours à quatre joueurs, tu dois fournir si tu le peux.",
        "Les points se comptent en tiers : As = 1 point ; 3, 2, Roi, Cavalier et Valet = ⅓ chacun ; le dernier pli = 1 point. Chaque camp perd sa fraction à la fin de la donne, si bien qu’une donne vaut 11 points au total.",
        "Les donnes s’enchaînent jusqu’à ce qu’un camp atteigne 21 points (11 en partie courte). À quatre, on joue 2 contre 2 : les partenaires sont assis face à face et additionnent leurs points."
      ],
      "tips": [
        "N’entame pas un As tant que le 3 et le 2 de sa couleur sont encore dehors : ils le battront. Entame-le quand c’est la meilleure carte restante.",
        "Garde un pli sûr pour le dernier pli : il vaut un point entier.",
        "Ton partenaire gagne le pli ? Ajoute-y une carte qui rapporte des points (un As, un 3, un 2 ou une figure) et ne gaspille pas une bonne carte sur un pli déjà à vous.",
        "Quand tu ne peux pas gagner un pli, défausse ta plus petite carte et garde les 3, les 2 et les As pour plus tard.",
        "Tu débutes ? Touche Apprends-moi : Hops montre la meilleure carte et l’explique. Les parties avec aide sont de l’entraînement et ne comptent pas comme victoires."
      ],
      "faq": [
        [
          "Comment joue-t-on au Tressette ?",
          "Chaque joueur tient 10 cartes du jeu italien de 40 cartes. Tu joues une carte par tour et la plus forte carte de la couleur demandée gagne le pli (3, 2, As, Roi, Cavalier, Valet, 7, 6, 5, 4). Les As valent 1 point, les 3, les 2 et les figures ⅓ chacun, le dernier pli 1 point. Le premier à 21 gagne."
        ],
        [
          "Le Trois est-il vraiment plus fort que l’As au Tressette ?",
          "Oui. L’ordre est 3, 2, As, Roi, Cavalier, Valet, 7, 6, 5, 4 : le Trois est la carte la plus forte et l’As n’est que troisième, même si c’est lui qui vaut un point entier."
        ],
        [
          "Faut-il fournir au Tressette ?",
          "Oui, une fois la pioche épuisée. À deux, tu peux jouer n’importe quelle carte tant qu’il reste de la pioche ; à quatre, il n’y a pas de pioche, donc tu dois fournir dès le premier pli."
        ],
        [
          "Combien de points vaut une donne de Tressette ?",
          "11 : les quatre As (4), vingt cartes à ⅓ (6⅔) et le dernier pli (1) font 11⅔, et chaque camp perd sa fraction. La partie se joue en 21 points, ou en 11 en partie courte."
        ],
        [
          "Peut-on jouer au Tressette à 4 joueurs ?",
          "Oui : 2 contre 2 en équipes, avec ton partenaire assis en face de toi. Chaque joueur a 10 cartes et il n’y a pas de pioche, donc tu dois toujours fournir."
        ]
      ]
    },
    wordquad: {
      "intro": "Jouez gratuitement en ligne à Mot mystère x4 : quatre mots cachés de 5 lettres à la fois, un seul clavier et 9 essais. Chaque mot que vous tapez s'inscrit sur les quatre grilles, et chaque grille le colore pour sa propre réponse : une bonne proposition peut donc éclairer plusieurs mots d'un coup. Passez à 8 mots pour le grand défi en 13 essais, revenez chaque jour pour le Quotidien (les mêmes quatre mots pour tout le monde) et touchez Apprends-moi si vous bloquez : Hops choisit la grille la plus proche d'être résolue et vous montre un mot qui convient.",
      "howTo": [
        "Tapez un vrai mot de 5 lettres et appuyez sur Valider. Il s'inscrit sur les quatre grilles en même temps.",
        "Chaque grille colore la proposition pour son propre mot caché : vert = bonne lettre à la bonne place, jaune (avec un point) = dans ce mot mais ailleurs, foncé = absent de ce mot.",
        "Une grille est résolue quand vous tapez son mot : elle s'arrête là et les autres continuent.",
        "Résolvez les quatre en 9 essais maximum pour gagner. En mode 8 mots, vous avez 13 essais pour huit grilles.",
        "Le clavier affiche une petite pastille par grille : vous voyez d'un coup d'œil ce que chaque lettre a donné sur chaque grille."
      ],
      "tips": [
        "Ouvrez avec deux ou trois mots qui utilisent des lettres fréquentes différentes, comme TEMPS, CARGO et LUNDI : ensemble, ils testent quinze lettres sur chaque grille.",
        "Après ces mots d'ouverture, terminez la grille où il reste le moins de mots possibles, puis servez-vous de ce que vous y avez appris pour les autres.",
        "Ne gaspillez pas vos derniers essais sur des grilles que vous ne pouvez pas encore résoudre : chaque proposition doit pouvoir être la réponse d'une grille.",
        "Surveillez les pastilles du clavier : une lettre foncée sur trois grilles et verte sur une vous dit exactement où elle va.",
        "Vous apprenez ? Touchez Apprends-moi : Hops vous indique sur quelle grille travailler et un mot qui respecte tous les indices. Les parties guidées comptent quand même comme des victoires."
      ],
      "faq": [
        [
          "Comment jouer à Mot mystère x4 ?",
          "Tapez un mot de 5 lettres et appuyez sur Valider. La proposition apparaît sur les quatre grilles et chacune la colore pour son propre mot caché. Trouvez les quatre mots en 9 essais pour gagner."
        ],
        [
          "Combien d'essais avez-vous ?",
          "9 essais pour quatre mots, et 13 essais pour huit mots. Une grille s'arrête dès que vous la résolvez."
        ],
        [
          "Y a-t-il une grille du jour ?",
          "Oui. Le Quotidien, ce sont quatre mots, les mêmes chaque jour pour tous les joueurs de votre langue, avec une série de jours sur GameLake."
        ],
        [
          "Que montre le clavier ?",
          "Chaque touche porte une petite pastille par grille : verte, jaune ou foncée selon ce que la lettre a donné sur cette grille, et vide une fois la grille résolue."
        ],
        [
          "Est-ce comme Quordle et Octordle ?",
          "C'est le même principe : résoudre plusieurs mots de 5 lettres à la fois avec des propositions communes, avec les listes de mots de GameLake en 8 langues et un défi quotidien gratuit."
        ]
      ]
    },
    flags: {
      "intro": "Jouez gratuitement en ligne au Quiz des drapeaux : retrouvez le pays de chaque drapeau et montez de niveau en niveau. Le niveau Facile reprend les drapeaux du monde les plus connus avec 4 réponses, le niveau Moyen couvre les 194 pays avec des réponses pièges du même continent, et en Difficile vous tapez le nom. Essayez ensuite le pays du jour : devinez le pays d'aujourd'hui d'après sa forme en 6 essais, avec la distance, la direction et votre degré de proximité après chaque proposition.",
      "howTo": [
        "Choisissez Facile, Moyen ou Difficile. Un drapeau s'affiche : choisissez (ou tapez) le pays auquel il appartient.",
        "Chaque niveau compte 10 drapeaux : trouvez-en 8 pour le réussir et débloquer le suivant, avec des drapeaux moins connus au fil des niveaux. Trois erreurs mettent fin au niveau.",
        "En Moyen, les mauvaises réponses viennent du même continent : les drapeaux se ressemblent davantage.",
        "Dans le défi du jour, tapez n'importe quel pays pour deviner la forme du jour. Chaque essai indique à combien de km se trouve la réponse, une flèche qui pointe vers elle et un score de proximité (100 % = trouvé).",
        "Apprends-moi : dans le quiz, Hops donne le continent et retire deux mauvaises réponses ; dans le défi du jour, il donne le continent, puis la première lettre, puis le drapeau."
      ],
      "tips": [
        "Apprenez les drapeaux par familles : les croix nordiques, le rouge, blanc, noir et vert panarabe, le vert, jaune et rouge panafricain, le blanc, bleu et rouge panslave.",
        "Regardez les détails qui distinguent les jumeaux : le Tchad et la Roumanie sont presque identiques, mais l'Andorre et la Moldavie ajoutent des armoiries au centre.",
        "Dans le défi du jour, commencez par un grand pays central pour obtenir vite une direction, puis suivez la flèche.",
        "Un score de proximité supérieur à 90 % indique un voisin : pensez aux pays qui ont une frontière commune avec votre proposition.",
        "Jouez au défi du jour chaque jour : le pays est le même pour tout le monde, et votre série s'allonge."
      ],
      "faq": [
        [
          "Comment jouer au Quiz des drapeaux ?",
          "Un drapeau s'affiche et vous choisissez le pays correspondant parmi 4 réponses (ou vous le tapez en Difficile). Chaque niveau compte 10 drapeaux ; trouvez-en 8 pour le réussir et débloquer le niveau suivant."
        ],
        [
          "Combien de drapeaux des pays y a-t-il ?",
          "194 pays, des plus grands aux plus petits. Le niveau Facile reprend environ 130 des pays les plus grands et les plus connus."
        ],
        [
          "Qu'est-ce que le pays du jour ?",
          "Un pays à deviner d'après sa forme en 6 essais. Après chaque essai, vous voyez la distance en km, la direction et votre degré de proximité. C'est le même pays pour tout le monde chaque jour."
        ],
        [
          "Faut-il taper les noms en anglais ?",
          "Non : tapez-les en français. Les formes courtes comme USA ou UK fonctionnent aussi, et la liste vous suggère des noms pendant la saisie."
        ],
        [
          "Est-ce que ça ressemble à Worldle ?",
          "Le défi du jour fonctionne de la même façon (une forme, une distance et une direction), et le quiz drapeaux est un mode à part avec trois niveaux."
        ]
      ]
    },
    mapquiz: {
      "intro": "Jouez gratuitement au quiz des pays du monde : le nom d'un pays s'affiche et vous le touchez sur la carte. Apprenez l'Europe, l'Afrique, l'Asie, le Moyen-Orient, l'Amérique du Nord, centrale et du Sud, l'Océanie ou le monde entier niveau par niveau, d'abord les grands pays, puis les plus petits à mesure que vous progressez. En Difficile, vous nommez le pays qui s'allume, et le mode Du jour donne à tout le monde les mêmes 10 pays sur la carte du monde.",
      "howTo": [
        "Choisissez une carte en haut : le Monde ou une région comme l'Europe ou l'Afrique.",
        "Le nom d'un pays s'affiche au-dessus de la carte. Touchez ce pays. Vous avez 3 essais par pays, et après une erreur vous voyez quel pays vous avez touché.",
        "Chaque niveau compte 10 pays : trouvez-en 8 pour le réussir et débloquer le suivant. Les premiers niveaux proposent les plus grands pays, les derniers les petits.",
        "Zoomez avec deux doigts, la molette de la souris ou les boutons + et −, et faites glisser pour vous déplacer. Les très petits pays sont marqués d'un cercle à toucher.",
        "Difficile : un pays s'allume et vous tapez son nom, avec des suggestions pendant la saisie. Apprends-moi trace un cercle autour de la zone où se trouve le pays (en Difficile, il donne la première lettre)."
      ],
      "tips": [
        "Apprenez une région par ses grands pays d'abord, puis placez les petits entre eux : la Slovénie est entre l'Italie, l'Autriche et la Croatie ; le Rwanda et le Burundi entre l'Ouganda, la Tanzanie et la RD Congo.",
        "Servez-vous des côtes et des mers comme repères : on retient plus facilement les pays qui bordent la Baltique, la mer Rouge ou la mer des Caraïbes que les frontières terrestres.",
        "Après une erreur, lisez le nom du pays touché : il vous indique dans quelle direction chercher.",
        "Zoomez avant de toucher un petit pays, pour le trouver du premier coup.",
        "Jouez au mode Du jour chaque jour : 10 pays du monde entier, les mêmes pour tout le monde."
      ],
      "faq": [
        [
          "Comment jouer au quiz des pays du monde ?",
          "Le nom d'un pays s'affiche et vous le touchez sur la carte. Vous avez 3 essais par pays ; trouvez 8 des 10 pays d'un niveau pour le réussir."
        ],
        [
          "Quelles cartes sont proposées ?",
          "Le Monde, l'Europe, l'Afrique, l'Asie, le Moyen-Orient, l'Amérique du Nord, l'Amérique centrale et les Caraïbes, l'Amérique du Sud et l'Océanie."
        ],
        [
          "Comment toucher un tout petit pays ?",
          "Zoomez avec deux doigts, la molette de la souris ou le bouton +. Les micro-États comme Malte, Monaco ou les îles du Pacifique ont aussi un cercle à toucher."
        ],
        [
          "Qu'est-ce que le mode Difficile ?",
          "Un pays s'allume sur la carte et vous tapez son nom en français. Des suggestions apparaissent pendant la saisie."
        ],
        [
          "Y a-t-il un défi du jour ?",
          "Oui : 10 pays sur la carte du monde, les mêmes pour tout le monde chaque jour. Partagez votre score et revenez demain pour 10 nouveaux pays."
        ]
      ]
    },
    briscola: {
      "intro": "Joue gratuitement à la Briscola en ligne contre Hops : le jeu de plis italien pour deux joueurs, ou quatre en équipes (2 contre 2). Joue une carte par tour avec le jeu italien de 40 cartes, remporte des plis avec la plus forte carte de la couleur demandée ou avec un atout, et ramasse les As et les Trois. Atteins 61 points sur 120 pour gagner. Choisis Facile, Moyen ou Difficile, appuie sur Montre-moi pour un conseil, ou ouvre une table en ligne avec un ami.",
      "howTo": [
        "Le jeu italien compte 40 cartes en quatre couleurs (deniers, coupes, épées, bâtons) : As, 2 à 7, Valet, Cavalier et Roi. Chaque joueur reçoit 3 cartes et une carte est retournée sous la pioche : sa couleur est l’atout.",
        "Le joueur à gauche du donneur entame (contre Hops, c’est toi qui commences). Chacun joue une carte par pli, et tu n’es pas obligé de fournir.",
        "La plus forte carte de la couleur demandée remporte le pli, sauf si un atout a été joué : c’est alors le plus fort atout qui gagne. L’ordre est As, 3, Roi, Cavalier, Valet, 7, 6, 5, 4, 2.",
        "Le gagnant ramasse les cartes, pioche en premier et entame le pli suivant. À la fin, le dernier à piocher prend la carte d’atout retournée.",
        "Les points : As 11, Trois 10, Roi 4, Cavalier 3, Valet 2, les autres 0 (120 au total). Avec 61 points ou plus, tu gagnes ; 60 partout, c’est égalité."
      ],
      "tips": [
        "Entame petit : joue une carte sans points et garde tes atouts, tes As et tes Trois pour plus tard.",
        "Prends un pli avec un petit atout quand il contient un As ou un Trois, pas pour quelques points.",
        "Ne gaspille pas un atout sur un pli qui vaut 0 : laisse filer une carte bon marché.",
        "Compte les As et les Trois : quand ils sont tous passés, tes Rois sont les meilleures cartes restantes.",
        "En équipe, donne une carte avec des points à ton partenaire quand il est déjà en train de gagner le pli.",
        "Quand la pioche est vide, tout est ouvert : compte ce qui reste et joue les trois derniers plis avec soin.",
        "Tu apprends ? Appuie sur Montre-moi : Hops te montre quelle carte jouer et pourquoi. Les parties avec conseil servent à s’entraîner et ne comptent pas comme victoires."
      ],
      "faq": [
        [
          "Comment joue-t-on à la Briscola ?",
          "Chaque joueur reçoit 3 cartes et une couleur d’atout est retournée. Vous jouez chacun une carte à tour de rôle ; la plus forte carte de la couleur demandée gagne, sauf si quelqu’un joue un atout. Le gagnant ramasse les cartes, pioche et entame. À la fin, le joueur qui a 61 points ou plus sur 120 gagne."
        ],
        [
          "Combien de cartes reçoit-on à la Briscola ?",
          "3 cartes chacun, avec un jeu italien de 40 cartes. Après chaque pli, tu repioches jusqu’à retrouver 3 cartes, tant qu’il reste des cartes dans la pioche."
        ],
        [
          "Combien de points vaut chaque carte à la Briscola ?",
          "As 11, Trois 10, Roi 4, Cavalier 3, Valet 2. Les autres cartes (2, 4, 5, 6, 7) ne valent rien. Il y a 120 points en tout."
        ],
        [
          "Peut-on jouer à la Briscola à 4 joueurs ?",
          "Oui : 2 contre 2 en équipes, avec ton partenaire assis en face de toi. Toi et ton partenaire additionnez vos points."
        ],
        [
          "Qu’est-ce que la briscola ?",
          "C’est la couleur d’atout : la carte retournée sous la pioche la désigne. Tout atout bat une carte d’une autre couleur."
        ]
      ]
    },
    machiavelli: {
        "intro": "Joue gratuitement au Machiavelli en ligne contre Hops : le rami italien pour deux à quatre joueurs, où la table est partagée et où tu peux la démonter et la reconstruire. Pose au moins une carte de ta main à chaque tour, coupe des suites, emprunte des cartes aux brelans et échange des jokers, tant que chaque combinaison est valide quand tu as fini. Tu ne peux pas jouer ? Pioche une carte. Sois le premier à vider ta main.",
        "howTo": [
              "Chaque joueur reçoit 13 cartes, tirées de deux jeux plus quatre jokers (108 cartes). Le reste forme la pioche et la table est vide au départ.",
              "À ton tour, tu peux réarranger toutes les combinaisons de la table : couper des suites, les rejoindre, déplacer des cartes d'une combinaison à une autre et ajouter des cartes de ta main.",
              "Quand tu as fini, chaque combinaison doit être valide : un brelan ou un carré (3 ou 4 cartes de même valeur et de couleurs différentes), ou une suite de 3 cartes ou plus de la même couleur. L'As est bas ou haut, jamais les deux (D-R-A marche, R-A-2 non). Un seul joker par combinaison.",
              "Tu dois ajouter au moins une carte de ta main et tu ne peux faire disparaître aucune carte de la table. Si tu ne peux pas (ou ne veux pas), pioche une carte et ton tour se termine.",
              "Vide ta main en premier pour gagner. Si la pioche est épuisée et que personne ne peut jouer, celui qui a le moins de points en main gagne."
        ],
        "tips": [
              "Cherche comment jouer une carte à la fois : ajouter une seule carte à une combinaison est le coup le plus sûr.",
              "Coupe une longue suite (7 cartes ou plus) en deux pour libérer une carte du milieu et former ton propre brelan.",
              "Emprunte une carte à un carré, ou au bout d'une suite de quatre cartes ou plus, pour former une nouvelle combinaison avec deux cartes de ta main.",
              "Garde un joker pour le coup qui te permet de terminer ; un joker te permet aussi de retirer une carte de la table.",
              "Remplace un joker d'une combinaison par la vraie carte, puis utilise le joker ailleurs.",
              "Quand un adversaire n'a plus que quelques cartes, joue tout de suite les cartes qui s'adaptent à la table : si tu attends, il finira avant toi.",
              "Tu apprends ? Appuie sur Apprends-moi : Hops te montre la prochaine carte à jouer et où la poser. Les parties avec aide sont des entraînements et ne comptent pas comme des victoires."
        ],
        "faq": [
              [
                    "Comment joue-t-on au Machiavelli ?",
                    "Chaque joueur reçoit 13 cartes, tirées de deux jeux plus quatre jokers. À ton tour, tu peux réarranger toute la table, tant que chaque combinaison est valide à la fin et que tu ajoutes au moins une carte de ta main. Si tu ne peux pas, tu pioches une carte. Le premier joueur qui n'a plus de cartes en main gagne."
              ],
              [
                    "Combien de cartes distribue-t-on au Machiavelli ?",
                    "13 cartes à chaque joueur, à partir d'un paquet de 108 cartes (deux jeux et quatre jokers). Le reste forme la pioche."
              ],
              [
                    "Puis-je prendre des cartes dans les autres combinaisons ?",
                    "Oui. Tu peux déplacer n'importe quelle carte d'une combinaison à une autre, couper des suites et réunir des combinaisons, tant que chaque combinaison est valide à la fin de ton tour."
              ],
              [
                    "À quoi sert un joker ?",
                    "Il remplace n'importe quelle carte, un seul par combinaison. Si tu as la vraie carte, tu peux la mettre à la place du joker et utiliser le joker ailleurs."
              ],
              [
                    "Que se passe-t-il si personne ne peut jouer ?",
                    "Quand la pioche est vide et que tout le monde doit passer, le joueur qui a le moins de points en main gagne (As 11, 10 et figures 10, joker 25, autres cartes à leur valeur nominale)."
              ]
        ]
  },
    crazyeights: {
      intro:
        "Jouez au 8 américain gratuitement en ligne, le jeu de cartes classique pour tous : posez une carte de la même couleur ou de la même valeur, jouez un 8 pour changer de couleur et soyez le premier à vider votre main. Choisissez les règles classiques, les règles Action avec +2, saut et changement de sens, ou les versions allemande et polonaise, Mau Mau et Makao. Affrontez Hops et ses amis en Facile, Moyen ou Difficile, ou jusqu'à trois amis en ligne.",
      howTo: [
        "Chacun reçoit 7 cartes (6 au Mau Mau, 5 au Makao) et une carte commence la défausse.",
        "À votre tour, posez une carte de la même couleur ou de la même valeur que celle du dessus. Touchez-la, ou touchez la pioche si vous ne pouvez (ou ne voulez) pas jouer.",
        "Si la carte piochée convient, vous pouvez la poser aussitôt ; sinon votre tour s'arrête.",
        "Les jokers changent la couleur : le 8 en Classique et Action, le valet au Mau Mau, l'as au Makao. Choisissez la couleur après l'avoir posé.",
        "Cartes action : en Action, 2 = +2, D = saute un tour, As = change de sens ; au Mau Mau, 7 = +2 et 8 = saute ; au Makao, les 2, les 3 et les rois de cœur et de pique font piocher, le 4 fait attendre et le valet demande une valeur. Répondez à une carte qui fait piocher par une autre pour renvoyer la pénalité.",
        "Plus qu'une carte ? Touchez le bouton de dernière carte (Mau ! ou Makao !) avant de jouer, sinon vous piochez une pénalité. Le premier à poser sa dernière carte gagne.",
      ],
      tips: [
        "Gardez votre joker pour quand vous êtes bloqué ou sur le point de finir : c'est votre sortie de secours.",
        "Passez à la couleur que vous avez le plus, pour toujours avoir des coups.",
        "Gardez une carte qui fait piocher : quand on vous envoie un +2, vous pourrez le renvoyer au lieu de piocher.",
        "Surveillez le nombre de cartes des autres : frappez celui qui n'en a plus qu'une ou deux avec un +2 ou un saut.",
        "Débarrassez-vous tôt des cartes fortes : ce sont elles qui comptent si un autre finit.",
        "Vous débutez ? Appuyez sur Apprends-moi : Hops montre la carte à jouer et explique pourquoi. Les parties guidées comptent comme entraînement, pas comme victoires.",
      ],
      faq: [
        ["Comment jouer au 8 américain ?", "Posez une carte de la même couleur ou de la même valeur que celle du dessus de la défausse. Les 8 sont des jokers : posez-les sur n'importe quoi et choisissez la couleur suivante. Si vous ne pouvez pas jouer, piochez. Le premier sans cartes gagne."],
        ["Le 8 américain, c'est comme le Uno ?", "Le Uno est un jeu de marque inspiré du 8 américain. Ici on joue avec un jeu de 52 cartes : choisissez les règles Action pour avoir +2, sauts et changements de sens dans le même esprit."],
        ["Quelles sont les règles du Mau Mau et du Makao ?", "Ce sont les versions allemande et polonaise. Au Mau Mau le valet est joker, le 7 fait piocher 2 au suivant et le 8 le fait sauter. Au Makao les 2, les 3 et les rois de cœur et de pique font piocher, le 4 fait attendre, le valet demande une valeur et l'as change la couleur."],
        ["Et si j'oublie d'annoncer ma dernière carte ?", "Vous piochez une pénalité : 2 cartes, ou 5 au Makao. Touchez le bouton avant de poser votre avant-dernière carte."],
        ["Peut-on jouer entre amis ?", "Oui. Choisissez En ligne, puis Jouer avec un ami et envoyez le lien : jusqu'à quatre personnes à une table, les amis de Hops prennent les places libres. L'hôte choisit les règles."],
        ["C'est gratuit ?", "Oui. Jouez gratuitement dans le navigateur sur téléphone, tablette ou ordinateur, sans téléchargement et sans compte."],
      ],
    },
    scala40: {
      intro:
        "Joue gratuitement au Scala 40 contre Hops : le rami italien pour deux à quatre joueurs avec deux jeux et quatre jokers. Ouvre avec 40 points, ajoute à n'importe quelle combinaison de la table, échange les jokers contre la vraie carte et ferme le premier. À 101 tu es éliminé, chaque manche compte. Appuie sur Apprends-moi pour voir le meilleur coup, ou joue en ligne entre amis.",
      howTo: [
        "Chaque joueur reçoit 13 cartes de deux jeux plus quatre jokers. Une carte lance la défausse.",
        "À ton tour, pioche ou prends la carte du dessus de la défausse si tu peux l'utiliser tout de suite (pour ouvrir, ou dans une combinaison si tu as déjà ouvert).",
        "Ta première pose doit valoir 40 points ou plus en une fois : brelans ou carrés d'une valeur en couleurs différentes, ou suites de 3+ cartes d'une couleur. L'As est bas ou haut, jamais les deux (D-R-As passe, R-As-2 non). As 11 (1 dans A-2-3), figures 10, un joker vaut la carte qu'il remplace.",
        "Une fois ouvert, tu peux ajouter des cartes à n'importe quelle combinaison de la table, même celles des adversaires, poser de nouvelles combinaisons et échanger un joker contre la vraie carte (tu gardes le joker).",
        "Termine ton tour par une défausse. Vide ta main pour fermer. Les autres comptent leurs cartes (As 11, figures 10, joker 25, 100 s'ils n'ont jamais ouvert). À 101 tu es éliminé ; le dernier en jeu gagne.",
      ],
      tips: [
        "Compte tes points avant d'ouvrir : 40 est plus facile avec un brelan de grosses cartes (trois Rois font 30) plus une suite.",
        "N'ouvre pas trop tôt avec 40 pile : avec plus de cartes tu poses plus d'un coup et tu fermes plus vite.",
        "Garde les jokers pour les suites et brelans que tu ne peux pas finir : ils coûtent 25 s'ils restent en main.",
        "Prends la défausse quand elle te permet d'ouvrir ou de finir une combinaison ; la prendre juste pour voir n'est pas permis.",
        "Échange un joker de la table dès que tu as la vraie carte : ça te donne un joker.",
        "Jette tôt les grosses cartes inutiles : As et Rois en main coûtent cher.",
        "Tu apprends ? Appuie sur Apprends-moi : Hops montre s'il faut piocher ou prendre la défausse, avec quoi ouvrir et quoi jeter. Les parties coachées sont de l'entraînement et ne comptent pas comme victoires.",
      ],
      faq: [
        ["Comment jouer au Scala 40 ?", "Deux à quatre joueurs reçoivent 13 cartes de deux jeux plus quatre jokers. Tu pioches ou prends la défausse, poses des combinaisons (brelans d'une valeur en couleurs différentes, ou suites d'une couleur) et défausses. La première pose doit faire 40 points. Le premier à vider sa main gagne la manche ; les autres comptent leurs cartes, et à 101 on est éliminé."],
        ["Pourquoi Scala 40 ?", "Scala veut dire échelle ou suite, et 40 est le nombre de points pour ouvrir. C'est un rami classique d'Italie."],
        ["Puis-je ajouter aux combinaisons des adversaires ?", "Oui, une fois ouvert tu peux ajouter des cartes à n'importe quelle combinaison de la table, quel que soit son auteur."],
        ["À quoi sert un joker ?", "Il remplace n'importe quelle carte, un par combinaison. Si tu as la vraie carte, tu peux l'échanger et garder le joker."],
        ["Comment compte-t-on une manche ?", "Celui qui ferme marque 0. Les autres comptent leurs cartes : As 11, 10 et figures 10, le reste à sa valeur, joker 25. Qui n'a jamais ouvert prend 100. À 101 on est éliminé."],
      ],
    },
    pinochle: {
      intro:
        "Jouez au Pinochle gratuitement en ligne, le grand classique américain des jeux de cartes en équipe, avec un jeu de 48 cartes. Cousin du bésigue, il associe lui aussi la dame de pique et le valet de carreau. Vous et votre partenaire Shelly affrontez Hops et Pip. Annoncez ce que votre équipe va marquer, choisissez l'atout, montrez vos combinaisons et ramassez les plis avec les as, les dix et les rois. Choisissez Facile, Moyen ou Difficile, apprenez avec Apprends-moi ou jouez au Pinochle en ligne avec jusqu'à trois amis.",
      howTo: [
        "48 cartes : deux exemplaires de chaque 9, V, D, R, 10 et As dans chaque couleur, 12 chacun. Ordre : As, 10, R, D, V, 9. Votre partenaire est en face.",
        "Annoncez ce que votre équipe marquera en combinaisons et en plis. On commence à 250 et on monte de 10 ; qui passe ne reparle plus.",
        "Le preneur choisit l'atout et chacun montre ses combinaisons, comme la séquence (150), quatre as (100) ou le pinochle, D♠ V♦ (40).",
        "Fournissez la couleur et montez sur la carte maîtresse si vous pouvez. Sans la couleur, vous devez couper.",
        "As, dix et rois des plis valent 10, le dernier pli 10 de plus. Atteignez votre enchère avec combinaisons et points, sinon vous la perdez. Première équipe à 1500.",
      ],
      tips: [
        "Comptez avant d'annoncer : vos combinaisons avec votre meilleure couleur à l'atout, environ 100 à 150 aux plis et un peu pour les combinaisons de votre partenaire.",
        "Une longue couleur d'atout avec des as vaut plus qu'il n'y paraît : faites tomber les atouts adverses d'abord, vos as et vos dix seront ensuite à l'abri.",
        "Jouez tôt vos as des autres couleurs, avant que l'adversaire n'en manque et ne coupe.",
        "Quand votre partenaire est sûr de prendre le pli, chargez : un roi ou un dix, c'est 10 points de plus. Quand l'adversaire gagne, jouez un 9, un valet ou une dame.",
        "Il faut monter sur la carte maîtresse : entamer petit oblige les suivants à dépenser leurs grosses cartes.",
        "Souvenez-vous des combinaisons montrées : ces cartes sont encore dans leurs mains. Qui a montré quatre as a un as dans chaque couleur.",
        "Vous apprenez ? Touchez Apprends-moi : Hops propose une enchère, l'atout ou la carte à jouer et explique pourquoi. Les parties aidées comptent comme entraînement, pas comme victoires.",
      ],
      faq: [
        ["Comment jouer au Pinochle ?", "Quatre joueurs en deux équipes reçoivent 12 cartes d'un jeu de 48. Ils annoncent ce que leur équipe va marquer, le preneur choisit l'atout, chacun montre ses combinaisons, puis on joue 12 plis : fournir, monter si possible, couper quand on n'a plus la couleur. Les as, dix et rois des plis valent 10. Le preneur doit atteindre son enchère avec ses combinaisons et ses points, sinon il la perd."],
        ["Combien de cartes compte un jeu de Pinochle ?", "48 : deux exemplaires de chaque 9, valet, dame, roi, 10 et as dans les quatre couleurs. Au Pinochle, le 10 est plus fort que le roi, juste sous l'as."],
        ["Qu'est-ce qu'un pinochle ?", "La dame de pique avec le valet de carreau, qui vaut 40 points de combinaison, comme le bésigue de son cousin français. Les deux dames de pique avec les deux valets de carreau font un double pinochle, qui vaut 300."],
        ["Combien valent les combinaisons au Pinochle ?", "Séquence (As, 10, R, D, V d'atout) 150 ; quatre as (un de chaque couleur) 100, huit as 1000 ; quatre rois 80 ; quatre dames 60 ; quatre valets 40 ; pinochle 40, double 300 ; mariage royal (R et D d'atout) 40 ; mariage (R et D d'une autre couleur) 20 ; dix (9 d'atout) 10."],
        ["Que se passe-t-il si le preneur chute ?", "Si ses combinaisons et les points de ses plis n'atteignent pas l'enchère, l'équipe du preneur ne marque rien sur la donne et l'enchère est retirée de son score."],
        ["Faut-il monter au Pinochle ?", "Oui. Si vous pouvez fournir, vous devez battre la carte maîtresse quand vous le pouvez, même celle de votre partenaire. Sans la couleur, vous devez couper, et surcouper si possible."],
        ["Peut-on jouer au Pinochle en ligne avec des amis ?", "Oui. Choisissez En ligne puis Jouer avec un ami, choisissez 2, 3 ou 4 joueurs et envoyez le lien. Les partenaires sont face à face, Hops et ses amis prennent les places libres et la table vérifie chaque enchère et chaque carte. En ligne, on joue en 1000."],
        ["Le Pinochle est-il gratuit ?", "Oui. Jouez gratuitement dans le navigateur de votre téléphone, tablette ou ordinateur, sans téléchargement ni compte. Votre partie est sauvegardée si vous la quittez en cours."],
      ],
    },
  },
};

export default fr;
