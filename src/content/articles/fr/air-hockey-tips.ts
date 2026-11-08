import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "air-hockey-tips",
  slug: "astuces-air-hockey",
  game: "airhockey",
  title: "Astuces de air hockey : comment gagner plus de parties",
  seoTitle: "Astuces et stratégie au air hockey | GameLake",
  description:
    "Des astuces de air hockey qui font gagner : défendez au bon endroit, contrôlez le palet avant de tirer, visez le côté ouvert et jouez les bandes.",
  published: "2026-11-01",
  updated: "2026-11-08",
  answer:
    "Pour gagner au air hockey, **défendez d'abord** : gardez votre maillet sur la ligne entre le palet et le milieu de votre but, un peu en avant. Ensuite, **contrôlez le palet avant de tirer**, et visez le côté du but que l'adversaire ne couvre pas, ou **jouez la bande** quand il bloque le milieu. Tirez, puis revenez tout de suite à votre place de défense.",
  sections: [
    {
      heading: "1. Défendez au bon endroit",
      blocks: [
        {
          type: "p",
          text: "Au air hockey entre amis, la plupart des buts viennent d'un maillet mal placé, pas d'un tir imparable. Les bons joueurs passent l'essentiel de la partie au même endroit : **sur la ligne entre le milieu de leur but et le palet**, à une ou deux largeurs de maillet du but. De là, un tir droit touche votre maillet, et il suffit de glisser un peu pour arrêter un tir en bande.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "airhockey",
            you: [276, 688],
            hop: [400, 214],
            puck: [372, 270],
            guardLine: true,
            spots: [[276, 688]],
            window: [160, 800],
            maxWidth: 320,
          },
          alt: "Hops va tirer depuis la droite. Des pointillés vont du milieu de votre but jusqu'à la perle, et votre maillet vert citron attend sur cette ligne, un peu devant votre but.",
          caption:
            "Quand le palet bouge, glissez pour rester sur la ligne entre lui et le milieu de votre but.",
        },
        {
          type: "ul",
          items: [
            "**Bougez avec le palet.** Quand il part à gauche, glissez à gauche : la ligne bouge avec lui.",
            "**Ne restez pas sur la ligne de but.** Trop en arrière, vous n'avez pas le temps de réagir ; trop en avant, un tir en bande passe derrière vous.",
            "**Bloquez, ne frappez pas, face à un tir rapide.** Un maillet immobile au bon endroit arrête plus de tirs qu'un grand coup dans le vide.",
          ],
        },
      ],
    },
    {
      heading: "2. Contrôlez le palet, puis tirez",
      blocks: [
        {
          type: "p",
          text: "Frapper chaque palet dès qu'il arrive donne l'impression d'être actif, mais marque rarement. Un palet qui repart vite de votre maillet va là où le rebond l'envoie. Au contraire, **laissez-le ralentir de votre côté**, placez-vous derrière lui et tirez avec une intention. Les règles officielles vous laissent sept secondes pour le renvoyer : c'est largement assez.",
        },
        {
          type: "p",
          text: "Pour vous placer, mettez votre maillet du côté du palet opposé à là où vous voulez l'envoyer, puis traversez le palet vers la cible. Le palet prend la vitesse et la direction de votre maillet : un geste droit et rapide donne un tir droit et rapide.",
        },
      ],
    },
    {
      heading: "3. Visez le côté ouvert du but",
      blocks: [
        {
          type: "p",
          text: "Votre adversaire ne peut pas couvrir tout le but. Regardez où est son maillet et tirez **du côté où il n'est pas**. Un tir droit est le chemin le plus rapide vers le but : c'est le meilleur choix dès que la voie est libre.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "airhockey",
            you: [168, 640],
            hop: [318, 112],
            puck: [184, 570],
            shot: { aim: [205, 0], speed: 1300 },
            window: [0, 700],
            maxWidth: 320,
          },
          alt: "Hops garde le côté droit de son but. Une ligne vert citron en pointillés va tout droit de la perle, de votre côté, jusqu'à la partie gauche du but de Hops.",
          caption:
            "Tracé avec la physique du jeu : Hops est à droite, donc un tir droit vers le côté gauche rentre.",
        },
      ],
    },
    {
      heading: "4. Jouez la bande quand le milieu est bloqué",
      blocks: [
        {
          type: "p",
          text: "Quand votre adversaire se tient juste devant son but, faites plutôt rebondir le palet sur une **bande latérale**. Il arrive alors sur le but en biais et par le côté, ce qui est bien plus dur à bloquer qu'un tir droit au milieu.",
        },
        {
          type: "p",
          text: "Voici l'astuce pour viser : imaginez le but **reflété de l'autre côté de la bande**, comme dans un miroir. Visez ce but miroir et le palet rebondit sur la bande jusque dans le vrai but. (Sur une vraie table, la bande amortit un peu le rebond : visez légèrement au-delà du milieu du but miroir.)",
        },
        {
          type: "diagram",
          diagram: {
            kind: "airhockey",
            you: [232, 640],
            hop: [250, 116],
            puck: [250, 560],
            shot: { aim: [706, 0], speed: 1300 },
            mirror: "right",
            window: [-30, 700],
            maxWidth: 420,
          },
          alt: "Hops bloque le milieu de son but. Une ligne crème en pointillés va de la perle jusqu'à une copie du but dessinée au-delà de la bande de droite. Le trajet vert citron de la perle touche la bande de droite à mi-table et rebondit dans le vrai but de Hops, à côté de son maillet rose.",
          caption:
            "Visez le reflet du but derrière la bande : le rebond envoie le palet dans le vrai but (tracé avec la physique du jeu).",
        },
        {
          type: "tip",
          text: "Les tirs en bande sont plus lents que les tirs droits, car le palet fait plus de chemin : un bon gardien peut les lire. Mélangez les deux : quelques bandes attirent l'adversaire sur le côté, et le tir droit s'ouvre.",
        },
      ],
    },
    {
      heading: "5. Courbez le palet avec de l'effet",
      blocks: [
        {
          type: "p",
          text: "Sur une vraie table, un palet qui tourne dévie à peine, mais dans le [Air Hockey de GameLake](/fr/jeux/air-hockey/), l'effet est une arme. **Frappez avec un geste de côté** : ce balayage fait tourner la perle, qui se courbe en chemin. Un tir qui part vers le maillet adverse peut le contourner et entrer dans le but.",
        },
        {
          type: "ul",
          items: [
            "**Tirez de plus près.** L'effet s'atténue pendant que la perle avance, donc la courbe est la plus forte juste après la frappe.",
            "**Les bandes enlèvent l'effet.** Un tir en bande rebondit droit ; après la bande, il ne garde pas sa courbe.",
            "**Balayez de côté, pas seulement vers l'avant.** Plus votre maillet va de côté au moment de la frappe, plus vous donnez d'effet.",
            "**Variez.** Un gardien qui a vu deux tirs droits penche du mauvais côté quand le troisième se courbe.",
          ],
        },
      ],
    },
    {
      heading: "6. Gardez les tirs puissants pour un coin libre",
      blocks: [
        {
          type: "p",
          text: "Frappez la perle très fort et elle devient un **tir puissant** : elle brille d'une lueur ambrée, laisse une traînée et sa vitesse s'affiche en km/h, tandis que la jauge de la bande de droite montre la force de la frappe. Les tirs puissants sont très difficiles à arrêter, mais il y a un piège : si l'un d'eux touche le maillet adverse, il revient vers vous tout aussi vite.",
        },
        {
          type: "ul",
          items: [
            "**Tirez fort quand le chemin est libre**, du côté du but que l'adversaire ne couvre pas.",
            "**Tirez avec contrôle quand il est sur le chemin.** Une bande ou une courbe plus douce vaut mieux qu'une fusée dans son maillet.",
            "**Revenez après une grosse frappe.** Plus le tir est rapide, plus un rebond arrive vite dans votre but.",
          ],
        },
        {
          type: "tip",
          text: "Pour savoir quelle force il faut, regardez la jauge de vitesse sur la bande de droite quand vous frappez : quand elle est presque pleine, la perle s'allume en tir puissant.",
        },
      ],
    },
    {
      heading: "7. Ne vous découvrez pas",
      blocks: [
        {
          type: "p",
          text: "Après votre tir, le palet peut revenir aussitôt. La façon la plus courante d'encaisser, c'est de suivre son tir vers l'avant et de laisser son but vide. **Tirez, puis revenez tout de suite** à votre place de défense avant que le palet revienne.",
        },
        {
          type: "p",
          text: "Ne poussez jamais non plus le palet par devant vers votre propre but. S'il passe derrière votre maillet, contournez-le d'abord. Beaucoup de buts contre son camp arrivent quand un joueur essaie de ramasser un palet situé entre lui et son but.",
        },
      ],
    },
    {
      heading: "8. Entraînez-vous contre Hops",
      blocks: [
        {
          type: "p",
          text: "Le [Air Hockey de GameLake](/fr/jeux/air-hockey/) est l'endroit idéal pour prendre ces habitudes. Hops joue différemment à chaque niveau :",
        },
        {
          type: "table",
          head: ["Niveau", "Comment Hops joue", "Ce qui le bat"],
          rows: [
            [
              "Facile",
              "Lent, souvent en retard, et il ne sait pas lire les tirs en bande",
              "Des tirs posés vers le côté ouvert ; n'importe quelle bande",
            ],
            [
              "Moyen",
              "Plus rapide, lit un rebond, vise mieux",
              "Des tirs contrôlés et des bandes bien visées",
            ],
            [
              "Difficile",
              "Rapide, lit les bandes et les utilise lui-même",
              "D'abord une bonne défense, puis un mélange de tirs droits et de bandes",
            ],
          ],
          caption:
            "Comment joue Hops la tortue à chaque niveau du Air Hockey de GameLake.",
        },
        {
          type: "p",
          text: "Activez **Apprends-moi** et Hops vous montre, pendant que vous jouez, où vous placer et quel tir jouer, droit ou en bande, avec des pointillés pour la perle et une phrase pour expliquer pourquoi. Le jeu ralentit un peu pendant qu'il vous guide, et les matchs guidés sont de l'entraînement : ils ne comptent pas dans votre bilan.",
        },
        {
          type: "p",
          text: "Pour changer de défi, essayez le mode **Fête**, où les jetons bonus sur la table vous donnent une deuxième perle, un but plus large à viser ou un bouclier pour le vôtre, ou choisissez **En ligne** pour affronter une autre personne en temps réel.",
        },
      ],
    },
  ],
  faq: [
    [
      "Quelle est la meilleure stratégie au air hockey ?",
      "Défendez d'abord et tirez avec contrôle. Gardez votre maillet sur la ligne entre le palet et le milieu de votre but, laissez le palet ralentir de votre côté, puis tirez du côté du but que l'adversaire ne couvre pas, ou jouez la bande.",
    ],
    [
      "Comment faire un tir en bande au air hockey ?",
      "Envoyez le palet sur une bande latérale pour qu'il rebondisse dans le but. Pour viser, imaginez le but reflété de l'autre côté de la bande et visez ce reflet : le rebond envoie le palet dans le vrai but.",
    ],
    [
      "Où placer son maillet en défense ?",
      "Sur la ligne entre le milieu de votre but et le palet, un peu devant votre but. Bougez avec le palet pour rester sur cette ligne.",
    ],
    [
      "Comment frapper le palet plus fort ?",
      "Frappez à travers. Le palet prend la vitesse de votre maillet : un geste rapide et droit à travers le milieu du palet donne un tir rapide, alors qu'un contact doux le pousse à peine.",
    ],
    [
      "Pourquoi est-ce que je marque contre mon camp ?",
      "En général parce que le palet est passé derrière votre maillet et que vous l'avez poussé par devant. Quand le palet est entre vous et votre but, contournez-le avant de frapper.",
    ],
    [
      "Comment faire une courbe avec le palet au air hockey ?",
      "Déplacez votre maillet sur le côté au moment de frapper. Dans le jeu de GameLake, cela donne de l'effet à la perle, qui se courbe en chemin. L'effet diminue avec la distance et une bande en enlève presque tout : les tirs courbés marchent mieux de près.",
    ],
    [
      "Qu'est-ce qu'un tir puissant ?",
      "Une frappe proche de la vitesse maximale. La perle brille d'une lueur ambrée, laisse une traînée et affiche sa vitesse en km/h. Elle est très dure à arrêter, mais rebondit tout aussi vite si elle touche un maillet : gardez-la pour un coin libre.",
    ],
  ],
  related: [
    "how-to-play-air-hockey",
    "air-hockey-history",
    "brick-breaker-tips",
    "mini-golf-tips",
  ],
};

export default article;
