import type { HubText } from "../types";

/** solitaire hub, fr (1114 words of copy). */
const text: HubText = {
  ...{
  "lead": "Klondike, Spider, FreeCell et quelques parties rapides pour une petite pause. Une nouvelle donne chaque jour.",
  "chips": [
    "Tous",
    "Classiques",
    "Parties longues",
    "Parties rapides",
    "Donne du jour"
  ],
  "card": {
    "h2": "Les donnes du jour",
    "sub": "Les mêmes cartes pour tout le monde aujourd'hui. Joue-les toutes pour allonger ta série",
    "clock": "Nouvelles donnes dans"
  },
  "special": [
    {
      "h2": "Choisis la difficulté",
      "items": [
        {
          "name": "Solitaire, une carte",
          "line": "Facile, une carte à la fois"
        },
        {
          "name": "Solitaire, trois cartes",
          "line": "À l'ancienne"
        },
        {
          "name": "Spider, 1 couleur",
          "line": "Pour commencer en douceur"
        },
        {
          "name": "Spider, 2 couleurs",
          "line": "Là où la plupart s'arrêtent"
        },
        {
          "name": "Spider, 4 couleurs",
          "line": "La vraie épreuve"
        },
        {
          "name": "FreeCell",
          "line": "Presque toutes les donnes se gagnent"
        }
      ]
    }
  ],
  "moreH2": "Encore plus pour les amateurs de cartes",
  "guidesH2": "Guides du solitaire"
},
  md: `# Jeux de solitaire gratuits en ligne

Le solitaire, c'est le jeu de cartes auquel on joue seul, et il n'y en a pas qu'un. Voici tous les nôtres : le Klondike que tout le monde connaît, le Spider pour quand tu as le temps, le FreeCell pour quand tu as envie de réfléchir, et quelques parties rapides pour une petite pause. Ils sont gratuits, il n'y a rien à télécharger, et ils marchent dans le navigateur du téléphone ou de l'ordinateur.

## Le Klondike, le classique

Quand la plupart des gens disent solitaire, ils pensent au Klondike, et c'est notre [[solitaire]]. Tu as sept colonnes, la première carte de chacune face visible et les autres face cachée. On descend en alternant les couleurs, rouge sur noir sur rouge, et on déplace des suites entières d'une colonne à l'autre. Chaque as monte sur les fondations, puis tu construis chaque famille de l'as au roi. Les 52 cartes rentrées, c'est gagné.

En Facile, tu retournes la pioche une carte à la fois. En Moyen et en Difficile, c'est trois à la fois, à l'ancienne, ce qui rend la pioche plus dure à écouler. Si c'est comme ça que tu as appris, une page s'ouvre directement sur le [solitaire à trois cartes](#solitaire-turn-3).

## Le Spider, le long

[[spider]] se joue avec deux jeux de cartes et dix colonnes. Au lieu d'envoyer les cartes sur les fondations une par une, tu construis toute une famille dans une colonne, du roi à l'as, et elle quitte la table toute seule. Fais-le huit fois et c'est gagné.

La difficulté dépend du nombre de couleurs. Le [Spider à 1 couleur](#spider-1-suit) est une partie tranquille où n'importe quelle carte va sur n'importe quelle carte de valeur juste au-dessus. À deux couleurs, le niveau Moyen, c'est là que la plupart des gens s'arrêtent. Et le [Spider à 4 couleurs](#spider-4-suits) est la vraie épreuve : il peut te prendre une heure, et tu auras besoin de chaque colonne vide que tu pourras libérer.

## Le FreeCell, celui qui fait réfléchir

[[freecell]] distribue toutes les cartes face visible dès le départ, donc il n'y a aucune chance dans ce que tu vois. Tu as quatre cellules libres pour garer une carte pendant que tu travailles, et quatre fondations à monter. Presque toutes les donnes se gagnent, ce qui en fait le solitaire le plus juste qui soit. Si tu perds, c'est à cause d'un coup que tu as joué, et tu le verras venir la prochaine fois.

## Des solitaires rapides pour une petite pause

Pas beaucoup de temps ? Ces trois-là se jouent en quelques minutes.

[[pyramid]] dispose les cartes en triangle. Retire les paires qui font 13 (la dame vaut 12, le valet 11, le roi part tout seul) et vide la pyramide jusqu'en bas.

[[tripeaks]] a trois sommets de cartes. Prends n'importe quelle carte d'une valeur au-dessus ou en dessous de celle du talon, et fais durer la série le plus longtemps possible. Ce sont les longues séries qui font gagner.

[[golf]] fonctionne comme TriPeaks, mais les cartes sont face visible en sept colonnes de cinq. En Facile, le roi et l'as comptent comme voisins ; en Difficile, un roi arrête net la série. C'est court, et plus dur que ça en a l'air.

## Le Mahjong, la version en tuiles

[[mahjong]] n'est pas un jeu de cartes, mais il se joue seul et l'idée est la même : vider la table paire par paire. Choisis deux tuiles libres identiques et elles disparaissent. Une tuile est libre quand rien n'est posé dessus et qu'un de ses côtés est dégagé. Le nôtre est peint comme de la porcelaine bleue et blanche.

## Une nouvelle donne chaque jour

Chaque solitaire ici a sa donne du jour. À minuit, tout le monde reçoit les mêmes cartes : tu peux jouer celle du jour, puis comparer ton temps et ton nombre de coups avec un ami. Joue tous les jours et ta série grandit. Notre page de [défis du jour](@daily) les rassemble tous.

## Bloqué ? Demande à Hops

Quand tu ne vois plus de coup, touche Hops : il te montre le meilleur et t'explique pourquoi. Il est là pour t'aider à apprendre, donc tu finiras par repérer ces coups toi-même. Et si tu te trompes, Annuler revient en arrière.

## Par quel solitaire commencer ?

- Tu veux juste jouer aux cartes : [[solitaire]] en Facile.
- Tu as une demi-heure et un thé : [[spider]] à deux couleurs.
- Tu aimes les jeux qu'on gagne à force de réfléchir : [[freecell]].
- Cinq minutes dans le bus : [[tripeaks]] ou [[pyramid]].
- Tu préfères les tuiles aux cartes : [[mahjong]].

## Quelques conseils

**Klondike :** retourne d'abord les cartes face cachée. Un coup qui en libère une vaut presque toujours mieux qu'un coup qui se contente de déplacer des cartes.

**Klondike :** ne te précipite pas pour remplir une colonne vide avec n'importe quelle carte. Garde-la pour un roi, idéalement avec une suite utile en dessous.

**Spider :** construis dans la même couleur dès que tu peux. Les suites mélangées donnent l'impression d'avancer, mais tu ne peux pas les déplacer d'un bloc.

**FreeCell :** chaque cellule libre que tu occupes complique le coup suivant. Prévois quelques coups à l'avance avant de garer une carte.

**TriPeaks :** quand tu as le choix, prends la carte qui en retourne une face cachée. Plus de cartes visibles, ce sont des séries plus longues.

## Questions fréquentes

**Ces solitaires sont-ils gratuits ?**
Oui. Tous se jouent gratuitement, et tu n'as pas besoin de compte. Crées-en un si tu veux garder tes meilleurs temps et tes séries sur tous tes appareils.

**Quelle différence entre le solitaire, le Spider et le FreeCell ?**
Le solitaire (Klondike) a des cartes cachées et un seul jeu. Le Spider utilise deux jeux, et tu construis des familles entières dans les colonnes. Le FreeCell montre toutes les cartes dès le départ et te donne quatre cellules pour garer des cartes, donc c'est presque uniquement de l'adresse.

**Quel est le solitaire le plus difficile ?**
Le Spider à quatre couleurs est le plus long à gagner. Le Klondike à trois cartes est le plus dur à gagner tout court, parce que certaines donnes n'ont tout simplement pas de solution.

**Peut-on gagner toutes les parties de solitaire ?**
Pas toutes les donnes du Klondike, non. Le FreeCell est l'exception : presque toutes les donnes se gagnent avec les bons coups.

**Le solitaire marche-t-il sur mon téléphone ?**
Oui. Touche une carte pour l'envoyer au meilleur endroit, ou fais-la glisser où tu veux. Tous les jeux se jouent au doigt aussi bien qu'à la souris.`,
};
export default text;
