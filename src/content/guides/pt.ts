import type { GuideSet } from "./types";

const pt: GuideSet = {
  labels: { howToPlay: "Como jogar", tips: "Dicas para vencer", faq: "Perguntas frequentes", controls: "Controles", modes: "Modos" },
  games: {
    starbattle: {
      intro:
        "Jogue Star Battle grátis online: um jogo de lógica em que cada linha, cada coluna e cada cor tem exatamente uma estrela, e nenhuma encosta na outra. Fácil 6×6, Médio 8×8, Difícil 10×10 e um desafio novo todo dia, todos resolvidos só com lógica.",
      howTo: [
        "Coloque uma estrela em cada linha, cada coluna e cada região de cor.",
        "As estrelas não podem se tocar, nem na diagonal.",
        "Toque uma casa uma vez para um ponto (aqui não há estrela) e duas para uma estrela; arraste para marcar uma linha.",
        "Quando a última estrela entra sem quebrar regra nenhuma, o vitral se acende.",
      ],
      tips: [
        "Comece pelas regiões menores: uma cor com poucas casas limita onde fica a estrela.",
        "Cada estrela elimina a linha, a coluna, a cor e as oito casas em volta: marque logo.",
        "Se duas cores só cabem nas mesmas duas linhas, nenhuma outra cor pode pôr a estrela nelas.",
        "Travou? Toque no Hops para o Me ensina: ele mostra o próximo passo e explica.",
      ],
      faq: [
        ["O que é Star Battle?", "É um jogo de lógica numa grade dividida em regiões coloridas. Você põe estrelas para que cada linha, coluna e região tenha uma, sem que se toquem."],
        ["É o mesmo que o jogo das rainhas?", "Segue as mesmas regras dos populares desafios das rainhas: uma por linha, coluna e região, sem encostar. Aqui ele tem o nome original, Star Battle."],
        ["Preciso chutar?", "Não. Cada desafio tem uma única solução, verificada por um solucionador que só usa lógica."],
        ["Tem desafio do dia?", "Sim. Todo dia à meia-noite sai um novo 8×8, igual para todos."],
        ["Para que servem os pontos?", "Um ponto marca uma casa onde não pode haver estrela. Marcar as casas descartadas é o jeito mais rápido de ver onde vai a próxima."],
      ],
    },
    wordhive: {
      intro:
        "Jogue Colmeia de Palavras grátis: sete letras num favo e você forma o máximo de palavras que conseguir, sempre usando a letra dourada do centro. Uma colmeia do dia nova todo dia e treinos à vontade.",
      howTo: [
        "Toque nas letras (ou digite) para formar uma palavra de 4 letras ou mais e toque em Enviar.",
        "Toda palavra usa a letra dourada do centro; as outras podem se repetir.",
        "Palavras de 4 letras valem 1 ponto, as maiores um ponto por letra, e uma palavra com as sete letras vale 7 a mais.",
        "Suba de Chegando até Rainha da colmeia. Ao chegar a Abelha operária a colmeia está feita, e dá para continuar.",
      ],
      tips: [
        "Procure finais comuns como -AR, -ER, -ADO ou -EIRO com as letras da colmeia.",
        "Embaralhe as letras de fora: outra ordem revela palavras escondidas.",
        "Ache logo a palavra com as sete letras: é a que mais vale.",
        "Toque no Hops para o Me ensina e ganhe as duas primeiras letras e o tamanho de uma palavra que falta.",
      ],
      faq: [
        ["Como se joga?", "Forme palavras com as sete letras do favo. Cada palavra precisa de pelo menos 4 letras e da letra do centro."],
        ["É parecido com o Soletra?", "Segue a mesma ideia dos jogos de palavras como o Soletra: sete letras, uma obrigatória no centro e níveis conforme a pontuação."],
        ["Quais palavras valem?", "Palavras comuns do dicionário. Acentos e cedilha não contam; nomes e siglas ficam de fora."],
        ["É grátis?", "Sim. Jogue grátis no navegador com uma colmeia nova todo dia."],
        ["O que é um pangrama?", "Uma palavra que usa as sete letras da colmeia pelo menos uma vez. Toda colmeia tem pelo menos um, e ele vale 7 pontos extras."],
      ],
    },
    tangram: {
      intro:
        "Jogue tangram grátis online: preencha cada figura com as sete peças clássicas, dois triângulos grandes, um médio, dois pequenos, um quadrado e um paralelogramo. Centenas de figuras, três níveis e um tangram do dia novo todo dia.",
      howTo: [
        "Arraste as sete peças da bandeja para a figura escura.",
        "Toque numa peça para girá-la um oitavo de volta; Virar espelha o paralelogramo.",
        "As peças se encaixam nos cantos quando chegam perto.",
        "A figura está resolvida quando fica toda preenchida e nada sobra para fora.",
      ],
      tips: [
        "Coloque primeiro os dois triângulos grandes: eles cobrem metade de qualquer figura.",
        "Repare nos cantos de 45°: só um triângulo ou o paralelogramo os preenchem.",
        "Guarde o quadrado e os triângulos pequenos para os últimos espaços.",
        "No Fácil, as linhas dentro da figura mostram onde vai cada peça.",
      ],
      faq: [
        ["Quais são as sete peças do tangram?", "Dois triângulos grandes, um médio, dois pequenos, um quadrado e um paralelogramo, todos cortados de um mesmo quadrado."],
        ["Tem que usar as sete peças?", "Sim. Cada figura usa as sete peças, sem sobrepor."],
        ["Existe só uma solução?", "Às vezes há várias. Qualquer arranjo que preencha a figura exatamente vale."],
        ["Tangram é bom para crianças?", "Sim. Desenvolve noção de formas e espaço, e no Fácil aparecem linhas de ajuda."],
        ["O que é tangram?", "Um quebra-cabeça chinês: um quadrado cortado em sete peças planas que você encaixa, sem sobrepor, para preencher uma figura. O GameLake tem mais de 500 figuras e um tangram Diário igual para todos."],
        ["O que muda entre Fácil, Médio e Difícil?", "O Fácil desenha as divisões dentro da figura, o Médio esconde, e o Difícil ainda gira as peças na bandeja, então você precisa achar o ângulo de cada uma."],
      ],
    },
    spotdiff: {
      intro:
        "Jogue o Jogo dos 7 Erros grátis online: duas imagens parecem iguais, mas algumas coisas mudaram. Toque em cada diferença em qualquer uma delas para passar de nível. Os níveis nunca se repetem e você joga no estilo que estiver usando: Tirinhas, Ateliê de aquarela ou Diorama de massinha.",
      howTo: [
        "Olhe de uma imagem para a outra. Algo pode faltar, mudar de cor ou de forma, estar maior ou menor, fora do lugar, virado para o outro lado, ou pode haver mais ou menos de alguma coisa.",
        "Toque na diferença em qualquer imagem. Um círculo marca nas duas e os pontos embaixo contam quantas faltam.",
        "Um toque errado soma 5 segundos, então olhe antes de tocar. Ache todas para terminar o nível.",
        "Fácil tem 5 diferenças maiores, Normal 7 e Difícil 9 menores e mais sutis. O desafio diário é uma imagem Normal para todos, uma tentativa por dia.",
      ],
      tips: [
        "Vá por faixas: compare o alto, depois o meio, depois a parte de baixo, um objeto de cada vez.",
        "Confira as cores primeiro, depois conte as coisas (livros, flores, velas) e veja para que lado estão viradas.",
        "No Difícil, procure mudanças pequenas: uma cor parecida, algo um pouco menor, um livro a menos.",
        "Travou? Toque no Hops: ele circula a área onde há um erro. Essa partida não entra no ranking.",
      ],
      faq: [
        ["Como se joga o jogo dos 7 erros?", "Compare duas imagens quase iguais e toque em cada lugar onde elas diferem. Ache todas para terminar; um toque errado soma 5 segundos."],
        ["Quantas diferenças há?", "O Fácil tem 5, o Normal 7 e o Difícil 9. A imagem do dia tem 7."],
        ["Os níveis se repetem?", "Não. Cada nível tem sua cena e suas diferenças: o nível 12 é igual para todos, mas nunca igual ao 13."],
        ["Como desbloqueio os outros estilos?", "Tirinhas é grátis. O Ateliê de aquarela abre no nível 10 e o Diorama de massinha no 20; escolha no cartão inicial ou em Perfil › Prêmios."],
        ["Dá para jogar com amigos?", "Sim. Online, de 2 a 4 jogadores dividem uma imagem: quem toca primeiro numa diferença leva, e um toque errado congela você por 2 segundos. Quem achar mais vence."],
      ],
    },
    hidden: {"intro": "Jogue objetos escondidos grátis e online: uma imagem cheia de coisas e uma lista do que procurar. Dê zoom, olhe nas prateleiras e embaixo das mesas e toque em cada coisa quando a vir. As fases nunca se repetem e podem ser jogadas em três visuais para desbloquear.", "howTo": ["Escolha a dificuldade: Fácil esconde 6 coisas, Normal 8 e Difícil 10, menores e mais escondidas.", "Olhe a lista e procure na imagem. Faça pinça ou use a rodinha para dar zoom e arraste para olhar em volta; o minimapa mostra onde você está.", "Toque em cada coisa quando a vir. Ela é riscada da lista e marcada na imagem.", "Um toque errado soma 5 segundos ao seu tempo. Ache tudo para terminar a fase."], "tips": ["Percorra cada prateleira, balcão e chão da esquerda para a direita, em vez de olhar tudo de uma vez.", "Procure a forma, não a cor: as coisas podem ter qualquer cor.", "Uma coisa pode estar atrás de outra: se estiver meio coberta, quase sempre dá para ver o topo.", "Travou? Toque no Hops: ele marca a área onde está uma coisa, e a fase vira treino."], "faq": [["Este jogo de objetos escondidos é grátis?", "Sim. Todas as fases, a imagem do dia e o modo online são grátis e sem download."], ["As fases se repetem?", "Não. Cada fase é criada num de 30 cenários, com outra bagunça e outras coisas para achar."], ["Dá para jogar com amigos?", "Dá. Online, de 2 a 4 pessoas procuram na mesma imagem; quem toca primeiro fica com a coisa, e um erro congela você por 2 segundos."], ["Como desbloqueio os outros visuais?", "A Feira de adesivos é grátis; a Loja de curiosidades abre na fase 10 e os Desenhos a lápis na 20."]]},
    applegame: {
      intro:
        "Jogue grátis o Jogo da Maçã: arraste um quadro sobre maçãs cujos números somem exatamente 10 e elas saem da caixa. Você tem 2 minutos para pegar o máximo de maçãs de uma caixa com 170.",
      howTo: [
        "Toque na caixa e arraste para desenhar um quadro. Conta cada maçã cujo centro fica dentro dele.",
        "Se os números do quadro somarem exatamente 10, as maçãs saem e cada uma vale um ponto. Qualquer outra soma não faz nada.",
        "Um quadro pode ter duas maçãs ou dez: 1 + 9, 2 + 3 + 5 e 1 + 1 + 2 + 2 + 4 valem. Espaços vazios não contam.",
        "O Clássico dá 2 minutos. O Tranquilo não tem relógio e acaba quando nenhum quadro soma 10. O desafio diário é a mesma caixa para todos, com maçãs douradas que valem o dobro.",
      ],
      tips: [
        "Quadros grandes com muitos números pequenos valem mais: faça-os enquanto os números pequenos ainda estão juntos.",
        "Guarde os pares fáceis (9 + 1, 8 + 2) para depois; eles quase nunca atrapalham.",
        "Tirar maçãs abre espaços, e um quadro pode atravessar um espaço para juntar maçãs que estavam longe.",
        "Toque no Hops para usar Me ensina: ele marca um quadro que soma 10 e diz a conta.",
      ],
      faq: [
        ["Como se joga o jogo da maçã?", "Arraste um quadro sobre maçãs para que os números somem exatamente 10. Essas maçãs somem e cada uma vale um ponto. Faça o máximo em 2 minutos."],
        ["Qual é uma boa pontuação?", "60 maçãs dão uma estrela, 90 dão duas e 120 dão três. Esvaziar a caixa toda é muito raro."],
        ["Um quadro pode passar por espaços vazios?", "Sim. Só as maçãs que ainda estão dentro são somadas, então o quadro pode atravessar espaços."],
        ["Posso jogar contra um amigo?", "Sim. Desafie um amigo online: os dois recebem a mesma caixa e ganha quem pegar mais maçãs em 2 minutos."],
      ],
    },
    reaction: {
      intro:
        "Teste seu tempo de reação grátis: espere a tela passar de vermelho para verde e toque o mais rápido que puder. Depois de cinco tentativas você vê seu tempo de reação médio em milissegundos. A maioria das pessoas fica entre 200 e 300 ms.",
      howTo: [
        "Toque para começar. A tela fica vermelha: fique parado e espere.",
        "Depois de uma espera aleatória ela fica verde. Toque (ou aperte uma tecla) assim que ver.",
        "Se tocar enquanto ainda está vermelha, a tentativa conta como cedo demais. Cinco tentativas formam um teste e a sua média é o resultado.",
        "Escolha o teste no início: Visão (vermelho para verde), Som (toque ao ouvir um bipe) ou Mira (toque num alvo que aparece em qualquer lugar da tela).",
      ],
      tips: [
        "Olhe para o centro da tela, não para o dedo, e deixe o dedo logo acima do vidro.",
        "Não tente adivinhar o momento: a espera muda toda vez e um toque antes da hora custa a tentativa.",
        "Um computador com mouse ou teclado costuma ser alguns milissegundos mais rápido que uma tela de toque.",
        "Para quase todo mundo o som é mais rápido que a visão. Teste os dois e compare.",
      ],
      faq: [
        ["Qual é um bom tempo de reação?", "No teste de Visão, menos de 200 ms é muito rápido, de 200 a 250 ms é rápido e a maioria fica entre 250 e 300 ms de média."],
        ["Por que meu tempo muda a cada tentativa?", "Atenção, cansaço e o aparelho influenciam. Por isso o teste usa a média de cinco tentativas, e não a melhor."],
        ["O celular muda o resultado?", "Um pouco. Telas e painéis de toque somam alguns milissegundos. Compare seus tempos no mesmo aparelho."],
        ["Posso competir com um amigo?", "Sim. Desafie um amigo online: os dois recebem os mesmos cinco sinais ao mesmo tempo e os toques mais rápidos vencem."],
      ],
    },
    wordtiles: {
      intro:
        "Jogue Peças de Letras grátis: o clássico jogo de palavras de tabuleiro em que você forma palavras como numa palavra cruzada com sete peças. Coloque as peças numa linha ligadas às palavras do tabuleiro, use as casas coloridas para dobrar ou triplicar uma letra ou a palavra inteira, e use as sete peças numa jogada para ganhar 50 pontos a mais. Jogue contra o Hops no Fácil, Normal ou Difícil, passe o celular entre dois jogadores com as peças escondidas, ou jogue online de 2 a 4 pessoas por um link. Cada palavra é conferida no dicionário do idioma da página, e o saco é embaralhado uma vez no começo, igual para todos.",
      howTo: [
        "Escolha o nível do Hops, 2 jogadores num aparelho ou Online, e toque em Jogar. Você recebe sete peças; a primeira palavra passa pela estrela do centro.",
        "Arraste peças do suporte para o tabuleiro, ou toque numa peça e depois numa casa. Toque numa peça do tabuleiro para recolhê-la. As peças de uma jogada ficam numa linha ou coluna, sem buracos.",
        "O botão de jogar mostra quanto a jogada vale. Toque nele: cada palavra nova é conferida e pontuada, e o suporte é completado com peças do saco.",
        "Sem saída? Troque algumas peças (com pelo menos sete no saco) ou passe. Quando o saco esvazia e alguém usa a última peça, o jogo acaba e vence a maior pontuação.",
      ],
      tips: [
        "Azul-claro dobra a letra, azul-escuro triplica, rosa-claro dobra a palavra e rosa-forte triplica. Ponha sua letra mais valiosa numa casa de letra que forme duas palavras.",
        "Palavras curtas encostadas em outra pontuam em dobro: cada peça forma também uma palavrinha cruzada.",
        "Mantenha um bom equilíbrio: cerca de três vogais e quatro consoantes. Troque cedo um suporte cheio de letras repetidas.",
        "Não abra uma casa de palavra tripla para o próximo jogador. Se a jogada deixar uma ao alcance, procure outro lugar.",
        "Usar as sete peças vale 50 pontos extras, então guarde letras comuns como A, E e S para montar uma palavra de sete letras.",
      ],
      faq: [
        ["Como se joga Peças de Letras?", "Em turnos, forme palavras num tabuleiro de 15 × 15 com as sete peças do seu suporte. As peças vão numa linha ligadas às palavras que já estão lá, a primeira passa pela estrela do centro e toda palavra precisa estar no dicionário. As casas coloridas multiplicam os pontos e vence quem tiver mais pontos."],
        ["Para que serve a peça em branco?", "Há duas no saco. Ela pode ser qualquer letra que você escolher ao colocá-la, mas vale 0 ponto."],
        ["Quando o jogo termina?", "Quando o saco está vazio e alguém usa a última peça: essa pessoa ganha os pontos que sobraram nos suportes dos outros, que os perdem. Também termina após seis jogadas seguidas sem pontos."],
        ["Quais palavras valem?", "As da lista de palavras do idioma da página: palavras comuns e suas formas usuais, com pelo menos duas letras. Sem nomes, abreviações nem palavrões."],
        ["Posso jogar online com amigos?", "Sim. Toque em Online no cartão inicial para criar uma mesa e mandar o link, ou use a partida rápida. De 2 a 4 pessoas, 90 segundos por vez; se o tempo acabar você passa, e o Hops ocupa os lugares vazios."],
        ["É grátis?", "Sim, grátis no celular e no computador, sem conta e sem download."],
      ],
    },
    wordchain: {
      intro:
        "Jogue corrente de palavras grátis: diga uma palavra que comece com a última letra da anterior, sem repetir e em até 15 segundos. Jogue contra o Hops no Fácil, Normal ou Difícil, passe o celular entre 2 e 4 jogadores ou tente o desafio diário: a mesma palavra inicial para todos e 60 segundos para fazer a maior corrente.",
      howTo: [
        "Escolha o nível do Hops, ou o número de jogadores no mesmo aparelho, e toque em Jogar.",
        "Digite uma palavra que comece com a letra em vermelho no fim da última palavra e aperte Enter.",
        "O Hops (ou o próximo jogador) responde com uma palavra que começa com a sua última letra, e assim por diante.",
        "Se o tempo acabar, você desistir ou deixar o outro sem palavra, a corrente termina. Palavras longas ganham selos maiores.",
      ],
      tips: [
        "Termine em letras com que poucas palavras começam, como x ou z. O Hops também só tem 15 segundos.",
        "Tenha palavras seguras para letras comuns como a e o, para não travar.",
        "Palavras longas valem mais, mas uma curta que termina numa letra difícil pode ganhar o jogo.",
        "No Difícil, o Hops pode jogar uma palavra-armadilha que quase nada continua. Pense onde sua palavra deixa ele.",
      ],
      faq: [
        ["Que palavras valem?", "Palavras do dicionário do jogo com pelo menos três letras. Nomes e repetições não contam."],
        ["Acentos importam?", "Não. O é conta como e, então depois de \"café\" vale uma palavra começando com e."],
        ["O que é uma palavra-armadilha?", "Uma palavra que nenhuma outra do dicionário consegue continuar. No Fácil e no Normal ela é recusada para o jogo ser justo; no Difícil vale."],
        ["Tem desafio diário?", "Sim. Todo dia todos recebem a mesma palavra inicial e você encadeia sozinho por 60 segundos. Seus pontos vão para o ranking diário."],
        ["Posso jogar corrente de palavras online com amigos?", "Sim. Toque em Online no cartão inicial para criar uma mesa e mandar o link aos amigos, ou use Partida rápida para jogar com alguém que joga no seu idioma. De 2 a 4 pessoas jogam por vez; se o tempo acabar ou você desistir, sai do jogo, e vence quem ficar por último. O Hops ocupa os lugares vazios."],
      ],
    },
    arrowwords: {
      intro:
        "Jogue palavras cruzadas diretas grátis online: as dicas ficam dentro da grade, e cada quadro de dica aponta com uma seta a palavra que define, na horizontal ou na vertical. Escolha Fácil, Médio ou Difícil (grades de 9, 11 e 13 casas), faça a grade do dia, igual para todo mundo, ou desafie um amigo: vocês recebem a mesma grade e ganha quem completar primeiro sem erros. Sem cadastro, sem download, no celular ou no computador.",
      howTo: [
        "Toque num quadro azul (uma dica) ou em qualquer casa branca para escolher uma palavra. A seta mostra onde a palavra começa e para onde vai: → horizontal, ↓ vertical.",
        "Digite a resposta no teclado. As casas da palavra ficam amarelas e o cursor avança sozinho depois de cada letra.",
        "Toque de novo na mesma casa, ou aperte Espaço, para trocar entre a palavra horizontal e a vertical que se cruzam ali. Tab pula para a próxima palavra.",
        "Preencha todas as casas. Quando a grade fica cheia, o jogo confere: letras erradas ficam riscadas de vermelho, e uma grade sem erros está resolvida.",
      ],
      tips: [
        "Comece pelas palavras curtas: respostas de duas ou três letras dão letras às palavras longas que as cruzam.",
        "Escreve-se sem acentos, mas o Ç tem sua própria casa: LAÇO se escreve com Ç.",
        "No computador, Conferir risca as letras erradas sem revelar nada. Use antes de travar de vez.",
        "Ainda travado? Toque no rosto do Hops e ele escreve uma letra certa. A grade passa a contar como treino.",
      ],
      faq: [
        ["Como jogar palavras cruzadas diretas?", "Escolha uma dica, siga a seta e escreva a palavra nas casas que ela indica. As palavras se cruzam como nas palavras cruzadas comuns, então cada resposta ajuda nas outras. Preencha todas as casas sem erros para terminar."],
        ["Qual a diferença para as palavras cruzadas comuns?", "Nas palavras cruzadas comuns as dicas ficam numa lista numerada ao lado da grade. Nas diretas elas ficam dentro da própria grade, e uma seta mostra a palavra de cada dica."],
        ["É grátis?", "Sim. Todas as grades são grátis, sem cadastro e sem download, no celular e no computador."],
        ["Tem grade nova todo dia?", "Sim. Todo dia todo mundo recebe a mesma grade de 9 × 9. Você tem uma tentativa, e terminar mantém sua sequência diária."],
        ["Como funciona o desafio com um amigo?", "Escolha Desafio, mande o link ou use a partida rápida. Vocês recebem a mesma grade ao mesmo tempo, e ganha quem completar primeiro sem erros."],
      ],
    },
    guessfootballer: {
      intro:
        "Jogue Adivinhe o Jogador grátis: um jogo diário de futebol em que um jogador misterioso espera numa ficha de olheiro e você tem 8 palpites para descobrir quem é. Cada nome que você tenta traz cinco pistas: país, liga, clube, posição e ano de nascimento. Verde é igual, âmbar é perto e as setas dizem se o misterioso é mais novo ou mais velho. Todo dia sai um jogador novo para todos, o modo ilimitado deixa você continuar e JOGAR UMA PARTIDA coloca você contra um adversário atrás do mesmo jogador: vence quem usar menos palpites.",
      howTo: [
        "Digite o nome de um jogador e escolha na lista. Só estão jogadores de clubes da Premier League, LaLiga, Serie A, Bundesliga e Ligue 1.",
        "Leia as cinco casas. Verde com ✓ é acerto. Âmbar é perto: mesma confederação, nascido com até 2 anos de diferença ou um clube onde o misterioso já jogou.",
        "A casa do ano tem uma seta: para cima, o misterioso nasceu depois; para baixo, antes.",
        "Você tem 8 palpites. O Hops dá duas dicas por dia: primeiro o número da camisa, depois a primeira letra do nome na camisa. Um diário com dicas vale como treino.",
      ],
      tips: [
        "Comece com um jogador famoso de uma liga grande: um palpite pode mostrar a liga, a posição e a idade aproximada.",
        "Quando a liga ficar verde, tente jogadores dessa liga de clubes diferentes e olhe a casa do clube: âmbar quer dizer que ele já jogou lá.",
        "A posição só acerta ou erra: escolha palpites que também testem a posição em dúvida.",
        "Numa partida o tempo só conta se os dois acharem com o mesmo número de palpites: pense antes de cada nome.",
      ],
      faq: [
        ["Como se joga Adivinhe o Jogador?", "Digite qualquer jogador das cinco grandes ligas europeias e o jogo mostra o quanto ele está perto do misterioso: país, liga, clube, posição e ano de nascimento. Descubra em 8 palpites."],
        ["De onde vem a lista de jogadores?", "Do Wikidata, a base de conhecimento livre: mais de 2.000 jogadores com clube atual nas cinco grandes ligas, dos mais conhecidos para os menos."],
        ["É grátis e quem é meu adversário?", "É grátis no celular e no computador, sem download. JOGAR UMA PARTIDA acha um adversário em segundos e Jogar com um amigo dá um código para enviar."],
      ],
    },
    footballbingo: {
      intro:
        "Jogue Bingo de Futebol grátis: a cada 7 segundos sai uma figurinha de jogador e você cola numa página de álbum com 16 espaços. Cada espaço pede algo: um clube em que ele jogou, o país, a liga em que joga agora, a posição, a década em que nasceu ou um título como a Copa do Mundo ou a Champions. Complete a página antes de perder as 3 vidas. Todo dia há uma página nova para todos, e JOGAR UMA PARTIDA coloca você contra um adversário com a mesma página e o mesmo pacote.",
      howTo: [
        "Abra o pacote. O painel de LED mostra a figurinha da vez, o relógio de 7 segundos e quantas das 24 já saíram.",
        "Arraste a figurinha para um espaço em que ela se encaixe ou toque no espaço. Clube vale se ele joga lá agora ou já jogou; a liga é a atual.",
        "Espaço errado rasga uma das 3 vidas. Demorou, a figurinha volta para o fundo do pacote; na segunda vez ela sai.",
        "Duas trocas devolvem uma figurinha na hora. Cada acerto seguido aumenta a sequência até x5.",
      ],
      tips: [
        "Preencha primeiro os espaços difíceis: um clube pequeno ou um título servem para poucos jogadores.",
        "Todo espaço tem pelo menos um jogador próprio no pacote.",
        "Espaço errado não para o relógio: na dúvida, uma troca custa menos que uma vida.",
      ],
      faq: [
        ["Como se joga o bingo de futebol?", "A cada 7 segundos sai um jogador e você cola num espaço em que ele se encaixe: clube, país, liga, posição, década ou título. Complete os 16 espaços antes de perder 3 vidas."],
        ["Tem bingo novo todo dia?", "Sim. A página do dia é igual para todos e você tem uma tentativa."],
      ],
    },
    goalkeeper: {
      intro:
        "Jogue Goleiro grátis online: você fica no gol sob os refletores numa noite de chuva e uma fila de batedores chuta em você, um de cada vez. Cada um corre de um jeito e a corrida é a sua melhor pista: corrida longa quer dizer força, corrida lenta um chute colocado ou uma cavadinha, corrida na diagonal faz a bola curvar para fora. Pule, agarre, pegue a bola rasteira na grama ou espalme para escanteio um chute no ângulo. Três gols e a sua partida acaba. JOGAR acha um adversário que defende exatamente os mesmos chutes: vence quem defender mais.",
      howTo: [
        "No celular, deite o aparelho e deslize do goleiro para onde a bola vai: quanto mais longo o gesto, mais ele se estica. Um toque curto faz ele fechar o gol para um chute no meio.",
        "No computador, use as setas ou W A S D (duas juntas para um canto, por exemplo cima e esquerda), clique no ponto do gol que quer cobrir ou aperte Espaço para fechar o gol.",
        "Você pode decidir antes do chute: ele escolhe o lado e sai no momento em que o batedor chuta. Se esperar o chute, ele sai na hora, um pouco mais rápido quando a bola já está perto, mas só até certo ponto.",
        "Duas luvas na bola seguram: encaixe, encaixe no pulo ou bola rasteira agarrada. Uma luva ou a ponta dos dedos manda a bola para longe. Mandar pela linha de fundo ou por cima do travessão também é defesa.",
        "Cada defesa vale 100 pontos; bola segura soma 30, defesa na ponta dos dedos 50 e defesa no ângulo 50. Defesas seguidas aumentam o multiplicador da sequência até cinco vezes.",
      ],
      tips: [
        "Olhe o quadril do batedor nos últimos passos. Quase sempre aponta para onde a bola vai, mas o do Malandro engana: contra ele, espere o chute.",
        "Chutes rasteiros perto da trave são os mais difíceis de alcançar. Contra o Artilheiro, caia cedo e não tarde.",
        "Chutes de longe tremem e caem no fim. Não pule no primeiro olhar: dê um instante.",
        "Se não der para segurar, é melhor mandar para fora do que devolver para o meio. Mire o pulo um pouco por fora da linha da bola.",
        "A Defesa do dia tem quinze chutes, os mesmos para todos. O Hops pode marcar onde cada chute cruza a linha, mas aí a sua partida vira treino.",
      ],
      faq: [
        ["Como se joga o jogo de goleiro?", "Deslize (no celular) ou use as setas ou um clique (no computador) para pular na direção do chute, e toque ou aperte Espaço para fechar o gol. Defenda o máximo de chutes seguidos que puder; três gols encerram a partida."],
        ["Tem um desafio de goleiro novo todo dia?", "Sim. A Defesa do dia dá a todo mundo os mesmos quinze chutes, uma vez por dia, e os seus pontos vão para o ranking diário."],
        ["Contra quem eu jogo?", "JOGAR acha um adversário que enfrenta exatamente os mesmos chutes que você; vence quem fizer mais defesas e o resultado conta no ranking online. Jogar com um amigo te dá um código para mandar a alguém que você conhece."],
        ["É grátis?", "Sim. Goleiro é grátis no celular e no computador, sem download e sem cadastro para jogar."],
      ],
    },
    footballquiz: {
      intro:
        "Jogue Quiz de Futebol grátis: uma disputa de pênaltis em que cada cobrança é uma pergunta sobre jogadores. As quatro respostas ficam nos cantos do gol; acertou é gol, errou o goleiro defende. Há perguntas de clubes, seleções, ligas, posições, idade, elencos e campeões da Copa do Mundo ou da Champions. Bata os dez pênaltis de hoje ou jogue uma partida: cinco cobranças para cada um e depois alternadas.",
      howTo: [
        "Leia a pergunta e toque na resposta no canto onde quer chutar. No computador, aperte de 1 a 4.",
        "Você tem 8 segundos por cobrança. Acertou é gol; errou ou não respondeu é defesa.",
        "Na partida vocês se alternam. Na cobrança do adversário, responda certo antes dele e você defende.",
        "Depois de cinco cobranças vence quem marcou mais; empatou, alternadas.",
      ],
      tips: [
        "Perguntas de clube contam todos os clubes em que ele jogou.",
        "A liga é onde ele joga agora.",
        "Na cobrança do adversário, velocidade é tudo.",
      ],
      faq: [
        ["Como funciona o quiz de pênaltis?", "Cada pênalti é uma pergunta com quatro respostas nos cantos. Acertou é gol, errou é defesa."],
        ["Tem quiz novo todo dia?", "Sim, dez pênaltis iguais para todos, uma tentativa por dia."],
      ],
    },
    gkquiz: {
      intro:
        "Jogue grátis as perguntas de conhecimentos gerais: dez perguntas por dia de ciência, história, geografia, arte e livros, esporte, natureza, comida e espaço. Cada pergunta tem quatro respostas e 15 segundos; um acerto vale 100 pontos e até 50 a mais pela rapidez, e depois de cada uma aparece uma curiosidade. O quiz de hoje é o mesmo para todos e muda à meia-noite, as rodadas de treino estão sempre abertas e JOGAR UMA PARTIDA coloca você contra um adversário nas mesmas dez perguntas.",
      howTo: [
        "Leia a pergunta e toque numa das quatro respostas antes de o tempo acabar. No computador você também pode apertar de 1 a 4.",
        "Um acerto vale 100 pontos e até 50 a mais pela rapidez. Errar ou não responder não soma nada.",
        "Depois de cada resposta, a certa fica verde e aparece uma curiosidade. Toque em Próxima para seguir.",
        "Uma vez por dia o Hops pode cortar duas respostas erradas no quiz de hoje ou numa rodada de treino. Um acerto com a ajuda dele vale metade.",
      ],
      tips: [
        "Responda assim que tiver certeza: o bônus de rapidez cai a cada segundo e faz diferença em dez perguntas.",
        "Leia as quatro respostas antes de tocar. As erradas parecem certas, como um país vizinho ou um pintor da mesma época.",
        "Guarde a ajuda do Hops para um tema difícil: ela só vem uma vez por dia.",
        "O índice no computador (ou o cartão final no celular) mostra em que temas você acertou. Treine os que errou.",
      ],
      faq: [
        ["Como funciona o quiz de conhecimentos gerais?", "Cada dia tem dez perguntas de oito temas, com quatro respostas e 15 segundos para escolher. Um acerto vale 100 pontos mais até 50 pela rapidez, então o máximo é 1.500."],
        ["Tem perguntas novas todo dia?", "Sim. As dez perguntas de hoje são as mesmas para todos e mudam à meia-noite. As 200 perguntas são percorridas numa ordem nova a cada volta, então nenhuma se repete por semanas."],
        ["Dá para jogar com um amigo?", "Sim. Jogar com um amigo dá um código e um link; vocês recebem as mesmas dez perguntas, mesmo jogando em idiomas diferentes, e mais pontos vencem."],
        ["Quem escreve as perguntas?", "Elas são escritas para o GameLake e conferidas em obras de referência, com uma curiosidade para cada resposta. Cada pergunta existe nos doze idiomas do site."],
      ],
    },
    footballgrid: {
      intro:
        "Jogue Football Grid de graça: um jogo da velha do futebol em que cada casa é uma pergunta. Cada linha e cada coluna é um país, um clube ou uma conquista como ganhar a Copa, e você diz um jogador que sirva nas duas. Todo dia sai um tabuleiro novo para todo mundo, quanto mais raras as respostas melhor a sua pontuação, e JOGAR UMA PARTIDA coloca você contra um adversário num 1 contra 1 em que vence quem fizer três em linha.",
      howTo: [
        "Toque numa casa vazia. Os escudos no alto da coluna e no começo da linha dizem o que o jogador precisa: um clube nas cores da camisa, a bandeira de um país ou um troféu.",
        "Digite um nome e escolha na lista. Vale se ele jogou no clube (em qualquer fase da carreira), defende o país ou ganhou o troféu.",
        "O tabuleiro diário dá doze tentativas para nove casas: um nome errado gasta uma tentativa e cada jogador só pode ser usado uma vez.",
        "JOGAR UMA PARTIDA acha um adversário. Vocês jogam por vez: toque numa casa livre e diga um jogador para ganhá-la. Nome errado ou 20 segundos sem resposta passam a vez, e vence quem fizer três em linha (ou tiver mais casas).",
      ],
      tips: [
        "Comece pela casa que você conhece melhor. Cada casa preenchida abre o tabuleiro e guarda tentativas para as difíceis.",
        "Pense em jogadores que rodaram muito: um centroavante viajado pode servir para dois clubes ao mesmo tempo.",
        "A raridade é a parte dos jogadores que escolheu o mesmo nome. Um craque famoso é seguro; um esquecido pontua melhor.",
        "Na partida, a casa do meio está em quatro linhas: pegue cedo e bloqueie a casa de que o adversário precisa antes de buscar a sua.",
      ],
      faq: [
        ["Como se joga o jogo da velha do futebol?", "Cada casa fica onde uma linha cruza uma coluna. Diga um jogador que sirva nas duas, por exemplo um brasileiro que jogou no Real Madrid. No tabuleiro diário você preenche as nove; numa partida dois jogadores se revezam e vence quem fizer três em linha."],
        ["De onde vem a lista de jogadores?", "Do Wikidata e das listas de campeões da Copa e da Champions da Wikipédia: mais de 23 mil jogadores que passaram pelos 48 maiores clubes."],
        ["O que é a porcentagem?", "Mostra quantos jogadores de hoje escolheram aquele nome para a casa. 5% ou menos é raro, e a sua raridade soma todas as casas (100 por uma perdida): quanto menor, melhor."],
        ["É grátis e quem é o meu adversário?", "É grátis no celular e no computador, sem download. JOGAR UMA PARTIDA acha um adversário em segundos e Jogar com um amigo dá um código para mandar."],
      ],
    },
    colorlines: {
      intro:
        "Jogue Linhas de cores grátis: mova bolas de vidro num tabuleiro de 9 × 9 e alinhe cinco ou mais da mesma cor em linha, coluna ou diagonal para limpá-las e marcar pontos. Cada jogada que não limpa nada traz três bolas novas, e o tabuleiro vai enchendo. Escolha Fácil, Normal ou Difícil, jogue o tabuleiro do dia ou desafie um amigo a 75 jogadas com as mesmas bolas.",
      howTo: [
        "Toque numa bola para levantá-la e depois numa casa vazia. Ela só chega se houver um caminho de casas vazias (para cima, baixo, esquerda ou direita).",
        "Alinhe cinco ou mais bolas da mesma cor em linha, coluna ou diagonal: elas somem e dão pontos.",
        "Se a jogada não limpar nada, as três bolas de Próximas caem em casas vazias ao acaso.",
        "O jogo acaba quando o tabuleiro enche. Fácil usa cinco cores, Normal seis e Difícil sete.",
      ],
      tips: [
        "Mantenha o centro livre: bolas nos cantos são difíceis de mover.",
        "Monte duas ou três linhas ao mesmo tempo, a uma ou duas bolas de fechar.",
        "Olhe as três próximas antes de jogar e deixe espaço para a cor que vem.",
        "Travou? Toque no rosto do Hops: ele mostra uma boa jogada, mas a partida vira treino.",
      ],
      faq: [
        ["Como se joga Linhas de cores?", "Mova uma bola por vez para uma casa vazia que ela alcance. Cinco ou mais da mesma cor em linha somem e dão pontos. Sem limpar nada entram três bolas, e o jogo acaba com o tabuleiro cheio."],
        ["Quantos pontos vale cada linha?", "Cinco bolas valem 10 pontos, seis 12, sete 16, oito 22 e nove 30."],
        ["É grátis?", "Sim, grátis no celular e no computador, sem conta e sem download."],
        ["Como funciona o desafio?", "Você e um amigo recebem as mesmas bolas nos mesmos lugares. Cada um faz 75 jogadas e vence quem tiver mais pontos."],
      ],
    },
    colorbynumber: {
      intro:
        "Jogue grátis o jogo de pintar por números: escolha uma cor, pinte cada quadrado com o número dela e veja o desenho aparecer. 25 desenhos feitos para o GameLake em três tamanhos, um desenho novo por dia e um modo para pintar o mesmo desenho com até quatro amigos.",
      howTo: [
        "Escolha um tamanho no cartão inicial (20, 32 ou 48 quadrados por lado) e um desenho da galeria, ou toque em Começar a pintar.",
        "Toque numa cor. Os quadrados dela ficam com um tom suave para você achá-los.",
        "Toque num quadrado com esse número para pintá-lo ou arraste sobre uma área inteira. Só os quadrados com o número certo recebem a cor.",
        "Quando uma cor acaba, a próxima é escolhida para você. Pinte todos os quadrados para terminar o desenho.",
      ],
      tips: [
        "Arraste pelas fileiras: um só gesto pinta todos os quadrados certos sob o dedo e pula o resto.",
        "Faça pinça, use a roda ou as teclas + e - para aproximar os desenhos grandes de 48 × 48; as teclas 1 a 9 escolhem cores.",
        "Faltam os últimos quadrados? Toque no Hops: ele aponta o mais próximo e o mostra na tela.",
        "Seu progresso fica salvo em cada desenho, então dá para deixar um pela metade e voltar depois.",
      ],
      faq: [
        ["Como funciona pintar por números?", "Cada quadrado tem um número, e cada número é uma cor da lista. Escolha uma cor, pinte todos os quadrados dela e o desenho aparece conforme as cores se completam."],
        ["É grátis?", "Sim. Todos os desenhos e tamanhos são grátis, sem conta e sem download, no celular ou no computador."],
        ["Posso pintar com amigos?", "Sim. Escolha Pintar juntos, mande o link e até quatro pessoas pintam o mesmo desenho ao mesmo tempo, cada uma com seu pincel e um cursor que os outros veem. O Hops pinta nos lugares vazios."],
        ["Tem desenho do dia?", "Sim. Todo mundo recebe o mesmo desenho por dia no tamanho Normal. Termine para manter sua sequência diária."],
      ],
    },
    stop: {
      intro:
        "Jogue Stop online grátis, a adedonha de sempre: uma letra, oito categorias e uma corrida para preencher tudo. Escreva um país, uma cidade, um animal e mais começando com a letra e aperte STOP antes de todo mundo. Contra o Hops no Fácil, Normal ou Difícil, na letra do dia ou online com 2 a 8 amigos.",
      howTo: [
        "Escolha o nível do Hops e aperte Jogar. Uma letra aparece na peça dourada.",
        "Escreva uma resposta por categoria começando com essa letra. O sinal verde mostra que começa certo.",
        "Com as oito preenchidas, aperte STOP. Os outros têm três segundos para terminar a palavra.",
        "Depois as respostas são comparadas: uma que ninguém mais escreveu vale 10, uma repetida 5 e uma vazia ou errada 0. Cinco letras fazem uma partida.",
      ],
      tips: [
        "Preencha primeiro o mais fácil (nomes, países, animais) e volte depois para o difícil.",
        "Respostas diferentes valem o dobro: Marrocos ganha de México se todo mundo escrever México.",
        "Fique de olho nos outros: se alguém está quase acabando, escreva algo em cada linha em vez da palavra perfeita.",
        "Cores e objetos de casa têm poucas opções com algumas letras. Tons valem: magenta, mostarda, marfim.",
      ],
      faq: [
        ["Como se joga Stop (adedonha)?", "Sorteia-se uma letra e cada um escreve uma palavra por categoria começando com ela: país, cidade, animal, nome… Quem preenche tudo primeiro grita STOP, e as respostas únicas valem mais."],
        ["Qual a diferença entre Stop e adedonha?", "Nenhuma: é o mesmo jogo de papel e caneta com nomes diferentes pelo Brasil. Aqui é grátis e sem papel."],
        ["E se a minha resposta não for aceita?", "O Hops confere as respostas no caderno dele. Se a sua existe mas não está lá, toque em Vale: ela pontua e a partida vira treino, para o ranking continuar justo."],
        ["Dá para jogar online com amigos?", "Sim. Toque em Online no cartão inicial e mande o link. De 2 a 8 pessoas recebem a mesma letra, ninguém vê as palavras dos outros até o fim e qualquer um pode riscar uma resposta duvidosa. O Hops ocupa os lugares vazios."],
        ["Tem desafio diário?", "Sim. Todo dia todos recebem a mesma letra e categorias, com 90 segundos para preencher. Seus pontos vão para o ranking do dia."],
      ],
    },
    yutnori: {
      intro:
        "Jogue Yut Nori grátis online, o jogo de tabuleiro coreano do Ano-Novo Lunar (Seollal). Jogue quatro pauzinhos de madeira, mova suas quatro peças pelo tabuleiro de 29 casas e leve todas para casa antes dos outros. Jogue contra o Hops no Fácil, Normal ou Difícil, revezando com 2 a 4 jogadores num aparelho ou com amigos online.",
      howTo: [
        "Toque em Jogar os pauzinhos. Os lados chatos para cima dão o movimento: Do 1, Gae 2, Geol 3, Yut 4 (os quatro) e Mo 5 (nenhum). Só o pauzinho marcado de lado chato é Back-do: uma casa para trás.",
        "Yut e Mo jogam de novo, então uma vez pode guardar várias jogadas. Use na ordem que quiser: escolha a jogada e toque na peça. No celular o primeiro toque mostra onde ela cai e o segundo move.",
        "Caia numa peça rival para mandá-la ao início e jogue de novo. Caia numa peça sua para empilhar: daí em diante andam juntas.",
        "Pare exatamente num canto e essa peça pega o atalho pelo meio na próxima vez. Passe o canto de saída e a peça chegou em casa. Vence quem levar as quatro peças primeiro.",
      ],
      tips: [
        "Parar no primeiro canto (5 casas) é a melhor jogada: a diagonal pelo meio encurta a volta de 20 casas para 11.",
        "Pilhas são rápidas mas arriscadas: uma captura manda todas as peças da pilha de volta.",
        "Guarde o Back-do para uma peça logo depois da saída: uma casa para trás a deixa no canto de saída, a um passo de casa.",
        "Com várias jogadas guardadas, use a grande numa peça que chegue a um canto e as pequenas para capturar.",
      ],
      faq: [
        ["Quantas peças cada jogador tem?", "Quatro. Elas esperam ao lado do tabuleiro até uma jogada colocá-las em jogo."],
        ["O que é Back-do?", "Quando só o pauzinho marcado cai de lado chato: mova uma peça uma casa para trás. Sem peças no tabuleiro, nada acontece."],
        ["Posso jogar com amigos?", "Sim. Até quatro jogadores revezando num aparelho, ou online: convide amigos ou use a partida rápida, e o Hops ocupa os lugares vazios."],
        ["É justo?", "Toda jogada é aleatória. Online quem joga os pauzinhos é a mesa, então ninguém escolhe a jogada."],
      ],
    },
    shogi: {
      intro:
        "Jogue shogi grátis online, o xadrez japonês. Cada lado tem um rei, dois ouros, duas pratas, dois cavalos, duas lanças, uma torre, um bispo e nove peões num tabuleiro de 9 por 9. O que o torna diferente: as peças que você captura mudam de lado e podem voltar ao tabuleiro. Jogue contra o Hops no Fácil, Normal ou Difícil, a dois num aparelho ou com um amigo online.",
      howTo: [
        "Escolha o nível do Hops e toque em Jogar. Você é o sente (▲) e começa de baixo.",
        "Toque numa das suas peças: as casas verdes mostram para onde ela pode ir. Toque numa para mover.",
        "As peças capturadas vão para o seu suporte (komadai). Na sua vez, toque numa delas e depois numa casa vazia para soltá-la.",
        "Quando uma peça entra, anda ou sai das três últimas fileiras, você pode promovê-la: o tabuleiro pergunta. Peões, lanças e cavalos que ficariam sem movimento são obrigados a promover.",
        "Dê xeque-mate no rei para vencer. Não pode deixar seu rei em xeque, ter dois peões sem promover na mesma coluna nem dar mate soltando um peão.",
      ],
      tips: [
        "Monte um castelo: leve o rei para um lado, atrás de ouros e pratas, antes de atacar.",
        "A torre e o bispo são suas peças mais fortes; promovidos viram dragão e cavalo dragão, que também andam uma casa em qualquer direção.",
        "Uma peça na mão costuma valer mais que uma no tabuleiro: dá para soltá-la bem onde dói.",
        "Use a Dica enquanto aprende: o Hops mostra um bom lance e explica por quê. Voltar lance desfaz seu último lance.",
      ],
      faq: [
        ["Qual a diferença entre shogi e xadrez?", "As peças capturadas voltam como suas, quase todas promovem nas três últimas fileiras e não há roque nem afogamento: quem não tem lance legal perde."],
        ["O que a promoção faz?", "Peão, lança, cavalo e prata passam a andar como ouro. A torre ganha um passo na diagonal (dragão) e o bispo um passo reto (cavalo dragão). Ouro e rei não promovem."],
        ["O que é nifu?", "Você não pode ter dois peões seus sem promover na mesma coluna, então não pode soltar um peão onde já tem um."],
        ["E se a posição se repetir?", "Quatro vezes a mesma posição é sennichite, empate, a não ser que um lado tenha dado xeque em todos os lances: aí esse lado perde."],
      ],
    },
    go: {
      intro:
        "Jogue Go grátis online, o antigo jogo de tabuleiro do território. Dois jogadores colocam em turnos pedras pretas e brancas nas interseções; as pedras não se movem, mas um grupo sem pontos vazios ao lado é capturado. Vence quem cercar mais tabuleiro. Jogue em 9×9, 13×13 ou 19×19 contra o Hops no Fácil, Normal ou Difícil, a dois num aparelho ou com um amigo online.",
      howTo: [
        "Escolha o tamanho do tabuleiro e o nível do Hops e toque em Jogar. Você joga com as pretas e começa.",
        "Toque numa interseção para colocar uma pedra (no celular o primeiro toque mostra a pedra e o segundo a coloca).",
        "Os pontos vazios ao lado de um grupo são suas liberdades. Ocupe a última e o grupo é capturado: as pedras vão para a sua tigela como prisioneiros.",
        "Não pode jogar uma pedra que fique sem liberdades, a menos que capture, nem recapturar uma única pedra na hora (ko): jogue em outro lugar antes.",
        "Quando não sobrar nada grande, passe. Dois passes seguidos encerram a partida: contam território e prisioneiros, e as brancas ganham 6,5 pontos de komi por jogarem depois.",
      ],
      tips: [
        "Comece pelos cantos e depois pelas laterais: ali as pedras fazem território com menos esforço.",
        "Mantenha seus grupos ligados e dê a cada um espaço para dois olhos separados: um grupo com dois olhos nunca pode ser capturado.",
        "Antes de atacar, conte as liberdades. Quem tem mais costuma vencer a corrida de capturas.",
        "Use a Dica enquanto aprende: o Hops marca um bom ponto e explica por quê. Desfazer volta sua última jogada. Comece no 9×9.",
      ],
      faq: [
        ["Como se vence no Go?", "Tendo mais pontos no fim: os pontos vazios cercados pelas suas pedras (território) mais as pedras capturadas. As brancas somam 6,5 de komi, então não há empate."],
        ["O que é ko?", "Quando uma pedra captura uma única pedra e poderia ser recapturada na hora, o adversário tem de jogar em outro lugar antes. Assim a partida não se repete para sempre."],
        ["Em que tabuleiro começo?", "O 9×9 leva uns dez minutos e ensina as regras rápido. O 13×13 é o passo seguinte e o 19×19 é o tabuleiro inteiro dos torneios."],
        ["Como as pedras mortas são contadas?", "Quando os dois passam, o GameLake conta o tabuleiro: as pedras que não conseguem escapar saem como prisioneiros e seus pontos contam como território. A tela final mostra o território de cada lado."],
      ],
    },
    janggi: {
      intro:
        "Jogue Janggi grátis online, o xadrez coreano. Cada lado tem um general num palácio, dois guardas, dois elefantes, dois cavalos, dois carros, dois canhões e cinco soldados num tabuleiro de 9 por 10 pontos. Encurrale o outro general antes que o seu caia. Jogue contra o Hops no Fácil, Normal ou Difícil, a dois num aparelho ou com um amigo online.",
      howTo: [
        "Escolha o nível do Hops e sua formação (de que lado começam cavalos e elefantes) e toque em Jogar. O verde (Cho) começa.",
        "Toque numa peça sua: os pontos mostram para onde ela pode ir e um anel marca o que dá para capturar. Toque num ponto para mover.",
        "O general e os guardas ficam no palácio e andam um ponto pelas linhas dele, diagonais incluídas. O carro anda em linha qualquer distância. O canhão precisa pular exatamente uma peça, e nunca outro canhão.",
        "Cavalos andam um reto e um na diagonal; elefantes um reto e dois na diagonal. Uma peça no caminho os bloqueia. Soldados andam para a frente ou para o lado.",
        "Xeque-mate vence. Fora de xeque você pode passar. Se os generais ficarem frente a frente numa coluna livre, o próximo lance precisa quebrar isso, senão o jogo é decidido por pontos.",
      ],
      tips: [
        "Os carros são suas peças mais fortes: abra as colunas deles cedo e leve-os ao centro.",
        "O canhão precisa de uma tela. Deixe uma peça na frente para atacar e tire a tela quando um canhão rival mirar em você.",
        "Fique de olho nas diagonais do palácio: carros, canhões e soldados entram por elas.",
        "Troque peças quando estiver à frente nos pontos; o vermelho (Han) começa com 1,5 a mais por jogar depois.",
      ],
      faq: [
        ["Janggi é igual ao xadrez chinês?", "Têm um ancestral comum e quase as mesmas peças, mas no Janggi não há rio, o canhão sempre pula para andar, os elefantes vão mais longe e o general começa no meio do palácio."],
        ["Quanto vale cada peça?", "Carro 13, canhão 7, cavalo 5, elefante 3, guarda 3, soldado 2. O vermelho soma 1,5 por jogar depois, então não há empate."],
        ["Posso passar a vez?", "Sim, quando não estiver em xeque. Se os dois passarem seguidos, o jogo é decidido por pontos."],
        ["O que é bikjang?", "Quando os dois generais ficam frente a frente numa coluna sem nada entre eles. O outro lado precisa quebrar isso no lance seguinte; se não, o jogo vai para os pontos."],
      ],
    },
    lanternnight: {
      intro:
        "Jogue Lantern Night grátis: um jogo idle clicker de reações em cadeia, numa cidade de canais em 3D em noite de festa. A cidade começa escura, com algumas lanternas de papel num varal e uma lanterna de poste no cais. Toque numa lanterna e o brilho dela acende todas as lanternas ao alcance; elas acendem as que estão perto e a chama continua correndo. Cada lanterna acesa dá luz, e cada uma da corrente dá um pouco mais que a anterior, então um toque bem escolhido vale mais que cem rápidos. Gaste luz em mais lanternas, mais alcance e acendedores que continuam acendendo enquanto você está fora. Correntes longas mandam lanternas ao céu e, com o céu cheio, a festa vai para outra cidade. Sem download.",
      howTo: [
        "Aperte Jogar e toque numa lanterna. O brilho dela acende as vizinhas, e elas acendem as próximas: o número da corrente aparece sobre a cidade.",
        "Abra a aba Lanternas na barra de baixo e compre lanternas de papel. Cada uma entra nos varais ao lado das outras, então as correntes crescem. Lanternas de poste, luzes da ponte, lanternas do rio, lanternas pipa e a grande lanterna abrem conforme você junta luz.",
        "Uma lanterna acesa queima alguns segundos, apaga e pode ser acesa de novo. Uma lanterna ainda acesa passa a chama, mas não dá nada.",
        "A aba Cidade melhora todas as lanternas: Brilho maior alcança mais longe, Papel mais claro multiplica a luz, Chama lenta as mantém acesas e Tambor da festa faz correntes longas renderem mais.",
        "A aba Ajudantes contrata acendedores. Eles acendem uma lanterna a cada poucos segundos e continuam a meia velocidade por até oito horas enquanto você está fora.",
        "Correntes de 40 lanternas ou mais mandam uma lanterna ao céu e rendem um quarto a mais. Com o céu cheio, toque em Próxima festa e escolha a próxima cidade.",
      ],
      tips: [
        "Se dois grupos de lanternas não se ligam, um nível de Brilho maior costuma juntá-los numa corrente grande.",
        "Espere as lanternas apagarem antes de tocar de novo: um grupo aceso não dá nada.",
        "Contrate um acendedor cedo: mesmo um só mantém a cidade rendendo.",
        "Lanternas pipa alcançam três vezes mais longe e levam a corrente para a outra margem.",
        "Travou? Toque no Hops: o Teach me marca a lanterna que começa a corrente mais longa ou a compra que se paga mais rápido.",
      ],
      faq: [
        ["O que é um jogo idle clicker?", "Um jogo em que você começa tocando e depois gasta o que ganha em coisas que continuam ganhando sozinhas, então ele avança mesmo quando você sai. Em Lantern Night a moeda é a luz."],
        ["Como funcionam as correntes?", "Cada lanterna tem um alcance. Uma lanterna acesa acende todas as apagadas ao alcance, uma depois da outra, e cada uma dá um pouco mais que a anterior."],
        ["O que eu guardo quando a festa muda de cidade?", "Um bônus de 50% de luz por festa terminada, o livro de lanternas e seus recordes. Luz, lanternas e melhorias recomeçam numa cidade com outro traçado."],
        ["O que é o livro de lanternas?", "Correntes de 20 lanternas ou mais às vezes acham um modelo. São 30, e cada um dá 3% de luz para sempre."],
        ["O jogo continua se eu fechar?", "Sim, se você tiver acendedores: eles acendem lanternas a meia velocidade por até oito horas (mais com Noite longa)."],
        ["Dá para jogar contra um amigo?", "Sim. Desafie um amigo dá a vocês a mesma cidade por três minutos; ganha quem juntar mais luz."],
      ],
    },
    candycounter: {
      intro:
        "Jogue Candy Counter grátis online: um jogo idle clicker numa loja de doces. Você começa com uma banquinha de esquina e um balcão vazio. Toque no balcão para puxar açúcar, gaste em máquinas de doces que fazem açúcar sozinhas e transforme a banquinha numa loja de docinhos, numa loja de doces, numa confeitaria e por fim num empório. Cada máquina tem seu sabor, e duas máquinas lado a lado fazem uma mistura: morango ao lado de limão é limonada rosa, chocolate ao lado de hortelã é chocolate com hortelã. Arraste as máquinas pelo balcão para achar as 21 misturas, sirva os pedidos, comece a hora do rush e abra uma loja numa cidade maior com estrelas de açúcar que valem para sempre. Sem download, e as máquinas continuam trabalhando enquanto você está fora.",
      howTo: [
        "Aperte Jogar e toque no balcão: cada toque puxa açúcar. Espaço ou Enter no teclado fazem o mesmo.",
        "Abra a aba Máquinas lá embaixo e compre o gancho de bala puxa. Ele faz açúcar a cada segundo. Comprar de novo sobe o nível; a cada 25 níveis ele dobra.",
        "Cada etapa da loja tem espaço para mais máquinas: duas na banquinha, quatro na loja de docinhos, cinco na loja de doces e sete na confeitaria.",
        "Máquinas lado a lado fazem uma mistura e as duas produzem mais. Arraste uma máquina para a esquerda ou a direita para trocar as vizinhas. As etiquetas no balcão mostram cada mistura e quanto ela multiplica.",
        "Na primeira vez que dois sabores ficam juntos, a mistura vai para o livro de receitas: +4% de açúcar para sempre, em todas as lojas que você abrir.",
        "De vez em quando um cliente pede uma mistura. Coloque esses dois sabores lado a lado e toque em Servir antes que a barra acabe.",
        "A hora do rush enche enquanto você joga. Comece para ganhar cinco vezes o açúcar por 30 segundos. No empório você pode abrir uma loja numa cidade maior e ganhar estrelas de açúcar (+50% de açúcar cada, para sempre).",
      ],
      tips: [
        "Coloque sua maior máquina entre os dois sabores que melhor combinam com ela: cada máquina conta as misturas dos dois lados.",
        "Chocolate com laranja e chocolate com hortelã são as misturas mais fortes. Baunilha combina bem com quase tudo.",
        "Teste pares novos cedo. Cada mistura do livro de receitas dá +4% de açúcar para sempre, mesmo se você separar as máquinas depois.",
        "Guarde a hora do rush para logo depois de uma compra grande, quando as máquinas produzem mais.",
        "Os pedidos pagam bem: quando chegar um, mova uma máquina, sirva e coloque de volta se quiser.",
        "Travou? Toque no Hops: Teach me mostra a máquina a mover e para onde, o pedido a servir ou a compra que se paga mais rápido.",
      ],
      faq: [
        ["O que é um jogo idle clicker?", "Um jogo em que você começa tocando e depois gasta o que ganha em coisas que continuam ganhando sozinhas, então ele avança mesmo quando você sai. Em Candy Counter o dinheiro é açúcar e o que você constrói é uma loja de doces."],
        ["Como funcionam as misturas?", "Cada máquina tem um sabor. Duas máquinas lado a lado no balcão fazem uma mistura e as duas produzem mais: de ×1,25 numa mistura suave até ×2 em laranja com chocolate ou chocolate com hortelã. Uma máquina no meio conta as misturas dos dois lados."],
        ["Quantas misturas existem?", "21: todos os pares dos sete sabores (morango, limão, laranja, mirtilo, baunilha, chocolate e hortelã). O livro de receitas mostra as que você já achou."],
        ["O que eu mantenho ao abrir uma loja nova?", "As estrelas de açúcar, o livro de receitas e as melhorias da loja. O açúcar e as máquinas recomeçam, e a loja nova cresce mais rápido."],
        ["O jogo continua se eu fechar?", "Sim. Quando você volta, suas máquinas fizeram açúcar na metade da velocidade por até oito horas (mais com Sacos de açúcar)."],
        ["Onde meu progresso fica salvo?", "Neste navegador a cada poucos segundos, e na sua conta GameLake se você tiver uma, para continuar em outro aparelho."],
        ["O jogo é igual para todo mundo?", "Sim. Preços, pedidos e hora do rush seguem regras fixas; nada muda com quanto ou com que frequência você joga."],
      ],
    },
    starseed: {
      intro:
        "Jogue Starseed grátis: um jogo idle clicker em um sistema estelar em 3D com cara de real. Você começa como uma pequena anã vermelha. Toque em qualquer lugar e sua estrela puxa poeira estelar; gaste em mundos que extraem poeira sozinhos e veja sua estrela crescer até estrela amarela, estrela branca e gigante azul. Arraste as órbitas dos mundos até entrarem em ressonância e se multiplicarem, toque na estrela quando eles se alinharem para uma erupção ×10, pegue cometas para ganhar bônus e vire supernova para começar uma estrela maior com sementes estelares que valem para sempre. Os planetas usam mapas reais de Marte, da Terra, de Saturno, de Júpiter e de Netuno. Sem download, e seus mundos continuam trabalhando enquanto você está fora.",
      howTo: [
        "Aperte Jogar e toque em qualquer lugar do sistema: cada toque puxa poeira estelar para a sua estrela. Espaço ou Enter no teclado fazem o mesmo.",
        "Abra a aba Mundos na barra de baixo e compre um mundo rochoso. Ele extrai poeira estelar a cada segundo. Mundos gelados, com anéis, profundos, oceânicos e gigantes gasosos abrem conforme a estrela cresce. Uma lua dobra o mundo que ela rodeia.",
        "Arraste um mundo para dentro ou para fora. Quando duas órbitas vizinhas travam em 2 : 1 ou 3 : 2, a órbita fica dourada e tudo o que você produz é multiplicado. O painel Ressonância mostra cada par.",
        "Mundos afinados se alinham a cada 90 segundos. Toque na estrela bem na hora para uma erupção ×10 (×3 se você estiver um pouco adiantado ou atrasado).",
        "Toque nos cometas quando eles cruzarem o sistema: cada um dá uma leva de poeira estelar e às vezes um bônus.",
        "A aba Estrela melhora a própria estrela: toques maiores, uma coroa que toca por você, mais cometas, mais ressonância e mais tempo fora.",
        "Com 500B de massa sua gigante azul pode virar supernova. Você ganha sementes estelares (+50% de poeira cada uma, para sempre) e começa um sistema novo e mais rápido.",
      ],
      tips: [
        "Afine cedo. Dois mundos em 2 : 1 já deixam tudo 1,5 vez mais forte, e cada par novo multiplica de novo.",
        "Nem todo par cabe em 2 : 1: o sistema tem espaço limitado. Misturando 2 : 1 e 3 : 2 cabem os seis mundos afinados.",
        "Fique de olho no relógio de alinhamento no alto à direita e deixe o dedo pronto: uma erupção perfeita multiplica tudo por dez por 15 segundos.",
        "Luas são baratas pelo que fazem. Compre uma assim que um mundo for grande parte da sua produção.",
        "Guarde os bônus para uma boa hora: Erupção solar logo depois de uma compra grande, Órbitas travadas enquanto você reorganiza os mundos.",
        "Esperar um pouco além de 500B dá mais sementes. Mais sementes deixam o próximo sistema bem mais rápido.",
        "Sem saber o que fazer? Toque no Hops: Me ensina mostra o cometa, a órbita para arrastar ou a compra que se paga mais rápido.",
      ],
      faq: [
        ["O que é um jogo idle clicker?", "Um jogo em que você começa tocando e depois gasta o que ganha em coisas que continuam rendendo sozinhas, então ele segue enquanto você está fora. Em Starseed o dinheiro é poeira estelar e o que você constrói é um sistema estelar."],
        ["O que é ressonância orbital?", "Em sistemas reais, planetas vizinhos costumam girar em proporções simples, como Netuno e Plutão em 3 : 2. Em Starseed, dois mundos cujas órbitas travam em 2 : 1 ou 3 : 2 multiplicam toda a sua poeira estelar."],
        ["O que eu mantenho depois de uma supernova?", "Suas sementes estelares, a vida que seus mundos oceânicos acharam, seus bônus e as melhorias da estrela. Mundos e poeira recomeçam, e o novo sistema cresce mais rápido."],
        ["O jogo continua se eu fechar?", "Sim. Quando você volta, seus mundos extraíram a meia velocidade por até oito horas (mais com Noite longa)."],
        ["Os planetas são reais?", "A Terra é: usa os mapas Blue Marble e Black Marble da NASA, iluminados pela sua estrela. Os outros mundos foram feitos para o GameLake, inspirados em Marte, Saturno, Júpiter, Netuno, um planeta anão gelado e a Lua."],
        ["Onde meu progresso fica salvo?", "Neste navegador a cada poucos segundos, e na sua conta GameLake se você tiver uma, para continuar em outro aparelho."],
        ["O jogo é igual para todo mundo?", "Sim. Preços, cometas e alinhamentos seguem regras fixas; nada muda pelo quanto ou pela frequência com que você joga."],
      ],
    },
    puddle: {
      intro:
        "Jogue Da Poça ao Mar grátis: um jogo idle de clicar num vale 3D realista. Toque na nuvem para chover numa poça, gaste as gotas com garoa, riachos, rios e cachoeiras que chovem sozinhos e veja a água virar lagoa, lago, grande lago e, por fim, mar. Cada gota fica no vale, então gastar nunca diminui a água, e a câmera se afasta a cada vez que ela cresce. Sem download, e o vale continua chovendo enquanto você está fora.",
      howTo: [
        "Toque em Jogar e depois na nuvem (ou em qualquer parte do vale). Cada toque faz chover gotas; no teclado, Espaço ou Enter fazem o mesmo.",
        "Na aba Chuva, compre chuva que cai sozinha: garoa e orvalho primeiro, depois riachos, nascentes, rios, cachoeiras, degelo, monções e marés conforme a água cresce.",
        "Aumente também a nuvem: cada nível faz cada toque chover mais.",
        "Na aba Vale, compre coisas para o vale: pedras, juncos, um píer, patos, um barco e mais. Cada uma aparece no vale e deixa toda a chuva mais forte.",
        "Quando a tempestade estiver carregada, toque nela (ou S) para 30 segundos com cinco vezes mais chuva.",
        "A escada à esquerda mostra poça, lagoa, lago, grande lago e mar. Aproxime ou afaste com + e −, a roda do mouse ou dois dedos.",
      ],
      tips: [
        "Compre cedo e sempre: a chuva que cai sozinha faz a água crescer mesmo sem você tocar.",
        "As coisas do vale multiplicam tudo e muitas vezes valem mais que outro nível de chuva.",
        "Toque bastante nos primeiros minutos: no começo, quase toda a chuva vem dos seus toques.",
        "Use a tempestade logo depois de comprar muita chuva: ela multiplica tudo.",
        "Toque bastante para encher o livro do vale: cada achado soma 3% a toda a chuva.",
        "Na dúvida, toque no Hops: Me ensine destaca a compra que se paga mais rápido.",
        "Volte depois: enquanto você está fora, o vale chove na metade da velocidade por até oito horas.",
      ],
      faq: [
        ["O que é um jogo idle de clicar?", "Um jogo em que você começa tocando e depois gasta o que ganha em coisas que continuam rendendo sozinhas, então ele avança mesmo quando você não está. Aqui o dinheiro são gotas e o que você constrói é um lago."],
        ["Gastar gotas diminui o lago?", "Não. A água cresce com todas as gotas que você já juntou; as que você tem só decidem o que pode comprar."],
        ["Continua quando eu fecho o jogo?", "Sim. Quando você volta, o vale choveu na metade da velocidade por até oito horas."],
        ["O que é o livro do vale?", "Uma coleção de 28 achados: aves, peixes, plantas, bichos e coisas curiosas. Eles aparecem enquanto você toca e cada um deixa a chuva 3% mais forte."],
      ],
    },
    maze: {
      intro:
        "Jogue labirinto grátis online: leve a lanterna por um labirinto de sebes à noite, da lanterna de pedra de um canto até o portão da lua do outro. Todo labirinto tem uma única saída. Escolha Fácil, Normal ou Difícil (uma noite escura em que só a sua lanterna ilumina), tente o labirinto do dia ou dispute com um amigo no mesmo labirinto.",
      howTo: [
        "Escolha um tamanho no cartão inicial e toque em Jogar.",
        "Arraste o dedo ou o mouse pelos caminhos. A lanterna segue o caminho sob o seu dedo e nunca atravessa uma sebe. No teclado, uma seta leva você até a próxima curva.",
        "Encontre o portão da lua no canto oposto. O relógio começa no primeiro movimento e para no portão.",
        "Vaga-lumes esperam em alguns becos sem saída. Pegue metade para a segunda estrela e todos para a terceira.",
      ],
      tips: [
        "Olhe antes de andar: siga um caminho com os olhos e veja se ele chega ao portão antes de percorrê-lo.",
        "Num beco sem saída, volte até a última bifurcação. O rastro de luz diminui quando você volta, então você sempre vê por onde veio.",
        "No Difícil a noite é escura. Ande em passos curtos e observe a borda da luz da lanterna para achar aberturas.",
        "Travou? Me ensina ilumina os próximos passos até a saída, mas essa partida não vai para o ranking.",
      ],
      faq: [
        ["Sempre existe uma saída?", "Sim. Cada labirinto é feito para ter um único caminho entre dois pontos quaisquer, então sempre há um caminho do início ao portão."],
        ["O labirinto do dia é igual para todos?", "Sim. Todos recebem o mesmo labirinto Normal por dia, com uma tentativa. Seu tempo vai para o ranking diário."],
        ["Para que servem os vaga-lumes?", "São opcionais. Sair vale uma estrela, metade dos vaga-lumes outra e todos a terceira. Os rankings contam só o seu tempo."],
        ["Posso jogar contra um amigo?", "Sim. Desafie um amigo online: vocês recebem o mesmo labirinto ao mesmo tempo e vence quem chegar primeiro ao portão da lua."],
      ],
    },
    typing: {
      intro:
        "Treine digitação grátis: digite a linha do papel o mais rápido e certo que puder e veja sua velocidade em palavras por minuto e sua precisão. Escolha posição das teclas, palavras comuns, frases curtas ou textos longos, e faça o desafio diário: cinco frases, as mesmas para todos.",
      howTo: [
        "Escolha um tipo de treino no cartão inicial e toque em Jogar.",
        "Digite a linha do papel na caixa abaixo dela. O relógio começa na primeira tecla.",
        "Letras certas ficam verdes e erradas ficam vermelhas. Dá para corrigir com Backspace, mas o erro conta na precisão.",
        "Quando uma linha termina, aparece a próxima. No fim você vê velocidade, precisão, tempo e as letras que mais errou.",
      ],
      tips: [
        "Apoie os indicadores no F e no J; os relevos dessas teclas ajudam a achá-las sem olhar.",
        "Olhe para a tela, não para o teclado. No computador, o mapa embaixo do papel acende a próxima tecla e o dedo certo.",
        "Vá mais devagar até quase não errar. A precisão cria os hábitos que deixam você rápido.",
        "Se você olha para o teclado ao digitar, comece por Posição das teclas.",
      ],
      faq: [
        ["Qual é uma boa velocidade de digitação?", "Cerca de 40 palavras por minuto é a média. 60 ou mais é rápido, e muitos profissionais chegam a 70 ou 90."],
        ["Como a velocidade é contada?", "Conta cada toque certo, e 5 toques valem uma palavra. Erros deixados na linha não somam velocidade."],
        ["Funciona no celular?", "Sim. O teclado do celular digita na caixa. O mapa do teclado só aparece no computador, e Posição das teclas precisa de um teclado de verdade."],
        ["Posso competir com um amigo?", "Sim. Desafie um amigo online: os dois digitam as mesmas três frases e vence quem terminar primeiro."],
      ],
    },
    fruitmerge: {
      intro:
        "Jogue o jogo da melancia grátis online: solte frutas na caixa e, quando duas iguais se encostam, viram uma maior, da cereja até a melancia. Mantenha as frutas abaixo da linha vermelha o máximo que puder.",
      howTo: [
        "Mova por cima da caixa e toque (ou aperte Espaço) para soltar a fruta.",
        "Duas frutas iguais que se encostam viram a próxima.",
        "Frutas maiores valem mais pontos; a melancia é a maior.",
        "O jogo acaba quando as frutas ficam acima da linha vermelha.",
      ],
      tips: [
        "Deixe as frutas grandes embaixo e nas laterais, e as pequenas no meio.",
        "Olhe a próxima fruta (na cestinha) antes de soltar.",
        "Solte frutas pequenas ao lado da gêmea para juntarem na hora.",
        "Toque no Hops para o Me ensina: ele mostra um bom lugar para a fruta da vez.",
      ],
      faq: [
        ["Como se faz uma melancia?", "Juntando dois melões. Cada fruta se junta com a gêmea na próxima: cereja, morango, uva, limão, laranja, maçã, pera, pêssego, abacaxi, melão e melancia."],
        ["É o jogo da melancia?", "Sim, joga-se como o famoso jogo de juntar frutas: solte, junte e chegue à melancia."],
        ["Quando o jogo acaba?", "Quando uma fruta fica dois segundos acima da linha vermelha."],
        ["Tem jogo do dia?", "Sim. A caixa do dia dá a todos as mesmas frutas na mesma ordem, com uma chance por dia."],
        ["O que significa suika?", "Suika é melancia em japonês; por isso o jogo original de juntar frutas se chama Suika Game. O Jogo da Melancia funciona igual: junte frutas até chegar à melancia."],
        ["O jogo escolhe a fruta para eu perder?", "Não. As frutas vêm numa ordem aleatória fixa que nunca olha para a sua caixa, então uma boa partida depende de onde você solta."],
      ],
    },
    lingle: {
      intro: "Jogue Endless Lingle grátis: adivinhe uma palavra de cinco letras em seis tentativas, depois a próxima e a próxima, até errar uma. Se acertar cedo, as tentativas que sobram passam para a palavra seguinte. Criado por Bastiaan Burghardt.",
      howTo: [
        "Digite uma palavra real de cinco letras e toque em Enviar. Verde: letra no lugar certo. Dourado (com um ponto): está na palavra, em outro lugar. Cinza: não está.",
        "Acerte em seis tentativas e a próxima palavra aparece logo abaixo. O tabuleiro guarda todas as que você resolveu.",
        "Se sobrarem tentativas, até três passam para a próxima palavra. Elas aparecem como linhas tracejadas e como +1, +2 ou +3 no contador.",
        "O jogo termina na primeira palavra que você não encontrar. Sua marca é quantas você acertou seguidas.",
      ],
      tips: [
        "Acertar em três ou quatro tentativas rende duas vezes: você pontua antes e guarda tentativas para uma palavra difícil.",
        "Comece com uma palavra de cinco letras diferentes e comuns, e tente cinco letras novas na segunda tentativa.",
        "Travou? «Me ensina» mostra uma palavra que combina com todas as pistas; o jogo passa a valer como treino.",
      ],
      faq: [
        ["Endless Lingle é grátis?", "Sim. Jogue grátis no navegador do celular, tablet ou computador, sem download."],
        ["Quem criou Endless Lingle?", "Bastiaan Burghardt, um criador independente da Holanda. O original está em endlesslingle.com."],
        ["Como funcionam as tentativas extra?", "Se você acertar antes da sexta tentativa, as que não usou passam para a próxima palavra, até três."],
      ],
    },
    wordguess: {
      intro:
        "Jogue Adivinhe a Palavra grátis: descubra a palavra secreta de 5 letras em 6 tentativas, com pistas coloridas a cada palpite. Uma palavra do dia nova todo dia e partidas de treino à vontade.",
      howTo: [
        "Digite uma palavra de 5 letras no teclado da tela (ou do computador) e toque em Enviar.",
        "Cada quadrado muda de cor: verde quer dizer letra no lugar certo, dourado (com um pontinho) quer dizer que a letra está na palavra, mas em outro lugar, e cinza quer dizer que ela não está.",
        "Use as pistas no próximo palpite. Você tem 6 tentativas para achar a palavra.",
        "Acentos e cedilha não contam: AVIÃO vira AVIAO e BRAÇO vira BRACO.",
        "A palavra do dia é a mesma para todos e muda todo dia. Fácil, Médio e Difícil são partidas de treino que você pode repetir. No Difícil, é preciso reaproveitar todas as pistas.",
      ],
      tips: [
        "Comece com uma palavra de cinco letras diferentes e comuns, como COLAR, CORAL ou TOCAR.",
        "No segundo palpite, teste letras novas em vez de repetir as que ficaram cinza.",
        "As vogais A, E e O aparecem em muitas palavras: descubra-as cedo.",
        "Travou? Toque em Me ensina (Fácil e Médio) e o Hops explica o que você já sabe e sugere uma palavra que combina com todas as pistas.",
      ],
      faq: [
        ["É grátis?", "Sim. Jogue grátis no navegador do celular, tablet ou computador, sem download e sem cadastro."],
        ["Quando muda a palavra do dia?", "À meia-noite, no seu horário. Todo mundo que joga em português recebe a mesma palavra, então dá para comparar resultados com o botão Compartilhar."],
        ["O que significam as cores?", "Verde: letra certa no lugar certo. Dourado com ponto: a letra está na palavra, mas em outro lugar. Cinza: a letra não está na palavra."],
        ["Preciso digitar acentos?", "Não. Acentos e cedilha são ignorados, basta digitar as letras."],
        ["Dá para jogar mais de uma palavra por dia?", "Dá. A palavra do dia é uma só, mas no Fácil, no Médio e no Difícil você pega uma palavra nova para treinar quando quiser."],
      ],
    },
    battleship: {
      intro:
        "Jogue Batalha Naval grátis online contra o Hops: esconda seus barquinhos de madeira na carta náutica e atirem um de cada vez até uma das frotas ir a pique. O clássico jogo naval de adivinhação, feito para jogar no celular. Você também pode jogar batalha naval online com um amigo: mande um link e ele entra pelo celular ou computador.",
      howTo: [
        "Você e o Hops escondem cinco barcos cada um numa carta náutica de 10×10, com tamanhos 5, 4, 3, 3 e 2. Os barcos nunca encostam uns nos outros.",
        "Toque em Embaralhar barcos até gostar da posição e depois toque em Começar batalha.",
        "Toque num quadrado das águas do Hops para atirar. Um marcador laranja indica acerto, e um anel branco, água.",
        "Se você acertar um barco (ou afundá-lo), atira de novo. Quando errar, é a vez do Hops atirar nas suas águas.",
        "Afunde todos os barcos do Hops antes que ele afunde os seus para vencer. O Fácil, o Médio e o Difícil definem o quanto o Hops mira com esperteza.",
      ],
      tips: [
        "Comece atirando num padrão de tabuleiro de xadrez: todo barco tem pelo menos dois quadrados, então basta atirar em um quadrado sim, outro não para encontrá-los.",
        "Depois de um acerto, atire nos quatro quadrados ao redor e, quando acertar o segundo, siga essa linha.",
        "Como os barcos nunca se encostam, os quadrados em volta de um barco afundado estão vazios. Não desperdice tiros ali.",
        "Na reta final, pense onde o maior barco que ainda está boiando caberia e mire ali.",
        "Para jogar online com um amigo, abra a aba Online, escolha Jogar com um amigo e envie o link. A partida começa assim que ele abrir: vocês dois posicionam os barcos ao mesmo tempo e tocam em Pronto!; depois cada tiro tem um relógio de 30 segundos. Na Partida rápida você joga com a próxima pessoa que estiver procurando e, se ninguém aparecer em 20 segundos, o Hops senta no lugar.",
      ],
      faq: [
        ["Batalha Naval é grátis?", "Sim. Jogue grátis no navegador do celular, tablet ou computador, sem baixar nada e sem criar conta."],
        ["O Hops é esperto?", "No Fácil o Hops atira ao acaso, mas termina de afundar os barcos que acerta. No Médio ele caça seus barcos seguindo um padrão. No Difícil ele calcula onde seus barcos têm mais chance de estar."],
        ["É o clássico jogo de afundar navios?", "Sim. É o clássico jogo naval de adivinhação que muita gente conhece, só que numa carta náutica e com barquinhos de brinquedo."],
        ["Dá para jogar batalha naval online com amigos?", "Sim. Escolha Online e depois Jogar com um amigo, e mande o link pelo WhatsApp ou por mensagem. Seu amigo toca no link e a partida começa, no celular ou no computador. A Partida rápida encontra um adversário qualquer, e as suas vitórias contra pessoas entram no ranking Online."],
        ["Precisa criar conta para jogar online?", "Não. É grátis e não tem cadastro: o GameLake cria um nome de convidado para cada jogador automaticamente. Não há chat aberto, só alguns emojis amigáveis. Se quiser, você pode criar uma conta depois para guardar seu progresso em outro aparelho."],
      ],
    },
    "2048": {
      intro:
        "Jogue 2048 grátis online, sem baixar nada: deslize as peças, junte os números iguais e vá subindo até chegar à peça dourada de 2048. É fácil de aprender, difícil de largar e foi feito para jogar deslizando o dedo no celular.",
      howTo: [
        "Deslize para cima, para baixo, para a esquerda ou para a direita (ou use as setas do teclado) e todas as peças do tabuleiro andam até onde der.",
        "Quando duas peças com o mesmo número se encostam, elas se juntam numa só que vale o dobro: 2 e 2 viram 4, 4 e 4 viram 8, e assim por diante.",
        "Depois de cada jogada, um novo 2 (ou, às vezes, um 4) aparece num quadrado vazio.",
        "Chegue à peça de 2048 para vencer e, se quiser, toque em Continuar para buscar uma pontuação maior. A partida acaba quando o tabuleiro fica cheio e nada mais pode ser juntado.",
        "O Fácil usa um tabuleiro mais espaçoso de 5×5 e o Médio, o clássico 4×4; nos dois você pode desfazer a última jogada com Desfazer. O Difícil e o Diário são 4×4 e não deixam desfazer.",
      ],
      tips: [
        "Escolha um canto e deixe sua maior peça sempre lá. Nas boas partidas, tudo vai sendo montado em direção a esse canto.",
        "Use quase sempre só duas direções (por exemplo, para baixo e para a esquerda) e recorra a uma terceira só quando não tiver jeito.",
        "Mantenha a fileira ao lado da sua peça grande cheia e em ordem, para que as junções desçam em cascata até o canto.",
        "Não fique correndo atrás de junções pequenas no meio do tabuleiro; elas espalham suas peças e ocupam espaço.",
      ],
      faq: [
        ["Dá para jogar 2048 grátis?", "Dá. Jogue 2048 grátis no navegador do celular, tablet ou computador, sem baixar nada e sem cadastro."],
        ["O que acontece quando eu chego a 2048?", "Você venceu! Dá para continuar jogando até 4096 ou mais e aumentar ainda mais a sua pontuação."],
        ["Tem 2048 diário?", "Tem. No Diário, todo mundo recebe as mesmas peças novas nos mesmos lugares, então o ranking diário é uma disputa justa."],
        ["Posso desfazer uma jogada?", "No Fácil e no Médio você pode desfazer a última jogada. O Difícil e o Diário não têm a opção de desfazer."],
      ],
    },
    nonograms: {
      intro:
        "Jogue nonograma grátis online: use as pistas de números para descobrir quais quadrados pintar e revele um desenho escondido, de um sapinho a um farol. Todos se resolvem só com lógica, sem chutar, no Fácil, Médio, Difícil e no desenho diário.",
      howTo: [
        "Os números ao lado de cada linha e acima de cada coluna mostram os blocos de quadrados pintados daquela linha, em ordem. \"3 1\" é um bloco de 3, pelo menos um espaço e um bloco de 1.",
        "Toque num quadrado para pintar, ou arraste por uma linha ou coluna para pintar vários.",
        "Mude para ✕ (ou segure o dedo) para marcar quadrados que você sabe que estão vazios.",
        "Quando todas as linhas e colunas batem com os números, o desenho aparece colorido.",
        "Fácil (5×5 a 8×8) e Médio (10×10) mostram os erros na hora; Médio e o diário dão três vidas. Difícil (15×15) não confere nada até o desenho estar certo.",
      ],
      tips: [
        "Comece pelos números grandes. Numa linha de 10, um 7 sempre cobre os 4 quadrados do meio: conte pelos dois lados e pinte o que coincide.",
        "Procure linhas que fecham certinho: em 10 quadrados, \"4 5\" mais um espaço dá 10, então a linha toda está resolvida.",
        "Quando uma linha tem todos os blocos, marque o resto com ✕. O ✕ automático faz isso por você.",
        "Marque com ✕ os quadrados que nenhum bloco alcança e os dois lados de um bloco já completo.",
        "Alterne entre linhas e colunas: cada quadrado pintado ou marcado dá novas pistas na outra direção.",
        "Travou? Toque em Me ensina e o Hops mostra o próximo quadrado e o truque para descobri-lo.",
      ],
      faq: [
        ["O que é um nonograma?", "Nonograma é um quebra-cabeça lógico de desenho. As pistas de números em cada linha e coluna dizem quantos quadrados seguidos são pintados, e resolvendo tudo aparece um desenho em pixels. Também é chamado de hanjie ou picross."],
        ["Como resolver um nonograma?", "Comece pelas pistas maiores e pinte os quadrados que o bloco cobre em qualquer posição. Marque com ✕ o que não pode ser pintado e vá alternando linhas e colunas com o que descobriu."],
        ["Precisa chutar?", "Não. Cada nonograma do GameLake foi verificado por um programa: tem uma única solução e dá para resolver linha por linha, sem chutar."],
        ["O que significa um 0?", "Que aquela linha não tem nenhum quadrado pintado, então dá para marcar todos com ✕."],
        ["O nonograma é grátis?", "Sim. Jogue grátis no navegador do celular, tablet ou computador, sem download e sem conta. Todo dia tem um desenho diário novo."],
      ],
    },
    blockpuzzle: {
      intro:
        "Jogue grátis o Jogo de Blocos (block puzzle): arraste blocos de vidro colorido para um vitral de 9×9, complete linhas, colunas e quadrados 3×3 para limpá-los e faça combos para somar muitos pontos. Sem download, feito para o celular e com desafio diário.",
      howTo: [
        "Você recebe três peças por vez. Arraste uma para o tabuleiro e solte onde a sombra mostra que ela vai cair.",
        "Complete uma linha inteira, uma coluna inteira ou um dos nove quadrados 3×3 e esses blocos somem, abrindo espaço de novo.",
        "Limpe várias linhas com uma peça só para fazer um combo, e continue limpando jogada após jogada para ganhar uma sequência.",
        "Quando as três peças são colocadas, chegam três novas. As peças não podem ser giradas.",
        "O jogo acaba quando nenhuma peça cabe. O Fácil dá peças menores e um desfazer; o Difícil dá formatos mais chatos. O desafio diário dá as mesmas peças para todo mundo.",
      ],
      tips: [
        "Deixe o meio do tabuleiro livre: peças grandes, como a barra de 5 e o canto grande, precisam de espaço.",
        "Antes de jogar, olhe as três peças e coloque primeiro a maior, enquanto ela ainda cabe.",
        "Construa junto às bordas e aos cantos, e evite deixar buracos soltos que só um bloquinho de 1 consegue preencher.",
        "Prepare duas linhas que somem juntas para fazer um combo, em vez de limpar uma de cada vez.",
        "Sem ideia do que fazer? Toque em Me ensina e o Hops mostra um bom lugar e explica por quê.",
      ],
      faq: [
        ["O Jogo de Blocos é grátis?", "Sim. Jogue grátis no navegador do celular, tablet ou computador, sem download e sem cadastro."],
        ["Como se ganha pontos?", "Cada bloco colocado vale um ponto. Limpar uma linha vale 20, duas de uma vez 50, três de uma vez 90, e uma sequência de jogadas que limpam multiplica os pontos até quatro vezes."],
        ["Quando o jogo acaba?", "Quando nenhuma das três peças cabe no tabuleiro. Guardar espaço para as peças grandes é o segredo para partidas longas."],
        ["Dá para girar as peças?", "Não. Como no block puzzle clássico, as peças mantêm o formato, então é preciso planejar onde cada uma vai encaixar."],
        ["Tem desafio diário?", "Sim. No diário todo mundo recebe as mesmas peças na mesma ordem, então dá para comparar pontuações. Bata a meta para manter sua sequência diária."],
        ["O jogo dá peças ruins de propósito?", "Não. As peças vêm só da semente e da mistura fixa de cada dificuldade, iguais para todo mundo. O jogo nunca olha como você joga para dificultar; ele só confere o tabuleiro para você nunca receber uma bandeja em que nada cabe. Tudo depende da sua habilidade."],
      ],
    },
    mahjong: {
      intro:
        "Jogue mahjong grátis online, sem baixar nada: o clássico Mahjong Solitário de combinar peças no estilo Porcelana e Peônia do GameLake: os clássicos caracteres, círculos e bambus pintados como porcelana azul e branca, numa casa de chá tranquila. Todo tabuleiro é montado para ter solução.",
      howTo: [
        "Limpe o tabuleiro formando pares de peças idênticas.",
        "Você só pode escolher peças livres: as que não têm nada por cima e estão com o lado esquerdo ou o direito aberto.",
        "Toque numa peça livre e depois no par dela, e as duas somem. Qualquer flor combina com qualquer outra flor, e qualquer estação com qualquer estação.",
        "O Fácil tem 72 peças e escurece as que você ainda não pode pegar. O Médio tem 108 peças e o Difícil 144, sem escurecer nenhuma.",
        "Ficou sem pares? O botão Embaralhar mistura as peças que sobraram num tabuleiro que ainda dá para terminar.",
      ],
      tips: [
        "Comece pelo alto e pelas fileiras compridas; as peças do meio de uma fileira são as que ficam presas por mais tempo.",
        "Se você vir três ou quatro peças iguais livres, pense antes de escolher: fique com o par que libera mais peças novas.",
        "Não tenha pressa de tirar os pares fáceis das pontas se eles não estiverem travando nada.",
        "Formar pares rapidinho, um atrás do outro, cria um combo que vale pontos extras.",
      ],
      faq: [
        ["Todo tabuleiro de Mahjong tem solução?", "Tem. Cada tabuleiro é criado jogando uma partida inteira de trás para frente, então sempre existe um jeito de limpar tudo. Embaralhar mantém isso."],
        ["Quais peças eu posso combinar?", "Peças idênticas, como dois 5 de círculos. As quatro flores combinam entre si, e as quatro estações também."],
        ["Esse Mahjong é grátis?", "É. Jogue mahjong grátis no navegador do celular, tablet ou computador, sem baixar nada e sem cadastro."],
        ["Tem Mahjong diário?", "Tem. O tabuleiro do Diário é o mesmo para todo mundo naquele dia e tem o seu próprio ranking."],
        ["Qual a diferença entre Mahjong e Mahjong Paciência?", "O Mahjong clássico é para quatro jogadores que compram e descartam peças para formar mãos. A versão paciência usa as mesmas peças num quebra-cabeça para uma pessoa: juntar pares de peças livres até limpar o tabuleiro."],
        ["Como jogar Mahjong?", "Toque em duas peças iguais que estejam livres (nada por cima e um lado aberto) e elas somem. Qualquer flor combina com outra flor, e qualquer estação com outra estação. No Fácil, as peças que você ainda não pode pegar ficam escurecidas."],
      ],
    },
    solitaire: {
      intro:
        "Jogue Paciência grátis online, o clássico jogo de cartas Klondike, feito para celular e computador, sem baixar nada. Todas as mãos do GameLake foram conferidas por um solucionador, então qualquer partida que você começar tem solução.",
      howTo: [
        "Leve as 52 cartas para as quatro fundações no alto da mesa, montando cada naipe em ordem do Ás até o Rei.",
        "Nas sete colunas, monte em ordem decrescente alternando as cores: um 9 vermelho vai sobre um 10 preto. Dá para mover de uma vez uma sequência inteira de cartas viradas para cima.",
        "Só um Rei (ou uma sequência que comece com um Rei) pode ocupar uma coluna vazia.",
        "Toque no monte para virar cartas. No Fácil e no Diário você compra uma carta por vez; no Médio e no Difícil, três.",
        "Toque numa carta para mandá-la automaticamente para o melhor lugar, ou arraste para onde quiser. O Desfazer está sempre à mão, e no Me ensina o Hops mostra uma boa jogada e explica por quê.",
      ],
      tips: [
        "Vire as cartas fechadas sempre que puder; geralmente são elas que travam o jogo.",
        "Não esvazie uma coluna se você não tiver um Rei pronto para ocupá-la.",
        "Quando tiver escolha, jogue as cartas das colunas antes de comprar do monte.",
        "Não tenha pressa de mandar as cartas baixas para as fundações se ainda precisar delas para segurar uma sequência da outra cor.",
      ],
      faq: [
        ["Toda partida de Paciência tem solução?", "No GameLake, sim. Cada mão é resolvida por um computador antes de chegar até você, então sempre existe um jeito de ganhar."],
        ["Qual é a diferença entre comprar 1 e comprar 3?", "Comprando 1, você vira uma carta do monte por vez, o que é mais fácil. Comprando 3, você vira três, mas só pode jogar a de cima, e isso exige mais planejamento."],
        ["A Paciência é grátis?", "Sim. Jogue grátis no navegador do celular, tablet ou computador, sem baixar nada e sem cadastro."],
        ["Tem Paciência diária?", "Tem. A mão do Diário é a mesma para todo mundo naquele dia e tem o seu próprio ranking."],
      ],
    },
    spider: {
      intro:
        "Jogue Paciência Spider grátis online com 1, 2 ou 4 naipes. São dois baralhos, dez colunas e aquele clique gostoso toda vez que uma sequência completa sai da mesa.",
      howTo: [
        "Limpe a mesa montando oito sequências completas, do Rei ao Ás, todas do mesmo naipe.",
        "Você pode colocar qualquer carta sobre outra de valor imediatamente acima, seja qual for o naipe. Mas só as sequências do mesmo naipe se movem juntas.",
        "Quando uma sequência do Rei ao Ás de um mesmo naipe fica completa, ela sai da mesa sozinha.",
        "Toque no monte para distribuir uma carta nova em cada coluna. Não dá para distribuir enquanto houver uma coluna vazia.",
        "O Fácil usa 1 naipe, o Médio 2 naipes e o Difícil os 4 naipes. O Diário usa 2 naipes.",
      ],
      tips: [
        "Sempre que puder, monte no mesmo naipe; sequências de naipes misturados não se movem em bloco.",
        "Coluna vazia vale ouro. Use para desembaraçar as sequências em vez de enchê-la logo de cara.",
        "Vire as cartas fechadas antes de distribuir uma nova fileira, porque cada distribuição soterra as colunas.",
        "Com 2 e 4 naipes, o Desfazer é seu amigo: teste um caminho e volte atrás se ele não levar a lugar nenhum.",
      ],
      faq: [
        ["Com quantos naipes devo jogar?", "Comece com 1 naipe (Fácil) para aprender, passe para 2 naipes (Médio) e encare os 4 naipes (Difícil) quando quiser um desafio de verdade."],
        ["Por que não consigo distribuir cartas novas?", "Todas as colunas precisam ter pelo menos uma carta antes de você distribuir uma nova fileira. Primeiro, coloque uma carta na coluna vazia."],
        ["A Paciência Spider é grátis?", "Sim, é grátis para jogar no navegador de qualquer aparelho, sem baixar nada."],
        ["O que é Paciência Spider?", "Uma paciência com dois baralhos e dez colunas. Você monta sequências do Rei ao Ás, e cada sequência completa de um só naipe sai da mesa."],
        ["Existe Paciência Spider diária?", "Sim. A partida Diária usa dois naipes e é a mesma para todos no dia, com seu próprio ranking."],
      ],
    },
    freecell: {
      intro:
        "Jogue FreeCell grátis online com as clássicas mãos numeradas. Todas as cartas ficam viradas para cima desde o início, então tudo depende do seu planejamento, e quase todas as mãos têm solução.",
      howTo: [
        "Leve todas as cartas para as quatro fundações, montando cada naipe em ordem do Ás até o Rei.",
        "Nas oito colunas, monte em ordem decrescente alternando as cores, como um 7 preto sobre um 8 vermelho.",
        "Use as quatro células livres no alto da mesa para guardar cartas avulsas enquanto reorganiza o jogo.",
        "Você pode mover várias cartas de uma vez se tiver células livres e colunas vazias suficientes para fazer isso carta por carta.",
        "Toque numa carta para movê-la para o melhor lugar, ou arraste. As cartas que não serão mais necessárias vão sozinhas para as fundações.",
      ],
      tips: [
        "As células livres enchem rápido. Use só quando o movimento claramente ajudar a liberar um Ás ou uma carta baixa.",
        "Uma coluna vazia vale mais do que uma célula livre: com ela você move sequências maiores.",
        "Concentre-se primeiro em liberar os Ases e os 2; cartas baixas enterradas são o que trava a maioria das partidas.",
        "Pense alguns lances à frente antes de começar. Todas as cartas estão à vista, então não há surpresas.",
      ],
      faq: [
        ["Toda partida de FreeCell tem solução?", "Quase. Entre as mãos numeradas clássicas, só uma (a #11982) é comprovadamente impossível, e ela não é usada aqui."],
        ["O que significam os números das mãos?", "São os números clássicos das mãos de FreeCell, então você pode comparar a mesma partida com os amigos."],
        ["O FreeCell é grátis?", "Sim. Jogue grátis no navegador do celular ou do computador, sem baixar nada."],
        ["O que é FreeCell?", "Uma paciência de um baralho em que as 52 cartas são distribuídas viradas para cima em oito colunas, com quatro células livres para guardar cartas. Sem nada escondido e sem monte, vence quem planeja, não a sorte."],
        ["Existe FreeCell diário?", "Sim. A partida Diária é a mesma para todos no dia e tem seu próprio ranking."],
      ],
    },
    minesweeper: {
      intro:
        "O Campo Minado clássico, refeito para o celular: limpe o campo sem desenterrar as minas escondidas sob os quadrados. Todo tabuleiro se resolve só com lógica, então você nunca precisa chutar.",
      howTo: [
        "Toque em qualquer quadrado para cavar. O primeiro toque é sempre seguro e costuma abrir um bom pedaço do campo.",
        "Um número mostra quantas minas encostam naquele quadrado, contando as diagonais.",
        "Quando tiver certeza de que um quadrado esconde uma mina, segure o dedo nele (ou mude para o modo Bandeira) para fincar uma bandeira.",
        "Abra todos os quadrados seguros para limpar o campo. Desenterrar uma mina encerra a partida.",
        "Escolha Fácil (9×9, 10 minas), Médio (14×10, 21) ou Difícil (18×12, 36), ou jogue o campo Diário, igual para todos.",
      ],
      tips: [
        "Comece pelas bordas da área aberta: um 1 que encosta em um só quadrado fechado quer dizer que aquele quadrado é uma mina.",
        "Se um número já tem todas as minas marcadas, todos os outros quadrados ao redor dele são seguros.",
        "Procure os padrões 1-2-1 e 1-2-2-1 junto às bordas; eles sempre se resolvem do mesmo jeito.",
        "Travou? Toque em Me ensina: o Hops ilumina os números para ler e os quadrados que eles decidem, explica o porquê, e o trevo da sorte salva você uma vez por partida.",
      ],
      faq: [
        ["Este Campo Minado é grátis?", "Sim. O Campo Minado do GameLake é grátis no navegador do celular, tablet e computador, sem download e sem cadastro."],
        ["Algum dia preciso chutar?", "Não. Todo tabuleiro é gerado para ser resolvido com lógica desde o primeiro toque."],
        ["Como coloco uma bandeira no celular?", "Segure o dedo num quadrado, ou mude o botão de modo para Bandeira e toque."],
        ["O que é o campo Diário?", "Um tabuleiro por dia, o mesmo para todos. Seu tempo e sua pontuação entram no ranking do dia, e resolver todo dia aumenta sua sequência."],
        ["O que os números do Campo Minado significam?", "Cada número diz quantas minas tocam aquele quadrado, contando os oito vizinhos, inclusive na diagonal. Um 1 ao lado de um único quadrado fechado mostra que ali há uma mina."],
        ["Como jogar Campo Minado?", "Toque num quadrado para cavar; o primeiro é sempre seguro. Use os números para deduzir onde estão as minas, marque-as com bandeiras e abra todos os quadrados seguros para vencer."],
      ],
    },
    sudoku: {
      intro:
        "Sudoku online grátis, com um desafio diário novo e três níveis de dificuldade. Cada jogo tem uma única solução e é classificado pelas técnicas que exige, então o Fácil é fácil de verdade e o Difícil é difícil de verdade.",
      howTo: [
        "Preencha a grade 9×9 de modo que cada linha, cada coluna e cada caixa 3×3 tenha os números de 1 a 9, sem repetir nenhum.",
        "Toque num quadrado e depois num número para colocá-lo. No computador, dá para usar as setas e as teclas de 1 a 9.",
        "Ative as Notas para anotar os candidatos enquanto pensa.",
        "Cada número errado custa uma vida, e você tem três. Travou? Toque em Me ensina: o Hops marca os números para olhar, ilumina o quadrado a preencher e explica o porquê, então você aprende o truque em vez de só receber a resposta.",
      ],
      tips: [
        "Primeiro, percorra as caixas procurando cada número de 1 a 9: esses únicos escondidos resolvem a maioria dos jogos no Fácil.",
        "Use as Notas no Médio e no Difícil. Quando dois quadrados de uma linha só podem ter os mesmos dois números, tire esses números do resto da linha.",
        "Ataque a linha, coluna ou caixa mais preenchida; é onde sobram menos opções.",
        "Na dúvida, deixe o quadrado vazio. Um chute que custa uma vida é pior do que uma pausa.",
      ],
      faq: [
        ["Quantos jogos de Sudoku existem?", "Infinitos. Um jogo novo é gerado toda vez que você toca em Novo jogo, além de um Sudoku Diário igual para todo mundo."],
        ["Qual é a diferença entre os níveis?", "O Fácil se resolve achando números únicos, o Médio exige pares, e o Difícil pede técnicas mais avançadas de pares e de caixa e linha."],
        ["Posso continuar um jogo depois?", "Sim. Sua partida fica salva no seu aparelho e continua de onde você parou."],
        ["Como jogar sudoku?", "Preencha a grade 9×9 para que cada linha, cada coluna e cada caixa 3×3 tenha os números de 1 a 9 uma única vez. Comece pelas linhas e caixas mais cheias: elas têm menos opções."],
        ["Sudoku faz bem para o cérebro?", "É um bom exercício diário de lógica, foco e memória de trabalho, principalmente quando você resolve raciocinando em vez de chutar. É um hábito divertido, não um tratamento médico."],
      ],
    },
    wordsearch: {
      intro:
        "Caça-palavras grátis com temas variados em oito idiomas. Encontre todas as palavras escondidas na grade de letras, desde tabuleiros tranquilos de 8×8 até grades de 12×12 com palavras em todas as direções.",
      howTo: [
        "Olhe a lista de palavras e encontre cada uma delas escondida na grade.",
        "Arraste o dedo ou o mouse por cima da palavra, ou toque na primeira letra e depois na última.",
        "As palavras encontradas ficam circuladas e riscadas da lista. Ache todas para terminar.",
        "O Fácil esconde 6 palavras na horizontal e na vertical; o Médio inclui as diagonais; o Difícil usa uma grade de 12×12 com palavras nas oito direções, inclusive de trás para frente.",
      ],
      tips: [
        "Procure primeiro as letras raras, como Q, Z, X ou J. Elas saltam aos olhos e mostram onde a palavra pode estar.",
        "Procure as duas primeiras letras da palavra juntas, em vez de só a primeira.",
        "No Difícil, lembre que as palavras podem ir da direita para a esquerda e de baixo para cima.",
        "Para disputar com alguém, abra a aba Corrida. Jogar com um amigo gera um link para você mandar; Partida rápida encontra a próxima pessoa jogando em português e, se ninguém aparecer em 20 segundos, você joga contra o Hops. Os dois recebem o mesmo caça-palavras, e vence quem achar todas as palavras primeiro.",
      ],
      faq: [
        ["O caça-palavras é grátis?", "Sim, é grátis no navegador, sem baixar nada. Cada partida gera um caça-palavras novo, e ainda tem o desafio Diário."],
        ["Quais temas existem?", "Cada caça-palavras tem um tema, como vida no lago, animais, frutas, clima e esportes, com palavras em português."],
        ["Dá para jogar no celular?", "Sim. Ele foi feito para telas de toque: arraste por cima da palavra ou toque na primeira e na última letra."],
        ["Tem caça-palavras multiplayer?", "Tem. Escolha Corrida e depois Jogar com um amigo para mandar um link, ou Partida rápida para disputar com alguém que esteja procurando partida em português. Vocês dois recebem o mesmo caça-palavras e vence quem terminar primeiro. É grátis e não precisa de conta."],
      ],
    },
    scramble: {
      intro:
        "Jogue Anagramas grátis: coloque as letras embaralhadas em ordem e forme cada palavra, com um tema como pista. Oito palavras por rodada do Fácil ao Difícil, um desafio Diário novo todo dia e corridas contra um amigo.",
      howTo: [
        "Cada rodada tem um tema, como Frutas ou Animais, e uma série de palavras embaralhadas.",
        "Toque nas letras na ordem certa para formar a palavra, ou digite no teclado. Toque numa letra colocada para devolvê-la.",
        "Quando todos os espaços estão cheios, a palavra é conferida. Outra palavra de verdade com as mesmas letras também vale.",
        "Embaralhar mistura as letras de novo, Pular passa para outra palavra e uma Dica coloca a próxima letra certa (três por rodada).",
        "Fácil tem palavras curtas com a primeira letra no lugar; Médio, de 4 a 8 letras; Difícil, de 6 a 10. O Diário é igual para todos.",
      ],
      tips: [
        "Ache primeiro a primeira letra. Com ela no lugar, o resto da palavra aparece muito mais fácil.",
        "Procure pares de letras que costumam andar juntos, como CH, LH, NH, QU ou o final -ÇÃO.",
        "Use o tema: pense em algumas palavras que combinam e veja qual tem essas letras.",
        "Travou? Embaralhe. Ver as letras em outra ordem faz a palavra saltar aos olhos.",
      ],
      faq: [
        ["O que é um anagrama?", "É uma palavra formada com as letras de outra, em outra ordem. Aqui as letras de cada palavra vêm embaralhadas e você as coloca em ordem."],
        ["Como desembaralhar palavras?", "Comece pelo tema e pela primeira letra, procure pares de letras comuns e teste as que sobram. Embaralhar de novo ajuda a ver a palavra de outro jeito."],
        ["É grátis?", "Sim. Dá para jogar grátis no navegador do celular, tablet ou computador, sem download e sem cadastro."],
        ["Dá para jogar com um amigo?", "Sim. Escolha Corrida e depois Jogar com um amigo para mandar um link. Vocês recebem as mesmas letras, e quem desembaralhar todas primeiro vence."],
      ],
    },
    memory: {
      intro:
        "Jogue o jogo da memória grátis online: vire duas cartas por vez e encontre todos os pares. Escolha um tabuleiro de 6 a 18 pares com tesouros de bazar (as cartas Postais cósmicos e Explorador de ilhas são liberadas ao subir de nível), bata seu recorde no Solo, enfrente o Hops no Fácil, Médio ou Difícil, jogue com amigos no mesmo aparelho ou online e tente o tabuleiro diário, igual para todo mundo.",
      howTo: [
        "Todas as cartas começam viradas para baixo. Toque em uma carta para virá-la e depois em outra.",
        "Se as duas figuras forem iguais, o par é seu e você joga de novo. Se não forem, as duas cartas voltam: lembre onde elas estavam!",
        "No Solo, complete o tabuleiro no menor número de jogadas. Menos jogadas valem mais estrelas, e seu recorde de cada tamanho fica salvo.",
        "Contra o Hops ou com amigos, cada um joga na sua vez. Vence quem tiver mais pares quando o último par for encontrado.",
        "O tabuleiro diário tem os mesmos 12 pares para todo mundo no dia, então dá para comparar as jogadas com os amigos.",
      ],
      tips: [
        "Comece por um canto e siga o tabuleiro em ordem: posições em sequência são mais fáceis de lembrar do que cartas soltas.",
        "Diga o nome de cada figura que aparece (garça, em cima à esquerda; pato, no meio) para guardar melhor.",
        "Se o par da sua primeira carta ainda não apareceu, vire uma carta que ninguém viu: assim você sempre descobre algo novo.",
        "Preste atenção nas jogadas do Hops também: cada carta que ele vira é informação de graça para você.",
        "Travou? Toque em Me ensina e o Hops mostra um par que você já viu ou diz qual carta tentar.",
      ],
      faq: [
        ["Como se joga o jogo da memória?", "Todas as cartas ficam viradas para baixo. Na sua vez, vire duas. Se formarem um par, ele é seu e você joga de novo; se não, as cartas voltam. Quando todos os pares forem encontrados, vence quem tiver mais pares."],
        ["Quantas cartas tem o jogo da memória?", "Aqui você escolhe: 12 cartas (6 pares), 16 (8 pares), 20 (10 pares), 24 (12 pares) ou 36 cartas (18 pares). Tabuleiros pequenos são ótimos para crianças; 36 cartas é um belo desafio."],
        ["O jogo da memória é bom para crianças?", "Sim. Procurar pares treina a memória de curto prazo, a concentração e a atenção, e as figuras não exigem leitura. Comece com 6 pares e aumente quando ficar fácil."],
        ["Qual a melhor estratégia no jogo da memória?", "Vire cartas novas sempre que não souber nenhum par e pegue primeiro os pares que você já viu. Lembre também das cartas que os adversários viram."],
        ["Dá para jogar o jogo da memória com amigos?", "Sim. Escolha Amigos para 2 a 4 jogadores se revezando no mesmo aparelho, ou Online para jogar com amigos de qualquer lugar por link ou código, ou numa partida rápida."],
      ],
    },
    drawtogether: {
      intro:
        "Jogue Desenhar juntos grátis: duas pessoas desenham o mesmo quadro ao mesmo tempo, cada uma no seu celular ou computador, e veem os traços uma da outra aparecerem ao vivo. Ferramentas simples e rápidas (caneta, marcador transparente, giz de cera, arco-íris, carimbos e preencher) que continuam fluidas por mais detalhado que fique o desenho, e um link de convite grátis sem cadastro. Você também pode desenhar sozinho neste aparelho e salvar a imagem.",
      howTo: [
        "Escolha Online, crie uma mesa e mande o link para seu par. Quando ele abrir, vocês estão na mesma tela.",
        "Escolha uma ferramenta embaixo da tela: Caneta, Marcador, Giz de cera, Arco-íris, Carimbos, Borracha ou Preencher. Depois toque numa cor, ou na última para misturar a sua.",
        "Pinte com o dedo, o mouse ou uma caneta. Os traços do seu par aparecem enquanto ele desenha, com o nome ao lado do pincel.",
        "Desfazer só tira as suas próprias linhas. No botão de menu você troca o papel ou começa uma tela nova (online, os dois precisam dizer sim).",
        "Toque em Salvar para guardar o quadro pronto no seu aparelho. Nada é enviado.",
      ],
      tips: [
        "Pinte primeiro as áreas grandes com o Marcador transparente e depois desenhe os contornos por cima com a Caneta.",
        "Desenhe uma forma fechada com a Caneta e preencha com um toque. Os Carimbos espalham corações, estrelas ou flores ao longo de uma linha.",
        "Aproxime com dois dedos para os detalhes pequenos e toque na porcentagem para ver o desenho inteiro de novo.",
        "Sem ideia? Toque em Quer uma ideia? e o Hops sugere algo para vocês pintarem juntos.",
        "Dividam o trabalho: um pinta o fundo, o outro o que fica na frente. É um jeito divertido de conversar sem palavras.",
      ],
      faq: [
        ["Duas pessoas podem desenhar na mesma tela online?", "Sim. Escolha **Online**, crie uma mesa e mande o link. Cada um pinta no seu aparelho e vocês veem os traços um do outro enquanto são feitos, sem conta e sem app."],
        ["Desenhar juntos é grátis?", "Sim, é grátis no navegador do celular, tablet ou computador. Não tem compras nem nada para instalar."],
        ["Meu par pode desfazer as minhas linhas?", "Não. Desfazer só tira as suas próprias linhas, nunca as da outra pessoa. Vocês dois podem usar a borracha em qualquer parte do desenho, como no papel."],
        ["Como salvo nosso desenho?", "Toque em **Salvar**. A imagem é feita no seu aparelho, com o papel escolhido, e salva ou compartilhada dali. Ela não é enviada para lugar nenhum."],
        ["E se meu par sair?", "A pintura fica. Você pode continuar pintando sozinho ou convidar de novo, e a nova mesa começa com o mesmo quadro."],
      ],
    },
    lovetester: {
      intro:
        "Jogue de graça o Love Tester: uma máquina do amor de fliperama retrô para dois. Em vez de adivinhar pelos nomes, ela testa algo de verdade: se vocês conseguem tocar na mesma batida. Cada um tem um botão; quanto mais juntos os toques, mais quente o medidor, de Frio polar a Almas gêmeas. Num celular ou teclado, ou em dois celulares com um link.",
      howTo: [
        "Digitem os nomes, escolham um ritmo (Dança lenta, Paixão pop ou Encontro rápido) e toquem em Ligar a máquina.",
        "Depois da contagem, anéis voam até o coração. Toque no seu botão quando um anel chegar. No teclado, o botão da esquerda é A e o da direita, L.",
        "Cada batida conta o quanto os dois toques ficaram perto um do outro e da batida. Toques juntos enchem o medidor mais rápido.",
        "Em 30 segundos a máquina dá o veredito: nível de amor, quantas vezes ficaram em sintonia, melhor sequência e quem costuma tocar antes ou depois.",
      ],
      tips: [
        "Olhem o mesmo anel, não o polegar do outro.",
        "Comecem com Dança lenta e testem um ritmo mais rápido quando acharem a batida.",
        "Contem a batida em voz alta juntos. Funciona melhor do que parece.",
      ],
      faq: [
        ["Como funciona o Love Tester?", "Ele mede o ritmo, não os nomes. A cada batida os dois tocam, e quanto mais juntos e no tempo, maior a pontuação do amor."],
        ["Dá para jogar em dois celulares?", "Sim. Escolham Online e mande o link para seu par. Os dois tocam em Pronto e a máquina conta a entrada ao mesmo tempo."],
        ["Como tirar 100% no teste do amor?", "Toque junto com seu par, bem no ritmo, a rodada toda. Quanto mais perto os toques caírem, mais o medidor sobe; se ficarem em sincronia até o fim, a máquina diz Almas gêmeas."],
      ],
    },
    escaperoom: {
      intro:
        "Jogue grátis um jogo de fuga online para dois no navegador: A casa do relojoeiro. Você está trancado no escritório e seu amigo na oficina ao lado, e cada sala guarda as pistas dos cadeados da outra. Leia seus relógios para ele, peça que leia os potes dele, passem uma engrenagem e uma chave pela portinhola e girem as maçanetas juntos para sair. Uns 20 minutos, sem download, cada sala feita em 3D de verdade. São quatro casos: A casa do relojoeiro, O vagão-leito (duas cabines de um trem noturno), Suíte 214 (duas suítes de um grande hotel dos anos 1920) e o difícil, A Galeria Noturna: um museu depois de fechar, três salas e catorze cadeados.",
      howTo: [
        "Escolha um caso, toque em Jogar com um amigo e mande o link do convite. Cada um fica numa das duas salas.",
        "Arraste para olhar a sala toda e toque no que chamar sua atenção para ver de perto. Os cadeados se abrem nos detalhes.",
        "Suas pistas abrem os cadeados dele e as dele abrem os seus, então conversem: escrevam no tubo de voz, mandem uma mensagem rápida ou liguem um para o outro.",
        "Passem itens pela portinhola na parede. Com as duas portas abertas, girem as maçanetas no mesmo instante para fugir.",
      ],
      tips: [
        "Descreva exatamente o que você vê: tamanhos, cores, símbolos e a ordem das coisas importam.",
        "Travou? Cada cadeado tem três dicas, de um empurrãozinho à resposta. A cada três dicas, perde-se uma estrela.",
        "Joguem num computador e num celular, ou em dois celulares no mesmo sofá: cada um precisa da sua tela.",
      ],
      faq: [
        ["Como se joga um jogo de fuga online para dois?", "Cada jogador abre a sua sala no próprio aparelho. As pistas dos cadeados de uma sala estão na outra, então vocês contam o que veem e passam itens por uma portinhola até abrir as duas portas."],
        ["Este jogo de fuga online é grátis?", "Sim. É grátis, roda no navegador do celular e do computador e não precisa de download nem conta."],
        ["Posso jogar o jogo de fuga sozinho?", "Sim. Toque em Jogar sozinho em qualquer caso e você joga as duas salas: toque no botão de sala no alto para trocar, e o que você passa pela portinhola vai direto para a sua outra sala. Uma fechadura que precisa dos dois dá 15 segundos para ir de uma porta à outra. Fugas sozinho contam no mesmo ranking que as de dupla."],
        ["Quanto tempo leva?", "A maioria das duplas escapa da casa do relojoeiro em 15 a 30 minutos. Termine em menos de 18 com poucas dicas para ganhar três estrelas."],
        ["Quantos casos existem?", "Quatro: A casa do relojoeiro, O vagão-leito, Suíte 214 e A Galeria Noturna. Cada um tem suas salas, enigmas próprios e um jeito próprio de passar coisas: uma portinhola, a fresta sob uma porta, um elevador de serviço ou a abertura de achados e perdidos."],
        ["Por que A Galeria Noturna é difícil?", "Cada pista está dividida entre as duas salas, então ninguém abre um cadeado sozinho. Três códigos errados seguidos travam aquele cadeado por 20 segundos, as dicas abrem depois de três minutos e cada uma soma dois minutos ao tempo de vocês. No fim vocês se encontram na sala-forte e puxam as duas alavancas em até dois segundos."],
      ],
    },
    twotruths: {
      intro:
        "Jogue Duas verdades e uma mentira online grátis: o clássico para se conhecer melhor, a dois, com amigos ou numa festa. Escreva três coisas sobre você, duas verdades e uma mentira, e os outros tentam descobrir a mentira. Sem ideias? Toque em Me dá uma ideia para ver começos de frase de cinco pacotes, de Amigos a Festa. Passem um celular só ou joguem cada um no seu com um link de convite.",
      howTo: [
        "Adicione os nomes (de 2 a 8), escolha um pacote e quantas rodadas por jogador, e toque em Abrir o caso.",
        "Quem conta escreve três frases sobre si, marca qual é a mentira e confirma. Os outros não olham.",
        "Passe o celular: cada um escolhe a frase que acha que é a mentira. Antes, dá para fazer uma pergunta a quem contou.",
        "A mentira é revelada: 10 pontos para cada um que acertou e 10 para quem contou por cada jogador enganado. Depois, conte a história de uma verdade.",
      ],
      tips: [
        "As melhores mentiras são sem graça: um detalhe pequeno e crível vale mais que uma história maluca.",
        "Faça uma verdade soar tão improvável que pareça a mentira.",
        "Online, todo mundo escreve ao mesmo tempo, então a rodada é rápida mesmo com oito pessoas.",
      ],
      faq: [
        ["Como se joga Duas verdades e uma mentira?", "Cada jogador diz três frases sobre si: duas são verdade e uma é mentira. Os outros adivinham qual é a mentira. Descobrir dá pontos a quem adivinha; enganar dá pontos a quem conta."],
        ["Quais são boas ideias para duas verdades e uma mentira?", "Fatos pequenos e específicos funcionam melhor: seu primeiro emprego, uma comida que você odeia, um lugar onde já esteve. Toque em Me dá uma ideia no jogo para ver começos de frase sobre infância, viagens, o casal e mais."],
        ["Dá para jogar Duas verdades e uma mentira online?", "Sim. Escolha Online, convide os amigos ou seu par com um link e cada um joga no próprio celular. É grátis e não precisa baixar nada."],
      ],
    },
    minddial: {
      intro:
        "Jogue de graça o Mind Dial: um jogo de dicas para 2 a 8 jogadores. Cada carta é uma escala entre dois opostos, como Frio e Quente. Um jogador vê em segredo onde está o alvo e dá uma dica; os outros giram o ponteiro para encontrá-lo. A pontuação é do time, então é ótimo para casais, amigos e família. Passem um celular ou joguem em vários com um link.",
      howTo: [
        "Adicione os nomes (de 2 a 8), escolha 6 ou 10 cartas e toque em Começar.",
        "Quem dá a dica pega o celular, vê o alvo secreto e pensa numa dica que combine com esse ponto da escala. Fale em voz alta ou digite.",
        "Passe adiante: os outros leem a dica, arrastam o ponteiro até onde acham que está o alvo e confirmam.",
        "O alvo aparece: 4 pontos na mosca, 3 perto, 2 quase. Quem dá a dica muda a cada carta. No fim, somem os pontos do time.",
      ],
      tips: [
        "Uma boa dica fica no meio do caminho: entre Frio e Quente, \"sopa\" aponta mais quente que \"sorvete\".",
        "Conversem antes de confirmar. Discutir o ponteiro é metade da graça.",
        "Em vários celulares, cada um coloca seu ponteiro e o time fica com a média.",
      ],
      faq: [
        ["Como se joga Mind Dial?", "Um jogador vê um ponto escondido numa escala entre dois opostos e dá uma dica. Os outros giram o ponteiro até onde acham que ele está. Quanto mais perto, mais pontos para o time todo."],
        ["Quantas pessoas podem jogar?", "De 2 a 8, num celular compartilhado ou cada um no seu com um link de convite."],
        ["É grátis?", "Sim, grátis e no navegador, sem download nem conta."],
      ],
    },
    mash: {
      intro:
        "Jogue MASH online de graça: o clássico jogo de papel da escola que adivinha o futuro, numa folha de caderno. MASH são as quatro moradias: Mansão, Apartamento, Barraco e Casa. Escreva quatro opções para lua de mel, trabalho, bicho, veículo e encontro ideal (ou fique com nossas ideias), desenhe a espiral e o MASH conta até o seu futuro. Em casal? Escrevam as opções um do outro e riam muito.",
      howTo: [
        "Digite de quem é o futuro e preencha quatro opções por linha, ou toque no dado para novas ideias.",
        "Toque em Desenhar a espiral e em Parar quando quiser. O número de voltas é seu número mágico.",
        "O MASH conta por todas as opções e risca cada uma em que cai, pulando as linhas que já têm só uma.",
        "Quando cada linha tiver uma opção, esse é o seu futuro. Compartilhe, gire de novo ou faça o do seu par.",
      ],
      tips: [
        "Misture opções de sonho com bobagens: os futuros engraçados são os melhores para compartilhar.",
        "Em casal: escreva em segredo as opções do seu par e deixe ele desenhar a espiral.",
      ],
      faq: [
        ["O que significa MASH?", "São as iniciais em inglês de Mansion, Apartment, Shack e House: os quatro lugares onde você pode morar. As outras linhas você escolhe."],
        ["Como funciona a contagem?", "Seu número mágico conta por todas as opções que restam e risca cada uma em que cai, até cada linha ficar com uma só."],
        ["O que é o jogo MASH?", "Um jogo de adivinhação no papel dos tempos de escola: você escreve opções para casa, trabalho, bicho de estimação e mais, desenha uma espiral para tirar um número mágico e conta até sobrar um futuro. É só diversão."],
        ["Como jogar MASH no papel?", "Escreva MASH no alto, quatro opções em cada lista e desenhe uma espiral até alguém dizer pare; conte as voltas. Conte as opções com esse número, riscando a que cair, até sobrar uma em cada lista."],
      ],
    },
    fortune: {
      intro:
        "Jogue grátis o come-come de papel: o clássico da escola, feito para dois. Um mexe o papel, o outro escolhe uma cor e dois números, e a última aba revela a sorte. Quatro pacotes (Amor, Nosso futuro, Desafios a dois e Ideias de encontro), ou escreva suas oito sortes e mande o link para seu par.",
      howTo: [
        "Escolha um pacote. Seu par escolhe uma das quatro cores.",
        "O adivinho abre uma vez para cada letra da cor, para os lados e para cima, alternando. Seu par escolhe um dos números que aparecem.",
        "Ele abre essa quantidade de vezes. Seu par escolhe um último número e essa aba se levanta com a sorte.",
        "Pergunte de novo com o mesmo ou dobre um novo com oito sortes novas.",
      ],
      tips: [
        "Revezem: um mexe o papel, o outro escolhe, depois troquem.",
        "Desafios a dois e Ideias de encontro são para fazer de verdade: experimentem um hoje.",
        "Faça o seu: escreva oito frases fofas e mande o link para seu par abrir o adivinho que você fez.",
      ],
      faq: [
        ["Como funciona o come-come de papel?", "Escolha uma cor e ele abre uma vez por letra, escolha um número e ele abre essa quantidade de vezes, depois escolha um último número e levante a aba para ler a sorte."],
        ["Posso escrever minhas próprias sortes?", "Sim. Escolha Faça o seu, escreva oito sortes e jogue com elas ou mande o link para seu par."],
        ["É grátis?", "Sim. É grátis no navegador do celular ou do computador, sem download."],
        ["Como fazer um come-come de papel?", "Pegue um quadrado de papel, dobre os quatro cantos até o centro, vire e dobre os cantos de novo. Dobre ao meio nos dois sentidos e encaixe os dedos nos quatro bolsos. Escreva cores por fora, números por dentro e uma mensagem sob cada aba."],
        ["O que escrever no come-come de papel?", "Cores nas quatro faces de fora, oito números nas faces de dentro e oito mensagens sob as abas: perguntas, desafios ou planos. Aqui você pode escolher um pacote ou escrever suas próprias oito mensagens."],
      ],
    },
    coupleshow: {
      intro:
        "Jogue grátis o Show de perguntas para casal, um jogo de perguntas para casal: um programa de auditório retrô para dois, no estilo dos clássicos quizzes de recém-casados, num celular só. Em cada pergunta, quem é o assunto escolhe em segredo a própria resposta, passa o celular e o par adivinha. Acertou, pontuou: 10 na rodada 1, 20 na 2 e 30 na final. Três rodadas, doze perguntas, dois púlpitos e um grande botão vermelho.",
      howTo: [
        "Digitem os nomes e toquem em Começar o show.",
        "O cartão diz sobre quem é a pergunta. Essa pessoa escolhe a resposta enquanto a outra não olha.",
        "Passem o celular. O par adivinha; se acertar, ganha os pontos da rodada.",
        "Apertem o botão para a próxima pergunta. Depois de três rodadas, a final mostra quantos acertos vocês tiveram.",
      ],
      tips: [
        "Não pensem demais: o primeiro instinto costuma acertar.",
        "Conversem sobre cada erro. As surpresas são a melhor parte.",
        "A rodada 3 é sobre vocês e vale o triplo, então tudo pode virar.",
      ],
      faq: [
        ["Como jogar um show de casais em casa?", "Um responde em segredo uma pergunta sobre si mesmo, o outro adivinha e, se acertar, pontua. O Show dos Casais cuida das perguntas, da vez e dos pontos num celular só."],
        ["Os dois pontuam?", "Sim. Quem acerta leva os pontos, então os dois somam."],
        ["É grátis?", "Sim. É grátis no navegador, sem download e sem cadastro."],
        ["Como fazer um jogo de perguntas para casal em casa?", "Um responde em segredo uma pergunta sobre si e o outro tenta adivinhar; se bater, ganha pontos. O Show de perguntas para casal cuida das perguntas, da vez e dos pontos num só celular."],
        ["Quantas perguntas são?", "Cada show tem três rodadas de quatro perguntas, escolhidas de um grupo maior, então o próximo pergunta outras coisas."],
      ],
    },
    duet: {
      intro:
        "Ritmo a Dois é um jogo de ritmo grátis para dois no navegador. Um toca a melodia no keytar, o outro a bateria, e as notas descem por duas pistas no compasso da música. As notas douradas de dueto descem nas duas pistas ao mesmo tempo: acertem juntos para encher a Harmonia e ligar o modo Dueto com pontos em dobro. 24 músicas originais, da valsa à disco, três dificuldades e uma banda de tartarugas. Joguem num teclado, num celular com três botões para cada um, ou online em dois celulares com um link de convite.",
      howTo: [
        "O jogador 1 (rosa, a melodia) toca com A, S e D. O jogador 2 (azul, a bateria) toca com J, K e L ou as setas. No celular, cada um tem três botões embaixo.",
        "Aperte a tecla da faixa bem quando a nota chega à linha de baixo. Perfeito, Ótimo e Bom dão pontos; nota que passa direto é Erro.",
        "As notas douradas descem nas duas pistas ao mesmo tempo. Acertem juntos e a Harmonia sobe; acertos perfeitos também enchem, erros esvaziam.",
        "Com a Harmonia cheia começa o modo Dueto: cada ponto vale o dobro por oito tempos. Terminem a música para uma nota de S a D; cada música abre a próxima.",
      ],
      tips: [
        "Escutem além de olhar: as notas da melodia seguem a canção e as da bateria seguem o bumbo, a caixa e o chimbal.",
        "Contem juntos antes das notas douradas, em voz alta se ajudar. Acertá-las juntos vale muito mais que um combo longo sozinho.",
        "Comecem no Fácil: tem menos notas, sem chimbal, e elas caem mais devagar.",
      ],
      faq: [
        ["Dá para jogar em dois celulares?", "Sim. Escolha Online, crie uma mesa e mande o link para sua dupla: cada um toca a sua parte no próprio celular e a música começa nos dois ao mesmo tempo."],
        ["Dá para jogar sozinho?", "Não, Ritmo a Dois é feito para dois: um toca a melodia e o outro a bateria. Online você joga com alguém que não está do seu lado."],
        ["Como tirar S?", "Acertem cerca de 94% das notas juntos. Os perfeitos contam mais, e manter a Harmonia cheia dobra a pontuação."],
      ],
    },
    armory: {
      intro:
        "Jogue Armory Range grátis: um jogo de tiro em primeira pessoa em que você monta um arsenal e limpa um estande de tiro de inimigos. Compre armas, solte uma arma sobre a gêmea para melhorá-la e suba de uma pistola pequena até rifles com luneta, uma metralhadora de fita e uma minigun: 16 modelos em três séries e depois estrelas sem fim. No estande a arma atira sozinha enquanto a mira está num alvo, então a habilidade está em onde você mira e quando recarrega. Tiros na cabeça pagam o dobro, sequências multiplicam suas moedas e a caixa de suprimentos dá uma arma grátis a cada poucos minutos. Sem download, no computador ou no celular.",
      howTo: [
        "Toque em Jogar para começar a próxima missão. Os inimigos entram pelas portas e se escondem atrás de caixas e barris.",
        "Mire com o mouse ou arrastando o dedo no celular. A arma atira sozinha enquanto a mira está em alguém; um clique ou segurar o botão também atira.",
        "O anel de cada inimigo enche antes de ele atirar em você. Derrube primeiro quem estiver com o anel quase cheio e não deixe sua barra de vida zerar.",
        "Aperte R (ou Recarregar no celular) para recarregar. Aperte de novo quando a barra estiver na marca dourada para uma recarga perfeita: pente cheio na hora e mais dano até ele acabar.",
        "Abra o Arsenal (o botão no topo ou E) para comprar armas. Solte uma arma sobre a gêmea para subir de nível e toque numa arma para segurá-la. Cada arma da prateleira também rende moedas.",
        "A aba Munição vende balas pesadas, pentes estendidos, mãos rápidas e pontas ocas. Conclua missões para ganhar moedas e até três estrelas, e jogue de novo as que já venceu.",
      ],
      tips: [
        "Mire na cabeça: causa o dobro de dano, e uma eliminação na cabeça paga o dobro.",
        "Mantenha a sequência: a cada três eliminações sem levar dano o multiplicador de moedas sobe, até ×2,5.",
        "Junte um par antes de comprar de novo: os preços sobem a cada arma comprada e juntar não custa nada.",
        "Abra a caixa de suprimentos assim que ela tremer: dá uma arma grátis, às vezes um nível acima.",
        "Escudos bloqueiam tiros no corpo: espere a cabeça aparecer ou use um rifle de precisão.",
        "Com um rifle de precisão, um tiro fatal na cabeça aproxima a visão, e um de um tiro só desacelera o tempo por um instante.",
        "Recarregue entre as ondas, não no meio do combate, e tente acertar sempre a marca dourada.",
      ],
      faq: [
        ["Armory Range é grátis?", "Sim. Roda no navegador em gamelake.com, sem download nem cadastro, no computador, tablet ou celular."],
        ["Como melhoro uma arma?", "Solte uma arma sobre outra do mesmo nível no arsenal. O par vira uma arma do nível seguinte, com mais dano e mais moedas por segundo."],
        ["Quantas armas existem?", "Dezesseis modelos, da pistola Pip à minigun Spinner, em três séries: Field, Mk II com anel dourado e Mk III com anel ciano. Depois do nível 48 as armas ganham estrelas."],
        ["Fico com as moedas se perder uma missão?", "Sim. Cada eliminação paga na hora e você fica com ela, ganhando ou perdendo. Concluir a missão soma um bônus e até três estrelas."],
        ["Ganho moedas quando não estou jogando?", "Sim. Sua prateleira continua rendendo pela metade por até duas horas com o jogo fechado."],
        ["Preciso clicar para atirar?", "Não. A arma atira sozinha enquanto a mira está num alvo, então você pode se concentrar em mirar, acertar a cabeça e recarregar."],
        ["Posso jogar contra um amigo?", "Sim. Desafie um amigo dá aos dois os mesmos inimigos e a mesma arma emprestada por dois minutos; vencem os abates, os tiros na cabeça e terminar rápido e com vida."],
      ],
    },
    riftpatrol: {
      intro:
        "Jogue Rift Patrol grátis: um jogo de tiro sobre trilhos em que monstros saem de fendas abertas por toda uma rua da cidade. A câmera leva você rua acima, parada a parada, e vira para onde eles surgem: uma fenda no asfalto, outra ao lado de uma garagem, o portão de um pátio escuro ou um buraco no céu que derruba um diabinho na sua frente. Você mira e atira. Quando um monstro vai atacar, uma mira se fecha sobre ele, verde, amarela e vermelha: atire antes que ela trave. Limpe uma parada e a fenda se fecha. Tiros na cabeça enchem a Fúria, que desacelera o tempo. O mapa 1 termina com o Rei Bruto.",
      howTo: [
        "Aperte Jogar: a câmera sobe a Rua Quatro até a primeira fenda.",
        "Mire e clique para atirar, ou toque no celular. São seis balas: R, botão direito ou o botão Recarregar.",
        "Quando um monstro vai atacar, uma mira se fecha sobre ele do verde ao vermelho. Atire antes que trave ou você perde uma vida.",
        "Limpe cada parada e a câmera vira para o próximo lugar. No fim, atire nos olhos do Rei Bruto quando ele ergue a maça.",
      ],
      tips: [
        "Mire na cabeça: dano dobrado, pontos dobrados e enche a Fúria.",
        "Atire primeiro na mira mais vermelha, não no monstro mais perto.",
        "Se abrir uma fenda no céu, um diabinho vai cair bem na sua frente.",
        "Recarregue enquanto a câmera anda, não quando uma mira está vermelha.",
      ],
      faq: [
        ["Rift Patrol é grátis?", "Sim. Roda no navegador, sem download e sem cadastro, no computador ou no celular."],
        ["O que significa a mira sobre um monstro?", "Que ele vai atacar. Ela começa larga e verde, fecha no amarelo e fica vermelha logo antes do golpe."],
        ["Como venço o Rei Bruto?", "Atire nos olhos brilhantes quando ele ergue a maça: dois acertos o atordoam. Derrube os diabinhos que ele chama."],
      ],
    },
    hardest: {
      intro:
        "Jogue de graça O Jogo Mais Difícil: um jogo de desviar visto de cima em que você leva um cubo vermelho da área verde de saída até a chegada dourada enquanto esferas azuis varrem o chão em padrões fixos. Pegue todas as moedas, descanse nas áreas verdes e conte seus erros em 40 fases divididas em quatro mundos. É o jogo mais difícil do mundo? Passe do mundo Tempestade e conte pra gente. Sem download, no computador ou no celular.",
      howTo: [
        "Escolha um mundo e uma fase na tela inicial e aperte Jogar. Cada fase vencida libera a próxima.",
        "Mova com as setas ou WASD. No celular, encoste o dedo em qualquer lugar e arraste para onde quer ir; o cubo anda enquanto você segura e para quando você solta.",
        "Encostar numa esfera azul é um erro: você volta para a última área verde que alcançou, e as moedas que pegou desde então voltam também. Um cubo vermelho fantasma marca o lugar.",
        "Pegue todas as moedas douradas e chegue à chegada dourada para vencer a fase. Aperte R ou o botão de reiniciar na barra para recomeçar a fase quando quiser.",
      ],
      tips: [
        "Observe antes de andar. Cada esfera repete o mesmo caminho na mesma velocidade, então um espaço que abre uma vez vai abrir de novo.",
        "Fique parado numa área verde até as esferas estarem onde você quer e então vá de uma vez.",
        "Pegue uma moeda e volte direto para uma área segura: a moeda só fica sua quando você chega com ela numa área verde.",
        "Siga uma esfera pela trilha dela em vez de ir de encontro a ela. Logo atrás de uma esfera é o lugar mais seguro.",
        "Use os cubos fantasma. Se eles se juntam num ponto, é ali que o seu tempo está errado.",
        "Andar na diagonal não é mais rápido que em linha reta: corte caminho só quando o trajeto for mesmo mais curto.",
        "Travou? O Me Ensina manda o fantasma do Hops pela fase ao seu lado. Siga uma vez e depois tente sozinho; essa partida não conta no ranking.",
      ],
      faq: [
        ["O jogo é justo?", "Sim. As esferas seguem padrões fixos que dependem só do tempo, nunca de onde você está. Toda fase foi vencida por um jogador de teste que pode adiantar ou atrasar um pouco cada movimento, então todas dão para passar com habilidade."],
        ["Os erros custam alguma coisa?", "Não. Os erros são contados, não punidos. Sem erros você ganha três estrelas, com até três erros duas, e senão uma."],
        ["Quantas fases são?", "Quarenta fases em quatro mundos de dez: Patrulha, Engrenagens, Labirinto e Tempestade."],
        ["Dá para jogar no celular?", "Sim. Segure o celular em pé e a fase gira para a saída ficar embaixo; arraste em qualquer lugar da tela para mover."],
        ["O que conta no ranking?", "As estrelas que você ganhou em todas as fases vencidas, então menos erros em mais fases fazem você subir."],
      ],
    },
    streetfootball: {
      intro:
        "Futebol de rua é um jogo de futebol 3D grátis no seu navegador: um contra um numa quadra dentro de um velho galpão. Corra, pule, cabeceie, chute a bola de primeira, dê carrinho e encha a barra Super para um chute em chamas que derruba o adversário. Toque em Jogar e você encontra um adversário em segundos, ou mande a um amigo o link da tela inicial e joguem online. A partida dura 90 segundos; se empatar, quem marcar primeiro vence. Sem download e sem cadastro.",
      howTo: [
        "Ande com A e D (ou as setas) e pule com W. O gol que você ataca fica do outro lado; o seu fica atrás de você.",
        "Aperte Espaço para chutar. No chão é um chute ao gol; no ar, um voleio. Segure para o gol para um chute forte e rasteiro, ou para trás para uma cavadinha.",
        "Aperte E para pular e cabecear. Uma cabeçada no alto do pulo manda a bola para o gol.",
        "Aperte S para dar carrinho. Se chegar antes na bola, ela sai disparada; se só derrubar o jogador, é falta. A segunda falta dá amarelo e a terceira vermelho, que dá um gol ao outro lado.",
        "Com a bola atrás de você, aperte Espaço: da altura do joelho para cima sai uma bicicleta; no chão, um giro que termina em chute. Ao correr para trás sobre uma bola rolando, você gira com ela sozinho.",
        "Cada bom toque enche a barra Super. Cheia, seu próximo chute ou cabeçada é um Super: a bola pega fogo e derruba quem atingir.",
      ],
      tips: [
        "Não persiga a bola até a boca do seu gol: passe por ela e deixe o giro tirá-la de lá.",
        "Guarde o Super para uma bola na frente do gol. Se acertar o adversário, ele cai, mas a bola volta.",
        "Só dê carrinho quando for chegar antes na bola. Com duas faltas, você está a um carrinho de dar um gol.",
        "As cabeçadas ganham as bolas altas. Pule cedo quando a bola estiver caindo na sua direção.",
      ],
      faq: [
        ["Posso jogar com um amigo?", "Sim. A tela inicial tem um link pronto para o seu amigo: mande e a partida começa nas duas telas quando ele abrir."],
        ["Posso jogar no celular?", "Sim. Vire o celular de lado; os botões na tela servem para andar, pular, cabecear, dar carrinho e chutar."],
        ["Por que a bola em cima do gol não contou?", "O gol só vale se a bola entrar por baixo do travessão. O alto de cada gol é fechado com rede, e a bola volta para o jogo."],
        ["O jogo está pronto?", "É um teste: é novo e ainda está sendo ajustado. Se algo parecer errado, avise em Informar um problema embaixo do jogo."],
      ],
    },
    penalty: {
      intro:
        "Disputa de Pênaltis é um jogo de pênalti em 3D grátis no navegador. Cinco cobranças para cada um contra o Hops e depois morte súbita: você bate e defende. Deslize através da bola para colocar o chute, curve o gesto para mandar com efeito no ângulo ou dê uma cavadinha no goleiro que pula antes. No gol, leia a corrida do batedor e pule na batida. Jogue contra o Hops no Fácil, Normal ou Difícil, ou contra um amigo online com um link. Sem download, sem cadastro e sem dinheiro: é só futebol.",
      howTo: [
        "Para chutar, deslize da bola até o ponto do gol que você quer. Quanto mais rápido, mais forte; só o último movimento conta, então solte com o dedo ainda em movimento.",
        "Curve o gesto para dar efeito: se ele faz uma curva para a esquerda, a bola vai para a esquerda; para a direita, para a direita. Gesto reto, chute reto.",
        "Toque em Cavadinha (ou segure Shift no computador) para uma bola que cai embaixo do travessão, ótima contra goleiro que pula cedo.",
        "No gol, deslize para onde quer pular. Pule na hora da batida: se pular antes, um bom batedor vê e chuta no outro canto.",
        "Cada um bate cinco pênaltis. Se empatar, vai para a morte súbita: uma cobrança para cada até um marcar e o outro errar.",
      ],
      tips: [
        "Rasteiro e forte no canto vence o goleiro mais vezes do que um chute fraco no ângulo. Guarde o ângulo para quando tiver força de verdade.",
        "Varie os cantos. No Normal e no Difícil, o Hops lembra onde você bate e começa a acertar.",
        "Repare na corrida: uma corrida aberta por um lado costuma cruzar a bola. Toque no rosto do Hops para uma dica.",
      ],
      faq: [
        ["Dá para bater pênaltis contra um amigo?", "Sim. Escolha Jogar online e mande o link. Vocês dois escolhem ao mesmo tempo, o chute e o pulo, e a cobrança aparece nas duas telas."],
        ["É um jogo de apostas?", "Não. É um jogo de futebol grátis, sem dinheiro, sem apostas e sem prêmios. Você joga pelo placar e pela posição no ranking."],
        ["Dá para jogar no celular?", "Sim. Segure o celular em pé e deslize com o polegar. No computador, joga com o mouse."],
        ["Como dou efeito na bola?", "Faça o gesto em curva. Quanto mais curvo, mais efeito, e o medidor mostra enquanto você desliza."],
      ],
    },
    pool: {
      intro:
        "Sinuca é um jogo de sinuca bola 8 grátis, direto no navegador. Quebre o triângulo, escolha lisas ou listradas, limpe o seu grupo e enterre a bola 8 na caçapa que você cantar. A mesa joga como uma de verdade: a branca aceita bola rolada, puxada e efeito lateral, as bolas se arrastam no contato e voltam certinho nas tabelas. Enfrente o Hops no Fácil, Médio ou Difícil, ou passe o mesmo celular entre dois jogadores. Sem baixar nada, sem cadastro.",
      howTo: [
        "Arraste em qualquer ponto da mesa para girar o taco em volta da bola branca. O dedo não faz o taco \"pular\": ele gira conforme a distância que você arrasta. Toque numa bola para mirar direto nela e use a barrinha embaixo da mesa para os ajustes finos.",
        "Puxe a barra de força, à direita, para baixo e solte para tacar. Quanto mais você puxa, mais forte é a tacada. Na vista de cima, também dá para pegar o taco atrás da bola e puxar para trás.",
        "Toque na branca, no canto da tela, para dar efeito: bata embaixo para puxar a branca de volta, em cima para ela seguir em frente, e dos lados para efeito lateral.",
        "A primeira bola que você embolsa depois da quebra define o seu grupo: lisas (1–7) ou listradas (9–15). Embolse as sete e depois vá na 8. Antes da 8, você escolhe a caçapa, e se ela cair em outra, você perde o jogo.",
        "Falta dá bola na mão para o adversário: embolsar a branca, tocar primeiro numa bola do grupo errado, não tocar em nada, ou nenhuma bola encostar na tabela depois do contato.",
      ],
      tips: [
        "Pense sempre na jogada seguinte: depois de embolsar, onde a branca vai parar? Um pouco de puxada ou de rolada deixa a próxima bola fácil.",
        "Na quebra, bata na bola da frente em cheio e com força. Quebra mansa deixa o triângulo fechado e entrega a mesa aberta para o adversário.",
        "Sem bola boa para embolsar, jogue de defesa: leve a branca para trás das suas bolas e deixe o adversário sem caminho livre.",
      ],
      faq: [
        ["Dá para jogar sinuca com um amigo?", "Dá sim. Escolha Passa e Joga e entregue o celular depois de cada jogada, ou dividam o mesmo computador."],
        ["O que acontece se eu embolsar a 8 antes da hora?", "Você perde a partida, igualzinho na sinuca de verdade. A única exceção é embolsar a 8 na quebra: ela volta para a marca."],
        ["Como dou efeito na bola branca?", "Toque na bolinha branca no canto e arraste o ponto vermelho: embaixo para puxar, em cima para seguir, nos lados para efeito lateral. A ponta do taco acompanha."],
        ["Dá para jogar no celular?", "Dá. No celular a mesa fica na vertical, ocupando a tela de cima a baixo, com os controles ao alcance dos polegares."],
      ],
    },
    seesaw: {
      intro:
        "Gangorra é um jogo cooperativo de equilíbrio para dois, grátis no navegador. Dois amigos dividem uma tábua sobre um apoio: pule numa ponta e a outra joga sua dupla para o alto. Use esses lançamentos para pegar todos os petiscos da tela. Jogue num teclado, num celular com controles para cada um, ou online em dois celulares com um link. São 36 fases em três mundos, com pinguins, coelhinhos ou sal e pimenta.",
      howTo: [
        "O jogador 1 anda com A e D, pula com W e dá um pisão com S. O jogador 2 usa as setas. No celular, cada um usa um lado da tela.",
        "Fique numa ponta da gangorra. Quando sua dupla cair na outra ponta, a sua sobe e joga você para o alto.",
        "Quanto mais forte a queda, mais alto o lançamento: caia de um bloco alto ou aperte para baixo no ar para dar um pisão.",
        "Enquanto voa, vá para a esquerda ou a direita para alcançar um petisco ou uma beirada. Pegue todos os petiscos para passar de fase; seja rápido para ganhar três estrelas.",
      ],
      tips: [
        "Antes de lançar, veja se quem vai voar está bem na ponta da tábua: é ali que o lançamento vai mais alto.",
        "Errou? A tábua fica inclinada para o seu lado, então sua dupla só precisa pular de novo.",
        "Longe um do outro? Escolha Online e mande o link: cada um joga no seu celular.",
      ],
      faq: [
        ["Dá para jogar em dois celulares?", "Dá. Escolha Online, crie uma mesa e mande o link para sua dupla: cada um joga no próprio celular."],
        ["Duas pessoas podem jogar num celular?", "Sim. Em Dois jogadores cada um tem botões no seu lado da tela: esquerda, direita, pular e pisão."],
        ["Como ganho três estrelas?", "Pegue todos os petiscos rápido. Cada fase tem um tempo-alvo: bata-o para três estrelas ou demore um pouco mais para duas."],
      ],
    },
    threelegged: {
      intro:
        "Corrida de três pernas é um jogo grátis de corrida de três pernas em dupla, direto no navegador. Você e seu parceiro estão com as pernas de dentro amarradas por uma fita vermelha, e só correm bem se andarem como um só: os dois tocam Passo em cada batida da música e Pular juntos em cada barreira. Disputem a Copa do Dia do Esporte, de três corridas, contra os times do Hops num teclado (uma ou duas duplas), num celular na horizontal ou online com até quatro duplas, cada um no seu aparelho. Sem download.",
      howTo: [
        "Toque Passo em cada batida. As batidas se revezam: na JUNTA as pernas amarradas avançam, no FORA as de fora. Siga os quadrados da trilha de passos e toque quando cada um chegar à linha amarela.",
        "Os dois tocam em cada batida. No ritmo e juntos, vocês dão uma passada inteira; um pouco fora do ritmo, balançam e ficam lentos; perdendo uma batida (ou tocando duas vezes), tropeçam, e dois tropeços seguidos derrubam vocês.",
        "Quando aparecer “Pulem juntos!”, os dois tocam Pular em menos de um quarto de segundo, logo antes da barreira. Pulando tarde, vocês batem nela e caem.",
        "Num teclado, o jogador 1 dá o passo com A e pula com W, o 2 dá o passo com L e pula com I; uma segunda dupla usa V e F, N e J. Num celular na horizontal, cada um tem um botão grande de Passo e um de Pular no seu canto.",
        "Uma copa tem três corridas: Aquecimento, Barreiras e A final, cada uma um pouco mais rápida. Cada corrida dá 4, 3, 2 ou 1 ponto pela posição, e a dupla com mais pontos ganha a copa.",
      ],
      tips: [
        "Toque no ritmo, não o mais rápido possível: um toque a mais conta como tropeço.",
        "Contem em voz alta, “junta, fora, junta, fora”. Duplas que conversam ficam no passo.",
        "Uma sequência longa de passadas no ritmo deixa vocês um pouco mais rápidos a cada vez: uma corrida limpa vence uma afobada.",
      ],
      faq: [
        ["Quantas pessoas podem jogar?", "Dois jogadores formam uma dupla. Joguem uma dupla num celular, uma ou duas num teclado, ou de 2 a 8 pessoas online, duas por dupla. O Hops corre nas raias vazias e faz dupla com quem chega sozinho."],
        ["Como ganhar uma corrida de três pernas?", "Ficando no passo: os dois mexem juntas as pernas amarradas e depois juntas as de fora, numa contagem constante. Passos curtos e iguais vencem passos longos e apressados, e conversar (“junta, fora”) mantém vocês unidos."],
        ["É grátis?", "Sim. É grátis no navegador do celular e do computador, sem download e sem cadastro."],
        ["Dá para jogar online com amigos?", "Sim. Escolha Online e convide amigos com um link ou código, ou use a partida rápida. Cada um controla uma perna de uma dupla no próprio aparelho."],
      ],
    },
    dominorush: {
      intro:
        "Domino Rush é um jogo io grátis para 16 jogadores, direto no navegador, e cada um joga por si. Você corre por uma grande pista de papel e, a cada passo, deixa uma peça de dominó em pé atrás de você: sua fila. Os pacotes no chão enchem sua mão. Derrube sua fila e uma onda corre por ela a partir da ponta mais perto de você; cada peça que cai é um ponto seu. Uma peça caindo também derruba qualquer peça em pé ali perto, inclusive as dos outros, e esses pontos são seus, então cruze a fila de um rival antes de derrubar. Mas se uma onda que outro começou subir toda a sua fila enquanto você está na ponta dela, você é derrubado. Jogue agora e caia numa pista que já está rolando, ou abra uma sala de festa e chame os amigos. Sem cronômetro, sem download e sem cadastro.",
      howTo: [
        "Guie com o mouse, as setas ou WASD. No celular, arraste em qualquer ponto da pista e você corre para lá.",
        "Passe pelos pacotes para encher a mão. Cada pacote dá cinco peças e, enquanto tiver peças, você deixa uma em pé a cada passo.",
        "Derrube com Espaço, um clique ou o botão grande Derrubar no celular. Uma onda corre pela sua fila a partir da ponta mais perto e cada peça que cai vale um ponto. A próxima peça começa uma fila nova.",
        "Uma peça caindo derruba qualquer peça em pé logo ao lado, seja de quem for. Cruze a fila de um rival e depois derrube: sua onda pula para a fila dele e cada peça dele que cai é ponto seu.",
        "Fique de olho na sua fila. Quando seu corredor pisca em vermelho, uma onda que não foi você que começou está subindo por ela. Derrube na hora: sua própria onda a partir da sua ponta te protege.",
        "Se a onda de outro chegar à peça mais nova da sua fila enquanto você está do lado, você é derrubado e vê o cartão final: pontos, maior derrubada, melhor posição e tempo.",
      ],
      tips: [
        "Derrube sempre que houver corredores por perto. Uma fila longa vale muito, mas é também um pavio longo.",
        "Os melhores pontos vêm das filas dos outros. Procure uma fila longa por perto, cruze e derrube.",
        "Mantenha a mão cheia. Sem peças você não deixa fila e não tem nada para derrubar.",
        "Filas que se cruzam caem juntas. Antes de atravessar uma fila longa, pense em qual onda pode chegar primeiro.",
        "Um anel vermelho em volta do seu corredor é perigo. Derrubar na hora quase sempre resolve.",
      ],
      faq: [
        ["O que é Domino Rush?", "Domino Rush é um jogo io de navegador para 16 jogadores. Você monta uma fila de dominó correndo e derruba para fazer pontos, e uma onda pode pular da sua fila para a dos outros."],
        ["Joga-se em equipe?", "Não. Cada um joga por si. O Hops ocupa os lugares vazios com nomes comuns, então a pista está sempre cheia."],
        ["Como sou eliminado?", "Só por uma onda que outro começou. Se ela subir sua fila até a peça mais nova enquanto você está do lado, você é derrubado. Derrubar sua fila antes te protege."],
        ["Perco os pontos se for derrubado?", "Não. Cada peça que caiu para você fica no seu placar. A partida acaba e o cartão final mostra o total."],
        ["Como jogo com amigos?", "Escolha Sala de festa, convide com o link ou o código e escolha quantos lugares são para pessoas. Todo mundo corre na mesma pista e o Hops joga nos lugares vazios."],
        ["Domino Rush é grátis?", "Sim. É grátis no navegador do celular, do tablet e do computador, sem download e sem cadastro. Entre na sua conta para aparecer no ranking."],
      ],
    },
    shadowtag: {
      intro:
        "Shadow Tag é um jogo io de pega-pega grátis para 16 jogadores, direto no navegador, e cada um joga por si. O sol cruza o céu sobre o pátio de uma escola e cada jogador faz sombra para o lado oposto: longa de manhã e no pôr do sol, curta ao meio-dia e maior quanto maior você for. Ponha sua sombra em cima de um rival e o brilho dele passa para você. Cubra inteiro um jogador menor por um instante e ele é pego, e metade do brilho dele é sua. A sombra das árvores é segura, e à noite ninguém pode ser pego. Jogue agora e caia num pátio que já está rolando, ou abra uma sala de festa e chame os amigos. Sem cronômetro, sem download e sem cadastro.",
      howTo: [
        "Guie com o mouse, as setas ou WASD. No celular, arraste em qualquer ponto do pátio e você corre para lá.",
        "Passe por cima das faíscas de sol espalhadas pelo pátio para pegá-las. Cada uma soma brilho, e mais brilho deixa você maior.",
        "Olhe o sol no alto da tela. As sombras apontam para o lado oposto: oeste de manhã, norte ao meio-dia, leste no pôr do sol, e ficam mais longas no começo e no fim do dia.",
        "Fique de um jeito que sua sombra caia sobre outro jogador e o brilho dele passa para o seu. Se um jogador menor ficar inteiro na sua sombra por um instante, ele é pego e você leva metade do brilho dele.",
        "Fuja da sombra dos maiores. Um anel enche em volta de você enquanto uma sombra te cobre inteiro: dê um arranque antes que ele feche, ou corra para a sombra de uma árvore, onde nada te rouba nem te pega.",
        "Dê um arranque com Espaço, um clique ou o botão redondo Arranque no celular. Ele é curto e demora um pouco para voltar, então use para fugir ou para alcançar.",
        "Se for pego, você vê o cartão final: seu maior brilho, quantos você pegou, sua melhor posição e seu tempo no sol.",
      ],
      tips: [
        "Cace no nascer e no pôr do sol. Sombras longas vão longe: é quando os grandes pegam os pequenos, e quando você deve se esconder se for pequeno.",
        "Ao meio-dia é seguro pegar faíscas no aberto: as sombras são curtas e é difícil pegar alguém.",
        "Só alguém maior pode te pegar, mas a sombra de qualquer um rouba brilho. Não fique parado perto dos outros.",
        "A sombra das árvores anda com o sol. Veja onde ela está antes de correr para lá.",
        "Muito brilho vai caindo atrás de você em faíscas. Continue se mexendo e pegando para ficar no topo.",
      ],
      faq: [
        ["O que é Shadow Tag?", "Shadow Tag é um jogo io de navegador para 16 jogadores em que as sombras fazem o pega-pega. Sua sombra rouba brilho de quem estiver nela, e a sombra de um jogador maior pode pegar um menor."],
        ["Joga-se em equipe?", "Não. Cada jogador joga por si. O Hops ocupa os lugares vazios com nomes comuns, então o pátio está sempre cheio."],
        ["Por que não consigo pegar alguém maior que eu?", "Para pegar, o outro jogador precisa ficar inteiro dentro da sua sombra, e uma sombra é só um pouco mais larga que quem a faz. Mesmo assim você pode roubar brilho de alguém maior."],
        ["O que acontece à noite?", "No fim de cada dia o sol se põe por alguns segundos. À noite não há sombras, então ninguém rouba nem pega, e depois começa uma nova manhã."],
        ["Como jogo com amigos?", "Escolha Sala de festa, convide os amigos com o link ou o código e escolha quantos lugares são para pessoas. Todo mundo corre no mesmo pátio e o Hops joga nos lugares vazios."],
        ["Shadow Tag é grátis?", "Sim. É grátis no navegador do celular, do tablet e do computador, sem download e sem cadastro. Entre na sua conta para pôr seu maior brilho no ranking."],
      ],
    },
    fireflychoir: {
      intro:
        "Firefly Choir é um jogo io de ritmo grátis para 16 jogadores, direto no navegador. Você guia um coro de vaga-lumes por um jardim murado à meia-noite, e o jardim inteiro segue um só ritmo. Pisque na batida e seu coro canta: um anel de luz se espalha e todos os vaga-lumes soltos dentro dele se juntam a você. Continue piscando no ritmo para fazer uma sequência, porque quanto mais longa, mais forte o canto, e um canto mais forte perto de outro coro rouba vaga-lumes dele. Se piscar fora do ritmo, a sequência perde um passo e você fica em silêncio por um instante: quem vence é o ritmo, não a pressa. Jogue e você cai num jardim que já está rolando, ou abra uma sala de festa e chame os amigos. Sem tempo limite, sem download e sem cadastro.",
      howTo: [
        "Guie seu vaga-lume com o mouse, as setas ou WASD. No celular, arraste em qualquer parte do jardim e seu coro vira para lá.",
        "Escute a batida ou olhe o anel pontilhado em volta do seu coro: ele fecha em você a cada batida, e os pontos embaixo contam as batidas de cada frase.",
        "Pisque na batida com Espaço, um clique ou o botão redondo Piscar no celular. Seu coro canta e todos os vaga-lumes soltos dentro do anel de luz se juntam.",
        "Pisque batida após batida para fazer uma sequência. Cada piscada no ritmo toca uma nota mais alta, seu anel vai mais longe e seu canto fica mais forte.",
        "Cante perto de outro coro com um canto mais forte e alguns vaga-lumes dele passam para você. Uma piscada fora do ritmo tira um passo da sequência e te silencia por um instante, e um coro que para de cantar vai se espalhando.",
        "Se for vencido quando seu coro estiver quase no fim, ele se espalha e você vê seu resumo: seu maior coro, quanto do jardim iluminou, sua melhor sequência e seu tempo.",
      ],
      tips: [
        "Conte junto: um, dois, três, quatro. Uma piscada firme em cada batida vale muito mais que tocar rápido, que só te silencia.",
        "Só vá para cima de outro coro quando a sua sequência for maior que a dele. Confira antes de chegar perto.",
        "Coros muito grandes voam mais devagar e são fáceis de alcançar. Um coro pequeno com uma sequência longa pode roubar de um gigante.",
        "Continue piscando mesmo sem nada por perto. A sequência fica pronta para a próxima briga e o coro não se espalha.",
        "Ligue o som: a batida toca baixinho e as notas que você canta sobem com a sequência, então dá para ouvir quando está no ritmo.",
      ],
      faq: [
        ["O que é Firefly Choir?", "Firefly Choir é um jogo io de navegador que se joga no ritmo. Cada jogador guia um coro de vaga-lumes, e piscar no ritmo é como você junta mais e rouba de outros coros."],
        ["Tocar rápido ajuda?", "Não. Uma piscada fora do ritmo tira um passo da sequência e te silencia por um instante, então o ritmo constante sempre vence."],
        ["Quantas pessoas jogam num jardim?", "Dezesseis coros. O pessoal entra quando quiser e o Hops guia cada coro livre, então o jardim está sempre cheio."],
        ["Como jogo com amigos?", "Escolha Sala de festa, chame os amigos pelo link ou código e escolha quantos lugares são para pessoas. Cada um guia o próprio coro."],
        ["Firefly Choir é grátis?", "Sim. É grátis no navegador do celular, tablet e computador, sem download e sem cadastro. Entre na sua conta para colocar seu maior coro no ranking."],
      ],
    },
    kitefight: {
      intro:
        "Kite Fight é um jogo de pipa online grátis para 16 jogadores em duplas, direto no navegador. Sua pipa voa sobre um mar dourado de nuvens e deixa a linha atrás dela. Pegue carretéis para aumentar a linha e corte as pipas rivais passando pela linha delas. A parte dourada de cada linha, logo perto da pipa, é o pescoço: passe por ali e aquela pipa vai embora de vez. Passe pela linha mais atrás e só a ponta velha cai, em forma de carretéis que qualquer um pode pegar. Jogue agora e você entra num céu que já está rolando, ou abra uma sala e chame os amigos. Sem tempo, sem download e sem cadastro.",
      howTo: [
        "Guie com o mouse, as setas ou WASD. No celular, arraste em qualquer lugar do céu e a pipa vira para lá.",
        "Sua pipa nunca para. Por onde ela voa fica a linha, e a linha tem o tamanho do número no alto da tela.",
        "Passe pelos carretéis nas nuvens para pegá-los: cada um soma um metro de linha. Os carretéis dourados vêm de linhas cortadas e somem depois de meio minuto.",
        "Passe pela linha de outra pipa para cortar. No pescoço dourado e brilhante perto da pipa, ela vai embora; mais atrás, você corta a ponta velha e ela cai em carretéis.",
        "Segure Puxar (Espaço, o botão esquerdo do mouse ou o botão redondo no celular) para voar mais rápido. Puxar gasta linha, então use para fugir e atacar.",
        "A linha do seu parceiro é sempre segura para você, e a sua para ele. Quando cortam o seu pescoço, aparece o cartão final: sua linha mais longa, as pipas cortadas, o tempo no céu e sua melhor posição.",
      ],
      tips: [
        "Olhe para onde as pipas rivais estão indo, não só onde estão. Se uma virar para o seu pescoço, vire forte ou puxe.",
        "Linha longa dá pontos, mas também é um alvo grande. Deixe-a enrolada perto do seu parceiro.",
        "Corte a ponta velha dos rivais quando estiverem perto: os carretéis caem bem na sua frente.",
        "Ataque o pescoço de lado, não de frente, para o seu próprio pescoço ficar atrás de você.",
        "Use Puxar em rajadas curtas. Dois segundos na hora certa valem mais que dez de linha desperdiçada.",
      ],
      faq: [
        ["O que é Kite Fight?", "Kite Fight é um jogo io de navegador inspirado no velho corte de pipa, em que cada um tenta cortar a linha do outro. Aqui a linha de cada pipa é o caminho que ela voou, e passar sua pipa por ela corta a linha."],
        ["O que é a parte dourada da linha?", "É o pescoço: os últimos 15 metros de linha perto de cada pipa. Passe pelo pescoço de um rival e a pipa dele vai embora; mantenha o seu longe das outras pipas."],
        ["Quantas pessoas jogam no mesmo céu?", "Dezesseis pipas, em oito duplas. O pessoal entra a qualquer hora e o Hops empina em cada lugar vazio, então o céu está sempre cheio."],
        ["Como jogo com amigos?", "Escolha Sala da galera, chame os amigos pelo link ou código e decida quantos lugares são para pessoas. Amigos em lugares vizinhos empinam na mesma dupla."],
        ["Kite Fight é grátis?", "Sim. É grátis no navegador do celular, tablet e computador, sem download e sem cadastro. Entre na sua conta para colocar sua linha mais longa no ranking."],
      ],
    },
    goosquad: {
      intro:
        "Goo Squad é um jogo io grátis para 16 jogadores em esquadrões de dois, direto no navegador. Cada blob é uma gota brilhante de gosma sobre um tapete de corte verde: saia do território do seu esquadrão, trace uma linha e volte para conquistar tudo o que ela fecha. Esmague rivais tocando as linhas deles, reviva seu parceiro quando ele for esmagado e una as voltas de vocês para conquistas enormes. Ao jogar, você entra numa sala que já está rolando, ou abra uma sala de festa e convide os amigos. Sem cronômetro, sem download e sem cadastro.",
      howTo: [
        "Dirija com o mouse, as setas ou WASD. No celular, arraste em qualquer lugar do tapete e seu blob vai para lá.",
        "No território do seu esquadrão você está seguro. Assim que sai dele, seu blob deixa uma linha de gosma para trás.",
        "Volte ao seu território e a linha, com tudo o que ela separa da borda do tapete, vira gosma do seu esquadrão. A área listrada mostra o que você conquistaria se voltasse agora.",
        "Toque a linha de outro esquadrão para esmagar aquele blob. Se alguém tocar a sua linha ou você cruzar a própria, quem é esmagado é você.",
        "Quando a linha do parceiro encosta na sua, vocês dois conquistam juntos: uma costura. Um blob esmagado deixa um fantasma por 5 segundos; o parceiro o revive encostando nele e um rival o estoura. Dá para reviver só uma vez a cada 45 segundos.",
        "Quando seu fantasma some, aparece seu cartão: sua maior parte do tapete, quantos você esmagou e quanto tempo durou. Jogar de novo coloca você ao lado do parceiro.",
      ],
      tips: [
        "Comece com voltas curtas que saem e voltam perto: muitas conquistas pequenas e seguras somam rápido.",
        "Observe quem está perto da sua linha, não só para onde você vai. Volte para casa assim que um rival virar para você.",
        "Planejem as voltas em dupla: um traça um lado, o outro o outro lado, e vocês se encontram no meio para costurar.",
        "Os rivais ficam mais expostos longe do território deles, com uma linha longa atrás. É a hora de cortá-la.",
        "Fique perto o bastante do parceiro para revivê-lo; um blob revivido mantém o território e ganha um escudo de 3 segundos.",
      ],
      faq: [
        ["O que é um jogo io?", "Um jogo io é um jogo multijogador rápido de navegador em que muitos jogadores dividem um mapa e você pode entrar a qualquer momento. Goo Squad é um jogo io de território: você cresce traçando voltas e perde terreno se alguém cortar sua linha."],
        ["Quantas pessoas jogam numa sala?", "Dezesseis: oito esquadrões de dois. Numa sala de festa seus amigos ocupam lugares e o Hops preenche os vazios, então a sala está sempre cheia."],
        ["Como jogo com amigos?", "Escolha Sala de festa, convide os amigos com o link ou o código e escolha quantos lugares são para pessoas. Amigos em lugares vizinhos ficam no mesmo esquadrão."],
        ["O jogo tem cronômetro?", "Não há relógio enquanto você joga, mas a sala funciona em rodadas. Quando quase todo o tapete tem dono, não surgem bases novas: quem é esmagado fica fora, a não ser que o parceiro o reviva, e vence a rodada o último esquadrão de pé (ou o maior depois de três minutos). Depois todos recomeçam num tapete limpo."],
        ["Goo Squad é grátis?", "Sim. É grátis no navegador do celular, tablet e computador, sem download e sem cadastro. Entre na sua conta para pôr seu maior território no ranking."],
      ],
    },
    huddleup: {
      intro:
        "Huddle Up é um jogo de festa online grátis para 2 a 8 amigos, direto no navegador. Cada um joga com um amiguinho redondo de argila, e uma fase só termina quando todos passaram pela porta. Caixas pesadas precisam de vários empurrando juntos, beiradas altas pedem alguém subindo na cabeça de outro, e placas só seguram os portões abertos enquanto alguém fica em cima. Joguem até quatro num teclado, dois num celular na horizontal ou de 2 a 8 online, cada um no seu aparelho. Dez fases feitas à mão nas Colinas do Pôr do Sol, sem download.",
      howTo: [
        "Ande para os lados e pule. Num teclado, o jogador 1 usa A, D e W; o 2, as setas; o 3, J, L e I; e o 4, F, H e T. Num celular na horizontal, cada amigo tem os botões do seu lado.",
        "Pegue a chave e leve até a porta. Quando ela abre, todo mundo precisa entrar: a fase acaba quando o último passa.",
        "Cada caixa mostra quantos precisam empurrá-la juntos (nunca mais do que estão jogando). Num buraco ela vira ponte; encostada numa beirada, vira degrau.",
        "Se uma beirada estiver alta demais, um amigo fica parado e outro pula na cabeça dele e sobe.",
        "As placas seguram o portão aberto, ou a ponte no lugar, só enquanto houver amigos suficientes ou uma caixa em cima. Os espinhos mandam quem encostar de volta ao começo.",
      ],
      tips: [
        "Conversem antes de andar: quase toda fase pede alguém esperando numa placa ou servindo de degrau.",
        "Não suba num amigo que vai pular: seu peso impede o pulo dele.",
        "Três estrelas: todo mundo dentro, ninguém cai e vocês batem o tempo da fase.",
      ],
      faq: [
        ["Quantas pessoas podem jogar Huddle Up?", "De 2 a 8. Até quatro num teclado, dois num celular ou de 2 a 8 online, cada um no seu aparelho."],
        ["Como jogar online?", "Escolha Online e convide os amigos com um link ou código, ou use a partida rápida para achar um grupo. Cada um controla o seu amigo."],
        ["Huddle Up é grátis?", "Sim. É grátis no navegador do celular e do computador, sem download e sem cadastro."],
        ["E se alguém sair no meio da fase?", "A fase continua com quem ficou, e as caixas e placas pedem menos amigos."],
      ],
    },
    cindercove: {
      intro:
        "Cinder Cove é um jogo de fogo e água grátis para dois, direto no navegador. Wick é feito de fogo e Drip é feita de água: Wick anda pela lava, Drip pelo mar, e vocês só passam por cada ilha ajudando um ao outro. Joguem num teclado (WASD e setas), num celular deitado com um controle para cada, ou online em dois aparelhos, com o link de um amigo ou uma partida rápida. Dez fases feitas à mão nas Ilhas do Farol, sem download.",
      howTo: [
        "Wick anda com A e D e pula com W. Drip usa as setas. No celular deitado, os botões do Wick ficam à esquerda e os da Drip à direita.",
        "A lava não machuca o Wick e o mar não machuca a Drip. Se um pisar na poça do outro, os dois voltam ao início. O piche roxo manda qualquer um de volta.",
        "Wick pega as faíscas laranja e Drip pega as pérolas azuis.",
        "Pise numa placa para abrir o portão dela ou acender a ponte de luz. Muitas vezes um segura a placa enquanto o outro passa.",
        "Quando o Wick fica num respiradouro, o vapor sobe e leva a Drip para cima. Terminem com cada um na sua porta: a do sol para o Wick e a das ondas para a Drip.",
      ],
      tips: [
        "Conversem: quase todas as fases pedem que um espere numa placa ou num respiradouro enquanto o outro anda.",
        "A poça do outro nunca é mais larga que um pulo: pegue impulso.",
        "Três estrelas: chegar em casa, pegar todas as faíscas e pérolas e bater o tempo da fase.",
      ],
      faq: [
        ["Cinder Cove é um jogo de fogo e água?", "Sim. É um jogo cooperativo original de fogo e água feito para o GameLake: um é fogo, o outro é água, e cada um só atravessa as próprias poças."],
        ["Dá para jogar em dois aparelhos?", "Sim. Escolha Online e mande o link para o seu amigo, ou use a partida rápida para jogar com alguém novo. Cada um controla seu personagem no próprio aparelho."],
        ["Dá para jogar a dois num celular?", "Sim. Deite o celular: os botões do Wick ficam à esquerda e os da Drip à direita."],
        ["Cinder Cove é parecido com Fireboy and Watergirl?", "Se você curte quebra-cabeças de fogo e água como Fireboy and Watergirl, Cinder Cove segue a mesma ideia: dois amigos, um de fogo e um de água, cada um com suas poças, gemas e porta. É um jogo original, com personagens e fases próprios, e não faz parte dessa série."],
      ],
    },
    heartstring: {
      intro:
        "Heartstring é um jogo de plataforma cooperativo grátis para dois, direto no navegador. Rosa e Blu, dois espíritos lanterna, estão presos por um fio de luz, e cada telhado só termina quando os dois chegam à porta da lanterna. Joguem num teclado (WASD e setas), num celular com botões para cada um ou online em dois celulares com um link. 48 fases feitas à mão em quatro mundos (Telhados de lanternas, Torre do relógio, Passo nevado e Noite de festa), sem download.",
      howTo: [
        "A Rosa anda com A e D, pula com W e puxa com S. O Blu usa as setas. No celular, cada um usa um lado da tela.",
        "O fio é curto: quando estica, segura vocês, e quem está em chão firme segura quem está no ar.",
        "Blocos rosa só seguram a Rosa e blocos azuis só o Blu. A pedra segura os dois. Paredes rosa param a Rosa e deixam o Blu passar, e as azuis ao contrário.",
        "Pise numa placa para abrir o portão dela ou acender uma ponte de luz. Os espinhos mandam os dois de volta ao começo da fase.",
        "Fique em chão firme e segure Puxar para trazer o outro, até subindo uma parede alta demais para pular. Entrem os dois na porta para terminar e peguem as três estrelas no caminho.",
      ],
      tips: [
        "Conversem: quase toda fase pede que um espere, segure uma placa ou ancore o fio enquanto o outro anda.",
        "Não alcançou uma beirada? Quem consegue subir vai primeiro e depois puxa o outro.",
        "Pendurado no fio? Aperte esquerda ou direita para balançar até uma estrela.",
      ],
      faq: [
        ["Dá para jogar em dois celulares?", "Dá. Escolha Online, crie uma mesa e mande o link para sua dupla: cada um joga no próprio celular."],
        ["Duas pessoas podem jogar num celular?", "Podem. Em Dois jogadores cada um tem seus botões no seu lado da tela: andar, pular e puxar."],
        ["Como ganho três estrelas?", "Peguem as três estrelas da fase antes de entrarem os dois na porta. Algumas só a Rosa ou só o Blu alcança."],
        ["O que há de novo em Noite de festa?", "Balões que jogam vocês para cima (segure Pular ao cair para quicar mais alto), lanternas de papel que acendem as pontes por alguns segundos e ganchos: segure Puxar no ar para se pendurar, e seu par pode balançar por baixo."],
      ],
    },
    thisorthat: {
      intro:
        "Jogue Isto ou Aquilo grátis online com seu par: escolha a carta de que mais gosta e adivinhe qual o outro escolheu. É um jeito leve e divertido de descobrir o quanto vocês se conhecem, ótimo entre os jogos para casais. Jogue em um só celular, juntos online por link ou experimente Os 5 de hoje, as mesmas cinco perguntas para todo mundo a cada dia. 100 perguntas em cinco pacotes: Dia a dia, Encontro, Viagens, Comida e Sonhos.",
      howTo: [
        "Escolha um pacote de perguntas (ou Mistura) e quantas rodadas, e toque em Começar. Em um só celular vocês se revezam e passam o aparelho; online cada um usa o seu.",
        "A cada rodada, toque na carta de que mais gosta e confirme. Sua escolha fica em segredo até a revelação.",
        "Depois adivinhe qual carta seu par escolheu. Cada palpite certo vale um ponto para você.",
        "A revelação mostra as duas escolhas. Escolhas iguais são um momento fofo; escolhas diferentes são uma novidade para perguntar sobre.",
        "No fim, o Hops conta o quanto vocês estavam em sintonia e sugere um assunto para conversar. Toque em Continuar descobrindo para um novo conjunto de perguntas.",
      ],
      tips: [
        "Não existem respostas erradas. Uma escolha diferente não é erro, é uma história que você ainda não conhecia.",
        "Pergunte por quê. A melhor parte do jogo é a conversa depois de cada revelação.",
        "Experimente um pacote que você normalmente não escolheria: Sonhos traz respostas profundas e Encontro funciona bem num primeiro encontro.",
        "Joguem Os 5 de hoje juntos toda noite: cinco perguntas levam uns três minutos e mudam todo dia.",
        "Relacionamento à distância? Crie uma mesa online e mande o link. Vocês veem as respostas um do outro ao mesmo tempo.",
      ],
      faq: [
        ["Como se joga Isto ou Aquilo com o par?", "Cada rodada mostra duas cartas. Os dois escolhem em segredo a de que mais gostam e depois cada um adivinha a escolha do outro. Na revelação, vocês veem as coincidências, as surpresas e quem acertou."],
        ["Dá para jogar online como casal?", "Dá. Escolha Online, crie uma mesa e mande o link para seu par. Cada um joga no seu celular e as duas respostas aparecem ao mesmo tempo."],
        ["Existe uma versão diária?", "Existe. Os 5 de hoje são cinco perguntas novas por dia, iguais para todos, e contam para a sua sequência diária. Joguem juntos em um só celular com Mesmo celular."],
        ["Quantas perguntas tem o jogo?", "São 100 perguntas em cinco pacotes: Dia a dia, Encontro, Viagens, Comida e Sonhos. Uma partida usa 8 ou 12, e o jogo evita as que você viu há pouco para continuar novidade."],
        ["E se a gente escolher coisas diferentes muitas vezes?", "É um bom sinal, não um ruim. Escolhas diferentes são a parte mais interessante: cada uma é uma coisinha que vocês acabaram de descobrir um do outro."],
      ],
    },
    bingo: {
      intro:
        "Jogue bingo grátis online: escolha o bingo de 75 bolas (o do Brasil, cartela 5 × 5 com casa livre) ou o de 90 bolas (cartela de 3 linhas). O Hops canta os números, você marca e grita primeiro cada prêmio: linha e depois cartela cheia. Jogue contra o Hops e os amigos dele, online com até 8 pessoas ou use o sorteador para um bingo em casa com cartelas para imprimir. Sem dinheiro e sem cadastro.",
      howTo: [
        "Escolha 75 ou 90 bolas, uma ou duas cartelas e a velocidade, e comece.",
        "O Hops canta uma bola a cada poucos segundos. Se o número estiver na sua cartela, toque para marcar (ou ligue Marcar sozinho).",
        "O prêmio da vez fica aceso: primeiro linha, depois cartela cheia. Complete e toque no botão grande antes de todos.",
        "O modo Cantar é para bingo em casa: sorteie as bolas, mostre o painel na TV, leia em voz alta e imprima seis cartelas.",
      ],
      tips: [
        "Jogue com duas cartelas quando estiver rápido.",
        "Me ensina acende os números que você deixou passar e mostra o que falta.",
        "Fique de olho na linha com menos números faltando.",
        "Os amigos do Hops gritam um instante depois de ganhar: quem é rápido leva.",
      ],
      faq: [
        ["Como se joga bingo?", "Cada um tem uma cartela com números. As bolas saem uma a uma e todos marcam os números da sua cartela. Quem completar primeiro o prêmio da vez (linha ou cartela cheia) grita bingo e ganha."],
        ["Qual a diferença entre bingo de 75 e de 90 bolas?", "O de 75, comum no Brasil e nos EUA, usa cartela 5 × 5 com as letras B I N G O e casa livre no meio. O de 90 usa cartelas de 3 linhas e 9 colunas, com prêmios de linha, duas linhas e cartela cheia."],
        ["Dá para jogar bingo online com amigos?", "Sim. Escolha Online e Jogar com um amigo, e mande o link. Até 8 pessoas jogam; a mesa sorteia e confere cada prêmio."],
        ["Serve como sorteador de bingo?", "Sim. O modo Cantar sorteia as bolas, mostra os números num painel, lê em voz alta e imprime cartelas para jogar em casa ou na escola."],
        ["É bingo a dinheiro?", "Não. É só diversão: grátis, sem dinheiro, sem apostas e sem cadastro."],
      ],
    },
    xmasquiz: {
      intro:
        "Jogue grátis o Quiz de Natal: 130 perguntas de Natal em cinco temas (perguntas de Natal, filmes de Natal, músicas de Natal, charadas e um quiz de emojis), com quatro respostas e um relógio que dá pontos extras. Jogue sozinho, passe o celular pela mesa no modo Festa, faça as cinco perguntas do Diário todo dia ou jogue online com até 8 amigos respondendo ao mesmo tempo. Cada resposta traz uma curiosidade, sem cadastro nem download.",
      howTo: [
        "Escolha um tema: perguntas de Natal, filmes, músicas, charadas, emojis ou mistura, e 10, 15 ou 20 perguntas.",
        "Leia a pergunta e toque numa das quatro respostas antes que a barra de tempo acabe. Acertar vale 100 pontos e até mais 100 pela rapidez.",
        "Depois de cada pergunta aparecem a resposta certa e uma curiosidade. Toque em Próxima pergunta para seguir.",
        "Modo Festa: de 2 a 6 pessoas revezam num celular, cada uma com suas perguntas. Online: todos respondem à mesma pergunta ao mesmo tempo, e quem acerta primeiro ganha pontos extras.",
      ],
      tips: [
        "Leia as quatro respostas antes de tocar: as erradas costumam ser parecidas.",
        "No quiz de emojis, fale os emojis em voz alta: em geral formam o título em ordem.",
        "As charadas descrevem algo que se vê no Natal: imagine a sala na manhã do dia 25.",
        "Travou? Me ensina mostra a resposta e a história por trás (o Diário é só seu).",
      ],
      faq: [
        ["Quais são boas perguntas de Natal para um quiz?", "Um bom quiz de Natal mistura tradições (onde nasceu a árvore de Natal: Alemanha), filmes (para onde voa a família em Esqueceram de Mim: Paris), músicas e charadas. Aqui são 130 em cinco temas, cada uma com uma curiosidade."],
        ["Como jogar com a família?", "Escolha Festa, de 2 a 6 jogadores, e passem o celular. Cada um responde à sua pergunta e vence quem fizer mais pontos. Ou joguem Online, cada um no seu celular."],
        ["Dá para jogar online juntos?", "Sim. Escolha Online e Jogar com um amigo, mande o link e até 8 pessoas entram. Todos recebem a mesma pergunta ao mesmo tempo, cada um no seu idioma."],
        ["Tem quiz de Natal novo todo dia?", "Sim. O Diário traz cinco perguntas novas por dia, as mesmas para todos, para comparar pontos."],
        ["É grátis?", "Sim. É grátis no navegador do celular, do tablet ou do computador, sem conta e sem download."],
      ],
    },
    hopsketch: {
      intro:
        "Jogue Hopsketch grátis, um jogo de adivinhar desenhos para 2 a 8 jogadores: a cada vez uma pessoa escolhe uma palavra e desenha, e os outros correm para digitá-la. As letras que você acerta no lugar certo preenchem seus espaços, e quem digitar primeiro a palavra inteira ganha a vez. Online, os amigos entram por um link do próprio celular ou computador; num aparelho só, vocês passam de mão em mão. Cronômetro, dicas de letras e prêmios no final: um ótimo jogo de festa, sem cadastro nem download.",
      howTo: [
        "Escolha Online e Jogar com um amigo, defina quantos jogadores, vezes e segundos, e mande o link. O anfitrião começa quando todos chegarem (ou joguem no Mesmo aparelho e passem de mão em mão).",
        "Na sua vez, escolha uma de três palavras: fácil, média ou difícil. As difíceis valem mais pontos.",
        "Desenhe antes que o tempo acabe. Nada de letras ou números! Você tem caneta, marcador, preencher, borracha, cores e três tamanhos.",
        "Os outros digitam palpites. Letras no lugar certo preenchem seus espaços e valem alguns pontos; quem digitar primeiro a palavra inteira ganha a vez. Os palpites errados aparecem para todos, e o Hops avisa em particular quando você está perto.",
        "Os espaços mostram quantas letras a palavra tem, e letras aparecem para todos na metade do tempo e quando falta um quarto. Depois que todos desenharem, vence a maior pontuação.",
      ],
      tips: [
        "Desenhe primeiro a forma grande e depois um detalhe que entregue: orelhas e bigodes transformam um círculo num gato.",
        "Para palavras difíceis, desenhe as partes: 'castelo de areia' é um balde de areia e um castelo.",
        "Quem adivinha: continue digitando. Cada letra no lugar certo preenche seus espaços, e errar não custa nada.",
        "Olhe os espaços: o número de letras e de palavras ajuda muito.",
      ],
      faq: [
        ["Como se joga desenhe e adivinhe?", "Um jogador recebe uma palavra secreta e desenha sem letras nem números; os outros digitam palpites. Letras no lugar certo são preenchidas, e quem digitar primeiro a palavra inteira ganha a vez e mais pontos. Todos desenham na sua vez."],
        ["Quantas pessoas podem jogar?", "De 2 a 8 jogadores. Online, cada um joga no próprio aparelho com um link de convite. Num aparelho só, o artista desenha e os outros se revezam para digitar os palpites nele."],
        ["Como funcionam os pontos?", "Digitar a palavra ganha a vez: até 150 pontos, menos conforme o tempo passa. Antes disso, cada letra que você acerta no lugar certo vale 5. Palavras difíceis multiplicam os pontos, e o artista ganha metade dos pontos de quem venceu."],
        ["O Hopsketch é grátis?", "Sim. É grátis no navegador do celular, tablet ou computador, sem conta, sem download e sem anúncios no jogo."],
        ["Dá para jogar desenhe e adivinhe online com amigos?", "Sim. Escolha Online, depois Jogar com um amigo, e mande o link ou o código. Até 8 pessoas podem entrar numa mesa."],
      ],
    },
    hangman: {
      intro:
        "Jogue o Jogo da Forca grátis online: adivinhe a palavra escondida letra por letra antes que o boneco da forca fique completo. Cada palavra vem com uma categoria como dica, como Frutas ou Aves. No Fácil você tem 10 erros, no Normal 7 e no Difícil 5, com uma palavra do dia nova todo dia, 2 jogadores no mesmo aparelho e mesas online para 2 a 6 amigos.",
      howTo: [
        "Ao lado da forca há uma palavra escondida, com uma peça para cada letra. A categoria acima diz que tipo de palavra é.",
        "Toque numa letra do teclado ou digite. Se ela estiver na palavra, aparece em todos os espaços onde está.",
        "Se não estiver, mais uma parte é desenhada: a cabeça, o corpo, os braços e as pernas do boneco (no Fácil a forca é montada primeiro).",
        "Descubra a palavra inteira antes de os erros acabarem. Uma dica por rodada revela uma letra, e os contornos tracejados mostram quantas chances restam.",
        "Menos erros valem mais estrelas. A palavra do dia é a mesma para todos naquele dia; com 2 jogadores, um digita uma palavra secreta e o outro adivinha.",
      ],
      tips: [
        "Comece pelas vogais: A, E e O estão em quase todas as palavras e mostram logo o formato da palavra.",
        "Depois tente as consoantes mais comuns, como S, R, M, N e T, antes das raras como K, W e Y.",
        "Use a categoria: quando algumas letras aparecerem, pense em palavras daquele grupo que caibam nos espaços.",
        "Empacou? Toque em Me ensina e o Hops sugere a letra que aparece em mais palavras que ainda servem.",
      ],
      faq: [
        ["Como se joga o jogo da forca?", "Um jogador pensa numa palavra e marca um espaço para cada letra; o outro vai chutando letras. Uma letra certa preenche os seus espaços e uma errada acrescenta um traço ao desenho. Vence quem descobrir a palavra antes de o desenho ficar completo."],
        ["Qual a melhor letra para começar?", "As vogais: A, E e O são as letras mais frequentes em português. Elas mostram rápido o formato da palavra."],
        ["Quantos erros eu tenho?", "Aqui você tem 10 erros no Fácil (a forca também é desenhada), 7 no Normal e na palavra do dia, e 5 no Difícil, em que braços e pernas vêm aos pares."],
        ["Posso jogar a forca com um amigo?", "Sim. Escolha 2 jogadores para se revezarem digitando palavras secretas no mesmo aparelho, ou Online e depois Jogar com um amigo para jogar com 2 a 6 pessoas: uma digita uma palavra secreta, as outras revezam tentando letras e a vez de escolher a palavra passa para a próxima pessoa a cada rodada."],
      ],
    },
    wordladder: {
      intro:
        "Jogue Escada de palavras grátis: transforme a palavra inicial na palavra final trocando uma letra por vez, e cada passo tem que ser uma palavra de verdade, como GATO, PATO, PANO, PAPO. O Fácil tem palavras de 3 letras, o Médio de 4 e o Difícil de 5, com uma escada diária nova e corridas contra um amigo.",
      howTo: [
        "Você começa embaixo, com a palavra inicial. A palavra final espera lá em cima.",
        "Toque numa letra da sua palavra e depois na nova letra do teclado. Se a palavra existir, ela vira o próximo degrau. Você também pode digitar a palavra inteira e apertar Enviar.",
        "Troque exatamente uma letra em cada passo, sem mudar as outras de lugar. Palavra fora da lista ou troca de mais de uma letra não vale.",
        "O par é o menor número de passos possível. Chegue na meta no par para ganhar três estrelas; Desfazer volta um passo quando quiser.",
        "Mostrar um passo joga o próximo degrau para você, mas custa uma estrela. A escada diária tem 4 letras e é a mesma para todo mundo naquele dia.",
      ],
      tips: [
        "Olhe primeiro a meta e conte as letras que já batem. Troque uma por uma as que são diferentes.",
        "As vogais são as letras mais difíceis de trocar. Planeje cedo o passo que troca uma vogal.",
        "Se travar, troque por um passo uma letra que já estava certa: um pequeno desvio costuma abrir o caminho.",
        "Fique de olho no Hops: ele diz se o passo te deixou mais perto, igual ou mais longe da meta.",
      ],
      faq: [
        ["Como funciona a escada de palavras?", "Você troca uma letra por vez para ir da palavra inicial até a final, e todas as palavras do meio precisam existir. De GATO a PAPO: GATO, PATO, PANO, PAPO."],
        ["Quem inventou a escada de palavras?", "Lewis Carroll, o autor de Alice no País das Maravilhas, publicou o jogo em 1879 com o nome de \"Doublets\"."],
        ["A Escada de palavras é grátis?", "Sim. É grátis no navegador do celular, tablet ou computador, sem download e sem conta."],
        ["Dá para jogar com um amigo?", "Sim. Escolha Corrida e depois Jogar com um amigo para mandar um link. Vocês recebem a mesma escada e vence quem chegar primeiro na meta."],
      ],
    },
    groups: {
      intro:
        "Agrupar Palavras é um jogo grátis de conexões: dezesseis palavras escondem quatro grupos de quatro, e você descobre o que as liga. Algumas palavras cabem em dois grupos, então pense antes de conferir. Com quatro erros a rodada acaba. Tem níveis do Fácil ao Difícil, um desafio Diário novo todo dia e corridas contra um amigo.",
      howTo: [
        "Olhe as dezesseis palavras e encontre quatro que tenham algo em comum: um tipo de coisa, uma palavra que completa uma expressão ou um padrão escondido.",
        "Toque nas quatro palavras e depois em Conferir. Se acertar, elas viram uma barra colorida com o nome do grupo.",
        "Cada erro custa uma das suas quatro tachinhas vermelhas. Se três das quatro estavam certas, o Hops avisa que falta uma.",
        "Os grupos têm quatro níveis, em amarelo (o mais fácil), verde, azul e rosa (jogo de palavras). Fácil usa os dois primeiros; Médio, um de cada; Difícil, os mais complicados.",
        "Embaralhar muda as palavras de lugar e muitas vezes revela uma ligação. Com Me ensina, o Hops diz o grupo mais fácil que falta e uma das palavras dele.",
      ],
      tips: [
        "Ache primeiro uma palavra que só possa ir num grupo e monte o grupo a partir dela.",
        "Cuidado com as pegadinhas: se cinco palavras parecem caber num grupo, uma delas é de outro.",
        "Fale as palavras com um espaço antes ou depois, como PEIXE-___ ou ___ DO MAR.",
        "Olhe dentro das palavras longas: elas podem esconder bichos, números ou outras palavras. O grupo rosa costuma ser jogo de palavras.",
      ],
      faq: [
        ["Como se joga Agrupar Palavras?", "Você precisa achar quatro grupos de quatro palavras com algo em comum. Escolha quatro palavras e confira; pode errar quatro vezes antes de a rodada acabar."],
        ["Tem desafio diário?", "Sim. O tabuleiro Diário é igual para todos naquele dia, e você pode compartilhar o resultado em quadradinhos coloridos sem entregar as respostas."],
        ["Dá para jogar com um amigo?", "Sim. Escolha Corrida e depois Jogar com um amigo para mandar um link. Vocês recebem as mesmas palavras, e quem achar os quatro grupos primeiro vence."],
        ["É grátis?", "Sim. Dá para jogar grátis no navegador do celular, tablet ou computador, sem download e sem cadastro."],
      ],
    },
    crossword: {
      intro:
        "Palavras cruzadas diárias grátis numa grade 9×9 completa, e novas grades quando quiser, em Fácil, Normal e Difícil. A grade está sempre cheia; o nível só muda a dificuldade das palavras e das dicas. Resolva sozinho, dispute com um amigo na mesma grade ou preencham uma juntos.",
      howTo: [
        "Escolha Fácil, Normal ou Difícil e toque em Jogar. Todos os níveis têm a mesma grade 9×9 completa; os mais difíceis usam palavras mais raras e dicas mais espertas.",
        "Toque num quadrado e digite com o teclado da tela ou o seu. Toque no mesmo quadrado de novo para trocar entre horizontal e vertical.",
        "A dica da palavra em que você está aparece acima da grade (ao lado, no computador). Use as setas, ou Tab e Enter, para ir à próxima dica.",
        "Conferir marca em vermelho as letras erradas, Revelar preenche o quadrado em que você está e Lápis escreve em cinza enquanto você não tem certeza. Toque no relógio para pausar: a grade some até você voltar.",
        "Preencha todos os quadrados corretamente para terminar. Jogar com um amigo dá um código: no Desafio cada um resolve a mesma grade e vence o mais rápido; no Juntos vocês preenchem uma grade lado a lado.",
      ],
      tips: [
        "Comece pelas dicas de que você tem certeza; as letras que se cruzam facilitam muito o resto.",
        "Palavras curtas com letras comuns (vogais, S, R, M) são os melhores pontos de partida.",
        "Use Verificar antes de Revelar: ele mostra quais letras estão erradas sem entregar a resposta.",
      ],
      faq: [
        ["Tem palavras cruzadas novas todo dia?", "Sim. As palavras cruzadas do Diário mudam à meia-noite e são iguais para todos os jogadores, com ranking próprio."],
        ["As palavras cruzadas são grátis?", "Sim, totalmente grátis no navegador, sem baixar nada e sem precisar criar conta."],
        ["Em quais idiomas estão as dicas?", "Inglês, espanhol, português, turco, francês e alemão. Cada versão tem palavras e dicas próprias, não traduções."],
        ["Como começar uma palavra cruzada?", "Leia todas as dicas uma vez e preencha primeiro as que você tem certeza, começando pelas palavras curtas. Cada resposta dá letras para as palavras que a cruzam, e o resto fica mais fácil."],
        ["Como melhorar nas palavras cruzadas?", "Jogue um pouco todo dia: a Diária leva poucos minutos. Use Verificar antes de Revelar para continuar achando a resposta sozinho, e passe do Fácil para o Difícil quando o Fácil ficar rápido."],
      ],
    },
    bubbleshooter: {
      intro:
        "Jogue Bubble Shooter grátis online, o clássico jogo de bolinhas: mire com o lançador brilhante, quique nas paredes e junte três bolinhas da mesma cor para estourá-las. Fases sem fim num tabuleiro noturno e tranquilo, cada uma com seu objetivo e um número limitado de tiros: limpar o tabuleiro, salvar as lanternas presas, derrubar bolinhas ou fazer pontos. Bolinhas especiais, power-ups que você ganha jogando e até três estrelas por fase. Sem download e feito para o celular.",
      howTo: [
        "Arraste em qualquer lugar acima do lançador para mirar e solte para atirar. Na tela de toque você também pode deslizar o dedo para os lados na faixa de baixo (onde ficam as caçapas) e soltar ali, assim o polegar nunca cobre a linha de mira. No computador, as setas miram e a barra de espaço atira.",
        "Sua bolinha gruda onde encosta em outra bolinha ou no teto. Junte três ou mais da mesma cor e elas estouram. As bolinhas que ficam sem nada segurando caem nas cinco caçapas de pontos lá embaixo, que valem 100, 250, 500, 250 e 100 pontos.",
        "Cada fase mostra lá em cima o objetivo e os tiros restantes: limpar o tabuleiro, salvar as lanternas presas (fazendo as bolhas delas caírem), derrubar um número de bolinhas ou chegar a uma pontuação. Os tiros que sobram quando você vence dão bônus.",
        "Toque no lançador (ou aperte S) para trocar pela próxima bolinha. Só aparecem cores que ainda estão no tabuleiro.",
        "As bolinhas especiais vão chegando aos poucos: bomba, arco-íris, estrela, gelo e acorrentada. Seus power-ups (Bola de fogo, Bomba, Arco-íris e Mira longa) ficam embaixo do tabuleiro: toque num deles, ou aperte de 1 a 4, para carregar.",
        "Nas fases mais avançadas o teto desce uma fileira a cada poucos tiros (no Difícil desde a primeira fase). Se uma bolinha passar da linha de baixo, ou se os tiros acabarem antes do objetivo, é só tentar a fase de novo.",
      ],
      tips: [
        "Corte, não só estoure: estourar as poucas bolinhas de onde pende um cacho grande derruba tudo, e cada bolinha que cai vale mais do que uma estourada.",
        "Derrube os cachos pelo meio: as bolinhas caem mais ou menos embaixo de onde estavam, e a caçapa do meio vale 500.",
        "Mantenha o combo. Cada tiro seguido que estoura alguma coisa aumenta o multiplicador, até o dobro de pontos, então um tiro que não estoura nada custa mais do que parece.",
        "Use as paredes. Um tiro com tabela leva sua bolinha para trás dos obstáculos e para buracos que você não alcança de frente.",
        "Descongele as bolinhas de gelo e solte as acorrentadas estourando algo bem do lado delas antes de contar com elas.",
        "Guarde os power-ups para as fases que precisam: uma Bola de fogo numa fase de chefão vale muito mais do que num tabuleiro fácil.",
        "Cada cor tem seu símbolo (coração, estrela, folha, gota, lua e flor), então dá para combinar pela forma também. Travou? Toque em Me ensina e o Hops mostra o melhor tiro.",
      ],
      faq: [
        ["Como se ganha no Bubble Shooter?", "Cumpra o objetivo da fase antes de acabarem os tiros e antes que alguma bolinha passe da linha de baixo. Limpar o tabuleiro inteiro sempre vence, seja qual for o objetivo. Mire nas bolinhas que seguram grupos grandes: tudo o que está pendurado nelas cai de uma vez."],
        ["Quantas fases existem?", "Não tem fim. Fácil, Médio e Difícil são cada um uma jornada própria de fases 1, 2, 3 e assim por diante, e seu progresso e suas estrelas ficam salvos separadamente em cada um. Cada fase é criada a partir de uma forma (fileiras, coração, losango, arco, colunas, zigue-zague, funil, anéis ou asas) e é igual para todos os jogadores. A dificuldade sobe aos poucos, e a cada 10 fases vem uma fase de chefão mais difícil."],
        ["Como salvo as lanternas?", "As lanternas ficam presas em bolhas que não combinam com nenhuma cor. Para salvar uma, faça a bolha dela cair: estoure ou corte as bolinhas que ligam ela ao teto e ela se solta. Olhe para o que segura a lanterna, não para a lanterna."],
        ["O que fazem as bolinhas especiais?", "A bomba explode dois anéis de bolinhas em volta quando seu tiro encosta nela ou quando algo do lado dela estoura. O arco-íris entra em qualquer grupo de cor. A estrela estoura todas as bolinhas da cor com que você acerta nela. O gelo não combina até que uma bolinha do lado estoure e o descongele. A acorrentada continua presa mesmo quando tudo em volta se solta, até que uma bolinha do lado dela estoure."],
        ["Como ganho power-ups?", "Você começa com alguns e ganha mais jogando, nunca pagando: ao terminar uma fase com 3 estrelas pela primeira vez, ao terminar cada 5.ª fase e ao vencer o desafio diário. A Bola de fogo atravessa todas as bolinhas no caminho, quicando nas paredes; a Bomba explode onde cai; o Arco-íris estoura todos os grupos de cor que toca; a Mira longa mostra a linha de mira inteira e onde a bolinha vai parar por 4 tiros."],
        ["Como funcionam as estrelas?", "Vencer uma fase dá uma estrela. A barra de estrelas lá em cima mostra os pontos para a segunda e a terceira. Quedas grandes, a caçapa do meio, combos e tiros que sobram (cada um dá bônus) são o que rende três."],
        ["Qual a diferença entre Fácil, Médio e Difícil?", "O Fácil começa com menos cores, mostra a linha de mira inteira e só baixa o teto bem mais tarde. Médio e Difícil começam com mais cores e fileiras e mostram uma linha de mira mais curta, e no Difícil o teto desce a cada poucos tiros desde a primeira fase."],
        ["Tem fase diária de Bubble Shooter?", "Tem. O desafio diário é uma fase especial por dia, igual para todos os jogadores, com ranking próprio. Vencer também dá power-ups."],
        ["O Bubble Shooter é grátis?", "Sim. Jogue grátis no navegador do celular, tablet ou computador, sem download, sem conta e sem nada para comprar."],
        ["Daltônicos conseguem jogar?", "Sim. Cada cor de bolinha também tem seu próprio símbolo, então dá para combinar pela forma."],
      ],
    },
    watersort: {
      intro:
        "Jogue Water Sort grátis online: despeje água colorida entre potes de vidro até cada pote ter uma só cor. Um jogo de ordenar cores tranquilo com centenas de fases, um desafio diário, um pote extra quando precisar e um botão Me ensina que mostra o próximo despejo. Sem download, feito para o celular.",
      howTo: [
        "Toque em um pote para pegá-lo e depois toque em outro para despejar nele.",
        "A água só cai sobre a mesma cor ou em um pote vazio. Todas as camadas da cor de cima são despejadas juntas, quantas couberem.",
        "Cada pote tem 4 camadas. Um pote cheio de uma só cor ganha uma tampa dourada e fica pronto.",
        "Coloque cada cor no seu próprio pote para vencer. Menos despejos dão mais estrelas: iguale a melhor linha do Hops (o par) para ganhar três.",
        "Fácil tem de 4 a 5 cores, Médio de 7 a 8 e Difícil de 10 a 12. Dá para desfazer alguns despejos e, no Fácil e no Médio, adicionar um pote vazio extra por fase. O desafio diário é igual para todos.",
      ],
      tips: [
        "Mantenha pelo menos um pote vazio pelo máximo de tempo possível. Ele é sua melhor ferramenta para liberar uma cor enterrada.",
        "Termine um pote sempre que puder: um pote cheio sai do seu caminho.",
        "Antes de despejar em um pote vazio, veja qual cor vai aparecer embaixo e garanta que ela tenha para onde ir.",
        "Não divida uma cor entre dois potes sem necessidade: juntar depois custa despejos.",
        "Travou? Toque em Me ensina: o Hops calcula uma linha vencedora e explica o próximo despejo em palavras simples.",
      ],
      faq: [
        ["Como se joga Water Sort?", "Toque em um pote e depois em outro para despejar a água do primeiro no segundo. A água só cai sobre a mesma cor ou em um pote vazio. Você vence quando cada cor está no seu próprio pote."],
        ["Todas as fases têm solução?", "Sim. Um solucionador confere cada fase antes de você jogar e descarta as fáceis demais. O par é o número de despejos da melhor solução dele."],
        ["O que fazer quando eu travar?", "Desfaça alguns despejos, adicione o pote extra no Fácil e no Médio ou recomece a fase. O Me ensina sempre mostra um despejo que ainda leva à vitória, ou avisa se dali não há mais solução."],
        ["Water Sort é grátis?", "Sim. Jogue grátis no navegador do celular, tablet ou computador, sem download e sem cadastro."],
        ["Daltônicos conseguem jogar?", "Sim. Cada cor também tem o seu símbolo (coração, estrela, gota, folha, lua e mais) em cada camada, então dá para ordenar pela forma."],
      ],
    },
    rivercrossing: {
      intro:
        "Jogue Travessia do Rio grátis online: leve raposas e galinhas para o outro lado do rio em um barquinho, sem que ninguém seja comido. Um quebra-cabeça de lógica tranquilo com sete fases, do fazendeiro e da raposa até seis pares, estrelas conforme o mínimo possível de travessias, um rio diário e um botão Me ensina que mostra a próxima travessia. Sem download, feito para o celular.",
      howTo: [
        "Todos começam na margem de partida (à esquerda no computador, embaixo no celular). Toque em um animal para pô-lo no barco ou toque nele de novo, já no barco, para tirá-lo.",
        "Aperte Atravessar o rio. O barco navega até a outra margem e os animais desembarcam.",
        "Nunca deixe numa margem mais raposas que galinhas, ou as galinhas são comidas. O Hops avisa e a travessia não conta.",
        "O barco só leva alguns animais (o número aparece na tela) e não navega sem ninguém a bordo. Na primeira fase o fazendeiro rema, então o barco pode ir vazio, e a raposa nunca pode ficar sozinha com a galinha, nem a galinha com o milho.",
        "Leve todos à margem segura, à direita. Menos travessias dão mais estrelas: iguale o melhor número possível (o par) para ganhar três. Termine uma fase com uma estrela para abrir a próxima.",
      ],
      tips: [
        "Confira as duas margens depois de cada travessia, não só o barco: o perigo está na margem que você acabou de deixar e na que você acabou de alcançar.",
        "Levar as raposas primeiro costuma ser seguro, porque uma margem sem galinhas aguenta qualquer número de raposas.",
        "Trazer um animal de volta não é erro. Quase toda solução faz alguém voltar pelo menos uma vez para manter as duas margens seguras.",
        "Travou? Aperte Desfazer para voltar uma travessia, ou Me ensina: o Hops põe no barco os próximos animais de uma solução mais curta e explica o porquê.",
        "A fase 4, Três e três, é o quebra-cabeça clássico. O melhor possível são 11 travessias, e o nosso guia mostra cada uma delas.",
      ],
      faq: [
        ["Como se joga Travessia do Rio?", "Toque nos animais para pô-los no barco, aperte Atravessar o rio e leve todos à outra margem. Se uma margem tiver mais raposas que galinhas, as galinhas são comidas, então escolha com cuidado quem vai no barco."],
        ["Travessia do Rio é o enigma dos Missionários e Canibais?", "É. A fase 4 é esse quebra-cabeça clássico, com galinhas no lugar dos missionários e raposas no lugar dos canibais. As outras fases são o enigma da raposa, da galinha e do milho e versões maiores com barcos maiores."],
        ["Todas as fases têm solução?", "Sim. Um solucionador confere cada fase antes de você jogar, e o par é o número de travessias da solução mais curta. O Me ensina sempre mostra uma travessia que ainda leva à vitória, ou avisa se dali não há mais solução."],
        ["Como funciona o rio diário?", "Todo dia há um rio novo, igual para todos os jogadores, com seu próprio ranking. Ele muda à meia-noite e não se repete por semanas."],
        ["Travessia do Rio é grátis?", "Sim. Jogue grátis no navegador do celular, tablet ou computador, sem download e sem cadastro."],
      ],
    },
    snake: {
      intro:
        "O clássico jogo da cobrinha num gramado de jardim. Guie a cobrinha, coma maçãs, frutinhas e peras douradas, e cresça o máximo que puder sem morder o próprio rabo.",
      howTo: [
        "Deslize o dedo no tabuleiro, use as setas ou WASD, ou toque no controle da tela para virar.",
        "Maçãs e frutinhas valem 10 pontos e aumentam a cobrinha em um. A pera dourada vale 50 e faz você crescer três.",
        "Coma uma atrás da outra, bem rápido, para montar um combo multiplicador de até ×5.",
        "No Fácil e no Médio, você atravessa as bordas e sai do outro lado. No Difícil as bordas são paredes, e a cobrinha fica no máximo da velocidade.",
        "O jogo acaba quando a cobrinha morde a si mesma (ou bate numa parede no Difícil). Chegue ao tamanho 10 para contar como vitória.",
      ],
      tips: [
        "Quando estiver comprida, fique pelas beiradas do tabuleiro e deixe o meio livre.",
        "Planeje a curva antes de chegar na comida, não em cima dela; uma virada brusca em alta velocidade é o que acaba com a maioria das partidas.",
        "As peras douradas não ficam muito tempo. Vá atrás delas quando o caminho estiver livre, não por uma passagem apertada.",
      ],
      faq: [
        ["Dá para jogar o jogo da cobrinha no celular?", "Sim. Deslize o dedo em qualquer parte do tabuleiro para virar, ou use as setas na tela."],
        ["O jogo da cobrinha é grátis?", "Sim. Jogue grátis no navegador, sem baixar nada. Seu recorde fica salvo para cada velocidade."],
        ["Qual é a diferença entre as velocidades?", "O Fácil é lento e deixa atravessar as bordas, o Médio é mais rápido, e o Difícil é o mais veloz, com paredes sólidas e mais pontos."],
        ["Como zerar o Jogo da Cobrinha?", "A cobrinha não tem última fase: o objetivo é a maior pontuação, e chegar a tamanho 10 conta como vitória. Para ir longe, fique nas bordas quando estiver grande e vire antes da comida, não em cima dela."],
        ["Como funciona o combo?", "Coma a próxima comida logo depois da anterior e o multiplicador sobe até ×5. Se demorar demais, ele volta para ×1."],
      ],
    },
    tictactoe: {
      intro:
        "Jogo da velha num tabuleiro de argila macia: jogue contra o Hops em três níveis, ou passe o celular e desafie um amigo na mesma tela. Você também pode jogar jogo da velha online com um amigo: mande um link e ele entra pelo celular ou computador.",
      howTo: [
        "Você é o X de giz branco e o Hops joga com o O de giz amarelo. Cada um, na sua vez, coloca uma marca num quadrado vazio.",
        "Faça três marcas em linha (na horizontal, na vertical ou na diagonal) para vencer.",
        "Se os nove quadrados forem preenchidos sem ninguém fazer três em linha, dá empate (deu velha).",
        "Escolha Fácil, Médio ou Difícil contra o Hops, ou 2 jogadores para jogar com um amigo no mesmo aparelho.",
      ],
      tips: [
        "Pegue o centro na primeira jogada sempre que puder; ele faz parte de quatro linhas possíveis.",
        "Se não der para ficar com o centro, pegue um canto, não uma lateral.",
        "Antes de buscar a sua linha, sempre confira se o Hops está prestes a fazer três em linha.",
        "Arme um garfo: duas linhas que precisam de só mais uma marca cada. O Hops só consegue bloquear uma.",
        "Para jogar online com um amigo, abra a aba Online, escolha Jogar com um amigo e envie o link. A partida começa assim que ele abrir e cada jogada tem um relógio de 30 segundos. Na Partida rápida você joga com a próxima pessoa que estiver procurando e, se ninguém aparecer em 20 segundos, o Hops senta no lugar.",
      ],
      faq: [
        ["Dá para ganhar do Hops no Difícil?", "No Difícil o Hops joga perfeitamente, então o melhor resultado possível é empate. No Fácil e no Médio ele erra, e você pode aproveitar."],
        ["Posso jogar com um amigo?", "Sim. Escolha 2 jogadores e revezem no mesmo celular ou computador."],
        ["O jogo da velha é grátis?", "Sim, é grátis no navegador, sem baixar nada."],
        ["Dá para jogar jogo da velha online com amigos?", "Sim. Escolha Online e depois Jogar com um amigo, e mande o link pelo WhatsApp ou por mensagem. Seu amigo toca no link e a partida começa, no celular ou no computador. A Partida rápida encontra um adversário qualquer, e as suas vitórias contra pessoas entram no ranking Online."],
        ["Precisa criar conta para jogar online?", "Não. É grátis e não tem cadastro: o GameLake cria um nome de convidado para cada jogador automaticamente. Não há chat aberto, só alguns emojis amigáveis. Se quiser, você pode criar uma conta depois para guardar seu progresso em outro aparelho."],
      ],
    },
    karuta: {
      intro:
        "Jogue grátis o karuta do Hyakunin Isshu, o jogo de cartas japonês baseado numa coleção de 100 poemas clássicos. O leitor lê um poema e você disputa com o Hops quem toca primeiro a carta com a segunda metade. Com o romaji ligado dá para jogar mesmo sem ler japonês.",
      howTo: [
        "Cada lado arruma suas cartas (8, 12 ou 15 conforme a dificuldade). Cada carta mostra só a segunda metade de um poema, em kana.",
        "O leitor lê um poema: primeiro a primeira metade, depois a segunda. Alguns poemas são de cartas que não estão na mesa: são cartas mortas.",
        "Toque na carta certa antes do Hops. Se ela estiver do seu lado, sai da mesa; se pegar do lado do Hops, você manda uma das suas para ele.",
        "Tocar na carta errada, ou em qualquer carta quando uma morta é lida, é falta: o Hops manda uma carta para você e você não pode mais pegar aquele poema.",
        "Vence quem esvaziar o próprio lado primeiro.",
      ],
      tips: [
        "Cada poema fica decidido depois dos primeiros sons, as sílabas decisivas (kimariji). Ligue a opção para aprendê-las.",
        "Sete poemas se decidem pelo primeiro som: mu, su, me, fu, sa, ho, se. Aprenda esses primeiro.",
        "No Fácil dá para esperar a segunda metade; no Difícil o Hops toca logo depois das sílabas decisivas.",
      ],
      faq: [
        ["O que é o Hyakunin Isshu?", "Uma coleção de 100 poemas de 100 poetas reunida no século XIII. O jogo de cartas, o karuta, é muito popular no Japão, principalmente no Ano-Novo."],
        ["Preciso saber japonês?", "Não. Ligue o romaji e o leitor e as cartas mostram os poemas em letras latinas."],
        ["O que são cartas mortas?", "Poemas cujas cartas não estão na mesa. Também são lidos: não toque em nada até aparecer um que você veja."],
      ],
    },
    daifugo: {
      intro:
        "Jogue Presidente grátis, o jogo de cartas que no Japão se chama Daifugō (大富豪). Fique sem cartas antes dos outros superando cada jogada, limpe a mesa com um 8 e vire a ordem com uma revolução. Jogue contra três adversários no Fácil, Médio ou Difícil, em 3 ou 5 partidas.",
      howTo: [
        "São distribuídas 53 cartas entre quatro jogadores: o baralho de 52 e um coringa. Começa a primeira partida quem tiver o 3 de ouros.",
        "Quem começa pode jogar uma carta, um grupo do mesmo valor (de 2 a 4) ou uma sequência de 3 ou mais do mesmo naipe. Os próximos devem jogar a mesma forma com valor maior, ou passar.",
        "O 3 é a menor carta e o 2 a maior; o coringa vale qualquer carta. Quando todos os outros passam, a mesa limpa e quem jogou por último começa de novo.",
        "Qualquer jogada com um 8 limpa a mesa na hora. Quatro iguais fazem uma revolução: até a próxima, as cartas baixas vencem as altas.",
        "O primeiro a acabar vira Presidente, depois Vice-presidente, Pobre e Mendigo. Na partida seguinte o Mendigo dá suas 2 melhores cartas ao Presidente e recebe 2; o Pobre e o Vice-presidente trocam 1.",
      ],
      tips: [
        "Livre-se cedo das cartas baixas soltas, enquanto os outros ainda jogam baixo.",
        "Guarde um 2 ou o coringa para retomar a mão quando precisar.",
        "Conte os coringas e os 2 já jogados: quando acabarem, seus ases mandam.",
      ],
      faq: [
        ["Presidente é o mesmo que Daifugō?", "Sim. Daifugō (大富豪) é o nome japonês; em muitos países se chama Presidente."],
        ["O que faz um 8?", "Qualquer jogada com um 8 encerra a rodada na hora e você começa de novo."],
        ["O que é uma revolução?", "Jogar quatro iguais inverte a ordem: o 3 vira a carta mais forte e o 2 a mais fraca, até outra revolução."],
      ],
    },
    tarot: {
      intro:
        "Jogue grátis o tarô francês, o jogo de cartas das mesas de café da França, não o tarô de adivinhação. Com 78 cartas (quatro naipes com cavaleiro, 21 trunfos e a Desculpa), um jogador assume um contrato e joga contra os outros para fazer os pontos que seus oudlers pedem. Jogue com 3, 4 ou 5 contra o Hops ou online com amigos.",
      howTo: [
        "Cada jogador recebe as mesmas cartas (24 com 3, 18 com 4, 15 com 5) e algumas ficam viradas no centro: o cachorro.",
        "Na sua vez aposte Pequena, Guarda, Guarda sem ou Guarda contra, sempre mais alto, ou passe. Quem aposta mais alto é o tomador e joga sozinho contra os outros (com 5, chama um rei e quem o tem joga com ele).",
        "Com Pequena ou Guarda o tomador mostra o cachorro, junta à mão e separa o mesmo número de cartas: nada de reis nem oudlers.",
        "Siga o naipe. Sem ele, trunfe, e trunfe mais alto se puder; sem trunfos, jogue qualquer carta. A Desculpa pode ser jogada a qualquer momento.",
        "No fim o tomador conta seus pontos. Os oudlers (o 1 e o 21 de trunfo e a Desculpa) definem a meta: 56 pontos sem nenhum, 51 com um, 41 com dois, 36 com os três.",
      ],
      tips: [
        "Aposte com trunfos e oudlers: uns dez trunfos com um ou dois oudlers dão uma boa Guarda com 4.",
        "Na defesa, carregue de pontos as vazas que seu lado ganha.",
        "Proteja o 1 de trunfo: se cair do outro lado, o tomador perde um oudler.",
      ],
      faq: [
        ["É o tarô de adivinhação?", "Não. O tarô francês é um jogo de vazas com um baralho de 78 cartas; ninguém lê o futuro aqui."],
        ["Como se contam os pontos?", "Oudlers e reis valem 4,5, damas 3,5, cavaleiros 2,5, valetes 1,5 e o resto 0,5: 91 no total. A mão vale 25 mais a diferença, vezes o contrato."],
        ["O que é um punhado?", "Com muitos trunfos você pode mostrá-los ao jogar a primeira carta: vale 20, 30 ou 40 pontos para quem ganhar a mão."],
        ["Como se joga com 5?", "Cada um tem 15 cartas e o cachorro 3. O tomador chama um rei e quem o tem joga com ele em segredo."],
      ],
    },
    koikoi: {
      intro:
        "Jogue Koi-Koi grátis, o clássico para dois do hanafuda (as cartas de flores japonesas). Junte cartas do mesmo mês, forme combinações chamadas yaku e, quando fizer uma, decida: parar e marcar ou pedir koi-koi e continuar atrás de mais. Jogue contra o Hops no Fácil, Médio ou Difícil por 3, 6 ou 12 meses.",
      howTo: [
        "As 48 cartas mostram flores de 12 meses, quatro de cada. Cada jogador recebe 8 cartas e outras 8 ficam viradas para cima na mesa.",
        "Na sua vez jogue uma carta. Se houver na mesa outra da mesma flor (mês), você leva as duas; se duas combinarem, escolha uma; se três combinarem, leve as quatro. Senão, sua carta fica na mesa.",
        "Depois a carta de cima do monte é virada e faz o mesmo.",
        "As cartas levadas formam combinações (yaku): Três luzes, Trevo-cervo-borboletas, as fitas vermelhas com poema, as fitas azuis, 5 animais, 5 fitas, 10 simples e mais.",
        "Ao fazer uma combinação nova você escolhe: Parar para marcar agora ou Koi-koi para continuar. Se o Hops marcar antes depois do seu koi-koi, você fica sem nada. 7 pontos ou mais valem o dobro.",
      ],
      tips: [
        "As luzes e o copo de saquê valem mais: leve-os sempre que puder.",
        "Olhe as cartas do Hops: se falta uma para ele fechar uma combinação, leve-a ou não a deixe na mesa.",
        "Peça koi-koi cedo com pouco ponto; pare quando o Hops estiver perto de uma combinação ou sua mão estiver acabando.",
      ],
      faq: [
        ["Como se joga Koi-Koi?", "Jogue uma carta para levar outra do mesmo mês da mesa, depois vire a do monte e faça o mesmo. Forme yaku e, ao fazer um, pare ou peça koi-koi."],
        ["O que significa koi-koi?", "Significa «vem, vem»: você continua para marcar mais. Se o adversário marcar antes, você não marca nada no mês."],
        ["Quais são os melhores yaku?", "Cinco luzes (10 pontos), Quatro luzes (8), Quatro luzes com chuva (7) e depois Três luzes, Trevo-cervo-borboletas e as fitas (5 cada)."],
        ["É jogo de aposta?", "Não. Aqui o Koi-Koi é jogado só por pontos contra o Hops. Nada é apostado nem comprado."],
      ],
    },
    gomoku: {
      intro:
        "Jogue gomoku grátis online, o jogo japonês de cinco em linha (五目並べ). Em turnos, coloquem pedras num tabuleiro de 15×15 e quem alinhar cinco primeiro vence. Jogue contra o Hops no Fácil, Médio ou Difícil, com um amigo no mesmo aparelho ou com alguém online por um link.",
      howTo: [
        "O tabuleiro tem 15 × 15 pontos. Um lado joga de pretas e o outro de brancas; as pretas começam.",
        "Em turnos, coloque uma pedra em qualquer ponto vazio. As pedras não se movem nem são capturadas.",
        "Vence quem fizer primeiro cinco pedras seguidas: na horizontal, vertical ou diagonal. Aqui seis ou mais seguidas também vencem (regras livres).",
        "Se o tabuleiro encher sem nenhum cinco, dá empate.",
        "No celular, o primeiro toque mostra sua pedra e o segundo a coloca, assim um toque errado não custa a partida. Com mouse, um clique coloca.",
      ],
      tips: [
        "Comece perto do centro: uma pedra ali pode virar um cinco em todas as direções.",
        "Fique de olho no três aberto do adversário (três seguidas com as duas pontas livres). Bloqueie uma ponta logo, ou vira um quatro aberto impossível de parar.",
        "Um quatro aberto vence: há dois lugares para completá-lo e só dá para bloquear um.",
        "O ataque mais forte é a ameaça dupla, como um quatro e um três aberto feitos com uma só pedra. Procure pontos onde duas linhas suas se cruzam.",
        "Travou? Toque em Me ensina: o Hops mostra um bom ponto e explica por quê, como bloquear um três ou fazer um quatro.",
      ],
      faq: [
        ["Como se vence no gomoku?", "Sendo o primeiro a pôr cinco pedras seguidas, na horizontal, vertical ou diagonal. Aqui seis ou mais seguidas também vencem."],
        ["Quem começa no gomoku?", "As pretas sempre começam. Contra o Hops as cores trocam a cada partida, então vocês revezam a primeira jogada."],
        ["O que é um três aberto?", "Três pedras suas seguidas com as duas pontas vazias. Mais uma pedra faz um quatro aberto, que não dá para bloquear, então é preciso responder na hora."],
        ["Gomoku é o mesmo que cinco em linha?", "Sim. Gomoku quer dizer cinco peças em fila em japonês. Também é chamado de cinco em linha, gobang ou renju (o renju acrescenta regras para as pretas)."],
        ["Posso jogar gomoku com um amigo?", "Sim. Escolha 2 jogadores para jogar no mesmo celular ou computador, ou Online para mandar um link a um amigo."],
      ],
    },
    connect4: {
      intro:
        "4 em Linha online grátis contra o Hops ou um amigo. Solte suas peças, bloqueie o adversário e seja o primeiro a ligar quatro em linha. É o clássico jogo que muita gente conhece como Lig 4. Você também pode jogar 4 em Linha online com um amigo: mande um link e ele entra pelo celular ou computador.",
      howTo: [
        "Toque numa coluna para soltar uma peça. Ela cai até o espaço vazio mais baixo.",
        "Você joga com as peças vermelhas e o Hops com as amarelas. Cada um solta uma peça por vez.",
        "Ligue quatro peças suas em linha, na horizontal, na vertical ou na diagonal, para vencer.",
        "Se o tabuleiro encher sem ninguém ligar quatro, dá empate. Escolha Fácil, Médio ou Difícil, ou 2 jogadores no mesmo aparelho.",
      ],
      tips: [
        "Jogue na coluna do meio logo no começo; ela faz parte do maior número de linhas possíveis.",
        "Antes de cada jogada, veja se o Hops pode vencer na próxima rodada e bloqueie.",
        "Procure ameaças empilhadas: se você precisa da mesma coluna duas vezes, o adversário pode ser obrigado a entregar a segunda casa para você.",
        "Evite soltar uma peça logo abaixo de uma casa de que o adversário precisa.",
        "Para jogar online com um amigo, abra a aba Online, escolha Jogar com um amigo e envie o link. A partida começa assim que ele abrir e cada jogada tem um relógio de 45 segundos. Na Partida rápida você joga com a próxima pessoa que estiver procurando e, se ninguém aparecer em 20 segundos, o Hops senta no lugar.",
      ],
      faq: [
        ["O Hops joga bem?", "No Fácil ele pensa umas duas jogadas à frente, no Médio quatro e no Difícil seis, o que é um desafio de verdade."],
        ["Dá para jogar 4 em Linha com dois jogadores?", "Sim. Escolha 2 jogadores e passem o aparelho a cada vez."],
        ["É grátis?", "Sim. Jogue grátis no navegador do celular ou do computador, sem baixar nada."],
        ["Dá para jogar 4 em Linha online com amigos?", "Sim. Escolha Online e depois Jogar com um amigo, e mande o link pelo WhatsApp ou por mensagem. Seu amigo toca no link e a partida começa, no celular ou no computador. A Partida rápida encontra um adversário qualquer, e as suas vitórias contra pessoas entram no ranking Online."],
        ["Precisa criar conta para jogar online?", "Não. É grátis e não tem cadastro: o GameLake cria um nome de convidado para cada jogador automaticamente. Não há chat aberto, só alguns emojis amigáveis. Se quiser, você pode criar uma conta depois para guardar seu progresso em outro aparelho."],
      ],
    },
    towerdefense: {
      intro:
        "Jogue Tower Defense grátis online em 3D. Esqueletos saem de portões em ruínas e seguem as estradas de uma ilha de hexágonos até o seu castelo. Construa arqueiros, catapultas, magos e cavaleiros nos hexágonos de grama ao lado da estrada, melhore-os com o ouro que entra e defenda o castelo até a última onda. Doze mapas feitos à mão se abrem um depois do outro, cada um com rios, pontes, colinas e florestas, no Fácil, Normal ou Difícil. Guarde vidas para três estrelas ou defenda um mapa junto com um amigo online.",
      howTo: [
        "Escolha um mapa e a dificuldade. Fácil dá 20 vidas e mais ouro, Normal é o jogo clássico e Difícil dá 10 vidas e ondas mais duras.",
        "Toque num hexágono de grama ou colina ao lado da estrada e escolha uma torre: Arqueiros (tiros rápidos em um esqueleto), Catapulta (pedras lentas contra o grupo), Mago (magia que atravessa escudos e freia) ou Cavaleiros (entram na estrada, bloqueiam e lutam).",
        "Toque em Começar a primeira onda quando estiver pronto. Cada esqueleto derrubado dá ouro; cada um que chega ao castelo custa uma vida, e o Senhor dos Ossos custa cinco.",
        "Toque numa torre para melhorá-la duas vezes ou vendê-la por 70% do que custou. A próxima onda vem sozinha após uma pausa, ou envie antes para ganhar ouro extra.",
        "Aguente todas as ondas para vencer o mapa. Perca no máximo um décimo das vidas para três estrelas; o próximo mapa abre assim que você vence.",
      ],
      tips: [
        "Construa onde a estrada faz curva. Uma torre no lado de dentro da curva vê os mesmos esqueletos pelo dobro do tempo.",
        "Misture as torres. Escudeiros aguentam flechas e pedras, então um ou dois magos valem a pena desde a primeira onda com necromantes.",
        "Coloque os cavaleiros logo à frente dos seus melhores atiradores: cada segundo que um esqueleto para para lutar é um segundo de golpes das torres.",
        "Colinas dão 20% a mais de alcance, e o anel dourado da dica do Hops mostra o hexágono que cobre mais estrada.",
        "Melhore antes de se espalhar. Um arqueiro de nível 3 faz mais que dois novos e não ocupa espaço ao lado da estrada.",
      ],
      faq: [
        ["Este Tower Defense é grátis?", "Sim. Ele roda no navegador do celular, tablet ou computador, sem download, sem cadastro e sem compras."],
        ["O que cada torre faz?", "Arqueiros atiram rápido em um esqueleto, a catapulta joga pedras lentas que acertam tudo onde caem, a magia do mago atravessa escudos e freia, e os cavaleiros bloqueiam a estrada e lutam. A magia causa o dobro nos necromantes."],
        ["O que são necromantes?", "Esqueletos magos de chapéu vermelho que levantam esqueletos caídos perto deles a cada poucos segundos. Derrube-os primeiro, de preferência com uma torre de mago."],
        ["Como consigo três estrelas?", "Vença o mapa perdendo no máximo um décimo das vidas: duas no Fácil ou Normal, uma no Difícil. Cada mapa guarda as melhores estrelas de cada dificuldade."],
        ["Posso jogar Tower Defense com um amigo?", "Sim. Escolha Defendam juntos no cartão inicial e envie o link. Vocês constroem na mesma ilha com ouro dividido, e qualquer um pode enviar a próxima onda."],
        ["Os mapas são todos iguais?", "Não. Os doze mapas ficam em três mundos de quatro. Nos Prados Verdes as torres em colinas alcançam 20% mais longe; nas estradas geladas do Passo Gelado os esqueletos andam 8% mais rápido, mas você começa com mais ouro; nos Planaltos de Outono as torres em colinas alcançam 40% mais longe, então o terreno alto vale muito."],
      ],
    },
    dirtflip: {
      intro:
        "Jogue Dirt Flip, um jogo de moto grátis em 3D. Pilote uma moto de trilha por uma pista de rampas de madeira, buracos, caixotes, troncos e barris, da largada até o arco de chegada. Incline para trás e para frente para cair nas duas rodas, dê mortais no ar para tirar tempo do relógio e ganhe até três estrelas em cada uma das 20 fases de dois mundos: Serra dos Pinheiros sob o sol da manhã e Hora Dourada no pôr do sol. Todo dia tem uma nova trilha do dia e um Desafio para correr contra um amigo na mesma fase.",
      howTo: [
        "Segure o acelerador para andar: o botão coral GAS no celular, ↑ ou W no teclado. Freie com o outro botão, ↓ ou S.",
        "Incline para trás com ← ou A (os botões ‹ › da esquerda no celular) e para frente com → ou D. No ar a moto inteira gira; no chão, incline para trás segurando o acelerador para empinar e pular troncos e caixotes.",
        "Caia com as duas rodas na terra ou numa rampa. Se a cabeça ou as costas do piloto baterem em algo, é queda e você volta para a última bandeira amarela.",
        "Cada volta completa no ar com um bom pouso tira 1,5 segundo do seu tempo. Passe pelo arco de chegada para terminar a fase.",
        "Termine rápido para ganhar estrelas: a tela de chegada mostra os tempos para três e duas estrelas. Terminar uma fase abre a próxima.",
      ],
      tips: [
        "Mantenha o acelerador nas rampas: decolar devagar faz você cair antes da rampa de pouso, dentro do buraco.",
        "Copie o ângulo da rampa de pouso: abaixe um pouco a frente quando a rampa desce.",
        "Dê mortais só nos saltos grandes. Um mortal precisa de quase um segundo no ar.",
        "Freie antes dos caixotes se chegar rápido demais, suba pela tábua e desça do outro lado inclinando um pouco para trás.",
        "Travou numa fase? Toque no Hops: o fantasma dele corre ao seu lado e mostra quando inclinar (essa volta conta como treino).",
      ],
      faq: [
        ["Dirt Flip é grátis?", "Sim. Roda no navegador do celular, tablet e computador, sem download, sem cadastro e sem compras."],
        ["Como dar um mortal com a moto?", "Segure inclinar para trás (ou para frente) no ar. A moto continua girando enquanto você segura; solte um pouco antes do pouso para as rodas tocarem primeiro."],
        ["O que acontece quando eu caio?", "O piloto cai e você volta para a última bandeira depois de um segundo. O relógio continua, então a queda custa tempo, mas nunca a fase."],
        ["Dá para jogar no celular?", "Sim. Vire o celular de lado: acelerador e freio ficam no polegar direito e as inclinações no esquerdo."],
        ["Posso correr contra um amigo?", "Sim. Escolha Desafio na tela inicial e mande o link. Vocês correm a mesma fase ao mesmo tempo e ganha quem cruzar a chegada primeiro."],
        ["O que é a trilha do dia?", "Uma fase por dia, igual para todos, com uma só tentativa. Seu tempo vai para o ranking diário."],
      ],
    },
    goose: {
      intro:
        "Jogue o Jogo do Ganso grátis, online e em 3D. Sessenta e três casas sobem em espiral por uma ilha até o castelo. Jogue dois dados, suba a estrada e corra contra o Hops e seus amigos até a casa 63. Os gansos te levam voando, e a ponte, a pousada, o poço, o labirinto, a torre e a tempestade mudam seu caminho. Jogue contra 1 a 3 rivais, passe o celular entre 2 a 4 pessoas ou mande um link e jogue online.",
      howTo: [
        "Toque em Jogar os dados. Os dados caem na estrada e seu peão anda a soma, casa por casa.",
        "Há gansos nas casas 5, 9, 14, 18, 23, 27, 32, 36, 41, 45, 50, 54 e 59: caia num e voe de novo o mesmo número.",
        "A 6 é a ponte, para a 12. A 19 é a pousada: uma rodada sem jogar. A 31 é o poço: preso até outro cair, ou três rodadas.",
        "A 42 é o labirinto, de volta à 30. A 52 é a torre: duas rodadas presas. A 58 é a tempestade, de volta à 46.",
        "Caiu onde há outro peão? Ele volta para a casa de onde você saiu. Chegue ou passe da 63 para vencer.",
      ],
      tips: [
        "Não há escolhas: os dados decidem tudo e o jogo é justo para todos.",
        "Com mais jogadores, o poço assusta menos: se outro cair, você sai.",
        "No fim, cada jogada conta: chegar ou passar da 63 vence, mas a 58 esconde uma tempestade.",
        "Para jogar online, escolha Online, Jogar com um amigo e mande o link. Até quatro pessoas.",
      ],
      faq: [
        ["Como se joga o Jogo do Ganso?", "Joga-se dois dados e anda-se a soma. Gansos fazem voar o mesmo número de novo; ponte, pousada, poço, labirinto, torre e tempestade mudam o caminho. Vence quem chegar primeiro à 63."],
        ["Dá para jogar online com amigos?", "Sim: escolha Online, Jogar com um amigo e mande o link. De 2 a 4 jogadores."],
      ],
    },
    isolation: {
      intro:
        "Jogue Isolamento grátis online, o jogo de tabuleiro que na Turquia se chama Abluka. Cada turno tem dois passos: mova sua peça uma casa em qualquer uma das oito direções e depois bloqueie uma casa vazia até o fim da partida. O tabuleiro encolhe a cada turno, e perde quem não puder se mover na sua vez. Jogue contra o Hops no Fácil, Normal ou Difícil, com um amigo na mesma tela ou online por um link. Uma partida pode ter um set ou ser melhor de três ou cinco.",
      howTo: [
        "O tabuleiro tem 7 × 7 ladrilhos brancos numa bandeja de pedra. Sua peça amarelo-girassol começa no meio da fileira de baixo, e a peça verde-azulada no meio da fileira de cima.",
        "Na sua vez, toque num dos pontos escuros para mover sua peça uma casa: na horizontal, na vertical ou na diagonal, para uma casa livre sem a outra peça.",
        "Depois toque em qualquer casa vazia do tabuleiro para bloqueá-la. O ladrilho cai num buraco escuro, e ninguém pode pisar ali de novo.",
        "Se quem tem a vez não tiver nenhuma casa livre ao lado da peça, fica cercado e perde o set. Vença sets suficientes para levar a partida.",
      ],
      tips: [
        "No começo, fique perto do centro. Em campo aberto você tem até oito saídas; na borda, cinco; num canto, só três.",
        "Bloqueie onde dói: a melhor casa costuma ser uma ao lado da outra peça, que ela precisaria para fugir, não uma lá longe.",
        "Conte as saídas dos dois. Antes de mover, veja quantas você mantém e quantas o rival terá depois do seu bloqueio.",
        "Cuidado com os muros. Quando os buracos dividem o tabuleiro em dois, quem fica na área maior costuma vencer, então dispute o lado maior.",
      ],
      faq: [
        ["O que é Abluka?", "Abluka é o nome turco deste jogo, vendido por anos como jogo de tabuleiro de madeira: duas peças num tabuleiro pequeno, um passo e um bloqueio por turno, até alguém ficar cercado. Também é conhecido como Isolation."],
        ["As peças andam como a rainha?", "Não. Aqui cada peça anda exatamente uma casa por turno, em qualquer uma das oito direções, como no Abluka."],
        ["A partida pode empatar?", "Não. Cada turno tira uma casa, então no fim alguém sempre fica cercado. Se um movimento cerca as duas peças, vence quem o fez."],
        ["Qual a força do Hops?", "No Fácil ele anda e bloqueia sem muito plano, no Normal olha um turno à frente e no Difícil calcula vários turnos. Toque em Me ensina para ver a melhor jogada; a partida passa a contar como treino."],
        ["Posso jogar online com um amigo?", "Sim. Escolha Online, depois Jogar com um amigo, e mande o link. Partida rápida encontra outra pessoa que esteja procurando. Sua peça fica sempre embaixo na sua tela."],
      ],
    },
    reversi: {
      intro:
        "Jogue Reversi grátis online contra o Hops ou contra um amigo na mesma tela. Coloque suas peças pretas para cercar as brancas do Hops, vire-as para o seu lado e termine com mais peças no tabuleiro. Fácil, Médio e Difícil, com um botão Me ensina que mostra uma boa jogada e explica por quê. Você também pode jogar Reversi online com um amigo: mande um link e ele entra pelo celular ou computador.",
      howTo: [
        "O tabuleiro é de feltro verde, com 8×8 casas, e começa com quatro peças no centro, duas de cada cor. Você joga com as pretas e começa; o Hops joga com as brancas.",
        "Toque num dos pontos para colocar uma peça. Os pontos mostram as jogadas válidas: cada jogada precisa cercar pelo menos uma linha de peças do Hops entre a peça nova e outra sua, na horizontal, vertical ou diagonal.",
        "Todas as peças cercadas viram para a sua cor, em todas as direções ao mesmo tempo. Uma jogada pode virar várias linhas.",
        "Se você não tiver jogada válida, passa a vez e o Hops joga de novo. A partida acaba quando ninguém pode jogar, geralmente com o tabuleiro cheio.",
        "Vence quem tiver mais peças no fim. Escolha Fácil, Médio ou Difícil, ou 2 jogadores no mesmo aparelho, e toque em Me ensina quando quiser uma dica.",
      ],
      tips: [
        "Pegue os cantos. Uma peça no canto nunca pode ser virada e ajuda a segurar as bordas ao lado.",
        "Evite as casas coladas num canto vazio, principalmente a diagonal. Jogar ali costuma entregar o canto ao adversário.",
        "Não vire o máximo de peças no começo. Menos peças muitas vezes significa menos jogadas para o adversário, e ficar sem boas jogadas é como se perde.",
        "Conte as respostas do adversário antes de jogar: uma jogada que o deixa com só uma ou duas opções costuma ser forte.",
        "Cuidado com as bordas. Uma peça segura na borda é boa, mas uma que pode ser cercada dos dois lados é um presente.",
        "Para jogar online com um amigo, abra a aba Online, escolha Jogar com um amigo e envie o link. A partida começa assim que ele abrir e cada jogada tem um relógio de 45 segundos. Na Partida rápida você joga com a próxima pessoa que estiver procurando e, se ninguém aparecer em 20 segundos, o Hops senta no lugar.",
      ],
      faq: [
        ["Quais são as regras do Reversi?", "Dois jogadores colocam peças alternadamente num tabuleiro 8×8 que começa com quatro peças no centro. Cada jogada precisa cercar pelo menos uma linha reta de peças do adversário entre a peça nova e outra sua; as peças cercadas mudam para a sua cor. Se não puder jogar, você passa, e quando ninguém pode jogar vence quem tiver mais peças."],
        ["Como ganhar no Reversi?", "Pegue os cantos, fique longe das casas ao lado de cantos vazios e deixe o adversário com poucas jogadas boas. Ter muitas peças no meio da partida importa bem menos do que ter os cantos e as últimas boas jogadas."],
        ["Reversi é a mesma coisa que Othello?", "Othello é uma marca registrada do mesmo jogo. Aqui as regras são as padrão: o mesmo tabuleiro 8×8, as mesmas quatro peças iniciais e a mesma regra de virar."],
        ["O que acontece quando não dá para jogar no Reversi?", "Você passa a vez e o adversário joga de novo. Se nenhum dos dois puder jogar, a partida termina e as peças são contadas."],
        ["O Hops joga bem?", "No Fácil ele erra bastante e costuma entregar cantos, no Médio pensa duas jogadas à frente e no Difícil cinco, jogando as últimas dez casas com perfeição."],
        ["O Reversi é grátis?", "Sim. Jogue grátis no navegador do celular, tablet ou computador, sem download e sem conta."],
        ["Dá para jogar Reversi online com amigos?", "Sim. Escolha Online e depois Jogar com um amigo, e mande o link pelo WhatsApp ou por mensagem. Seu amigo toca no link e a partida começa, no celular ou no computador. A Partida rápida encontra um adversário qualquer, e as suas vitórias contra pessoas entram no ranking Online."],
        ["Precisa criar conta para jogar online?", "Não. É grátis e não tem cadastro: o GameLake cria um nome de convidado para cada jogador automaticamente. Não há chat aberto, só alguns emojis amigáveis. Se quiser, você pode criar uma conta depois para guardar seu progresso em outro aparelho."],
      ],
    },
    chess: {
      intro:
        "Jogue xadrez online grátis contra o Hops em três níveis de força, ou contra um amigo na mesma tela. Com todas as regras, incluindo roque, en passant e promoção. Você também pode jogar xadrez online com um amigo: mande um link e ele entra pelo celular ou computador.",
      howTo: [
        "Você joga de brancas e começa. Toque numa peça para ver os lances possíveis e depois numa casa destacada, ou arraste a peça.",
        "Cada peça se move do seu jeito: o peão anda para a frente, o cavalo em L, o bispo na diagonal, a torre em linha reta, a dama em qualquer direção e o rei uma casa.",
        "Dê xeque no rei adversário sem deixar saída (xeque-mate) para vencer.",
        "A partida termina empatada por afogamento, repetição tripla, regra dos 50 lances ou material insuficiente para dar mate.",
        "Quando um peão chega à última fileira, escolha em que peça ele vai se transformar. Desfazer está disponível no Fácil e no Médio.",
      ],
      tips: [
        "Controle o centro com os peões e desenvolva cavalos e bispos logo cedo.",
        "Faça o roque nos primeiros dez lances para deixar o rei protegido.",
        "Antes de cada lance, pergunte a si mesmo o que o último lance do adversário está ameaçando.",
        "Na abertura, não mexa a mesma peça duas vezes sem um bom motivo.",
        "No fim da partida, toque em Revisar partida: o Hops avalia cada lance, de Melhor a Erro grave, mostra a precisão de cada lado e desenha com uma seta um lance melhor.",
        "Para jogar online com um amigo, abra a aba Online, escolha Jogar com um amigo e envie o link. A partida começa assim que ele abrir. Antes de enviar, você escolhe o relógio: 1, 3 + 2, 5, 10, 10 + 5 ou 30 minutos, e o seu amigo vê antes do primeiro lance. As cores se alternam a cada partida, e a partida rápida usa 10 minutos mais 5 segundos por lance. Dá para propor empate ou desistir. Na Partida rápida você joga com a próxima pessoa que estiver procurando e, se ninguém aparecer em 20 segundos, o Hops senta no lugar.",
      ],
      faq: [
        ["Dá para jogar xadrez contra o computador?", "Sim. O Hops joga no Fácil, no Médio e no Difícil. No Difícil ele calcula mais fundo e não deixa desfazer lances."],
        ["Duas pessoas podem jogar no mesmo aparelho?", "Sim. Escolha 2 jogadores e o tabuleiro é compartilhado na mesma tela. Antes do primeiro lance, toque no botão do relógio para jogar com tempo (3 + 2, 5 ou 10 minutos)."],
        ["Este jogo de xadrez é grátis?", "Sim. É grátis no navegador, sem baixar nada e sem criar conta."],
        ["Dá para jogar xadrez online com amigos?", "Sim. Escolha Online e depois Jogar com um amigo, e mande o link pelo WhatsApp ou por mensagem. Seu amigo toca no link e a partida começa, no celular ou no computador. A Partida rápida encontra um adversário qualquer, e as suas vitórias contra pessoas entram no ranking Online."],
        ["Precisa criar conta para jogar online?", "Não. É grátis e não tem cadastro: o GameLake cria um nome de convidado para cada jogador automaticamente. Não há chat aberto, só alguns emojis amigáveis. Se quiser, você pode criar uma conta depois para guardar seu progresso em outro aparelho."],
      ],
    },
    checkers: {
      intro:
        "Jogue damas online grátis contra o Hops, em três níveis, ou contra um amigo na mesma tela. Aqui é o jogo de damas clássico 8×8 com regras inglesas (damas americanas): captura obrigatória, capturas em sequência e dama coroada. Você também pode jogar damas online com um amigo: mande um link e ele entra pelo celular ou computador.",
      howTo: [
        "Você joga com as peças pretas embaixo e começa; o Hops joga com as cor de marfim. As peças ficam só nas casas vermelhas escuras.",
        "Toque numa peça e depois numa casa brilhante, ou arraste. Uma pedra comum anda uma casa na diagonal para a frente.",
        "Pule na diagonal por cima de uma peça adversária até a casa vazia atrás dela para capturá-la. Se dá para capturar, é obrigatório, e você continua pulando enquanto puder. Peças que precisam capturar ganham um anel laranja tracejado.",
        "Chegou à última fila, a peça vira dama: ela anda e captura na diagonal para a frente e para trás, uma casa por vez.",
        "Atenção: no Brasil é comum a dama andar várias casas e a pedra capturar para trás. Aqui usamos as regras clássicas 8×8: pedras só capturam para a frente e a dama anda uma casa.",
        "Vence quem captura todas as peças do outro ou o deixa sem lances. 40 lances de cada lado sem captura, ou a mesma posição três vezes, é empate.",
      ],
      tips: [
        "Mantenha a última fila ocupada o máximo possível: assim o Hops não consegue fazer dama.",
        "Peças nas bordas laterais não podem ser capturadas, são um porto seguro.",
        "Antes de mexer, veja se sua peça vai ficar com uma adversária na diagonal e uma casa vazia atrás.",
        "Use a captura obrigatória: entregue uma peça para o Hops ter que comer e prepare uma captura dupla.",
        "Se estiver na frente, troque peça por peça: com menos peças, sua vantagem pesa mais.",
        "Travou? Toque em Me ensina e o Hops destaca um bom lance e explica o porquê.",
        "Para jogar online com um amigo, abra a aba Online, escolha Jogar com um amigo e envie o link. A partida começa assim que ele abrir e cada jogada tem um relógio de 45 segundos. Na Partida rápida você joga com a próxima pessoa que estiver procurando e, se ninguém aparecer em 20 segundos, o Hops senta no lugar.",
      ],
      faq: [
        ["Quais são as regras do jogo de damas?", "Cada jogador começa com 12 peças nas casas escuras de um tabuleiro 8×8. As peças andam na diagonal e capturam pulando a peça adversária. A captura é obrigatória, vale capturar em sequência e a peça que chega ao fim vira dama, que anda para trás também. Vence quem deixa o outro sem peças ou sem lances."],
        ["A captura é obrigatória nas damas?", "Sim. Se puder capturar, você deve. Se houver várias capturas, você escolhe qual, mas precisa completar todos os saltos."],
        ["Qual a diferença para as damas brasileiras?", "Aqui jogamos as regras clássicas inglesas 8×8: as pedras só capturam para a frente, a dama anda uma casa por vez e não é obrigatório escolher a maior captura. Nas damas brasileiras a dama voa e a pedra captura para trás."],
        ["Como ganhar no jogo de damas?", "Capture todas as peças do adversário ou bloqueie-as. Proteja sua última fila, evite buracos que permitam capturas duplas e tente fazer dama cedo."],
        ["Dá para jogar damas contra o computador?", "Sim. O Hops joga no Fácil, Médio e Difícil. O Fácil é ótimo para aprender e o Difícil pensa muitos lances à frente."],
        ["Dá para jogar em dois no mesmo aparelho?", "Sim. Escolha 2 jogadores e revezem no mesmo celular, tablet ou computador."],
        ["É grátis?", "Sim. É grátis no navegador, sem download e sem cadastro."],
        ["Dá para jogar damas online com amigos?", "Sim. Escolha Online e depois Jogar com um amigo, e mande o link pelo WhatsApp ou por mensagem. Seu amigo toca no link e a partida começa, no celular ou no computador. A Partida rápida encontra um adversário qualquer, e as suas vitórias contra pessoas entram no ranking Online."],
        ["Precisa criar conta para jogar online?", "Não. É grátis e não tem cadastro: o GameLake cria um nome de convidado para cada jogador automaticamente. Não há chat aberto, só alguns emojis amigáveis. Se quiser, você pode criar uma conta depois para guardar seu progresso em outro aparelho."],
      ],
    },
    jigsaw: {
      intro:
        "Jogue quebra-cabeça grátis online: peças de verdade, com pontas e encaixes, cortadas de 16 cenas ilustradas cheias de detalhes: raposas, pandas, papagaios-do-mar, um recife de coral, um porto e mais. Arraste as peças para o tabuleiro, ouça o clique do encaixe e escolha de 12 a 63 peças. Sem baixar nada, feito para o celular.",
      howTo: [
        "Escolha um modo: Fácil tem 12 peças, Médio 35 e Difícil 63. O Diário tem a mesma imagem e o mesmo corte para todos.",
        "As peças soltas ficam na bandeja embaixo do tabuleiro (ao lado, em telas grandes). Deslize a bandeja para o lado para ver mais.",
        "Arraste uma peça para o tabuleiro. Quando ela chega perto do lugar certo, encaixa com um clique e fica lá.",
        "Duas peças soltas que combinam se juntam quando você solta uma ao lado da outra, e passam a se mover juntas.",
        "Travou? Guia mostra a imagem clarinha no tabuleiro, Bordas mostra só as peças com lado reto e Me ensina destaca uma peça e onde ela vai.",
      ],
      tips: [
        "Comece pelos quatro cantos e depois pelo resto da borda: peças com um lado reto sempre ficam na moldura.",
        "Separe por cor. Peças de céu vão em cima; água e grama, embaixo.",
        "Avance a partir do que já montou: as peças ao lado de uma parte pronta são as mais fáceis de achar.",
        "Olhe também o formato. Uma peça com pontas dos dois lados fica entre duas peças com encaixes.",
        "Junte pequenos grupos de peças fora do tabuleiro e depois coloque o grupo inteiro de uma vez.",
      ],
      faq: [
        ["O quebra-cabeça é grátis?", "É. Jogue grátis no navegador do celular, tablet ou computador, sem baixar nada e sem cadastro."],
        ["Quantas peças tem cada quebra-cabeça?", "Fácil tem 12 peças, Médio 35, Difícil 63 e o Diário 30."],
        ["Posso escolher a imagem?", "Pode. No Fácil, Médio e Difícil toque em Imagem para escolher qualquer pintura do lago. No Diário a imagem já vem escolhida."],
        ["O que é a guia?", "Uma cópia clarinha da imagem pronta no tabuleiro, para ver onde cada peça vai. Ela vem ligada no Fácil, pode ser ligada no Médio e no Diário, e o Difícil não tem."],
        ["Tem quebra-cabeça diário?", "Tem. Todo dia há um quebra-cabeça Diário novo: a mesma imagem e o mesmo corte para todo mundo, com ranking próprio."],
        ["Como jogar quebra-cabeça no celular?", "O tabuleiro cabe na tela e as peças ficam numa bandeja embaixo dele. Deslize a bandeja para o lado para ver as peças e arraste uma para cima, até o tabuleiro."],
      ],
    },
    ludo: {
      intro:
        "Jogue Ludo grátis online contra o Hops e os amigos dele, ou passe o celular para 2 a 4 jogadores. Jogue o dado, leve suas quatro peças pelo tabuleiro e chegue em casa primeiro. Você também pode jogar Ludo online com amigos, de 2 a 4 jogadores: mande um link e eles entram pelo celular ou computador.",
      howTo: [
        "Escolha Fácil, Médio ou Difícil para jogar contra 1 a 3 bots, ou Amigos para 2 a 4 pessoas no mesmo aparelho. Escolha o número de jogadores e toque em Começar.",
        "Toque no dado para jogar. Você precisa tirar 6 para levar uma peça da sua base até a casa de saída.",
        "Toque numa peça brilhando para andar o número que saiu. Se só houver um movimento possível, ela anda sozinha.",
        "Com 6 você joga de novo, mas três 6 seguidos fazem você perder a vez. Pare em cima de uma peça rival para mandá-la de volta para a base dela. Estrelas e casas de saída são seguras.",
        "Dê uma volta no tabuleiro e suba pela sua reta colorida. É preciso o número exato para chegar em casa. Vence quem levar as quatro peças primeiro.",
      ],
      tips: [
        "Use os 6 para tirar peças cedo: com mais peças no tabuleiro, você tem mais opções a cada jogada.",
        "Não pare de uma a seis casas à frente de um rival: é exatamente aí que ele pode cair em cima de você. Estrelas e casas de saída são seguras.",
        "Capturar uma peça que já andou muito é o que mais atrasa o rival.",
        "Na sua reta final ninguém pode pegar você, então apresse as peças em perigo e deixe as seguras esperarem.",
        "Ligue o \"Me ensina\" e o Hops mostra uma boa jogada a cada vez e explica por quê.",
        "Para jogar online com amigos, abra a aba Online, escolha Jogar com um amigo, escolha 2, 3 ou 4 jogadores e envie o link. Quando pelo menos um amigo tiver entrado, você pode tocar em Começar já com o Hops e o Hops ocupa os lugares vazios. Na Partida rápida você joga com a próxima pessoa que estiver procurando e, se ninguém aparecer em 20 segundos, o Hops senta no lugar. Cada vez tem um relógio de 20 segundos.",
      ],
      faq: [
        ["Como se tira uma peça no Ludo?", "É preciso tirar 6. A peça vai para a sua casa de saída e, como saiu 6, você joga de novo."],
        ["O que acontece se eu tirar três 6 seguidos?", "Sua vez acaba na hora e o terceiro 6 não é jogado. O próximo jogador joga o dado."],
        ["Dá para capturar numa estrela?", "Não. Estrelas e casas de saída coloridas são seguras: ali ninguém é capturado e peças de cores diferentes podem dividir a casa."],
        ["Precisa do número exato para terminar?", "Sim. A peça só entra em casa com o número certo. Se o dado for maior, mova outra peça."],
        ["Quantas pessoas podem jogar?", "De duas a quatro. Contra 1, 2 ou 3 bots (Hops, o pato Pip e o caracol Shelly), ou escolha Amigos e passe o aparelho."],
        ["Os bots jogam bem?", "No Fácil eles jogam quase ao acaso, no Médio jogam direitinho, com um deslize de vez em quando, e no Difícil sempre procuram capturas, casas seguras e o caminho mais rápido até o fim."],
        ["O Ludo é grátis?", "Sim. Jogue grátis no navegador do celular, tablet ou computador, sem download e sem conta. Se você sair no meio, a partida fica salva."],
        ["Dá para jogar Ludo online com amigos?", "Sim. Escolha Online e depois Jogar com um amigo, e mande o link pelo WhatsApp ou por mensagem. Seu amigo toca no link e a partida começa, no celular ou no computador. Cabem até quatro pessoas numa mesa. A Partida rápida encontra um adversário qualquer, e as suas vitórias contra pessoas entram no ranking Online."],
        ["Precisa criar conta para jogar online?", "Não. É grátis e não tem cadastro: o GameLake cria um nome de convidado para cada jogador automaticamente. Não há chat aberto, só alguns emojis amigáveis. Se quiser, você pode criar uma conta depois para guardar seu progresso em outro aparelho."],
      ],
    },
    dominoes: {
      intro:
        "Jogue dominó online grátis contra o Hops. Dominó clássico de compra com peças até a carroça de seis: combine as pontas, bata antes dele e chegue a 100 pontos, no Fácil, Médio ou Difícil. Prefere sem comprar? Troque para o dominó bloqueado. Feito para o celular, sem download. Você também pode jogar dominó online com um amigo: mande um link e ele entra pelo celular ou computador.",
      howTo: [
        "Você e o Hops recebem 7 peças de um jogo de 28 (duplo seis). O resto fica virado para baixo no monte.",
        "Começa quem tiver a carroça mais alta (6-6, depois 5-5…). Se ninguém tiver carroça, começa a peça mais pesada.",
        "Na sua vez, jogue uma peça cujo número combine com uma das duas pontas. As peças que podem ser jogadas sobem: toque numa ou arraste até uma ponta. Se encaixar nas duas, toque na ponta que quiser.",
        "Nenhuma encaixa? Toque no monte e compre até uma servir. Com o monte vazio, você passa. Nas regras de bloqueio não se compra: você simplesmente passa.",
        "Bata (jogue todas as peças) para ganhar a rodada e marcar os pontos que sobraram na mão do Hops. Se ninguém puder jogar, o jogo tranca e ganha a mão com menos pontos. Vence quem chegar a 100 pontos (50 no Fácil).",
      ],
      tips: [
        "Livre-se cedo das peças pesadas como 6-6 e 6-5: se o Hops bater, todos os seus pontos vão para ele.",
        "Jogue as carroças cedo também: elas só combinam com um número e são as que mais encalham.",
        "Guarde números variados na mão para responder a qualquer ponta que o Hops deixar.",
        "Se tiver várias peças do mesmo número, deixe esse número na ponta: você continua tendo resposta.",
        "Repare quando o Hops compra ou passa: ele não tem nenhum dos números das pontas. Deixe esses números abertos para ele comprar de novo.",
        "Travou? Toque em Me ensina: o Hops destaca uma boa peça e explica o porquê.",
        "Para jogar online com um amigo, abra a aba Online, escolha Jogar com um amigo e envie o link. A partida começa assim que ele abrir e cada jogada tem um relógio de 45 segundos. Na Partida rápida você joga com a próxima pessoa que estiver procurando e, se ninguém aparecer em 20 segundos, o Hops senta no lugar.",
      ],
      faq: [
        ["Como se joga dominó?", "Cada jogador pega 7 peças. Começa a carroça mais alta e depois cada um, na sua vez, encaixa uma peça cujo número combine com uma ponta. Se não puder jogar, compra do monte (ou passa se ele acabou). Quem bater primeiro ganha a rodada e marca os pontos que sobraram na mão do adversário."],
        ["Como se conta os pontos no dominó?", "Neste dominó de compra, quem ganha a rodada marca a soma dos pontos que ficaram na mão do outro. Se o jogo trancar, ganha quem tem menos pontos e marca os do outro. A partida vai até 100 pontos, ou 50 no Fácil."],
        ["O que acontece quando ninguém pode jogar?", "O jogo tranca. As duas mãos são contadas e ganha a rodada quem tiver menos pontos. Se der empate, ninguém marca."],
        ["Qual a diferença entre dominó de compra e bloqueado?", "No de compra você pega peças do monte quando não pode jogar. No bloqueado não há compra, você só passa, então fechar as pontas para o adversário vale ainda mais."],
        ["Quantas peças tem um dominó?", "O dominó duplo seis tem 28 peças: cada par de números de 0 a 6 aparece uma vez, incluindo as sete carroças do 0-0 ao 6-6. Somadas, são 168 pontos."],
        ["Qual a melhor estratégia no dominó?", "Solte cedo as peças pesadas e as carroças, mantenha números variados, jogue para o número que você mais tem e lembre em quais números o adversário comprou ou passou."],
        ["O dominó é grátis?", "Sim. Jogue grátis no navegador do celular, tablet ou computador, sem download e sem cadastro."],
        ["Dá para jogar dominó online com amigos?", "Sim. Escolha Online e depois Jogar com um amigo, e mande o link pelo WhatsApp ou por mensagem. Seu amigo toca no link e a partida começa, no celular ou no computador. A Partida rápida encontra um adversário qualquer, e as suas vitórias contra pessoas entram no ranking Online."],
        ["Precisa criar conta para jogar online?", "Não. É grátis e não tem cadastro: o GameLake cria um nome de convidado para cada jogador automaticamente. Não há chat aberto, só alguns emojis amigáveis. Se quiser, você pode criar uma conta depois para guardar seu progresso em outro aparelho."],
      ],
    },
    spacerocks: {
      intro:
        "Rochas Espaciais é um jogo de nave grátis: pilote uma nave de neon por um céu estrelado do espaço profundo e quebre as rochas antes que elas batam em você. As rochas grandes se partem em médias, as médias em pequenas, e discos voadores aparecem para atirar de volta. Jogue no celular ou no computador, encare a onda diária ou dispute online com um amigo.",
      howTo: [
        "Gire com as setas para a esquerda e para a direita (ou A e D), voe com a seta para cima (ou W) e atire com Espaço. No celular, escolha Mirar (toque no céu onde quer atirar e a nave vira e atira sozinha) ou Controle (girar e voar à esquerda, Atirar à direita).",
        "A nave continua deslizando quando você solta Voar, como no espaço. Para frear, vire e voe para o outro lado.",
        "Tudo dá a volta: saia por uma borda e você volta pela borda oposta. As rochas e os tiros também.",
        "Rochas grandes valem 20 pontos e se partem em duas, as médias 50 e as pequenas 100. Um disco grande vale 200 e um pequeno 1.000.",
        "Quebre todas as rochas para terminar a onda; a próxima tem mais rochas e mais rápidas. Você ganha uma nave extra a cada 10.000 pontos (a cada 5.000 no Fácil). Quando a última nave é atingida, o jogo acaba.",
      ],
      tips: [
        "Fique perto do meio e deixe as rochas virem até você: quase toda nave perdida foi voando rápido para o meio delas.",
        "Quebre as rochas grandes uma de cada vez. Quebrar tudo de uma vez enche o céu de pedacinhos rápidos.",
        "Atire nos discos assim que aparecerem. Eles atiram de volta, e o pequeno mira em você.",
        "Seus tiros também atravessam as bordas, então dá para acertar uma rocha do outro lado do céu.",
        "Travou? Ligue o Me ensina: o Hops marca a rocha para vigiar e desenha uma linha pontilhada até onde o tiro deve ir. Partidas com ajuda são treino e não valem recorde.",
        "Para disputar online com alguém, abra a aba Corrida. Vocês recebem as mesmas rochas por 3 minutos e vence a maior pontuação.",
      ],
      faq: [
        ["Como jogar o jogo de nave no celular?", "Escolha Mirar ou Controle embaixo do céu. Com Mirar, toque onde quer atirar e a nave vira e atira sozinha; segure Voar para se mover. Com Controle você tem botões de girar e voar à esquerda e Atirar à direita."],
        ["Rochas Espaciais é grátis?", "Sim. É grátis no navegador do celular, tablet ou computador, sem download e sem cadastro."],
        ["É o jogo de fliperama original?", "Não. Rochas Espaciais é um jogo próprio do GameLake no estilo do clássico de fliperama de 1979 Asteroids, com regras parecidas: inércia, bordas que dão a volta, rochas que se partem, discos voadores e naves extras."],
        ["Quantos pontos vale cada rocha?", "As grandes 20, as médias 50 e as pequenas 100. Os discos valem 200 (grande) ou 1.000 (pequeno)."],
        ["O que muda entre Fácil, Médio e Difícil?", "O Fácil tem 5 naves, rochas mais lentas, discos tranquilos e uma área de colisão menor. O Médio é como o fliperama. O Difícil começa com mais rochas, mais rápidas, e discos pequenos de boa mira desde a onda 2."],
        ["O que é a onda diária?", "Todo dia todo mundo joga a mesma partida no Médio, com as mesmas rochas em cada onda. Jogue para manter sua sequência diária e comparar pontuações."],
      ],
    },
    minigolf: {
      intro:
        "Jogue Mini Golf grátis online em 3D em quatro percursos de 9 buracos: os gramados e labirintos de sebes do Parque das Sebes, os labirintos da Cidade Neon sobre uma cidade à noite, os quebra-cabeças de rocha vermelha das Mesas do Cânion e os campos de neve do Pico Gelado. Ache o caminho pelos labirintos, caia pelos degraus, acerte o tempo de moinhos, cortadores de grama, barras laser, bolas de neve e bonecos de neve que andam, e pegue itens nas caixas ?. O Diário são seis buracos iguais para todos. Jogue online com até 8 amigos no mesmo buraco ou uma festa contra o Hops. Sem download, feito para celular.",
      howTo: [
        "Arraste para trás a partir da sua bola, como um estilingue: quanto mais você puxa, mais forte a tacada. Solte para tacar. No computador, as setas miram e escolhem a força, e Espaço dá a tacada.",
        "Arraste em qualquer outro lugar para girar a câmera e faça pinça ou use a rodinha para o zoom. 🔭 olha à frente, até o próximo buraco, e ⟲ traz a câmera de volta para a sua bola. Cada buraco começa com uma vista dele inteiro, para você planejar a linha.",
        "Coloque a bola no buraco com o menor número de tacadas. Cada buraco tem um par, as tacadas de que um bom jogador precisa; os 9 buracos do Parque das Sebes são par 29. Termine no par ou abaixo para ganhar três estrelas.",
        "Uma abertura no meio-fio de um degrau deixa a bola cair para o nível de baixo, sem penalidade. Buracos no chão custam uma tacada e devolvem a bola para onde você tacou. Canteiros, areia e montes de neve a freiam muito, o gelo a faz deslizar, aceleradores a empurram, batentes a rebatem, e hélices, moinhos e tudo o que se move a tiram da linha. No Fácil e no Médio a bola é recolhida depois de 8 tacadas, no Difícil depois de 6.",
        "Passe por uma caixa ? para ganhar um item (sua bolsa guarda três): a Bola fantasma atravessa batentes, moinhos e obstáculos que se movem, o Buraco ímã puxa a bola de mais longe, a Bola grudenta para antes e o Mulligan repete sua última tacada. Toque num item para ativá-lo na próxima tacada.",
      ],
      tips: [
        "Primeiro a força. Uma bola que rola devagar cai; uma rápida bate na borda do buraco e passa direto. Tente fazer ela parar um pouco depois do buraco.",
        "Use as bordas. A bola sai da borda quase no mesmo ângulo em que bate, então dá para tabelar nas curvas e desviar dos obstáculos.",
        "Procure as aberturas nos meios-fios antes de tacar. Descer para o nível de baixo costuma ser o atalho, mas pense em onde a bola vai cair e rolar.",
        "Veja um moinho girar uma vez e taque para a bola chegar à passagem quando as pás estiverem em cima. Ela demora um pouco para chegar, então taque logo antes de a passagem abrir.",
        "Guarde a Bola fantasma para Portão do moinho e Pista do cortador, e a Bola grudenta para os buracos com gelo onde a bola passaria do ponto. Guarde um Mulligan para a tacada que termina num buraco.",
        "Travou? Toque em Me ensina: o Hops planeja uma tacada com a física real, desenha a linha no campo e explica. Toque em Usar a tacada do Hops para jogá-la. Uma rodada em que o Me ensina ajudou conta como treino.",
      ],
      faq: [
        ["Como se joga mini golf?", "Leve a bola da saída até o buraco com o menor número de tacadas possível, jogando de onde ela parar. Cada buraco tem um par, a pontuação esperada de um bom jogador. Depois de todos os buracos, vence o menor total."],
        ["O que significa par no mini golf?", "Par é o número de tacadas que um bom jogador deve precisar num buraco, normalmente de 2 a 4 no minigolfe. Um abaixo do par é birdie, dois abaixo é eagle e um acima é bogey. No Parque das Sebes os 9 buracos são par 29."],
        ["O que acontece se a bola cair na água?", "Você leva uma tacada de penalidade e joga de novo do lugar de onde tacou. Então um tchibum custa duas tacadas no total: a tacada e a penalidade."],
        ["Para que servem as caixas ??", "Passe por uma para ganhar um item. Sua bolsa guarda três: uma Bola fantasma (atravessa batentes, moinhos e obstáculos que se movem por uma tacada), um Buraco ímã (o buraco puxa a bola de mais longe), uma Bola grudenta (para antes) e um Mulligan (repete sua última tacada)."],
        ["Dá para jogar mini golf com amigos?", "Sim. Escolha Online e compartilhe o link: até 8 jogadores tacam o mesmo buraco ao mesmo tempo em qualquer percurso, com tempo em cada buraco, e o Hops ocupa os lugares vazios. As bolas se batem e as caixas ? também dão itens de sabotagem: Congelar, Rajada, Neblina, Troca, Lama e Buraco mini. Festa contra o Hops é o mesmo jogo offline contra três Hops."],
        ["Qual é a diferença entre Fácil, Médio e Difícil?", "Os três jogam os 9 buracos. O Fácil mostra pontos por onde a bola vai rolar, rebotes incluídos, e os buracos puxam a bola de mais longe. O Médio tem só a seta de mira (verde fraca, amarela média, vermelha forte). O Difícil tem uma seta branca simples e moinhos e obstáculos móveis mais rápidos, e a bola é recolhida depois de 6 tacadas em vez de 8."],
        ["Existem outros percursos de mini golf?", "Sim, quatro percursos de 9 buracos, escolhidos no mapa dos campos que abre antes de cada partida (e pelo botão Menu): o Parque das Sebes, gramados com labirintos de sebes, cortadores de grama, aspersores, moinhos e canteiros; a Cidade Neon, labirintos flutuando sobre uma cidade à noite com pás girando, barras laser deslizantes, aceleradores, quedas e uma gosma roxa que freia; as Mesas do Cânion, buracos de quebra-cabeça descendo mesas de rocha vermelha com quedas, rampas de salto, buracos no chão, pontes de tábuas, hélices, vagonetes e pedras rolando; e o Pico Gelado, buracos de inverno que sobem e descem morros nevados, com bolas de neve rolando, bonecos de neve andando, batentes, rinques de gelo e montes de neve. Cada percurso guarda sua própria rodada e seus recordes, e as mesas online podem escolher qualquer um. O Diário é no Parque das Sebes."],
        ["Como funcionam os saltos e os precipícios das Mesas do Cânion?", "Uma rampa de salto faz uma bola rápida voar por cima de um precipício ou de um muro; uma bola lenta só passa por cima dela. Os precipícios não têm grade: a bola que rola ou cai dentro de um se perde, custa uma tacada e volta para onde você tacou, como na água. Atravesse pelas pontes de corda ou arrisque o salto."],
        ["Dá para olhar os buracos grandes inteiros?", "Sim. Arraste o percurso para girar a câmera, faça pinça ou use a rodinha para afastar e ver o buraco inteiro, e deslize com dois dedos (ou arraste com o botão direito ou com Shift) para andar pelo percurso. O botão ⟲ traz a câmera de volta para a sua bola."],
        ["Existe um percurso diário de mini golf?", "Sim. O Diário são seis buracos do Parque das Sebes, iguais para todos os jogadores naquele dia, para você comparar pontuações com os amigos."],
        ["Esse mini golf é grátis?", "Sim. Jogue grátis no navegador do celular, tablet ou computador, sem download e sem conta."],
      ],
    },
    brickbreaker: {
      intro:
        "Jogue Quebra-Blocos grátis online: mova a bandeja de madeira, rebata a bola creme e quebre todos os blocos numa cafeteria aconchegante. Fases sem fim no Fácil, Médio e Difícil com um chefão a cada 10 fases, oito poderes, reações em cadeia de TNT, combos de até ×5, uma fase diária nova todo dia e corridas de pontos online com amigos. Sem download e feito para celular.",
      howTo: [
        "Arraste em qualquer lugar para mover a raquete para os lados. No celular, você também pode deslizar o polegar na faixa embaixo do tabuleiro, assim ele nunca cobre a bola. No computador, mova o mouse ou use as setas ou A e D.",
        "Toque, clique ou aperte Espaço para lançar a bola. O ponto da raquete onde ela bate decide o ângulo: o meio manda reto para cima, as pontas mandam para os lados.",
        "Cumpra o objetivo da fase: limpar o tabuleiro, libertar os gatinhos, pegar as moedas, vencer o chefão ou chegar a uma pontuação. Blocos coloridos quebram com um golpe, os de aço com dois e os de cristal com três. As paredes nunca quebram: mire em volta delas.",
        "Pegue as cápsulas que caem dos blocos quebrados: Raquete larga, Três bolas, Bola lenta, Raquete grudenta, Laser, Bola de fogo, Escudo e Ímã. Desvie das duas ruins: Encolher e Bola rápida.",
        "Se a bola cair lá embaixo, você perde uma vida: são 5 por fase no Fácil e 3 no Médio e no Difícil. Passe de fase para ganhar de 1 a 3 estrelas e abrir a próxima. Aperte P ou Esc para pausar.",
      ],
      tips: [
        "Mire com as pontas da raquete. Rebater a bola perto da borda manda ela bem inclinada, e é assim que você alcança os lados e os buracos entre as paredes.",
        "Coloque a bola acima dos blocos. Quando ela quica entre a parede de cima e o fundo dos blocos, quebra vários sozinha e faz um combo enorme.",
        "O combo cresce enquanto a bola quebra blocos sem tocar na raquete: ×2 a partir do 4º bloco, ×3 a partir do 7º, até ×5. Combos longos e vidas sobrando dão mais estrelas.",
        "Acerte o TNT quando ele estiver perto de blocos duros ou de mais TNT: uma explosão pode disparar uma cadeia inteira.",
        "Não corra atrás de todas as cápsulas. Olhe primeiro para a bola, pegue as boas quando ela estiver lá em cima e deixe Encolher e Bola rápida caírem.",
        "A cada 10 fases vem um chefão: uma criatura grande de blocos que desliza lá em cima e aguenta muitos golpes. Desvie do que ele solta; com Bola de fogo ou Laser a luta fica bem mais curta.",
        "Aprendendo? Toque em Me ensina: o Hops mostra onde a bola vai cair, onde colocar a raquete e qual bloco ela vai acertar.",
      ],
      faq: [
        ["Como se joga Quebra-Blocos?", "Mova a raquete embaixo da bola para ela voltar para cima e quebre os blocos até cumprir o objetivo da fase. O ponto onde a bola cai na raquete define o ângulo. Se ela cair lá embaixo, você perde uma vida."],
        ["Como mirar no Quebra-Blocos?", "Use a parte da raquete onde a bola cai. O meio manda quase reto para cima; quanto mais perto de uma ponta, mais ela vai para aquele lado. Com a Raquete grudenta você segura a bola e mira antes de lançar de novo."],
        ["O que fazem os poderes?", "Raquete larga aumenta a raquete, Três bolas te dá três bolas, Bola lenta deixa a bola mais devagar, Raquete grudenta segura a bola para você mirar, Laser atira nos blocos de cima, Bola de fogo atravessa os blocos, Escudo coloca uma linha embaixo da raquete que salva uma bola e Ímã puxa as cápsulas até você. Encolher e Bola rápida são ruins: desvie delas."],
        ["Quantas fases existem?", "Elas não acabam. Fácil, Médio e Difícil começam com 5 fases feitas à mão e depois vêm fases novas, cada vez mais difíceis. A fase 25 é igual para todo mundo, a cada 10 fases tem um chefão e no mapa de fases você joga de novo qualquer fase que já alcançou."],
        ["O Quebra-Blocos é grátis?", "Sim. Jogue grátis no navegador do celular, tablet ou computador, sem download e sem conta."],
        ["Tem fase diária de Quebra-Blocos?", "Sim. Uma fase diária nova aparece todo dia à meia-noite. Ela é igual para todo mundo, então dá para comparar pontos com amigos e no ranking."],
        ["Posso jogar contra um amigo?", "Sim. Escolha Corrida, depois Jogar com um amigo e envie o link. Vocês recebem as mesmas fases e os mesmos poderes por dois minutos e meio, e vence a maior pontuação quando o tempo acabar."],
      ],
    },
    pinball: {
      intro:
        "Um jogo de pinball grátis sob um céu estrelado, feito para celular e computador. Mande a bola pela pista do telescópio e pela órbita esquerda, para a Baía do Cometa e o Redemoinho Estelar, prenda três bolas para o multibola, cumpra seis missões e busque o recorde. Três níveis, uma mesa do dia igual para todos e uma corrida online de 3 minutos. É o fliperama clássico, direto no navegador.",
      howTo: [
        "Lance a bola com o lançador: arraste para baixo na mesa e solte (ou segure Espaço e solte). Quanto mais puxar, mais forte ela sai.",
        "Toque na metade esquerda ou direita da mesa para levantar aquele flipper; segure para mantê-lo erguido. No teclado use ← e → (ou Z e M).",
        "Marque pontos nos bumpers, nos alvos, nas órbitas e na Baía do Cometa. Passe pelas quatro pistas S-T-A-R do topo para subir o multiplicador, até ×5.",
        "Derrube os três alvos que caem para acender a captura do Redemoinho Estelar e mande uma bola para dentro dele para prendê-la. Com três presas começa o multibola: entram mais duas bolas e o Redemoinho Estelar paga um jackpot.",
        "Se a bola cair entre os flippers ou por uma pista externa de qualquer lado, ela se perde. Você tem 3 bolas (5 no Fácil); o jogo acaba quando a última cai.",
      ],
      tips: [
        "Novo no pinball? Toque em Me ensina: o Hops marca o próximo alvo, põe um ponto dourado no flipper e avisa quando bater. Jogos com ajuda são treino e não contam para o recorde.",
        "Segure um flipper erguido para prender a bola e pará-la. Assim dá para mirar com calma.",
        "O ponto do flipper decide o tiro: perto da base a bola sobe quase reta, perto da ponta ela cruza a mesa.",
        "As pistas laterais são tiros cruzados: o flipper esquerdo para a pista do telescópio e o direito para a órbita esquerda, batendo perto da ponta. Basta chegar à placa tracejada no pé: o buraco lançador dispara a bola pista acima.",
        "Siga a barra de missão acima da mesa: cada missão mostra os próximos tiros que valem a pena e paga um bom bônus quando termina.",
        "Não levante os dois flippers juntos por hábito: isso abre um buraco no meio.",
        "Lance com a força certa para passar pela pista que pisca: é um tiro de habilidade de 5.000 pontos.",
        "Cada batida de flipper move as pistas acesas para o lado. Use isso para pôr a pista apagada sob a bola.",
        "Forme M-O-O-N com os quatro alvos da direita para acender os dois rebotes, que salvam a bola nas pistas externas.",
      ],
      faq: [
        ["Como se joga pinball?", "Lance a bola com o lançador e mantenha-a em jogo com os dois flippers de baixo. Cada bumper, alvo e pista que ela toca vale pontos. Se a bola passar pelos flippers ela se perde, e quando a última cai o jogo acaba. Vence a maior pontuação."],
        ["Como controlo os flippers no celular?", "Toque e segure a metade esquerda da mesa para o flipper esquerdo e a direita para o direito. Dá para usar os dois polegares. Para lançar, arraste para baixo e solte, ou toque na pista de saída à direita."],
        ["O que é multibola?", "Derrube os três alvos que caem do meio para acender a captura do Redemoinho Estelar e coloque a bola nele para prendê-la. Com três bolas presas, saem mais duas bolas. Enquanto houver mais de uma, o Redemoinho Estelar paga um jackpot de 7.500 pontos (vezes o multiplicador), e uma órbita ou um tiro na Baía do Cometa o acendem de novo."],
        ["O que é um tiro de habilidade?", "Uma das pistas do topo pisca enquanto a bola está no lançador. Lance com a força certa para a bola passar por ela e ganhe 5.000 pontos."],
        ["Esse pinball tem tilt?", "Não. Aqui não dá para empurrar nem sacudir a mesa, então você nunca perde uma bola por isso. No Fácil, o rebote fica sempre aceso e, depois do lançamento, a bola perdida é devolvida por mais tempo."],
        ["Esse pinball é grátis?", "Sim. Jogue grátis no navegador do celular, tablet ou computador, sem download e sem conta."],
        ["Posso jogar pinball online contra alguém?", "Sim. Escolha Corrida para uma disputa de pontos de 3 minutos: vocês dois têm a mesma mesa e a mesma sorte, e vence a maior pontuação. Envie um link para jogar com um amigo."],
      ],
    },
    whackamole: {
      intro:
        "Acerte a Toupeira é o clássico jogo de whack a mole numa barraca de quermesse à noite: as toupeiras saem dos buracos do balcão e você acerta elas com um martelo de brinquedo antes que se escondam de novo. Toupeiras douradas valem mais, a toupeirinha dorminhoca tira pontos e cada rodada dura 60 segundos. Jogue grátis no celular ou no computador, faça a rodada diária ou dispute uma corrida online com um amigo.",
      howTo: [
        "Toque (ou clique) numa toupeira enquanto ela está fora do buraco. No computador você também pode usar as teclas Q W E, A S D e Z X C, uma para cada buraco, na mesma posição dos buracos.",
        "Uma toupeira marrom vale 10 pontos e uma toupeira dourada de coroa vale 50. As douradas se escondem mais rápido, então pegue elas primeiro.",
        "Não acerte a toupeirinha dorminhoca de touca: ela tira 25 pontos e acaba com o seu combo. Deixe ela descer de novo.",
        "Acerte toupeiras seguidas para fazer combo: 5 seguidas dobram seus pontos, 10 triplicam e 20 multiplicam por quatro. Se uma toupeira escapar, o combo recomeça. Tocar num buraco vazio não tira nada.",
        "As toupeiras saem mais rápido e se escondem mais cedo conforme os 60 segundos passam. No fim você ganha estrelas pela pontuação: o Fácil tem 6 buracos, o Médio e o Difícil têm 9.",
      ],
      tips: [
        "Deixe o dedo ou o martelo perto do meio: assim todo buraco fica perto.",
        "Quando houver duas toupeiras de fora, acerte primeiro a que saiu antes. Ela vai se esconder primeiro.",
        "Pegue sempre a toupeira dourada primeiro: ela vale cinco toupeiras marrons, e mais com combo.",
        "Quando aparecer uma touca, olhe antes de tocar. A toupeirinha é menor e mais clara que uma toupeira, está de olhos fechados e usa uma touca azul.",
        "O combo vale mais que qualquer toupeira sozinha: com combo de 20, cada toupeira vale 40 pontos.",
        "Com dificuldade? Ligue o Me ensina: o Hops aponta a próxima toupeira antes de ela sair, avisa da toupeirinha e deixa a rodada um pouco mais lenta. Rodadas com ajuda são treino e não contam como recorde.",
      ],
      faq: [
        ["Como se joga Acerte a Toupeira (whack a mole)?", "As toupeiras saem dos buracos por um instante e você acerta elas antes que se escondam. Cada toupeira acertada soma pontos. No GameLake a rodada dura 60 segundos, as toupeiras douradas valem 50 pontos, as marrons 10, e acertar a toupeirinha tira 25."],
        ["Esse jogo da toupeira é grátis?", "Sim. É grátis no navegador do celular, tablet ou computador, sem download e sem cadastro."],
        ["Como fazer muitos pontos?", "Faça combos. Cinco acertos seguidos dobram os pontos e vinte seguidos multiplicam por quatro, então não deixar nenhuma toupeira escapar vale mais do que só ser rápido. Pegue todas as douradas e nunca acerte a toupeirinha."],
        ["O que muda no Fácil, Médio e Difícil?", "O Fácil tem 6 buracos e toupeiras lentas que ficam de fora quase dois segundos. O Médio tem 9 buracos e até três toupeiras ao mesmo tempo. O Difícil tem 9 buracos, toupeiras que no fim se escondem em meio segundo e mais toupeirinhas."],
        ["Dá para jogar com um amigo?", "Sim. Abra a aba Corrida e mande o link para o seu amigo, ou espere uma partida rápida. Vocês dois recebem exatamente as mesmas toupeiras na mesma hora durante 60 segundos, veem a pontuação do outro ao vivo e quem fizer mais pontos vence."],
        ["O que é a rodada diária?", "Todo dia todo mundo joga a mesma rodada Média, com as mesmas toupeiras saindo dos mesmos buracos. Jogue para manter sua sequência diária e comparar pontuações."],
      ],
    },
    airhockey: {
      intro:
        "Jogue Air Hockey grátis online: deslize seu rebatedor brilhante por uma mesa neon e acerte o disco branco-pérola no gol do Hops. Quem fizer 7 primeiro vence. Faça curvas com efeito, solte chutes potentes, pegue poderes no modo Festa, enfrente o Hops no Fácil, Médio ou Difícil, jogue em 2 no mesmo aparelho ou contra um amigo online em tempo real. Sem download, feito para o celular.",
      howTo: [
        "Arraste seu rebatedor (o verde-limão) na sua metade da mesa: a de baixo no celular, a esquerda no computador. Com mouse, é só mover; também dá para usar W A S D ou as setas. No celular, a tela cheia deixa a mesa maior.",
        "Acerte a pérola (o disco) no gol do Hops, a abertura do outro lado da mesa. O Hops joga com o rebatedor rosa. Você não pode passar da linha do meio, então espere a pérola vir para o seu lado.",
        "Bata atravessando a pérola em vez de só encostar: a velocidade do rebatedor passa para a pérola. Um golpe muito forte vira um chute potente: a pérola brilha em âmbar, deixa um rastro e a velocidade aparece em km/h. O medidor na borda direita mostra a força do golpe; o placar brilha nas placas dos jogadores ao lado da mesa.",
        "Faça um movimento de lado ao bater para dar efeito à pérola, e ela faz uma curva no caminho. O efeito vai sumindo, e uma batida na borda tira quase todo ele.",
        "Proteja o seu gol entre os chutes. Fique na linha entre a pérola e o meio do seu gol, um pouco à frente.",
        "Cada gol vale um ponto, e quem sofreu o gol saca em seguida. Quem fizer 7 gols primeiro vence a partida, e o gol da vitória passa de novo em câmera lenta (toque para pular).",
      ],
      tips: [
        "Tabelas vencem um goleiro parado no meio: mire numa borda lateral e a pérola entra num ângulo difícil de defender.",
        "Contorne quem bloqueia com uma curva: um golpe de lado entorta a pérola, então um chute que sai na direção do rebatedor do Hops pode passar por ele. Chute de mais perto, porque a curva some com a distância.",
        "Guarde os chutes potentes para um canto livre. Uma pérola a toda velocidade é difícil de defender, mas volta tão rápido quanto foi se bater no rebatedor dele.",
        "Não persiga a pérola até o lado do Hops. Bata e volte logo para a frente do seu gol.",
        "Nunca empurre a pérola pela frente na direção do seu próprio gol. Se ela estiver atrás do rebatedor, dê a volta primeiro.",
        "No Fácil, o Hops não consegue ler tabelas. No Difícil consegue, então misture chutes retos, tabelas e curvas para confundi-lo.",
        "No modo Festa, passe a pérola pelas fichas brilhantes: Duas pérolas dá uma segunda pérola por 12 segundos, Gol gigante aumenta o gol do Hops por 10 segundos e Escudo põe uma barreira no seu gol que segura um chute.",
        "Aprendendo? Toque em Me ensina: o Hops marca onde ficar ou qual chute dar, com uma linha pontilhada para a pérola e uma frase explicando o porquê. A pérola fica um pouco mais lenta e as partidas com ajuda são treino, então não contam no seu histórico.",
      ],
      faq: [
        ["Como se joga Air Hockey?", "Cada jogador tem um rebatedor na sua metade da mesa. Acerte o disco (aqui, a pérola) no gol adversário e não deixe entrar no seu. Cada gol vale um ponto e quem fizer 7 primeiro vence."],
        ["Quais são as regras básicas do hockey de mesa?", "Fique na sua metade, marque colocando o disco inteiro no outro gol, e quem sofreu o gol saca. Neste jogo a partida vai até 7 gols, que também é a duração comum nas mesas de verdade."],
        ["Como ganhar no air hockey?", "Primeiro defenda: mantenha o rebatedor entre o disco e o meio do seu gol. Depois ataque com tabelas nas bordas, chutes com curva e chutes retos e rápidos no lado do gol que o adversário não cobre."],
        ["Como fazer o disco fazer curva?", "Mova o rebatedor de lado enquanto bate. Esse movimento dá efeito à pérola e ela faz uma curva no caminho. O efeito vai sumindo aos poucos, e bater numa borda tira quase todo ele."],
        ["Dá para jogar air hockey online com um amigo?", "Sim. Escolha Online e depois Partida rápida para jogar com a próxima pessoa que estiver procurando, ou convide um amigo com o link ou o código de uma mesa privada. É em tempo real, um contra um, e quem fizer 7 primeiro vence."],
        ["O que o modo Festa faz?", "Festa é uma partida contra o Hops com fichas de poderes na mesa. Acerte uma com a pérola para ganhar Duas pérolas (uma segunda pérola por 12 segundos), Gol gigante (o gol do adversário fica maior por 10 segundos) ou Escudo (uma barreira no seu gol por 10 segundos que segura um chute). As partidas normais não têm poderes."],
        ["Dá para jogar em dois no mesmo aparelho?", "Sim. Escolha 2 jogadores. No celular, um jogador fica com a metade de baixo e o outro com a de cima. No computador, o jogador 1 usa o mouse ou W A S D e o jogador 2 as setas."],
        ["O Air Hockey é grátis?", "Sim. Jogue grátis no navegador do celular, tablet ou computador, sem download e sem conta."],
        ["Tem versão para crianças?", "Sim. No Fácil, o Hops é lento e costuma chegar atrasado, então as crianças conseguem ganhar, e o Me ensina mostra onde ficar e onde chutar."],
      ],
    },
    dinorun: {
      intro:
        "Jogue o jogo do dinossauro grátis: em Dino Run um dino fofo corre sem parar por uma trilha vulcânica. Pule juncos, pedras e troncos, abaixe sob as libélulas e vá o mais longe que puder enquanto a velocidade sobe e o dia vira noite. Funciona no celular e no computador.",
      howTo: [
        "Toque na trilha (ou aperte Espaço ou ↑) para pular. Segure para um pulo mais alto e mais longo: você vai precisar dele nos troncos compridos e em dois obstáculos seguidos.",
        "Deslize para baixo (ou aperte ↓, ou o botão de abaixar no celular) para abaixar. Abaixe sob as libélulas na altura da cabeça; as baixas você pula e as altas passam por cima.",
        "Abaixar no ar faz o dino descer rápido, ótimo quando você pulou cedo demais.",
        "Sua pontuação é a distância em metros mais 10 pontos por frutinha. Algumas frutinhas flutuam no alto, então é preciso pular para pegá-las.",
        "A corrida fica mais rápida e a cada 700 m anoitece por um tempo. No Fácil você tem 3 corações; no Médio, Difícil, no Diário e nas corridas online, uma batida termina a corrida.",
      ],
      tips: [
        "Olhe para o lado direito da tela, não para o dino: quanto antes você vê o obstáculo, mais tranquilo é o pulo.",
        "Toque rápido para juncos e pedras; segure para troncos compridos. O pulo segurado fica mais tempo no ar e também passa dois obstáculos.",
        "Só abaixe para libélulas na altura da cabeça. Uma libélula baixa se pula como uma pedra, e uma alta pode ser ignorada.",
        "Não pule cedo demais: quem pula antes da hora cai em cima do obstáculo, mas um pulo rápido funciona até o último instante. E um pulo apertado logo antes de pousar acontece assim que o pé toca o chão.",
        "Ligue o Me ensina para treinar: o Hops marca o próximo obstáculo e grita \"pule\" ou \"abaixe\" na hora certa, com o motivo. Corridas com ajuda não contam como recorde.",
      ],
      faq: [
        ["Como jogar o jogo do dinossauro?", "Toque ou aperte Espaço para pular e deslize para baixo ou aperte ↓ para abaixar. Pule juncos, pedras e troncos, abaixe sob as libélulas e continue correndo o máximo que puder. Quanto mais longe, maior a pontuação."],
        ["O jogo do dinossauro tem fim?", "Não, é um jogo de corrida infinita: o percurso nunca acaba. A velocidade sobe até um máximo, então a corrida termina quando você bate em alguma coisa."],
        ["Como pular mais alto?", "Segure o pulo (mantenha o dedo na tela ou segure o Espaço) em vez de só tocar. Quanto mais você segura, por um instante, mais alto e longo é o pulo."],
        ["Dá para apostar corrida com um amigo?", "Sim. Escolha Corrida para correr o mesmo percurso que outro jogador ao mesmo tempo. Você vê o dino fantasma dele ao seu lado, e vence quem for mais longe. O servidor repete cada pulo e cada abaixada para conferir a distância, então ninguém consegue trapacear."],
        ["É grátis?", "Sim. Jogue grátis no navegador do celular, tablet ou computador, sem download e sem cadastro."],
      ],
    },
    pingpong: {
      intro:
        "Jogue ping pong grátis online: trocas rápidas de arcade numa mesa azul de competição num ginásio de clube, vista de cima. Deslize a raquete, abra o ângulo com a borda, faça a bola curvar ao bater e marque quando a bola passa a outra raquete. Jogue contra o Hops, a tartaruga, no Fácil, Médio ou Difícil, contra um amigo no mesmo aparelho ou contra alguém online. Quer o esporte de verdade, com quiques na mesa e efeito? Experimente o Tênis de mesa 3D.",
      howTo: [
        "Deslize a raquete pelo seu lado da mesa: arraste em qualquer lugar no celular, ou use o mouse (ou W/S, ↑/↓) no computador. Toque, clique ou aperte Espaço para sacar.",
        "Receba a bola com a raquete. O meio devolve reto; quanto mais perto da borda, mais aberto o ângulo.",
        "Mexa a raquete ao bater para a bola fazer curva. As trocas ficam mais rápidas quanto mais duram.",
        "Você marca quando a bola passa a raquete do adversário. Vence quem fizer 11 com 2 pontos de vantagem; o saque troca a cada 2 pontos, e a cada ponto a partir do 10–10.",
      ],
      tips: [
        "Bata com a borda para mandar a bola para os cantos e mire a próxima no outro lado.",
        "Mexer a raquete ao bater faz a bola curvar para longe da raquete do adversário: ótimo para fechar o ponto, arriscado quando você está apertado.",
        "Volte para o meio do seu lado entre as batidas para alcançar os dois lados.",
        "Está aprendendo? Aperte Me ensina e o Hops mostra para onde a bola vai e onde pôr a raquete. Partidas com ajuda são treino e não entram no ranking.",
      ],
      faq: [
        ["Como jogar ping pong online?", "Deslize a raquete até a bola e mande-a de volta passando pelo adversário. A borda da raquete abre o ângulo e mexer a raquete ao bater faz a bola curvar. Você marca quando a bola passa a outra raquete; vence quem fizer 11 com 2 pontos de vantagem."],
        ["Posso jogar ping pong com um amigo?", "Sim. Escolha 2 jogadores para dividir um aparelho: no celular o jogador 1 arrasta na metade de baixo e o jogador 2 na de cima; no computador o jogador 1 usa W e S, e o jogador 2 as setas. Ou escolha Online, depois Jogar com um amigo, e mande o link; Partida rápida acha um adversário aleatório."],
        ["Qual é a diferença entre Ping Pong e Tênis de mesa 3D?", "Ping Pong é o jogo arcade rápido visto de cima: a bola não quica na mesa e você marca quando ela passa a outra raquete. Tênis de mesa 3D é o esporte de verdade num clube neon, visto de trás da sua raquete, com quiques, rede, topspin, backspin e efeito lateral, e uma Turnê de rivais."],
        ["Este jogo de ping pong é grátis?", "Sim. Jogue grátis no navegador do celular, tablet ou computador, sem download e sem conta."],
      ],
    },
    stickragdoll: {
      intro:
        "Jogue Ragdoll Ruckus, um jogo de luta de stickman ragdoll grátis online: oito lutadores de palito molengas, cada um com sua personalidade, sua provocação e um Especial maluco, brigam em quatro cenários. Encadeie socos e chutes, lance o rival pro alto e continue batendo, agarre e arremesse, e pegue as armas que caem, de um taco de beisebol a uma galinha de borracha. Vença um rival no Fácil, Médio ou Difícil, ou lute online com um amigo ou com quem estiver procurando.",
      howTo: [
        "Escolha o lutador, o cenário e se caem armas. Cada luta é melhor de 3 rounds: vença o round por nocaute ou com mais vida quando o tempo acabar.",
        "Ande para os lados, pule e agache. Segure para trás (longe do rival) para defender; toque para trás bem na hora do golpe para aparar. Agachado e para trás você defende chutes baixos. Toque duas vezes numa direção para correr.",
        "Soco várias vezes faz jab, jab, direto e gancho; o Chute fecha a sequência com um chute giratório que faz o rival quicar na parede; Lançar joga o rival pro alto para você pular atrás e continuar batendo no ar.",
        "Agarrar dá uma gravata: joelhada e depois arremesso. Agarrões passam pela defesa. Se te agarrarem, aperte Agarrar rápido para escapar. Caiu? Segure uma direção para rolar.",
        "O medidor de chi enche enquanto você luta. Quando brilhar, aperte Especial. Com as armas ligadas, elas caem no cenário: fique em cima e aperte Agarrar para pegar, Soco ou Chute para golpear e Agarrar de novo para arremessar.",
      ],
      tips: [
        "Defenda e castigue. Quase toda sequência termina num golpe forte que dá pra ver chegando: defenda ou apare e revide antes de o rival se recuperar.",
        "Agarre quem só fica defendendo. O agarrão passa pela defesa e o arremesso joga o rival para onde você estava virado.",
        "Conheça o Especial do seu lutador. O Pico de Lag do Script congela, teleporta e o corte chega atrasado; o Truque do Chapéu do Trickster te encolhe e você não pode atacar; o Samon come para se curar, mas quem bate nele no meio do lanche leva uma barrigada de dano em dobro; a Paz Interior da Syla te faz sentar enquanto ela se cura.",
        "As armas se gastam depois de alguns golpes e a cadeira quebra no primeiro. Arremesse a arma quando ela estiver acabando e cuidado com as cascas de banana.",
        "Aprendendo? Ligue Dicas do treinador na tela inicial ou na pausa: um aviso na luta diz quando defender, dar rasteira, agarrar ou usar o Especial. Lutas com ajuda são treino e não entram no ranking.",
      ],
      faq: [
        ["Como se joga um jogo de luta de stickman ragdoll?", "Ande, pule e agache, defenda segurando para o lado oposto ao rival e ataque com Soco, Chute, Lançar e Agarrar. Os golpes viram combos e os bonecos de palito voam, quicam nas paredes e rolam. Vença 2 rounds para ganhar a luta."],
        ["Quem são os lutadores?", "Oito: Script, sério e sempre com lag; Trickster, o brincalhão de cartola; Syla, que não se abala com nada; Samon, que está sempre com fome; Kuro, o mágico; e três novatos que acabaram de chegar, Volt, Ronin e Juno. Todos se conhecem (menos os novatos), então conversam enquanto lutam."],
        ["Quais armas existem?", "Um taco de beisebol, uma frigideira, nunchaku, uma galinha de borracha, uma cadeira dobrável, uma banana, um cone, um guarda-chuva e um ancinho, dependendo do cenário. Cada uma golpeia de um jeito e se gasta depois de alguns golpes; também dá para arremessar."],
        ["Posso jogar Ragdoll Ruckus online com um amigo?", "Sim. Escolha Jogar online na tela inicial, depois Jogar com um amigo e mande o link, ou Partida rápida para lutar com a próxima pessoa que estiver procurando. Cada um escolhe seu lutador; o cenário e as armas vêm da mesa."],
        ["Dá para jogar no celular?", "Sim. No celular você tem um painel de controles embaixo da luta: um direcional para andar, pular, agachar e defender, e botões de Soco, Chute, Lançar, Agarrar, Especial e Provocar, assim os dedos nunca cobrem os lutadores. No computador: A e D para andar, W pula, S agacha, J soco, K chute, U lançar, O agarrar, I especial e E provocar."],
        ["Ragdoll Ruckus é grátis?", "Sim. Jogue grátis no navegador do celular, tablet ou computador, sem download e sem conta."],
      ],
    },
    rooftop: {
      intro:
        "Rooftop Scramble é um jogo de parkour grátis no navegador: uma corrida sem fim pelos telhados da cidade para até 8 jogadores. Troque de faixa, pule barreiras e vãos, deslize por baixo dos varais, vire em cada esquina e fique à frente do bando de pombos que persegue os últimos. Jogue solo contra o Hops, em Duplas, onde os parceiros se lançam para a frente, ou crie um grupo e corra online com seus amigos.",
      howTo: [
        "No celular deslize para a esquerda ou para a direita para trocar de faixa, para cima para pular e para baixo para deslizar. No computador use ← → (A D) para se mover, ↑ / W / Espaço para pular e ↓ / S / Shift para deslizar.",
        "Todo telhado termina numa esquina. Deslize (ou aperte) para o lado da curva ao chegar perto: a seta fica verde quando a curva conta, e você sai da esquina na mesma faixa em que entrou. Se não virar, bate na parede.",
        "Q desequilibra o corredor ao seu lado ou logo à frente (nas Duplas lança seu parceiro e também contra-ataca um empurrão). E usa seu poder e R dá o poder para outra pessoa.",
        "Poderes: Turbo, Escudo de bolha e Pulo duplo ajudam você; Granada grudenta e Pista de gelo derrubam quem vem atrás; Saco de pão e Balão de água são jogados em alguém à frente (um anel vermelho mostra onde caem).",
        "O bando de pombos persegue os últimos e fica mais rápido com o tempo. Ficou muito para trás, ele pega você. Vence o último corredor (ou time) que continuar correndo. Para jogar com amigos, toque em Jogar com amigos, compartilhe o convite, cada um toca numa vaga e o anfitrião começa a corrida; o Hops ocupa as vagas livres.",
      ],
      tips: [
        "Deslize para virar um segundo antes da esquina. Ainda dá para trocar de faixa na chegada: deslizar para o lado da curva muda você de faixa e já conta como curva.",
        "O pão atrai os pombos para quem é atingido, e para você se passar pelas suas próprias migalhas.",
        "Nas Duplas fique logo atrás do parceiro e aperte Q para lançá-lo num salto longo para a frente.",
        "Levou um empurrão? Aperte Q a tempo para contra-atacar e quem cai é o rival.",
        "As caixas no fim da corrida têm mais coisas para jogar, então ficar para trás não é o fim.",
      ],
      faq: [
        ["Quantas pessoas podem jogar Rooftop Scramble juntas?", "Até 8 num grupo, online. O Hops corre nas vagas livres, então dá para começar com só duas pessoas."],
        ["O que são as Duplas?", "Times de dois: você e o parceiro passam um pelo outro, seus empurrões nunca o atingem e vocês podem se lançar para a frente. Vence o último time que continuar correndo."],
        ["Dá para jogar Rooftop Scramble no celular?", "Sim. Ele foi feito para deslizar: esquerda e direita para trocar de faixa e virar, para cima para pular e para baixo para deslizar, com botões para empurrar e usar poderes. No computador dá para jogar com o teclado."],
        ["Rooftop Scramble é grátis?", "Sim. Jogue grátis no navegador, sem download e sem conta. As moedas das corridas compram moletons e tênis em Visual."],
      ],
    },
    drift: {
      intro:
        "Jogue Drift Racing, um jogo de drift grátis online: oito carros, duas voltas e dois circuitos 3D, vistos de trás do seu carro. Corra no Circuito da Meia-Noite, uma cidade neon à noite, ou na Cidade Sakura, ruas ensolaradas sob as cerejeiras. Escolha um cupê GT, um hatch ou um muscle car na garagem, faça drift nas curvas para somar pontos e encher o nitro, use o turbo nas retas e fique longe dos muros e dos outros carros, porque cada batida custa velocidade e o combo. Corra contra o Hops e seis rivais no Fácil, Médio ou Difícil, ou contra até sete pessoas online, no celular ou no computador.",
      howTo: [
        "No celular o acelerador é automático: vire com os botões de seta. No computador use ↑ para acelerar, ↓ para frear e ← → para virar.",
        "Segure Drift (Espaço no computador) ao entrar na curva e continue virando para ela: a traseira escapa e o carro desliza. Solte e endireite para ter aderência de novo.",
        "O drift dá pontos: mais ângulo e mais velocidade valem mais, e o multiplicador sobe quanto mais tempo você segura o deslize. Os pontos entram quando o drift termina.",
        "O drift também enche o nitro. Toque em Turbo (Shift) numa reta para ganhar velocidade de uma vez.",
        "Muros e carros têm consequências: uma batida custa velocidade, uma forte faz você rodar e apaga o combo, e um toque na traseira pode fazer um rival rodar. As poças de duas curvas têm menos aderência e a área de escape ao lado da pista é lenta e escorregadia. Termine as duas voltas em primeiro para vencer.",
      ],
      tips: [
        "Entre na curva um pouco antes, toque em Drift e vire para o lado do deslize. Ângulo demais segura o carro; de 30 a 40 graus é o mais rápido.",
        "Guarde o nitro para a reta de largada e a saída do grampo, onde ele rende mais.",
        "Ultrapasse por dentro da curva. Tocar um rival na quina traseira faz ele rodar, mas uma batida forte também apaga o seu combo.",
        "Está aprendendo? Aperte Me ensina: o Hops avisa as curvas e diz quando fazer drift e quando usar o turbo. Corridas com ajuda são treino e não entram no ranking.",
      ],
      faq: [
        ["Como fazer drift no Drift Racing?", "Segure Drift (Espaço no computador) ao entrar na curva e continue virando para ela. A traseira desliza; mantenha o acelerador e vire para segurar o ângulo, depois solte Drift e endireite para voltar a ter aderência."],
        ["Para que serve o nitro?", "O nitro dá um impulso de velocidade. Ele enche enquanto você faz drift, então quanto mais você desliza, mais turbo tem. Toque em Turbo (Shift) numa reta; ele acaba em poucos segundos."],
        ["O que acontece se eu bater?", "Bater num muro custa velocidade de acordo com a força da batida, e uma batida forte ou de lado faz o carro rodar, gasta nitro e apaga o combo de drift. Os carros também se batem: um empurrão por trás desloca o da frente, e um toque na quina traseira pode fazê-lo rodar."],
        ["Drift Racing é grátis?", "Sim. Jogue grátis no navegador do celular, tablet ou computador, sem download e sem conta."],
        ["Quais circuitos e carros existem?", "Dois circuitos: Circuito da Meia-Noite, uma cidade neon à noite com poças em duas curvas, e Cidade Sakura, ruas ensolaradas no estilo de Tóquio. Na garagem você escolhe um cupê GT, um hatch ou um muscle car, cada um com sua velocidade, aceleração e aderência, em oito cores."],
        ["Posso jogar este jogo de drift com amigos online?", "Sim. Escolha Online, depois Jogar com um amigo e envie o link, ou Partida rápida para correr com quem estiver procurando. Até oito pilotos dividem o circuito, cada um com o carro que escolheu, e os bots do Hops ocupam os lugares vazios."],
        ["Drift Racing é desbloqueado?", "Ele roda no navegador em gamelake.com, sem download, sem instalar nada e sem conta. Você também pode salvá-lo com Baixar para jogar offline no player, e ele continua funcionando sem internet (as corridas online ainda precisam de conexão)."],
      ],
    },
    tabletennis: {
      intro:
        "Jogue tênis de mesa grátis online num clube neon: lasers, uma torcida balançando bastões luminosos e uma mesa que brilha, vista em 3D de trás da sua raquete. A bola tem altura de verdade: quica na mesa, bate na rede e sai, então cada ponto é jogado como no esporte de verdade. Use topspin, backspin e efeito lateral, encha o medidor de força e dê a cortada. Suba na Turnê sem fim contra rivais com estilos próprios ou jogue contra o Hops no Fácil, Médio ou Difícil.",
      howTo: [
        "Mova a raquete para os lados e para a frente ou para trás: deslize para cima para avançar e para baixo para recuar (no celular, arraste em qualquer lugar da tela; no computador, com o mouse ou as setas). Ela bate na bola onde a encontrar depois do quique, então avance para pegá-la cedo. Toque, clique ou aperte Espaço para sacar.",
        "Bata na bola para que ela quique do outro lado da rede. O meio da raquete é uma devolução segura; a borda manda a bola aberta e pode tirá-la da mesa.",
        "O efeito vem do movimento: empurre a raquete para a frente contra a bola (deslize para cima ou segure ↑) para topspin, mais rápido, baixo e fundo, e puxe para trás (↓) para backspin, mais lento, alto e curto. Deslize para a direita ou a esquerda ao bater e a bola vai para esse lado com efeito lateral, fazendo curva no ar; puxar um pouco para trás já dá backspin.",
        "Você perde o ponto se a sua bola bater na rede, sair ou não pegar na mesa, ou se a bola quicar duas vezes do seu lado. Deslize na diagonal (para frente e para um lado) ao bater para dar a cortada; suas devoluções num rali também enchem o medidor de força: quando estiver cheio, toque em CORTADA (ou aperte S) e a próxima batida será uma cortada rápida e funda.",
        "Os sets vão até 11, e é preciso vencer por 2. O saque troca a cada 2 pontos, e a cada ponto a partir do 10–10. Escolha a Turnê, ou Fácil, Médio ou Difícil contra o Hops.",
      ],
      tips: [
        "Use o meio da raquete quando estiver sob pressão. A borda é para fechar o ponto: manda a bola aberta, mas também é assim que ela vai para fora da mesa.",
        "Mire longe do adversário. Uma bola aberta puxa ele para um lado, e a próxima pode ir para o outro.",
        "Misture os efeitos. O topspin chega rápido e fundo, o backspin cai curto e lento. Trocar entre eles quebra o ritmo do adversário.",
        "Guarde a cortada para a bola certa. O medidor enche a cada devolução do rali, então primeiro mantenha a bola em jogo e corte quando estiver bem posicionado. Uma cortada é muito difícil de devolver.",
        "Conheça os rivais da Turnê: Pinch, o caranguejo, curva todas as bolas, Hoot, a coruja, devolve tudo (tenha paciência e jogue aberto), Zap, o sapo, corta as bolas altas (mantenha as suas baixas) e Dash, a raposa, joga deixadas curtas.",
        "Está aprendendo? Aperte Me ensina: o Hops mostra onde a bola vai quicar e um anel brilhante onde pôr a raquete, e explica o meio seguro, a borda e os efeitos. Partidas com ajuda são treino e não entram no ranking.",
      ],
      faq: [
        ["Como jogar ping pong online?", "Deslize a raquete até a bola e bata para que ela quique do outro lado. Use o meio da raquete para uma devolução segura e a borda para jogar aberto, e empurre para a frente ou puxe para trás ao bater para dar efeito. Você ganha o ponto quando o adversário erra, bate na rede ou a bola sai; vence quem fizer 11 com dois pontos de vantagem."],
        ["Ping pong e tênis de mesa são a mesma coisa?", "Sim. Tênis de mesa é o nome oficial do esporte e ping pong é o nome do dia a dia; as regras são as mesmas. Este jogo segue essas regras: a bola tem que quicar do outro lado, dois quiques do seu lado perdem o ponto, os sets vão até 11 e o saque troca a cada 2 pontos."],
        ["Como dar efeito na bola?", "O efeito vem do movimento. Empurre a raquete para a frente contra a bola ao bater (deslize para cima ou segure ↑) para topspin: a bola vai mais rápida, baixa e funda. Puxe para trás (↓) para backspin: mais lenta, com arco mais alto e curta. Deslize para a direita ou a esquerda ao bater e a bola vai para esse lado, fazendo curva com efeito lateral."],
        ["O que é a Turnê?", "Uma escada sem fim de rivais: Pip, o pinguim, joga um pouco de tudo, Pinch, o caranguejo, curva todas as bolas, Hoot, a coruja, devolve tudo, Zap, o sapo, corta as bolas altas e, mais adiante, Dash, a raposa, joga deixadas curtas. A cada 5 partidas vem o chefe, DJ Octo, em melhor de 3 sets. Os rivais melhoram conforme você sobe, cada vitória vale de 1 a 3 estrelas (3 se o rival fizer em média 3 pontos ou menos por set, 2 se fizer 6 ou menos) e o mapa da Turnê deixa você jogar de novo qualquer partida que já alcançou."],
        ["Posso jogar tênis de mesa online com um amigo?", "Sim. Escolha Online, depois Jogar com um amigo, e mande o link, ou escolha Partida rápida para jogar com a próxima pessoa que estiver procurando. Você joga no lado de perto da sua tela e seu amigo na dele, golpe a golpe em tempo real, com os mesmos efeitos e cortadas. Vence quem fizer 11 com 2 de vantagem."],
        ["Este jogo de ping pong é grátis?", "Sim. Jogue grátis no navegador do celular, tablet ou computador, sem download e sem conta. O clube tem música própria, e a tela cheia deixa a mesa maior."],
      ],
    },
    mancala: {
      intro:
        "Jogue Mancala grátis online num tabuleiro de madeira entalhada. Pegue as pedras de vidro de uma das suas covas e semeie pelo tabuleiro, uma em cada cova. Se a última cair no seu depósito, você joga de novo; se cair numa cova vazia sua, você captura. Jogue contra o Hops no fácil, médio ou difícil, com um amigo na mesma tela ou online, ou resolva o desafio diário.",
      howTo: [
        "O tabuleiro tem duas fileiras de seis covas com quatro pedras em cada e um depósito em cada ponta. Suas covas são a fileira de baixo e seu depósito é o da direita.",
        "Toque numa das suas covas para pegar todas as pedras dela. Elas são semeadas uma a uma nas covas seguintes: para a direita na sua fileira, no seu depósito e depois pela fileira de cima. O depósito do adversário é pulado.",
        "Se a última pedra cair no seu depósito, você joga de novo.",
        "Se a última pedra cair numa cova vazia do seu lado e a cova da frente tiver pedras, você captura todas elas, mais a sua, direto para o seu depósito.",
        "Quando uma fileira fica vazia, o jogo acaba e cada jogador soma ao depósito as pedras que ainda estão do seu lado. Vence quem tiver mais pedras.",
      ],
      tips: [
        "Procure primeiro as jogadas extras. Uma cova dá outra jogada quando o número de pedras é igual à distância até o depósito: 1 pedra na cova colada ao depósito, 2 na anterior, e assim por diante.",
        "Jogue logo a cova mais perto do seu depósito quando ela estiver pronta. Mexer primeiro nas covas distantes pode pôr uma pedra a mais nela e estragar a jogada extra.",
        "Fique de olho nas suas covas vazias. Uma cova vazia com uma cova cheia na frente é uma captura esperando por você, e o mesmo vale para o adversário.",
        "Não deixe um montão de frente para uma cova vazia do adversário. Mova as pedras ou coloque uma pedra na cova vazia dele para bloquear a captura.",
        "Guarde algumas pedras do seu lado no fim. Quando uma fileira esvazia, as pedras restantes vão para o dono, então uma fileira cheia no final vale pontos.",
        "Travou? Toque em Me ensina: o Hops acende a melhor cova e explica o porquê, seja jogada extra, captura ou uma cova para proteger. Partidas com ajuda contam como treino.",
      ],
      faq: [
        ["Como se joga Mancala?", "Na sua vez, pegue todas as pedras de uma das suas seis covas e semeie uma a uma nas covas seguintes, no sentido anti-horário, passando pelo seu depósito mas não pelo do adversário. Se a última cair no seu depósito, jogue de novo; se cair numa cova vazia sua, capture as pedras da frente. O jogo acaba quando um lado fica vazio e vence quem tiver mais pedras."],
        ["Como ganhar no Mancala?", "Encadeie jogadas extras com as covas que terminam exatamente no seu depósito, prepare capturas com as suas covas vazias e proteja seus montes das covas vazias do adversário. O botão Me ensina mostra a melhor jogada e o motivo."],
        ["O que acontece quando a última pedra cai numa cova vazia?", "Se a cova for sua e a da frente tiver pedras, você captura essas pedras e a sua para o depósito. Se a da frente estiver vazia, ou se a cova vazia for do adversário, nada acontece e sua vez termina."],
        ["Quais são as regras deste Mancala?", "As regras comuns do Kalah: 6 covas por lado, 4 pedras em cada, jogada extra ao terminar no seu depósito, capturas a partir das suas covas vazias e, no fim, as pedras que sobram vão para o depósito do dono."],
        ["O que é o desafio diário de Mancala?", "Todo dia todos recebem a mesma posição de final de jogo. Você começa e o Hops joga perfeitamente, mas sempre existe um jeito de vencer. Resolva para manter sua sequência diária; tente quantas vezes quiser."],
        ["Posso jogar Mancala online com um amigo?", "Sim. Escolha Online, depois Jogar com um amigo, e envie o link. Seu amigo abre e a partida começa; a mesa confere cada jogada. A partida rápida encontra um adversário aleatório e, se ninguém aparecer em 20 segundos, o Hops ocupa o lugar."],
        ["Qual é a força do Hops?", "No fácil o Hops escolhe muitas vezes uma cova ao acaso, ótimo para crianças. No médio ele olha três jogadas à frente e no difícil cerca de onze."],
        ["O Mancala é grátis?", "Sim. Jogue grátis no navegador do celular, tablet ou computador, sem download e sem cadastro."],
      ],
    },
    hearts: {
      intro:
        "Jogue Copas (Hearts) grátis contra o Hops e seus amigos Pip e Shelly. Passe três cartas, siga o naipe e fuja das copas e da dama de espadas: cada copas vale 1 ponto e a dama 13. Leve os 26 e você atira na lua. O jogo termina quando alguém chega a 100, e vence quem tiver menos pontos. Escolha Fácil, Médio ou Difícil, jogue a mão do dia ou jogue online com 2 a 4 amigos.",
      howTo: [
        "Em cada mão você recebe 13 cartas. Antes de jogar, toque em 3 cartas para passar e aperte Passar. Passa-se à esquerda, à direita e para a frente, e a cada quarta mão ninguém passa.",
        "Quem tem o 2 de paus começa a primeira vaza com ele. Seguindo para a esquerda, cada um joga uma carta.",
        "É preciso seguir o naipe: jogue uma carta do naipe que saiu, se tiver. Se não tiver, pode jogar qualquer carta, e é a hora de descartar a dama de espadas ou uma copas.",
        "A carta mais alta do naipe que saiu ganha a vaza, e quem ganha começa a próxima. Não se pode começar com copas até alguém ter jogado uma copas antes.",
        "Depois de 13 vazas, cada copas que você levou vale 1 ponto e a dama de espadas 13. Leve todas e você atira na lua: faz 0 e os outros levam 26. Aos 100 pontos vence quem tiver menos.",
      ],
      tips: [
        "Passe a dama de espadas, a não ser que tenha quatro espadas mais baixas para escondê-la. Passe também o ás e o rei de espadas: são eles que acabam pegando a dama.",
        "Passe um naipe curto, como dois paus, para ficar sem ele. Quando ele sair, você pode descartar a dama ou uma copas alta.",
        "Fuja da vaza: se tiver de jogar o naipe, jogue sua carta mais alta que ainda perde para a vencedora. Você perde a vaza e se livra de uma carta perigosa.",
        "Ninguém pode dar pontos na primeira vaza: boa hora para soltar seu paus mais alto.",
        "Se você não tem a dama, comece com espadas baixas. Quem a tem pode ser obrigado a jogá-la, e você fica seguro por baixo.",
        "Veja quantos pontos cada um levou na mão (o número pequeno ao lado do total). Se alguém tem todos, leve uma copas para impedir a lua.",
        "Aprendendo? Toque em Me ensina: o Hops destaca as cartas para passar ou jogar e explica por quê. Partidas com ajuda são treino e não contam como vitórias.",
      ],
      faq: [
        ["Como se joga Copas?", "Cada jogador recebe 13 cartas, passa 3 e depois joga uma carta por vaza, seguindo o naipe que saiu quando pode. Cada copas que você ganha vale 1 ponto e a dama de espadas 13. Quando alguém chega a 100, vence quem tem menos pontos."],
        ["O que é atirar na lua?", "Se você leva as 13 copas e a dama de espadas numa mão, atira na lua: faz 0 nessa mão e cada um dos outros leva 26 pontos."],
        ["Quanto vale a dama de espadas?", "13 pontos, tanto quanto todas as copas juntas. Por isso quase todos passam a dama ou a descartam numa vaza que não podem ganhar."],
        ["Quando posso começar com copas?", "Só depois que as copas forem quebradas, ou seja, quando alguém já jogou uma copas numa vaza anterior. Se você só tem copas, pode começar com uma."],
        ["O que é a mão do dia?", "Todo dia todos recebem as mesmas cartas e os mesmos passes. O par são os pontos que o Hops leva jogando no seu lugar; faça isso ou menos para bater o par."],
        ["Posso jogar Copas online com amigos?", "Sim. Escolha Online, depois Jogar com um amigo, escolha 2, 3 ou 4 jogadores e envie o link. O Hops e seus amigos ocupam os lugares vazios e a mesa confere cada jogada."],
      ],
    },
    spades: {
      intro:
        "Jogue Spades grátis online em dupla com o Hops, contra Pip e Shelly. Aposte quantas vazas vai fazer, siga o naipe e corte com espadas, que vencem qualquer outro naipe. Cumpra a aposta da sua dupla para ganhar 10 pontos por vaza, evite vazas a mais (sobras) ou aposte Nil e não faça nenhuma. Vence a primeira dupla que chegar a 500, ou a 250 na partida curta. Escolha Fácil, Médio ou Difícil, experimente a mão do dia ou jogue Spades online com amigos.",
      howTo: [
        "Cada jogador recebe 13 cartas. Você fica embaixo e o Hops, seu parceiro, fica à sua frente; Pip e Shelly formam a outra dupla.",
        "Aposte quantas vazas acha que vai ganhar, de 1 a 13, ou Nil se acha que não vai fazer nenhuma. A sua aposta e a do Hops somam o contrato da dupla.",
        "Começa o jogador à esquerda de quem deu as cartas. Siga o naipe que foi jogado se puder; se não puder, jogue qualquer carta, inclusive uma espada para cortar.",
        "Ganha a vaza a espada mais alta ou, se ninguém jogou espadas, a carta mais alta do naipe de saída. Não se pode sair de espadas até que alguém tenha jogado uma em outro naipe.",
        "Cumprindo o contrato, você ganha 10 pontos por vaza apostada, mais 1 ponto por vaza a mais (uma sobra). Se não cumprir, perde 10 pontos por vaza apostada. Cada 10 sobras tiram 100 pontos.",
        "Um Nil vale 100 pontos se o jogador não fizer nenhuma vaza e tira 100 se fizer alguma. O Nil às cegas, apostado sem olhar as cartas, vale 200 e só é permitido quando sua dupla está perdendo por 100 ou mais.",
      ],
      tips: [
        "Conte as vazas certas: ases, reis protegidos (com mais uma carta do naipe) e espadas altas. Some uma por um naipe longo de espadas e aposte um pouco abaixo, nunca acima.",
        "Preste atenção na aposta do Hops. Se ele apostar alto, a dupla precisa de menos vazas suas; se ele apostar Nil, ganhe você as vazas que poderiam cair para ele.",
        "Tem poucas cartas de um naipe? Quando acabarem, você pode cortar com uma espada pequena. Ter uma ou duas cartas de um naipe vale uma vaza se sobrarem espadas.",
        "Não junte sobras que você não precisa. Com o contrato garantido, jogue baixo e deixe a outra dupla ganhar vazas.",
        "Faça a outra dupla falhar: quando ela precisar de todas as vazas, guarde suas cartas altas e corte as cartas vencedoras dela.",
        "Vai apostar Nil? Funciona melhor sem ases nem reis, com poucas espadas e cartas baixas em todos os naipes. Descarte suas cartas mais altas sempre que não puder seguir o naipe.",
        "Aprendendo? Toque em Me ensina: o Hops sugere uma aposta ou destaca a carta a jogar e diz o porquê em uma linha. Partidas com ajuda são treino e não contam como vitórias.",
      ],
      faq: [
        ["Como se joga Spades?", "Quatro jogadores em duas duplas apostam quantas vazas vão fazer. Depois jogam 13 vazas, seguindo o naipe quando podem; espadas são sempre trunfo. Cumpra a aposta da dupla e ganhe 10 pontos por vaza. Vence a primeira dupla a chegar a 500 pontos."],
        ["Como funciona a pontuação no Spades?", "A dupla que cumpre a aposta ganha 10 pontos por vaza apostada e 1 ponto por vaza a mais. A que não cumpre perde 10 pontos por vaza apostada. O Nil vale +100 ou −100 e o Nil às cegas +200 ou −200."],
        ["O que são sobras no Spades?", "Sobras são as vazas que uma dupla faz além da aposta. Cada uma vale 1 ponto, mas cada 10 sobras tiram 100 pontos, então juntá-las de propósito quase nunca compensa."],
        ["Quando posso sair de espadas?", "Só depois que as espadas forem quebradas, ou seja, quando alguém tiver jogado uma espada em outro naipe por não ter como segui-lo. Se você só tiver espadas, pode sair com uma mesmo assim."],
        ["O que é a mão do dia?", "Todo dia todos recebem as mesmas cartas de Spades e jogam uma mão com o Hops. O par é a pontuação que a dupla do Hops faz jogando no seu lugar; iguale ou supere."],
        ["Posso jogar Spades online com amigos?", "Sim. Escolha Online, depois Jogar com um amigo, e mande o link. Com dois, vocês jogam um contra o outro, cada um com um amigo do Hops de parceiro; com quatro, é dupla contra dupla. O Hops e os amigos ocupam os lugares vazios. A Partida rápida encontra outro jogador para você."],
      ],
    },
    pyramid: {
      intro:
        "Jogue Paciência Pirâmide grátis online: 28 cartas viradas para cima formam uma pirâmide de sete fileiras, e você a limpa tirando pares de cartas descobertas que somam 13. O rei vale 13 sozinho. Cada mão foi conferida por um solucionador e pode ser vencida. Escolha Fácil, Médio ou Difícil (quantas vezes você pode passar pelo monte) ou jogue a mão do dia.",
      howTo: [
        "Tire duas cartas descobertas que somam 13. O ás vale 1, o valete 11 e a dama 12, então os pares são A+Q, 2+J, 3+10, 4+9, 5+8 e 6+7. O rei vale 13 sozinho: toque nele e ele sai.",
        "Uma carta da pirâmide está descoberta quando nenhuma carta está em cima dela. As cartas cobertas ficam mais escuras, para você ver de relance o que pode jogar.",
        "Toque numa carta e depois no par dela, ou arraste uma sobre a outra. No Fácil, os pares da carta escolhida se acendem.",
        "Toque no monte para virar uma carta no descarte ao lado. A carta de cima do descarte também joga: junte-a com uma carta da pirâmide, ou sozinha se for um rei.",
        "Quando o monte acabar, toque no monte vazio para virar o descarte e passar por ele de novo: quantas vezes quiser no Fácil, duas no Médio e na mão do dia, uma no Difícil. O selo no monte mostra quantas restam.",
        "Limpe as 28 cartas da pirâmide para vencer. As cartas que sobrarem no monte não contam.",
      ],
      tips: [
        "Junte primeiro cartas de dentro da pirâmide. As do descarte voltam na próxima passada; as da pirâmide só saem quando você as junta.",
        "Trabalhe de baixo para cima: cada carta de baixo cobre duas acima, então limpar as fileiras de baixo abre mais cartas.",
        "Antes de tirar um par, veja o que ele descobre. Se houver dois pares possíveis, escolha o que libera mais cartas ou as que você precisa.",
        "Cuidado com duas cartas do mesmo par que se bloqueiam, como um 4 em cima do seu único 9. Você vai precisar dos outros 4 e 9 para elas, então não os gaste em outro lugar.",
        "No Médio e no Difícil, use a carta do descarte quando ela servir: sem passadas sobrando, ela não volta.",
        "Travou? Toque em Me ensina: o Hops pede ao solucionador uma jogada que mantém a mão vencível, destaca a jogada e diz o porquê em uma linha. Se não houver mais como vencer, ele sugere desfazer algumas jogadas.",
      ],
      faq: [
        ["Como se joga Paciência Pirâmide?", "Tire pares de cartas descobertas que somam 13 (ás 1, valete 11, dama 12); os reis saem sozinhos. Vire cartas do monte quando precisar de novos pares e limpe as 28 cartas da pirâmide para vencer."],
        ["Quais cartas somam 13 na Paciência Pirâmide?", "Ás e dama, 2 e valete, 3 e 10, 4 e 9, 5 e 8, 6 e 7. O rei vale 13 sozinho."],
        ["Toda partida de Paciência Pirâmide pode ser vencida?", "Não, muitas mãos aleatórias não têm solução. No GameLake cada mão foi conferida por um solucionador com as regras do seu nível, então todas podem ser vencidas."],
        ["Quantas vezes posso passar pelo monte?", "Quantas quiser no Fácil, duas vezes no Médio e na mão do dia, e uma vez no Difícil."],
        ["O que é a Pirâmide do dia?", "Todo dia todos recebem a mesma mão, com as regras do Médio. Limpe a pirâmide para manter sua sequência diária e comparar seu tempo com os amigos."],
        ["A Paciência Pirâmide é grátis?", "Sim. Jogue grátis no navegador do celular, tablet ou computador, sem download e sem cadastro."],
      ],
    },
    toepen: {"intro": "Jogue Toepen grátis online, o jogo de bar holandês em que só a última vaza conta e o blefe é metade da graça. Você enfrenta Pip, Hops e Shelly com quatro cartas cada: ganhe a quarta vaza e todos os outros levam pontos de penalidade. Dê um Toep! para aumentar a aposta e fique de olho em quem topa e em quem corre. Quem chega ao limite está fora; o último que sobrar vence. Do fácil ao difícil, ou jogue Toepen online com amigos.", "howTo": ["32 cartas, do 7 ao Ás. Cada jogador recebe 4 cartas e joga por si; o jogo segue para a esquerda.", "A ordem das cartas em todos os naipes é 10, 9, 8, 7, Ás, Rei, Dama, Valete: o 10 é a mais alta e o Valete, a mais baixa. Não existe trunfo.", "Siga o naipe se puder; se não, jogue qualquer carta. A carta mais alta do naipe puxado leva a vaza e abre a próxima.", "Só a quarta vaza conta: quem a ganha leva a mão, e todos os outros que ainda estão na disputa recebem pontos de penalidade iguais à aposta.", "Na sua vez, você pode dar um Toep! (bater na mesa): a aposta sobe 1. Os outros então topam ou correm; correr custa a aposta de antes do Toep!. Não dá para dar Toep! duas vezes seguidas.", "Roupa suja: se suas quatro cartas forem só Ases e figuras, você pode mostrá-las e pegar quatro cartas novas antes de a rodada começar.", "Ao chegar a 10 pontos de penalidade (ou 15), você está fora. O último jogador que sobrar vence o jogo."], "tips": ["Guarde sua carta mais forte para a última vaza e use as três primeiras para se livrar das fracas.", "Ganhar a terceira vaza deixa você abrir a última: com um 10 na mão, isso muitas vezes decide a mão toda.", "Dê Toep! quando tiver o 10 de um naipe que você pode puxar, ou para assustar a mesa com um blefe enquanto a aposta ainda está baixa.", "Corra cedo quando a aposta estiver barata e suas cartas forem ruins; topar com uma mão fraca pode custar vários pontos de uma vez.", "Observe quem corre: quando os jogadores fortes saem, uma carta mediana pode ganhar a última vaza.", "Aprendendo? Toque em Me ensine: o Hops diz se vale dar Toep!, topar ou correr, ou destaca a carta a jogar, com o motivo em uma linha."], "faq": [["Como se joga Toepen?", "Cada jogador recebe quatro cartas e joga quatro vazas, seguindo o naipe quando pode. Só a última vaza conta: quem a ganha leva a mão e os outros recebem pontos de penalidade. Qualquer um pode dar Toep! na sua vez para aumentar a aposta; os outros topam ou correm. Quem chega a 10 pontos de penalidade está fora, e o último que sobrar vence."], ["Qual é a carta mais alta do Toepen?", "O 10. A ordem é 10, 9, 8, 7, Ás, Rei, Dama, Valete, então o Valete é a carta mais baixa."], ["O que significa dar um Toep! (toepen)?", "É aumentar a aposta em um ponto. Os outros jogadores então decidem se topam, arriscando a aposta maior, ou se correm e perdem a aposta de antes do Toep!."], ["O que é roupa suja (vuile was)?", "Uma mão só com Ases, Reis, Damas e Valetes. Antes de a rodada começar, você pode mostrá-la e pegar quatro cartas novas."], ["Dá para jogar Toepen online com amigos?", "Dá. Escolha Online, depois Jogar com amigo, e envie o link. De dois a quatro jogadores podem participar; o Hops ocupa qualquer lugar vazio."], ["O Toepen é grátis?", "É. Jogue grátis no navegador, no celular, tablet ou computador, sem baixar nada e sem cadastro."]]},
    plump: {"intro": "Jogue Oh Hell grátis online, o jogo de cartas em que você aposta exatamente quantas vazas vai fazer. Contra Pip, Hops e Shelly, cada rodada tem uma carta a menos, de 10 até 1 e depois de volta. Conte suas vazas garantidas, faça sua aposta e então faça exatamente essa quantidade: uma vaza a mais é tão ruim quanto uma a menos. Jogue Oh Hell com trunfo virado ou mude para as regras do Plump sueco (sem trunfo) ou do Boerenbridge holandês, sozinho ou online com amigos.", "howTo": ["Baralho normal de 52 cartas, com o Ás como carta mais alta. Cada um joga por si; o jogo segue no sentido horário.", "Na rodada 1 cada jogador recebe 10 cartas, na rodada 2 recebe 9, e assim por diante até 1, depois sobe de novo até 10 (19 rodadas, ou 10 no jogo curto).", "A próxima carta do monte é virada: o naipe dela é o trunfo da rodada (no Plump não há trunfo).", "Começando pela esquerda de quem deu as cartas, todos apostam quantas vazas vão fazer. Quem deu as cartas aposta por último e não pode fazer a soma das apostas bater com o número de vazas.", "Siga o naipe se puder; senão, jogue qualquer carta. O trunfo mais alto ganha a vaza; sem trunfo, vence a carta mais alta do naipe puxado.", "Faça exatamente o que apostou para marcar 10 pontos mais as vazas. Errou, nem que seja por uma, e você não pontua na rodada.", "Depois da última rodada, vence quem tiver mais pontos."], "tips": ["Conte Ases e trunfos altos como vazas certas; Reis só com companhia no naipe ou em mãos pequenas.", "Apostar zero costuma ser a melhor aposta com uma mão de cartas baixas: aí descarte suas cartas mais altas quando não puder ganhar.", "Quando já tiver as suas vazas, jogue por baixo da carta vencedora e se livre das cartas altas nas vazas dos outros.", "A restrição de quem dá as cartas faz com que alguém na mesa erre: observe quem precisa de vazas e quem não quer nenhuma.", "Está aprendendo? Toque em Me ensina: o Hops sugere uma aposta com o motivo ou destaca a carta a jogar."], "faq": [["Como se joga Oh Hell?", "A cada rodada, todos recebem o mesmo número de cartas e apostam quantas vazas vão fazer. Depois as vazas são jogadas, seguindo o naipe quando possível. Só pontua quem faz exatamente o que apostou: 10 pontos mais o número de vazas. O número de cartas muda a cada rodada, e vence quem tiver mais pontos no final."], ["Por que quem dá as cartas não pode apostar qualquer número?", "Quem dá as cartas aposta por último e não pode deixar a soma das apostas igual ao número de vazas. Assim, pelo menos um jogador da mesa erra a aposta em cada rodada."], ["O que é Plump?", "A versão sueca: sem trunfo, quem fez a maior aposta abre a vaza, apostas exatas valem 10 mais as vazas e um zero cumprido vale 5 pontos."], ["O que é Boerenbridge?", "A versão holandesa: trunfo virado, 10 pontos mais 2 por vaza para uma aposta exata e menos 2 para cada vaza de diferença."], ["Posso jogar online com amigos?", "Pode. Escolha Online, depois Jogar com um amigo, e envie o link. De duas a quatro pessoas podem jogar; o Hops ocupa qualquer lugar vazio. Quem cria a sala escolhe as regras e a duração."], ["É grátis?", "Sim. Jogue grátis no navegador, no celular, tablet ou computador, sem baixar nada e sem cadastro."]]},
    klaverjassen: {"intro": "Jogue Klaverjassen grátis online, o jogo de cartas dos cafés holandeses, com a tartaruga Hops de parceiro contra Pip e Shelly. Escolha o trunfo, siga o naipe, corte e sobrecorte, e marque roem com sequências, stuk e quatro iguais numa vaza. O time que escolheu o trunfo precisa fazer mais da metade dos pontos, senão fica nat. Jogue uma partida completa de 16 mãos (ou 8) com as regras de Rotterdam ou de Amsterdam, do nível Fácil ao Difícil, ou jogue Klaverjassen online com os amigos.", "howTo": ["32 cartas, do 7 ao Ás. Você e Hops (frente a frente) jogam contra Pip e Shelly. Cada um recebe 8 cartas e o jogo segue para a esquerda.", "Sorteia-se um naipe. Na sua vez, cada jogador joga com ele como trunfo ou passa. Se os quatro passarem, quem abre a mão (à esquerda de quem deu) precisa escolher outro naipe. Com trunfo obrigatório, quem abre sempre escolhe.", "Siga o naipe. Quando saem trunfos, jogue um trunfo maior se puder. Se não puder seguir, você precisa cortar com trunfo, e sobrecortar se alguém já cortou. Só pode cortar por baixo se tiver apenas trunfos.", "Regras de Rotterdam: sempre corte quando não puder seguir o naipe. Regras de Amsterdam: quando seu parceiro está ganhando a vaza, você pode jogar qualquer carta.", "Trunfos: Valete 20, 9 14, Ás 11, 10 10, Rei 4, Dama 3. Outros naipes: Ás 11, 10 10, Rei 4, Dama 3, Valete 2. A última vaza vale mais 10: são 162 pontos no total.", "O roem de uma vaza vai para quem a ganha: sequência de três 20, sequência de quatro 50, Rei e Dama de trunfo (stuk) 20, quatro Ases, 10, Reis ou Damas 100, quatro Valetes 200.", "O time que escolheu o trunfo precisa fazer mais da metade de todos os pontos, roem incluído, senão fica nat: os outros ficam com 162 mais todo o roem. Levar as 8 vazas é um pit: mais 100 de roem. Depois de 16 mãos, vence quem tiver o maior total."], "tips": ["Jogue com o Valete de trunfo e pelo menos mais dois trunfos, de preferência o 9. Sem o Valete, você precisa de uma mão muito forte.", "Quando seu time escolheu o trunfo, abra com trunfos logo no começo para tirá-los da mão dos adversários e depois jogue seus Ases.", "Quando Hops vai ganhar a vaza com certeza, some pontos: um 10 ou um Ás que você possa gastar, ou uma carta que faça roem.", "Fique de olho no roem quando o outro time está ganhando a vaza: não entregue uma sequência ou um stuk se puder jogar outra carta.", "Conte os trunfos: são 8. Quando o Valete e o 9 já saíram, o seu Ás de trunfo é o dono da mesa.", "Está aprendendo? Aperte Me ensina: Hops sugere se é melhor jogar ou passar, ou destaca a carta a jogar, e explica o motivo em uma linha. Partidas com ajuda são só treino, então não contam como vitórias."], "faq": [["Como se joga Klaverjassen?", "Klaverjassen é jogado por quatro pessoas, em dois times, com 32 cartas. Um time escolhe o trunfo e depois todos jogam 8 vazas, seguindo o naipe e cortando quando não puderem. Os pontos das cartas somam 162 por mão, mais o roem. O time que escolheu o trunfo precisa fazer mais da metade, e depois de 16 mãos vence quem tiver mais pontos."], ["O que é roem no Klaverjassen?", "São pontos de bônus por combinações numa vaza, marcados pelo time que a ganha: três cartas em sequência do mesmo naipe 20, quatro em sequência 50, Rei e Dama de trunfo (stuk) 20, quatro Ases, 10, Reis ou Damas 100 e quatro Valetes 200. As sequências seguem a ordem 7 8 9 10 Valete Dama Rei Ás."], ["O que significa nat?", "Se o time que escolheu o trunfo não faz mais da metade de todos os pontos (cartas mais roem), ele fica nat: não marca nada naquela mão e o outro time leva os 162 pontos mais todo o roem."], ["O que é um pit?", "É levar todas as 8 vazas. O pit vale 100 de roem além dos 162 pontos das cartas."], ["Qual é a diferença entre as regras de Rotterdam e de Amsterdam?", "Nas regras de Rotterdam, você sempre precisa cortar quando não pode seguir o naipe. Nas de Amsterdam, não precisa cortar quando seu parceiro já está ganhando a vaza. Cortar por baixo não é permitido em nenhuma das duas, a não ser que sobrem só trunfos na sua mão."], ["Dá para jogar Klaverjassen online com amigos?", "Dá. Escolha Online, depois Jogar com um amigo, e envie o link. Com quatro pessoas, é dois contra dois; com duas ou três, Hops e seus amigos ocupam as vagas. As partidas online têm 8 mãos (16 se quem criou a mesa escolher), com as regras de Rotterdam ou de Amsterdam."], ["Klaverjassen é grátis?", "É. Jogue grátis no navegador, no celular, no tablet ou no computador, sem baixar nada e sem cadastro."]]},
    belote: {
      intro:
        "Jogue Belote grátis online, o clássico jogo de cartas francês, em dupla com o Hops, contra Pip e Shelly. Pegue o naipe da carta virada como trunfo ou passe, siga o naipe, corte quando precisar e cante belote e rebelote com o rei e a dama de trunfo. A dupla que pega precisa fazer mais pontos que a defesa ou fica dedans. Vence a primeira dupla a chegar a 1000 (ou 500 ou 1500). Escolha Fácil, Médio ou Difícil, ligue os anúncios se quiser ou jogue Belote online com amigos.",
      howTo: [
        "32 cartas, do 7 ao ás. Você e o Hops (em frente) contra Pip e Shelly. Cada um recebe 5 cartas e a seguinte é virada.",
        "Pegue o naipe da carta virada como trunfo, ou passe. Se todos passarem, na segunda volta dá para escolher outro naipe.",
        "Quem pega recebe a carta virada e mais 2; os outros, mais 3. O jogo segue para a direita.",
        "Siga o naipe. Se não puder, corte com trunfo, a não ser que o Hops esteja ganhando. Corte mais alto que o adversário se puder; saindo trunfo, suba.",
        "Trunfo: J 20, 9 14, ás 11, 10 10, rei 4, dama 3. Outros naipes: ás 11, 10 10, rei 4, dama 3, J 2. Última vaza +10: 162 ao todo.",
        "Rei + dama de trunfo: belote, +20. Quem pega precisa superar a defesa ou fica dedans (162 para os outros). As 8 vazas: capot, 252.",
      ],
      tips: [
        "Pegue com o J de trunfo e pelo menos mais dois trunfos, sobretudo o 9 ou o ás. Sem o J, só com uma mão muito forte.",
        "Se sua dupla pegou, saia de trunfo cedo para tirar os trunfos dos adversários e depois jogue seus ases.",
        "Quando o Hops for levar a vaza com certeza, dê pontos a ele: jogue um 10 ou um ás que você não vai usar.",
        "Não saia com um 10 enquanto o ás do naipe ainda estiver fora: seriam 21 pontos de presente.",
        "Conte os trunfos: são 8. Depois que o J e o 9 caírem, seu ás de trunfo é o maior.",
        "Aprendendo? Toque em Me ensina: o Hops diz se é para pegar ou passar, ou destaca a carta a jogar, e explica o porquê em uma linha. Partidas com ajuda são treino e não contam como vitórias.",
      ],
      faq: [
        ["Como se joga Belote?", "A Belote é jogada por quatro pessoas, em duas duplas, com 32 cartas. Depois de escolher o trunfo, joga-se 8 vazas, seguindo o naipe e cortando quando não se tem. As cartas somam 162 pontos por mão, e a dupla que pegou precisa fazer mais que a outra. Vence a primeira dupla a chegar a 1000 pontos."],
        ["Quanto valem as cartas na Belote?", "No trunfo: J 20, 9 14, ás 11, 10 10, rei 4, dama 3, 8 e 7 nada. Nos outros naipes: ás 11, 10 10, rei 4, dama 3, J 2, 9, 8 e 7 nada. A última vaza soma 10 pontos."],
        ["O que é belote e rebelote?", "Quem tem o rei e a dama de trunfo ganha 20 pontos. Diz belote ao jogar a primeira das duas cartas e rebelote ao jogar a segunda."],
        ["O que é ficar dedans?", "Se a dupla que escolheu o trunfo não fizer mais pontos que a defesa, fica dedans: a defesa leva os 162 pontos (e os anúncios). Num empate, a defesa marca os seus e os pontos de quem pegou vão para quem ganhar a mão seguinte."],
        ["O que é capot?", "Fazer todas as 8 vazas. A dupla que faz capot marca 252 pontos em vez de 162."],
        ["Tem anúncios?", "O padrão é jogar sem anúncios, como na maioria das salas online. Ligue antes da partida para contar sequências de 3 (20), 4 (50) e 5 cartas (100) e quadras (de 100 a 200 com quatro valetes)."],
        ["Posso jogar Belote online com amigos?", "Sim. Escolha Online, depois Jogar com um amigo, e mande o link. Com quatro, é dupla contra dupla; com dois ou três, o Hops e os amigos ocupam os lugares vazios. As partidas online vão até 500 pontos. A Partida rápida encontra outros jogadores."],
      ],
    },
    chinesecheckers: {
      intro:
        "Jogue damas chinesas grátis online com 2, 3, 4 ou 6 jogadores: toque em Jogar e o jogo encontra seus adversários, ou joguem todos no mesmo aparelho. Pule com suas dez bolinhas pela estrela de seis pontas e seja o primeiro a encher o triângulo do outro lado. Você também pode jogar online com amigos: mande seu código e eles entram de qualquer celular ou computador.",
      howTo: [
        "Escolha 2, 3, 4 ou 6 jogadores e toque em Jogar no meio da estrela: a ponta de cada jogador acende quando ele senta. Mesmo aparelho deixa todos jogarem num só celular ou computador.",
        "Na sua vez, mova uma bolinha: toque nela (ou arraste) e depois toque num anel dourado. Escolha um pulo e cada salto da sequência aparece numerado no tabuleiro.",
        "Um passo leva a bolinha para um buraco vazio logo ao lado. Um pulo passa por cima de uma bolinha de qualquer cor até o buraco vazio logo atrás dela.",
        "Depois de um pulo você pode continuar pulando de onde caiu, quantas vezes conseguir e em qualquer direção. As bolinhas puladas ficam no tabuleiro: nada é capturado.",
        "Vence quem primeiro encher o triângulo oposto à sua saída. Se ainda houver bolinhas rivais no seu destino, você vence assim que todos os buracos estiverem ocupados e pelo menos uma bolinha for sua.",
      ],
      tips: [
        "Monte escadas: bolinhas em linha com um buraco entre elas deixam você encadear pulos longos pela estrela.",
        "Não deixe uma bolinha para trás. Uma bolinha atrasada custa muitos passos lentos no final.",
        "As bolinhas rivais também servem de trampolim: dá para pular sobre qualquer cor.",
        "Encha primeiro a ponta do triângulo de chegada, para que as bolinhas que vêm atrás tenham espaço.",
        "Tire cedo suas bolinhas do triângulo de saída: pela regra moderna, as que ficam em casa podem ajudar um rival a terminar.",
        "Sem ideias? Toque em Me ensina e o Hops mostra uma boa jogada e explica por quê, por exemplo quantas fileiras uma sequência de pulos ganha.",
        "Para jogar online com amigos, mande o código da tela inicial: ele fica pronto assim que a página abre. Cada vez tem um relógio, e se alguém sair, outro jogador assume o lugar.",
      ],
      faq: [
        ["Como se joga damas chinesas?", "Cada jogador tem 10 bolinhas numa ponta da estrela. Na sua vez, mova uma bolinha: um passo para um buraco vizinho, ou pulos sobre bolinhas soltas até os buracos vazios atrás delas, quantos seguidos conseguir. Vence quem primeiro encher a ponta oposta."],
        ["Dá para pular sobre as próprias bolinhas?", "Sim. Você pode pular sobre qualquer bolinha, sua ou rival, desde que o buraco logo atrás esteja vazio. Nada é capturado."],
        ["Dá para dar um passo e depois pular na mesma vez?", "Não. Uma vez é um passo, ou um ou mais pulos seguidos. Depois de um passo, sua vez acaba."],
        ["E se um rival deixar bolinhas no meu triângulo de chegada?", "O GameLake usa a regra moderna mais comum contra bloqueios: você vence assim que todos os buracos do seu triângulo de chegada estiverem ocupados e pelo menos uma dessas bolinhas for sua. Estacionar bolinhas no destino de alguém não o impede de vencer."],
        ["Uma bolinha pode sair de novo do triângulo de chegada?", "Não. Depois que uma bolinha chega ao seu triângulo de chegada ela ainda pode se mover lá dentro, mas não pode sair."],
        ["Quantas pessoas podem jogar?", "Duas, três, quatro ou seis. Com dois, começa-se em pontas opostas; com três, em pontas alternadas; com quatro, em dois pares opostos; com seis, a estrela inteira. O cartão de cada jogador fica na ponta dele, com dez pontinhos para as bolinhas que já chegaram."],
        ["As damas chinesas são da China?", "Não. O jogo foi inventado na Alemanha em 1892 como Stern-Halma, uma versão em forma de estrela do jogo Halma. O nome Chinese Checkers (damas chinesas) veio de vendedores americanos no fim dos anos 1920."],
        ["Contra quem eu jogo?", "Toque em Jogar e o jogo encontra adversários para o número de jogadores escolhido. Cada partida traz jogadores novos, do seu nível. Escolha Mesmo aparelho para jogar com amigos numa só tela, onde o Hops pode mostrar uma boa jogada."],
        ["Posso jogar damas chinesas online com amigos?", "Sim. Mande o código ou o link da tela inicial; até seis pessoas cabem numa mesa. Não precisa de conta."],
        ["As damas chinesas são grátis?", "Sim. Jogue grátis no navegador do celular, tablet ou computador, sem download e sem cadastro. Sua partida fica salva se você sair no meio."],
      ],
    },
    batak: {
      intro:
        "Jogue Batak grátis online, o jogo de vazas favorito da Turquia, contra o Hops e seus amigos da lagoa Shelly e Pip. Ganhe o leilão, escolha o trunfo e faça pelo menos as vazas do seu lance, ou você afunda e perde o lance. Jogue Batak com leilão (İhaleli Batak, cada um por si) ou Batak em duplas (Eşli Batak) com o Hops, escolha Fácil, Médio ou Difícil, tente a mão do dia ou jogue online com até três amigos. Quem conhece Spades ou Whist se sente em casa.",
      howTo: [
        "Cada jogador recebe 13 cartas. O jogo segue para a direita (sentido anti-horário), como na Turquia, e quem está à direita de quem deu as cartas fala primeiro.",
        "O leilão: diga quantas vazas vai fazer, mais que o último lance, ou passe. Os lances começam em 4 (7 em duplas) e vão até 13. Quem passa sai do leilão; se todos passarem, quem deu as cartas tem que ficar com ele em 4.",
        "Quem dá o maior lance escolhe o naipe de trunfo e sai na primeira vaza. Não se pode sair de trunfo até que um tenha sido jogado, a não ser que você só tenha trunfos.",
        "Siga o naipe que saiu e jogue mais alto que a maior carta desse naipe na mesa, se puder. Sem o naipe, você tem que trunfar, sobretrunfando se puder. Sem nenhum dos dois, jogue qualquer carta.",
        "Ganha a vaza o maior trunfo ou, sem trunfo, a maior carta do naipe de saída. Cada vaza vale 1 ponto. Quem ganhou o leilão e cumpre marca todas as vazas; se não cumpre, perde o lance. Os outros marcam suas vazas.",
        "Uma partida tem 3, 5 ou 10 mãos (5 para começar). Vence o maior total; empate no topo joga mais uma mão.",
      ],
      tips: [
        "Conte vazas com seu melhor naipe de trunfo: ases, reis com o ás ao lado, os trunfos altos e mais uma para cada trunfo além do quinto. Dê só o lance que você consegue contar.",
        "Ganhar o leilão vale muito: você escolhe o trunfo e sai. Mas um contrato perdido custa o lance inteiro; com uma mão média, deixe outro levar e faça suas vazas.",
        "Com o lance, puxe trunfos cedo: quando o trunfo quebrar, saia com seus trunfos altos até os outros ficarem sem. Assim seus ases e o naipe longo ficam seguros.",
        "Use a regra de subir: saia com uma carta baixa e todos que têm o naipe precisam jogar mais alto, então reis e damas caem cedo.",
        "Repare em quem não consegue subir: quem segue com uma carta baixa mostrou que não tem nada maior naquele naipe.",
        "Curto num naipe? Quando ele acabar você terá que trunfar, e seus trunfos pequenos fazem vazas.",
        "Aprendendo? Toque em Me ensina: o Hops sugere o lance, o trunfo ou a carta e diz por quê numa linha. Partidas com ajuda são treino e não contam como vitória.",
      ],
      faq: [
        ["Como se joga Batak?", "Quatro jogadores recebem 13 cartas e dizem quantas vazas vão fazer. Quem dá o maior lance escolhe o trunfo e sai. É preciso seguir o naipe e superar a carta da mesa se puder, e trunfar quando faltar o naipe. Quem ganhou o leilão marca suas vazas se cumprir e perde o lance se não; os outros marcam suas vazas."],
        ["O que é İhaleli Batak?", "É o Batak com leilão, o jeito mais popular na Turquia: os jogadores disputam o direito de escolher o trunfo e cada um joga por si. No GameLake os lances começam em 4, o mínimo mais comum online."],
        ["É obrigatório jogar uma carta maior no Batak?", "Sim. Se você tem o naipe de saída, precisa jogar mais alto que a maior carta desse naipe na mesa quando puder. Sem o naipe, precisa trunfar, e sobretrunfar se já houver um trunfo que você consiga superar."],
        ["Quando se pode sair de trunfo?", "Só depois que um trunfo foi jogado numa vaza anterior (o trunfo quebrou) ou quando você só tem trunfos."],
        ["O que é Batak em duplas?", "É o Eşli Batak: você e o Hops, frente a frente, contra Shelly e Pip. As vazas da dupla contam juntas, também para o contrato, e os lances começam em 7."],
        ["Posso jogar Batak online com amigos?", "Sim. Escolha Online, depois Jogar com um amigo, escolha 2, 3 ou 4 jogadores e mande o link. Os amigos da lagoa do Hops ocupam os lugares vazios e a mesa confere cada lance e cada carta."],
        ["O que é a mão do dia?", "Todo dia todos recebem as mesmas cartas para uma mão de Batak com leilão. O par é o que o Hops marca jogando no seu lugar; marque pelo menos isso para superá-lo."],
      ],
    },
    farkle: {
      intro:
        "Jogue Farkle online grátis, o clássico jogo de dados de arriscar a sorte, também conhecido como Dez mil. Jogue seis dados, separe os que pontuam e decida: jogue de novo para somar mais ou guarde os pontos antes que um Farkle acabe com a sua vez. Dispute com o Hops e os amigos dele até 10.000, passe o celular entre 2 e 4 jogadores ou jogue Farkle online com amigos.",
      howTo: [
        "Escolha Fácil, Médio ou Difícil para jogar contra 1 a 3 bots, ou Amigos para passar o mesmo aparelho entre 2 e 4 jogadores. Escolha quantos vão jogar e toque em Começar.",
        "Toque em Jogar para lançar seis dados e toque nos dados que pontuam para separá-los: cada 1 vale 100, cada 5 vale 50 e uma trinca vale a face × 100 (três 1 valem 1.000). Tocando um dado de uma trinca, os três são escolhidos.",
        "Combinações maiores valem mais: quatro, cinco ou seis iguais valem 1.000, 2.000 ou 3.000; a sequência 1–6, três pares ou quatro iguais com um par valem 1.500; duas trincas valem 2.500. Toque em ? ao lado do total da vez para ver a lista completa.",
        "Depois toque em Jogar para lançar os dados que sobraram, ou em Guardar para somar os pontos da vez ao seu placar. Se uma jogada não tem nenhum dado que pontua, é Farkle e você perde a vez inteira. Se os seis dados pontuarem, são dados quentes: jogue os seis de novo.",
        "O primeiro a chegar a 10.000 define a meta e os outros têm uma última vez para passar; vence a maior pontuação. No Diário todos recebem os mesmos dados: faça o máximo de pontos em 5 vezes e vença o Hops.",
      ],
      tips: [
        "Com 6 ou 5 dados, continue jogando: um Farkle só acontece em cerca de 2% ou 8% das jogadas. Com 2 dados são 44% e com 1 dado 67%, então guarde, a não ser que a vez ainda esteja pequena.",
        "Você não precisa separar todos os dados que pontuam. Com um 1 e um 5, separar só o 1 deixa cinco dados para jogar em vez de quatro: é mais seguro e, em média, rende mais.",
        "Atrás no fim do jogo? Arrisque mais. Muito na frente? Guarde vezes menores e deixe os outros correrem atrás.",
        "Na rodada final você precisa passar o líder, então continue jogando até passar: guardar menos é o mesmo que perder.",
        "Ative Me ensina e o Hops diz quais dados separar e se é melhor jogar ou guardar, com a chance de Farkle.",
        "Prefere a regra da casa em que os primeiros pontos guardados precisam ser pelo menos 500? Ative 500 para entrar no placar antes de tocar em Começar.",
        "Para jogar online com amigos, abra Online, escolha Jogar com um amigo, escolha 2, 3 ou 4 jogadores e mande o link. O Hops pode ocupar os lugares vazios. A mesa joga os dados por todos, então ninguém consegue trapacear, e cada jogada tem um relógio de 30 segundos.",
      ],
      faq: [
        ["Como se joga Farkle?", "Jogue seis dados e separe pelo menos um dado que pontua. Depois jogue o resto para aumentar a sua vez ou guarde os pontos. Se uma jogada não tem nada que pontua, é Farkle e você perde os pontos da vez. Quem chega primeiro a 10.000 abre uma última rodada, e vence a maior pontuação."],
        ["O que pontua no Farkle?", "Cada 1 vale 100 e cada 5 vale 50. Uma trinca vale a face × 100, menos três 1, que valem 1.000. Quatro, cinco e seis iguais valem 1.000, 2.000 e 3.000. A sequência 1–6, três pares ou quatro iguais com um par valem 1.500, e duas trincas 2.500. Os dados que pontuam precisam sair na mesma jogada."],
        ["O que é um Farkle?", "Uma jogada em que nenhum dado pontua: nenhum 1, nenhum 5, nenhuma trinca e nenhuma combinação de seis dados. A sua vez termina na hora e você perde todos os pontos separados naquela vez."],
        ["O que são dados quentes?", "Quando, na mesma vez, você separou os seis dados como dados que pontuam, pega todos e joga seis de novo, mantendo os pontos que já somou. Dá para continuar enquanto não fizer Farkle."],
        ["Qual a chance de fazer Farkle?", "Depende de quantos dados você joga: cerca de 2,3% com 6 dados, 7,7% com 5, 15,7% com 4, 27,8% com 3, 44,4% com 2 e 66,7% com 1."],
        ["Farkle é o mesmo que Dez mil?", "Sim, são nomes da mesma família de jogos de dados, e a pontuação muda um pouco de mesa para mesa. O GameLake usa a pontuação moderna mais comum: vence quem chega primeiro a 10.000, depois de uma rodada final."],
        ["O Hops joga bem?", "No Fácil ele joga no feeling e guarda com limites aproximados. No Médio separa todos os dados que pontuam e guarda quando a média de pontos manda. No Difícil joga para vencer: às vezes separa menos dados para jogar mais, e decide quando guardar pelos dados que sobraram e pelo placar de todos."],
        ["Dá para jogar Farkle online com amigos?", "Sim. Escolha Online, depois Jogar com um amigo, escolha de 2 a 4 jogadores e mande o link. Seus amigos tocam nele e entram de qualquer celular ou computador, sem app e sem cadastro. A Partida rápida encontra um adversário para você."],
        ["Farkle é grátis?", "Sim. Jogue grátis no navegador do celular, tablet ou computador, sem download e sem cadastro. Sua partida fica salva se você sair no meio."],
      ],
    },
    shutthebox: {
      intro:
        "Jogue Feche a Caixa grátis online: jogue dois dados e abaixe as peças que somam o resultado, até nada encaixar. As peças que ficam abertas são os seus pontos, então menos é melhor, e fechar todas dá a vitória na hora. Jogue uma rodada sozinho, contra o Hops e os amigos, passando o celular, online ou com os dados do dia.",
      howTo: [
        "Jogue os dados. Enquanto alguma peça do 7 para cima estiver aberta, você joga dois dados; quando todas estiverem fechadas, pode escolher um ou dois.",
        "Toque em peças abertas que somam exatamente o resultado, com quantas peças quiser (um 9 pode ser 9, 8+1, 5+4 ou 6+2+1).",
        "Jogue de novo e continue fechando. Quando nenhuma combinação de peças abertas somar o resultado, a sua rodada acaba.",
        "Sua pontuação é a soma das peças que continuam abertas. Cada um joga uma rodada e vence a menor pontuação.",
        "Fechando todas as peças você fecha a caixa: 0 pontos e vitória imediata. A caixa longa tem peças de 1 a 12 para um jogo mais difícil.",
      ],
      tips: [
        "Feche primeiro as peças altas. Um 9 ou um 8 só sai com resultados grandes, enquanto as baixas se combinam de muitos jeitos.",
        "Quando puder escolher, deixe abertos números variados, para que mais jogadas seguintes encaixem.",
        "Com o 7, o 8 e o 9 fechados, jogue um dado só se todas as peças abertas forem 6 ou menos: totais pequenos encaixam muito mais.",
        "Conte o que sobra: uma rodada que termina em 4 vence uma que termina em 12, então cada peça conta mesmo sem fechar a caixa.",
        "Travou? Toque em Me ensina: o Hops mostra as melhores peças para o seu resultado e quantas vezes a próxima jogada ainda encaixa.",
      ],
      faq: [
        ["Como se joga Feche a Caixa?", "Jogue dois dados e feche peças abertas que somam o total, com uma peça ou várias. Continue jogando até nada encaixar. As peças abertas são os seus pontos e vence a menor pontuação."],
        ["Quando dá para jogar um dado só?", "No GameLake você pode jogar um dado quando o 7, o 8 e o 9 já estão fechados (e as peças acima deles na caixa longa). Antes disso, sempre se jogam dois."],
        ["O que significa fechar a caixa?", "Significa fechar todas as peças. Sua pontuação é 0 e você vence na hora, seja qual for a pontuação dos outros."],
        ["Qual é a melhor estratégia?", "Feche as peças mais altas que puder, deixe números variados abertos e passe para um dado quando só restarem peças pequenas. O Me ensina mostra a melhor jogada para cada resultado."],
        ["Dá para jogar com amigos?", "Sim. Passe o celular para 2 a 4 jogadores na mesma tela, ou escolha Online e mande um link. Você também pode jogar contra o Hops e os amigos ou uma rodada sozinho."],
      ],
    },
    morris: {
      intro:
        "Jogue Trilha grátis online, o jogo do moinho, um dos jogos de tabuleiro mais antigos do mundo. Coloque suas nove peças, mova-as pelas linhas e alinhe três para formar uma trilha e tirar uma peça do adversário. Toque em Jogar para achar um adversário, jogue com um amigo no mesmo aparelho ou mande seu código para jogar online.",
      howTo: [
        "O tabuleiro tem 24 pontos em três quadrados ligados por quatro linhas. Você joga com as brancas e começa; cada lado tem 9 peças.",
        "Primeiro, cada um coloca uma peça por vez em qualquer ponto livre até as 18 estarem no tabuleiro.",
        "Depois, cada um desliza uma das suas peças por uma linha até o ponto livre ao lado.",
        "Três peças suas em linha formam uma trilha: toque numa peça do adversário para tirá-la. Peças numa trilha não podem ser tiradas, a não ser que todas estejam.",
        "Quando um lado fica com três peças, pode voar para qualquer ponto livre (desligue Voar na tela inicial). Você vence quando o adversário fica com duas peças ou sem jogada.",
      ],
      tips: [
        "Na colocação, ocupe os pontos onde as linhas se cruzam (o meio de cada lado): eles têm quatro vizinhos, os cantos só dois.",
        "Não corra para formar trilha na colocação. Uma peça que corta as duas em linha do Hops costuma valer mais.",
        "Monte uma trilha dupla: uma peça que vai e volta entre duas trilhas tira uma peça a cada jogada.",
        "Mantenha suas peças com espaço para mexer. Quem não tem jogada perde, mesmo com muitas peças.",
        "Travou? Toque em Me ensina: o Hops mostra uma boa jogada e explica por quê, como cortar uma trilha ou preparar outra.",
      ],
      faq: [
        ["Como se ganha na Trilha?", "Deixe o adversário com só duas peças ou sem nenhuma jogada. Cada trilha que você fecha tira uma peça dele."],
        ["O que é uma trilha?", "Três peças da mesma cor em linha. Ao fechá-la você tira uma peça do adversário, mas não uma que esteja numa trilha, a não ser que todas estejam."],
        ["O que é voar?", "Quando um lado tem só três peças, pode mover uma para qualquer ponto livre em vez de seguir as linhas. Desligue Voar na tela inicial para jogar sem essa regra."],
        ["Pode dar empate?", "Sim. Uma posição que se repete três vezes, ou 50 jogadas seguidas sem trilha, é empate."],
        ["Dá para jogar com um amigo?", "Sim. Escolha Mesmo aparelho para jogar num celular ou computador, ou mande seu código da tela inicial para jogar online."],
      ],
    },    truco: {
      intro:
        "Jogue truco grátis online, o jogo de cartas e blefe da Argentina e do Uruguai. A cada mão você recebe três cartas do baralho espanhol: ganhe duas das três rodadas, peça envido pelo seu melhor par de um naipe e peça truco para subir o valor da mão. Jogue contra o Hops no Fácil, Médio ou Difícil, ou com um amigo online.",
      howTo: [
        "O truco usa o baralho espanhol de 40 cartas: espadas, paus, ouros e copas, de 1 a 7 e de 10 a 12. Cada jogador recebe três cartas.",
        "As cartas têm uma ordem especial. Da maior para a menor: ás de espadas, ás de paus, 7 de espadas, 7 de ouros, os 3, os 2, os ases de ouros e copas, os 12, os 11, os 10, os outros 7, os 6, os 5 e os 4.",
        "Cada um joga uma carta por rodada e a mais alta vence. Quem ganha duas das três rodadas leva a mão. Cartas iguais empatam e a rodada seguinte decide.",
        "Na primeira rodada, antes de jogar sua carta, você pode pedir envido: vence o envido mais alto. Seu envido é 20 mais suas duas melhores cartas de um naipe (10, 11 e 12 valem 0), ou sua carta mais alta se não tiver duas do mesmo naipe.",
        "Na sua vez você pode pedir truco: a mão passa a valer 2. O outro responde quero, não quero (você ganha 1 e a mão acaba) ou sobe para retruco (3); você pode subir para vale quatro (4). Vence quem chegar primeiro a 15 ou 30.",
      ],
      tips: [
        "Conte seu envido assim que receber as cartas: com 27 ou mais vale pedir, com 30 ou mais é forte.",
        "O envido vem primeiro: se pedirem truco na primeira rodada, você ainda pode responder com envido e o truco espera.",
        "Comece a primeira rodada com uma carta média. Guardar a melhor para a segunda rodada costuma ganhar a mão.",
        "Um não quero custa só o que a mão valia antes do pedido: recuse uma subida grande se suas cartas estiverem fracas.",
        "Travou? Toque em Me ensina: o Hops escolhe uma carta ou um pedido e explica o porquê.",
      ],
      faq: [
        ["Qual é a carta mais alta do truco?", "O ás de espadas, depois o ás de paus, o 7 de espadas e o 7 de ouros. Em seguida vêm todos os 3 e todos os 2."],
        ["Como se conta o envido?", "Duas cartas do mesmo naipe valem 20 mais seus números, com 10, 11 e 12 valendo zero, então o máximo é 33 (o 7 e o 6 de um naipe). Sem duas cartas do mesmo naipe, seu envido é sua carta mais alta."],
        ["E se uma rodada empatar?", "Se a primeira rodada empatar, a segunda decide a mão. Se você ganhar a primeira e empatar a segunda, a mão é sua. Se todas empatarem, vence quem começou a mão."],
        ["O que significam quero e não quero?", "Quero aceita o pedido e ele é jogado. Não quero recusa: quem pediu ganha o que a mão ou o envido valia antes do pedido, e um truco recusado encerra a mão."],
        ["Posso jogar truco com um amigo?", "Sim. Escolha Online e envie o link para um amigo; o anfitrião escolhe partida até 15 ou até 30 pontos."],
      ],
    },

    yatzy: {
      intro:
        "Jogue Yatzy grátis online, o clássico jogo de cinco dados: jogue até três vezes por vez, guarde os dados que quiser e preencha as 13 casas da sua cartela, dos Uns ao Yatzy, cinco iguais que valem 50 pontos. Vença o Hops, no Fácil, Médio ou Difícil, passe o celular entre 2 e 4 jogadores, jogue online com amigos ou tente o Diário, com os mesmos dados para todos.",
      howTo: [
        "Escolha Fácil, Médio ou Difícil para jogar contra 1 a 3 bots, ou Amigos para passar um só aparelho entre 2 e 4 jogadores. Escolha o número de jogadores, a cartela (Clássica ou Escandinava) e toque em Começar.",
        "Toque em Jogar para lançar cinco dados. Toque nos dados que quer guardar (eles sobem e mostram Guardado) e jogue os outros de novo. Você pode jogar até três vezes por vez; os pontinhos do botão mostram quantas jogadas restam.",
        "Depois de cada jogada, as casas livres da cartela mostram quanto aqueles dados valeriam ali. Toque numa casa para marcar. Cada casa é usada uma vez só, então às vezes é preciso marcar 0: toque duas vezes para riscar.",
        "Em cima: de Uns a Seis somam os dados daquele número. Com 63 ou mais (três de cada) você ganha um bônus de 35. Embaixo: Trinca e Quadra (soma dos cinco dados), Full house 25, Sequência baixa (quatro seguidos) 30, Sequência alta (cinco seguidos) 40, Yatzy 50 e Chance (qualquer jogada, soma de tudo).",
        "Cada Yatzy extra depois de um 50 vale +100 e funciona como coringa. Quando as 13 casas estão cheias, vence o maior total. As abas no topo mostram o total de cada um; toque numa para ver a cartela daquele jogador.",
      ],
      tips: [
        "Busque três de cada número em cima: isso soma exatamente 63 e garante o bônus. Uma quadra de cincos ou seis em cima compensa uma casa fraca.",
        "Não corra atrás de sequência a partir de um par: guarde 3-4-5 ou 2-3-4-5, mas com um par e três dados soltos, o par costuma ser melhor.",
        "Use a Chance como rede de segurança para uma jogada alta que não cabe em lugar nenhum, não cedo para um total pequeno.",
        "Se a vez der errado, risque uma casa que vale pouco para você, como os Uns ou, no fim da partida, o Yatzy, e não uma que costuma render bem.",
        "A Sequência alta vale 40 e o Full house 25, não importa os números: marque assim que tirar.",
        "Ligue o Me ensina e o Hops diz quais dados guardar ou em que casa marcar, com o motivo numa linha. O Hops no Difícil joga por valor esperado e é um rival duro.",
        "Prefere as regras escandinavas? Escolha essa cartela antes de começar: ela traz Um par e Dois pares, só contam os dados iguais, as sequências são 1-2-3-4-5 (15) e 2-3-4-5-6 (20) e o bônus é 50.",
      ],
      faq: [
        ["Como se joga Yatzy?", "Na sua vez, jogue cinco dados até três vezes, guardando os que quiser entre as jogadas, e marque o resultado numa das 13 casas da cartela. Cada casa é usada uma vez; depois de 13 vezes a cartela está cheia e vence o maior total."],
        ["Como funciona a pontuação do Yatzy?", "De Uns a Seis somam os dados daquele número, com bônus de 35 a partir de 63. Trinca e Quadra somam os cinco dados, Full house 25, Sequência baixa 30, Sequência alta 40, Yatzy (cinco iguais) 50 e Chance a soma dos cinco."],
        ["O que é o bônus do Yatzy?", "Se as casas de Uns a Seis somarem 63 ou mais, você ganha 35 pontos extras (50 no Yatzy escandinavo). 63 é três de cada número."],
        ["O que acontece se eu tirar um segundo Yatzy?", "Se a sua casa de Yatzy já tem 50, cada Yatzy extra vale +100. Ele também é coringa: vai na sua casa de cima se estiver livre; se não, em qualquer casa de baixo, onde Full house e sequências valem o valor cheio."],
        ["Yatzy é o mesmo que Yahtzee?", "É o mesmo jogo de cinco dados com outro nome. A cartela clássica usa as 13 casas de sempre e a escandinava joga as regras nórdicas, com pares e sequências fixas."],
        ["Qual a chance de tirar um Yatzy?", "Com três jogadas e guardando o número que mais aparece, cerca de 4,6% das vezes terminam em cinco iguais. Numa única jogada é só 6 em 7.776, cerca de 0,08%."],
        ["Qual é a pontuação máxima?", "Sem Yatzys extras, 375 na cartela clássica e 374 na escandinava. Com os +100 de cada Yatzy extra, a clássica pode ir muito além."],
        ["Posso jogar Yatzy online com amigos?", "Sim. Escolha Online, depois Jogar com um amigo, escolha de 2 a 4 jogadores e envie o link. A mesa joga os dados por todos, então ninguém consegue trapacear, e o Hops ocupa as cadeiras vazias."],
      ],
    },
    okey: {
      intro:
        "Jogue Okey online grátis, o jogo de pedras turco jogado em todo café: 106 pedras e quatro jogadores. Você joga com o Hops, e os amigos dele da lagoa, Pip e Shelly. Compre uma pedra, descarte outra e seja o primeiro a arrumar suas 14 pedras em sequências e trincas, ou em sete pares. O okey é coringa, e o indicador mostra qual pedra ele é. Escolha Fácil, Médio ou Difícil, ou jogue Okey online com amigos, até quatro pessoas por mesa.",
      howTo: [
        "São 106 pedras: os números de 1 a 13 em vermelho, amarelo, azul e preto, duas de cada, mais dois falsos coringas. Depois da distribuição uma pedra fica virada para cima: o indicador.",
        "O okey é a pedra seguinte ao indicador na mesma cor (depois do 13 vem o 1). Os dois okeys são coringas e valem por qualquer pedra; os falsos coringas valem pelo número e pela cor do próprio okey. O centro da mesa mostra o okey com uma borda dourada.",
        "Quem começa recebe 15 pedras e descarta uma; os outros têm 14. O jogo segue para a direita. Na sua vez, pegue a pedra de cima do monte do centro ou a que o jogador da sua esquerda acabou de descartar, e depois descarte uma pedra no seu canto.",
        "Arrume o seu suporte. Uma sequência são 3 ou mais pedras da mesma cor em ordem (o 1 pode vir depois do 13, como em 12-13-1); uma trinca são 3 ou 4 pedras do mesmo número em cores diferentes. Arraste as pedras para movê-las ou toque em Sequências, Trincas ou Pares para ordenar.",
        "Quando 14 pedras formarem jogos, ou sete pares, toque em Bater: sua 15ª pedra vai para o centro e a mão é sua. Todos os outros perdem 2 pontos; 4 se você bater descartando o okey ou com sete pares, e 8 com as duas coisas.",
        "Na sua primeira vez, se você tiver o gêmeo do indicador, toque em Mostrar e todos os outros perdem 1 ponto. Todos começam com 20 pontos (10 numa partida curta); quando alguém chega a 0, vence a maior pontuação.",
      ],
      tips: [
        "Primeiro descubra o okey: olhe o indicador, conte um a mais na mesma cor e guarde os dois okeys. Descartar um é dar um coringa de graça ao jogador da sua direita.",
        "Prefira duplas que crescem dos dois lados (um 5-6 vermelho espera um 4 ou um 7) a buracos (um 5-7 vermelho precisa exatamente do 6).",
        "Fique de olho na pedra à sua esquerda: pegá-la mostra a todos o que você está juntando, então pegue quando ela completar um jogo ou encaixar numa boa dupla.",
        "Não alimente o jogador da sua direita. Se ele pegou um 8 azul antes, pense duas vezes antes de descartar um 7 ou 9 azul, ou outro 8.",
        "Conte o que já saiu. Se as duas cópias de uma pedra estão nos cantos, o jogo que espera por ela está morto: desfaça-o primeiro.",
        "Com cinco pares ou mais logo no começo, ir de sete pares costuma ser mais rápido, e custa 4 pontos a todos.",
        "Guarde o okey para o final: bater descartando o okey dobra a sua vitória.",
        "Aprendendo? Toque em Me ensina: o Hops aponta a pedra para pegar ou descartar, ou avisa que você pode bater, e explica o motivo numa frase.",
      ],
      faq: [
        ["Como se joga Okey?", "Quatro jogadores recebem 14 pedras cada, e quem começa 15. Na sua vez você pega uma pedra do centro ou a que o vizinho da esquerda acabou de descartar, e descarta uma. O primeiro a arrumar 14 pedras em sequências e trincas, ou sete pares, coloca a 15ª pedra no centro e ganha a mão."],
        ["Qual é a pedra okey?", "O okey é a pedra seguinte ao indicador virado para cima, na mesma cor; depois do 13 vem o 1. As duas cópias são coringas. Os dois falsos coringas (sahte okey) assumem o número e a cor do próprio okey."],
        ["O 13 e o 1 podem ficar juntos numa sequência?", "Sim. O 1 pode vir depois do 13, então 11-12-13-1 é uma sequência. Mas não dá para dar a volta: 13-1-2 não vale."],
        ["Como funciona a pontuação do Okey?", "Na partida clássica por pontos todos começam com 20. Quando alguém bate, cada um dos outros perde 2. Bater descartando o okey, ou com sete pares, custa 4 a todos, e as duas coisas juntas 8. Mostrar o gêmeo do indicador na primeira vez custa 1 aos outros. Quando um jogador chega a 0, vence a maior pontuação."],
        ["O que é mostrar o indicador?", "Se você tem a outra cópia da pedra indicadora, pode mostrá-la na sua primeira vez e todos os outros perdem 1 ponto. Depois da primeira vez já não dá."],
        ["O que acontece se as pedras do centro acabarem?", "Se ninguém bater antes de a última pedra ser comprada e descartada, a mão termina sem vencedor e ninguém perde pontos."],
        ["Posso jogar Okey online com amigos?", "Sim. Escolha Online, depois Jogar com um amigo, escolha 2, 3 ou 4 jogadores e envie o link. Os amigos da lagoa do Hops ocupam os lugares vazios, então sempre há quatro suportes. Partida rápida encontra outro jogador para você."],
        ["Isto é o Okey 101?", "Não. Este é o Okey padrão, em que você bate com a mão completa. O Okey 101, em que se abre com jogos que somam 101 pontos, é outro jogo."],
      ],
    },
    okey101: {
      intro:
        "Jogue 101 Okey grátis online, o jogo turco de pedras em que você abre a mão na mesa: 106 pedras, quatro jogadores e uma corrida para baixar tudo. Você joga com Hops, a tartaruga, e seus amigos Pip e Shelly, sozinho ou em duplas (eşli), e ganha o menor total depois da última mão. Abra com sequências e trincas de 101 pontos, ou cinco pares, e continue acrescentando à mesa até esvaziar seu suporte. Escolha Fácil, Médio ou Difícil, ou jogue online com amigos, até quatro pessoas por mesa.",
      howTo: [
        "São 106 pedras: de 1 a 13 em vermelho, amarelo, azul e preto, duas de cada, e dois coringas falsos. Uma pedra é virada como indicador; a seguinte da mesma cor é o okey, e os dois okeys são coringas. Os coringas falsos valem como a pedra do okey.",
        "Quem começa recebe 22 pedras e joga sem comprar; os outros têm 21. Na sua vez compre do meio, ou pegue a pedra que o jogador à sua esquerda acabou de descartar, mas só se for usá-la na mesa nessa mesma rodada.",
        "Os jogos são sequências (três ou mais pedras seguidas da mesma cor; o 1 só vale embaixo, então 12-13-1 não conta), trincas (três ou quatro do mesmo número em cores diferentes) e pares (duas pedras iguais).",
        "Para abrir, baixe numa rodada sequências e trincas que somem 101 ou mais (some os números; o coringa vale a pedra que substitui), ou cinco pares. Toque nas pedras, toque em Baixar para pôr cada jogo na sua bandeja e toque em Abrir quando ela mostrar 101.",
        "Depois de abrir você pode baixar mais jogos do seu tipo e acrescentar pedras a qualquer sequência ou trinca da mesa: toque numa pedra e depois no jogo que brilha. Ninguém acrescenta a pares, e um coringa na mesa fica onde está.",
        "Termine cada rodada descartando uma pedra. Descartar um coringa, ou uma pedra que encaixa na mesa, custa 101 pontos. Baixe todas as pedras menos uma e descarte a última para vencer a mão: −101 para você, e os outros somam o que sobrou (202 se não abriram). Bater com o okey ou depois de abrir com pares dobra tudo; baixar tudo numa rodada (elden) vale −202.",
      ],
      tips: [
        "Conte antes de abrir: o botão Jogos arruma suas melhores sequências e trincas para você ver quanto falta para 101.",
        "Pedras altas abrem mais rápido: uma trinca de 13 vale 39 sozinha. Mas pedras altas que sobram na mão são as que mais custam quando alguém bate.",
        "Guarde o okey para a abertura: ele junta duas metades de uma sequência, e um coringa que sobra na mão custa 101.",
        "Antes de descartar, olhe a mesa: uma pedra que encaixa em qualquer sequência ou trinca é um erro de 101 pontos. O jogo avisa e pergunta de novo.",
        "Fique de olho na pedra à sua esquerda. Só dá para pegá-la se você usar na hora, então o melhor momento é quando ela completa sua abertura.",
        "Abrir com pares é uma aposta: se você bater, dobra os pontos de todos, mas o que sobrar na sua mão também conta em dobro.",
        "Em duplas, ajude seu time: não descarte para o adversário à sua direita o que os jogos dele precisam.",
        "Aprendendo? Toque em Me ensine: Hops mostra a pedra a pegar, o jogo a baixar ou a pedra a descartar, e enche sua bandeja quando você pode abrir.",
      ],
      faq: [
        ["Como se joga 101 Okey?", "Cada jogador tem 21 pedras (quem começa, 22). Na sua vez você compra, baixa jogos se puder e descarta uma pedra. Você abre baixando numa rodada sequências e trincas de pelo menos 101 pontos, ou cinco pares; depois pode acrescentar à mesa. Quem baixa tudo menos a pedra que descarta vence a mão, e o menor total vence a partida."],
        ["Quantos pontos são precisos para abrir no 101?", "101 pontos em sequências e trincas baixadas na mesma rodada, contando o número de cada pedra; o coringa vale a pedra que substitui. Também dá para abrir com cinco pares."],
        ["Como funciona a pontuação do 101 Okey?", "Quem vence a mão marca −101. Os outros somam os números que sobraram, ou 202 se não abriram. Bater descartando o okey, ou depois de abrir com pares, dobra os pontos; as duas coisas juntas multiplicam por quatro. Descartar um coringa ou uma pedra que encaixa na mesa soma 101 de multa."],
        ["O que acontece quando o meio acaba?", "A mão termina sem vencedor: cada um soma as pedras que sobraram (em dobro se abriu com pares), e 202 se não abriu."],
        ["O 13 e o 1 podem ficar juntos numa sequência?", "Não. No 101 Okey o 1 só vale embaixo: 1-2-3 é sequência, 12-13-1 não."],
        ["O que é o 101 em duplas (eşli)?", "Você e Pip jogam contra Hops e Shelly, sentados frente a frente. Cada um pontua normalmente, o parceiro de quem bateu marca 0 naquela mão e vence a dupla com o menor total."],
        ["Posso jogar 101 Okey online com amigos?", "Sim. Escolha Online e depois Jogar com um amigo, escolha de 2 a 4 jogadores, individual ou duplas e 3, 5 ou 11 mãos, e envie o link. Os amigos do Hops ocupam os lugares vazios, então sempre há quatro suportes."],
        ["É a mesma coisa que Okey?", "Não. No Okey comum você bate arrumando 14 pedras no suporte. No 101 você baixa seus jogos na mesa, precisa de 101 pontos para abrir e pontua pelo que sobra: ganha o menor total."],
      ],
    },
    golf: {
      intro:
        "Jogue Paciência Golfe grátis online: 35 cartas viradas para cima formam sete colunas, e você as limpa passando cartas para o monte uma acima ou uma abaixo, seja qual for o naipe. Joga-se em nove buracos como no golfe de verdade: cada buraco conta as cartas que sobram, então menos é melhor. Toda mão aqui foi verificada por um solucionador e pode ser limpa. Escolha Fácil, Médio ou Difícil ou jogue o buraco do dia.",
      howTo: [
        "A carta de baixo de cada coluna está livre. Passe-a para o monte se ela for uma acima ou uma abaixo da carta do topo: um 7 vai sobre um 6 ou um 8. O naipe não importa.",
        "Toque numa carta livre para movê-la, ou arraste-a para o monte. No Fácil, as cartas que encaixam se acendem.",
        "Quando nada encaixa, toque no monte de compra para virar uma carta nova no monte. A etiqueta mostra quantas cartas ainda restam para comprar.",
        "Os reis dependem do nível: no Fácil o rei e o ás são vizinhos (Q–K–A–2), no Médio uma dama pode ir sobre um rei mas nada dá a volta, e no Difícil nada vai sobre um rei.",
        "O buraco termina quando as colunas ficam vazias, ou quando a compra acaba e nada encaixa. Ele conta as cartas que sobraram nas colunas; se tirar todas, cada carta de compra não usada vale menos um.",
        "Uma volta tem nove buracos, cada um com par 3, 4 ou 5. Seu cartão marca birdies com um círculo e bogeys com um quadrado. Termine no par ou abaixo para vencer a volta.",
      ],
      tips: [
        "Quando duas cartas encaixam, jogue a que começa a sequência mais longa. Um 6 que deixa jogar 5, 4 e 3 vale mais que um 6 que não leva a nada.",
        "Comece pelas colunas altas. Uma coluna de cinco esconde quatro cartas que você ainda não alcança; as curtas se resolvem rápido depois.",
        "Conte o que já saiu: há quatro cartas de cada valor. Se três 8 já estão no monte, um 7 ou 9 esperando um 8 pode precisar de outra saída.",
        "Use a compra com calma: depois de limpar as colunas, cada carta de compra que você não precisou tira mais uma tacada do placar.",
        "No Difícil, um rei no monte encerra a sequência: jogue os reis quando nada mais encaixar.",
        "Travou? Toque em Me ensina: o Hops pergunta ao solucionador a jogada que mantém a mesa limpável, destaca a carta e explica o porquê numa frase.",
      ],
      faq: [
        ["Como se joga Paciência Golfe?", "Passe a carta de baixo de qualquer uma das sete colunas para o monte quando ela for uma acima ou uma abaixo da carta do topo, seja qual for o naipe. Quando nada encaixa, compre uma carta nova. Limpe as 35 cartas para a melhor pontuação do buraco."],
        ["Como funciona a pontuação da Paciência Golfe?", "Como no golfe, menos é melhor. Um buraco conta as cartas que sobram nas colunas; se tirar todas, cada carta de compra não usada vale menos um. Uma volta tem nove buracos, cada um com par 3, 4 ou 5."],
        ["Dá para jogar um rei sobre um ás na Paciência Golfe?", "No Fácil, sim: o rei e o ás são vizinhos, então K sobre A e A sobre K encaixam. No Médio não são, mas uma dama pode ir sobre um rei. No Difícil nada vai sobre um rei, a regra tradicional mais rígida."],
        ["Toda partida de Paciência Golfe pode ser vencida?", "Não. Com as regras rígidas, menos da metade das mãos aleatórias pode ser limpa. Toda mão no GameLake foi verificada por um solucionador com as regras do seu nível, então todas têm solução."],
        ["O que é o buraco do dia?", "Todo mundo recebe a mesma mão a cada dia, com as regras do Médio e o seu próprio par. Limpe-a para manter sua sequência diária e comparar sua pontuação com os amigos."],
        ["A Paciência Golfe é grátis?", "Sim. Jogue grátis no navegador do celular, tablet ou computador, sem download e sem cadastro."],
      ],
    },
    tripeaks: {
      intro:
        "Jogue Paciência TriPeaks grátis online: 28 cartas formam três picos sobrepostos, e você os limpa jogando cartas uma acima ou uma abaixo da carta do monte, seja qual for o naipe. Sequências longas valem cada vez mais e cada cume dá bônus. Toda mão aqui foi verificada por um solucionador e tem solução. Escolha Fácil, Médio ou Difícil ou jogue a mão do dia.",
      howTo: [
        "A fileira de baixo, com dez cartas, começa virada para cima. Uma carta pode ser jogada quando nada a cobre: toque nela ou arraste-a para o monte.",
        "Ela precisa ser uma acima ou uma abaixo da carta do topo do monte: um 9 vai sobre um 8 ou um 10. O naipe não importa. No Fácil e no Médio o rei e o ás são vizinhos (Q–K–A–2); no Difícil não.",
        "Uma carta virada para baixo vira assim que as duas cartas que a cobrem saem.",
        "Quando nada encaixa, toque no monte de compra para virar uma carta nova no monte. A etiqueta mostra quantas cartas ainda restam para comprar.",
        "Cada carta de uma sequência vale 10 pontos a mais que a anterior, então sequências longas rendem muito; comprar uma carta começa uma sequência nova. Cada cume soma um bônus e as cartas de compra não usadas contam quando você vence.",
        "Limpe os três picos para vencer. Se a compra acabar e nada encaixar, desfaça algumas jogadas ou jogue a mão de novo.",
      ],
      tips: [
        "Jogue primeiro as cartas que viram cartas fechadas: cada carta nova é mais uma chance de continuar a sequência.",
        "Antes de começar uma sequência, procure o caminho mais longo: 7, 8, 9 e 10 vale muito mais que parar no 8.",
        "Quando duas cartas encaixam, guarde a que serve melhor de ponte depois, principalmente se for a última do seu valor na mesa.",
        "Trabalhe nos três picos. Um pico deixado de lado mantém suas cartas fechadas até o fim.",
        "Compre só quando nada útil encaixar: cada carta de compra que você não precisar vale pontos quando vencer.",
        "Travou? Toque em Me ensina: o Hops pergunta ao solucionador uma jogada que mantém a mão vencível, destaca a carta e explica o porquê numa frase, sem revelar nenhuma carta fechada.",
      ],
      faq: [
        ["Como se joga Paciência TriPeaks?", "Jogue no monte qualquer carta virada para cima e descoberta que seja uma acima ou uma abaixo da carta do topo, seja qual for o naipe. As cartas viram quando ficam livres. Quando nada encaixa, compre uma carta. Limpe os três picos para vencer."],
        ["Um rei pode ir sobre um ás no TriPeaks?", "No Fácil e no Médio, sim: os valores dão a volta, então um rei vai sobre um ás ou uma dama, e um ás sobre um rei ou um 2. No Difícil não dão a volta."],
        ["Como funciona a pontuação no TriPeaks?", "Cada carta de uma sequência vale 10 a mais que a anterior (10, 20, 30…), então sequências longas compensam; comprar começa uma sequência nova. Cada cume dá 150 de bônus, o último 500, e cada carta de compra que sobrar ao vencer soma 25. Terminar rápido dá um extra, e o Médio e a mão do dia dobram o total; o Difícil triplica."],
        ["Toda partida de TriPeaks pode ser vencida?", "Nem toda mão aleatória, mas a maioria sim, se você souber onde está cada carta. Toda mão no GameLake foi verificada por um solucionador com as regras do seu nível, então todas têm solução."],
        ["O que é o TriPeaks do dia?", "Todo mundo recebe a mesma mão a cada dia, com as regras do Médio. Limpe-a para manter sua sequência diária e comparar sua pontuação com os amigos."],
        ["A Paciência TriPeaks é grátis?", "Sim. Jogue grátis no navegador do celular, tablet ou computador, sem download e sem cadastro."],
      ],
    },
    backgammon: {
      intro:
        "Jogue gamão grátis online num tabuleiro de madeira. Role os dados, leve suas 15 pedras pelo tabuleiro, bata nas pedras soltas do adversário e retire todas as suas primeiro. Jogue partidas até 1, 3 ou 5 pontos contra o Hops no fácil, médio ou difícil, com ou sem o dado de dobra, ou contra um amigo na mesma tela ou online.",
      howTo: [
        "Você joga com as pedras verdes e leva todas para a sua casa, embaixo à direita, da casa 24 até a casa 1. O Hops joga com as pedras de madeira no sentido contrário.",
        "No começo, cada um rola um dado. O dado maior começa e joga os dois números. Depois disso, seus dados são rolados sozinhos no início de cada vez.",
        "Toque numa pedra e depois numa casa iluminada, ou arraste. Cada dado move uma pedra esse número de casas, e os dois dados podem mover a mesma pedra. Duplas valem quatro jogadas. Você deve usar os dois dados se puder, ou o maior se só um puder ser jogado.",
        "Você pode parar numa casa vazia, numa casa com suas pedras ou numa casa com uma única pedra adversária (pedra solta). Parar nela é bater: a pedra vai para a barra e precisa entrar de novo pela casa do adversário antes que outra pedra se mova. Duas ou mais pedras numa casa a fecham.",
        "Desfazer volta um lance; toque em Pronto ao terminar a vez. Quando todas as suas pedras estiverem em casa, retire-as para a bandeja à direita. Quem retirar primeiro as 15 vence o jogo.",
        "Uma vitória vale 1 ponto, um gamão (o perdedor não retirou nenhuma pedra) 2, e um backgammon (ele ainda tem pedra na barra ou na casa do vencedor) 3. Com o dado de dobra ligado, você pode dobrar antes de rolar: o adversário aceita e joga valendo o dobro, ou desiste e perde o jogo pelo valor atual.",
      ],
      tips: [
        "Feche casas, principalmente as suas casas 5, 4 e 7 (ao lado da barra). Duas pedras juntas não podem ser batidas e bloqueiam o caminho do Hops.",
        "Evite deixar pedras soltas a seis casas ou menos das pedras do Hops: mais ou menos uma rolagem em cada três acerta. Mais longe o risco é bem menor.",
        "Monte um bloqueio. Seis casas seguidas prendem de vez uma pedra atrás delas, e quatro ou cinco já dificultam muito a fuga.",
        "Tire cedo as pedras de trás, ou faça uma âncora na casa 5 ou 4 do Hops para que elas sempre tenham um lugar seguro.",
        "Olhe a contagem de pips na bandeja. Bem na frente na corrida? Pare de brigar e corra para casa. Atrás? Segure sua âncora e espere uma pedra solta.",
        "Perdendo e com risco de gamão? Corra para retirar pelo menos uma pedra: com uma só retirada você já não perde em dobro.",
        "Dobre quando estiver claramente na frente mas o jogo ainda não estiver ganho. Aceite uma dobra se ainda for vencer mais ou menos um jogo em cada quatro.",
        "Travou? Toque em Me ensina: o Hops ilumina o melhor lance para sua rolagem e explica em uma linha, e também diz quando dobrar, aceitar ou desistir. Partidas com ajuda contam como treino.",
      ],
      faq: [
        ["Como se joga gamão?", "Cada jogador tem 15 pedras e as move pelo tabuleiro conforme dois dados, em direção à sua casa. Você não pode parar numa casa com duas ou mais pedras adversárias, e se parar numa com uma só, manda essa pedra para a barra. Com todas as pedras em casa, você começa a retirá-las. Vence quem retirar as 15 primeiro."],
        ["Como ganhar no gamão?", "Feche casas para bloquear o adversário, bata nas pedras soltas dele quando for seguro, não deixe as suas ao alcance e corra para casa quando estiver na frente na contagem de pips. Um bloqueio de várias casas seguidas pode prender as pedras do adversário até o fim."],
        ["O que é gamão e backgammon na contagem de pontos?", "Se você retirar todas as suas pedras antes de o adversário retirar alguma, ganha um gamão, que vale 2 pontos. Se ele ainda tiver pedra na barra ou na sua casa, é um backgammon, que vale 3. O dado de dobra multiplica esses valores."],
        ["Como funciona o dado de dobra?", "Antes de rolar, quem pode usar o dado de dobra pode dobrar a aposta. O adversário aceita, joga valendo o dobro e fica com o dado (só ele pode dobrar depois), ou desiste e perde o jogo pelo valor atual. Numa partida, o jogo logo depois de alguém ficar a um ponto da vitória é o jogo Crawford, sem dobras."],
        ["E se eu não puder mover?", "Se nenhuma pedra puder andar com sua rolagem, a vez passa. Se só um dos números puder ser jogado, você joga esse, e se qualquer um dos dois pudesse ser jogado mas não ambos, deve jogar o maior. O jogo só deixa você fazer os lances permitidos."],
        ["Posso jogar gamão online com um amigo?", "Sim. Escolha Online, depois Jogar com um amigo, e mande o link. Online se joga uma partida até 3 pontos com o dado de dobra; a mesa rola os dados e confere cada lance. Você tem 60 segundos por vez. A partida rápida encontra outro jogador, e se ninguém aparecer em 20 segundos o Hops ocupa o lugar."],
        ["Quão forte é o Hops?", "No fácil o Hops joga solto e erra bastante, ótimo para começar. No médio ele avalia todos os lances possíveis da rolagem, e no difícil também olha como você poderia responder a cada um."],
        ["O gamão é grátis?", "Sim. Jogue grátis no navegador do celular, tablet ou computador, sem download e sem cadastro."],
      ],
    },
    dotsandboxes: {
      intro:
        "Jogue o Jogo dos Pontinhos grátis online contra o Hops, ou passe o celular para 2 a 4 jogadores. Na sua vez, trace uma linha entre dois pontos; quem fecha o quarto lado de um quadrado fica com ele e joga de novo. Escolha um tabuleiro pequeno, médio ou grande, ou jogue online com amigos: mande um link e eles entram de qualquer celular ou computador.",
      howTo: [
        "Escolha Fácil, Médio ou Difícil para jogar contra o Hops (os amigos dele entram com 3 ou 4 jogadores), ou Amigos para jogar num só aparelho. Escolha um tabuleiro de 3×3, 5×5 ou 7×7 quadrados e toque em Começar.",
        "Na sua vez, trace uma linha entre dois pontos vizinhos: toque no espaço entre eles ou arraste de um ponto ao outro.",
        "Fechou o quarto lado de um quadrado? Ele é seu: fica com a sua cor e você joga de novo.",
        "Sua vez termina com uma linha que não fecha nenhum quadrado. Uma linha que deixa um quadrado com três lados entrega esse quadrado ao próximo jogador.",
        "Quando todos os quadrados forem fechados, vence quem tiver mais.",
      ],
      tips: [
        "No começo, nunca trace o terceiro lado de um quadrado: o próximo jogador simplesmente o pega.",
        "Mais cedo ou mais tarde toda linha entrega quadrados. Aí entregue primeiro a corrente mais curta.",
        "Entregue uma corrente de dois quadrados pela linha do meio, assim ninguém pode devolvê-la para você.",
        "A jogada dupla: quando o rival abre uma corrente longa, pegue todos os quadrados menos os dois últimos e deixe os dois com uma linha entre eles. O rival fica com eles, mas depois tem que abrir a próxima corrente para você.",
        "Regra da corrente longa (dois jogadores): nos três tabuleiros daqui (com número par de pontos), quem começou quer um número par de correntes longas (3 quadrados ou mais), e o outro, um número ímpar. Lute por isso enquanto houver linhas seguras.",
        "Manter o controle de um ciclo custa o dobro: quatro quadrados em vez de dois.",
        "Travou? Toque em Me ensina e o Hops mostra uma boa linha e explica por quê, como \"Esta linha não entrega nada\".",
        "Para jogar online com amigos, abra a aba Online, escolha Jogar com um amigo, escolha 2, 3 ou 4 jogadores e mande o link. Online o tabuleiro é de 5×5, com 30 segundos por linha.",
      ],
      faq: [
        ["Como se joga o Jogo dos Pontinhos?", "Começa com uma grade de pontos. Cada jogador, na sua vez, traça uma linha entre dois pontos vizinhos. Quem traça o quarto lado de um quadrado fica com ele e joga de novo. Quando todos os quadrados forem fechados, vence quem tiver mais."],
        ["Quem fecha um quadrado joga de novo?", "Sim. Fechou um quadrado (ou dois de uma vez), tem que traçar outra linha. Sua vez termina com a primeira linha que não fecha nenhum quadrado."],
        ["Qual a melhor estratégia para ganhar?", "Não entregue terceiros lados enquanto puder evitar. Quando toda linha entregar quadrados, dê primeiro as correntes mais curtas e fique com o controle das longas: de cada corrente que o rival abrir, pegue todos menos dois e devolva esses dois, para ele ter que abrir a próxima."],
        ["O que é a regra da corrente longa?", "Uma regra para dois jogadores que mostra quem vai ficar com as correntes longas. Numa grade com número par de pontos, como os três tabuleiros daqui, o primeiro jogador quer um número par de correntes longas (3 quadrados ou mais) e o segundo, um número ímpar."],
        ["O que é a jogada dupla?", "Quando você pega todos os quadrados de uma corrente menos os dois últimos e os deixa com uma linha entre eles, o rival fecha os dois com uma só linha. Depois ele tem que jogar de novo e quase sempre abre outra corrente para você."],
        ["Como esse jogo se chama em outros países?", "Em inglês é Dots and Boxes, em espanhol Timbiriche, em turco Kutu Kapmaca, em francês Pipopipette e em alemão Käsekästchen. O matemático francês Édouard Lucas o descreveu pela primeira vez em 1889."],
        ["O Hops joga bem?", "No Fácil ele joga relaxado e às vezes entrega quadrados. No Médio pega todo quadrado livre e evita terceiros lados. No Difícil conta correntes e ciclos, luta pelo controle com a regra da corrente longa e faz a jogada dupla no final."],
        ["Dá para jogar online com amigos?", "Sim. Escolha Online, depois Jogar com um amigo, escolha 2, 3 ou 4 jogadores e mande o link. O Hops e os amigos ocupam os lugares vazios. A Partida rápida encontra outro jogador. Não precisa de conta."],
        ["O Jogo dos Pontinhos é grátis?", "Sim. Jogue grátis no navegador do celular, tablet ou computador, sem download e sem cadastro. Se você sair no meio, o jogo fica salvo."],
      ],
    },
    cribbage: {
      intro:
        "Jogue cribbage grátis online contra o Hops, com um tabuleiro de pinos de verdade sobre o lago. Descarte duas cartas no crib, marque quinzes, pares e sequências a caminho do 31 e depois conte sua mão com a carta de corte enquanto o Hops canta em voz alta: quinze dois, quinze quatro. Vence quem chegar primeiro a 121. Escolha fácil, médio ou difícil, ou jogue online com um amigo.",
      howTo: [
        "Você e o Hops recebem 6 cartas cada um. Escolha 2 para descartar no crib, uma mão extra que pertence a quem dá as cartas. Quem dá as cartas muda a cada mão.",
        "Uma carta do baralho é virada: a carta de corte. Ela conta como quinta carta para as duas mãos e para o crib. Se for um valete, quem deu as cartas marca 2 (His Heels).",
        "Jogo das cartas: começando por quem não deu as cartas, vocês jogam uma carta por vez e o total vai somando. Chegar a 15 ou a 31 vale 2, um par 2, uma trinca 6, uma quadra 12 e uma sequência de três ou mais cartas 1 por carta.",
        "A contagem não pode passar de 31. Se você não puder jogar, é um Go e o outro continua; quem jogou por último marca 1 (2 se chegar a 31 exatos). Depois a contagem volta a 0, e a última carta de todas vale 1.",
        "A contagem das mãos: primeiro conta quem não deu as cartas, depois quem deu e por fim o crib, sempre com a carta de corte. Cada grupo de cartas que soma 15 vale 2, cada par 2, cada sequência 1 por carta, 4 cartas do mesmo naipe na mão 4 (5 com a de corte; o crib precisa das 5) e o valete do naipe da carta de corte 1 (His Nobs).",
        "Seu pino de trás salta à frente do outro tantos furos quantos pontos você marca. O primeiro a chegar a 121 vence na hora, mesmo no meio da mão. Se você vencer antes de o Hops chegar a 91, é um skunk; antes de 61, um skunk duplo.",
      ],
      tips: [
        "No seu próprio crib, descarte cartas que combinam: um 5, um par, duas cartas que somam 15 ou cartas próximas. No crib do Hops, descarte cartas distantes, como um rei e um 9, e nunca um 5 se puder evitar.",
        "Fique com as cartas que pontuam: cincos com cartas de 10, pares e sequências. As cartas de 10 são o 10, o valete, a dama e o rei, então um 5 faz 15 com muitas cartas de corte.",
        "Abra com uma carta menor que 5 quando puder: nada que o Hops jogar em seguida faz 15.",
        "Evite deixar a contagem em 5 ou 21: dezesseis cartas do baralho valem 10 e dariam ao Hops 15 ou 31.",
        "Pense duas vezes antes de fazer par com a carta do Hops: ele pode responder com uma trinca por 6.",
        "Guarde uma carta baixa para o fim da contagem: ela pode render o 31 ou o ponto do Go.",
        "Aprendendo? Toque em Me ensina: o Hops escolhe as duas melhores cartas para o crib, ou a melhor carta para jogar, e explica por quê. Partidas com ajuda contam como treino.",
        "Ligue o Rápido para turnos e contagens mais ágeis.",
      ],
      faq: [
        ["Como se joga cribbage?", "Cada jogador recebe 6 cartas e descarta 2 no crib de quem deu as cartas; depois uma carta de corte é virada. Em turnos, jogam-se cartas sem passar de 31, marcando pontos por quinzes, pares, sequências e pela última carta. Depois as duas mãos e o crib são contados com a carta de corte. Os pontos são marcados num tabuleiro, e vence quem chegar primeiro a 121."],
        ["Como se conta uma mão de cribbage?", "Cada grupo de cartas que soma 15 vale 2, cada par 2, cada sequência de três ou mais 1 por carta, 4 cartas do mesmo naipe na mão 4 (5 se a de corte também for) e o valete do naipe da carta de corte 1. Conta-se em voz alta: quinze dois, quinze quatro, um par seis…"],
        ["Qual é a maior mão do cribbage?", "29 pontos: três cincos e o valete do quarto naipe na mão, com o 5 desse naipe como carta de corte. São oito quinzes, uma quadra e His Nobs."],
        ["O que é um skunk no cribbage?", "Vencer antes de o adversário chegar a 91 pontos é um skunk, e antes de 61, um skunk duplo. As duas linhas aparecem no tabuleiro e o cartão final mostra quando acontece."],
        ["O que são His Heels e His Nobs?", "His Heels: se a carta de corte for um valete, quem deu as cartas marca 2 na hora. His Nobs: o valete do mesmo naipe da carta de corte, numa mão ou no crib, vale 1 na contagem."],
        ["O que significa Go no cribbage?", "Quando você não pode jogar sem passar de 31, diz Go. O outro jogador joga as cartas que puder, e quem jogar por último marca 1 (ou 2 se chegar a 31 exatos). Depois a contagem recomeça. O jogo diz Go por você."],
        ["Posso jogar cribbage online com um amigo?", "Sim. Escolha Online, depois Jogar com um amigo, e envie o link, ou use a Partida rápida. Cada jogo até 121 é uma rodada. A mesa embaralha e dá as cartas, esconde suas cartas até a contagem e confere cada jogada; você tem 30 segundos por vez. Se ninguém aparecer, o Hops ocupa o lugar."],
        ["O Hops joga bem?", "No fácil, o Hops fica com o que pontua na hora e joga sem muito cuidado. No médio ele pensa na carta de corte e evita dar pontos fáceis. No difícil ele calcula cada descarte com as 46 cartas de corte possíveis, crib incluído, e planeja as jogadas até o fim da mão."],
        ["O cribbage é grátis?", "Sim. Jogue grátis no navegador do celular, tablet ou computador, sem download e sem conta."],
      ],
    },
    burraco: {
      intro:
        "Jogue Buraco grátis contra o Hops: o jogo de cartas italiano estilo rummy para dois, com dois baralhos e quatro coringas. Baixe sequências e trincas, forme uma canastra de sete cartas, pegue o morto e bata primeiro. Escolha uma partida rápida até 1005 ou completa até 2005, e toque em Me ensina para o Hops mostrar a melhor jogada. Jogue um contra um, em duplas (dois contra dois, com Hops, Pip e Shelly nos outros lugares) ou online com amigos e outros jogadores.",
      howTo: [
        "Cada jogador recebe 13 cartas. Dois montes extras de 11, os mortos, esperam na mesa. Uma carta começa o descarte e o resto é o monte.",
        "Na sua vez compre uma carta do monte, ou pegue todo o descarte se a carta de cima encaixar em um jogo (ela deve ser usada na hora).",
        "Baixe jogos: 3 ou mais cartas do mesmo número, ou do mesmo naipe em sequência (o Ás pode ser baixo ou alto). Coringas e 2 são curingas, mas só um por jogo.",
        "Um jogo de 7 ou mais cartas é uma canastra: +200 pontos se não tiver curinga (limpa), +100 se tiver (suja). Você pode juntar cartas aos seus jogos a qualquer momento.",
        "Termine a vez descartando. Se esvaziar a mão pela primeira vez, pega o morto. Para bater de vez você precisa de uma canastra na mesa: ganha +100 e a mão é pontuada. Vence quem chegar primeiro à meta.",
      ],
      tips: [
        "Pegue o descarte quando for grande ou quando a carta de cima aumentar um jogo: todas aquelas cartas são material e pontos extras.",
        "Procure uma canastra limpa cedo: vale o dobro da suja, então guarde coringas e 2 para canastras que não consiga preencher de outro jeito.",
        "Não descarte cartas que podem ser juntadas a um jogo da mesa, e só jogue um curinga fora se for obrigado: o Hops leva o monte.",
        "Observe o que o Hops pega e descarta. Se ele vive pegando o descarte, enterre as cartas que combinam com os jogos dele.",
        "Pegue o morto logo. Se a mão acabar sem ele, você perde 100 pontos.",
        "As cartas que sobram na mão contam contra você, então baixe as altas (Ases, coringas) antes de a mão acabar.",
        "Aprendendo? Toque em Me ensina: o Hops mostra se compra ou pega o descarte, o que baixar e o que descartar, com o motivo em uma linha. Partidas com ajuda são treino e não contam como vitória.",
      ],
      faq: [
        ["Como se joga Buraco?", "Dois jogadores recebem 13 cartas de dois baralhos mais quatro coringas. A cada vez você compra (ou pega o descarte), baixa sequências e trincas e descarta. Jogos de 7 cartas são canastras e dão grandes bônus. Pegue o morto ao esvaziar a mão e bata com uma canastra na mesa. Cada mão é pontuada e vence quem chegar primeiro à meta."],
        ["O que é uma canastra?", "Um jogo de sete ou mais cartas. A canastra limpa não tem curinga e vale +200; a suja usa um coringa ou um 2 como substituto e vale +100. As cartas pontuam à parte."],
        ["O que é o morto?", "Um monte separado de 11 cartas para cada lado. Quando você esvazia a mão (baixando ou descartando), pega o morto e continua. Se terminar a mão sem pegá-lo, perde 100 pontos."],
        ["Posso pegar o descarte quando quiser?", "Na hora de comprar, se a carta de cima puder ser baixada na hora, juntada a um jogo seu ou combinada com duas cartas da mão. Você leva todo o monte e deve usar essa carta antes de acabar a vez."],
        ["Como se pontua o Buraco?", "Cada carta baixada vale: Ás 15, 2 20, coringa 30, de 8 a Rei 10, de 3 a 7 cinco. Some os bônus de canastra (+200 limpa, +100 suja), +100 por bater, e subtraia as cartas que sobraram e 100 se nunca pegou o morto."],
        ["Dá para jogar Buraco em duplas ou online?", "Sim. Escolha Duplas (2 contra 2) para a partida de quatro: você e Hops contra Pip e Shelly, 11 cartas cada, com jogos compartilhados e um morto por dupla. Toque em Online para jogar com um amigo ou outra pessoa em uma mesa de dois ou de quatro; o Hops ocupa os lugares vazios."],
      ],
    },
    scopa: {
      "intro": "Jogue Scopa grátis online contra o Hops: o jogo italiano de captura para dois jogadores, ou quatro em duplas (2 contra 2). Você joga uma carta por rodada com o baralho italiano de 40 cartas, leva as cartas da mesa de mesmo valor ou que somem o valor da sua e varre a mesa para fazer uma scopa (vassoura). Some pontos com mais cartas, mais ouros, o 7 de ouros e a melhor primiera, e chegue a 11 pontos para vencer. Escolha Fácil, Médio ou Difícil, aperte Me ensina para ganhar uma dica ou abra uma mesa online com um amigo.",
      "howTo": [
        "O baralho italiano tem 40 cartas em quatro naipes (ouros, copas, espadas, paus): Ás, 2 a 7, Valete (8), Cavalo (9) e Rei (10). Cada jogador recebe 3 cartas e 4 são colocadas viradas para cima na mesa.",
        "Na sua vez você joga uma carta. Se houver na mesa uma carta do mesmo valor, você é obrigado a levá-la (uma delas, se houver várias).",
        "Se não houver, você leva um conjunto de cartas da mesa cujos valores somem o da sua carta (você escolhe quais), por exemplo um 3 e um 4 com um 7. Se não der para levar nada, sua carta fica na mesa.",
        "Levar todas as cartas da mesa é uma scopa e vale um ponto (menos com a última carta da distribuição). Quando as duas mãos acabam, são dadas mais 3 cartas para cada um, até o monte acabar; quem levou por último também fica com as cartas que sobraram na mesa.",
        "Cada distribuição vale um ponto para quem tiver mais cartas, mais ouros, o 7 de ouros (o settebello) e a melhor primiera, mais um ponto por cada scopa. Quem chegar primeiro a 11 vence."
      ],
      "tips": [
        "Leve o 7 de ouros sempre que puder: ele vale um ponto sozinho, e os outros setes também ajudam na primiera.",
        "Não deixe 10 ou menos na mesa no total: uma só carta do valor certo pode varrer tudo e fazer uma scopa.",
        "Descarte cartas de valor baixo que não sejam ouros e guarde setes, seis e ouros para levar cartas.",
        "Quando der para levar de duas maneiras, fique com o conjunto que tem mais ouros e setes, não só mais cartas.",
        "Conte os setes e os ouros que já saíram: eles decidem a primiera e o ponto dos ouros.",
        "Está aprendendo? Aperte Me ensina: o Hops mostra a melhor captura e explica por quê. Partidas com ajuda são treino e não contam como vitória."
      ],
      "faq": [
        [
          "Como se joga Scopa?",
          "Cada jogador segura 3 cartas e 4 ficam na mesa. Você joga uma carta e leva uma carta da mesa do mesmo valor, ou cartas da mesa que somem o valor dela; se não der, ela fica na mesa. Limpar a mesa é uma scopa. Os pontos vão para quem tiver mais cartas, mais ouros, o 7 de ouros, a primiera e as scope; quem chegar a 11 vence."
        ],
        [
          "Quantas cartas cada jogador recebe na Scopa?",
          "3 cartas cada um, de um baralho italiano de 40 cartas, com 4 cartas viradas para cima na mesa. Quando as mãos acabam, são dadas mais 3 para cada um, até o baralho acabar."
        ],
        [
          "O que é uma scopa?",
          "É levar todas as cartas da mesa numa só jogada (scopa quer dizer vassoura ou varrida). Vale um ponto, exceto com a última carta da distribuição."
        ],
        [
          "O que é a primiera?",
          "É um ponto para o melhor conjunto de quatro cartas, uma de cada naipe: 7 = 21, 6 = 18, Ás = 16, 5 = 15, 4 = 14, 3 = 13, 2 = 12 e figuras = 10. Para disputar, você precisa de uma carta de cada naipe."
        ],
        [
          "Dá para jogar Scopa com 4 jogadores?",
          "Dá: 2 contra 2 em duplas, com seu parceiro sentado à sua frente. Você e seu parceiro somam as cartas e os pontos juntos."
        ]
      ]
    },
    tressette: {
      "intro": "Jogue Tressette grátis online contra o Hops: o clássico italiano de vazas sem trunfo, para dois jogadores ou quatro em duplas (2 contra 2). Cada um segura 10 cartas do baralho italiano de 40 cartas, a carta mais alta do naipe puxado ganha a vaza e o Três vence até o Ás. Com dois jogadores você compra do monte depois de cada vaza; quando ele acaba, e sempre com quatro, é obrigatório seguir o naipe. Ganhe vazas cheias de Ases, Três e Dois, guarde uma vaza garantida para a última e chegue a 21 pontos (ou 11 na partida curta). Escolha Fácil, Médio ou Difícil, aperte Me ensina para ganhar uma dica ou abra uma mesa online com um amigo.",
      "howTo": [
        "O baralho italiano tem 40 cartas em quatro naipes (ouros, copas, espadas, paus): Ás, 2 a 7, Valete, Cavalo e Rei. Cada jogador recebe 10 cartas; com dois jogadores, as outras 20 formam o monte.",
        "Você joga uma carta por rodada e a carta mais alta do naipe puxado ganha a vaza. A ordem é Três, Dois, Ás, Rei, Cavalo, Valete, 7, 6, 5, 4. Não há trunfo: uma carta de outro naipe nunca ganha.",
        "Quem ganha a vaza leva as cartas, compra primeiro do monte (com dois jogadores) e abre a próxima vaza. Enquanto houver monte você pode jogar qualquer carta; depois que ele acaba, e sempre com quatro jogadores, é obrigatório seguir o naipe se puder.",
        "Os pontos são contados em terços: Ás = 1 ponto; Três, Dois, Rei, Cavalo e Valete = ⅓ cada; a última vaza = 1 ponto. Cada lado descarta a fração no fim da distribuição, então cada distribuição vale 11 pontos no total.",
        "As distribuições continuam até um lado chegar a 21 pontos (11 na partida curta). Com quatro jogadores, joga-se 2 contra 2: os parceiros sentam frente a frente e somam seus pontos."
      ],
      "tips": [
        "Não abra com um Ás enquanto o Três e o Dois do naipe ainda estiverem em jogo: eles vão vencê-lo. Abra com ele quando for a melhor carta que sobrou.",
        "Guarde uma vaza certa para a última: ela vale um ponto inteiro.",
        "Seu parceiro está ganhando a vaza? Some a ela uma carta com pontos (um Ás, Três, Dois ou uma figura) e não gaste uma carta boa numa vaza que já é sua.",
        "Quando não der para ganhar a vaza, entregue sua carta mais fraca e guarde os Três, os Dois e os Ases para depois.",
        "Está aprendendo? Aperte Me ensina: o Hops mostra a melhor carta e explica por quê. Partidas com ajuda são treino e não contam como vitória."
      ],
      "faq": [
        [
          "Como se joga Tressette?",
          "Cada jogador segura 10 cartas do baralho italiano de 40 cartas. Você joga uma carta por rodada e a mais alta do naipe puxado ganha a vaza (Três, Dois, Ás, Rei, Cavalo, Valete, 7, 6, 5, 4). Os Ases valem 1 ponto, os Três, Dois e figuras ⅓ cada, a última vaza 1 ponto. Quem chegar primeiro a 21 vence."
        ],
        [
          "O Três é mesmo mais alto que o Ás na Tressette?",
          "Sim. A ordem é Três, Dois, Ás, Rei, Cavalo, Valete, 7, 6, 5, 4, então o Três é a carta mais forte e o Ás é só o terceiro, embora seja ele que vale um ponto inteiro."
        ],
        [
          "É obrigatório seguir o naipe na Tressette?",
          "Sim, depois que o monte acaba. Com dois jogadores você pode jogar qualquer carta enquanto houver cartas no monte; com quatro jogadores não há monte, então é obrigatório seguir o naipe desde a primeira vaza."
        ],
        [
          "Quantos pontos vale uma distribuição de Tressette?",
          "11: os quatro Ases (4), vinte cartas de ⅓ (6⅔) e a última vaza (1) somam 11⅔, e cada lado descarta a sua fração. A partida vai até 21, ou 11 na partida curta."
        ],
        [
          "Dá para jogar Tressette com 4 jogadores?",
          "Dá: 2 contra 2 em duplas, com você sentado de frente para o seu parceiro. Cada jogador tem 10 cartas e não há monte, então é preciso seguir o naipe sempre."
        ]
      ]
    },
    wordquad: {
      "intro": "Jogue Quarteto de Palavras grátis online: quatro palavras secretas de 5 letras ao mesmo tempo, um só teclado e 9 tentativas. Cada palavra que você digita vai para os quatro tabuleiros, e cada tabuleiro pinta o palpite conforme a sua própria resposta, então um bom palpite pode acender várias palavras de uma vez. Mude para 8 palavras e encare o grande desafio de 13 tentativas, volte todo dia para o Diário (as mesmas quatro palavras para todo mundo) e toque em Me ensina quando travar: o Hops escolhe o tabuleiro mais perto de ser resolvido e mostra uma palavra que serve.",
      "howTo": [
        "Digite qualquer palavra de 5 letras que exista e aperte Enter. Ela vai para os quatro tabuleiros ao mesmo tempo.",
        "Cada tabuleiro pinta o palpite conforme a sua palavra secreta: verde = letra certa no lugar certo, amarelo (com um pontinho) = está nessa palavra, mas em outro lugar, escuro = não está nessa palavra.",
        "Um tabuleiro fica resolvido quando você digita a palavra dele; ele para ali e os outros continuam.",
        "Resolva os quatro em até 9 tentativas para vencer. No modo de 8 palavras, você tem 13 tentativas para oito tabuleiros.",
        "O teclado mostra um quadradinho por tabuleiro, então você vê num relance o que cada letra fez em cada tabuleiro."
      ],
      "tips": [
        "Comece com duas ou três palavras de letras comuns e diferentes, como CARNE, VOLTS e PUDIM: juntas, elas testam quinze letras em todos os tabuleiros.",
        "Depois das palavras de abertura, termine primeiro o tabuleiro com menos palavras possíveis e use o que aprendeu ali nos outros.",
        "Não gaste as últimas tentativas em tabuleiros que você ainda não consegue resolver: faça cada palpite valer como resposta possível de algum tabuleiro.",
        "Fique de olho nos quadradinhos do teclado: uma letra escura em três tabuleiros e verde em um mostra exatamente onde ela entra.",
        "Aprendendo? Toque em Me ensina: o Hops diz em qual tabuleiro trabalhar e uma palavra que combina com todas as pistas. Partidas com ajuda também contam como vitória."
      ],
      "faq": [
        [
          "Como se joga Quarteto de Palavras?",
          "Digite uma palavra de 5 letras e aperte Enter. O palpite aparece nos quatro tabuleiros e cada um pinta conforme a sua palavra secreta. Descubra as quatro palavras em 9 tentativas para vencer."
        ],
        [
          "Quantas tentativas eu tenho?",
          "9 tentativas para quatro palavras e 13 tentativas para oito palavras. Um tabuleiro para assim que você o resolve."
        ],
        [
          "Tem desafio diário?",
          "Tem. O Diário são quatro palavras, as mesmas para todo mundo no seu idioma a cada dia, com sequência de dias no GameLake."
        ],
        [
          "O que o teclado mostra?",
          "Cada tecla tem um quadradinho por tabuleiro: verde, amarelo ou escuro conforme o que aquela letra fez naquele tabuleiro, e um quadradinho vazio quando o tabuleiro já foi resolvido."
        ],
        [
          "É parecido com Quordle e Octordle?",
          "É a mesma ideia de resolver várias palavras de 5 letras ao mesmo tempo com palpites compartilhados, com as listas de palavras do próprio GameLake em 8 idiomas e um desafio diário grátis."
        ]
      ]
    },
    flags: {
      "intro": "Jogue o Quiz de Bandeiras grátis online: diga de qual país é cada bandeira e vá subindo de fase. O Fácil usa as bandeiras dos países mais conhecidos com 4 opções, o Médio usa todos os 194 países com opções parecidas do mesmo continente, e no Difícil você digita o nome. Depois, encare o país do dia: adivinhe o país de hoje pelo contorno em 6 tentativas, vendo a distância, a direção e o quanto você chegou perto a cada palpite.",
      "howTo": [
        "Escolha Fácil, Médio ou Difícil. Aparece uma bandeira e você escolhe (ou digita) o país a que ela pertence.",
        "Cada fase tem 10 bandeiras: acerte 8 para passar e desbloquear a próxima, com bandeiras menos conhecidas conforme você avança. Três erros encerram a fase.",
        "No Médio, as opções erradas são do mesmo continente, então as bandeiras ficam mais parecidas.",
        "No Diário, digite qualquer país para tentar adivinhar o contorno de hoje. Cada palpite mostra a quantos km está a resposta, uma seta apontando para ela e uma porcentagem de proximidade (100% = acertou).",
        "Me ensina: no quiz, o Hops diz o continente e tira duas respostas erradas; no Diário, ele dá o continente, depois a primeira letra e depois a bandeira."
      ],
      "tips": [
        "Aprenda as bandeiras por famílias: as cruzes nórdicas, o vermelho, branco, preto e verde pan-árabe, o verde, amarelo e vermelho pan-africano e o branco, azul e vermelho pan-eslavo.",
        "Repare nos detalhes que separam as gêmeas: Chade e Romênia são quase iguais, mas Andorra e Moldávia têm um brasão no meio.",
        "No Diário, comece por um país grande e central para pegar logo a direção, e depois siga a seta.",
        "Proximidade acima de 90% indica um vizinho: pense nos países que fazem fronteira com o seu palpite.",
        "Jogue o Diário todo dia: o país é o mesmo para todo mundo, e a sua sequência de dias cresce."
      ],
      "faq": [
        [
          "Como se joga o Quiz de Bandeiras?",
          "Aparece uma bandeira e você escolhe o país dela entre 4 opções (ou digita o nome no Difícil). Cada fase tem 10 bandeiras; acerte 8 para passar e desbloquear a próxima fase."
        ],
        [
          "Quantas bandeiras do mundo tem o quiz?",
          "As bandeiras de 194 países, dos maiores aos menores. O Fácil usa cerca de 130 dos maiores e mais conhecidos."
        ],
        [
          "O que é o país do dia?",
          "Um país que você adivinha pelo contorno em 6 tentativas. Depois de cada palpite você vê a distância em km, a direção e o quanto chegou perto. O país é o mesmo para todo mundo a cada dia."
        ],
        [
          "Preciso digitar os nomes em inglês?",
          "Não: digite em português. Abreviações comuns como EUA também funcionam, e a lista sugere nomes enquanto você digita."
        ],
        [
          "É parecido com o Worldle?",
          "O Diário funciona do mesmo jeito (contorno, distância e direção), e o quiz de bandeiras é um modo separado com três níveis."
        ]
      ]
    },
    mapquiz: {
      "intro": "Jogue o Jogo dos Países grátis: um quiz de países em que aparece o nome de um país e você toca nele no mapa. Aprenda a Europa, a África, a Ásia, o Oriente Médio, as Américas do Norte, Central e do Sul, a Oceania ou o mundo inteiro fase por fase, começando pelos países grandes e chegando aos pequenos conforme avança. No Difícil, um país se acende e você escreve o nome dele, e o Diário traz os mesmos 10 países do mapa-múndi para todo mundo.",
      "howTo": [
        "Escolha um mapa no topo: o Mundo ou uma região, como a Europa ou a África.",
        "O nome de um país aparece acima do mapa. Toque nesse país. Você tem 3 toques por país e, depois de um toque errado, vê em qual país acertou.",
        "Cada fase tem 10 países: ache 8 para passar e liberar a próxima. As primeiras fases usam os maiores países; as seguintes, os pequenos.",
        "Dê zoom com dois dedos, com a roda do mouse ou com os botões + e −, e arraste para se mover. Países muito pequenos têm um círculo em que você pode tocar.",
        "Difícil: um país se acende e você escreve o nome dele, com sugestões enquanto digita. O Me ensina desenha um anel em volta da área onde fica o país (no Difícil, ele dá a primeira letra)."
      ],
      "tips": [
        "Aprenda uma região pelos países grandes primeiro e depois encaixe os pequenos entre eles: a Eslovênia fica entre a Itália, a Áustria e a Croácia; Ruanda e Burundi ficam entre Uganda, a Tanzânia e a RD Congo.",
        "Use litorais e mares como referência: é mais fácil lembrar quais países tocam o Báltico, o Mar Vermelho ou o Caribe do que decorar fronteiras em terra.",
        "Quando errar, leia o nome do país em que você tocou: ele mostra para que lado procurar.",
        "Dê zoom antes de tocar em um país pequeno, para acertar logo na primeira.",
        "Jogue o Diário todo dia: 10 países do mundo todo, os mesmos para todo mundo."
      ],
      "faq": [
        [
          "Como se joga o Jogo dos Países?",
          "Aparece o nome de um país e você toca nele no mapa. São 3 toques por país; ache 8 dos 10 países de uma fase para passar."
        ],
        [
          "Quais mapas existem?",
          "Mundo, Europa, África, Ásia, Oriente Médio, América do Norte, América Central e Caribe, América do Sul e Oceania."
        ],
        [
          "Como toco em um país muito pequeno?",
          "Dê zoom com dois dedos, com a roda do mouse ou com o botão +. Países minúsculos, como Malta, Mônaco ou as nações insulares do Pacífico, também têm um círculo em que você pode tocar."
        ],
        [
          "O que é o modo Difícil?",
          "Um país se acende no mapa e você escreve o nome dele em português. Aparecem sugestões enquanto você digita."
        ],
        [
          "Tem desafio diário?",
          "Sim: o Diário traz 10 países no mapa-múndi, os mesmos para todo mundo a cada dia. Compartilhe sua pontuação e volte amanhã para mais 10."
        ]
      ]
    },
    briscola: {
      "intro": "Jogue Briscola grátis online contra o Hops: o jogo de vazas italiano para dois jogadores, ou quatro em duplas (2 contra 2). Você joga uma carta por rodada com o baralho italiano de 40 cartas, ganha vazas com a carta mais alta do naipe puxado ou com um trunfo e junta os Ases e os Ternos. Chegue a 61 dos 120 pontos para vencer. Escolha Fácil, Médio ou Difícil, aperte Me ensina para ganhar uma dica ou abra uma mesa online com um amigo.",
      "howTo": [
        "O baralho italiano tem 40 cartas em quatro naipes (ouros, copas, espadas, paus): Ás, 2 a 7, Valete, Cavalo e Rei. Cada jogador recebe 3 cartas e uma carta é virada embaixo do monte: o naipe dela é o trunfo.",
        "Quem está à esquerda de quem deu as cartas começa (contra o Hops, você começa). Cada um joga uma carta por vaza, e você não é obrigado a seguir o naipe.",
        "A carta mais alta do naipe puxado ganha a vaza, a não ser que tenha saído um trunfo: aí o trunfo mais alto vence. A ordem é Ás, 3, Rei, Cavalo, Valete, 7, 6, 5, 4, 2.",
        "Quem ganha recolhe as cartas, compra primeiro e abre a próxima vaza. No fim, quem comprar por último pega a carta de trunfo virada.",
        "Pontos: Ás 11, Três 10, Rei 4, Cavalo 3, Valete 2, as outras 0 (120 no total). Com 61 ou mais você vence; 60 a 60 é empate."
      ],
      "tips": [
        "Abra com carta baixa: jogue uma carta sem pontos e guarde trunfos, Ases e Ternos para depois.",
        "Leve uma vaza com um trunfo pequeno quando ela tiver um Ás ou um Três, não por poucos pontos.",
        "Não gaste trunfo numa vaza que vale 0: deixe passar com uma carta barata.",
        "Conte os Ases e os Ternos: quando todos já saíram, seus Reis são as melhores cartas que restam.",
        "Em duplas, dê uma carta com pontos ao seu parceiro quando ele já estiver ganhando a vaza.",
        "Com o monte vazio tudo fica à mostra: conte o que sobrou e jogue as três últimas vazas com cuidado.",
        "Está aprendendo? Aperte Me ensina: o Hops mostra qual carta jogar e por quê. Partidas com ajuda são treino e não contam como vitória."
      ],
      "faq": [
        [
          "Como se joga Briscola?",
          "Cada jogador recebe 3 cartas e um naipe de trunfo é virado. Vocês jogam uma carta por vez; a carta mais alta do naipe puxado ganha, a não ser que alguém jogue um trunfo. Quem ganha leva as cartas, compra e abre a próxima vaza. No fim, vence quem tiver 61 ou mais dos 120 pontos."
        ],
        [
          "Quantas cartas cada jogador recebe na Briscola?",
          "3 cartas cada um, de um baralho italiano de 40 cartas. Depois de cada vaza você compra de novo até ficar com 3, até o monte acabar."
        ],
        [
          "Quantos pontos vale cada carta na Briscola?",
          "Ás 11, Três 10, Rei 4, Cavalo 3, Valete 2. As outras cartas (2, 4, 5, 6, 7) não valem nada. São 120 pontos no total."
        ],
        [
          "Dá para jogar Briscola com 4 jogadores?",
          "Dá: 2 contra 2 em duplas, com seu parceiro sentado à sua frente. Você e seu parceiro somam os pontos juntos."
        ],
        [
          "O que é a briscola?",
          "É o naipe de trunfo: a carta virada embaixo do monte indica qual é. Qualquer trunfo vence uma carta de outro naipe."
        ]
      ]
    },
    machiavelli: {
        "intro": "Jogue Machiavelli grátis online contra o Hops: o rummy italiano para dois a quatro jogadores, em que a mesa é compartilhada e você pode desmontar tudo e remontar. Jogue pelo menos uma carta da sua mão a cada turno, divida sequências, pegue cartas emprestadas de trincas e troque coringas, desde que toda combinação esteja válida quando você terminar. Não pode jogar? Compre uma carta. Seja o primeiro a ficar sem cartas na mão.",
        "howTo": [
              "Cada jogador recebe 13 cartas de dois baralhos mais quatro coringas (108 cartas). O resto forma o monte de compra e a mesa começa vazia.",
              "No seu turno, você pode reorganizar todas as combinações da mesa: dividir sequências, juntá-las, mover cartas de uma combinação para outra e acrescentar cartas da sua mão.",
              "Ao terminar, toda combinação precisa estar válida: uma trinca de 3 ou 4 cartas do mesmo valor em naipes diferentes, ou uma sequência de 3 ou mais cartas do mesmo naipe em ordem. O Ás é baixo ou alto, nunca os dois (Q-K-A vale, K-A-2 não). Só um coringa por combinação.",
              "Você precisa acrescentar pelo menos uma carta da sua mão e não pode deixar nenhuma carta da mesa de fora. Se não puder (ou não quiser), compre uma carta e seu turno termina.",
              "Fique sem cartas na mão primeiro para vencer. Se o monte acabar e ninguém puder jogar, vence quem tiver menos pontos na mão."
        ],
        "tips": [
              "Procure um jeito de usar uma carta por vez: acrescentar uma única carta a uma combinação é a jogada mais segura.",
              "Divida uma sequência longa (7+ cartas) em duas para liberar uma carta do meio e formar uma trinca sua.",
              "Pegue emprestada uma carta de uma quadra, ou da ponta de uma sequência de quatro ou mais cartas, para montar uma nova combinação com duas cartas da sua mão.",
              "Guarde um coringa para a jogada que faz você terminar a mão; o coringa também permite retirar uma carta da mesa.",
              "Troque um coringa de uma combinação pela carta verdadeira e use o coringa em outro lugar.",
              "Quando um adversário estiver com poucas cartas, jogue agora as cartas que encaixam na mesa: esperar pode deixar que ele termine primeiro.",
              "Aprendendo? Toque em Me ensina: o Hops mostra a próxima carta a jogar e onde. Partidas com ajuda são treino e não contam como vitória."
        ],
        "faq": [
              [
                    "Como se joga Machiavelli?",
                    "Cada jogador recebe 13 cartas de dois baralhos mais quatro coringas. No seu turno, você pode reorganizar a mesa inteira, desde que toda combinação esteja válida no final e você acrescente pelo menos uma carta da sua mão. Se não puder, compre uma carta. O primeiro jogador a ficar sem cartas na mão vence."
              ],
              [
                    "Quantas cartas são distribuídas no Machiavelli?",
                    "13 cartas para cada jogador, de um baralho de 108 cartas (dois baralhos e quatro coringas). O resto forma o monte de compra."
              ],
              [
                    "Posso pegar cartas de outras combinações?",
                    "Pode. Você pode mover qualquer carta de uma combinação para outra, dividir sequências e juntar combinações, desde que toda combinação esteja válida quando seu turno terminar."
              ],
              [
                    "O que o coringa faz?",
                    "Ele substitui qualquer carta, um por combinação. Se você tiver a carta verdadeira, pode colocá-la no lugar do coringa e usar o coringa em outro lugar."
              ],
              [
                    "E se ninguém puder jogar?",
                    "Quando o monte acabar e todo mundo tiver que passar, vence quem tiver menos pontos na mão (Ás vale 11, 10 e figuras valem 10, coringa vale 25 e as outras cartas valem o número que têm)."
              ]
        ]
  },
    crazyeights: {
      intro:
        "Jogue Oito maluco grátis online, o clássico jogo de cartas para todos: combine o naipe ou o número da carta de cima, jogue um oito coringa para mudar o naipe e seja o primeiro a ficar sem cartas. Escolha as regras clássicas, as de ação com compra dois, pular e inverter, ou as versões alemã e polonesa, Mau Mau e Makao. Jogue contra o Hops e seus amigos no Fácil, Médio ou Difícil, ou com até três amigos online.",
      howTo: [
        "Cada jogador recebe 7 cartas (6 no Mau Mau, 5 no Makao) e uma carta começa o monte de descarte.",
        "Na sua vez jogue uma carta do mesmo naipe ou número da carta de cima. Toque nela, ou toque no monte para comprar se não puder (ou não quiser) jogar.",
        "Se a carta comprada servir, você pode jogá-la na hora; se não, sua vez acaba.",
        "Os coringas mudam o naipe: o 8 no Clássico e no Ação, o valete no Mau Mau, o ás no Makao. Escolha o naipe depois de jogar.",
        "Cartas de ação: no Ação, 2 = compra dois, Q = pula, A = inverte; no Mau Mau, 7 = compra dois e 8 = pula; no Makao, os 2, os 3 e os reis de copas e espadas fazem comprar, o 4 faz esperar e o valete pede um número. Responda a uma carta de compra com outra para passar a punição adiante.",
        "Ficando com uma carta? Toque no botão da última carta (Mau! ou Makao!) antes de jogar, senão compra de castigo. Vence quem jogar a última carta primeiro.",
      ],
      tips: [
        "Guarde o coringa para quando travar ou estiver para sair: é a sua saída.",
        "Mude para o naipe de que você tem mais cartas para continuar tendo jogadas.",
        "Guarde uma carta de compra: quando jogarem um +2 em você, dá para passar adiante em vez de comprar.",
        "Olhe quantas cartas os outros têm: acerte quem tem uma ou duas com um compra ou um pula.",
        "Livre-se cedo das cartas altas: são elas que contam se outro sair.",
        "Está aprendendo? Aperte Me ensina: o Hops mostra a carta a jogar e explica por quê. Partidas com ajuda são treino e não contam como vitória.",
      ],
      faq: [
        ["Como se joga Oito maluco?", "Combine a carta de cima do monte pelo naipe ou pelo número. Os oitos são coringas: jogue sobre qualquer carta e escolha o próximo naipe. Se não puder jogar, compre. Vence quem ficar sem cartas primeiro."],
        ["Oito maluco é igual ao Uno?", "O Uno é um jogo de marca baseado no Oito maluco. Aqui você joga com um baralho comum: escolha as regras de Ação para ter compra dois, pular e inverter no mesmo espírito."],
        ["Quais são as regras do Mau Mau e do Makao?", "São as versões alemã e polonesa. No Mau Mau o valete é coringa, o 7 faz o próximo comprar 2 e o 8 o pula. No Makao os 2, os 3 e os reis de copas e espadas fazem comprar, o 4 faz esperar, o valete pede um número e o ás muda o naipe."],
        ["E se eu esquecer de avisar a última carta?", "Você compra de castigo: 2 cartas, ou 5 no Makao. Toque no botão antes de jogar a penúltima carta."],
        ["Dá para jogar com amigos?", "Sim. Escolha Online, depois Jogar com um amigo e envie o link: até quatro pessoas numa mesa, e os amigos do Hops ocupam os lugares vazios. O anfitrião escolhe as regras."],
        ["É grátis?", "Sim. Jogue grátis no navegador do celular, tablet ou computador, sem download e sem conta."],
      ],
    },
    scala40: {
      intro:
        "Jogue Scala 40 grátis contra o Hops: o rummy italiano para dois a quatro jogadores com dois baralhos e quatro curingas. Abra com 40 pontos, junte a qualquer jogo da mesa, troque curingas pela carta real e bata primeiro. Com 101 você está fora, então cada mão conta. Toque em Ensine-me para ver a melhor jogada, ou jogue online com amigos.",
      howTo: [
        "Cada jogador recebe 13 cartas de dois baralhos mais quatro curingas. Uma carta inicia o descarte.",
        "Na sua vez compre do monte ou pegue o descarte do topo se puder usá-lo na hora (para abrir, ou em um jogo se você já abriu).",
        "Sua primeira baixada deve valer 40 pontos ou mais de uma vez: trincas ou quadras de um número em naipes diferentes, ou sequências de 3+ cartas de um naipe. O Ás é baixo ou alto, nunca os dois (Q-K-A vale, K-A-2 não). Ás 11 (1 em A-2-3), figuras 10, o curinga vale o que substitui.",
        "Depois de abrir, você pode juntar cartas a qualquer jogo da mesa, até dos adversários, baixar jogos novos e trocar um curinga pela carta real que ele representa (você fica com o curinga).",
        "Termine a vez descartando. Esvazie a mão para bater. Os outros somam as cartas que sobraram (Ás 11, figuras 10, curinga 25, 100 se nunca abriram). Com 101 você está fora; vence o último em jogo.",
      ],
      tips: [
        "Conte seus pontos antes de abrir: 40 é mais fácil com uma trinca de cartas altas (três Reis dão 30) mais uma sequência.",
        "Não abra cedo demais com 40 justos: com mais cartas você solta mais de uma vez e bate antes.",
        "Guarde curingas para sequências e trincas que não consegue fechar: valem 25 contra você se sobrarem.",
        "Pegue o descarte quando ele deixar você abrir ou completar um jogo; pegar só para olhar não vale.",
        "Troque um curinga da mesa assim que tiver a carta real: você ganha um curinga.",
        "Descarte cedo as cartas altas que não usa: Ases e Reis na mão custam caro.",
        "Aprendendo? Toque em Ensine-me: o Hops mostra se compra ou pega o descarte, com o que abrir e o que descartar. Jogos com ajuda são treino e não contam como vitórias.",
      ],
      faq: [
        ["Como se joga Scala 40?", "De dois a quatro jogadores recebem 13 cartas de dois baralhos mais quatro curingas. Você compra ou pega o descarte, baixa jogos (trincas de um número em naipes diferentes, ou sequências de um naipe) e descarta. A primeira baixada deve somar 40 pontos. Quem esvaziar a mão primeiro vence a mão; os outros pontuam as cartas que sobraram, e quem chega a 101 sai."],
        ["Por que se chama Scala 40?", "Scala significa escada ou sequência, e 40 são os pontos para abrir. É um rummy clássico da Itália."],
        ["Posso juntar aos jogos dos adversários?", "Sim, depois de abrir você pode juntar cartas a qualquer jogo da mesa, de quem quer que seja."],
        ["O que faz um curinga?", "Substitui qualquer carta, um por jogo. Se você tem a carta real, pode trocá-la pelo curinga e ficar com ele."],
        ["Como se pontua uma mão?", "Quem bate marca 0. Os outros somam as cartas na mão: Ás 11, 10 e figuras 10, as demais pelo valor, curinga 25. Quem nunca abriu leva 100. Com 101 você sai."],
      ],
    },
    pinochle: {
      intro:
        "Jogue Pinochle grátis online, o clássico jogo de cartas em duplas dos Estados Unidos, com um baralho de 48 cartas. Você e sua parceira Shelly contra Hops e Pip. Dê lances com o que sua dupla vai marcar, escolha o trunfo, mostre suas combinações e ganhe as vazas com ases, dez e reis. Escolha Fácil, Médio ou Difícil, aprenda com o Me ensina ou jogue Pinochle online com até três amigos.",
      howTo: [
        "48 cartas: dois de cada 9, J, Q, K, 10 e A de cada naipe, 12 para cada um. Ordem: A, 10, K, Q, J, 9. Seu parceiro senta à frente.",
        "Dê lances com o que sua dupla vai marcar em combinações e vazas. Começa em 250 e sobe de 10 em 10; quem passa sai do leilão.",
        "Quem ganha o leilão escolhe o trunfo e todos mostram as combinações, como a sequência (150), quatro ases (100) ou o pinochle, Q♠ J♦ (40).",
        "Siga o naipe e supere a carta que está ganhando se puder. Sem o naipe, é obrigado a trunfar.",
        "Ases, dez e reis nas vazas valem 10, a última vaza mais 10. Chegue ao lance com combinações e pontos ou perca o lance. Vence a primeira dupla a 1500.",
      ],
      tips: [
        "Conte antes do lance: suas combinações com o melhor naipe de trunfo, uns 100 a 150 das vazas e um pouco pelas combinações do parceiro.",
        "Um naipe de trunfo longo com ases vale mais do que parece: puxe primeiro os trunfos dos adversários e seus ases e dez ficam seguros.",
        "Jogue cedo os ases dos outros naipes, antes que os adversários fiquem sem o naipe e trunfem.",
        "Quando o parceiro tiver a vaza garantida, jogue pontos: um rei ou um dez são mais 10 para a dupla. Se os adversários estão ganhando, jogue um 9, valete ou dama.",
        "É obrigatório superar a carta que está ganhando, então sair com uma carta baixa força os próximos a gastar as cartas altas.",
        "Lembre das combinações que viu: essas cartas continuam na mão deles. Quem mostrou quatro ases tem um ás de cada naipe.",
        "Aprendendo? Toque em Me ensina: Hops sugere um lance, o trunfo ou a carta e explica por quê. Partidas com ajuda contam como treino, não como vitória.",
      ],
      faq: [
        ["Como se joga Pinochle?", "Quatro jogadores em duas duplas recebem 12 cartas de um baralho de 48. Eles dão lances com o que a dupla vai marcar, quem ganha escolhe o trunfo, todos mostram as combinações e são jogadas 12 vazas: siga o naipe, supere a carta que está ganhando se puder e trunfe quando não tiver o naipe. Ases, dez e reis valem 10. A dupla do lance precisa chegar ao lance com combinações mais pontos, ou perde o lance."],
        ["Quantas cartas tem um baralho de Pinochle?", "48: dois de cada 9, valete, dama, rei, 10 e ás dos quatro naipes. No Pinochle o 10 vale mais que o rei, logo abaixo do ás."],
        ["O que é um pinochle no jogo?", "A dama de espadas junto com o valete de ouros, que vale 40 pontos de combinação. As duas damas de espadas com os dois valetes de ouros formam um pinochle duplo, que vale 300."],
        ["Quanto vale cada combinação no Pinochle?", "Sequência (A, 10, K, Q, J de trunfo) 150; quatro ases (um de cada naipe) 100, oito ases 1000; quatro reis 80; quatro damas 60; quatro valetes 40; pinochle 40, duplo 300; casamento real (K e Q de trunfo) 40; casamento (K e Q de outro naipe) 20; dix (9 de trunfo) 10."],
        ["O que acontece se a dupla não cumprir o lance?", "Se as combinações mais os pontos das vazas da dupla do lance não chegarem ao lance, ela não marca nada naquela mão e o valor do lance é tirado do placar."],
        ["É obrigatório jogar uma carta maior no Pinochle?", "Sim. Se puder seguir o naipe, você tem que superar a carta que está ganhando quando puder, mesmo a do parceiro. Sem o naipe, é obrigado a trunfar, e sobretrunfar se puder."],
        ["Posso jogar Pinochle online com amigos?", "Sim. Escolha Online e depois Jogar com um amigo, escolha 2, 3 ou 4 jogadores e mande o link. Os parceiros sentam frente a frente, Hops e os amigos dele ocupam os lugares vazios e a mesa confere cada lance e carta. Online, a partida vai até 1000."],
        ["O Pinochle é grátis?", "Sim. Jogue grátis no navegador do celular, tablet ou computador, sem download e sem conta. Sua partida fica salva se você sair no meio."],
      ],
    },
  },
};

export default pt;
