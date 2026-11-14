import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "mini-golf-tips",
  slug: "astuces-mini-golf",
  game: "minigolf",
  title: "Astuces de mini-golf : comment progresser et gagner",
  seoTitle: "Astuces de mini-golf pour progresser | GameLake",
  description:
    "Des astuces de mini-golf pour baisser votre score : maîtrisez la vitesse, jouez les bandes, lisez les pentes, calez-vous sur les moulins et obstacles mobiles, utilisez bien les objets et jouez la sécurité près des nids-de-poule.",
  published: "2026-11-01",
  updated: "2026-11-15",
  answer:
    "Pour progresser au mini-golf, maîtrisez d'abord la **vitesse** : une balle qui arrive doucement tombe, une balle rapide accroche le bord et file. Servez-vous des **bandes** (la balle repart d'une bande à peu près avec l'angle d'arrivée), lisez les **pentes** avant de jouer, **calez-vous** sur les moulins et les obstacles mobiles, et jouez la **sécurité** loin des nids-de-poule et des bords ouverts. Deux putts valent mieux qu'une pénalité.",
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
              diagram: { kind: "lakegolf", course: "garden", hole: 2, shots: [{ angle: 89, power: 78 }] },
              alt: "Trou 2 du Parc des Haies, Porte du moulin, vu du dessus : une pelouse rayée avec une haie au milieu et une porte de moulin dedans, le départ en bas et le trou avec le drapeau rouge en haut. Une ligne pointillée vert citron va du départ, tout droit par la porte, jusque dans le trou.",
              caption: "Elle arrive doucement : la balle tombe.",
            },
            {
              diagram: { kind: "lakegolf", course: "garden", hole: 2, shots: [{ angle: 90, power: 95, tone: "bad" }] },
              alt: "Le même trou. Une ligne pointillée orange monte tout droit par la porte, passe sur le trou et s'arrête juste derrière, où un anneau orange marque la balle.",
              caption: "Un peu plus fort sur la même ligne : elle touche le bord du trou et file plus loin.",
            },
          ],
        },
        {
          type: "p",
          text: "Visez pour que la balle, si elle rate, s'arrête quelques longueurs de balle après le trou. Même le raté laisse alors un petit putt facile. C'est ce qu'on appelle **approcher** le putt, et c'est comme ça que les bons joueurs évitent les trois putts. La flèche ne montre que la direction et la force (vert, jaune, rouge), pas l'endroit où la balle s'arrête, alors travaillez tôt la sensation du tir.",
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
          diagram: { kind: "lakegolf", course: "garden", hole: 4, shots: [{ angle: 7.375, power: 64.9 }] },
          alt: "Trou 4 du Parc des Haies, Allée des tondeuses, vu du dessus : une pelouse traversée par deux haies percées chacune d'une ouverture au milieu, avec des tondeuses qui montent et descendent. Une ligne pointillée vert citron part du départ à gauche, rebondit en zigzag sur les bords bas et haut de la pelouse, passe les tondeuses et finit dans le trou à droite.",
          caption:
            "Trou 4, Allée des tondeuses : plutôt que de passer les tondeuses de face, ce putt rebondit en zigzag sur les bords de la pelouse et tombe dans le trou.",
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
          text: "Une colline tire la balle vers le bas tant qu'elle est dessus, et une balle ne reste jamais arrêtée dans une pente : si elle s'arrête à mi-montée, elle redescend. Jouer en montée demande plus de force qu'on ne croit, en descente beaucoup moins. Une colline prend de la vitesse en montée et la rend en descente : dosez pour tout le trajet, pas seulement la première montée. Le Pic Gelé est plein de collines.",
        },
        {
          type: "diagram",
          diagram: { kind: "lakegolf", course: "frost", hole: 5, shots: [{ angle: 5, power: 100 }, { angle: 5, power: 90, tone: "bad" }] },
          alt: "Trou 5 du Pic Gelé, Colline de l'igloo, vu du dessus : un champ de neige en bas avec des butoirs, une longue pente vers un plateau où un anneau d'igloo entoure le trou, porte tournée vers le départ, et une boule de neige qui traverse le plateau. Une ligne pointillée vert citron monte la pente et s'arrête sur le plateau devant l'igloo. Une ligne orange sur la même trajectoire cale dans la pente et redescend, finissant dans un anneau orange.",
          caption:
            "Trou 5, Colline de l'igloo. Le putt vert citron a assez de vitesse pour monter. L'orange est un peu trop doux : il monte, cale et redescend.",
        },
        {
          type: "p",
          text: "Les accélérateurs (les plaques orange à flèches) poussent la balle dans le sens des flèches. La glace du Pic Gelé ne freine presque pas la balle : jouez bien plus doux qu'il n'y paraît. Le sable, les massifs de fleurs, les congères et la gelée violette de Ville Néon arrêtent la balle très vite, alors cherchez une ligne qui les contourne.",
        },
      ],
    },
    {
      heading: "4. Le bon moment pour les moulins, tourniquets et obstacles mobiles",
      blocks: [
        {
          type: "p",
          text: "Les pales du moulin descendent devant le passage et renvoient la balle si elles sont en travers quand elle arrive. Ne jouez pas dès que vous êtes prêt : regardez les pales faire un tour et jouez pour que la balle atteigne le passage quand elles sont levées. N'oubliez pas que la balle met un moment à arriver : vous jouez avant que le passage s'ouvre, pas quand il s'ouvre.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: { kind: "lakegolf", course: "garden", hole: 2, tick: 90, shots: [{ angle: 89, power: 78, tick: 0 }] },
              alt: "Trou 2 du Parc des Haies vu du dessus : une haie au milieu avec une porte de moulin ouverte en son centre. Une ligne pointillée vert citron va du départ, tout droit par la porte, jusque dans le trou.",
              caption: "Au bon moment : les pales sont levées quand la balle arrive au passage, et elle file jusqu'au trou.",
            },
            {
              diagram: { kind: "lakegolf", course: "garden", hole: 2, tick: 293, shots: [{ angle: 89, power: 78, tick: 200, tone: "bad" }] },
              alt: "La même porte de moulin, fermée cette fois. Une ligne pointillée orange monte du départ jusqu'à la porte puis redescend sur la pelouse, finissant dans un anneau orange un peu au-dessus du départ.",
              caption: "Le même putt joué un instant plus tard : les ailes sont baissées quand la balle arrive et la renvoient.",
            },
          ],
        },
        {
          type: "p",
          text: "Les tourniquets tournent à vitesse constante, et les tondeuses, wagonnets, barres laser, boules de neige et bonshommes de neige font des allers-retours sur un trajet fixe : regardez-en un faire l'aller-retour, puis jouez pour que la balle passe juste après son départ. Un choc ne coûte aucune pénalité, seulement le coup.",
        },
      ],
    },
    {
      heading: "5. Jouez la sécurité près des nids-de-poule et des bords",
      blocks: [
        {
          type: "p",
          text: "Un nid-de-poule vous coûte le putt et un coup de pénalité, et vous rejouez du même endroit ; pareil pour une balle qui s'envole hors du parcours. Quand la ligne vers le trou longe un nid-de-poule ou un bord ouvert, mieux vaut souvent jouer du côté sûr et en faire deux que de tout miser sur un. Les passerelles étroites demandent de la précision : alignez bien avant de lâcher. Les ouvertures dans la bordure d'une marche, c'est autre chose : descendre au niveau du dessous ne coûte rien et c'est souvent le raccourci.",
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
            "**Balle fantôme :** traverse butoirs, moulins et obstacles mobiles pendant un putt. Gardez-la pour Porte du moulin, Allée des tondeuses ou un trou plein de boules de neige, où elle supprime tout souci de timing.",
            "**Trou aimant :** le trou attire la balle de plus loin. Idéal pour les longs putts que vous ne feriez sinon qu'approcher.",
            "**Balle collante :** elle s'arrête plus tôt. Utilisez-la sur la glace du Pic Gelé ou pour un putt en descente, où une balle trop rapide glisse plus loin ou s'échappe.",
            "**Mulligan :** rejouez votre dernier putt. Gardez-le pour le putt tombé dans un nid-de-poule ou parti beaucoup trop loin.",
          ],
        },
      ],
    },
    {
      heading: "7. Regardez avant de jouer",
      blocks: [
        {
          type: "p",
          text: "Chaque trou s'ouvre sur une vue d'ensemble : profitez de ces secondes pour repérer les nids-de-poule, les ouvertures dans les bordures, les pentes et la meilleure ligne. Puis faites glisser loin de votre balle pour tourner la caméra, et pincez ou utilisez la molette pour zoomer sur un passage étroit. Appuyez sur 🔭 pour regarder plus loin sur le parcours et sur ⟲ pour revenir à votre balle. Voir un virage de côté révèle souvent une bande qu'on ne voit pas depuis derrière la balle.",
        },
      ],
    },
    {
      heading: "8. Préparer un trou en un",
      blocks: [
        {
          type: "ul",
          items: [
            "**Choisissez vos trous.** Le trou en un est réaliste sur les trous à ligne dégagée, comme Porte du moulin quand la porte est ouverte ou Saut de mesa par le tremplin. Sur les trous pleins d'obstacles mobiles, visez le par.",
            "**Trouvez d'abord la ligne,** puis dosez la force. Imaginez la balle s'arrêter un peu après le trou.",
            "**Utilisez les bandes.** Un rebond sur une bande ou une haie peut transformer un deux en un, comme sur l'Allée des tondeuses.",
            "**Répétez ce qui a marché.** Chaque parcours est le même à chaque partie, alors souvenez-vous du putt qui est entré la dernière fois (et du moment où vous l'avez joué).",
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
          text: "Commencez en Facile, passez ensuite en Moyen puis Difficile, essayez les quatre parcours et jouez le Quotidien pour comparer votre score avec celui de tout le monde. Vous débutez ? Commencez par les [règles du mini-golf](/fr/guides/regles-du-mini-golf/).",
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
      "En général non. Les putts appuyés servent en montée, pour sortir du sable ou pour les longues bandes, mais une balle trop rapide dépasse le trou et peut tomber dans un nid-de-poule ou s'envoler par un bord.",
    ],
  ],
  related: ["how-to-play-mini-golf", "bubble-shooter-tips", "how-to-win-2048"],
};

export default article;
