import type { TranslatedArticle } from "../types";

/*
 * Diagrams copied verbatim from the English guide, where each was checked by brute force.
 */

const article: TranslatedArticle = {
  source: "minesweeper-patterns",
  slug: "motifs-demineur",
  game: "minesweeper",
  title: "Les motifs du démineur : 1-2-1, 1-2-2-1 et plus",
  seoTitle: "Motifs du démineur : 1-2-1, 1-2-2-1 et plus | GameLake",
  description:
    "Les motifs du démineur en schémas : 1-2, 1-2-1, 1-2-2-1, 1-1 depuis un bord, soustraire les drapeaux pour voir les motifs cachés, et le piège du 1-2-2-2-1.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Les motifs du démineur sont des raccourcis pour lire des chiffres voisins le long d'une ligne droite de cases fermées. **1-2-1** signifie des mines face aux deux 1 et une case sûre face au 2 ; **1-2-2-1** signifie des mines face aux deux 2 et des cases sûres face aux 1. Soustrayez d'abord les mines déjà marquées d'un drapeau, et beaucoup de frontières compliquées deviennent l'un de ces motifs.",
  sections: [
    {
      heading: "Comment utiliser ce mémo de motifs",
      blocks: [
        {
          type: "p",
          text: "Les motifs se lisent le long d'une **frontière** : une rangée droite de chiffres avec une ligne droite de cases fermées à côté. Dans chaque schéma ci-dessous, les chiffres entourés sont ceux qui prouvent le résultat, un marqueur orange à pointes est une case qui est **forcément** une mine, et une coche verte une case **forcément** sûre. Sauf mention contraire, l'image est un court tronçon d'une frontière plus longue : la grille continue au-delà des deux bouts.",
        },
        {
          type: "p",
          text: "Si vous débutez dans la lecture des chiffres, des drapeaux et de l'ouverture groupée, commencez par [comment gagner au démineur](/fr/guides/comment-gagner-au-demineur/). Cette page est le mémo à garder ouvert à côté de la grille.",
        },
        {
          type: "table",
          head: ["Motif", "Ce qu'il vous dit"],
          rows: [
            [
              "1-2",
              "La case que seul le 2 touche est une mine ; la case que seul le 1 touche est sûre.",
            ],
            [
              "1-2-1",
              "Des mines face aux deux 1, la case face au 2 est sûre.",
            ],
            [
              "1-2-2-1",
              "Des mines face aux deux 2, les cases face aux 1 sont sûres.",
            ],
            [
              "1-1 depuis un bord",
              "En partant du bord de la grille, la troisième case est sûre.",
            ],
            [
              "Drapeaux d'abord",
              "Soustrayez les mines marquées : un 2-3-2 à côté d'un drapeau peut être un 1-2-1 déguisé.",
            ],
            [
              "1-2-2-2-1",
              "Seule la case du milieu est certaine (une mine) ; le reste demande d'autres chiffres.",
            ],
          ],
          caption:
            "Chaque motif marche aussi tourné sur le côté ou à l'envers, du moment que la frontière est droite.",
        },
      ],
    },
    {
      heading: "1-2 : la règle derrière tous les motifs",
      blocks: [
        {
          type: "p",
          text: "Prenez un 1 et un 2 côte à côte le long de la frontière. Chacun touche trois cases fermées, et ils **en partagent deux**. Le 1 autorise au plus une mine dans ces cases communes : le 2 doit donc trouver sa deuxième mine dans la case que lui seul touche. Ce même 1 a sa mine unique quelque part dans la paire commune : la case que seul le 1 touche est donc sûre.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["##S##M#", "1111211", "......."],
            focus: ["1,3", "1,4"],
          },
          alt: "Une frontière de cases fermées au-dessus des chiffres 1, 1, 1, 1, 2, 1, 1. Le 1 et le 2 entourés partagent deux cases fermées. La case en haut à droite du 2 est marquée comme une mine et la case en haut à gauche du 1 comme sûre.",
          caption:
            "Lisez le 1-2 entouré : la case éloignée du 2 est une mine, et la case éloignée du 1 est sûre.",
        },
        {
          type: "p",
          text: "Tous les autres motifs de cette page reviennent à faire cette comparaison deux fois, une depuis chaque bout. Quand vous rencontrez une forme qui ne figure sur aucune liste, faites pareil : prenez deux chiffres voisins, trouvez les cases qu'un seul des deux touche, et demandez-vous combien de mines chacune doit contenir.",
        },
      ],
    },
    {
      heading: "1-2-1 : les mines à côté des 1",
      blocks: [
        {
          type: "p",
          text: "Lisez la règle du 1-2 depuis la gauche, puis depuis la droite. Chaque paire 1-2 place une mine du côté éloigné du 2 : les mines tombent donc à côté des deux 1. Le 2 a maintenant ses deux mines, ce qui rend sûre la case juste en face de lui, et chaque 1 est satisfait, donc les cases extérieures sont sûres aussi.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["#SMSMS#", "1112111", "......."],
            focus: ["1,2", "1,3", "1,4"],
          },
          alt: "Une frontière de cases fermées au-dessus des chiffres 1, 1, 1, 2, 1, 1, 1. Autour du 1-2-1 entouré, les cases face à chaque 1 sont des mines, et les cases face au 2 et juste à l'extérieur du motif sont sûres.",
          caption:
            "Le 1-2-1 résolu : deux mines et trois cases sûres, à partir de trois chiffres.",
        },
      ],
    },
    {
      heading: "1-2-2-1 : les mines à côté des 2",
      blocks: [
        {
          type: "p",
          text: "Ajoutez un 2 et la réponse s'inverse. La paire 1-2 de gauche place une mine à côté du deuxième 2 ; celle de droite en place une à côté du premier 2. **Les deux mines sont donc face aux 2**, et les 1, déjà satisfaits, rendent sûres les cases à côté d'eux.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["#SSMMSS#", "11122111", "........"],
            focus: ["1,2", "1,3", "1,4", "1,5"],
          },
          alt: "Une frontière de cases fermées au-dessus des chiffres 1, 1, 1, 2, 2, 1, 1, 1. Autour du 1-2-2-1 entouré, les deux cases face aux 2 sont des mines et les deux cases de chaque côté sont sûres.",
          caption:
            "Le 1-2-2-1 résolu : des mines face aux 2, quatre cases sûres autour.",
        },
        {
          type: "tip",
          text: "Un moyen simple de retenir les deux : dans 1-2-1, les mines sont sous les **1** ; dans 1-2-2-1, elles sont sous les **2**.",
        },
      ],
    },
    {
      heading: "1-1 depuis un bord",
      blocks: [
        {
          type: "p",
          text: "Un chiffre collé au bord de la grille touche moins de cases, ce qui le rend puissant. Un 1 en bout de ligne ne touche que deux cases fermées. Le 1 voisin touche ces deux mêmes cases plus une autre. Sa mine est déjà dans les deux premières : **la troisième case est donc sûre**. Ouvrez-la, et le nouveau chiffre règle en général tout le coin.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["##S###", "111111", "......"],
            focus: ["1,0", "1,1"],
          },
          alt: "Le bord gauche de la grille. Des cases fermées courent le long du haut, au-dessus d'une rangée de 1. Les deux premiers 1 sont entourés, et la troisième case fermée depuis le bord est marquée sûre.",
          caption:
            "Le côté gauche de cette image est le bord de la grille : le 1-1 collé contre lui rend sûre la troisième case.",
        },
        {
          type: "p",
          text: "La même chose se produit à côté de n'importe quelle case ouverte, pas seulement au bord de la grille : ce qui compte, c'est que le premier chiffre ne touche que deux cases fermées.",
        },
      ],
    },
    {
      heading: "Drapeaux d'abord : les motifs déguisés",
      blocks: [
        {
          type: "p",
          text: "Les vraies grilles sont plus désordonnées que les mémos. Les chiffres d'une frontière touchent souvent aussi une mine déjà trouvée de l'autre côté. Avant de chercher un motif, **soustrayez les drapeaux** : un 3 qui touche un drapeau est en réalité un 2 pour les cases restantes. C'est ce qu'on appelle souvent la **réduction**, et elle fait apparaître des motifs cachés en permanence.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["##SMSMS##", "111232111", "...1F1..."],
            focus: ["1,3", "1,4", "1,5"],
          },
          alt: "Une frontière de cases fermées au-dessus des chiffres 1, 1, 1, 2, 3, 2, 1, 1, 1, avec une mine marquée d'un drapeau juste sous le 3. Le 2-3-2 entouré touche ce drapeau ; une fois soustrait, il se lit 1-2-1 : les cases au-dessus des 2 sont des mines, et les cases au-dessus du 3 et de part et d'autre sont sûres.",
          caption:
            "Le 2-3-2 entouré touche le drapeau du dessous. Soustrayez-le et il se lit 1-2-1.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["#SSMMSS#", "11233111", "..1F1..."],
            focus: ["1,2", "1,3", "1,4", "1,5"],
          },
          alt: "Une frontière au-dessus des chiffres 1, 1, 2, 3, 3, 1, 1, 1, avec une mine marquée d'un drapeau sous le premier 3. Dans le 2-3-3-1 entouré, les trois premiers touchent le drapeau : ils se lisent 1-2-2-1, ce qui place les mines face aux 3.",
          caption:
            "Ici, le drapeau touche le 2 et les deux 3, mais pas le dernier 1 : 2-3-3-1 devient 1-2-2-1.",
        },
        {
          type: "p",
          text: "Vérifiez quels chiffres le drapeau touche vraiment. Dans la deuxième image, le dernier 1 est trop loin : il garde sa valeur, et seuls les trois premiers chiffres baissent d'un.",
        },
      ],
    },
    {
      heading: "1-2-2-2-1 : le motif qui ne résout qu'à moitié",
      blocks: [
        {
          type: "p",
          text: "Toutes les formes ne donnent pas une réponse complète. Un 1-2-2-2-1 le long d'une frontière droite a exactement deux façons de placer ses mines, et elles ne s'accordent que sur trois cases : celle face au **2 du milieu est toujours une mine**, et les cases au-delà de chaque bout du motif sont toujours sûres. Les quatre autres cases vont par deux : soit la deuxième et la cinquième sont des mines, soit la troisième et la sixième.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["S##M##S", "1122211", "......."],
            focus: ["1,1", "1,2", "1,3", "1,4", "1,5"],
          },
          alt: "Une frontière de cases fermées au-dessus des chiffres 1, 1, 2, 2, 2, 1, 1. Autour du 1-2-2-2-1 entouré, la case face au 2 du milieu est une mine, les deux cases juste à l'extérieur du motif sont sûres, et les quatre cases entre les deux restent fermées car on ne peut pas encore les décider.",
          caption:
            "Seules la mine du milieu et les deux cases sûres extérieures sont certaines. Les quatre cases fermées ont besoin d'aide venue d'ailleurs.",
        },
        {
          type: "p",
          text: "Prenez donc ce qui est certain (drapeau sur la mine du milieu, ouverture des deux cases sûres) et laissez les nouveaux chiffres décider du reste. La leçon dépasse cette forme : un motif n'en est un que s'il impose une réponse. Quand une forme vous semble familière mais que vous pouvez dessiner deux dispositions de mines différentes qui conviennent toutes les deux, cherchez ailleurs.",
        },
      ],
    },
    {
      heading: "Entraînez-vous aux motifs",
      blocks: [
        {
          type: "p",
          text: "Sur GameLake, chaque grille est générée pour être résolue par la logique dès votre premier coup : c'est l'endroit idéal pour travailler ces formes, car quand vous êtes bloqué, une déduction existe toujours. Touchez **Apprends-moi** et Hops entoure les chiffres à lire et les cases qu'ils décident, puis explique pourquoi avec des mots simples, comme les schémas de cette page.",
        },
        {
          type: "ol",
          items: [
            "Jouez en **Facile** (9×9, 10 mines) jusqu'à repérer 1-2-1 et 1-2-2-1 sans compter.",
            "Passez en **Moyen** (14×10, 21 mines) et prenez l'habitude de soustraire les drapeaux avant chaque recherche de motif.",
            "En **Difficile** (18×12, 36 mines), cherchez d'abord les paires 1-2 : ce sont les plus fréquentes et elles débloquent le reste.",
          ],
        },
        {
          type: "p",
          text: "Pour les règles complètes et l'origine du jeu, voyez [les règles du démineur et son histoire](/fr/guides/regles-du-demineur/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Que signifie 1-2-1 au démineur ?",
      "Le long d'une ligne droite de cases fermées, les mines sont face aux deux 1 et la case face au 2 est sûre.",
    ],
    [
      "Que signifie 1-2-2-1 au démineur ?",
      "Le long d'une ligne droite de cases fermées, les deux mines sont face aux 2, et les cases face aux 1 sont sûres.",
    ],
    [
      "Qu'est-ce que la réduction au démineur ?",
      "Soustraire de chaque chiffre les mines déjà connues. Un 3 qui touche un drapeau se comporte comme un 2 pour ses autres cases, ce qui révèle souvent un motif familier.",
    ],
    [
      "Les motifs du démineur marchent-ils à la verticale ?",
      "Oui. Les motifs marchent dans n'importe quelle direction le long d'une frontière droite : rangées, colonnes et contre le bord de la grille.",
    ],
    [
      "Tous les motifs se résolvent-ils complètement ?",
      "Non. Un 1-2-2-2-1, par exemple, ne prouve que la mine du milieu et les cases au-delà de ses bouts. Les autres cases ont besoin d'informations venues d'autres chiffres.",
    ],
  ],
  related: [
    "how-to-win-minesweeper",
    "minesweeper-rules-and-history",
    "nonogram-techniques",
  ],
};

export default article;
