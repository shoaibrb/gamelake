import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "how-to-play-shut-the-box",
  "slug": "regles-ferme-la-boite",
  "game": "shutthebox",
  "title": "Ferme la Boîte (Shut the Box) : les règles",
  "seoTitle": "Règles de Ferme la Boîte (Shut the Box) | GameLake",
  "description": "Les règles de Ferme la Boîte (Shut the Box) : lance deux dés, abaisse les tuiles qui font le total, quand jouer un seul dé, le score et la victoire.",
  "answer": "Pour jouer à Ferme la Boîte (Shut the Box), **lance deux dés et abaisse des tuiles ouvertes dont la somme fait le total** : un 8 peut fermer le 8, ou le 6 et le 2, ou le 5, le 2 et le 1. Relance jusqu'à ce qu'aucune combinaison de tuiles ouvertes ne fasse ton lancer ; ton score est la **somme des tuiles encore ouvertes** et le plus bas gagne. **Ferme toutes les tuiles et tu gagnes aussitôt.** Une fois le 7, le 8 et le 9 fermés, tu peux lancer un seul dé.",
  "sections": [
    {
      "heading": "Le matériel",
      "blocks": [
        {
          "type": "p",
          "text": "Une boîte de neuf tuiles (1 à 9) et deux dés. [Joue à Ferme la Boîte en ligne](/fr/jeux/ferme-la-boite/) : la boîte, les dés et le score sont gérés pour toi."
        },
        {
          "type": "ul",
          "items": [
            "Autant de joueurs que tu veux, chacun son tour, une manche chacun.",
            "Toutes les tuiles commencent ouvertes.",
            "Chacun joue jusqu'à être bloqué, puis on compte ses tuiles ouvertes."
          ]
        }
      ]
    },
    {
      "heading": "Un tour, étape par étape",
      "blocks": [
        {
          "type": "ol",
          "items": [
            "Lance les deux dés et additionne.",
            "Abaisse **les tuiles ouvertes de ton choix, tant que leur somme est exacte**.",
            "Relance et recommence.",
            "Quand **aucune combinaison** de tuiles ouvertes ne fait ton lancer, ton tour s'arrête."
          ]
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "dice",
            "rows": [
              {
                "label": "",
                "dice": [
                  5,
                  3
                ],
                "pts": "= 8"
              }
            ]
          },
          "alt": "Deux dés montrant 5 et 3, total 8.",
          "caption": "Un 8 : tu peux fermer le 8, ou 7 + 1, 6 + 2, 5 + 3, ou 5 + 2 + 1."
        }
      ]
    },
    {
      "heading": "Lancer un seul dé",
      "blocks": [
        {
          "type": "p",
          "text": "Dès que le **7, le 8 et le 9 sont fermés**, tu peux lancer **un seul dé**. Avec seulement de petites tuiles c'est souvent mieux : deux dés ne font jamais 1 et rarement 2 ou 3."
        }
      ]
    },
    {
      "heading": "Score et victoire",
      "blocks": [
        {
          "type": "p",
          "text": "À la fin de ton tour, additionne les tuiles ouvertes : avec 1, 2 et 4 ouverts, tu as 7 points. **Le score le plus bas gagne.**"
        },
        {
          "type": "p",
          "text": "Si tu fermes **toutes les tuiles**, tu as fermé la boîte : victoire immédiate avec 0 point."
        },
        {
          "type": "table",
          "head": [
            "Règle",
            "GameLake"
          ],
          "rows": [
            [
              "Tuiles",
              "1 à 9"
            ],
            [
              "Dés",
              "Deux ; un seul quand 7, 8 et 9 sont fermés"
            ],
            [
              "Par lancer",
              "Des tuiles ouvertes à la somme exacte"
            ],
            [
              "Fin du tour",
              "Aucune combinaison ne fait le lancer"
            ],
            [
              "Score",
              "Somme des tuiles ouvertes, le plus bas gagne"
            ],
            [
              "Boîte fermée",
              "Toutes les tuiles fermées : victoire"
            ]
          ]
        }
      ]
    }
  ],
  "faq": [
    [
      "Que se passe-t-il si on ferme la boîte ?",
      "Tu gagnes aussitôt avec 0 point. En jouant bien, cela arrive environ une partie sur dix."
    ],
    [
      "Peut-on fermer plus de deux tuiles d'un coup ?",
      "Oui, tant que la somme est exacte : un 10 peut faire 4 + 3 + 2 + 1."
    ],
    [
      "Quand peut-on lancer un seul dé ?",
      "Quand le 7, le 8 et le 9 sont fermés. Tu peux aussi garder deux dés."
    ],
    [
      "Combien de joueurs ?",
      "Autant que tu veux, chacun son tour. Sur GameLake : seul, contre Hops, entre amis sur un appareil ou jusqu'à quatre en ligne."
    ]
  ],
  "related": [
    "shut-the-box-strategy",
    "farkle-rules",
    "farkle-strategy"
  ],
  "published": "2026-11-06",
  "updated": "2026-11-06"
};

export default article;
