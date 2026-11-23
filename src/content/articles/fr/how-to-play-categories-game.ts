import type { TranslatedArticle } from "../types";

// Every game's how-to-play guide in every language (Shoaib, 23 Nov 2026).
const article: TranslatedArticle = {
  source: "how-to-play-categories-game",
  slug: "regles-du-petit-bac",
  game: "stop",
  title: "Règles du Petit Bac : comment jouer et gagner",
  seoTitle: "Règles du Petit Bac : comment jouer | GameLake",
  description: "Les règles du Petit Bac : la lettre, les huit catégories, crier STOP, les points 10 et 5 et des conseils pour gagner, contre Hops ou entre amis.",
  published: "2026-11-23",
  updated: "2026-11-23",
  answer: "Au Petit Bac, on tire une **lettre** et chacun écrit **une réponse par catégorie** qui commence par elle : un pays, une ville, un animal, un prénom, etc. Le premier qui remplit **toutes les catégories** crie **STOP** et tout le monde pose son stylo. Une réponse que **personne d'autre n'a donnée vaut 10**, une réponse donnée par **deux joueurs ou plus vaut 5**, et une case vide ou fausse vaut 0. Après cinq lettres, celui qui a le plus de points gagne.",
  sections: [
    {
      "heading": "Le but : un mot dans chaque catégorie",
      "blocks": [
        {
          "type": "p",
          "text": "Chaque manche a une lettre et huit catégories. Vous devez remplir les huit avec de vraies réponses qui commencent par cette lettre, plus vite que les autres et avec des mots auxquels ils n'ont pas pensé. Le jeu a beaucoup de noms : Petit Bac en France, Stop ailleurs, Stadt Land Fluss en Allemagne, Nomi Cose Città en Italie, İsim Şehir en Turquie et Adedonha au Brésil. Le jeu de société Scattergories est né de la même idée."
        },
        {
          "type": "ul",
          "items": [
            "Chaque manche tire **8 des 10 catégories** : pays, ville, animal, fruit ou légume, prénom, métier, plat, vêtement, objet de la maison et couleur.",
            "Une manche dure au plus **90 secondes**. Quand quelqu'un crie STOP, les autres ont **3 secondes** pour finir le mot en cours.",
            "Une partie, c'est **5 lettres** contre Hops, et 3 ou 5 lettres en ligne.",
            "[Jouez au Petit Bac](/fr/jeux/petit-bac/) gratuitement, sans téléchargement."
          ]
        }
      ]
    },
    {
      "heading": "Crier STOP",
      "blocks": [
        {
          "type": "p",
          "text": "Vous ne pouvez crier STOP que lorsque vos huit réponses commencent par la lettre (une coche verte apparaît à côté de chacune). Le crier tôt est la meilleure arme du jeu : les autres perdent les réponses qu'ils n'avaient pas encore écrites. Si personne ne crie STOP, les stylos se posent à la fin du temps."
        }
      ]
    },
    {
      "heading": "Les points",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "**10 points** : une bonne réponse que personne d'autre n'a donnée.",
            "**5 points** : une bonne réponse qu'un autre a aussi donnée (Mexique et Mexique).",
            "**0 point** : une case vide, une réponse avec une autre lettre ou une réponse barrée par la table.",
            "Les accents ne comptent pas (é vaut e), les majuscules non plus."
          ]
        },
        {
          "type": "p",
          "text": "Hops vérifie les réponses dans son carnet de mots. Si vous écrivez une vraie réponse qu'il ne connaît pas, touchez Je la compte : elle rapporte des points, et la partie compte comme entraînement pour que les classements restent justes. En ligne, les réponses absentes du carnet comptent sauf si au moins la moitié des autres joueurs les barrent."
        }
      ]
    },
    {
      "heading": "Conseils pour gagner",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "**Remplissez d'abord les cases faciles.** Prénoms, pays et animaux viennent vite ; gardez couleurs et objets pour la fin.",
            "**Visez l'original.** Une réponse rare vaut le double d'une réponse courante. Si tout le monde écrit Mexique pour M, Malte rapporte le double.",
            "**Surveillez la table.** Quand quelqu'un approche des huit, écrivez *quelque chose* dans chaque case plutôt que de chercher le mot parfait.",
            "**Les nuances et les espèces comptent.** Magenta et menthe sont des couleurs ; marmotte et morse sont des animaux autant que mouton.",
            "**Criez STOP dès que possible.** Sauf si vous êtes loin derrière, finir le premier enlève des points à tous les autres."
          ]
        }
      ]
    },
    {
      "heading": "Jouer en ligne entre amis",
      "blocks": [
        {
          "type": "p",
          "text": "Touchez En ligne sur la carte de départ, créez une table et envoyez le lien à vos amis. De 2 à 8 personnes reçoivent la même lettre, et personne ne voit les mots des autres avant que les stylos soient posés. Ensuite, toutes les réponses s'affichent côte à côte, pour rire des doublons et barrer les inventions. Hops prend les places libres."
        }
      ]
    }
  ],
  related: ["best-starting-words"],
  faq: [["Combien de joueurs au Petit Bac ?", "Autant que vous voulez. Contre Hops, vous êtes deux ; en ligne, de 2 à 8 personnes par table."], ["Quelles catégories sont utilisées ?", "Pays, ville, animal, fruit ou légume, prénom, métier, plat, vêtement, objet de la maison et couleur. Chaque lettre en utilise huit."], ["Quelles lettres sortent ?", "Seulement des lettres par lesquelles commencent beaucoup de mots, pour que chaque catégorie ait des réponses. Les lettres difficiles comme K, Q, W, X, Y et Z ne sortent pas."], ["Y a-t-il un Petit Bac du jour ?", "Oui. Chaque jour, tout le monde a la même lettre et les mêmes catégories, avec 90 secondes pour les remplir seul."]],
};

export default article;
