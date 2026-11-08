import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-air-hockey",
  slug: "regles-du-air-hockey",
  game: "airhockey",
  title: "Règles du air hockey : comment jouer, marquer et fautes",
  seoTitle: "Règles du air hockey : jouer et marquer | GameLake",
  description:
    "Les règles du air hockey simplement : la table, les maillets et le palet, les buts, qui sert, la règle des 7 secondes, les fautes et la partie en 7 points.",
  published: "2026-11-01",
  updated: "2026-11-08",
  answer:
    "Au air hockey, deux joueurs se font face aux deux bouts d'une table et frappent un palet avec un maillet pour l'envoyer dans le but adverse. **Chaque but vaut un point, et le premier à 7 points gagne la partie.** On ne frappe le palet que dans sa propre moitié, le joueur qui vient d'encaisser sert ensuite, et toucher le palet avec la main est une faute.",
  sections: [
    {
      heading: "La table, les maillets et le palet",
      blocks: [
        {
          type: "p",
          text: "Une table de air hockey est une surface lisse bordée de bandes et percée de minuscules trous. Un ventilateur souffle de l'air à travers : le palet flotte sur un mince coussin d'air et glisse presque sans frottement. Il y a un but en forme de fente au milieu de chaque bande du fond, et une **ligne centrale** qui partage la table en deux moitiés, une par joueur.",
        },
        {
          type: "p",
          text: "Chaque joueur tient un **maillet** (on dit aussi poussoir ou batte), et le disque plat que l'on frappe est le **palet**. Dans la version de GameLake, la table est une arène néon lumineuse, votre maillet est le vert citron brillant, Hops joue avec le rose et le palet est un disque blanc nacré appelé la perle, mais le jeu est le même.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "airhockey",
            you: [250, 690],
            hop: [250, 110],
            puck: [250, 560],
            zones: [[6, 404, 488, 390]],
            maxWidth: 300,
          },
          alt: "Une table de air hockey en hauteur. La moitié du bas est colorée en vert citron : c'est votre moitié, avec votre maillet vert citron devant votre but. Le maillet rose de Hops garde le but du haut, et la perle est de votre côté de la ligne centrale.",
          caption:
            "Votre moitié est la partie colorée : vous ne pouvez jouer le palet que là. Hops défend le but du haut.",
        },
      ],
    },
    {
      heading: "Comment se déroule une partie",
      blocks: [
        {
          type: "ol",
          items: [
            "**Le début.** Le premier service se décide par un engagement ou à pile ou face. Sur GameLake, vous commencez toujours avec la perle de votre côté.",
            "**Envoyez le palet dans l'autre but.** Frappez-le avec votre maillet, tout droit ou contre les bandes. Un but compte quand le palet tombe dans le but.",
            "**Défendez votre but.** Entre deux tirs, gardez votre maillet entre le palet et votre but.",
            "**Après un but, celui qui a encaissé sert.** Il reçoit le palet de son côté et le remet en jeu.",
            "**Le premier à 7 gagne.** Sept points, c'est la partie standard des règles officielles, et c'est aussi la durée de chaque match sur GameLake.",
          ],
        },
        {
          type: "tip",
          text: "Envie d'essayer tout de suite ? [Jouez gratuitement au Air Hockey](/fr/jeux/air-hockey/) contre Hops la tortue. En Facile, il est lent et souvent en retard : l'endroit idéal pour apprendre.",
        },
      ],
    },
    {
      heading: "Les règles officielles du air hockey, simplement",
      blocks: [
        {
          type: "p",
          text: "Aux États-Unis, les tournois suivent les règles de l'US Air-Table Hockey Association (USAA). Pas besoin de toutes les connaître pour une partie entre amis, mais voici celles qui valent la peine :",
        },
        {
          type: "table",
          head: ["Règle", "Ce qu'elle veut dire"],
          rows: [
            [
              "Partie en 7",
              "Le premier joueur à marquer sept points gagne la partie. Les matchs se jouent souvent en plusieurs parties.",
            ],
            [
              "Restez dans votre moitié",
              "Votre maillet peut dépasser un peu la ligne centrale, mais jamais la franchir entièrement.",
            ],
            [
              "Règle des sept secondes",
              "Dès que le palet est de votre côté, vous avez sept secondes pour le renvoyer au-delà de la ligne centrale. Le garder plus longtemps est une faute (la première fois dans un match, c'est un avertissement).",
            ],
            [
              "Ce qui compte comme but",
              "Le palet doit tomber dans le but. Un palet qui ressort de l'entrée du but ne compte pas.",
            ],
            [
              "Service après un but",
              "Le joueur qui a encaissé reçoit le palet pour le service suivant.",
            ],
            [
              "Pas de main",
              "Toucher le palet avec la main, le bras ou le corps est une faute.",
            ],
            [
              "Pas de blocage par-dessus",
              "Poser le maillet sur le palet pour le bloquer est une faute.",
            ],
            [
              "Pénalité",
              "Une faute normale donne le palet à l'adversaire. Les fautes graves (comme arrêter un but avec la main) lui donnent un tir libre sur votre but.",
            ],
          ],
          caption: "Les points principaux des règles USAA du air hockey.",
        },
        {
          type: "p",
          text: "GameLake garde ce qui compte sur un écran : une partie en 7, chacun sa moitié, des buts qui comptent quand la perle entre dans le but, et le service pour celui qui a encaissé. Pas de main pour toucher le palet et pas de chrono de tir : vous pouvez prendre votre temps pour préparer un tir.",
        },
      ],
    },
    {
      heading: "Où se placer : la ligne de défense",
      blocks: [
        {
          type: "p",
          text: "La première habitude qui fait gagner, c'est l'endroit où l'on attend. Imaginez une ligne entre **le milieu de votre but** et **le palet**, et placez-vous sur cette ligne, un peu devant votre but. Tout tir droit doit alors passer par votre maillet, et il suffit de glisser un peu pour bloquer un tir en bande.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "airhockey",
            you: [226, 686],
            hop: [104, 186],
            puck: [132, 252],
            guardLine: true,
            spots: [[226, 686]],
            maxWidth: 300,
          },
          alt: "Hops va frapper la perle en haut à gauche. Des pointillés vont du milieu de votre but jusqu'à la perle, et votre maillet vert citron est sur cette ligne, un peu devant votre but, dans un cercle vert citron.",
          caption:
            "Placez-vous sur la ligne entre le milieu de votre but et le palet, un peu en avant.",
        },
        {
          type: "p",
          text: "Trop en avant, vous laissez de la place à un tir en bande pour passer derrière vous ; collé à la ligne de but, vous n'avez pas le temps de réagir. Une ou deux largeurs de maillet devant le but, c'est un bon début.",
        },
      ],
    },
    {
      heading: "Comment frapper le palet",
      blocks: [
        {
          type: "p",
          text: "Un coup de maillet fonctionne comme une collision : le palet prend la vitesse du maillet. Toucher doucement le palet le pousse à peine ; **frapper à travers** l'envoie à toute vitesse. C'est vrai sur une vraie table comme dans la physique de GameLake, où le mouvement du maillet passe dans la perle. Frappez assez fort et c'est un **tir puissant** : la perle brille d'une lueur ambrée, laisse une traînée et sa vitesse s'affiche en km/h.",
        },
        {
          type: "ul",
          items: [
            "**Placez-vous derrière le palet**, du côté opposé à là où vous voulez l'envoyer, puis traversez-le en direction de votre cible.",
            "**Frappez avec le milieu du maillet** pour un tir droit. Un coup de biais l'envoie en angle.",
            "**Frappez avec un geste de côté pour faire une courbe.** Dans le jeu de GameLake, ce balayage donne de l'effet à la perle, qui se courbe en chemin ; l'effet s'atténue, et une bande en enlève presque tout.",
            "**Ne le poursuivez pas au-delà de la ligne centrale.** De toute façon, vous ne pouvez pas l'y suivre : frappez, puis revenez sur votre ligne de défense.",
            "**Ne poussez jamais le palet vers votre propre but.** S'il est derrière votre maillet, contournez-le d'abord.",
          ],
        },
        {
          type: "tip",
          text: "Vous ne savez pas où vous placer ni quoi tirer ? Activez **Apprends-moi** dans le jeu : Hops marque l'endroit pour votre maillet et dessine le trajet de la perle pour un bon tir, avec une phrase pour expliquer pourquoi. Les matchs guidés sont de l'entraînement et ne comptent pas dans votre bilan.",
        },
      ],
    },
    {
      heading: "À deux, en ligne et en mode Fête",
      blocks: [
        {
          type: "p",
          text: "Sur GameLake, vous pouvez aussi affronter un ami sur le même écran. Choisissez **2 joueurs** : sur téléphone, l'un fait glisser le maillet du bas et l'autre celui du haut ; sur ordinateur, le joueur 1 utilise la souris ou Z Q S D et le joueur 2 les flèches. Les règles sont les mêmes, et le premier à 7 gagne.",
        },
        {
          type: "p",
          text: "Pour affronter quelqu'un qui n'est pas à côté de vous, choisissez **En ligne**. Partie rapide vous met face à la prochaine personne qui cherche, ou vous pouvez inviter un ami avec le lien ou le code d'une table privée. Le match se joue en temps réel, en un contre un, avec les mêmes règles et toujours en 7.",
        },
        {
          type: "p",
          text: "Pour un match plus fou, essayez le mode **Fête** contre Hops. Des jetons lumineux apparaissent sur la table, et faire passer la perle sur l'un d'eux vous donne un bonus : **Deux perles** (une deuxième perle pendant 12 secondes), **But géant** (le but adverse s'élargit pendant 10 secondes) ou **Bouclier** (une barrière devant votre but pendant 10 secondes qui arrête un tir). Les matchs normaux n'ont pas de bonus.",
        },
        {
          type: "tip",
          text: "Vous jouez sur téléphone ? Passez en plein écran pour agrandir la table. Et quand un match est gagné, le but de la victoire repasse au ralenti ; touchez pour passer.",
        },
      ],
    },
  ],
  faq: [
    [
      "Combien de points faut-il pour gagner au air hockey ?",
      "Sept. Selon les règles officielles, le premier joueur à marquer sept points gagne la partie, et les matchs sur GameLake se jouent aussi en 7.",
    ],
    [
      "Qu'est-ce que la règle des 7 secondes au air hockey ?",
      "Dès que le palet est de votre côté de la ligne centrale, vous avez sept secondes pour le renvoyer. Le garder plus longtemps est une faute qui donne le palet à l'adversaire (la première fois dans un match, ce n'est qu'un avertissement).",
    ],
    [
      "Qui sert après un but au air hockey ?",
      "Le joueur qui vient d'encaisser. Il reçoit le palet de son côté pour le service suivant.",
    ],
    [
      "Peut-on franchir la ligne centrale au air hockey ?",
      "Votre maillet peut la dépasser légèrement, mais jamais la franchir entièrement. Dans le jeu de GameLake, votre maillet reste dans votre moitié.",
    ],
    [
      "Est-ce une faute de toucher le palet avec la main ?",
      "Oui. Toucher le palet avec n'importe quelle partie du corps est une faute. Poser le maillet sur le palet pour le bloquer en est une aussi.",
    ],
    [
      "Peut-on jouer au air hockey en ligne avec un ami ?",
      "Oui. Dans le [Air Hockey de GameLake](/fr/jeux/air-hockey/), choisissez En ligne, puis Partie rapide pour affronter la prochaine personne qui cherche, ou invitez un ami avec le lien d'une table privée. Les matchs se jouent en temps réel et en 7 buts.",
    ],
  ],
  related: [
    "air-hockey-tips",
    "air-hockey-history",
    "how-to-play-brick-breaker",
    "how-to-play-four-in-a-row",
  ],
};

export default article;
