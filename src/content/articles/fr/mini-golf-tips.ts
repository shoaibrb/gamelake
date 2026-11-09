import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "mini-golf-tips",
  slug: "astuces-mini-golf",
  game: "minigolf",
  title: "Astuces de mini-golf : comment progresser et gagner",
  seoTitle: "Astuces de mini-golf pour progresser | GameLake",
  description:
    "Des astuces de mini-golf pour baisser votre score : dosez la vitesse, jouez les bandes, lisez les pentes, passez les moulins et utilisez bien vos objets.",
  published: "2026-11-01",
  updated: "2026-11-09",
  answer:
    "Pour progresser au mini-golf, maîtrisez d'abord la **vitesse** : une balle qui arrive doucement tombe dans le trou, une balle rapide touche le bord et file plus loin. Servez-vous des **bordures** pour jouer les bandes (la balle repart à peu près avec le même angle qu'à l'arrivée), lisez les **pentes** avant de jouer, attendez le bon **moment** pour les moulins et les troncs qui glissent, et jouez la **sécurité** loin de l'eau. Deux coups valent toujours mieux qu'un plouf.",
  sections: [
    {
      heading: "1. La vitesse d'abord, la visée ensuite",
      blocks: [
        {
          type: "p",
          text: "La plupart des coups se perdent à cause de la vitesse, pas de la direction. Le trou n'attrape qu'une balle qui roule lentement, et plus elle est lente, plus elle peut utiliser le trou : un putt doux un peu décalé peut encore tomber, alors qu'un putt rapide bien centré peut toucher le bord et continuer.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: { kind: "lakegolf", hole: 1, shots: [{ angle: 90, power: 82 }] },
              alt: "Le trou 1 du Lac aux Nénuphars vu du dessus : une piste verte toute droite bordée de crème au-dessus de l'eau bleue, le départ en bas et le trou au drapeau rouge près du haut. Une ligne pointillée vert citron monte tout droit du départ jusque dans le trou.",
              caption: "Elle arrive doucement : la balle tombe.",
            },
            {
              diagram: { kind: "lakegolf", hole: 1, shots: [{ angle: 90, power: 96, tone: "bad" }] },
              alt: "Le même trou. Une ligne pointillée orange monte tout droit par-dessus le trou et s'arrête au-delà, près de la bordure du haut, où un anneau orange marque la balle.",
              caption: "Un peu plus fort sur la même ligne : elle touche le bord du trou et file plus loin.",
            },
          ],
        },
        {
          type: "p",
          text: "Visez pour que la balle, si elle rate, s'arrête quelques longueurs de balle après le trou. Même le raté laisse alors un petit putt facile. C'est ce qu'on appelle **approcher** le putt, et c'est comme ça que les bons joueurs évitent les trois putts. En Facile, le long guide en pointillés montre où la balle va rouler ; en Moyen il est court, et en Difficile c'est à vous de juger, alors travaillez tôt la sensation du tir.",
        },
      ],
    },
    {
      heading: "2. Jouez les bandes",
      blocks: [
        {
          type: "p",
          text: "Quand le trou est après un virage ou caché derrière quelque chose, n'essayez pas de vous faufiler. Servez-vous de la bordure comme d'un miroir : la balle repart à peu près avec le même angle qu'à l'arrivée. Choisissez le point de la bordure qui renvoie la balle vers le trou, visez-le et laissez la bordure faire le virage.",
        },
        {
          type: "diagram",
          diagram: { kind: "lakegolf", hole: 15, shots: [{ angle: 74, power: 64 }] },
          alt: "Le trou 15 du Lac aux Nénuphars vu du dessus : une piste étroite part du départ et s'ouvre sur un large green rond, avec des chevrons montrant des pentes qui descendent vers un creux où se trouve le trou, et une tache de sable à droite. Une ligne pointillée vert citron part vers la droite, frôle la bordure droite juste avant que la piste ne s'élargisse, puis revient en courbe jusque dans le trou.",
          caption:
            "Trou 15, La vallée : visez le côté droit. La balle frôle la bordure droite juste avant que la piste ne s'ouvre, et la pente vers le creux l'emmène dans le trou.",
        },
        {
          type: "tip",
          text: "Chaque rebond fait perdre un peu de vitesse à la balle : une bande demande donc un peu plus de force qu'un putt droit de même longueur. Les butoirs, eux, renvoient la balle avec de la vitesse en plus : ne jouez près d'eux que si vous comptez vous en servir.",
        },
      ],
    },
    {
      heading: "3. Lisez la pente avant de jouer",
      blocks: [
        {
          type: "p",
          text: "Les collines tirent la balle vers le bas tout le temps qu'elle est dessus, et sur le Lac aux Nénuphars une balle ne s'arrête jamais dans une pente : si elle s'arrête à mi-montée, elle redescend. En montée, il faut plus de force qu'on ne croit ; en descente, beaucoup moins. La colline prend de la vitesse à la montée et la rend à la descente : dosez la force pour tout le trajet, pas seulement pour la première montée.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "lakegolf",
            hole: 5,
            shots: [
              { angle: 90, power: 82 },
              { angle: 90, power: 60, tone: "bad" },
            ],
          },
          alt: "Le trou 5 du Lac aux Nénuphars vu du dessus : une piste droite avec une bosse au milieu, marquée par des chevrons qui pointent vers le haut de chaque côté. Une ligne pointillée vert citron part du départ, passe la bosse et entre dans le trou en haut. Une ligne pointillée orange sur la même ligne se termine par un anneau au pied de la bosse, juste avant la première pente.",
          caption:
            "Trou 5, Petite colline. Le putt vert a assez de vitesse pour passer la bosse et tomber. L'orange est trop doux : il monte, cale et redescend jusqu'en bas.",
        },
        {
          type: "p",
          text: "Les accélérateurs (les plaques orange avec des flèches) poussent la balle dans le sens des flèches, et au trou 10 ils la montent jusqu'à un green surélevé. Les planches mouillées du trou 14, Ponton glissant, la freinent à peine : jouez beaucoup plus doucement qu'il n'y paraît. Et le sable arrête la balle très vite, alors cherchez une ligne qui le contourne.",
        },
      ],
    },
    {
      heading: "4. Le bon moment pour les moulins et les troncs",
      blocks: [
        {
          type: "p",
          text: "Les pales du moulin descendent devant le passage et renvoient la balle si elles sont en travers quand elle arrive. Ne jouez pas dès que vous êtes prêt : regardez les pales faire un tour et jouez pour que la balle atteigne le passage quand elles sont levées. N'oubliez pas que la balle met un moment à arriver : vous jouez avant que le passage s'ouvre, pas quand il s'ouvre.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: { kind: "lakegolf", hole: 7, tick: 126, shots: [{ angle: 90, power: 92, tick: 0 }] },
              alt: "Le trou 7 du Lac aux Nénuphars vu du dessus : une piste droite avec le corps rouge d'un moulin en travers au milieu et un passage ouvert au centre. Une ligne pointillée vert citron va tout droit du départ, passe le passage et entre dans le trou.",
              caption: "Au bon moment : les pales sont levées quand la balle arrive au passage, et elle file jusqu'au trou.",
            },
            {
              diagram: { kind: "lakegolf", hole: 7, tick: 277, shots: [{ angle: 90, power: 92, tick: 150, tone: "bad" }] },
              alt: "Le même moulin, avec cette fois une pale blanche en travers du passage. Une ligne pointillée orange monte du départ jusqu'à la pale et redescend la piste, pour finir dans un anneau orange au tiers de la montée.",
              caption: "Le même putt, un peu plus d'une seconde plus tard : une pale est baissée quand la balle arrive et la renvoie.",
            },
          ],
        },
        {
          type: "p",
          text: "Au trou 13, Moulins jumeaux, deux moulins tournent en décalé : passez proprement le premier, puis calez le second depuis l'endroit où la balle s'arrête. Au trou 16, Troncs roulants, deux troncs glissent en travers de la piste : regardez-en un faire l'aller-retour, puis jouez pour que la balle passe juste après que le tronc s'est écarté. Être renvoyé ne coûte aucune pénalité, seulement le coup.",
        },
      ],
    },
    {
      heading: "5. Jouez la sécurité près de l'eau",
      blocks: [
        {
          type: "p",
          text: "Une mare vous coûte le putt et un coup de pénalité, et vous rejouez du même endroit. Quand la ligne vers le trou passe près d'une mare, mieux vaut souvent jouer du côté sûr du green et finir en deux que tenter le coup en un. Sur les ponts étroits, tout est dans la visée : prenez le temps de bien aligner votre tir avant de lâcher.",
        },
      ],
    },
    {
      heading: "6. Utilisez vos objets au bon moment",
      blocks: [
        {
          type: "p",
          text: "Passez dans une caisse ? pour gagner un objet. Votre sac en contient trois, alors servez-vous-en au lieu de les garder pour toujours. Touchez un objet pour l'activer pour le putt suivant.",
        },
        {
          type: "ul",
          items: [
            "**Balle fantôme :** traverse butoirs, moulins et troncs pendant un putt. Gardez-la pour Moulins jumeaux, Troncs roulants ou le moulin du dernier trou, où elle supprime le problème du timing.",
            "**Trou aimant :** le trou attire la balle de plus loin. Idéal pour les longs putts que vous ne feriez sinon qu'approcher.",
            "**Balle collante :** les pentes ne la font pas bouger et elle s'arrête plus vite. Utilisez-la sur La vallée ou Le long chemin, où une balle trop longue redescend.",
            "**Mulligan :** rejouez votre dernier putt. Gardez-le pour le putt qui a fini dans l'eau ou beaucoup trop loin.",
          ],
        },
      ],
    },
    {
      heading: "7. Regardez avant de jouer",
      blocks: [
        {
          type: "p",
          text: "Chaque trou commence par une vue d'ensemble : profitez de ces secondes pour repérer les mares, les pentes et la meilleure ligne. Ensuite, glissez n'importe où loin de votre balle pour tourner la caméra, et pincez ou utilisez la molette pour zoomer sur un passage étroit. Touchez 🔭 pour regarder plus loin et ⟲ pour revenir à votre balle. Voir un virage de côté révèle souvent une bande qu'on ne voit pas depuis derrière la balle.",
        },
      ],
    },
    {
      heading: "8. Préparer un trou en un",
      blocks: [
        {
          type: "ul",
          items: [
            "**Choisissez vos trous.** Le trou en un est réaliste sur les trous courts et droits comme Premier putt, Pont de planches et Petite colline. Sur les trous avec des mares ou des moulins, jouez le par.",
            "**Trouvez d'abord la ligne,** puis dosez la force. Imaginez la balle s'arrêter un peu après le trou.",
            "**Servez-vous des bordures.** Une seule bande peut transformer un deux en un, comme sur La vallée.",
            "**Refaites ce qui a marché.** Le Lac aux Nénuphars est le même à chaque partie : souvenez-vous du putt qui est entré la dernière fois.",
          ],
        },
      ],
    },
    {
      heading: "9. Entraînez-vous avec Apprends-moi",
      blocks: [
        {
          type: "p",
          text: "Dans le [Mini-golf](/fr/jeux/mini-golf/) de GameLake, appuyez sur **Apprends-moi** : Hops la tortue prépare un putt avec la vraie physique du jeu, trace la ligne sur le parcours et explique pourquoi elle marche, par exemple que la colline prend de la vitesse à la montée et la rend à la descente, ou quand jouer pour que la balle arrive au moulin passage ouvert. Touchez **Jouer le coup de Hops** pour le jouer et regardez ce qui se passe, puis essayez le suivant vous-même. Une partie où Apprends-moi a aidé compte comme entraînement : elle ne compte pas pour votre record.",
        },
        {
          type: "p",
          text: "Commencez en Facile, où un long guide en pointillés montre où roulera chaque putt, puis passez en Moyen et en Difficile, et essayez le Quotidien pour comparer votre score avec celui des autres. Vous découvrez le jeu ? Commencez par les [règles du mini-golf](/fr/guides/regles-du-mini-golf/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Quel est le secret du mini-golf ?",
      "Maîtriser la vitesse. Une balle qui roule lentement tombe même un peu décalée, alors qu'une balle rapide touche le bord du trou et file plus loin. Visez pour finir juste après le trou, et jouez les bandes.",
    ],
    [
      "Comment jouer une bande au mini-golf ?",
      "Voyez la bordure comme un miroir : la balle repart à peu près avec le même angle qu'à l'arrivée. Visez le point de la bordure qui renvoie la balle vers le trou, et ajoutez un peu de force pour chaque rebond.",
    ],
    [
      "Comment faire un trou en un au mini-golf ?",
      "Choisissez des trous courts avec une ligne dégagée ou une seule bande facile, trouvez d'abord la ligne, puis jouez juste assez fort pour que la balle s'arrête un peu après le trou.",
    ],
    [
      "Comment passer le moulin ?",
      "Regardez les pales faire un tour, puis jouez pour que la balle atteigne le passage quand elles sont levées. La balle met un moment à arriver : jouez donc un peu avant que le passage s'ouvre. Sur GameLake, une pale ne fait que renvoyer la balle, sans pénalité, et une Balle fantôme passe tout droit.",
    ],
    [
      "Faut-il taper fort au mini-golf ?",
      "En général, non. Les putts appuyés servent en montée, pour sortir du sable ou pour les longues bandes, mais une balle trop rapide dépasse le trou et peut finir dans l'eau.",
    ],
  ],
  related: ["how-to-play-mini-golf", "bubble-shooter-tips", "how-to-win-2048"],
};

export default article;
