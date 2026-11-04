import { CHESS_OPENING, CHESS_START } from "../en/play-chess-online-with-friends";
import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "play-chess-online-with-friends",
  slug: "jouer-aux-echecs-en-ligne-avec-un-ami",
  game: "chess",
  title: "Jouer aux échecs en ligne avec un ami",
  seoTitle: "Jouer aux échecs en ligne avec un ami | GameLake",
  description:
    "Jouez aux échecs en ligne avec un ami, gratuitement : envoyez un lien, pendule 10 + 5 et les couleurs changent à chaque partie. Sans compte ni appli.",
  published: "2026-11-04",
  updated: "2026-11-05",
  answer:
    "Pour jouer aux échecs en ligne avec un ami, ouvrez le jeu d'[échecs](/fr/jeux/echecs/) sur GameLake, touchez **En ligne**, choisissez **Jouer avec un ami** et envoyez-lui le lien. La partie commence dès qu'il l'ouvre. Chaque joueur a une pendule de **10 minutes** qui gagne 5 secondes à chaque coup, les couleurs changent à chaque partie et toutes les règles (roque, prise en passant, promotion) sont vérifiées pour vous. Vous pouvez aussi proposer nulle ou abandonner. C'est gratuit et aucun de vous deux n'a besoin de compte.",
  sections: [
    {
      heading: "Inviter un ami, étape par étape",
      blocks: [
        {
          type: "ol",
          items: [
            "Ouvrez le jeu d'[échecs](/fr/jeux/echecs/) et touchez **En ligne**, à côté de Facile, Moyen, Difficile et 2 joueurs.",
            "Choisissez **Jouer avec un ami**. GameLake ouvre une table privée et affiche un lien.",
            "Touchez **Partager** pour l'envoyer par SMS ou par messagerie, ou **Copier le lien**. L'aperçu que reçoit votre ami ressemble à « Comet562 vous invite à jouer aux échecs ».",
            "Votre ami touche le lien et arrive à votre table dans son navigateur, sur téléphone comme sur ordinateur.",
            "La partie commence tout de suite. Hops vous indique votre couleur pour cette partie ; l'échiquier se retourne pour que vos pièces soient toujours en bas.",
          ],
        },
        {
          type: "diagram",
          diagram: CHESS_START,
          alt: "Un échiquier en position de départ, avec la dame blanche en d1 et le roi blanc en e1 en surbrillance.",
          caption: "La position de départ : la dame sur sa couleur (d1), le roi à côté d'elle. Les Blancs jouent en premier.",
        },
      ],
    },
    {
      heading: "Comment se passe une partie d'échecs en ligne",
      blocks: [
        {
          type: "table",
          head: ["", "Échecs en ligne"],
          rows: [
            ["Pendule", "10 minutes chacun, plus 5 secondes par coup (10 + 5)"],
            ["Temps écoulé", "La partie revient à l'autre joueur"],
            ["Couleurs", "Elles changent à chaque partie, pour des revanches équitables"],
            ["Règles", "Toutes les règles : roque, prise en passant, promotion, pat"],
            ["Parties nulles", "Pat, triple répétition, règle des 50 coups, matériel insuffisant"],
            ["Proposer nulle / Abandonner", "L'adversaire accepte ou refuse la nulle ; pour abandonner, touchez deux fois"],
            ["Connexion perdue", "30 secondes pour revenir"],
            ["Après la partie", "Les deux touchent Revanche ; la table garde le score. L'analyse de la partie note chaque coup"],
          ],
          caption: "C'est une pendule pour toute la partie, avec incrément : 10 minutes chacun et 5 secondes de plus après chaque coup. Les pendules démarrent après le premier coup de chaque joueur.",
        },
        {
          type: "p",
          text: "Aucun ami disponible ? **Partie rapide** vous associe à la prochaine personne qui cherche une partie d'échecs. Si personne n'arrive en **20 secondes**, Hops la grenouille prend la place et répond lui-même aux propositions de nulle. Vos victoires contre de vraies personnes comptent dans l'onglet **En ligne** du classement, sous l'échiquier.",
        },
        {
          type: "tip",
          text: "Vous êtes à la même table ? Choisissez plutôt **2 joueurs** : vous partagez le même échiquier sur un seul écran, et la pendule est facultative (touchez le bouton de la pendule sur votre barre de joueur).",
        },
      ],
    },
    {
      heading: "Une ouverture simple pour commencer",
      blocks: [
        {
          type: "p",
          text: "Si votre ami et vous apprenez encore, ces premiers coups sortent vite vos pièces et sont difficiles à rater : un pion au centre, un cavalier vers le centre, puis un fou qui vise la case faible f7.",
        },
        {
          type: "diagram",
          diagram: CHESS_OPENING,
          alt: "Un échiquier après 1. e4 e5 2. Cf3 Cc6 3. Fc4. Le pion blanc en e4, le cavalier en f3 et le fou en c4 sont en surbrillance, avec une flèche du fou en c4 vers le pion noir en f7.",
          caption: "Après 1. e4 e5 2. Cf3 Cc6 3. Fc4 : pion, cavalier et fou sont sortis, et le fou vise f7.",
        },
        {
          type: "p",
          text: "Méfiez-vous du piège en quatre coups sur f7, le [mat du berger](/fr/guides/mat-du-berger/), et revoyez [le déplacement des pièces aux échecs](/fr/guides/deplacement-des-pieces-aux-echecs/) si quelqu'un a besoin d'un rappel.",
        },
      ],
    },
    {
      heading: "Gratuit, sans compte et sûr pour les enfants",
      blocks: [
        {
          type: "p",
          text: "Les échecs en ligne sur GameLake sont gratuits et sans inscription : chaque joueur reçoit automatiquement un pseudo d'invité la première fois qu'il joue. Pas de chat libre, seulement six émojis sympathiques comme « 👋 Salut ! », « 👍 Bien joué ! » et « 🤝 Belle partie ! » : un enfant peut jouer sans risque contre ses grands-parents ou un copain de classe. Vous pouvez créer un compte plus tard pour retrouver votre progression sur un autre appareil.",
        },
      ],
    },
  ],
  faq: [
    [
      "Peut-on jouer aux échecs en ligne avec un ami gratuitement ?",
      "Oui. Ouvrez le jeu d'échecs sur GameLake, choisissez En ligne, puis Jouer avec un ami, et envoyez le lien. La partie commence quand votre ami l'ouvre.",
    ],
    [
      "Faut-il créer un compte ?",
      "Non. GameLake donne automatiquement un pseudo d'invité à chaque joueur. Vous pouvez créer un compte plus tard pour retrouver votre progression sur un autre appareil.",
    ],
    [
      "Combien de temps a-t-on ?",
      "10 minutes chacun, plus 5 secondes après chaque coup (10 + 5). Les pendules démarrent après le premier coup de chaque joueur ; si la vôtre arrive à zéro, la partie revient à l'autre joueur.",
    ],
    [
      "Qui a les blancs ?",
      "Les couleurs changent à chaque partie. Hops vous dit au début si vous avez les blancs ou les noirs, et ce sont toujours les Blancs qui commencent.",
    ],
    [
      "Peut-on annuler un coup en ligne ?",
      "Non. L'annulation n'existe que contre Hops, en Facile et en Moyen. Contre une vraie personne, chaque coup compte, mais vous pouvez proposer nulle ou abandonner.",
    ],
  ],
  related: ["how-chess-pieces-move", "how-to-set-up-a-chess-board", "how-to-win-chess-in-4-moves"],
};

export default article;
