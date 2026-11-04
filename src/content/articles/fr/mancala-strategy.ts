import type { TranslatedArticle } from "../types";

/** Your pits each one step further from the store need one more stone for an extra turn. */
const distances = { 0: "6", 1: "5", 2: "4", 3: "3", 4: "2", 5: "1" };

const article: TranslatedArticle = {
  source: "mancala-strategy",
  slug: "strategie-mancala",
  game: "mancala",
  title: "Comment gagner au mancala : 8 conseils de stratégie",
  seoTitle: "Comment gagner au mancala : 8 conseils | GameLake",
  description:
    "La stratégie du mancala qui gagne : enchaînez les coups en plus, jouez d'abord le trou près du grenier, préparez des captures, visez 25. Avec schémas.",
  published: "2026-11-04",
  updated: "2026-11-04",
  answer:
    "Pour gagner au mancala, **enchaînez les coups en plus** en jouant les trous dont la dernière graine finit pile dans votre grenier, en commençant par le trou **le plus proche du grenier**. Préparez des **captures** avec vos trous vides, et ne laissez jamais un gros tas en face d'un trou vide adverse. Et comptez : il y a 48 graines en jeu, donc **25 dans votre grenier, c'est gagné**.",
  sections: [
    {
      heading: "1. Comptez la distance de chaque trou au grenier",
      blocks: [
        {
          type: "p",
          text: "Au mancala, tout commence par un petit calcul. Vos trous sont à 1 à 6 cases de votre grenier, en comptant depuis la droite : le trou collé au grenier est à 1 case, le plus éloigné à 6. **Un trou qui contient autant de graines que sa distance finit pile dans votre grenier**, et cela vous offre un coup en plus. Avant chaque coup, passez vos six trous en revue pour repérer ces correspondances.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mancala",
            board: [1, 3, 4, 1, 2, 1, 10, 3, 2, 4, 3, 4, 4, 6],
            labels: distances,
            good: [2, 4, 5],
          },
          alt: "Un plateau avec, sous chacun de vos trous, le nombre de cases jusqu'à votre grenier : 6, 5, 4, 3, 2, 1 de gauche à droite. Trois trous sont entourés en vert clair, car leur nombre de graines correspond : le troisième (4 graines), le cinquième (2) et le sixième (1).",
          caption:
            "Les chiffres en vert indiquent la distance au grenier. Trois trous ont exactement le bon nombre de graines (entourés) : chacun vous fait rejouer.",
        },
        {
          type: "p",
          text: "Un trou qui a **plus** de graines que sa distance déborde chez l'adversaire et lui donne des graines. Un trou qui en a **moins** s'arrête de votre côté, ce qui peut préparer une capture. Ni l'un ni l'autre n'est mauvais, mais c'est dans les correspondances exactes que se trouvent les coups en plus.",
        },
      ],
    },
    {
      heading: "2. Enchaînez les coups en plus en partant de la droite",
      blocks: [
        {
          type: "p",
          text: "Quand plusieurs trous sont prêts, l'**ordre** compte. Chaque trou que vous semez dépose une graine dans tous les trous à sa droite, ce qui change leur contenu. Jouez donc d'abord le trou prêt **le plus proche de votre grenier** : il ne touche à aucun des autres. Puis le suivant, et ainsi de suite.",
        },
        {
          type: "p",
          text: "Sur le plateau ci-dessus, en jouant de droite à gauche, vous obtenez **cinq tours d'affilée** : le trou à 1 graine, puis celui à 2 (qui remet exactement 1 graine dans le premier), de nouveau le trou à 1 graine, puis celui à 4 (qui en remet 1 dans le dernier trou) et enfin le dernier trou une fois de plus. Cela fait 5 graines engrangées avant même de jouer un coup normal.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mancala",
            board: [1, 3, 4, 1, 2, 1, 10, 3, 2, 4, 3, 4, 4, 6],
            sow: 2,
            bad: [4, 5],
          },
          alt: "Le même plateau, en semant d'abord le troisième trou. Ses 4 graines tombent dans les trois trous suivants et dans le grenier : le cinquième trou a maintenant 3 graines et le sixième 2, et aucun des deux ne fait plus rejouer (entourés en orange).",
          caption:
            "Jouez d'abord le trou à 4 graines et vous rejouez quand même une fois, mais il ajoute une graine aux deux trous prêts sur sa droite et les gâche tous les deux.",
        },
      ],
    },
    {
      heading: "3. Ouvrez avec le troisième trou, puis le sixième",
      blocks: [
        {
          type: "p",
          text: "Au départ, chaque trou contient 4 graines, et le seul trou situé à 4 cases de votre grenier est votre **troisième trou en partant de la gauche**. En le jouant, la dernière graine tombe dans votre grenier : vous rejouez avec déjà 1 graine engrangée. Une bonne suite consiste à jouer le **sixième trou** (celui collé au grenier), qui contient maintenant 5 graines : il en engrange une de plus et en envoie quatre chez l'adversaire, loin de vos propres trous. En Difficile, les calculs de Hops confirment cette ouverture classique.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mancala",
            board: [4, 4, 4, 4, 4, 4, 0, 4, 4, 4, 4, 4, 4, 0],
            sow: 2,
          },
          alt: "La position de départ, avec votre troisième trou semé : ses quatre graines tombent dans les trous quatre, cinq et six, et la dernière dans votre grenier, entouré en vert clair pour le coup en plus.",
          caption: "Le premier coup le plus connu : 4 graines, 4 cases, et vous rejouez.",
        },
      ],
    },
    {
      heading: "4. Préparez vos captures avec des trous vides",
      blocks: [
        {
          type: "p",
          text: "Il y a capture quand votre dernière graine tombe dans un **trou vide de votre côté** et que le trou d'en face contient des graines. Les meilleures captures se préparent : un trou vide face à un **gros tas**, et un trou sur sa gauche qui a juste assez de graines pour y arriver.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mancala",
            board: [2, 1, 0, 3, 2, 1, 12, 2, 1, 0, 5, 3, 2, 14],
            sow: 0,
          },
          alt: "Votre premier trou a 2 graines et votre troisième trou est vide, face à un trou de Hops qui en contient 5. En semant le premier trou, la dernière graine tombe dans le troisième trou vide, et des flèches orange emportent les 5 graines d'en face et la vôtre dans votre grenier.",
          caption:
            "2 graines, 2 cases, dans un trou vide face à 5 graines : une capture de 6.",
        },
        {
          type: "ul",
          items: [
            "Videz exprès un trou en le semant, puis visez-le avec un autre trou au tour suivant.",
            "Un trou de **13 graines** fait tout le tour du plateau et retombe dans son propre trou, désormais vide : une capture à longue distance de tout ce qui s'est accumulé en face.",
            "Une capture met fin à votre tour : jouez donc **d'abord** vos coups en plus, et capturez avec le dernier coup.",
          ],
        },
      ],
    },
    {
      heading: "5. Protégez vos gros tas",
      blocks: [
        {
          type: "p",
          text: "Votre adversaire cherche les mêmes captures que vous. Avant de finir votre tour, regardez chaque **trou vide de son côté** : y a-t-il un gros tas à vous juste en face, et l'un de ses trous peut-il l'atteindre ? Si oui, vous avez deux parades.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mancala",
            board: [1, 2, 0, 9, 3, 1, 8, 2, 1, 0, 3, 2, 2, 14],
            sow: 7,
            side: 1,
            bad: [3],
          },
          alt: "Le trou de Hops tout à droite de la rangée du haut contient 2 graines. En le semant, la dernière graine tombe dans un trou vide de Hops, juste en face de votre trou de 9 graines, et des flèches orange emportent vos 9 graines et la sienne dans le grenier de Hops, à gauche.",
          caption:
            "Danger : le trou de 2 graines de Hops finit dans son trou vide, juste en face de vos 9 graines. Si vous ne faites rien, il en prend 10.",
        },
        {
          type: "ol",
          items: [
            "**Déplacez le tas.** En semant les 9 graines, vous les étalez le long de votre rangée et chez Hops, et l'une d'elles remplit son trou vide.",
            "**Bloquez l'arrivée.** Déposez une graine dans le trou vide dont il a besoin (ou dans le trou d'où il sèmerait, pour qu'il aille trop loin). Un trou qui n'est pas vide ne peut pas capturer.",
          ],
        },
        {
          type: "tip",
          text: "Si vous appuyez sur Apprends-moi sur GameLake alors qu'un de vos tas est menacé, Hops éclaire le trou à jouer et vous dit s'il met le tas à l'abri ou s'il bloque l'arrivée.",
        },
      ],
    },
    {
      heading: "6. Surveillez les coups en plus de l'adversaire",
      blocks: [
        {
          type: "p",
          text: "L'astuce de calcul marche aussi pour votre adversaire. Ses trous sont à 1 à 6 cases de **son** grenier, en comptant depuis sa droite (votre gauche). S'il a plusieurs trous prêts à le faire rejouer, une graine de votre part peut tout casser : semer un trou qui atteint son côté ajoute 1 graine à chaque trou traversé, et un 2 prêt à jouer devient un 3 inutile.",
        },
      ],
    },
    {
      heading: "7. Gardez vos graines en fin de partie et comptez jusqu'à 25",
      blocks: [
        {
          type: "p",
          text: "Quand une rangée est vide, la partie s'arrête et les graines qui restent de chaque côté reviennent à leur propriétaire. En fin de partie, **les graines de votre côté valent donc presque autant que celles de votre grenier**, alors que celles que vous semez chez l'adversaire risquent de finir chez lui. Un plan courant consiste à laisser grossir un tas dans un de vos trous de gauche, loin de votre grenier, et à éviter les coups qui nourrissent l'autre rangée.",
        },
        {
          type: "p",
          text: "Tenez le compte au fil de la partie. Il y a 48 graines, donc **25 dans votre grenier, c'est la victoire assurée** : une fois ce cap atteint, jouez prudemment et empêchez simplement l'adversaire de capturer. Si vous êtes mené, cherchez une capture ou une longue série de coups en plus : ce n'est pas avec des petits coups que vous rattraperez votre retard.",
        },
      ],
    },
    {
      heading: "8. Pour chaque trou, regardez un coup plus loin",
      blocks: [
        {
          type: "p",
          text: "Avant de jouer, posez-vous trois questions sur le trou que vous visez. **Où tombe la dernière graine ?** (grenier, trou vide ou endroit sans conséquence). **Qu'est-ce que je donne à l'adversaire ?** (des graines de son côté, un trou prêt, une capture). **Qu'est-ce qu'il me restera au prochain tour ?** (un nouveau trou prêt, un nouveau trou vide à viser). Bien jouer, c'est surtout faire ce travail pour les six trous, à chaque tour.",
        },
        {
          type: "p",
          text: "Au début, cela fait beaucoup à compter. C'est pourquoi le [Mancala de GameLake](/fr/jeux/mancala/) affiche le nombre de graines sur chaque trou et, pendant le semis, un compteur vert des graines qui restent en main. Affrontez Hops en Facile pour vous entraîner à compter, servez-vous d'**Apprends-moi** en cas de doute, puis passez en Difficile : là, Hops calcule environ onze coups à l'avance. Une fois les bases acquises, le défi du jour vous propose chaque jour une nouvelle fin de partie à gagner.",
        },
      ],
    },
  ],
  faq: [
    [
      "Quel est le meilleur premier coup au mancala ?",
      "Jouez votre troisième trou en partant de la gauche. Avec 4 graines et 4 cases jusqu'à votre grenier, sa dernière graine tombe dans le grenier et vous rejouez. Ensuite, on joue souvent le trou collé au grenier.",
    ],
    [
      "Existe-t-il une astuce pour gagner à tous les coups au mancala ?",
      "Aucune astuce ne fait gagner chaque partie, mais commencer aide : l'analyse par ordinateur montre qu'au mancala standard (6 trous, 4 graines), le premier joueur peut forcer la victoire s'il joue parfaitement. En pratique, enchaîner les coups en plus et éviter les captures suffit pour gagner la plupart des parties contre des joueurs occasionnels.",
    ],
    [
      "Faut-il garder ses graines au mancala ?",
      "En fin de partie, oui. Les graines qui restent de votre côté quand une rangée se vide vont dans votre grenier : un gros tas peut donc rapporter gros. Gardez-le quand même loin des trous vides adverses, sinon c'est l'adversaire qui le capture.",
    ],
    [
      "Combien de graines faut-il pour gagner au mancala ?",
      "25. Il y a 48 graines en tout : avec 25 graines ou plus dans votre grenier, votre adversaire ne peut plus vous rattraper.",
    ],
    [
      "Comment empêcher l'adversaire de capturer ?",
      "Déplacez le tas qu'il vise, ou déposez une graine dans le trou vide où tomberait sa dernière graine. Un trou vide cesse d'être une menace dès qu'il contient une graine.",
    ],
  ],
  related: [
    "how-to-play-mancala",
    "how-to-win-at-reversi",
    "how-to-win-checkers",
    "dominoes-strategy",
  ],
};

export default article;
