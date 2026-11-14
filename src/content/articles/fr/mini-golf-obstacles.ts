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
          diagram: { kind: "lakegolf", course: "frost", hole: 1, shots: [{ angle: 90.125, power: 94.9 }] },
          alt: "Trou 1 du Pic Gelé, Premières traces, vu d'en haut : une longue piste enneigée qui descend du départ au trou, avec un accélérateur juste après le départ. Une ligne pointillée vert citron passe sur l'accélérateur, descend la piste et s'arrête à côté du trou.",
          caption: "Premières traces sur le Pic Gelé : la piste descend vers le trou, alors un coup qui semble trop doux prend de la vitesse en chemin.",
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
          diagram: { kind: "lakegolf", course: "neon", hole: 8 },
          alt: "Trou 8 de Ville Néon, Tourniquet, vu de dessus : deux murs traversent le terrain, chacun avec une porte au milieu où tourne une barre, et des bumpers de chaque côté. Le trou est après le second mur.",
          caption: "Tourniquet sur Ville Néon : une barre tourne dans chaque porte. Regardez-la faire un tour, puis jouez pour que la balle arrive à la porte juste après le passage d'un bras.",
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
          diagram: { kind: "lakegolf", course: "canyon", hole: 4, tick: 191, shots: [{ angle: 342, power: 95, tone: "bad", tick: 0 }] },
          alt: "Trou 4 des Mesas du Canyon, Passage des wagonnets, vu d'en haut : un quai de chargement côté départ avec une ouverture dans sa bordure, et deux wagonnets qui font l'aller-retour sur des rails au niveau du bas. Une ligne pointillée orange tombe du quai, rencontre un wagonnet sur la voie et repart en arrière.",
          caption: "Mauvais moment : le wagonnet arrive en même temps que la balle. Regardez passer les deux une fois, puis jouez dans l'ouverture.",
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
          diagram: { kind: "lakegolf", course: "canyon", hole: 2 },
          alt: "Trou 2 des Mesas du Canyon, Lacets, vu d'en haut : trois longs niveaux qui descendent en marches, avec des ouvertures dans les bordures aux extrémités alternées, et une bande de gravier brun au niveau du bas sur le chemin du trou.",
          caption: "Lacets : le gravier du niveau du bas est pile sur la ligne du trou. Contournez-le, ou jouez assez fort pour le traverser tout droit.",
        },
      ],
    },
    {
      heading: "6. Eau, chutes et ravins",
      blocks: [
        {
          type: "p",
          text: "Les dangers sont les seuls obstacles qui coûtent un coup. Dans le [Mini-golf](/fr/jeux/mini-golf/) de GameLake, une balle tombée dans une mare ou dans un ravin revient là où vous avez joué, avec un coup de plus. Les ravins des Mesas du Canyon n'ont pas de bordure : une balle qui dévie tombe tout simplement. Tomber sur un niveau plus bas, c'est différent : pas de pénalité, vous rejouez là où la balle s'arrête, ce qui peut être un raccourci ou un long détour.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: { kind: "lakegolf", course: "canyon", hole: 3, shots: [{ angle: 1, power: 100 }] },
              alt: "Trou 3 des Mesas du Canyon, Arches jumelles, vu de dessus : un ravin sombre au milieu du terrain avec un pont de planches par-dessus. Une ligne pointillée vert anis va tout droit du départ par le pont et s'arrête sur le gazon de l'autre côté.",
              caption: "Tout droit au milieu du pont : sans risque.",
            },
            {
              diagram: { kind: "lakegolf", course: "canyon", hole: 3, shots: [{ angle: 5, power: 100, tone: "bad" }] },
              alt: "Le même trou. Une ligne pointillée orange part du départ quelques degrés à côté, rate les planches et finit dans le ravin, où un anneau orange marque la balle.",
              caption: "Quelques degrés à côté : la balle rate les planches et tombe.",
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
          text: "Un tremplin envoie une balle rapide en l'air, au-dessus des vides, des murs et du sol lent. Une balle lente roule simplement dessus : le tremplin est donc un test de force. Trop doux et la balle retombe trop court, peut-être sur un niveau plus bas, loin du trou ; trop fort et elle peut dépasser l'endroit où atterrir.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: { kind: "lakegolf", course: "canyon", hole: 6, shots: [{ angle: 179.75, power: 90 }] },
              alt: "Trou 6 des Mesas du Canyon, Saut de mesa, vu d'en haut : un canyon coupe la mesa en deux, avec une étroite passerelle en planches au fond, et un accélérateur et un tremplin au bord côté départ. Une ligne vert citron passe sur l'accélérateur et le tremplin, survole le canyon en longs tirets et retombe de l'autre côté.",
              caption: "Pleine puissance sur l'accélérateur et le tremplin : la balle survole le canyon et retombe de l'autre côté.",
            },
            {
              diagram: { kind: "lakegolf", course: "canyon", hole: 6, shots: [{ angle: 179.75, power: 76, tone: "bad" }] },
              alt: "Le même trou. Une ligne orange prend le tremplin trop lentement, tombe court et plonge dans le canyon, marquée d'un anneau orange.",
              caption: "Trop doux : la balle tombe dans le canyon, et vous rejouez depuis le départ avec un coup de plus.",
            },
          ],
        },
        {
          type: "p",
          text: "Les accélérateurs devant un tremplin sont là pour aider : passez droit dessus vers la rampe. Si vous n'êtes pas sûr d'avoir la force, l'étroite passerelle qui traverse le canyon est toujours là.",
        },
      ],
    },
    {
      heading: "Essayez-les tous sur les Mesas du Canyon",
      blocks: [
        {
          type: "p",
          text: "Tous les obstacles de ce guide sont dans le [Mini-golf](/fr/jeux/mini-golf/) de GameLake, gratuit dans votre navigateur. Choisissez **Mesas du Canyon** pour 9 trous casse-tête sur des mesas de roche rouge à plusieurs niveaux, avec chutes, tremplins, nids-de-poule, tourniquets, wagonnets et bumpers ; Ville Néon pour les barres qui tournent, ou le Lac aux Nénuphars pour les moulins, les troncs creux et les mares. Appuyez sur **Apprends-moi** et Hops prépare un coup avec la vraie physique et le dessine sur le parcours.",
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
      "Dans la plupart des mini-golfs, une balle dans l'eau ou hors du parcours coûte un coup et vous rejouez depuis l'endroit où vous avez frappé. Sur les Mesas du Canyon de GameLake, c'est aussi le cas dans un ravin, mais tomber d'un bord sur un niveau plus bas ne coûte rien : vous rejouez là où la balle s'arrête.",
    ],
    [
      "Comment utiliser un tremplin au mini-golf ?",
      "Jouez franchement et bien droit vers le tremplin : seule une balle rapide décolle. Profitez de l'accélérateur placé devant et, si vous manquez de force, prenez le pont ou le long chemin.",
    ],
  ],
  related: ["how-to-play-mini-golf", "mini-golf-tips", "pinball-tips"],
};

export default article;
