import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "pinochle-bidding-strategy",
  slug: "estrategia-de-lances-pinochle",
  game: "pinochle",
  title: "Estratégia de lances no Pinochle: quanto pedir",
  seoTitle: "Pinochle: estratégia de lances | GameLake",
  description: "Estratégia de lances para o Pinochle em duplas: conte suas combinações, valorize o tamanho do trunfo, leia os lances do parceiro e evite não cumprir.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "Um bom lance no Pinochle é **suas combinações + uns 20–40 do parceiro + as vazas que você espera** (cerca de 100–130 com uma mão comum, mais com trunfo longo e ases). Dispute o leilão só quando tiver **um naipe de trunfo com 5 cartas ou mais**; com naipes curtos, passe e deixe suas combinações pontuarem de graça. Não cumprir custa o lance inteiro, então **peça o que você vai fazer, não o que espera fazer**.",
  sections: [
    {
      heading: "Conte antes do lance",
      blocks: [
        {
          type: "ol",
          items: [
            "Escolha o naipe que você faria trunfo: o mais longo, de preferência com A e 10.",
            "Some suas combinações com esse naipe de trunfo.",
            "Acrescente 20–40 pelas combinações do parceiro.",
            "Acrescente as vazas que você espera: 100–130 normalmente, até 150 ou mais com 6 trunfos e dois ases.",
          ],
        },
      ],
    },
    {
      heading: "O tamanho do trunfo é o que mais importa",
      blocks: [
        {
          type: "table",
          head: ["Trunfos na mão", "O que significa", "Dar lance?"],
          rows: [
            ["4 ou menos", "Vão sobretrunfar você", "Passe, a não ser com combinações enormes"],
            ["5", "Contrato jogável", "Dê lance se as combinações forem boas"],
            ["6 ou mais", "Você controla a mão", "Dê lance com confiança"],
          ],
        },
        { type: "tip", text: "Ases ganham vazas e somam pontos. Dois ases no seu naipe de trunfo valem mais do que um casamento a mais." },
      ],
    },
    {
      heading: "Leia o seu parceiro",
      blocks: [{ type: "p", text: "O primeiro lance do parceiro diz alguma coisa. Um salto (por exemplo, de 250 direto para 300) costuma indicar boas combinações ou um naipe longo; um lance mínimo pode ser só um sinal para manter o leilão aberto. Se o parceiro está dando lances fortes e você tem apoio (ases, um casamento no naipe dele), mantenha o leilão vivo." }],
    },
    {
      heading: "Evite não cumprir",
      blocks: [
        {
          type: "ul",
          items: [
            "Lembre o custo: não cumprir um lance de 350 muda o placar em 350 mais o que você faria passando.",
            "Quando estiver apertado, **passe**: suas combinações continuam valendo se sua dupla ganhar uma vaza.",
            "No fim da partida, arrisque lances maiores só se não cumprir não puder custar a partida.",
          ],
        },
        { type: "p", text: "Experimente no [Pinochle](/pt/jogos/pinochle/): no Fácil e no Médio, o **Me ensina** sugere um lance e mostra as combinações que está contando." },
      ],
    },
  ],
  faq: [
    ["Qual é um bom lance de abertura no Pinochle?", "Com combinações médias e cinco trunfos, abra no mínimo (250) e deixe o leilão contar mais."],
    ["Quantos pontos de vazas devo esperar?", "Cerca de 100–130 com uma mão comum; mais com trunfo longo e vários ases."],
    ["Devo dar lance com um naipe longo e poucas combinações?", "Muitas vezes sim: 6 ou mais trunfos com ases podem ganhar sozinhos a maior parte dos 250 pontos das vazas."],
    ["O que acontece se eu ganhar o leilão e não cumprir?", "Sua dupla não cumpre e perde o valor do lance no placar."],
  ],
  related: ["how-to-play-pinochle", "pinochle-scoring-and-meld", "spades-strategy"],
};

export default article;
