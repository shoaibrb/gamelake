import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "good-hangman-words",
  slug: "palavras-para-jogo-da-forca",
  game: "hangman",
  title: "Palavras e frases para o jogo da forca, para todos os níveis",
  seoTitle: "Palavras e frases para o jogo da forca | GameLake",
  description: "Boas palavras para a forca para crianças, famílias e festas: palavras fáceis, palavras por tema, ditados e frases divertidas, e algumas difíceis.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "Boas palavras para a forca são **palavras que todo mundo conhece mas que ainda pedem alguns chutes**. Para crianças, escolha **palavras de 5 a 9 letras com letras comuns**, como ELEFANTE ou BORBOLETA. Para adultos, use **temas** (animais, comidas, países) ou **frases** como ERA UMA VEZ. Para um desafio de verdade, escolha **palavras curtas com letras raras**, como LUZ, JUIZ ou KIWI.",
  sections: [
    {
      heading: "O que faz uma boa palavra para a forca",
      blocks: [
        {
          type: "ul",
          items: [
            "**Todo mundo conhece.** A graça está em descobrir, não em aprender uma palavra nova.",
            "**Combina com os jogadores.** Palavras longas e amigáveis para crianças pequenas; mais curtas e traiçoeiras para adultos.",
            "**Tem letras variadas.** Uma palavra só com letras comuns sai em poucos chutes; uma ou duas letras mais raras deixam tudo interessante.",
            "**O tema ajuda.** Dizer \"é um animal\" deixa justa até uma palavra difícil. O Jogo da Forca do GameLake sempre mostra o tema.",
          ],
        },
      ],
    },
    {
      heading: "Palavras fáceis para crianças",
      blocks: [
        { type: "p", text: "Palavras longas são mais fáceis, porque cada letra certa preenche mais da palavra. Todas estas usam letras comuns e são fáceis de imaginar:" },
        {
          type: "table",
          head: ["Animais", "Comidas", "Coisas"],
          rows: [
            ["ELEFANTE", "BANANA", "BALÃO"],
            ["GOLFINHO", "PANQUECA", "PIPA"],
            ["PINGUIM", "SANDUÍCHE", "URSINHO DE PELÚCIA"],
            ["CANGURU", "PIPOCA", "BONECO DE NEVE"],
            ["TARTARUGA", "BRIGADEIRO", "BICICLETA"],
            ["COELHO", "CENOURA", "TESOURO"],
            ["BORBOLETA", "MELANCIA", "CASTELO DE AREIA"],
            ["JACARÉ", "CHOCOLATE", "DINOSSAURO"],
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "letters", tiles: "EANO", used: [3], slots: "E_E_AN_E", theme: "Animal" },
          alt: "Letras E, A, N e O, com o O apagado como erro, acima do padrão meio resolvido E_E_AN_E de um animal.",
          caption: "Um animal de 8 letras: depois do E, do A e do N (e um erro), a forma já diz ELEFANTE.",
        },
      ],
    },
    {
      heading: "Palavras por tema",
      blocks: [
        {
          type: "table",
          head: ["Tema", "Palavras"],
          rows: [
            ["Esportes", "FUTEBOL, TÊNIS, BASQUETE, NATAÇÃO, CICLISMO, VÔLEI"],
            ["Países", "MÉXICO, NORUEGA, JAPÃO, PORTUGAL, EGITO, ISLÂNDIA"],
            ["Profissões", "PILOTO, PADEIRO, MÉDICO, ENCANADOR, BOMBEIRO, ASTRONAUTA"],
            ["O tempo", "TROVÃO, NEVASCA, GAROA, TORNADO, NEBLINA, GRANIZO"],
            ["Música", "VIOLÃO, VIOLINO, TAMBOR, TROMPETE, PIANO, XILOFONE"],
            ["O mar", "BALEIA, TUBARÃO, CORAL, POLVO, LAGOSTA, CARANGUEJO"],
            ["O espaço", "PLANETA, COMETA, GALÁXIA, FOGUETE, ASTEROIDE, ÓRBITA"],
            ["Festas", "ABÓBORA, FLOCO DE NEVE, FOGOS DE ARTIFÍCIO, PRESENTE, FANTASIA, DESFILE"],
          ],
        },
      ],
    },
    {
      heading: "Boas frases para a forca",
      blocks: [
        { type: "p", text: "Frases são ótimas em grupo: os espaços mostram o tamanho das palavras, mas há muitas letras para achar. Mostre os espaços entre as palavras desde o começo." },
        {
          type: "table",
          head: ["Ditados e expressões", "Frases divertidas"],
          rows: [
            ["MAIS VALE TARDE DO QUE NUNCA", "FELIZ ANIVERSÁRIO"],
            ["ESTAR NAS NUVENS", "ERA UMA VEZ"],
            ["JOGAR A TOALHA", "HORA DE DORMIR"],
            ["PAGAR O PATO", "SORVETE DE CHOCOLATE"],
            ["ENCHER LINGUIÇA", "FÉRIAS DE VERÃO"],
            ["DE GRÃO EM GRÃO", "PÃO DE QUEIJO"],
            ["CUSTAR OS OLHOS DA CARA", "RESPIRE FUNDO"],
            ["QUEM NÃO ARRISCA NÃO PETISCA", "NOITE DE JOGOS"],
          ],
        },
      ],
    },
    {
      heading: "Algumas difíceis para terminar",
      blocks: [
        { type: "p", text: "Quer deixar alguém em apuros? Palavras curtas com letras raras vencem quase todo mundo: **LUZ, VOZ, JUIZ, KIWI, JEJUM, XAMPU, FÊNIX e CUSCUZ**. Veja a lista completa de [palavras difíceis para a forca](/pt/guias/palavras-dificeis-forca/) e por que funcionam." },
        { type: "tip", text: "Jogue com elas no [Jogo da Forca do GameLake](/pt/jogos/jogo-da-forca/): escolha 2 jogadores para digitar uma palavra secreta para um amigo no mesmo aparelho, ou Online para jogar com 2 a 6 pessoas. Toda palavra no modo solo vem com tema." },
      ],
    },
  ],
  faq: [
    ["Quais são boas palavras para a forca com crianças?", "Palavras longas e conhecidas com letras comuns: ELEFANTE, BORBOLETA, GOLFINHO, BALÃO, CHOCOLATE, BICICLETA e DINOSSAURO. Diga também o tema, como animal ou comida."],
    ["Qual é uma boa frase para a forca?", "Ditados e expressões que todo mundo conhece, como ERA UMA VEZ, ESTAR NAS NUVENS, PAGAR O PATO ou MAIS VALE TARDE DO QUE NUNCA. Mostre os espaços entre as palavras."],
    ["Qual é uma boa palavra longa para a forca?", "Palavras longas são, na verdade, mais fáceis. BRIGADEIRO, ASTRONAUTA e DINOSSAURO são boas escolhas longas para uma rodada rápida e divertida."],
    ["Qual deve ser o tamanho da palavra na forca?", "Para crianças, de 5 a 10 letras. Para adultos que querem desafio, de 3 a 5 letras com uma ou duas letras raras."],
    ["Deve-se dizer o tema na forca?", "Sim, deixa o jogo justo e divertido, principalmente com palavras difíceis. Jogos da forca online como o do GameLake mostram o tema acima da palavra."],
  ],
  related: ["hard-hangman-words", "how-to-play-hangman", "how-to-play-word-ladder"],
};

export default article;
