import type { TranslatedArticle } from "../types";

// Every game's how-to-play guide in every language (Shoaib, 23 Nov 2026).
const article: TranslatedArticle = {
  source: "how-to-play-color-lines",
  slug: "regles-lignes-de-couleurs",
  game: "colorlines",
  title: "Lignes de Couleurs : règles, points et astuces",
  seoTitle: "Lignes de Couleurs : règles du jeu | GameLake",
  description: "Les règles de Lignes de Couleurs (Color Lines) : déplacer les boules par des chemins libres, en aligner cinq, les trois nouvelles boules et les points.",
  published: "2026-11-23",
  updated: "2026-11-23",
  answer: "Dans Lignes de Couleurs, vous déplacez **une boule par tour** vers n'importe quelle case libre qu'elle peut atteindre par des **cases vides** (haut, bas, gauche ou droite). Alignez **cinq boules ou plus d'une couleur** en ligne, en colonne ou en diagonale : elles **disparaissent et rapportent des points**. Un coup qui n'aligne rien fait entrer **trois nouvelles boules**, et la partie s'arrête quand le plateau de 9 × 9 est **plein**.",
  sections: [
    {
      "heading": "Le plateau et les boules",
      "blocks": [
        {
          "type": "p",
          "text": "On joue sur un plateau de 9 × 9 cases où sont posées quelques boules de verre. Trois autres attendent dans la rangée des suivantes : vous voyez toujours quelles couleurs arrivent après votre coup. Facile se joue avec cinq couleurs, Normal avec six et Difficile avec sept ; moins de couleurs, c'est des lignes plus faciles à finir."
        },
        {
          "type": "ul",
          "items": [
            "Touchez une boule pour la soulever, puis une case vide. La boule y roule par le chemin le plus court.",
            "Elle ne part que si **un chemin de cases vides** relie les deux. Les boules ne sautent jamais par-dessus les autres et ne vont pas en diagonale.",
            "[Jouez à Lignes de Couleurs](/fr/jeux/lignes-de-couleurs/) gratuitement, sans téléchargement."
          ]
        }
      ]
    },
    {
      "heading": "Faire des lignes et marquer",
      "blocks": [
        {
          "type": "p",
          "text": "Cinq boules ou plus d'une couleur alignées disparaissent d'un coup : à l'horizontale, à la verticale ou sur l'une des deux diagonales. Un coup qui fait une ligne n'amène pas de nouvelles boules : une bonne série de lignes garde le plateau dégagé."
        },
        {
          "type": "ul",
          "items": [
            "Cinq boules : **10 points**. Six : 12. Sept : 16. Huit : 22. Neuf : 30.",
            "Une **croix** (deux lignes passant par la même boule) retire toutes les boules des deux lignes et compte comme un grand coup.",
            "Si les nouvelles boules tombent en formant une ligne de cinq, elle disparaît aussi et compte pour vous."
          ]
        }
      ]
    },
    {
      "heading": "Astuces",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "**Gardez le centre libre.** Une boule au centre va presque partout ; les boules entassées dans les coins restent bloquées.",
            "**Préparez plusieurs lignes à la fois.** Deux ou trois lignes à qui il manque une ou deux boules donnent aux nouvelles boules de bonnes chances de vous aider.",
            "**Regardez les suivantes.** Si une couleur que vous alignez arrive, laissez-lui de la place près de votre ligne.",
            "**Ne bouchez pas vos chemins.** Avant de jouer, vérifiez que les boules dont vous aurez besoin peuvent encore sortir.",
            "**Demandez à Hops.** Touchez son visage pour un bon coup (la partie compte alors comme entraînement, hors classements)."
          ]
        }
      ]
    },
    {
      "heading": "Le plateau du jour et le défi",
      "blocks": [
        {
          "type": "p",
          "text": "Le plateau du jour est le même pour tous chaque jour, en niveau Normal, et vous n'avez qu'un essai. Dans le défi, vous et un ami avez la même graine : les mêmes boules arrivent aux mêmes endroits. Chacun joue 75 coups, et le meilleur score gagne. Envoyez le lien ou utilisez la partie rapide."
        }
      ]
    }
  ],
  related: ["how-to-play-color-by-number"],
  faq: [["Une boule peut-elle aller en diagonale ?", "Non. Une boule se déplace par les cases vides vers le haut, le bas, la gauche ou la droite. Les lignes qui disparaissent, elles, peuvent être en diagonale."], ["Les nouvelles boules sont-elles placées pour compliquer la partie ?", "Non. Elles tombent sur des cases vides au hasard, selon la graine de la partie. Elles ne regardent jamais votre façon de jouer."], ["Lignes de Couleurs est-il gratuit ?", "Oui. Il est gratuit sur téléphone et ordinateur, sans compte ni téléchargement."], ["Quel est un bon score ?", "En Normal, quelques centaines de points font une bonne partie ; dépassez 700 pour trois étoiles. Facile et Difficile ont leurs propres seuils."]],
};

export default article;
