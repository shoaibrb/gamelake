import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "mini-golf-obstacles",
  slug: "obstacles-mini-golf",
  game: "minigolf",
  title: "Obstacles de mini-golf : tous les types et comment les passer",
  seoTitle: "Obstacles de mini-golf et comment passer chacun | GameLake",
  description:
    "Tous les obstacles de mini-golf et comment les passer : pentes, bumpers, moulins, tourniquets, wagonnets, sable, gravier, eau, ravins, ponts et tremplins.",
  published: "2026-11-14",
  updated: "2026-11-14",
  answer:
    "Les obstacles de mini-golf se rangent en quelques familles : les **pentes et rampes** qui accélèrent ou freinent la balle, les **bumpers et murs** qui la font rebondir, ce qui **tourne** comme les moulins et les tourniquets, ce qui **bouge** comme les troncs et les wagonnets, le **sol lent** comme le sable et le gravier, et les **dangers** comme l'eau et les ravins, qui coûtent un coup. Chacun a une réponse simple : observez d'abord, puis choisissez votre force.",
  sections: [
    {
      heading: "1. Pentes, bosses et rampes",
      blocks: [
        {
          type: "p",
          text: "La pente est l'obstacle le plus courant et le plus facile à mal juger. En montée la balle perd de la vitesse, en descente elle en gagne, et elle ne s'arrête jamais sur une pente : un coup qui s'arrête à mi-montée redescend jusqu'en bas. Un bol qui descend vers le trou fait l'inverse et attire tout vers lui.",
        },
        {
          type: "diagram",
          diagram: { kind: "lakegolf", course: "canyon", hole: 13, crop: [-2, 36], shots: [{ angle: 94, power: 88 }] },
          alt: "Le trou 13 des Mesas du Canyon, Le bol, vu de dessus : un large terrain vert bordé de grès, des flèches montrant le sol qui descend vers le milieu, un pilier de roche rond à gauche du centre et de petits bumpers rouges autour du trou. Une ligne pointillée vert citron part du départ en bas, passe sur un accélérateur, longe la gauche de la roche et tourne jusqu'au trou.",
          caption: "Le bol des Mesas du Canyon : le terrain descend vers le trou, il suffit que la balle atteigne le creux.",
        },
        {
          type: "tip",
          text: "Jouez plus fort que vous ne le pensez en montée et plus doucement en descente. Si une rampe monte vers un terrain plus haut, assurez-vous que la balle arrive en haut : si elle cale sur la rampe, elle revient à vos pieds.",
        },
      ],
    },
    {
      heading: "2. Bumpers, plots et murs",
      blocks: [
        {
          type: "p",
          text: "Les murs et les bandes renvoient la balle à peu près avec l'angle d'arrivée, comme un miroir, ce qui les rend utiles pour les coups en bande dans les virages. Les bumpers sont différents : ils relancent la balle plus vite qu'elle n'est arrivée, si bien qu'un coup doux près d'un bumper peut repartir de l'autre côté.",
        },
        {
          type: "ul",
          items: [
            "**Bandes :** visez le point qui renvoie la balle vers le trou, et ajoutez un peu de force pour chaque rebond.",
            "**Bumpers :** gardez vos distances sauf si vous voulez la relance, et ne jouez jamais fort droit dessus.",
            "**Murs en travers du terrain :** trouvez l'ouverture et passez par là ; un zigzag de murs, c'est souvent deux ou trois coups faciles plutôt qu'un difficile.",
          ],
        },
      ],
    },
    {
      heading: "3. Moulins et tourniquets",
      blocks: [
        {
          type: "p",
          text: "Les obstacles qui tournent bloquent le passage une partie du temps. Les ailes d'un moulin ferment son tunnel de temps en temps ; les bras d'un tourniquet balaient un cercle et frappent la balle, plus fort au bout qu'au centre.",
        },
        {
          type: "diagram",
          diagram: { kind: "lakegolf", course: "canyon", hole: 6, crop: [12, 44] },
          alt: "Le trou 6 des Mesas du Canyon, Roue de chariot, vu de dessus : une roue en bois à quatre rayons tourne au milieu du terrain devant le trou, avec une roche de chaque côté et quatre petits bumpers rouges.",
          caption: "Roue de chariot : quatre rayons tournent devant le trou. Regardez un tour, puis jouez pour que la balle arrive à la roue juste après le passage d'un rayon.",
        },
        {
          type: "p",
          text: "Regardez l'obstacle faire un tour complet avant de jouer. La balle met un moment à arriver, alors partez un peu avant que le passage s'ouvre. S'il existe un chemin pour le contourner, comme le gazon libre à côté d'un tourniquet, c'est souvent le choix le plus sûr.",
        },
      ],
    },
    {
      heading: "4. Obstacles mobiles",
      blocks: [
        {
          type: "p",
          text: "Troncs qui glissent, wagonnets, virevoltants et rochers qui dévalent traversent le terrain sur un trajet fixe et à un rythme fixe. Ils ne coûtent pas de coup, mais s'ils touchent la balle, ils la sortent de sa ligne, parfois très loin.",
        },
        {
          type: "diagram",
          diagram: { kind: "lakegolf", course: "canyon", hole: 12, crop: [-2, 32], tick: 515, shots: [{ angle: 89, power: 86, tick: 0, tone: "bad" }] },
          alt: "Le trou 12 des Mesas du Canyon, Wagonnet de mine, vu de dessus : deux wagonnets sur rails traversent le terrain d'un côté à l'autre. Une ligne pointillée orange monte tout droit depuis le départ et rencontre le wagonnet du fond au moment où il traverse la ligne.",
          caption: "Mauvais moment : le deuxième wagonnet arrive en même temps que la balle. Jouer une seconde plus tôt ou plus tard la fait passer.",
        },
        {
          type: "p",
          text: "L'astuce est la même que pour un moulin, mais de côté : regardez où sera l'obstacle quand votre balle arrivera, pas où il est maintenant. Si deux obstacles passent à des vitesses différentes, calez-vous sur celui du fond et laissez passer d'abord le plus proche.",
        },
      ],
    },
    {
      heading: "5. Sable, gravier et autres sols lents",
      blocks: [
        {
          type: "p",
          text: "Le sable arrête vite la balle et le gravier la freine beaucoup. Les deux peuvent transformer un bon coup en coup trop court : contournez-les, ou jouez assez fort pour les traverser. N'essayez jamais d'arrêter la balle juste avant un bunker : si elle va un peu trop loin, elle reste dans le sable et le coup suivant demande beaucoup de force.",
        },
        {
          type: "diagram",
          diagram: { kind: "lakegolf", course: "canyon", hole: 8, crop: [-2, 30], shots: [{ angle: 86, power: 100 }] },
          alt: "Le trou 8 des Mesas du Canyon, Rivière à sec, vu de dessus : deux bandes de gravier brun traversent le terrain vert en biais. Une ligne pointillée vert citron part du départ, monte un petit tremplin en bois et vole au-dessus de la première bande de gravier pour retomber sur le gazon derrière.",
          caption: "Rivière à sec : le tremplin près du départ fait voler un coup à pleine puissance au-dessus du premier lit de gravier.",
        },
      ],
    },
    {
      heading: "6. Eau, chutes et ravins",
      blocks: [
        {
          type: "p",
          text: "Les dangers sont les seuls obstacles qui coûtent un coup. Dans le [Mini-golf](/fr/jeux/mini-golf/) de GameLake, une balle tombée dans une mare ou dans un ravin revient là où vous avez joué, avec un coup de plus. Les ravins des Mesas du Canyon n'ont pas de bordure : une balle qui dévie tombe tout simplement.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: { kind: "lakegolf", course: "canyon", hole: 3, crop: [8, 34], shots: [{ from: [-2, 12], angle: 90, power: 100 }] },
              alt: "Le trou 3 des Mesas du Canyon, Pont de corde, vu de dessus : un ravin sombre traverse le terrain avec un pont de planches au-dessus, un passage de gazon à l'extrémité droite et un tremplin avant. Une ligne pointillée vert citron monte tout droit sur le pont et s'arrête sur le gazon de l'autre côté.",
              caption: "Bien droit au milieu du pont : sans risque.",
            },
            {
              diagram: { kind: "lakegolf", course: "canyon", hole: 3, crop: [8, 34], shots: [{ from: [-2, 12], angle: 84, power: 100, tone: "bad" }] },
              alt: "Le même trou. Une ligne pointillée orange part du même endroit un peu vers la droite, rate le bord du pont et finit dans le ravin, où un anneau orange marque la balle.",
              caption: "Quelques degrés de trop : la balle rate les planches et tombe.",
            },
          ],
        },
        {
          type: "tip",
          text: "Sur un pont étroit, c'est la visée qui compte, pas la force. Alignez bien le coup avec les planches avant de lâcher et, si la ligne est risquée, deux coups sûrs autour du danger valent mieux qu'un seul qui finit en pénalité.",
        },
      ],
    },
    {
      heading: "7. Tremplins",
      blocks: [
        {
          type: "p",
          text: "Un tremplin envoie une balle rapide en l'air, au-dessus des chutes, des murs et du sol lent. Une balle lente roule simplement dessus : le tremplin est donc un test de force. Trop doux et la balle retombe trop court, peut-être dans le ravin que vous vouliez survoler ; trop fort et elle peut dépasser l'endroit où atterrir.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: { kind: "lakegolf", course: "canyon", hole: 16, crop: [-2, 34], shots: [{ angle: 77, power: 92 }] },
              alt: "Le trou 16 des Mesas du Canyon, Deux ponts, vu de dessus : deux ravins sombres traversent le terrain, chacun avec un pont de planches, et près du départ se trouve un tremplin précédé d'un accélérateur. Une ligne pointillée vert citron passe sur l'accélérateur, monte le tremplin, survole le premier ravin et continue en roulant sur le second pont.",
              caption: "Franchement sur l'accélérateur puis le tremplin : la balle franchit le premier ravin et continue sur le second pont.",
            },
            {
              diagram: { kind: "lakegolf", course: "canyon", hole: 16, crop: [-2, 34], shots: [{ angle: 73, power: 60, tone: "bad" }] },
              alt: "Le même trou. Une ligne pointillée orange prend le tremplin trop lentement et finit dans le premier ravin, marquée d'un anneau orange.",
              caption: "Trop doux : la balle décolle, mais retombe dans le ravin.",
            },
          ],
        },
        {
          type: "p",
          text: "Les accélérateurs devant un tremplin sont là pour aider : passez droit dessus vers la rampe. Si vous n'êtes pas sûr d'avoir la force, le pont est toujours là.",
        },
      ],
    },
    {
      heading: "Essayez-les tous sur les Mesas du Canyon",
      blocks: [
        {
          type: "p",
          text: "Tous les obstacles de ce guide sont dans le [Mini-golf](/fr/jeux/mini-golf/) de GameLake, gratuit dans votre navigateur. Choisissez **Mesas du Canyon** sous le jeu pour 18 grands trous sur des mesas de roche rouge avec tremplins, ravins, ponts de corde, wagonnets et rochers, ou le Lac aux Nénuphars pour les moulins, les troncs creux et les mares. Appuyez sur **Apprends-moi** et Hops prépare un coup avec la vraie physique et le dessine sur le parcours.",
        },
        {
          type: "p",
          text: "Vous débutez ? Commencez par les [règles du mini-golf](/fr/guides/regles-du-mini-golf/), puis progressez avec nos [astuces de mini-golf](/fr/guides/astuces-mini-golf/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Comment s'appellent les obstacles de mini-golf ?",
      "Les plus courants sont les pentes ou bosses, les rampes, les bumpers, les murs, les moulins, les tourniquets, les tunnels, les ponts, les obstacles mobiles comme les troncs qui glissent, les bunkers de sable et les obstacles d'eau. Les grands parcours y ajoutent des tremplins et des ravins.",
    ],
    [
      "Quel est l'obstacle de mini-golf le plus difficile ?",
      "En général, un danger qui coûte un coup, comme l'eau ou une chute sans bordure, sur une ligne étroite. Les obstacles de timing comme les moulins semblent difficiles au début, mais deviennent faciles quand on regarde un tour avant de jouer.",
    ],
    [
      "Comment passer un moulin ou un tourniquet au mini-golf ?",
      "Regardez-le faire un tour, puis jouez pour que la balle arrive juste quand le passage s'ouvre ou juste après le passage d'un bras. La balle met un moment à arriver, alors partez un peu en avance.",
    ],
    [
      "Que se passe-t-il si la balle sort du parcours ?",
      "Dans la plupart des mini-golfs, une balle dans l'eau ou hors du parcours coûte un coup et vous rejouez depuis l'endroit où vous avez frappé. Sur les Mesas du Canyon de GameLake, c'est aussi ce qui se passe quand la balle tombe dans un ravin.",
    ],
    [
      "Comment utiliser un tremplin au mini-golf ?",
      "Jouez franchement et bien droit vers le tremplin : seule une balle rapide décolle. Profitez de l'accélérateur placé devant et, si vous manquez de force, prenez le pont ou le long chemin.",
    ],
  ],
  related: ["how-to-play-mini-golf", "mini-golf-tips", "pinball-tips"],
};

export default article;
