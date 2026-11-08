import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "slug": "regles-scopa",
  "source": "scopa-rules",
  "game": "scopa",
  "title": "Règles de la Scopa : prises, points et victoire",
  "seoTitle": "Règles de la Scopa : prises et points | GameLake",
  "description": "Les règles de la Scopa : jeu italien de 40 cartes, comment prendre, ce qu’est une scopa, les points (cartes, deniers, 7 de deniers, primiera) et comment gagner.",
  "published": "2026-11-09",
  "updated": "2026-11-09",
  "answer": "**La Scopa est un jeu de prise italien pour deux joueurs (ou quatre en équipes) avec un jeu de 40 cartes.** Chaque joueur tient 3 cartes et 4 sont posées face visible sur la table. Tu joues une carte et tu prends une carte de la table de même valeur, ou des cartes de la table dont la somme égale la tienne ; si tu ne peux pas, elle reste sur la table. **Vider la table, c’est une scopa. Chaque donne rapporte le plus de cartes, le plus de deniers, le 7 de deniers, la meilleure primiera et chaque scopa ; le premier à 11 points gagne.**",
  "sections": [
    {
      "heading": "Le jeu italien et la valeur des cartes",
      "blocks": [
        {
          "type": "p",
          "text": "La Scopa se joue avec un **jeu italien de 40 cartes** en quatre couleurs : **deniers, coupes, épées et bâtons**. Chaque couleur compte un As, les chiffres de 2 à 7 et trois figures. Quand tu additionnes, l’As vaut **1**, les chiffres valent leur nombre, et les figures sont le **Valet 8, le Cavalier 9 et le Roi 10**."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "8d",
                "tag": "Valet = 8"
              },
              {
                "code": "9d",
                "tag": "Cavalier = 9"
              },
              {
                "code": "10d",
                "tag": "Roi = 10"
              },
              {
                "code": "1d",
                "tag": "As = 1"
              }
            ],
            "note": "Les figures valent 8, 9 et 10 quand on additionne"
          },
          "alt": "Le Valet, le Cavalier et le Roi de deniers et l’As, avec leurs valeurs 8, 9, 10 et 1.",
          "caption": "Les figures valent 8, 9 et 10 quand on additionne."
        },
        {
          "type": "p",
          "text": "Tu peux y jouer sur GameLake : [Scopa](/fr/jeux/scopa/)."
        }
      ]
    },
    {
      "heading": "La distribution",
      "blocks": [
        {
          "type": "p",
          "text": "Chaque joueur reçoit **3 cartes** et **4 cartes sont posées face visible** sur la table. Quand tout le monde a joué ses 3 cartes, on redonne 3 cartes à chacun, et ainsi de suite jusqu’à épuisement de la pioche : à deux joueurs, cela fait 6 mains. Si trois Rois sont retournés au départ, on remélange et on redonne."
        }
      ]
    },
    {
      "heading": "Comment prendre",
      "blocks": [
        {
          "type": "p",
          "text": "À ton tour, tu joues une carte de ta main. Il y a trois issues possibles."
        },
        {
          "type": "ol",
          "items": [
            "Si une carte de la table a la **même valeur**, tu dois la prendre. S’il y en a deux, tu en choisis une.",
            "Sinon, tu dois prendre **un ensemble de cartes de la table dont la somme égale ta carte** (tu choisis lesquelles) : un 7 peut prendre un 3 et un 4, ou un 2 et un 5, ou un As et un 6.",
            "Si tu ne peux rien prendre, la carte est **posée sur la table** et y reste."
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
                "code": "7c",
                "ring": "lime",
                "tag": "la prend"
              },
              {
                "code": "2b"
              },
              {
                "code": "9d"
              }
            ],
            "note": "Une carte prend une carte de la table de même valeur"
          },
          "alt": "Un 7 d’épées en main prend le 7 de coupes sur la table.",
          "caption": "Une carte prend une carte de la table de même valeur."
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
          "alt": "Un 7 d’épées prend le 3 de bâtons et le 4 de coupes, dont la somme fait 7.",
          "caption": "3 + 4 = 7 : prends les deux avec le 7."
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
          "alt": "Avec un 7 d’épées en main et un 7 de coupes, un 3 et un 4 sur la table, il faut prendre le 7 de coupes.",
          "caption": "Si une carte de même valeur est sur la table, tu dois prendre celle-là, pas une somme."
        }
      ]
    },
    {
      "heading": "La scopa : balayer la table",
      "blocks": [
        {
          "type": "p",
          "text": "Si ta prise **ramasse toutes les cartes de la table**, c’est une **scopa** (« balai » en italien) et elle rapporte **1 point**. Une scopa ne compte pas avec la **dernière carte d’une donne**."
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
          "alt": "Un 7 de deniers prend les deux dernières cartes de la table, un 3 et un 4 : une scopa.",
          "caption": "Une scopa : il ne reste rien sur la table."
        }
      ]
    },
    {
      "heading": "Ce qui rapporte des points dans une donne",
      "blocks": [
        {
          "type": "p",
          "text": "Quand les dernières cartes sont jouées, celui qui a **pris en dernier** ramasse les cartes restantes sur la table. Ensuite, on compte, et chacun de ces éléments rapporte **1 point** :"
        },
        {
          "type": "ul",
          "items": [
            "**Le plus de cartes** (l’équipe qui a ramassé le plus de cartes ; en cas d’égalité, personne ne marque).",
            "**Le plus de deniers** (six deniers ou plus sur les dix).",
            "Le **7 de deniers** (le settebello, « le sept de deniers »).",
            "La **meilleure primiera** : la meilleure carte que tu as de chaque couleur, additionnées. 7 = 21, 6 = 18, As = 16, 5 = 15, 4 = 14, 3 = 13, 2 = 12 et figures = 10. Il faut une carte de chaque couleur.",
            "Chaque **scopa** que tu as faite."
          ]
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "7d",
                "tag": "21"
              },
              {
                "code": "6d",
                "tag": "18"
              },
              {
                "code": "1d",
                "tag": "16"
              },
              {
                "code": "5d",
                "tag": "15"
              },
              {
                "code": "4d",
                "tag": "14"
              },
              {
                "code": "3d",
                "tag": "13"
              },
              {
                "code": "2d",
                "tag": "12"
              },
              {
                "code": "10d",
                "tag": "10"
              }
            ],
            "note": "Valeurs de la primiera : 7 = 21, 6 = 18, As = 16, 5 = 15, 4 = 14, 3 = 13, 2 = 12, figures = 10"
          },
          "alt": "Les deniers 7, 6, As, 5, 4, 3, 2 et Roi avec leurs valeurs de primiera 21, 18, 16, 15, 14, 13, 12 et 10.",
          "caption": "Valeurs de la primiera : 7 = 21, 6 = 18, As = 16, 5 = 15, 4 = 14, 3 = 13, 2 = 12, figures = 10."
        }
      ]
    },
    {
      "heading": "Gagner la partie",
      "blocks": [
        {
          "type": "p",
          "text": "On joue donne après donne jusqu’à ce qu’un joueur atteigne **11 points** ; si les deux dépassent 11 dans la même donne à égalité, une donne de plus départage. À 2 contre 2, les partenaires mettent en commun leurs cartes, leurs scope et leurs points."
        },
        {
          "type": "p",
          "text": "Essaie la [Scopa contre Hops](/fr/jeux/scopa/) et appuie sur **Montre-moi**, ou lis [comment jouer à la Scopa](/fr/guides/comment-jouer-a-la-scopa/) et le [guide de stratégie](/fr/guides/comment-gagner-a-la-scopa/)."
        }
      ]
    }
  ],
  "faq": [
    [
      "Combien de cartes y a-t-il à la Scopa ?",
      "40 : le jeu italien avec quatre couleurs (deniers, coupes, épées, bâtons), chacune avec As, 2 à 7, Valet, Cavalier et Roi."
    ],
    [
      "Quelle est la valeur des cartes à la Scopa ?",
      "L’As vaut 1, les chiffres de 2 à 7 valent leur nombre, et le Valet vaut 8, le Cavalier 9 et le Roi 10."
    ],
    [
      "Que veut dire scopa ?",
      "Cela veut dire balai. Une scopa, c’est quand tu ramasses toutes les cartes de la table en un seul coup ; elle rapporte 1 point."
    ],
    [
      "Qu’est-ce que le settebello à la Scopa ?",
      "Le 7 de deniers. Celui qui le prend marque 1 point."
    ],
    [
      "À combien de points joue-t-on à la Scopa ?",
      "11 points dans la partie telle qu’on y joue sur GameLake ; certains groupes jouent à 21."
    ]
  ],
  "related": [
    "how-to-play-scopa",
    "scopa-strategy"
  ]
};

export default article;
