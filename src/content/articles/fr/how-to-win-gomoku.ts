import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "how-to-win-gomoku",
  "slug": "strategie-gomoku",
  "game": "gomoku",
  "title": "Stratégie du gomoku : trois, quatre et doubles menaces",
  "seoTitle": "Stratégie du gomoku : comment gagner | GameLake",
  "description": "Une stratégie de gomoku qui gagne : commencez au centre, répondez à chaque trois ouvert, gagnez avec un quatre ouvert et montez un quatre-trois.",
  "published": "2026-11-17",
  "updated": "2026-11-17",
  "answer": "Pour gagner au gomoku, **jouez près du centre**, **bloquez tout de suite chaque trois ouvert** adverse et attaquez avec des menaces auxquelles il faut répondre. Un **quatre ouvert** (quatre alignés, les deux bouts libres) est imparable, et une **double menace**, comme un quatre et un trois ouvert créés par une seule pierre, gagne parce que l'adversaire ne peut en bloquer qu'une.",
  "sections": [
    {
      "heading": "1. Commencez au centre et restez groupé",
      "blocks": [
        {
          "type": "p",
          "text": "Une pierre au centre du plateau peut devenir un cinq dans toutes les directions ; une pierre près du bord a moins de lignes. Posez vos premières pierres près les unes des autres et du centre, pour que chaque nouvelle pierre serve **deux lignes ou plus** à la fois."
        }
      ]
    },
    {
      "heading": "2. Connaître les formes : trois ouvert et quatre ouvert",
      "blocks": [
        {
          "type": "p",
          "text": "Un **trois ouvert**, ce sont trois de vos pierres alignées avec **les deux bouts libres**. Une pierre de plus en fait un **quatre ouvert**, qui a deux façons de se finir et ne peut pas être bloqué. Un trois ouvert est donc une menace à laquelle l'adversaire doit répondre tout de suite."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "gomoku",
            "rows": [
              ".......",
              ".......",
              ".......",
              "..XXX..",
              ".......",
              ".......",
              "......."
            ],
            "play": [
              "3,1",
              "3,5"
            ]
          },
          "alt": "Trois pierres noires alignées avec les deux bouts libres ; les deux points des bouts sont entourés de rouge.",
          "caption": "Un trois ouvert. Les blancs doivent jouer maintenant à l'un des bouts entourés."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "gomoku",
            "rows": [
              ".......",
              ".......",
              ".......",
              ".XXXX..",
              ".......",
              ".......",
              "......."
            ],
            "play": [
              "3,0",
              "3,5"
            ]
          },
          "alt": "Quatre pierres noires alignées avec les deux bouts libres ; les deux bouts sont entourés de rouge.",
          "caption": "Un quatre ouvert : deux façons de faire cinq, et les blancs ne peuvent en bloquer qu'une. Les noirs ont gagné."
        },
        {
          "type": "tip",
          "text": "Un **quatre fermé** (un bout bloqué) reste une menace : l'adversaire doit bloquer l'autre bout. Servez-vous des quatre fermés pour forcer sa pierre là où vous voulez."
        }
      ]
    },
    {
      "heading": "3. Défendre d'abord : répondez à chaque trois ouvert",
      "blocks": [
        {
          "type": "p",
          "text": "La plupart des parties de débutants se perdent sur un trois ouvert qui n'a pas été bloqué. Avant d'attaquer, regardez chaque ligne de pierres adverses. S'il y a un trois ouvert, fermez un bout maintenant ; s'il y a un quatre, bloquez le cinquième point. Vous ne pouvez l'ignorer que si vous pouvez faire cinq vous-même, ou un quatre auquel l'adversaire doit répondre d'abord."
        },
        {
          "type": "ol",
          "items": [
            "Puis-je faire cinq ? Faites-le.",
            "L'adversaire peut-il faire cinq au prochain coup ? Bloquez.",
            "Puis-je faire un quatre ouvert ? Faites-le : il gagne.",
            "L'adversaire a-t-il un trois ouvert ? Fermez un bout, de préférence celui qui aide aussi vos lignes.",
            "Sinon, construisez : faites votre propre trois ou une pierre qui aide deux de vos lignes."
          ]
        }
      ]
    },
    {
      "heading": "4. Gagner avec une double menace",
      "blocks": [
        {
          "type": "p",
          "text": "L'attaque la plus forte crée **deux menaces avec une seule pierre**. La classique est le **quatre-trois** : une pierre fait à la fois un quatre (qu'il faut bloquer) et un trois ouvert. L'adversaire bloque le quatre, et votre trois devient un quatre ouvert au coup suivant."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "gomoku",
            "rows": [
              "...O...",
              "...X...",
              "...X...",
              "...X...",
              ".XX....",
              ".......",
              "......."
            ],
            "play": [
              "4,3"
            ]
          },
          "alt": "Les noirs ont trois pierres dans une colonne (bloquée en haut par une pierre rouge) et deux pierres sur une ligne ; le point où les deux lignes se croisent est entouré de rouge.",
          "caption": "Les noirs jouent le point entouré : un quatre dans la colonne et un trois ouvert sur la ligne en même temps."
        },
        {
          "type": "p",
          "text": "Cherchez les points où **deux de vos lignes se croisent**. C'est ainsi que gagnent les bons joueurs : ils placent leurs pierres pour faire apparaître plusieurs de ces points et menacent jusqu'à ce que la double menace soit inévitable."
        }
      ]
    },
    {
      "heading": "5. Entraînez-vous contre Hops",
      "blocks": [
        {
          "type": "p",
          "text": "[Jouez au gomoku](/fr/jeux/gomoku/) contre Hops : en **Facile** il rate parfois vos trois, en **Moyen** il bloque chaque menace qu'il voit, et en **Difficile** il cherche des doubles menaces plusieurs coups à l'avance. Bloqué ? Touchez **Apprends-moi** : Hops entoure un bon point et explique pourquoi."
        }
      ]
    }
  ],
  "faq": [
    [
      "Peut-on toujours gagner au gomoku ?",
      "Sur un plateau de 15×15, le gomoku libre est une victoire prouvée pour le premier joueur s'il joue parfaitement (montré par une recherche informatique de Victor Allis au début des années 1990). Les suites gagnantes sont bien trop longues pour être apprises par cœur : en vraie partie, c'est le meilleur attaquant qui gagne."
    ],
    [
      "Quel est le meilleur premier coup au gomoku ?",
      "Le point central. Il fait partie du plus grand nombre de lignes de cinq possibles."
    ],
    [
      "Qu'est-ce qu'un quatre-trois au gomoku ?",
      "Un coup qui fait un quatre et un trois ouvert en même temps. Le quatre doit être bloqué, puis le trois devient un quatre ouvert imparable."
    ],
    [
      "Comment arrêter un trois ouvert ?",
      "Posez une pierre à l'un de ses deux bouts libres, de préférence celui qui aide aussi vos pierres."
    ]
  ],
  "related": [
    "how-to-play-gomoku",
    "how-to-win-connect-4",
    "nine-mens-morris-strategy"
  ]
};

export default article;
