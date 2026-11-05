import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "spades-strategy",
  slug: "strategie-spades",
  game: "spades",
  title: "Stratégie du Spades : bien annoncer et gagner plus de manches",
  seoTitle: "Stratégie du Spades : bien annoncer et gagner | GameLake",
  description:
    "Une stratégie de Spades qui marche : compter ses plis, quand annoncer Nil, protéger le Nil du partenaire, éviter les surplus et faire chuter l'adversaire.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Pour bien annoncer au Spades, **comptez vos plis sûrs** : as, rois accompagnés d'au moins une autre carte de la couleur et gros piques, puis ajoutez environ un pli pour beaucoup de piques ou une couleur que vous pouvez couper. **Annoncez un peu trop bas plutôt que trop haut** : chuter coûte 10 points par pli, un pli en trop ne coûte qu'un surplus. En jeu, **faites d'abord votre contrat, puis arrêtez de prendre des plis**, et travaillez avec votre partenaire pour faire chuter l'autre équipe quand elle annonce haut.",
  sections: [
    {
      heading: "Compter ses plis avant d'annoncer",
      blocks: [
        {
          type: "p",
          text: "Un bon Spades commence par un compte honnête. Parcourez votre main couleur par couleur et comptez un pli pour chaque carte qui gagnera presque à coup sûr :",
        },
        {
          type: "table",
          head: ["Cartes", "Plis", "Pourquoi"],
          rows: [
            ["As (hors pique)", "1", "Gagne le premier tour de la couleur, sauf si quelqu'un coupe"],
            ["Roi avec 1+ autre carte", "½ – 1", "Gagne si l'as est déjà tombé ou joué avant"],
            ["Roi sec", "0 – ½", "L'as le capture facilement"],
            ["Dame avec 2+ autres cartes", "½", "Seulement une fois l'as et le roi tombés"],
            ["As / roi de pique", "1 chacun", "On ne peut pas couper le pique"],
            ["Chaque pique à partir du 4e", "environ un", "Les longs piques gagnent à la fin, quand les autres n'en ont plus"],
            ["Chicane (aucune carte) dans une couleur", "environ un", "Si vous avez un pique en trop quand cette couleur est jouée"],
          ],
          caption: "Un compte approximatif. Additionnez les demis et arrondissez vers le bas.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "hearts",
            seats: "spades",
            hand: ["Ks", "Js", "9s", "7s", "5s", "3s", "Ad", "Kd", "4d", "Qh", "8h", "6h", "2h"],
            ring: ["Ks", "Ad", "Kd"],
            warn: ["Qh"],
          },
          alt: "Votre main : roi, valet, 9, 7, 5 et 3 de pique ; as, roi et 4 de carreau ; dame, 8, 6 et 2 de cœur ; aucun trèfle. Le roi de pique et l'as et le roi de carreau ont un anneau vert ; la dame de cœur, un anneau orange.",
          caption: "As et roi de carreau (2), roi de pique (1), six piques sans trèfle à fournir (1 ou 2 de plus). Annoncer 4 est sûr ; la dame de cœur ne fera probablement pas de pli.",
        },
        {
          type: "tip",
          text: "Ne comptez pas deux fois les mêmes piques. Si vous comptez une coupe à trèfle comme un pli, ce pique doit venir de quelque part : six piques peuvent couvrir la coupe et faire encore des plis de longueur ; deux piques, non.",
        },
      ],
    },
    {
      heading: "Annoncer avec son partenaire",
      blocks: [
        {
          type: "p",
          text: "Votre annonce et celle de votre partenaire s'additionnent : écoutez avant de parler. Si votre partenaire a déjà annoncé 5 et que votre main est limite, le chiffre bas est le plus sûr : l'équipe n'a besoin que d'assez de plis à vous deux. Si l'autre équipe a annoncé haut, il reste moins de plis à partager et vos plis douteux (dames, rois non protégés) ont moins de chances de passer.",
        },
        {
          type: "ul",
          items: [
            "Les quatre annonces totalisent souvent entre 10 et 12. À 13 ou plus, quelqu'un va chuter : jouez serré.",
            "À 9 ou moins, il reste beaucoup de plis et **les surplus arrivent**. Préparez-vous à vous esquiver.",
            "Annoncer en dernier est un avantage : vous connaissez le compte de tout le monde et pouvez ajuster.",
          ],
        },
      ],
    },
    {
      heading: "Quand annoncer Nil",
      blocks: [
        {
          type: "p",
          text: "Un Nil (+100 ou −100) vaut autant qu'un contrat de 10 plis : c'est une excellente annonce avec les bonnes cartes. Cherchez :",
        },
        {
          type: "ul",
          items: [
            "**Aucun as ni roi**, et pas de dame de pique sans petits piques pour la protéger.",
            "**Peu de piques**, tous petits (2, 3, 4). Les gros piques finissent par gagner.",
            "**Des petites cartes dans les couleurs longues.** Une couleur comme 2-4-7-9 vous laisse passer sous presque tout le monde.",
            "**Un partenaire capable de vous couvrir** : s'il annonce haut, il peut prendre les plis qui vous font peur.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "hearts",
            seats: "spades",
            hand: ["3s", "2s", "9d", "6d", "4d", "2d", "Jc", "8c", "5c", "3c", "7h", "5h", "2h"],
            ring: ["3s", "2s", "2d", "3c", "2h"],
            warn: ["Jc"],
          },
          alt: "Une main de Nil : 3 et 2 de pique ; 9, 6, 4 et 2 de carreau ; valet, 8, 5 et 3 de trèfle ; 7, 5 et 2 de cœur. Les petites cartes ont un anneau vert ; le valet de trèfle, un anneau orange.",
          caption: "Un bon Nil : deux tout petits piques et des petites cartes partout. Le seul souci est le valet de trèfle : défaussez-le dès que vous ne pouvez pas fournir.",
        },
        {
          type: "p",
          text: "Comment jouer un Nil : **débarrassez-vous tôt de vos plus grosses cartes**, dès la première fois que vous ne pouvez pas fournir. En fin de manche, quand tout le monde est à court, un valet qui traîne est très difficile à perdre.",
        },
      ],
    },
    {
      heading: "Protéger le Nil de son partenaire",
      blocks: [
        {
          type: "p",
          text: "Quand votre partenaire annonce Nil, votre rôle change : vous le protégez en plus de faire votre annonce. **Jouez gros sur les plis que votre partenaire pourrait être forcé de prendre.** Si une couleur est entamée et que votre partenaire joue après vous, posez votre roi ou votre as pour que sa carte puisse passer dessous.",
        },
        {
          type: "p",
          text: "Entamez les couleurs courtes de votre partenaire pour qu'il puisse défausser ses grosses cartes dangereuses et, si vous avez une chicane, coupez tôt pour garder les plis. L'autre équipe va essayer de **faire tomber le Nil** en entamant de petites cartes sous lesquelles votre partenaire ne peut pas passer.",
        },
      ],
    },
    {
      heading: "Éviter les surplus",
      blocks: [
        {
          type: "p",
          text: "Tous les 10 surplus coûtent 100 points, le travail d'une manche entière. Quand le contrat est assuré, **arrêtez de gagner** : jouez votre plus petite carte dans chaque couleur et défaussez les grosses quand vous ne pouvez pas fournir. Comptez les plis au fil du jeu : si votre équipe a déjà ses 7 et qu'il reste trois plis, chacun en plus est un surplus.",
        },
        {
          type: "tip",
          text: "Dans une partie serrée, les surplus peuvent être une arme. Si l'autre équipe en est à 7 ou 8 surplus, la laisser prendre des plis inoffensifs peut la pousser à 10 et lui coûter 100 points.",
        },
      ],
    },
    {
      heading: "Faire chuter l'autre équipe",
      blocks: [
        {
          type: "p",
          text: "Quand l'autre équipe annonce gros, la faire chuter (−10 par pli annoncé) peut valoir plus que votre propre contrat. Signes que c'est jouable : ses annonces totalisent 7 ou plus et vous avez des cartes qui bloquent ses longues couleurs.",
        },
        {
          type: "ul",
          items: [
            "**Gardez vos gros piques** pour couper ses cartes maîtresses plutôt que de les tirer.",
            "**Entamez la couleur où elle est courte** seulement si vous voulez qu'elle dépense ses atouts.",
            "**Prenez le pli avec la carte la moins chère** qui suffit, pour que votre partenaire garde ses grosses cartes pour plus tard.",
            "Si vous allez chuter aussi, assurez-vous au moins qu'elle chute.",
          ],
        },
      ],
    },
    {
      heading: "Des habitudes qui font des plis",
      blocks: [
        {
          type: "ul",
          items: [
            "**Petit en deuxième, gros en troisième.** En deuxième position, gardez votre grosse carte ; en troisième, jouez gros pour battre l'entame ou forcer une carte plus forte.",
            "**Ne surcoupez pas la carte maîtresse de votre partenaire.** Si l'as de Hops gagne déjà, jouez petit et gardez votre roi.",
            "**Entamez dans votre force**, en encaissant vos as tôt, avant que quelqu'un n'ait plus la couleur et ne les coupe.",
            "**Comptez les piques.** Il y en a 13. Quand vous aurez compté ceux qui sont tombés, vous saurez quand votre dernier pique est le plus fort.",
          ],
        },
        {
          type: "p",
          text: "Entraînez-vous à tout cela contre Hops sur [le Spades de GameLake](/fr/jeux/spades/) : touchez **Apprends-moi** et il vous propose une annonce ou une carte en expliquant pourquoi. Pour les règles ou le score, consultez [les règles du Spades](/fr/guides/regles-du-spades/) et [le score au Spades](/fr/guides/score-spades/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Comment savoir combien annoncer au Spades ?",
      "Comptez les cartes qui gagneront presque à coup sûr : as, rois protégés, gros piques, et ajoutez environ un pli pour beaucoup de piques ou une couleur à couper. Puis arrondissez vers le bas.",
    ],
    [
      "Vaut-il mieux annoncer trop haut ou trop bas au Spades ?",
      "Un peu trop bas. Chuter coûte 10 points par pli annoncé ; un pli en trop ne coûte qu'un surplus.",
    ],
    [
      "Quand faut-il annoncer Nil au Spades ?",
      "Sans as ni roi, avec deux ou trois petits piques au plus et des petites cartes dans vos couleurs longues. Un partenaire avec une main forte capable de vous couvrir le rend plus sûr.",
    ],
    [
      "Comment éviter les surplus au Spades ?",
      "En annonçant juste et, une fois le contrat fait, en jouant vos plus petites cartes et en défaussant les grosses pour que l'autre équipe prenne le reste.",
    ],
    [
      "Faut-il entamer pique au Spades ?",
      "Une fois le pique ouvert, c'est bon si votre équipe en a la majorité : cela retire les atouts adverses et vos couleurs se mettent à gagner.",
    ],
  ],
  related: ["how-to-play-spades", "spades-scoring", "hearts-strategy", "shooting-the-moon-hearts"],
};

export default article;
