import { C4_BLOCK, C4_CENTRE, C4_DOUBLE } from "../en/play-4-in-a-row-online-with-friends";
import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "play-4-in-a-row-online-with-friends",
  slug: "jeu-4-en-ligne-avec-un-ami",
  game: "connect4",
  title: "Jouer au 4 en ligne sur Internet avec un ami",
  seoTitle: "Comment jouer au 4 en ligne avec un ami | GameLake",
  description:
    "Jouez au 4 en ligne sur Internet avec un ami : envoyez un lien et la partie démarre sur son téléphone ou son ordinateur. Gratuit, sans compte ni appli.",
  published: "2026-11-01",
  updated: "2026-11-01",
  answer:
    "Pour jouer au 4 en ligne avec un ami à distance, ouvrez le [4 en ligne](/fr/jeux/4-en-ligne/) sur GameLake, touchez **En ligne**, choisissez **Jouer avec un ami** et envoyez-lui le lien. La partie commence dès qu'il l'ouvre, sur n'importe quel téléphone ou ordinateur. Vous lâchez vos jetons chacun votre tour, avec **45 secondes** par coup, et le premier qui en aligne quatre gagne. C'est gratuit et personne n'a besoin de compte.",
  sections: [
    {
      heading: "Inviter un ami, étape par étape",
      blocks: [
        {
          type: "p",
          text: "Le 4 en ligne, c'est le jeu de jetons qu'on fait tomber dans une grille, celui que beaucoup connaissent en France sous le nom de Puissance 4. Sur GameLake, vous pouvez y jouer contre Hops la grenouille, à deux sur le même écran, ou contre un ami qui se trouve ailleurs, à une table en ligne :",
        },
        {
          type: "ol",
          items: [
            "Ouvrez le [4 en ligne](/fr/jeux/4-en-ligne/) et touchez **En ligne**, à côté de Facile, Moyen, Difficile et 2 joueurs.",
            "Choisissez **Jouer avec un ami**. GameLake ouvre une table privée et affiche un lien.",
            "Touchez **Partager** pour l'envoyer par SMS ou messagerie, ou **Copier le lien**. L'aperçu que reçoit votre ami ressemble à « Pebble204 vous invite à jouer au 4 en ligne ».",
            "Votre ami touche le lien et arrive directement à votre table, dans son navigateur.",
            "La partie commence aussitôt. Vous jouez le premier coup, puis le premier joueur change à chaque partie.",
          ],
        },
        {
          type: "tip",
          text: "Vous êtes côte à côte ? Pas besoin d'Internet : choisissez **2 joueurs** et passez-vous le téléphone à chaque tour.",
        },
      ],
    },
    {
      heading: "Comment se passe une partie en ligne",
      blocks: [
        {
          type: "table",
          head: ["", "4 en ligne sur Internet"],
          rows: [
            ["Grille", "7 colonnes × 6 rangées, la grille standard"],
            ["Temps par coup", "45 secondes"],
            ["Temps écoulé", "La partie revient à l'autre joueur"],
            ["Connexion perdue", "30 secondes pour revenir"],
            ["Après la partie", "Les deux touchent Revanche ; la table garde le score"],
            ["Classement", "Les victoires contre de vraies personnes vont dans l'onglet En ligne"],
          ],
          caption: "Les règles sont exactement les mêmes que contre Hops ; seul le chrono est nouveau.",
        },
        {
          type: "p",
          text: "Pas d'ami disponible ? Choisissez **Partie rapide** : GameLake vous associe à la prochaine personne qui cherche une partie. Si personne n'arrive en **20 secondes**, Hops prend la place pour que vous puissiez quand même jouer.",
        },
      ],
    },
    {
      heading: "Trois réflexes qui gagnent contre un humain",
      blocks: [
        {
          type: "p",
          text: "Un ami ne fait pas les mêmes erreurs qu'un ordinateur, mais ces trois habitudes battent presque tout le monde.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: C4_CENTRE,
              alt: "Une grille de 4 en ligne vide, sauf un jeton vert en bas de la colonne du milieu, avec une flèche au-dessus de cette colonne.",
              caption: "1. Commencez au milieu. La colonne centrale fait partie de plus d'alignements que les autres.",
            },
            {
              diagram: C4_BLOCK,
              alt: "Orange a trois jetons alignés en bas, de la quatrième à la sixième colonne, et la case au bout de la rangée, dans la septième colonne, est encore vide. Une flèche au-dessus de la septième colonne montre où le vert doit jouer.",
              caption: "2. Cherchez les menaces avant chaque coup. Il manque un jeton à l'orange : bloquez tout de suite.",
            },
            {
              diagram: C4_DOUBLE,
              alt: "Le vert a trois jetons alignés en bas avec une case vide à chaque bout, toutes deux marquées comme cases gagnantes, et des flèches au-dessus de la première et de la cinquième colonne.",
              caption: "3. Créez deux menaces à la fois. Le vert gagne d'un côté ou de l'autre ; l'orange ne peut en bloquer qu'un.",
            },
          ],
        },
        {
          type: "p",
          text: "Pour aller plus loin, [comment gagner au 4 en ligne](/fr/guides/comment-gagner-au-4-en-ligne/) explique les menaces paires et impaires, et les [règles du 4 en ligne](/fr/guides/regles-du-4-en-ligne/) répondent à toutes les questions sur les diagonales, les nuls et qui commence.",
        },
      ],
    },
    {
      heading: "Gratuit, sans compte et sûr pour les enfants",
      blocks: [
        {
          type: "p",
          text: "Les parties en ligne sont gratuites et sans inscription : chaque joueur reçoit un pseudo d'invité la première fois qu'il joue. Pas de chat libre, seulement six émojis sympathiques comme « 👋 Salut ! », « 👍 Bien joué ! » et « 🤝 Belle partie ! » : un enfant peut jouer sans risque contre ses grands-parents ou un copain de classe. Vous pouvez créer un compte plus tard pour retrouver votre progression sur un autre appareil.",
        },
      ],
    },
  ],
  faq: [
    [
      "Peut-on jouer au 4 en ligne sur Internet avec un ami ?",
      "Oui. Ouvrez le 4 en ligne sur GameLake, choisissez En ligne, puis Jouer avec un ami, et envoyez le lien. La partie commence quand votre ami l'ouvre.",
    ],
    [
      "Le jeu en ligne est-il gratuit ?",
      "Oui. Il est gratuit dans n'importe quel navigateur, sur téléphone, tablette ou ordinateur, sans téléchargement ni compte.",
    ],
    [
      "Combien de temps a-t-on pour jouer un coup ?",
      "45 secondes. Le temps restant s'affiche à côté du joueur dont c'est le tour. Si le chrono arrive à zéro, la partie revient à l'autre joueur.",
    ],
    [
      "Peut-on jouer contre un inconnu ?",
      "Oui. Choisissez Partie rapide pour affronter la prochaine personne qui cherche une partie. Si personne n'arrive en 20 secondes, Hops la grenouille joue contre vous.",
    ],
    [
      "Qui commence en ligne ?",
      "Celui qui a envoyé l'invitation joue le premier coup de la première partie, puis le premier joueur change à chaque partie, pour que les revanches restent équitables.",
    ],
  ],
  related: ["how-to-play-four-in-a-row", "how-to-win-connect-4", "play-sea-battle-online-with-friends"],
};

export default article;
