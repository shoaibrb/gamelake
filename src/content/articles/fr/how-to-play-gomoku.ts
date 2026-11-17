import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "how-to-play-gomoku",
  "slug": "regles-du-gomoku",
  "game": "gomoku",
  "title": "Règles du gomoku : comment jouer au cinq en ligne",
  "seoTitle": "Règles du gomoku pour débutants | GameLake",
  "description": "Les règles du gomoku pour débutants : le plateau de 15×15, qui commence, poser les pierres, ce qui compte comme cinq alignés, nulles et variantes.",
  "published": "2026-11-17",
  "updated": "2026-11-17",
  "answer": "Au gomoku, deux joueurs posent à tour de rôle des pierres sur les points d'un **plateau de 15×15** ; les noirs commencent. Les pierres ne bougent jamais et ne sont jamais prises. Le premier qui aligne **cinq pierres sans trou**, en ligne, en colonne ou en diagonale, gagne. Si le plateau se remplit sans cinq alignés, la partie est nulle.",
  "sections": [
    {
      "heading": "Le plateau et les pierres",
      "blocks": [
        {
          "type": "p",
          "text": "Le gomoku (五目並べ, gomoku narabe, « cinq pièces alignées » en japonais) se joue sur les **points où les lignes se croisent**, pas dans les cases, comme au go. Le plateau habituel fait 15 lignes sur 15, soit 225 points. Un joueur a les pierres noires, l'autre les blanches ; sur GameLake, les blanches sont rouge vermillon."
        },
        {
          "type": "ul",
          "items": [
            "Deux joueurs : les noirs et les blancs.",
            "**Les noirs commencent.** Contre Hops, les couleurs s'échangent après chaque partie : vous jouez le premier coup une fois sur deux.",
            "[Jouez au gomoku en ligne](/fr/jeux/gomoku/) contre Hops, avec un ami sur le même appareil ou avec quelqu'un en ligne."
          ]
        }
      ]
    },
    {
      "heading": "Comment se passe un tour",
      "blocks": [
        {
          "type": "ol",
          "items": [
            "À votre tour, posez **une pierre** de votre couleur sur n'importe quel point libre.",
            "Les pierres restent en place jusqu'à la fin : pas de déplacement, pas de saut, pas de prise.",
            "Puis c'est au tour de l'autre joueur. On ne peut pas passer."
          ]
        },
        {
          "type": "tip",
          "text": "Sur mobile, GameLake montre votre pierre à la première touche et la pose à la seconde : un doigt qui glisse ne met jamais une pierre au mauvais endroit."
        }
      ]
    },
    {
      "heading": "Gagner : cinq alignés",
      "blocks": [
        {
          "type": "p",
          "text": "Vous gagnez dès que vous avez **cinq pierres alignées sans trou**, dans l'une des quatre directions : en ligne, en colonne ou sur l'une des deux diagonales. Un trou casse la ligne : quatre pierres, un point vide puis une pierre ne font pas cinq."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "gomoku",
            "rows": [
              ".......",
              ".X.....",
              "..XO...",
              "..OX...",
              "...OX..",
              "...O.X.",
              "......."
            ],
            "line": [
              "1,1",
              "5,5"
            ]
          },
          "alt": "Une partie d'un plateau de gomoku : cinq pierres noires en diagonale depuis le coin supérieur gauche, reliées par une ligne rouge pointillée, avec quelques pierres rouges autour.",
          "caption": "Cinq pierres noires sur la diagonale : les noirs gagnent."
        },
        {
          "type": "p",
          "text": "GameLake joue au gomoku **libre** : six pierres ou plus (une « surligne ») gagnent aussi. Certains tournois jouent au gomoku standard, où seul un cinq exact compte."
        }
      ]
    },
    {
      "heading": "Parties nulles",
      "blocks": [
        {
          "type": "p",
          "text": "Si les 225 points sont remplis et que personne n'a cinq alignés, la partie est nulle. Entre débutants, ça n'arrive presque jamais : quelqu'un fait presque toujours un cinq bien avant que le plateau soit plein."
        }
      ]
    },
    {
      "heading": "Les variantes du gomoku",
      "blocks": [
        {
          "type": "table",
          "head": [
            "Variante",
            "Ce qui change"
          ],
          "rows": [
            [
              "Libre (GameLake)",
              "Cinq alignés ou plus gagnent. Aucune restriction."
            ],
            [
              "Gomoku standard",
              "Seul un cinq exact gagne ; six alignés ne comptent pas."
            ],
            [
              "Renju",
              "Les noirs ne peuvent faire ni double trois, ni double quatre, ni surligne, pour compenser l'avantage du premier coup."
            ],
            [
              "Ouvertures avec échange (Swap2)",
              "Un joueur pose les premières pierres, l'autre choisit sa couleur. Utilisé en tournoi."
            ],
            [
              "Morpion à cinq sur papier",
              "Se joue avec des X et des O sur du papier quadrillé sans bord ; on l'appelle aussi gobang."
            ]
          ]
        }
      ]
    }
  ],
  "faq": [
    [
      "Qui commence au gomoku ?",
      "Les noirs commencent toujours. Au gomoku libre, le premier joueur a un vrai avantage : c'est pourquoi GameLake échange les couleurs après chaque partie."
    ],
    [
      "Joue-t-on sur les cases ou sur les lignes ?",
      "Sur les points où les lignes se croisent, comme au go. Un plateau de 15×15 compte 225 points."
    ],
    [
      "Six alignés gagnent-ils au gomoku ?",
      "Au gomoku libre, comme sur GameLake, oui. Au gomoku standard, seul un cinq exact gagne, et au renju les noirs n'ont pas le droit de faire six alignés."
    ],
    [
      "Peut-on prendre des pierres au gomoku ?",
      "Non. Une fois posée, une pierre reste à sa place jusqu'à la fin de la partie."
    ]
  ],
  "related": [
    "how-to-win-gomoku",
    "how-to-win-connect-4",
    "how-to-play-nine-mens-morris"
  ]
};

export default article;
