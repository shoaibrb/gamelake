import { LUDO_FOUR, LUDO_SAFE } from "../en/play-ludo-online-with-friends";
import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "play-ludo-online-with-friends",
  slug: "petits-chevaux-en-ligne-avec-des-amis",
  game: "ludo",
  title: "Jouer aux petits chevaux en ligne avec des amis (2 à 4 joueurs)",
  seoTitle: "Petits chevaux en ligne avec des amis | GameLake",
  description:
    "Jouez aux petits chevaux en ligne avec 2 à 4 amis : un seul lien à envoyer, et Hops prend les places libres. Gratuit, sans appli ni compte.",
  published: "2026-11-04",
  updated: "2026-11-04",
  answer:
    "Pour jouer aux petits chevaux en ligne avec des amis, ouvrez le jeu des [petits chevaux](/fr/jeux/petits-chevaux/) sur GameLake, touchez **En ligne**, choisissez **Jouer avec un ami**, indiquez **2, 3 ou 4 joueurs** et envoyez le même lien à tout le monde. La partie commence quand toutes les places sont prises, ou touchez **Commencer avec Hops** : Hops la grenouille prendra les places libres. C'est gratuit, ça tourne dans le navigateur sur n'importe quel téléphone ou ordinateur, et personne n'a besoin de télécharger une appli ni de créer un compte.",
  sections: [
    {
      heading: "Lancer une partie entre amis",
      blocks: [
        {
          type: "ol",
          items: [
            "Ouvrez le jeu des [petits chevaux](/fr/jeux/petits-chevaux/) et touchez **En ligne**, à côté de Facile, Moyen, Difficile et Entre amis.",
            "Choisissez **Jouer avec un ami**, puis le nombre de joueurs : **2, 3 ou 4**.",
            "Touchez **Partager** pour envoyer le lien sur le groupe de la famille ou dans une conversation, ou **Copier le lien**. L'aperçu ressemble à « Ripple318 vous invite à jouer aux petits chevaux ».",
            "Chaque ami qui touche le lien prend la place libre suivante. L'écran indique combien de joueurs sont arrivés, par exemple « 2 sur 4 à la table ».",
            "Quand toutes les places sont prises, la partie démarre toute seule. Si quelqu'un ne peut pas venir, l'hôte peut toucher **Commencer avec Hops** dès qu'au moins un ami a rejoint la table : Hops joue alors les places vides.",
          ],
        },
        {
          type: "diagram",
          diagram: LUDO_FOUR,
          alt: "Un plateau de petits chevaux avec une mare de couleur dans chaque coin, chacune avec quatre pions : rose en bas à gauche, vert clair en haut à gauche, jaune en haut à droite et bleu en bas à droite.",
          caption: "Jusqu'à quatre joueurs à la même table en ligne, une couleur chacun.",
        },
        {
          type: "tip",
          text: "Vous êtes tous dans la même pièce ? Choisissez **Entre amis** au lieu d'En ligne et passez-vous le téléphone : de 2 à 4 joueurs sur un seul écran.",
        },
      ],
    },
    {
      heading: "Comment se passe une partie en ligne",
      blocks: [
        {
          type: "p",
          text: "Ce sont les règles classiques que vous connaissez déjà du jeu de plateau : il faut un **6** pour sortir de sa mare, un 6 fait rejouer mais **trois 6 de suite** font perdre le tour, tomber sur un adversaire le renvoie chez lui, les étoiles et les cases de départ sont protégées, et il faut le **nombre exact** pour arriver. En ligne, le dé est lancé sur le serveur de GameLake : personne ne peut le truquer.",
        },
        {
          type: "table",
          head: ["", "Petits chevaux en ligne"],
          rows: [
            ["Joueurs", "2, 3 ou 4 (Hops peut prendre les places libres)"],
            ["Temps par tour", "20 secondes"],
            ["Temps écoulé", "À 3 ou 4 joueurs : Hops joue à votre place. À 2 joueurs : vous perdez la partie"],
            ["Un joueur s'en va", "À 3 ou 4 joueurs, Hops reprend ses pions"],
            ["Connexion perdue", "30 secondes pour revenir"],
            ["Qui commence", "Ça change à chaque partie"],
          ],
          caption: "À une table en ligne, la partie avance : personne n'attend un joueur parti faire autre chose.",
        },
        {
          type: "diagram",
          diagram: LUDO_SAFE,
          alt: "Le plateau de petits chevaux avec huit cases entourées en vert clair : les quatre cases de départ colorées et les quatre étoiles. Un pion rose et un pion jaune partagent une étoile.",
          caption: "Les cases protégées (entourées) : quatre cases de départ et quatre étoiles. Personne ne peut y être pris.",
        },
      ],
    },
    {
      heading: "Partie rapide : jouer contre quelqu'un de nouveau",
      blocks: [
        {
          type: "p",
          text: "Envie de jouer tout de suite ? **Partie rapide** vous associe à la prochaine personne qui cherche une partie de petits chevaux, pour un duel à deux joueurs. Si personne n'arrive en **20 secondes**, Hops prend la place. Vos victoires contre de vraies personnes comptent dans l'onglet **En ligne** du classement, sous le jeu.",
        },
      ],
    },
    {
      heading: "Astuces pour battre vos amis",
      blocks: [
        {
          type: "ul",
          items: [
            "**Sortez vos pions tôt.** Plus vous avez de pions sur le parcours, plus chaque lancer vous laisse de choix.",
            "**Ne vous arrêtez pas une à six cases devant un adversaire.** C'est exactement là que n'importe quel lancer peut vous prendre.",
            "**Servez-vous des étoiles.** Un pion posé sur une étoile ou une case de départ ne peut pas être renvoyé chez lui.",
            "**Prenez le pion le plus avancé.** C'est en le renvoyant chez lui que vous faites perdre le plus à votre ami.",
            "**Attention au chrono de 20 secondes.** Décidez vite : à plusieurs, Hops joue à votre place quand le temps est écoulé, et à deux, un temps dépassé fait perdre la partie.",
          ],
        },
        {
          type: "p",
          text: "Toutes les règles sont dans [les règles des petits chevaux](/fr/guides/regles-des-petits-chevaux/), et la [stratégie aux petits chevaux](/fr/guides/strategie-petits-chevaux/) explique quand foncer, quand attendre et quand partir à la chasse.",
        },
      ],
    },
    {
      heading: "Gratuit, sans appli ni compte",
      blocks: [
        {
          type: "p",
          text: "Les petits chevaux de GameLake se jouent dans le navigateur : pas d'appli à installer, rien à payer. La première fois que vous jouez, vous recevez automatiquement un pseudo d'invité comme Ripple318. Pas de chat libre, seulement six émojis sympathiques comme « 👋 Salut ! » et « 🤝 Belle partie ! » : de quoi jouer tranquillement en famille et avec les enfants. Vous pouvez créer un compte plus tard pour retrouver votre progression sur un autre appareil.",
        },
      ],
    },
  ],
  faq: [
    [
      "Peut-on jouer aux petits chevaux en ligne avec des amis gratuitement ?",
      "Oui. Ouvrez le jeu des petits chevaux sur GameLake, choisissez En ligne, puis Jouer avec un ami, indiquez 2, 3 ou 4 joueurs et envoyez le lien. C'est gratuit, sans appli à télécharger.",
    ],
    [
      "À combien peut-on jouer aux petits chevaux en ligne ?",
      "De deux à quatre. Si moins d'amis que prévu vous rejoignent, l'hôte peut toucher Commencer avec Hops et Hops joue les places vides.",
    ],
    [
      "Mes amis doivent-ils créer un compte ?",
      "Non. Chacun reçoit automatiquement un pseudo d'invité. Le compte est facultatif : il sert à retrouver votre progression sur un autre appareil.",
    ],
    [
      "Que se passe-t-il si quelqu'un quitte la partie ?",
      "À trois ou quatre joueurs, Hops reprend ses pions et la partie continue. À deux joueurs, celui qui reste gagne.",
    ],
    [
      "Peut-on jouer aux petits chevaux sur un seul téléphone ?",
      "Oui. Choisissez Entre amis au lieu d'En ligne et passez-vous le téléphone : de 2 à 4 joueurs sur un seul écran.",
    ],
  ],
  related: ["how-to-play-ludo", "ludo-strategy", "play-4-in-a-row-online-with-friends"],
};

export default article;
