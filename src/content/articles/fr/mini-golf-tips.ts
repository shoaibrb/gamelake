import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "mini-golf-tips",
  slug: "astuces-mini-golf",
  game: "minigolf",
  title: "Astuces de mini-golf : comment progresser et gagner",
  seoTitle: "Astuces de mini-golf pour progresser | GameLake",
  description:
    "Des astuces de mini-golf pour baisser votre score : dosez la vitesse, jouez les bandes, lisez les pentes, passez les moulins et restez loin de l'eau.",
  published: "2026-11-01",
  updated: "2026-11-01",
  answer:
    "Pour progresser au mini-golf, maîtrisez d'abord la **vitesse** : une balle qui arrive doucement tombe dans le trou, une balle rapide saute par-dessus. Servez-vous des **murets** pour jouer les bandes (la balle repart du mur avec le même angle qu'à l'arrivée), lisez les **pentes** avant de jouer, attendez le bon **moment** pour les moulins et les obstacles mobiles, et jouez la **sécurité** loin de l'eau. Deux coups valent toujours mieux qu'un plouf.",
  sections: [
    {
      heading: "1. La vitesse d'abord, la visée ensuite",
      blocks: [
        {
          type: "p",
          text: "On perd la plupart des coups à cause de la vitesse, pas de la direction. Un trou n'attrape qu'une balle qui roule lentement, et plus elle roule lentement, plus elle peut utiliser toute la largeur du trou : un coup doux un peu décalé peut encore tomber, alors qu'un coup rapide pile au centre peut sauter le trou et continuer sa route.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "golf",
                hole: "e1",
                rows: [1, 10],
                shots: [{ angle: 272, power: 70 }],
              },
              alt: "Un trou droit bordé de murets. Une ligne vert citron en pointillés va du départ tout droit jusqu'au trou.",
              caption: "Elle arrive doucement : la balle tombe.",
            },
            {
              diagram: {
                kind: "golf",
                hole: "e1",
                rows: [1, 10],
                shots: [{ angle: 271, power: 77.5, tone: "bad" }],
              },
              alt: "Le même trou. Une ligne orange en pointillés passe au-dessus du trou et s'arrête plus loin, près du muret du fond.",
              caption:
                "Un peu plus fort sur la même ligne : elle saute par-dessus le trou.",
            },
          ],
        },
        {
          type: "p",
          text: "Visez pour que la balle s'arrête une ou deux longueurs de balle après le trou si elle le rate. Même raté, il vous reste alors un petit coup facile. C'est ce qu'on appelle **approcher** le trou, et c'est comme ça que les bons joueurs évitent de jouer trois coups.",
        },
      ],
    },
    {
      heading: "2. Jouez les bandes",
      blocks: [
        {
          type: "p",
          text: "Quand le trou est derrière un coin, n'essayez pas de vous faufiler. Servez-vous du muret comme d'un miroir : la balle repart avec le même angle qu'à l'arrivée. Choisissez sur le mur le point qui est à mi-chemin entre vous et le trou (vu comme dans un miroir), visez-le et laissez le mur faire le virage.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "golf",
            hole: "m5",
            shots: [{ angle: 227, power: 95 }],
          },
          alt: "Un trou en pierre bordé de murets, avec un bloc de mur au milieu qui cache le trou. Une ligne vert citron en pointillés va du départ au muret de gauche, rebondit et contourne le bloc jusqu'au trou.",
          caption:
            "Le bloc cache le trou : jouez la bande sur le muret de gauche. La balle repart avec le même angle et contourne le bloc jusqu'au trou.",
        },
        {
          type: "tip",
          text: "La balle perd un peu de vitesse à chaque rebond : une double bande demande nettement plus de force qu'un coup droit de même longueur.",
        },
      ],
    },
    {
      heading: "3. Lisez la pente avant de jouer",
      blocks: [
        {
          type: "p",
          text: "Les rampes et les bosses poussent la balle vers le bas tout le temps qu'elle roule dessus. En montée, il faut plus de force qu'on ne le croit, et la balle redescend si le coup est trop court. En descente, il en faut beaucoup moins. Quand une pente traverse votre ligne, visez du côté haut et laissez la pente ramener la balle vers le trou.",
        },
        {
          type: "p",
          text: "Sur GameLake, les flèches peintes sur une pente montrent dans quel sens elle pousse, et elles glissent lentement vers le bas.",
        },
      ],
    },
    {
      heading: "4. Le bon moment pour les moulins et les obstacles mobiles",
      blocks: [
        {
          type: "p",
          text: "Les ailes du moulin et les troncs qui bougent renvoient la balle s'ils sont sur son chemin quand elle arrive. Ne jouez pas dès que vous êtes prêt : regardez l'obstacle faire un tour, comptez le rythme, et jouez pour que la balle atteigne le passage juste après une aile ou le tronc. N'oubliez pas que la balle met un instant à y arriver.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "golf",
                hole: "e7",
                tick: 85,
                shots: [{ angle: 242.5, power: 87.5, tick: 0 }],
              },
              alt: "Un trou bordé de murets avec un tronc qui glisse au milieu. Une ligne vert citron en pointillés va du départ au muret de gauche, remonte derrière le tronc et entre dans le trou.",
              caption:
                "Par la bande du muret de gauche, la balle passe derrière le tronc et rentre.",
            },
            {
              diagram: {
                kind: "golf",
                hole: "e7",
                tick: 69,
                shots: [{ angle: 257, power: 87.5, tick: 0, tone: "bad" }],
              },
              alt: "Le même trou. Une ligne orange en pointillés va du départ jusqu'au tronc et revient vers le départ.",
              caption:
                "Tout droit au même moment : le tronc est sur le chemin et la renvoie.",
            },
          ],
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "golf",
                hole: "e8",
                tick: 72,
                rows: [2, 10],
                shots: [{ angle: 242, power: 72.5, tick: 0 }],
              },
              alt: "Un trou coupé par un mur de pierre avec l'axe d'un moulin au milieu et un passage de chaque côté. Une ligne vert citron en pointillés se glisse par le passage de gauche entre les ailes.",
              caption:
                "Au bon moment, la balle se glisse entre les ailes.",
            },
            {
              diagram: {
                kind: "golf",
                hole: "e8",
                tick: 67,
                rows: [2, 10],
                shots: [{ angle: 244, power: 47.5, tick: 0, tone: "bad" }],
              },
              alt: "Le même moulin. Une ligne orange en pointillés, plus douce, atteint le passage au moment où une aile descend, et la balle est renvoyée.",
              caption:
                "Plus lente, donc plus tard : une aile arrive d'abord et la renvoie.",
            },
          ],
        },
      ],
    },
    {
      heading: "5. Jouez la sécurité près de l'eau",
      blocks: [
        {
          type: "p",
          text: "L'eau vous coûte le coup et un coup de pénalité, et vous rejouez du même endroit. Quand la ligne vers le trou longe un bord ouvert, mieux vaut souvent jouer au milieu, en sécurité, et finir en deux que tout miser sur un seul coup. Gardez les coups audacieux pour les trous entourés de murets.",
        },
        {
          type: "p",
          text: "Sur les pontons étroits et les ponts de pierre, tout est question de visée : prenez le temps de bien aligner la flèche. Les butées, elles, renvoient la balle fort : ne jouez pas près d'elles, sauf si vous comptez vous en servir.",
        },
      ],
    },
    {
      heading: "6. Le sable : contournez-le ou tapez plus fort",
      blocks: [
        {
          type: "p",
          text: "Le sable arrête la balle très vite. Le traverser marche rarement : cherchez une ligne qui le contourne, souvent une bande sur un muret de côté. Si vous finissez quand même dans le sable, tapez nettement plus fort que d'habitude pour en sortir.",
        },
      ],
    },
    {
      heading: "7. Préparer un trou en un",
      blocks: [
        {
          type: "ul",
          items: [
            "**Choisissez vos trous.** Un trou en un est réaliste sur les trous courts avec une ligne dégagée ou une seule bande. Sur les longs trous avec de l'eau, visez le par.",
            "**Trouvez d'abord la ligne,** puis dosez la force. Imaginez la balle s'arrêter un peu après le trou.",
            "**Servez-vous du muret du fond.** Sur les trous avec un mur juste derrière le trou, une balle un peu trop rapide peut rebondir dessus et tomber quand même.",
            "**Refaites ce qui a marché.** Sur un parcours que vous rejouez (comme Facile, Moyen et Difficile sur GameLake), souvenez-vous du coup qui est rentré la dernière fois.",
          ],
        },
      ],
    },
    {
      heading: "8. Entraînez-vous avec Apprends-moi",
      blocks: [
        {
          type: "p",
          text: "Dans le [Mini-golf](/fr/jeux/mini-golf/) de GameLake, appuyez sur **Apprends-moi** : Hops la grenouille essaie des centaines de coups avec la vraie physique du jeu, garde ceux qui marchent encore si votre main tremble un peu, et trace la meilleure ligne et la bonne force sur le parcours. Il explique aussi pourquoi : « Faites rebondir la balle sur le mur de gauche, pour qu'elle revienne vers le trou. Cette ligne passe à côté du tronc. » Touchez **Jouer** pour jouer ce coup (sur les trous avec des troncs ou des moulins, Hops attend le moment prévu) et regardez ce qui se passe, puis essayez le suivant vous-même. Une partie avec Apprends-moi compte comme entraînement : elle ne compte ni pour votre record ni pour le classement.",
        },
        {
          type: "p",
          text: "Commencez en Facile, où une ligne en pointillés montre le début de chaque coup, puis passez en Moyen et en Difficile, et essayez le parcours Quotidien pour comparer votre score avec celui des autres. Vous découvrez le jeu ? Commencez par les [règles du mini-golf](/fr/guides/regles-du-mini-golf/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Quel est le secret du mini-golf ?",
      "Le contrôle de la vitesse. Une balle qui roule lentement tombe même si elle est un peu décalée, alors qu'une balle rapide saute le trou. Visez pour finir juste après le trou, et servez-vous des murets pour les bandes.",
    ],
    [
      "Comment jouer une bande au mini-golf ?",
      "Voyez le muret comme un miroir : la balle repart avec le même angle qu'à l'arrivée. Visez le point du mur qui renvoie la balle vers le trou, et ajoutez un peu de force pour chaque rebond.",
    ],
    [
      "Comment faire un trou en un au mini-golf ?",
      "Choisissez les trous courts avec une ligne dégagée ou une seule bande facile, trouvez d'abord la ligne, puis jouez juste assez fort pour que la balle s'arrête un peu après le trou. Un muret juste derrière le trou peut rattraper une balle un peu trop rapide.",
    ],
    [
      "Comment passer le moulin ?",
      "Regardez les ailes faire un tour, puis jouez pour que la balle atteigne le passage juste après le passage d'une aile. Sur GameLake, une aile renvoie seulement la balle, sans pénalité.",
    ],
    [
      "Faut-il taper fort au mini-golf ?",
      "En général, non. Les coups fermes servent en montée, pour sortir du sable ou pour les longues bandes, mais une balle trop rapide saute par-dessus le trou et peut finir dans l'eau.",
    ],
  ],
  related: ["how-to-play-mini-golf", "bubble-shooter-tips", "how-to-win-2048"],
};

export default article;
