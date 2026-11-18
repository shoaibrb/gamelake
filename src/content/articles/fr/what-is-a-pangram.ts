import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "what-is-a-pangram",
  "slug": "pangramme",
  "game": "wordhive",
  "title": "Qu'est-ce qu'un pangramme ? Exemples et pangrammes dans les jeux",
  "seoTitle": "Pangramme : définition et exemples | GameLake",
  "description": "Un pangramme est une phrase qui contient toutes les lettres de l'alphabet. Exemples célèbres en français et le pangramme des jeux de ruche.",
  "published": "2026-11-18",
  "updated": "2026-11-18",
  "answer": "Un **pangramme** est une phrase qui utilise **toutes les lettres de l'alphabet** au moins une fois, comme **« Portez ce vieux whisky au juge blond qui fume »**. Dans les jeux où l'on forme des mots avec sept lettres (comme [Ruche de mots](/fr/jeux/ruche-de-mots/)), un pangramme est un **mot qui utilise les sept lettres**, et c'est lui qui rapporte le plus de points.",
  "sections": [
    {
      "heading": "Pangrammes célèbres en français",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "**Portez ce vieux whisky au juge blond qui fume** : le plus connu, utilisé pour présenter les polices et tester les claviers.",
            "**Voyez le brick géant que j'examine près du wharf** : un autre grand classique.",
            "**Buvez de ce whisky que le patron juge fameux** : court et facile à retenir.",
            "**Le cœur déçu mais l'âme plutôt naïve, Louÿs rêva de crapaüter en canoë au delà des îles, près du mälström où brûlent les novæ** : il contient en plus tous les accents et ligatures."
          ]
        },
        {
          "type": "p",
          "text": "Le mot vient du grec **pan gramma**, « toutes les lettres ». Un **pangramme parfait** utilise chacune des 26 lettres une seule fois ; cela n'existe qu'avec des mots très rares, si bien que la plupart des pangrammes répètent quelques lettres."
        }
      ]
    },
    {
      "heading": "Qu'est-ce qu'un pangramme dans un jeu de ruche ?",
      "blocks": [
        {
          "type": "p",
          "text": "Dans les jeux de ruche, vous avez **sept lettres** dont une au centre, et chaque mot doit contenir la lettre du milieu. Ici, un **pangramme** est un mot qui utilise **les sept lettres** (elles peuvent se répéter). Chaque ruche en a au moins un."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "wordhive",
            "letters": "AEMORUX",
            "word": "AMOUREUX",
            "pangram": true
          },
          "alt": "Une ruche de sept lettres avec le A au centre doré et E, M, O, R, U, X autour ; en dessous, le mot AMOUREUX en doré utilise les sept.",
          "caption": "AMOUREUX utilise les sept lettres : c'est le pangramme."
        }
      ]
    },
    {
      "heading": "Ce que rapporte un pangramme dans Ruche de mots",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "Mots de 4 lettres : **1 point**.",
            "Mots plus longs : **1 point par lettre**.",
            "Un pangramme : sa longueur **plus 7 points de bonus**. AMOUREUX rapporte 8 + 7 = **15**."
          ]
        },
        {
          "type": "p",
          "text": "Un seul pangramme peut donc valoir autant que quinze mots courts. Le trouver tôt est le moyen le plus rapide de passer de **Nouvelle venue** à **Reine de la ruche**."
        }
      ]
    },
    {
      "heading": "Comment trouver le pangramme",
      "blocks": [
        {
          "type": "ol",
          "items": [
            "Associez d'abord les **lettres rares** (ici X et M) : -AUX, -EUX, AM.",
            "Essayez les terminaisons courantes : **-EUX, -AUX, -ER, -EE**, ou un mot qui finit par E.",
            "Touchez **Mélanger** : voir les lettres dans un autre ordre fait souvent apparaître le mot.",
            "Les mots qui utilisent déjà beaucoup de lettres, comme AMOUR ou RAMEAU, sont souvent à un pas."
          ]
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "wordhive",
            "letters": "AEMORUX",
            "word": "AMOUR"
          },
          "alt": "La même ruche avec le mot AMOUR en dessous ; ses lettres A, M, O, U, R sont allumées et les autres éteintes.",
          "caption": "AMOUR rapporte 5 : cinq des sept lettres allumées."
        },
        {
          "type": "tip",
          "text": "D'autres façons de trouver des mots dans les [astuces de Ruche de mots](/fr/guides/ruche-de-mots-astuces/)."
        }
      ]
    }
  ],
  "faq": [
    [
      "Quel est le pangramme le plus court en français ?",
      "Des pangrammes de 26 lettres pile existent, mais avec des mots très rares. Parmi les phrases naturelles, « Buvez de ce whisky que le patron juge fameux » est l'un des plus courts connus."
    ],
    [
      "Qu'est-ce qu'un pangramme dans le Spelling Bee ?",
      "Dans les jeux de ruche comme le Spelling Bee du New York Times ou Ruche de mots de GameLake, un pangramme est un mot qui utilise les sept lettres au moins une fois."
    ],
    [
      "Qu'est-ce qu'un pangramme parfait ?",
      "Un pangramme qui utilise chaque lettre une seule fois : il fait donc exactement 26 lettres."
    ],
    [
      "Pourquoi « Portez ce vieux whisky » est-il si utilisé ?",
      "Il est court, facile à lire et contient les 26 lettres : les typographes et ceux qui testent les claviers s'en servent pour montrer chaque lettre."
    ]
  ],
  "related": [
    "word-hive-tips",
    "how-to-unscramble-words",
    "best-starting-words"
  ]
};

export default article;
