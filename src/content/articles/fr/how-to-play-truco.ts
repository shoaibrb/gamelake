import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-truco",
  slug: "regles-du-truco",
  game: "truco",
  title: "Règles du Truco, le jeu de cartes argentin",
  seoTitle: "Règles du Truco pour débutants | GameLake",
  description: "Apprenez le Truco argentin : le jeu espagnol, l'ordre des cartes, les plis, les annonces Envido et Truco, Quiero et No quiero, et le décompte des points.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "Le Truco se joue avec le **jeu espagnol de 40 cartes**, trois cartes chacun. **Remportez deux des trois plis** pour gagner la donne. Au premier pli, vous pouvez annoncer **Envido** pour des points sur vos deux meilleures cartes d'une même couleur, et à tout moment à votre tour, annoncer **Truco** pour faire passer la donne de 1 à 2 points (puis Retruco 3, Vale cuatro 4). L'adversaire répond **Quiero** (j'accepte) ou **No quiero** (je refuse). Le premier à 15 ou 30 points gagne.",
  sections: [
    {
      heading: "Le jeu et l'ordre des cartes",
      blocks: [
        { type: "p", text: "Le jeu espagnol a quatre couleurs : **les épées (espadas), les bâtons (bastos), les deniers (oros) et les coupes (copas)**, numérotées de 1 à 7 et de 10 à 12. L'ordre du Truco est particulier et s'apprend :" },
        {
          type: "table",
          head: ["Rang", "Cartes"],
          rows: [
            ["1 (la plus forte)", "As d'épées (ancho de espadas)"],
            ["2", "As de bâtons (ancho de bastos)"],
            ["3", "7 d'épées"],
            ["4", "7 de deniers"],
            ["5", "tous les 3"],
            ["6", "tous les 2"],
            ["7", "as de deniers, as de coupes"],
            ["8", "tous les 12"],
            ["9", "tous les 11"],
            ["10", "tous les 10"],
            ["11", "7 de bâtons, 7 de coupes"],
            ["12", "tous les 6"],
            ["13", "tous les 5"],
            ["14 (la plus faible)", "tous les 4"],
          ],
          caption: "Les cartes de même rang font égalité (parda).",
        },
        { type: "p", text: "[Jouez au Truco en ligne](/fr/jeux/truco/) contre Hops ou un ami ; les cartes sont dessinées avec leurs couleurs, vous apprenez l'ordre en jouant." },
      ],
    },
    {
      heading: "Jouer une donne",
      blocks: [
        {
          type: "ol",
          items: [
            "Chacun reçoit trois cartes. Le joueur qui n'a pas distribué (la mano) entame.",
            "À chaque pli, les deux jouent une carte ; la plus forte remporte le pli.",
            "Remportez **deux plis** pour gagner la donne.",
            "Égalités : si le premier pli est nul, le deuxième décide ; si vous gagnez le premier et que le deuxième est nul, vous gagnez ; si les trois sont nuls, la mano gagne.",
          ],
        },
      ],
    },
    {
      heading: "L'Envido",
      blocks: [
        { type: "p", text: "Seulement au premier pli, avant de jouer votre carte, vous pouvez annoncer **Envido**. S'il est accepté, chacun dit son total d'envido et le plus haut gagne (la mano gagne les égalités)." },
        {
          type: "table",
          head: ["Vos cartes", "Envido"],
          rows: [
            ["7 et 6 d'épées + une autre", "33 (le meilleur)"],
            ["5 et 2 de deniers + une autre", "27"],
            ["12 et 11 de coupes + une autre", "20 (les figures comptent 0)"],
            ["3, 7 et 12 de couleurs différentes", "7 (la plus forte carte seule)"],
          ],
          caption: "Deux cartes d'une couleur : 20 + leurs valeurs. Sinon : votre plus forte carte.",
        },
        {
          type: "table",
          head: ["Annonce", "Si acceptée", "Si refusée"],
          rows: [
            ["Envido", "2", "1"],
            ["Envido + Envido", "4", "2"],
            ["Real envido", "3 de plus", "ce qui précédait"],
            ["Falta envido", "ce qu'il manque au premier pour gagner", "ce qui précédait"],
          ],
        },
      ],
    },
    {
      heading: "Le Truco",
      blocks: [
        { type: "p", text: "À votre tour, vous pouvez annoncer **Truco** : la donne vaut alors 2. L'adversaire répond **Quiero**, **No quiero** (vous marquez 1 et la donne s'arrête) ou relance à **Retruco** (3). Celui qui a annoncé en premier peut alors relancer à **Vale cuatro** (4). Seul le camp qui n'a pas fait la dernière relance peut relancer ensuite." },
        { type: "tip", text: "L'Envido passe d'abord : si l'adversaire annonce Truco au premier pli, vous pouvez encore répondre Envido ; le Truco attend que l'Envido soit réglé." },
      ],
    },
    {
      heading: "Abandonner",
      blocks: [{ type: "p", text: "Vous pouvez abandonner (aller au talon, irse al mazo) à votre tour : l'adversaire marque ce que vaut la donne. Abandonner au premier pli avant tout Envido lui donne un point de plus." }],
    },
  ],
  faq: [
    ["Quelle est la meilleure carte au Truco ?", "L'as d'épées (ancho de espadas), puis l'as de bâtons, le 7 d'épées et le 7 de deniers."],
    ["Comment compte-t-on l'envido ?", "Deux cartes de la même couleur : 20 plus leurs valeurs (les 10, 11 et 12 comptent 0). Sans deux cartes d'une couleur, votre plus forte carte."],
    ["Combien de points fait une partie de Truco ?", "En général 30 (deux moitiés de 15, les « malas » et les « buenas »). GameLake permet de jouer en 15 ou en 30."],
    ["Le Truco est-il le même au Brésil ?", "Non. Le Truco brésilien (Paulista ou Mineiro) utilise un autre jeu et une carte retournée. GameLake joue les règles argentines."],
  ],
  related: ["truco-strategy", "how-to-play-pinochle", "how-to-play-hearts"],
};

export default article;
