import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "play-rooftop-scramble-with-friends",
  "slug": "jouer-a-rooftop-scramble-entre-amis",
  "game": "rooftop",
  "title": "Comment jouer à Rooftop Scramble entre amis en ligne",
  "seoTitle": "Jouer à Rooftop Scramble entre amis en ligne | GameLake",
  "description": "Comment faire la course avec tes amis dans Rooftop Scramble : crée un groupe, partage le lien ou le code, choisis places et équipes, joue en Duos.",
  "answer": "Pour jouer à [Rooftop Scramble](/fr/jeux/rooftop-scramble/) entre amis, ouvre le jeu, touche **Jouer avec des amis**, puis **Inviter** pour partager le lien (ou dicte le code de groupe à 6 caractères). Chacun ouvre le lien et touche une place, puis l'hôte appuie sur **Lancer la course**. Jusqu'à 8 personnes par groupe, en Duos deux places côte à côte forment une équipe, et Hops court aux places libres. C'est gratuit, sans téléchargement ni compte.",
  "published": "2026-11-16",
  "updated": "2026-11-16",
  "sections": [
    {
      "heading": "1. Créer un groupe, étape par étape",
      "blocks": [
        {
          "type": "p",
          "text": "Une personne joue l'hôte. Ouvre [Rooftop Scramble](/fr/jeux/rooftop-scramble/) sur téléphone ou ordinateur et :"
        },
        {
          "type": "ol",
          "items": [
            "Touche **Jouer avec des amis** (sur téléphone, c'est le bouton **Amis** à côté de Jouer).",
            "Touche **Inviter** pour envoyer le lien dans une conversation, ou touche le code en haut pour le copier.",
            "Tes amis ouvrent le lien, ou touchent **Tu as un code de groupe ? Rejoindre** et tapent le code.",
            "Chacun touche un **+** sur le toit pour choisir sa place.",
            "L'hôte choisit **Duos** ou **Solo** et appuie sur **Lancer la course** dès qu'il y a au moins deux personnes."
          ]
        },
        {
          "type": "tip",
          "text": "Dans la même pièce ? Lisez le code à voix haute : six lettres et chiffres, en deux groupes de trois."
        }
      ]
    },
    {
      "heading": "2. Places, équipes et Hops",
      "blocks": [
        {
          "type": "p",
          "text": "Un groupe a 8 places sur le toit. Celles qui ne sont pas prises par une personne sont courues par Hops : la course est donc toujours complète, même à deux."
        },
        {
          "type": "ul",
          "items": [
            "**N'importe quelle place :** touche un **+** libre pour t'y mettre. Ton étiquette de nom te suit.",
            "**Équipes en Duos :** deux places côte à côte forment une équipe, notée Équipe 1 à 4 sous leurs pieds.",
            "**Mélanger :** l'hôte peut toucher **Mélanger** pour répartir tout le monde dans de nouvelles places et équipes.",
            "**Départs :** si quelqu'un quitte en pleine course, Hops reprend son coureur et la course continue."
          ]
        }
      ]
    },
    {
      "heading": "3. Duos : courir en équipe de deux",
      "blocks": [
        {
          "type": "p",
          "text": "En Duos, ton coéquipier et toi gagnez ensemble : l'équipe reste en course tant que l'un de vous court encore. Vous passez l'un à travers l'autre, tes poussées ne le touchent jamais et vous pouvez vous propulser avec Q."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "rooftop",
            "len": 36,
            "runners": [
              {
                "lane": -1,
                "d": 22,
                "tone": "mate",
                "label": "Coéquipier"
              },
              {
                "lane": -1,
                "d": 16,
                "tone": "you",
                "label": "Toi"
              },
              {
                "lane": 1,
                "d": 27,
                "tone": "rival"
              },
              {
                "lane": 1,
                "d": 9,
                "tone": "rival"
              }
            ],
            "arrows": [
              {
                "from": [
                  -1,
                  25
                ],
                "to": [
                  -1,
                  34
                ],
                "tone": "mate"
              }
            ],
            "tags": [
              {
                "lane": 0,
                "d": 4,
                "text": "En Duos, restez ensemble"
              }
            ]
          },
          "alt": "Deux équipes sur un toit. Ton coéquipier court juste devant toi dans le couloir de gauche, avec une flèche qui montre une propulsion vers l'avant ; deux rivaux courent dans le couloir de droite.",
          "caption": "Reste près de ton coéquipier : juste derrière lui, Q le propulse en avant."
        },
        {
          "type": "ul",
          "items": [
            "Courez dans le même couloir pour avoir toujours une propulsion prête.",
            "Quand la nuée est proche, propulse celui qui est le plus en arrière.",
            "Donne tes bonus en trop à ton coéquipier avec R, et passe à travers lui pour le libérer s'il est piégé."
          ]
        }
      ]
    },
    {
      "heading": "4. Les manches",
      "blocks": [
        {
          "type": "p",
          "text": "Une manche se termine quand il ne reste qu'un coureur (ou une équipe). Tout le monde voit les résultats, puis touche **Retour au groupe**. L'hôte appuie sur **Manche suivante** pour continuer et peut passer de Duos à Solo entre deux manches."
        },
        {
          "type": "ul",
          "items": [
            "Seul l'hôte peut lancer une manche ; les autres voient qui ils attendent.",
            "De nouveaux amis peuvent rejoindre entre les manches avec le même lien ou code.",
            "La couleur de ton sweat dans Looks est celle que tes amis voient."
          ]
        }
      ]
    },
    {
      "heading": "5. En cas de problème",
      "blocks": [
        {
          "type": "table",
          "head": [
            "Tu vois…",
            "Que faire"
          ],
          "rows": [
            [
              "« Ce groupe est complet ou déjà en course. »",
              "Les 8 places sont prises ou une manche est en cours. Attends la fin de la manche ou demande à l'hôte de faire de la place."
            ],
            [
              "« Ce groupe est terminé. »",
              "L'hôte est parti. Crée un nouveau groupe et partage le nouveau lien."
            ],
            [
              "« Le jeu en ligne n'est pas disponible pour l'instant. »",
              "Ta connexion a coupé ou le serveur du jeu est injoignable. Vérifie internet et réessaie ; en attendant, tu peux courir contre Hops en solo."
            ]
          ]
        }
      ]
    },
    {
      "heading": "6. Prêts à courir",
      "blocks": [
        {
          "type": "p",
          "text": "Rassemble tes amis et [joue à Rooftop Scramble](/fr/jeux/rooftop-scramble/). Nouveau dans le jeu ? Lis d'abord [comment jouer à Rooftop Scramble](/fr/guides/comment-jouer-a-rooftop-scramble/), puis les [astuces pour la course de parkour](/fr/guides/astuces-course-de-parkour/) pour gagner."
        }
      ]
    }
  ],
  "faq": [
    [
      "Combien de personnes peuvent jouer ensemble à Rooftop Scramble ?",
      "Jusqu'à 8 dans un groupe en ligne. Hops court aux places libres, donc vous pouvez commencer à deux."
    ],
    [
      "Mes amis ont-ils besoin d'un compte ou d'une appli ?",
      "Non. Ils ouvrent le lien dans le navigateur de leur téléphone ou ordinateur et touchent une place. Sans téléchargement ni compte."
    ],
    [
      "Comment marchent les équipes ?",
      "En Duos, deux places côte à côte forment une équipe de deux. L'hôte peut toucher Mélanger pour changer les équipes."
    ],
    [
      "Peut-on jouer sur le même appareil ?",
      "Rooftop Scramble se joue en ligne, une personne par téléphone ou ordinateur. Tout le monde peut être dans la même pièce, chacun sur son appareil."
    ]
  ],
  "related": [
    "parkour-race-tips",
    "how-to-play-rooftop-scramble",
    "play-chess-online-with-friends"
  ]
};

export default article;
