import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "card-games-for-couples",
  slug: "jeux-de-cartes-pour-couples",
  game: "cribbage",
  title: "Jeux de cartes pour couples : 6 jeux géniaux à deux",
  seoTitle: "Jeux de cartes pour couples : les meilleurs | GameLake",
  description:
    "Les meilleurs jeux de cartes pour couples : Cribbage, Truco, Jeu de Mémoire, Dame de pique, Spades et Pinochle. Comment jouer à deux, et ensemble en ligne.",
  published: "2026-11-07",
  updated: "2026-11-07",
  answer:
    "Le meilleur jeu de cartes pour couples est le **Cribbage** : il a été conçu pour deux joueurs, une partie dure environ 15 minutes et l'avantage change sans arrêt de camp. Pour quelque chose de plus léger, essayez le **Jeu de Mémoire** ; pour le bluff et les taquineries, le **Truco**. Tous sont gratuits pour [jouer ensemble en ligne](/fr/jeux-pour-couples/), sur le même canapé ou à distance.",
  sections: [
    {
      heading: "Le choix rapide",
      blocks: [
        {
          type: "table",
          head: ["Jeu", "Idéal pour", "Durée", "S'apprend en"],
          rows: [
            ["[Cribbage](/fr/jeux/cribbage/)", "Une soirée classique à deux", "15 min", "10 minutes"],
            ["[Truco](/fr/jeux/truco/)", "Bluffer et se taquiner", "10 min", "15 minutes"],
            ["[Jeu de Mémoire](/fr/jeux/jeu-de-memoire/)", "Une partie douce, sans stress", "5 min", "1 minute"],
            ["[Dame de pique](/fr/jeux/dame-de-pique/)", "Les couples qui aiment une petite revanche", "15 min", "5 minutes"],
            ["[Spades](/fr/jeux/spades/)", "Annoncer et planifier", "20 min", "10 minutes"],
            ["[Pinochle](/fr/jeux/pinochle/)", "Les fans de cartes qui veulent de la profondeur", "20 min", "20 minutes"],
          ],
          caption: "Les six sont gratuits sur GameLake, sans téléchargement ni inscription.",
        },
      ],
    },
    {
      heading: "1. Cribbage : le grand classique à deux",
      blocks: [
        {
          type: "p",
          text: "Le cribbage est le jeu de cartes le plus souvent conseillé aux couples, et pour cause : la version standard se joue **à deux exactement**. Chacun reçoit six cartes et en écarte deux au **crib**, une main bonus pour le donneur. Ensuite, vous posez vos cartes à tour de rôle en marquant pour les quinze, les paires et les suites, puis vous comptez vos mains. Le premier à **121** gagne.",
        },
        {
          type: "diagram",
          diagram: { kind: "cards", columns: [{ up: ["5♥"] }, { up: ["5♣"] }, { up: ["J♦"] }, { up: ["Q♠"] }, { up: ["5♠"] }], ring: ["c4"], note: "Main de quatre + carte de coupe (entourée)" },
          alt: "Une main de cribbage : 5 de cœur, 5 de trèfle, valet de carreau et dame de pique, avec le 5 de pique retourné comme carte de coupe, entouré.",
          caption: "Trois 5 et deux figures avec le 5♠ en coupe font beaucoup de quinze : cette main vaut 20.",
        },
        {
          type: "p",
          text: "Pourquoi ça marche en couple : le score fait des allers-retours, personne n'est hors course avant la toute fin, et le décompte (« quinze deux, quinze quatre… ») devient un petit rituel partagé. En ligne, le décompte se fait tout seul. Vous débutez ? Commencez par les [règles du cribbage](/fr/guides/regles-du-cribbage/).",
        },
      ],
    },
    {
      heading: "2. Truco : pour les couples qui adorent bluffer",
      blocks: [
        {
          type: "p",
          text: "Le truco est le jeu de cartes de l'Argentine, de l'Uruguay et du sud du Brésil, et tout repose sur l'art de **démasquer le bluff de l'autre**. Chaque main ne compte que trois cartes, mais vous pouvez faire monter l'enjeu à tout moment en annonçant « truco », et l'autre joueur doit accepter, relancer ou abandonner. C'est rapide, bruyant et parfait pour se chambrer gentiment.",
        },
        {
          type: "tip",
          text: "Jouez d'abord quelques parties en 15 points. Quand vous savez tous les deux quand annoncer le truco, passez à la partie complète en 30.",
        },
      ],
    },
    {
      heading: "3. Jeu de Mémoire : le plus doux",
      blocks: [
        {
          type: "p",
          text: "Si vous voulez un jeu qui parle plus de vous deux que de la victoire, retournez les cartes face cachée et **cherchez les paires chacun votre tour**. Une paire trouvée, et vous rejouez. Une manche dure environ cinq minutes, tout le monde peut y jouer et on discute facilement en même temps.",
        },
      ],
    },
    {
      heading: "4. Dame de pique et Spades à deux joueurs",
      blocks: [
        {
          type: "p",
          text: "La Dame de pique et le Spades sont des jeux de plis à quatre, mais ils fonctionnent en couple en ligne : **asseyez-vous à la même table et l'ordinateur prend les places libres**. À la [Dame de pique](/fr/jeux/dame-de-pique/), vous évitez de ramasser les cœurs et la dame de pique, sauf si vous visez tout et tentez le grand chelem. Au [Spades](/fr/jeux/spades/), vous annoncez combien de plis vous allez gagner, et le pique bat toujours les autres couleurs.",
        },
        {
          type: "ul",
          items: [
            "**La Dame de pique** convient aux couples qui aiment une petite revanche : se passer trois mauvaises cartes, c'est la moitié du plaisir.",
            "**Le Spades** convient aux couples qui aiment planifier : une bonne annonce compte plus que de bonnes cartes.",
          ],
        },
      ],
    },
    {
      heading: "5. Pinochle : quand vous voulez de la profondeur",
      blocks: [
        {
          type: "p",
          text: "Le pinochle se joue avec un jeu spécial de 48 cartes, avec deux exemplaires de chaque carte du 9 à l'as. On marque en **montrant des combinaisons** (comme une suite à l'atout ou quatre rois), puis en remportant des plis. Il est plus long à apprendre que les autres, et c'est justement pour ça que certains couples l'adorent : il y a toujours de quoi progresser. Le [guide du pinochle](/fr/guides/regles-du-pinochle/) explique les règles pas à pas.",
        },
      ],
    },
    {
      heading: "Comment jouer aux cartes ensemble en ligne",
      blocks: [
        {
          type: "ol",
          items: [
            "Ouvrez le jeu et choisissez **En ligne**.",
            "Touchez **Jouer avec un ami**, créez la table et envoyez à votre partenaire le lien ou le code de la table (6 caractères).",
            "Votre partenaire l'ouvre sur son téléphone ou son ordinateur et vous rejoint aussitôt. Aucun de vous n'a besoin de compte.",
          ],
        },
        {
          type: "p",
          text: "Ça marche de la même façon sur le même canapé ou dans deux pays différents. Pour d'autres idées à deux au-delà des cartes, voyez notre liste complète de [jeux pour couples](/fr/jeux-pour-couples/).",
        },
      ],
    },
  ],
  faq: [
    ["Quel est le meilleur jeu de cartes à 2 ?", "Le cribbage est le grand classique à deux : il a été conçu pour deux joueurs, les parties sont courtes et l'avantage change souvent de camp. Pour le bluff et les taquineries, le truco est un excellent deuxième choix."],
    ["À quels jeux de cartes les couples peuvent-ils jouer en ligne gratuitement ?", "Sur GameLake, vous pouvez jouer ensemble en ligne et gratuitement au Cribbage, au Truco, au Jeu de Mémoire, à la Dame de pique, au Spades et au Pinochle, sans téléchargement ni inscription. L'un de vous crée une table et envoie le lien."],
    ["Peut-on jouer à la Dame de pique à 2 ?", "La version standard se joue à quatre. En ligne, deux personnes peuvent s'asseoir à une table et l'ordinateur occupe les deux autres places : la partie se joue donc de la même façon."],
    ["Quel jeu de cartes facile choisir en couple ?", "Le Jeu de Mémoire est le plus facile : retournez deux cartes, et gardez-les si elles sont identiques. Pour un vrai jeu de cartes qui s'apprend vite, essayez la Dame de pique."],
    ["Existe-t-il des jeux de cartes pour les couples à distance ?", "Oui. Tous ces jeux se jouent en ligne : choisissez En ligne, puis Jouer avec un ami, créez la table, envoyez le lien à votre partenaire et jouez depuis des villes ou des pays différents."],
  ],
  related: ["how-to-play-cribbage", "how-to-play-truco", "how-to-play-hearts", "how-to-play-pinochle"],
};

export default article;
