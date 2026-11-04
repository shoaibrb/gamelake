import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "ping-pong-tips",
  slug: "astuces-ping-pong",
  game: "pingpong",
  title: "Astuces de ping-pong : comment gagner plus de points",
  seoTitle: "Astuces ping-pong : angles, effet et Hops | GameLake",
  description:
    "Des astuces de ping-pong qui font gagner des points : frappez avec le bord de la raquette, jouez les bandes, donnez de l'effet et revenez au centre.",
  published: "2026-11-01",
  updated: "2026-11-01",
  answer:
    "Le moyen le plus rapide de gagner plus de points au ping-pong, c'est d'**arrêter de renvoyer la balle au milieu**. Prenez-la avec le bord de la raquette pour l'envoyer en angle, visez le côté que l'adversaire ne couvre pas et revenez au centre après chaque coup. Donnez de l'**effet** en bougeant la raquette au moment de frapper, et bougez dès que l'adversaire frappe.",
  sections: [
    {
      heading: "1. Frappez avec les bords, pas le milieu",
      blocks: [
        {
          type: "p",
          text: "Dans le [jeu de ping-pong de GameLake](/fr/jeux/jeu-de-ping-pong/), la balle quitte votre raquette avec un angle qui dépend de l'endroit où elle la touche. Le milieu la renvoie tout droit : c'est la balle la plus facile du monde à renvoyer. Plus on va vers un bord, plus l'angle est fort, jusqu'à environ 54 degrés tout au bout.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "pingpong",
            you: 150,
            hop: 150,
            shot: { u: 0.9 },
            maxWidth: 320,
          },
          alt: "Une table de ping-pong vue du dessus. Des pointillés partent du bord droit de la raquette vert citron en bas, passent le filet en biais, rebondissent sur la bande de droite (point vert citron) et arrivent de l'autre côté, bien à gauche de la raquette orange.",
          caption:
            "Tracé avec la physique du jeu : une balle frappée avec le bord droit de la raquette rebondit sur la bande et arrive loin du milieu.",
        },
        {
          type: "p",
          text: "Pour vous en servir, arrivez tôt sur la balle et placez-vous un peu sur le côté, pour qu'elle touche la partie de la raquette que vous choisissez. Courir après la balle au dernier moment donne presque toujours un coup au milieu.",
        },
      ],
    },
    {
      heading: "2. Visez loin de l'adversaire",
      blocks: [
        {
          type: "p",
          text: "Regardez l'autre raquette avant de frapper. Si elle est à gauche, envoyez la balle à droite, et inversement. L'adversaire doit alors traverser toute la largeur de la table, et plus l'échange va vite, moins il a le temps de le faire.",
        },
        {
          type: "p",
          text: "C'est exactement ce que fait Hops en Difficile : il prend la balle exprès en dehors du centre pour qu'elle parte loin de votre raquette. Regardez de quel côté il se penche et vous la verrez venir.",
        },
      ],
    },
    {
      heading: "3. Lisez les bandes",
      blocks: [
        {
          type: "p",
          text: "Une balle en angle rebondit sur la bande latérale avec le même angle qu'à l'arrivée, comme la lumière sur un miroir. Les débutants courent là où va la balle et arrivent à la bande au moment où elle en repart. Imaginez plutôt le rebond et allez là où la balle va **revenir**.",
        },
        {
          type: "tip",
          text: "Activez **Apprends-moi** et Hops dessine tout le trajet pour vous, un point lumineux là où la balle va arriver et une raquette fantôme là où doit être la vôtre. Après quelques échanges, vous verrez les rebonds tout seul. Les parties guidées sont de l'entraînement : elles ne comptent pas comme victoires.",
        },
      ],
    },
    {
      heading: "4. Donnez de l'effet pour faire tourner la balle",
      blocks: [
        {
          type: "p",
          text: "Au vrai tennis de table, brosser la balle en la frappant la fait tourner, et l'effet la fait dévier et partir en flèche après le rebond. Dans le jeu, bouger la raquette sur le côté au moment de la frappe donne un effet latéral à la balle : elle tourne en chemin, et plus le geste est rapide, plus elle tourne.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "pingpong",
            you: 120,
            hop: 150,
            shot: { u: 0, swipe: 320 },
            maxWidth: 320,
          },
          alt: "Des pointillés partent du milieu de la raquette vert citron et s'incurvent régulièrement vers la droite en traversant la table, pour arriver à droite de la raquette orange.",
          caption:
            "Un coup au milieu avec un geste rapide vers la droite : la balle part droit, puis s'écarte en chemin.",
        },
        {
          type: "ul",
          items: [
            "L'effet marche mieux avec un coup qui a l'air droit : l'adversaire va là où se dirige la balle, et elle s'écarte.",
            "Une balle qui touche une bande perd presque tout son effet et revient un peu en arrière.",
            "Quand la balle qui arrive sur vous tourne, ne restez pas sur sa ligne droite : allez la chercher là où la courbe l'emmène.",
          ],
        },
      ],
    },
    {
      heading: "5. Revenez au centre",
      blocks: [
        {
          type: "p",
          text: "Après chaque coup, ramenez votre raquette vers le centre de votre bout de table. Du milieu, vous atteignez une balle envoyée d'un côté comme de l'autre ; depuis un coin, un seul bon angle vous bat. Hops le fait à tous les niveaux, et c'est pour ça qu'il est si dur à piéger avec un simple coup droit.",
        },
      ],
    },
    {
      heading: "6. Bougez tôt quand l'échange accélère",
      blocks: [
        {
          type: "p",
          text: "Chaque coup d'un échange rend la balle un peu plus rapide : c'est donc dans les longs échanges que se gagnent et se perdent la plupart des points. Commencez à bouger dès que l'adversaire touche la balle, au lieu d'attendre de voir où elle va. Sur téléphone, de petits glissements suffisent : la raquette va un peu plus vite que votre doigt, ce qui permet de couvrir la table sans balayer tout l'écran.",
        },
        {
          type: "table",
          head: ["Niveau", "Comment joue Hops"],
          rows: [
            [
              "Facile",
              "Lent à réagir et juge souvent mal la balle : idéal pour apprendre les angles.",
            ],
            [
              "Moyen",
              "Un match équilibré : il vise un peu et met parfois de l'effet.",
            ],
            ["Difficile", "Réagit vite, vise loin de vous et donne de l'effet."],
          ],
        },
      ],
    },
    {
      heading: "7. Servez avec une intention",
      blocks: [
        {
          type: "p",
          text: "À votre service, placez-vous loin de la raquette adverse et bougez en servant : le service prend un peu du mouvement de votre raquette sous forme d'effet. Dans une vraie partie, un service court et bas qui rebondit près du filet est plus dur à attaquer qu'un service fort et haut. Dans tous les cas, voyez le service comme le premier coup de l'échange, pas juste une façon de le lancer.",
        },
        {
          type: "p",
          text: "Envie d'un défi rétro ? Activez le **Look classique** pour un écran d'arcade noir et blanc avec des raquettes carrées et de grands chiffres pixelisés ; la physique reste la même. Et quand vous êtes prêt, emmenez vos angles en ligne et affrontez un ami en temps réel. Pour les règles et le compte des points, voyez les [règles du ping-pong](/fr/guides/regles-du-ping-pong/).",
        },
        {
          type: "diagram",
          diagram: {
            kind: "pingpong",
            you: 200,
            hop: 230,
            shot: { u: -0.7 },
            classic: true,
            maxWidth: 300,
          },
          alt: "La même table en noir et blanc : des raquettes rectangulaires blanches, un filet en pointillés et des pointillés qui partent du bord gauche de la raquette du bas et rebondissent sur le mur de gauche.",
          caption: "Le Look classique : le même jeu, sur un écran d'arcade rétro.",
        },
      ],
    },
  ],
  faq: [
    [
      "Comment progresser vite au ping-pong ?",
      "Frappez avec les bords de la raquette pour créer des angles, visez loin de l'adversaire et revenez au centre après chaque coup. S'entraîner contre un adversaire régulier, comme Hops en Facile ou en Moyen, installe vite ces habitudes.",
    ],
    [
      "Comment donner de l'effet à une balle de ping-pong ?",
      "Au vrai tennis de table, on brosse la balle avec la raquette au lieu de la frapper à plat. Dans le jeu de GameLake, on bouge la raquette sur le côté au moment de la frappe ; plus le geste est rapide, plus la balle tourne.",
    ],
    [
      "Comment battre Hops en Difficile ?",
      "Arrivez tôt sur la balle, envoyez-la du côté opposé à sa raquette avec le bord de la vôtre, et servez-vous des rebonds sur les bandes et de l'effet pour qu'il se trompe d'abord. Les longs échanges vont vite : bougez dès qu'il frappe.",
    ],
    [
      "Pourquoi la balle va-t-elle de plus en plus vite ?",
      "Chaque coup d'un échange ajoute un peu de vitesse, jusqu'à une vitesse maximale : les longs échanges deviennent donc plus durs. La vitesse revient à zéro à chaque nouveau service.",
    ],
    [
      "Les parties guidées comptent-elles ?",
      "Non. Avec Apprends-moi, Hops vous montre où aller et le jeu ralentit un peu : ces parties sont de l'entraînement et ne comptent ni dans vos victoires ni au classement.",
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
