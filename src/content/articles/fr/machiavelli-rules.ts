import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "slug": "regles-machiavelli",
  "source": "machiavelli-rules",
  "game": "machiavelli",
  "title": "Règles du Machiavelli : combinaisons, remaniement de la table et victoire",
  "seoTitle": "Règles du Machiavelli : comment fonctionne le jeu | GameLake",
  "description": "Les règles du Machiavelli (rami italien) : 108 cartes, 13 chacun, combinaisons communes à remanier, jokers, pioche si tu ne peux pas jouer, victoire.",
  "published": "2026-11-08",
  "updated": "2026-11-08",
  "answer": "**Le Machiavelli est un rami italien pour 2 à 4 joueurs, avec deux jeux de cartes et quatre jokers (108 cartes), où toutes les combinaisons sont posées sur une seule table commune.** Chacun reçoit 13 cartes. À ton tour, tu peux défaire la table et la reconstruire comme tu veux, tant qu'à la fin **chaque combinaison est valide et que tu as ajouté au moins une carte de ta main**. Si tu ne peux pas jouer, tu pioches une carte. **Le premier joueur qui vide sa main gagne.**",
  "sections": [
    {
      "heading": "Les cartes et la distribution",
      "blocks": [
        {
          "type": "p",
          "text": "On utilise deux jeux de 52 cartes et quatre jokers (**108 cartes**). Distribue **13 cartes à chaque joueur** ; le reste forme la pioche. La table est vide au départ. Il n'y a ni score ni points d'ouverture : le Machiavelli est une simple course pour vider sa main."
        }
      ]
    },
    {
      "heading": "Les combinaisons valides",
      "blocks": [
        {
          "type": "p",
          "text": "Une combinaison compte au moins 3 cartes. Un **groupe** (brelan ou carré) réunit 3 ou 4 cartes de même valeur et de couleurs différentes ; une **suite** réunit 3 cartes consécutives ou plus de la même couleur."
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
          "alt": "Trois sept de couleurs différentes : un groupe.",
          "caption": "Un groupe : même valeur, couleurs différentes."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "cards",
            "columns": [
              {
                "up": [
                  "5♦",
                  "6♦",
                  "7♦",
                  "8♦"
                ]
              }
            ]
          },
          "alt": "Du cinq au huit de carreau : une suite.",
          "caption": "Une suite : des cartes consécutives d'une même couleur."
        },
        {
          "type": "p",
          "text": "L'As est **bas ou haut, jamais les deux** : As-2-3 et Dame-Roi-As sont valides, Roi-As-2 ne l'est pas. Une combinaison ne peut contenir **qu'un seul joker**."
        }
      ]
    },
    {
      "heading": "Un tour de jeu",
      "blocks": [
        {
          "type": "ol",
          "items": [
            "**Remanie** la table si tu veux : coupe des suites, assemble des combinaisons, déplace des cartes d'une combinaison à l'autre, récupère un joker en mettant à sa place la vraie carte.",
            "**Ajoute** au moins une carte de ta main sur la table, dans une nouvelle combinaison ou une combinaison existante.",
            "**Vérifie** : chaque combinaison sur la table doit être valide et aucune carte de la table ne doit disparaître. Ensuite, le tour passe.",
            "Si tu ne peux pas ou ne veux pas jouer, **pioche une carte** et ton tour se termine."
          ]
        }
      ]
    },
    {
      "heading": "Ce que tu peux faire avec la table",
      "blocks": [
        {
          "type": "p",
          "text": "Comme la table est commune, tu peux libérer des cartes posées par les autres. Une suite de sept cartes peut être coupée en deux suites de trois, en laissant la carte du milieu pour ton propre groupe."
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
          "alt": "Une suite de sept trèfles, du trois au neuf.",
          "caption": "Sept cartes à la suite : coupe-la en deux et le 6♣ est libre pour une autre combinaison."
        },
        {
          "type": "ul",
          "items": [
            "Prends la carte du bout d'une suite de 4 cartes ou plus, ou une carte d'un carré, et utilise-la dans une nouvelle combinaison.",
            "Coupe une suite de 7 cartes ou plus en deux pour récupérer la carte du milieu.",
            "Remplace un joker par la carte qu'il représente et utilise le joker ailleurs."
          ]
        }
      ]
    },
    {
      "heading": "Victoire et partie bloquée",
      "blocks": [
        {
          "type": "p",
          "text": "**Le premier joueur qui n'a plus de cartes en main gagne.** Si la pioche est épuisée et que personne ne peut jouer pendant un tour complet, la partie s'arrête et le joueur avec **le moins de points en main** l'emporte (As 11, 10 et figures 10, joker 25, les autres cartes valent leur valeur). En cas d'égalité de points, c'est match nul."
        },
        {
          "type": "p",
          "text": "Essaie le [Machiavelli contre Hops](/fr/jeux/machiavelli/) et appuie sur **Apprends-moi**, ou lis [comment jouer au Machiavelli](/fr/guides/comment-jouer-a-machiavelli/) et le [guide de stratégie](/fr/guides/comment-gagner-a-machiavelli/)."
        }
      ]
    }
  ],
  "faq": [
    [
      "Combien de cartes y a-t-il au Machiavelli ?",
      "108 : deux jeux standard de 52 cartes plus quatre jokers. Chaque joueur reçoit 13 cartes."
    ],
    [
      "Peut-on prendre des cartes dans les combinaisons de la table ?",
      "Oui. Tu peux remanier toute la table, tant que chaque combinaison est valide à la fin de ton tour et que tu as ajouté au moins une carte de ta main."
    ],
    [
      "Que se passe-t-il si on ne peut pas jouer ?",
      "Tu pioches une carte dans la pioche et ton tour se termine."
    ],
    [
      "Comment gagne-t-on au Machiavelli ?",
      "Le premier joueur qui vide sa main gagne. Si personne ne peut jouer et que la pioche est vide, c'est celui qui a le moins de points en main qui gagne."
    ],
    [
      "Combien de jokers peut contenir une combinaison ?",
      "Un seul. Tu peux le remplacer par la vraie carte et utiliser le joker ailleurs."
    ]
  ],
  "related": [
    "how-to-play-machiavelli",
    "machiavelli-strategy"
  ]
};

export default article;
