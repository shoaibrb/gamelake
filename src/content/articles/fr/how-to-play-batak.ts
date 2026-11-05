import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-batak",
  slug: "regles-batak",
  game: "batak",
  title: "Règles du Batak : comment jouer au Batak aux enchères",
  seoTitle: "Règles du Batak : enchères et jeu en équipe | GameLake",
  description:
    "Règles du Batak : la donne, les enchères (ihale), choisir l'atout, fournir et monter, ouvrir l'atout, compter les points, chuter et le Batak en équipe.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Le Batak est un jeu de plis turc pour **quatre joueurs** avec un jeu de 52 cartes. Après la donne (13 cartes chacun) viennent les **enchères** : chaque joueur annonce combien de plis il fera, au moins 4. Le plus offrant **choisit l'atout** et entame. Vous devez **fournir et monter** si vous le pouvez ; sans la couleur, vous devez **couper**. Chaque pli vaut 1 point. Le preneur qui réussit son contrat marque ses plis ; s'il n'y arrive pas, il **perd son enchère** (en turc, batar : il chute).",
  sections: [
    {
      heading: "Joueurs et cartes",
      blocks: [
        {
          type: "p",
          text: "Le Batak se joue avec un **jeu classique de 52 cartes** (l'as est la plus forte) et **quatre joueurs**. Au **Batak aux enchères** (ihaleli batak), chacun joue pour soi ; au **Batak en équipe** (eşli batak), les joueurs assis face à face sont partenaires. On joue vers la **droite** (dans le sens inverse des aiguilles d'une montre), comme d'habitude en Turquie.",
        },
        {
          type: "p",
          text: "Vous pouvez essayer toutes les règles ci-dessous sur [le Batak de GameLake](/fr/jeux/batak/), contre Hops la grenouille et ses amis de la mare, Shelly et Pip.",
        },
      ],
    },
    {
      heading: "La donne",
      blocks: [
        {
          type: "p",
          text: "Mélangez et distribuez les 52 cartes pour que chaque joueur en ait **13**. La donne passe à droite après chaque manche.",
        },
      ],
    },
    {
      heading: "Les enchères (ihale)",
      blocks: [
        {
          type: "p",
          text: "En commençant par le joueur à droite du donneur, chacun **annonce** un nombre de plis ou **passe**. Chaque annonce doit être **plus haute que la précédente**. L'enchère minimale est **4** (7 au Batak en équipe) et la maximale 13. Un joueur qui passe ne participe plus aux enchères de cette manche.",
        },
        {
          type: "ul",
          items: [
            "Les enchères s'arrêtent quand tous les autres ont passé (ou que quelqu'un annonce 13).",
            "Si les trois premiers joueurs passent, **le donneur doit prendre** au minimum ou plus.",
            "Celui qui remporte les enchères est le **preneur** (ihaleyi alan).",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "hearts",
            seats: "spades",
            tags: ["5", "passe", "6", "passe"],
            hand: ["As", "Ks", "Qs", "9s", "6s", "4s", "Ah", "Jh", "5h", "Kd", "8d", "3c", "2c"],
            ring: ["As", "Ks", "Qs", "Ah", "Kd"],
          },
          alt: "La table avec les annonces : vous 5, Pip passe, Hops 6, Shelly passe. Votre main : as, roi, dame, 9, 6 et 4 de pique ; as, valet et 5 de cœur ; roi et 8 de carreau ; 3 et 2 de trèfle. Les gros piques, l'as de cœur et le roi de carreau sont cerclés de vert anis.",
          caption: "Six piques dont les trois plus forts : une belle main avec pique à l'atout. Hops a annoncé 6 ; vous pouvez monter à 7 ou passer.",
        },
      ],
    },
    {
      heading: "Choisir l'atout (koz)",
      blocks: [
        {
          type: "p",
          text: "Le preneur choisit la **couleur d'atout** (koz) et **entame le premier pli**. Choisissez la couleur où vous avez le plus de cartes, et les plus fortes : l'atout remporte tout pli où il est joué.",
        },
      ],
    },
    {
      heading: "Jouer les plis",
      blocks: [
        {
          type: "p",
          text: "Le Batak a des règles plus strictes que la plupart des jeux de plis :",
        },
        {
          type: "ol",
          items: [
            "**Fournissez.** Si vous avez une carte de la couleur demandée, vous devez la jouer.",
            "**Montez si vous le pouvez.** Si vous pouvez battre la plus haute carte de cette couleur déjà posée dans le pli, vous devez le faire (yükseltme zorunluluğu, l'obligation de monter).",
            "**Pas la couleur ? Coupez.** Vous devez jouer un atout, et un atout plus fort que ceux déjà dans le pli si vous le pouvez.",
            "**Ni la couleur ni atout ?** Vous pouvez alors jouer n'importe quelle carte.",
          ],
        },
        {
          type: "p",
          text: "Le pli revient au **plus haut atout**, ou s'il n'y a pas d'atout, à la **plus haute carte de la couleur demandée**. Le gagnant entame le pli suivant.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "hearts",
            seats: "spades",
            trick: ["Kh", "2s", "Qh", "9h"],
            lead: 3,
            winner: 1,
            ring: ["2s"],
          },
          alt: "Un pli avec pique à l'atout. Shelly, à droite, a entamé le 9 de cœur, vous avez joué le roi de cœur, Hops, en haut, la dame de cœur, et Pip, à gauche, sans cœur, a coupé avec le 2 de pique, cerclé de vert anis. Une flèche désigne Pip.",
          caption: "Pique est l'atout. Pip n'a pas de cœur, il doit donc couper : même le 2 de pique bat votre roi.",
        },
      ],
    },
    {
      heading: "Ouvrir l'atout",
      blocks: [
        {
          type: "p",
          text: "On **ne peut pas entamer atout** tant qu'un atout n'a pas été joué sur une autre couleur (en turc, koz kırılmadan koz açılmaz). Une fois l'atout ouvert, tout le monde peut l'entamer. Un joueur qui n'a plus que des atouts peut en entamer un à tout moment.",
        },
      ],
    },
    {
      heading: "Compter les points et chuter (batmak)",
      blocks: [
        {
          type: "table",
          head: ["Joueur", "Plis faits", "Score"],
          rows: [
            ["Preneur (annonce 6)", "7 plis", "+7"],
            ["Preneur (annonce 6)", "5 plis", "−6 (il chute)"],
            ["Autres joueurs", "n'importe", "+1 par pli"],
          ],
          caption: "Chaque pli vaut 1 point. Le preneur doit atteindre son annonce ou il la perd.",
        },
        {
          type: "p",
          text: "Une partie se joue en un nombre fixe de donnes (3, 5 ou 10 sur GameLake). Le joueur au **plus haut total** gagne ; en cas d'égalité en tête, on joue une donne de plus.",
        },
      ],
    },
    {
      heading: "Le Batak en équipe (eşli batak)",
      blocks: [
        {
          type: "p",
          text: "Au Batak en équipe, les joueurs assis face à face sont partenaires et leurs plis **comptent ensemble**, y compris pour l'enchère. L'enchère minimale est **7**. Tout le reste est identique. Sur GameLake, vous jouez le Batak en équipe avec Hops en face de vous, contre Shelly et Pip.",
        },
        {
          type: "p",
          text: "Envie de mieux enchérir ? Lisez notre [guide de stratégie du Batak](/fr/guides/strategie-batak/), ou [jouez au Batak](/fr/jeux/batak/) et appuyez sur **Apprends-moi** pour avoir les conseils de Hops à chaque enchère et chaque carte.",
        },
      ],
    },
  ],
  faq: [
    [
      "Combien de cartes reçoit chaque joueur au Batak ?",
      "Treize. Tout le jeu de 52 cartes est distribué entre quatre joueurs.",
    ],
    [
      "Quelle est l'enchère minimale au Batak ?",
      "Quatre au Batak aux enchères et sept au Batak en équipe. Si tout le monde passe, le donneur doit prendre au minimum.",
    ],
    [
      "Faut-il monter au Batak ?",
      "Oui. Si vous pouvez battre la plus haute carte de la couleur demandée déjà posée dans le pli, vous devez le faire. C'est pareil pour les atouts.",
    ],
    [
      "Peut-on entamer atout au Batak ?",
      "Pas avant que l'atout soit ouvert, c'est-à-dire que quelqu'un ait coupé une autre couleur. Si vous n'avez plus que des atouts, vous pouvez en entamer un.",
    ],
    [
      "Que se passe-t-il si le preneur ne fait pas son annonce ?",
      "Il chute (batar) et perd autant de points que son annonce. Les autres joueurs marquent quand même les plis qu'ils ont faits.",
    ],
    [
      "Quelle différence entre le Batak aux enchères et le Batak en équipe ?",
      "Au Batak aux enchères, chacun joue seul et l'enchère minimale est 4. Au Batak en équipe, les joueurs face à face sont partenaires, leurs plis comptent ensemble et l'enchère minimale est 7.",
    ],
  ],
  related: ["batak-strategy", "how-to-play-spades", "how-to-play-hearts", "spades-strategy"],
};

export default article;
