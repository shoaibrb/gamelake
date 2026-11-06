import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "truco-strategy",
  slug: "strategie-truco",
  game: "truco",
  title: "Stratégie du Truco : Envido, Truco et bluff",
  seoTitle: "Stratégie du Truco : Envido et bluff | GameLake",
  description: "Stratégie du Truco : quand annoncer et accepter l'Envido selon votre total, quand annoncer Truco, quelle carte jouer d'abord et comment bluffer.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "Une bonne stratégie au Truco commence par les chiffres : **annoncez Envido avec 27 ou plus et acceptez avec 28 ou plus** (en dessous, un No quiero ne coûte qu'1 point). **Annoncez Truco avec deux cartes fortes** (as d'épées ou de bâtons, 7 d'épées ou de deniers, ou des 3). Entamez le premier pli avec une **carte moyenne**, gardez la meilleure pour le deuxième, et bluffez de temps en temps pour que vos annonces restent crédibles.",
  sections: [
    {
      heading: "L'Envido en chiffres",
      blocks: [
        {
          type: "table",
          head: ["Votre envido", "L'annoncer ?", "L'accepter ?"],
          rows: [
            ["31–33", "Oui, pensez au Real envido", "Toujours"],
            ["28–30", "Oui", "Oui"],
            ["26–27", "Parfois, en étant la mano", "Risqué"],
            ["25 ou moins", "Seulement pour bluffer", "No quiero"],
          ],
          caption: "La mano gagne les égalités : elle peut jouer avec un point de moins.",
        },
        { type: "tip", text: "Comptez votre envido dès que les cartes arrivent. On ne peut l'annoncer qu'avant de jouer sa première carte." },
      ],
    },
    {
      heading: "Quand annoncer Truco",
      blocks: [
        {
          type: "ul",
          items: [
            "**Deux cartes fortes** (as d'épées, as de bâtons, 7 d'épées, 7 de deniers ou des 3) : annoncez Truco tôt.",
            "**Une carte forte et un pli gagné** : annoncez après le premier pli.",
            "**Rien au-dessus d'un 2** : n'annoncez pas ; refusez leur Truco, sauf si vous avez déjà gagné un pli.",
          ],
        },
      ],
    },
    {
      heading: "Quelle carte jouer d'abord",
      blocks: [{ type: "p", text: "Entamez le premier pli avec une **carte moyenne** (un 2 ou un 3 si vous avez mieux). Si elle gagne, vous êtes à un pli de la donne ; si elle perd, vous gardez votre meilleure carte pour le deuxième pli. Jouer l'as d'épées d'entrée gagne un pli mais vous laisse faible pour les deux suivants." }],
    },
    {
      heading: "Le bluff",
      blocks: [
        { type: "p", text: "Le Truco est un jeu de bluff. Si vous n'annoncez qu'avec de fortes cartes, un bon joueur refuse tout simplement. Annoncez un Truco avec une main faible **de temps en temps**, surtout après avoir gagné le premier pli, quand cela paraît naturel. Refuser ne rapporte qu'1 point à l'adversaire : le bluff coûte peu quand la donne vaut peu." },
        { type: "p", text: "Entraînez-vous contre Hops en Difficile au [Truco](/fr/jeux/truco/) : lui aussi bluffe un peu. Touchez **Apprends-moi** pour une carte ou une annonce conseillée, avec la raison." },
      ],
    },
  ],
  faq: [
    ["Quel envido suffit pour accepter ?", "28 ou plus est un Quiero sûr ; avec 25 ou moins, No quiero ne coûte qu'un point."],
    ["Quand faut-il annoncer Truco ?", "Avec deux cartes fortes, ou après avoir gagné le premier pli en gardant une carte forte en main."],
    ["Faut-il jouer sa meilleure carte en premier ?", "En général non. Entamez avec une carte moyenne et gardez la meilleure pour le deuxième pli."],
    ["Le bluff marche-t-il au Truco ?", "Oui, si vous le faites rarement. Une annonce qui pourrait être un bluff fait accepter plus souvent vos vraies annonces."],
  ],
  related: ["how-to-play-truco", "pinochle-bidding-strategy", "hearts-strategy"],
};

export default article;
