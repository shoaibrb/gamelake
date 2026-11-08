import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "slug": "comment-jouer-a-la-scopa",
  "source": "how-to-play-scopa",
  "game": "scopa",
  "title": "Comment jouer à la Scopa : distribution et premières mains",
  "seoTitle": "Comment jouer à la Scopa : premières mains | GameLake",
  "description": "Comment jouer à la Scopa pas à pas : combien de cartes tu reçois, comment prendre les cartes de la table, ce qu’est une scopa et comment jouer en ligne ou en équipe.",
  "published": "2026-11-09",
  "updated": "2026-11-09",
  "answer": "**À la Scopa, tu reçois 3 cartes d’un jeu de 40 cartes et 4 cartes sont posées face visible sur la table.** À ton tour, tu joues une carte : si une carte de la table a la même valeur, tu dois la prendre, sinon tu prends des cartes de la table dont la somme égale la tienne, sinon ta carte reste sur la table. **Vide la table pour faire une scopa, et marque des points avec le plus de cartes, le plus de deniers, le 7 de deniers et la meilleure primiera.**",
  "sections": [
    {
      "heading": "Combien de cartes reçoit-on ?",
      "blocks": [
        {
          "type": "p",
          "text": "**3 chacun**, avec un jeu italien de 40 cartes, plus **4 face visible** sur la table. Quand les mains sont vides, chacun reçoit 3 nouvelles cartes, jusqu’à épuisement de la pioche. À 4 joueurs, vous jouez 2 contre 2 et ton partenaire est assis en face de toi."
        }
      ]
    },
    {
      "heading": "Tes premiers tours",
      "blocks": [
        {
          "type": "ol",
          "items": [
            "Regarde la table et additionne ce que tu peux prendre.",
            "Si une carte de ta main correspond à une carte de la table, prends-la : c’est la **prise la plus simple** (et elle est obligatoire).",
            "Sinon, cherche des **sommes** : un 7 prend un 3 et un 4.",
            "Si rien ne marche, **pose la carte** qui aide le moins l’adversaire : une petite carte qui n’est ni un denier ni un 7."
          ]
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "7s",
                "tag": "ta main"
              },
              {
                "code": "3b",
                "ring": "lime",
                "tag": "3"
              },
              {
                "code": "4c",
                "ring": "lime",
                "tag": "+ 4"
              },
              {
                "code": "10d"
              }
            ],
            "note": "3 + 4 = 7 : prends les deux avec le 7"
          },
          "alt": "Un 7 d’épées prend le 3 de bâtons et le 4 de coupes.",
          "caption": "3 + 4 = 7 : une prise par somme."
        }
      ]
    },
    {
      "heading": "Prendre des cartes",
      "blocks": [
        {
          "type": "p",
          "text": "Tu prends toujours avec la carte que tu as jouée, et ta carte ainsi que les cartes prises vont dans ta pile **face cachée**. Les figures comptent 8, 9 et 10, donc un **Roi (10) peut prendre un 3 et un 7**, ou un Valet et un 2, ainsi qu’un autre Roi."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "7s",
                "tag": "ta main"
              },
              {
                "code": "7c",
                "ring": "lime",
                "tag": "à prendre"
              },
              {
                "code": "3b"
              },
              {
                "code": "4d"
              }
            ],
            "note": "Une carte de même valeur doit être prise : pas le 3 + 4"
          },
          "alt": "Un 7 d’épées doit prendre le 7 de coupes plutôt que le 3 et le 4.",
          "caption": "Si une carte correspond, tu dois la prendre."
        }
      ]
    },
    {
      "heading": "Qu’est-ce qu’une scopa ?",
      "blocks": [
        {
          "type": "p",
          "text": "Si tu prends **tout ce qui est sur la table**, tu as fait une **scopa** et tu marques 1 point. Elle ne compte pas quand tu joues la toute dernière carte d’une donne. Méfie-toi de l’adversaire : ne laisser que quelques cartes sur la table lui donne l’occasion d’en faire une."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "7d",
                "tag": "ta main"
              },
              {
                "code": "3b",
                "ring": "lime"
              },
              {
                "code": "4c",
                "ring": "lime"
              }
            ],
            "note": "Il ne reste que le 3 et le 4 : le 7 prend les deux et vide la table. Scopa !"
          },
          "alt": "Un 7 de deniers prend le 3 et le 4, les dernières cartes de la table.",
          "caption": "Une scopa."
        }
      ]
    },
    {
      "heading": "Jouer à la Scopa en ligne",
      "blocks": [
        {
          "type": "p",
          "text": "Dans la [Scopa sur GameLake](/fr/jeux/scopa/), tu peux jouer contre Hops en Facile, Moyen ou Difficile, ou ouvrir une **table en ligne** pour un ami (2 joueurs) ou pour 4 en équipes : partage le lien d’invitation et Hops occupe les places vides. Touche une carte pour la jouer ; si elle peut prendre de plusieurs façons, touche les cartes de la table que tu veux. Appuie sur **Montre-moi** pour voir le meilleur coup et pourquoi. Consulte les [règles](/fr/guides/regles-scopa/) pour les détails."
        }
      ]
    },
    {
      "heading": "Erreurs courantes",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "Laisser 10 ou moins sur la table, ce qui invite une scopa.",
            "Poser un 7 ou un denier, que l’adversaire prend.",
            "Oublier qu’une carte de même valeur doit être prise."
          ]
        }
      ]
    }
  ],
  "faq": [
    [
      "Combien de cartes distribue-t-on à la Scopa ?",
      "3 à chaque joueur, plus 4 face visible sur la table, avec un jeu de 40 cartes. Quand les mains sont vides, on redonne 3 cartes à chacun."
    ],
    [
      "Qui commence à la Scopa ?",
      "Contre Hops, c’est toi qui commences la première donne, puis le premier coup alterne aux donnes suivantes."
    ],
    [
      "Puis-je jouer gratuitement à la Scopa en ligne ?",
      "Oui. Tu peux jouer à la Scopa sur GameLake contre Hops ou à une table en ligne avec un ami."
    ],
    [
      "Combien de personnes peuvent jouer à la Scopa ?",
      "Deux joueurs, ou quatre en deux équipes de deux."
    ],
    [
      "Est-on obligé de prendre à la Scopa ?",
      "Oui : si ta carte peut prendre quelque chose, tu dois prendre ; tu ne peux pas la poser à la place. Quand plusieurs prises sont possibles, tu choisis, mais une carte de même valeur doit être prise en premier."
    ]
  ],
  "related": [
    "scopa-rules",
    "scopa-strategy"
  ]
};

export default article;
