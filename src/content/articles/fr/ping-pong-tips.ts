import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "ping-pong-tips",
  slug: "astuces-ping-pong",
  game: "tabletennis",
  title: "Astuces de ping-pong : comment gagner plus de points",
  seoTitle: "Astuces ping-pong : angles, effet et Hops | GameLake",
  description:
    "Astuces de ping-pong pour gagner des points : centre sûr de la raquette, bord pour conclure, lift et coupé, smash et adversaires de la Tournée.",
  published: "2026-11-01",
  updated: "2026-11-13",
  answer:
    "Le moyen le plus rapide de gagner plus de points au ping-pong, c'est de **garder d'abord la balle sur la table et de chercher le point gagnant ensuite**. Utilisez le centre de la raquette pour les renvois sûrs et le bord seulement quand vous voulez envoyer la balle large, visez le côté que l'adversaire ne couvre pas et revenez au centre après chaque coup. Variez **lift et coupé**, et gardez le smash pour une balle sur laquelle vous êtes bien placé.",
  sections: [
    {
      heading: "1. Jouez le centre, utilisez le bord exprès",
      blocks: [
        {
          type: "p",
          text: "Dans le [jeu de tennis de table de GameLake](/fr/jeux/tennis-de-table/), l'endroit où la balle touche la raquette compte. Le centre donne un renvoi sûr qui retombe tranquillement sur la table. Le bord envoie la balle large : c'est comme ça qu'on gagne des points, mais aussi comme ça qu'elle sort de la table. Jouez le centre quand vous êtes débordé ou sous pression, et le bord quand vous êtes bien placé.",
        },
        {
          type: "p",
          text: "Vous voulez juste des échanges rapides, sans règles à apprendre ? Jouez à [Ping-pong](/fr/jeux/jeu-de-ping-pong/), notre jeu d'arcade : faites glisser votre raquette, ouvrez l'angle avec le bord et affrontez Hops, un ami sur le même appareil ou quelqu'un en ligne.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "tabletennis",
            you: { x: 10 },
            rival: -45,
            shots: [{ u: 0.75, color: "lime" }],
            maxWidth: 360,
          },
          alt: "La vue 3D du jeu : votre raquette un peu à droite du centre, celle de l'adversaire tout à gauche. Un tir en pointillés vert citron part de la partie droite de votre raquette et tombe loin dans le coin droit du camp adverse, à l'écart de l'adversaire, avec un anneau là où il rebondit.",
          caption:
            "Tracé avec la physique du jeu : une balle partie de la partie droite de votre raquette part large et longue, loin d'un adversaire placé à gauche.",
        },
        {
          type: "p",
          text: "Pour utiliser le bord exprès, arrivez tôt sur la balle et placez-vous un peu à côté, pour qu'elle touche la partie de la raquette que vous choisissez. Si vous courez après la balle au dernier moment, vous frappez avec la partie de la raquette qui se trouve là.",
        },
      ],
    },
    {
      heading: "2. Visez loin de votre adversaire",
      blocks: [
        {
          type: "p",
          text: "Regardez l'autre raquette avant de frapper. Si elle est à gauche, envoyez la balle à droite, et inversement. L'adversaire doit alors traverser toute la largeur de la table, et plus l'échange va vite, moins il a de temps pour le faire.",
        },
        {
          type: "p",
          text: "Dans la Tournée, c'est Hoot la chouette qui vous met le plus à l'épreuve : elle renvoie tout, alors soyez patient et déplacez la balle d'un côté à l'autre jusqu'à ce qu'une ouverture apparaisse.",
        },
      ],
    },
    {
      heading: "3. Lisez le rebond",
      blocks: [
        {
          type: "p",
          text: "La balle a de la hauteur et rebondit de votre côté avant que vous la frappiez : ne courez donc pas là où elle est maintenant, regardez où elle va rebondir et par où elle remontera vers votre raquette. Deux rebonds de votre côté font perdre le point, alors bougez tôt au lieu d'attendre. Inutile non plus de l'attendre au fond : avancez et prenez la balle tôt, juste après le rebond, pour laisser moins de temps à l'adversaire. Le lift arrive vite et long, le coupé s'arrête court.",
        },
        {
          type: "tip",
          text: "Activez **Apprends-moi** : Hops montre où la balle va rebondir et un anneau lumineux où placer la raquette. Après quelques échanges, vous lirez le rebond tout seul.",
        },
      ],
    },
    {
      heading: "4. Jouez avec l'effet : lift, coupé et latéral",
      blocks: [
        {
          type: "p",
          text: "Au vrai tennis de table, brosser la balle la fait tourner, et la rotation change sa trajectoire et son rebond. Dans le jeu, l'effet vient de votre geste : poussez la raquette vers l'avant dans la balle en frappant (glissez vers le haut, maintenez ↑ ou montez la souris) pour un **lift** : la balle va plus vite, plus bas et plus loin. Tirez vers l'arrière en frappant (↓) pour un **coupé** : plus lent, avec une courbe plus haute, il retombe plus court. Bouger la raquette sur le côté en frappant ajoute de l'**effet latéral**, qui courbe la balle.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "tabletennis",
            view: "side",
            shots: [
              { u: 0, top: 1, color: "pink", label: "Lift" },
              { u: 0, top: 0, color: "cyan", label: "À plat" },
              { u: 0, top: -1, color: "lime", label: "Coupé" },
            ],
            maxWidth: 440,
          },
          alt: "La table vue de côté, le filet au milieu. Trois tirs partent de votre raquette à gauche : le lift (rose) vole le plus bas et tombe le plus loin, la balle à plat (cyan) entre les deux, et le coupé (vert citron) fait la courbe la plus haute et tombe le plus court, juste après le filet.",
          caption:
            "Tracé avec la physique du jeu : le lift passe bas et tombe long ; le coupé monte plus haut et s'arrête court.",
        },
        {
          type: "ul",
          items: [
            "Variez : un lift long suivi d'un coupé court oblige l'adversaire à avancer et reculer, en plus d'aller de gauche à droite.",
            "L'effet latéral marche le mieux sur une balle qui a l'air droite : l'adversaire va là où elle se dirige, et elle s'écarte.",
            "Contre Pinch le crabe, qui courbe toutes ses balles, ne restez pas sur la ligne droite de la balle : regardez où elle tourne et prenez-la là.",
          ],
        },
      ],
    },
    {
      heading: "5. Revenez au centre",
      blocks: [
        {
          type: "p",
          text: "Après chaque frappe, ramenez la raquette au centre de votre côté. Depuis le centre, vous atteignez une balle envoyée de n'importe quel côté ; depuis un coin, une seule balle large vous bat. Sur téléphone, faites glisser le pouce dans la bande sous la table : il ne cache jamais la balle.",
        },
      ],
    },
    {
      heading: "6. Apprenez à connaître votre adversaire",
      blocks: [
        {
          type: "p",
          text: "Chaque adversaire de la Tournée a son style, et les adversaires progressent à mesure que vous montez. Repérez le style et vous savez quoi faire :",
        },
        {
          type: "table",
          head: ["Adversaire", "Style", "Que faire"],
          rows: [
            ["Pip le manchot", "Un peu de tout", "Échauffez-vous : travaillez les renvois sûrs et l'effet."],
            ["Pinch le crabe", "Courbe toutes ses balles", "Regardez où la balle tourne, pas sa ligne droite."],
            ["Hoot la chouette", "Renvoie tout", "Soyez patient et jouez large."],
            ["Zap la grenouille", "Smashe les balles hautes", "Gardez vos balles basses."],
            ["Dash le renard (plus tard)", "Amorties courtes", "Restez prêt pour les balles qui tombent près du filet."],
            ["DJ Octo (tous les 5 matchs)", "Le boss, en deux manches gagnantes", "Gérez l'effort : une manche perdue n'est pas un match perdu."],
          ],
        },
      ],
    },
    {
      heading: "7. Remplissez la jauge, puis smashez",
      blocks: [
        {
          type: "p",
          text: "Chaque renvoi dans un échange remplit votre jauge de puissance. Quand elle est pleine, touchez **SMASH** (ou appuyez sur S) et votre prochaine frappe est un smash rapide et long, très difficile à renvoyer. Ne le gâchez pas : faites durer l'échange, choisissez une balle sur laquelle vous êtes bien placé et envoyez-la loin de l'adversaire.",
        },
        {
          type: "p",
          text: "Chaque victoire dans la Tournée rapporte de 1 à 3 étoiles : 3 si l'adversaire marque en moyenne 3 points ou moins par manche, 2 pour 6 ou moins. La carte de la Tournée permet de rejouer tout match déjà atteint pour les récupérer. Pour les règles et le décompte, voyez [comment jouer au ping-pong](/fr/guides/regles-du-ping-pong/).",
        },
        {
          type: "p",
          text: "Envie de plus rapide ? [Ping-pong](/fr/jeux/jeu-de-ping-pong/) est la version arcade : pas de rebonds à compter, seulement des échanges rapides vus du dessus. Affrontez Hops en Facile, Moyen ou Difficile, ou jouez à deux.",
        },
      ],
    },
  ],
  faq: [
    [
      "Comment progresser vite au ping-pong ?",
      "Gardez la balle sur la table avec le centre de la raquette, visez loin de l'adversaire, revenez au centre après chaque coup et commencez à varier lift et coupé. S'entraîner contre Hops en Facile ou Moyen installe vite ces habitudes.",
    ],
    [
      "Comment donner de l'effet à une balle de ping-pong ?",
      "Au vrai tennis de table, on brosse la balle avec la raquette au lieu de la frapper à plat. Dans le jeu de GameLake, l'effet vient du geste : vous poussez la raquette vers l'avant dans la balle pour un lift, vous la tirez vers l'arrière pour un coupé, et vous bougez la raquette sur le côté pour l'effet latéral, qui courbe la balle.",
    ],
    [
      "Comment obtenir 3 étoiles dans la Tournée ?",
      "Gagnez en laissant l'adversaire à 3 points ou moins par manche en moyenne. Le tenir à 6 ou moins rapporte 2 étoiles, et toute victoire en vaut au moins 1. Vous pouvez rejouer tout match déjà atteint depuis la carte de la Tournée.",
    ],
    [
      "À quoi sert la jauge de smash ?",
      "C'est une jauge de puissance qui se remplit avec vos renvois dans un échange. Quand elle est pleine, touchez SMASH (ou appuyez sur S) et votre prochaine frappe est un smash rapide et long, très difficile à renvoyer.",
    ],
    [
      "Les parties guidées comptent-elles ?",
      "Non. Avec Apprends-moi activé, Hops montre où la balle va rebondir et où placer la raquette : ces parties sont de l'entraînement et ne vont pas au classement.",
    ],
  ],
  related: [
    "how-to-play-ping-pong",
    "ping-pong-vs-table-tennis",
    "brick-breaker-tips",
    "asteroid-game-tips",
  ],
};

export default article;
