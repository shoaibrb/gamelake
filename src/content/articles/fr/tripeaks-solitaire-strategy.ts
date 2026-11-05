import type { TranslatedArticle } from "../types";

/** One peak in the middle of a game: the 8♣ is already gone from the bottom row. */
const PEAK = [["Kd"], ["4s", "9h"], ["Jc", "6d", "2s"], ["Qh", "", "7s", "9s"]];

const article: TranslatedArticle = {
  source: "tripeaks-solitaire-strategy",
  slug: "strategie-solitaire-tripeaks",
  game: "tripeaks",
  title: "Stratégie au Solitaire TriPeaks : 7 astuces pour des séries plus longues",
  seoTitle: "Stratégie Solitaire TriPeaks : 7 astuces | GameLake",
  description:
    "Gagnez plus au TriPeaks : retournez d'abord les cartes cachées, préparez la plus longue série, faites avancer les trois pics et pensez avant de piocher.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "La meilleure stratégie au TriPeaks est de **retourner d'abord les cartes cachées** : quand deux cartes vont sur la défausse, jouez celle qui dégage une carte cachée, car chaque nouvelle carte est une nouvelle façon de continuer. Avant chaque coup, **cherchez la plus longue série** visible, faites avancer **les trois pics** et **réfléchissez avant de piocher**, en gardant des cartes qui serviront de pont pour la suivante. C'est aussi dans les longues séries et les cartes de pioche en réserve que se trouvent les points.",
  sections: [
    {
      heading: "1. Dégagez d'abord les cartes cachées",
      blocks: [
        {
          type: "p",
          text: "Au TriPeaks, on ne peut planifier qu'avec les cartes visibles, et 18 des 28 commencent face cachée. Un coup qui **retourne une carte** vous donne une nouvelle information et une nouvelle chance de continuer ; un coup qui ne dégage rien ne fait que dépenser une carte. Quand deux cartes conviennent, celle qui dégage quelque chose est généralement la meilleure.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "pyramid",
            rows: PEAK,
            stock: 15,
            waste: "8d",
            labels: ["Pioche", "Défausse"],
            ring: ["7s"],
            warn: ["9s"],
          },
          alt: "Un pic de TriPeaks avec le 8 de carreau sur la défausse. Dans la rangée du bas, le 7 de pique est entouré en vert citron et le 9 de pique en orange. Le 6 de carreau au-dessus du 7 est assombri, encore recouvert par lui.",
          caption: "Le 7♠ et le 9♠ vont tous deux sur le 8♦. Jouez le 7♠ : il dégage la carte du dessus (ici le 6♦, qui convient ensuite). Le 9♠ ne dégage encore rien.",
        },
        {
          type: "p",
          text: "Sur le dessin, les cartes assombries sont montrées pour suivre l'exemple ; dans le jeu, elles sont cachées. Le 6♦ se retourne dès que le 7♠ part, et va aussitôt dessus. Si vous aviez joué le 9♠, la série se serait arrêtée là.",
        },
      ],
    },
    {
      heading: "2. Trouvez la plus longue série visible",
      blocks: [
        {
          type: "p",
          text: "Chaque carte d'une série vaut 10 de plus que la précédente : **une série de 10 cartes rapporte 550, alors que deux séries de 5 ne rapportent que 300**. Avant de jouer, suivez tous les chemins entre les cartes visibles : 7, 8, 9, 10 vaut mieux que s'arrêter au 8, et une série peut faire demi-tour (7, 8, 7, 6) chaque fois que cela mène plus loin.",
        },
        {
          type: "tip",
          text: "Comptez aussi les cartes que vous retournerez en chemin. Une série qui se termine à côté d'une carte tout juste retournée n'est souvent pas finie.",
        },
      ],
    },
    {
      heading: "3. Faites avancer les trois pics",
      blocks: [
        {
          type: "p",
          text: "Il est tentant de vider les pics un par un, mais un pic que vous délaissez garde ses cartes cachées bloquées jusqu'à la fin, et ce sont peut-être justement celles qu'il vous faut. Répartissez vos coups pour que des cartes se retournent sur **tous** les pics. Plus il y a de cartes visibles dans la mise en place, plus vous avez de choix à chaque nouvelle carte sur la défausse.",
        },
      ],
    },
    {
      heading: "4. Gardez vos cartes pont",
      blocks: [
        {
          type: "p",
          text: "Parfois une carte convient maintenant, mais c'est la seule carte visible qui ira sur la prochaine carte de la pioche ou qui reliera plus tard deux groupes de cartes. La jouer en fin de courte série la gaspille. Si une série va s'arrêter de toute façon, demandez-vous quelles cartes visibles vous voulez garder pour après la prochaine pioche.",
        },
        {
          type: "p",
          text: "C'est pourquoi **Apprends-moi** dit parfois qu'une carte convient, mais que la jouer maintenant mène à une impasse : piocher d'abord la garde pour plus tard.",
        },
      ],
    },
    {
      heading: "5. Regardez plus loin avant de piocher",
      blocks: [
        {
          type: "p",
          text: "La pioche ne se parcourt qu'une fois, et chaque carte piochée interrompt votre série. Avant d'y toucher :",
        },
        {
          type: "ol",
          items: [
            "Vérifiez **toutes** les cartes dégagées des trois pics. Une carte tout à droite passe facilement inaperçue.",
            "Demandez-vous ce qu'il vous faut : quels rangs lanceraient une longue série parmi les cartes visibles ?",
            "Souvenez-vous que chaque rang compte quatre cartes. Si trois valets sont déjà sur la défausse, ne comptez pas sur le dernier pour sauver un 10 et une dame isolés.",
            "Piochez quand rien n'aide. Chaque carte restée dans la pioche à la victoire vaut 25 points : finir tôt, ça paie.",
          ],
        },
      ],
    },
    {
      heading: "6. Attention aux rois et aux as en Difficile",
      blocks: [
        {
          type: "p",
          text: "En Facile, en Moyen et dans le mode Du jour, le roi et l'as se suivent : les séries peuvent passer de la dame au roi, à l'as puis au 2. En **Difficile**, non : un as n'accepte qu'un 2 et un roi qu'une dame, ce qui en fait des impasses naturelles. Dégagez tôt les cartes autour d'eux et essayez de les jouer en fin de série plutôt qu'au milieu.",
        },
      ],
    },
    {
      heading: "7. Apprenez avec Annuler et Apprends-moi",
      blocks: [
        {
          type: "p",
          text: "Chaque donne de GameLake a été vérifiée par un solveur : elle peut toujours être gagnée. Si vous n'avez plus de coup, **annulez** jusqu'au dernier grand choix et essayez l'autre carte, ou touchez **Rejouer cette donne**. **Apprends-moi** montre un coup qui garde la donne gagnable et explique pourquoi, sans dévoiler de carte cachée. Jouez quelques donnes avec son aide et vous repérerez les mêmes schémas par vous-même.",
        },
        {
          type: "p",
          text: "Vous débutez ? Commencez par [les règles du Solitaire TriPeaks](/fr/guides/regles-solitaire-tripeaks/). La même façon de planifier aide au [Solitaire Golf](/fr/guides/strategie-solitaire-golf/) et au [solitaire Pyramide](/fr/guides/strategie-pyramide-solitaire/), et nos [astuces pour gagner au solitaire](/fr/guides/comment-gagner-au-solitaire/) traitent du jeu classique. Puis [jouez au Solitaire TriPeaks](/fr/jeux/solitaire-tripeaks/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Quelle est la meilleure stratégie au TriPeaks ?",
      "Dégagez d'abord les cartes cachées, cherchez la plus longue série avant de jouer, faites avancer les trois pics et vérifiez toutes les cartes visibles avant de piocher.",
    ],
    [
      "Quelle carte jouer quand deux conviennent ?",
      "En général celle qui retourne une carte cachée. Si aucune ne le fait, jouez celle qui lance la plus longue série visible et gardez l'autre comme pont pour plus tard.",
    ],
    [
      "Comment faire un gros score au TriPeaks ?",
      "Faites de longues séries : chaque carte d'une série vaut 10 de plus que la précédente, donc une série de 10 vaut 550. Videz les sommets pour les bonus, gagnez avec des cartes de pioche en réserve (25 chacune) et finissez vite dans un niveau plus difficile.",
    ],
    [
      "Faut-il piocher tôt ?",
      "Seulement quand rien d'utile ne convient. Chaque pioche interrompt votre série, et chaque carte de pioche dont vous n'avez pas besoin rapporte des points à la victoire.",
    ],
    [
      "Le TriPeaks, c'est de la chance ou de l'adresse ?",
      "Les deux. Les cartes cachées et l'ordre de la pioche relèvent de la chance, mais la carte que vous jouez et le moment où vous piochez relèvent de l'adresse. Chaque donne de GameLake peut être gagnée avec les bons coups.",
    ],
  ],
  related: ["how-to-play-tripeaks-solitaire", "golf-solitaire-strategy", "pyramid-solitaire-strategy", "how-to-win-solitaire"],
};

export default article;
