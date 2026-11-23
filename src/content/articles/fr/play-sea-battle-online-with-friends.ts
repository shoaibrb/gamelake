import { ONLINE_FLEET, ONLINE_MIDGAME } from "../en/play-sea-battle-online-with-friends";
import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "play-sea-battle-online-with-friends",
  slug: "bataille-navale-en-ligne-avec-un-ami",
  game: "battleship",
  title: "Jouer à la bataille navale en ligne avec un ami",
  seoTitle: "Comment jouer à la bataille navale avec un ami | GameLake",
  description:
    "Jouez à la bataille navale en ligne avec un ami : envoyez un lien, cachez vos bateaux en même temps et tirez chacun votre tour. Gratuit, sans compte.",
  published: "2026-11-01",
  updated: "2026-11-01",
  answer:
    "Pour jouer à la bataille navale en ligne avec un ami, ouvrez la [Bataille navale](/fr/jeux/bataille-navale/) sur GameLake, choisissez **En ligne**, puis **Jouer avec un ami**, et envoyez-lui le lien. Dès qu'il l'ouvre, vous cachez vos bateaux en même temps, touchez **Prêt !** et tirez chacun votre tour. C'est gratuit, ça marche sur téléphone comme sur ordinateur, et personne n'a besoin de créer un compte.",
  sections: [
    {
      heading: "Inviter un ami, étape par étape",
      blocks: [
        {
          type: "p",
          text: "La bataille navale, c'est le grand classique où l'on coule les navires de l'autre case par case. Sur GameLake, vous pouvez y jouer contre Hops la tortue, ou contre une vraie personne à une table en ligne. Voici comment lancer une partie avec quelqu'un que vous connaissez :",
        },
        {
          type: "ol",
          items: [
            "Ouvrez la [Bataille navale](/fr/jeux/bataille-navale/) et touchez **En ligne**, à côté de Facile, Moyen et Difficile.",
            "Choisissez **Jouer avec un ami**. GameLake ouvre une table privée pour vous deux et affiche un lien.",
            "Touchez **Partager** pour l'envoyer par SMS, WhatsApp ou toute autre messagerie, ou **Copier le lien** pour le coller vous-même. L'aperçu que reçoit votre ami ressemble à « Lily557 vous invite à jouer à la bataille navale ».",
            "Votre ami touche le lien. Le jeu s'ouvre dans son navigateur et il prend place à votre table, sans téléchargement ni inscription.",
            "La bataille commence dès son arrivée. Gardez la page ouverte en attendant.",
          ],
        },
        {
          type: "tip",
          text: "Votre table reste ouverte jusqu'à une heure : vous pouvez envoyer le lien maintenant et jouer quand votre ami rentre. Touchez **Annuler** si vous changez d'avis.",
        },
      ],
    },
    {
      heading: "Placer ses bateaux et tirer en ligne",
      blocks: [
        {
          type: "p",
          text: "En ligne, les deux joueurs placent leur flotte **en même temps** : personne n'attend l'autre. Touchez **Mélanger les bateaux** jusqu'à ce que la disposition vous plaise, puis **Prêt !**. Vous avez environ une minute ; si le temps est écoulé, une flotte valide est placée au hasard pour vous. Ensuite on tire, et celui qui commence change à chaque partie.",
        },
        {
          type: "diagram",
          diagram: ONLINE_FLEET,
          alt: "Une carte marine de 10 cases sur 10, lettres A à J et chiffres 1 à 10, avec cinq bateaux en bois de 5, 4, 3, 3 et 2 cases. Aucun bateau n'en touche un autre, même par un coin.",
          caption: "Une flotte valide : cinq bateaux droits qui ne se touchent jamais. Mélangez jusqu'à en avoir une qui vous plaît, puis touchez Prêt !",
        },
        {
          type: "table",
          head: ["", "Bataille navale en ligne"],
          rows: [
            ["Joueurs", "2"],
            ["Flotte", "5 bateaux : 5, 4, 3, 3 et 2 cases, qui ne se touchent jamais"],
            ["Temps pour cacher ses bateaux", "Environ 60 secondes (flotte au hasard si le temps est écoulé)"],
            ["Temps par tir", "30 secondes"],
            ["Après un bateau touché ou coulé", "Vous rejouez"],
            ["Temps écoulé sur un tir", "La partie revient à l'autre joueur"],
            ["Connexion perdue", "30 secondes pour revenir"],
          ],
          caption: "La table en ligne suit les mêmes règles que la partie contre Hops, avec un chrono en plus.",
        },
      ],
    },
    {
      heading: "Partie rapide : jouer contre quelqu'un de nouveau",
      blocks: [
        {
          type: "p",
          text: "Pas d'ami sous la main ? Choisissez **Partie rapide**. GameLake vous associe à la prochaine personne qui cherche une partie de bataille navale. Si personne n'arrive en **20 secondes**, Hops prend la place et vous jouez contre lui : vous ne restez jamais devant une mer vide.",
        },
        {
          type: "p",
          text: "Vos victoires contre de vraies personnes comptent dans l'onglet **En ligne** du classement, sous le jeu, pour aujourd'hui, la semaine et depuis toujours. Les parties contre Hops restent dans les classements Facile, Moyen et Difficile.",
        },
      ],
    },
    {
      heading: "Battre une personne, pas un robot",
      blocks: [
        {
          type: "ul",
          items: [
            "**Changez de disposition à chaque partie.** Un ami se souvient de l'endroit où étaient vos bateaux la dernière fois ; Hops, non.",
            "**Cherchez en damier.** Chaque bateau fait au moins deux cases : en visant une case sur deux, vous les trouvez tous.",
            "**Après une touche, tirez autour,** puis suivez la ligne dès que vous avez deux touches alignées.",
            "**Ignorez l'eau autour d'un bateau coulé.** Les bateaux ne se touchent jamais, ces cases sont donc toujours vides.",
            "**Surveillez le chrono.** Trente secondes suffisent largement, mais une trop longue réflexion offre la partie à votre ami.",
          ],
        },
        {
          type: "diagram",
          diagram: ONLINE_MIDGAME,
          alt: "Les eaux de l'adversaire en cours de partie. Un bateau de 3 cases coulé de B5 à D5, avec les cases autour barrées. Deux touches superposées en I5 et I6, avec I4 et I7 entourées comme prochains tirs.",
          caption: "Un bateau coulé (les cases barrées sont forcément de l'eau) et deux touches dans une colonne : tirez en I4 ou en I7.",
        },
        {
          type: "p",
          text: "Pour la méthode complète, lisez la [stratégie de la bataille navale](/fr/guides/strategie-bataille-navale/). Vous débutez ? Commencez par les [règles de la bataille navale](/fr/guides/regles-bataille-navale/).",
        },
      ],
    },
    {
      heading: "Gratuit, sans compte et adapté aux enfants",
      blocks: [
        {
          type: "p",
          text: "Le jeu en ligne ne coûte rien et il n'y a rien à créer. La première fois que vous jouez, GameLake vous donne un pseudo d'invité comme Lily557 : c'est ce nom que voit votre ami. Il n'y a pas de chat libre : les joueurs ne peuvent envoyer que six émojis sympathiques comme « 👋 Salut ! », « 👍 Bien joué ! » et « 🤝 Belle partie ! ». Pour retrouver votre progression sur un autre téléphone ou ordinateur, vous pouvez créer un compte plus tard, mais ce n'est jamais obligatoire.",
        },
      ],
    },
  ],
  faq: [
    [
      "Peut-on jouer à la bataille navale en ligne avec un ami gratuitement ?",
      "Oui. Ouvrez la Bataille navale, choisissez En ligne, puis Jouer avec un ami, et envoyez le lien. Le jeu est gratuit sur téléphone, tablette et ordinateur, sans téléchargement.",
    ],
    [
      "Faut-il un compte pour jouer en ligne ?",
      "Non. GameLake donne automatiquement un pseudo d'invité à chaque joueur. Vous pouvez créer un compte plus tard pour retrouver votre progression sur un autre appareil.",
    ],
    [
      "L'un peut-il jouer sur téléphone et l'autre sur ordinateur ?",
      "Oui. Le jeu tourne dans n'importe quel navigateur récent : un téléphone peut affronter un ordinateur portable, une tablette ou un autre téléphone.",
    ],
    [
      "Que se passe-t-il si personne ne rejoint ma partie ?",
      "La table d'un ami reste ouverte jusqu'à une heure. En Partie rapide, si personne n'arrive en 20 secondes, Hops la tortue prend la place et vous jouez contre lui.",
    ],
    [
      "Peut-on rejouer après une partie ?",
      "Oui. À la fin, les deux joueurs touchent Revanche. La table garde le score d'une partie à l'autre, et celui qui tire en premier change à chaque fois.",
    ],
  ],
  related: ["how-to-play-sea-battle", "sea-battle-strategy", "play-4-in-a-row-online-with-friends"],
};

export default article;
