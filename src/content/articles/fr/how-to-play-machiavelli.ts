import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "slug": "comment-jouer-a-machiavelli",
  "source": "how-to-play-machiavelli",
  "game": "machiavelli",
  "title": "Comment jouer à Machiavelli : la distribution et tes premiers tours",
  "seoTitle": "Jouer à Machiavelli : cartes et premiers tours | GameLake",
  "description": "Comment jouer à Machiavelli pas à pas : combien de cartes tu reçois, que faire à ton premier tour, comment réarranger la table et jouer en ligne.",
  "published": "2026-11-08",
  "updated": "2026-11-08",
  "answer": "**À Machiavelli, tu reçois 13 cartes d'un paquet de 108 et tu cherches à vider ta main le premier.** Toutes les combinaisons sont posées sur une table commune. À ton tour, tu ajoutes au moins une carte de ta main et tu peux réarranger la table, du moment que chaque combinaison est valide à la fin. Si tu ne peux pas jouer, tu pioches une carte. Le premier joueur qui n'a plus de cartes gagne.",
  "sections": [
    {
      "heading": "Combien de cartes reçois-tu ?",
      "blocks": [
        {
          "type": "p",
          "text": "**13 chacun**, à partir de deux jeux plus quatre jokers (108 cartes). Le reste forme la pioche et la table est vide au départ. Tu peux jouer à 2, 3 ou 4 joueurs."
        }
      ]
    },
    {
      "heading": "Tes premiers tours",
      "blocks": [
        {
          "type": "ol",
          "items": [
            "Cherche dans ta main des **brelans** (trois cartes de même valeur dans des couleurs différentes) et des **suites** (trois cartes qui se suivent dans une même couleur).",
            "Si tu en as une, pose-la sur la table : c'est un tour valide.",
            "Si tu n'as aucune combinaison, pioche une carte et passe ton tour."
          ]
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "cards",
            "columns": [
              {
                "up": [
                  "7♠",
                  "7♥",
                  "7♦"
                ]
              }
            ]
          },
          "alt": "Trois sept de couleurs différentes.",
          "caption": "Ta première combinaison peut être aussi simple que ce brelan."
        }
      ]
    },
    {
      "heading": "Ajouter des cartes à la table",
      "blocks": [
        {
          "type": "p",
          "text": "Dès qu'il y a des combinaisons sur la table, cherche les cartes qui s'y ajoutent : un 9♦ prolonge la suite 5♦–8♦, une quatrième couleur complète un brelan. Les tours les plus faciles consistent simplement à ajouter une carte."
        }
      ]
    },
    {
      "heading": "Réarranger la table",
      "blocks": [
        {
          "type": "p",
          "text": "C'est ce qui rend Machiavelli si particulier. Tu peux prendre des cartes d'une combinaison pour en former une autre, couper une longue suite et déplacer des jokers, à condition que chaque combinaison soit valide quand tu as fini et que tu aies ajouté une carte de ta main."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "cards",
            "columns": [
              {
                "up": [
                  "3♣",
                  "4♣",
                  "5♣",
                  "6♣",
                  "7♣",
                  "8♣",
                  "9♣"
                ]
              }
            ]
          },
          "alt": "Une suite de sept trèfles.",
          "caption": "Une suite de sept cartes peut être coupée en deux."
        }
      ]
    },
    {
      "heading": "Jouer à Machiavelli en ligne",
      "blocks": [
        {
          "type": "p",
          "text": "Dans [Machiavelli sur GameLake](/fr/jeux/machiavelli/), tu peux jouer contre Hops, Shelly et Pip, ou ouvrir une **table en ligne** pour jusqu'à 4 amis : partage le lien d'invitation et Hops complète les places vides. En jeu, touche des cartes (dans ta main ou sur la table), puis appuie sur **Nouvelle combinaison** ou sur le **+** à côté d'une combinaison, et sur **Fin du tour** quand la table est valide. **Apprends-moi** te montre le prochain coup. Consulte les [règles](/fr/guides/regles-machiavelli/) pour les détails."
        }
      ]
    },
    {
      "heading": "Erreurs courantes",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "Terminer ton tour avec une combinaison qui n'est pas encore valide.",
            "Jouer un joker alors qu'une carte normale ferait l'affaire.",
            "Attendre trop longtemps pour jouer les cartes qui s'ajoutent à la table."
          ]
        }
      ]
    }
  ],
  "faq": [
    [
      "Combien de cartes distribue-t-on à Machiavelli ?",
      "13 à chaque joueur, à partir d'un paquet de 108 cartes (deux jeux et quatre jokers)."
    ],
    [
      "Qui commence à Machiavelli ?",
      "Les joueurs jouent chacun leur tour, dans l'ordre. Contre Hops, c'est toi qui commences ; aux tables en ligne, le premier joueur change à chaque partie."
    ],
    [
      "Puis-je jouer à Machiavelli en ligne gratuitement ?",
      "Oui. Tu peux jouer à Machiavelli sur GameLake contre Hops ou à une table en ligne avec des amis."
    ],
    [
      "Combien de joueurs peuvent jouer à Machiavelli ?",
      "De 2 à 4 joueurs."
    ],
    [
      "Puis-je déplacer des cartes d'une combinaison à une autre ?",
      "Oui, tant que chaque combinaison est valide à la fin de ton tour et que tu as ajouté au moins une carte de ta main."
    ]
  ],
  "related": [
    "machiavelli-rules",
    "machiavelli-strategy"
  ]
};

export default article;
