import type { TranslatedArticle } from "../types";

// Ahrefs FR 28 Nov 2026: regle tarot 1.6K KD 3, tarot regle 1.0K KD 3, regle du tarot 700 KD 4 (+ à 3, 4, 5 joueurs),
// comment compter les points au tarot 400 KD 2 (the scoring section answers it). Card ids as in tarot/engine.ts.
const article: TranslatedArticle = {
  source: "how-to-play-french-tarot",
  slug: "regles-du-tarot",
  game: "tarot",
  title: "Règles du tarot : enchères, chien, poignée et comment compter les points",
  seoTitle: "Règles du tarot et comment compter les points | GameLake",
  description: "Les règles du tarot à 3, 4 ou 5 joueurs : les bouts, les enchères de la Petite à la Garde contre, le chien, couper, la poignée et le calcul des points.",
  published: "2026-11-28",
  updated: "2026-11-28",
  answer:
    "Le tarot est un **jeu de plis** pour 3 à 5 joueurs avec 78 cartes : quatre couleurs avec le cavalier, **21 atouts** et l'**Excuse**. Un joueur, le **preneur**, annonce un contrat et joue seul contre les autres. Il doit réaliser un nombre de points qui dépend de ses **bouts** (le petit, le 21 et l'Excuse) : **56 sans bout, 51 avec un, 41 avec deux et 36 avec les trois**.",
  sections: [
    {
      heading: "Les cartes",
      blocks: [
        { type: "p", text: "Chacune des quatre couleurs compte 14 cartes : de l'as au 10, puis le valet, le cavalier, la dame et le roi. S'y ajoutent 21 atouts, numérotés de 1 à 21, qui battent toutes les cartes de couleur, et l'Excuse, une carte à part marquée d'une étoile." },
        { type: "p", text: "Trois cartes comptent plus que les autres : le **petit** (l'atout 1), le **21** et l'**Excuse**. Ce sont les bouts (ou oudlers) : plus le preneur en gagne, moins il lui faut de points." },
        { type: "diagram", diagram: { kind: "tarot", rows: [[56, 76, 77], [27, 26, 25, 24, 18]], labels: ["Bouts", "Une couleur"], ring: [56, 76, 77] }, alt: "Le petit, le 21 et l'Excuse, puis le roi, la dame, le cavalier, le valet et le 5 de cœur.", caption: "Les trois bouts, et les honneurs d'une couleur." },
      ],
    },
    {
      heading: "La donne et le chien",
      blocks: [
        { type: "p", text: "Chacun reçoit le même nombre de cartes : 24 à 3 joueurs, 18 à 4 et 15 à 5. Le reste (6 cartes, ou 3 à 5 joueurs) est posé face cachée au centre : c'est le **chien**." },
        { type: "p", text: "Un joueur qui reçoit le petit comme seul atout (l'Excuse ne compte pas) a le **petit sec** : on redonne." },
      ],
    },
    {
      heading: "Les enchères",
      blocks: [
        { type: "p", text: "En commençant à droite du donneur, chacun parle une fois, plus haut que l'annonce précédente, ou passe. Si tout le monde passe, le donneur suivant redistribue." },
        { type: "ul", items: ["**Petite** (×1) : le preneur retourne le chien, le prend dans sa main et écarte autant de cartes.", "**Garde** (×2) : pareil, pour le double.", "**Garde sans** (×4) : le chien n'est pas retourné, mais il compte pour le preneur à la fin.", "**Garde contre** (×6) : le chien va à la défense, sans être vu."] },
        { type: "p", text: "L'écart ne peut contenir ni roi ni bout, et des atouts seulement si le preneur n'a plus d'autre choix. À 5 joueurs, le preneur **appelle un roi** : celui qui le détient devient son partenaire secret." },
      ],
    },
    {
      heading: "Le jeu de la carte",
      blocks: [
        { type: "p", text: "Le joueur à droite du donneur entame le premier pli ; on joue dans le sens inverse des aiguilles d'une montre et le gagnant d'un pli entame le suivant." },
        { type: "ul", items: ["On fournit à la couleur demandée si on peut.", "Sans cette couleur, on **doit couper**, et monter au-dessus des atouts déjà posés si on peut.", "Sans atout non plus, on défausse la carte de son choix.", "Quand on joue atout, il faut monter si on peut."] },
        { type: "p", text: "L'**Excuse** se joue à n'importe quel pli à la place de fournir. Elle ne gagne jamais le pli : son propriétaire la garde et donne en échange une petite carte (un demi-point) à l'autre camp." },
        { type: "diagram", diagram: { kind: "tarot", rows: [[23, 62, 27, 70]], ring: [70] }, alt: "Un pli : 10 de cœur entamé, coupé par l'atout 7, un roi de cœur, puis l'atout 15 qui gagne.", caption: "Plus de cœur ? On coupe, et on monte si on peut : le 15 prend le pli." },
      ],
    },
    {
      heading: "La poignée et le petit au bout",
      blocks: [
        { type: "p", text: "Un joueur qui a beaucoup d'atouts peut les montrer en jouant sa première carte : c'est la **poignée**. À 4 joueurs, la simple poignée compte 10 atouts, la double 13 et la triple 15 (à 3 : 13, 15, 18 ; à 5 : 8, 10, 13). Elle rapporte 20, 30 ou 40 points au camp qui gagne la donne." },
        { type: "p", text: "Gagner le **dernier pli avec le petit**, c'est le **petit au bout** : 10 points multipliés par le contrat, pour ce camp." },
      ],
    },
    {
      heading: "Comment compter les points au tarot",
      blocks: [
        { type: "ul", items: ["Bouts et rois : 4,5 points chacun.", "Dames : 3,5.", "Cavaliers : 2,5.", "Valets : 1,5.", "Toutes les autres cartes : 0,5. Le jeu fait 91 points en tout."] },
        { type: "p", text: "Le preneur compte les points de ses plis et de son écart. Avec 0, 1, 2 ou 3 bouts, il lui faut 56, 51, 41 ou 36 points. La donne vaut **25 points plus l'écart avec le contrat**, multiplié par le contrat, plus le petit au bout et la poignée éventuelle." },
        { type: "p", text: "Exemple à 4 : une Garde avec deux bouts doit faire 41 ; le preneur fait 47, la donne vaut donc (25 + 6) × 2 = 62. Chaque défenseur perd 62 et le preneur gagne 3 × 62 = 186. S'il avait fait 35, chaque défenseur aurait gagné (25 + 6) × 2." },
        { type: "p", text: "Un **chelem** (tous les plis pour un camp) ajoute 200 points." },
      ],
    },
  ],
  faq: [
    ["Combien de joueurs au tarot ?", "De 3 à 5. Le jeu classique se joue à 4 ; à 5, le preneur appelle un roi et joue avec un partenaire secret."],
    ["Qu'est-ce que les bouts au tarot ?", "Le petit (atout 1), le 21 et l'Excuse. Ils valent 4,5 points chacun et font baisser le nombre de points que le preneur doit réaliser."],
    ["Que se passe-t-il si tout le monde passe ?", "Personne ne prend : les cartes sont ramassées et le joueur suivant redonne."],
    ["Peut-on jouer au tarot gratuitement en ligne ?", "Oui : sur GameLake, tu joues au tarot à 3, 4 ou 5 contre Hops à trois niveaux, ou en ligne avec tes amis, sans inscription."],
  ],
  related: [],
};

export default article;
