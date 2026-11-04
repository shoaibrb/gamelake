import type { GuideSet } from "./types";

const pt: GuideSet = {
  labels: { howToPlay: "Como jogar", tips: "Dicas para vencer", faq: "Perguntas frequentes", controls: "Controles", modes: "Modos" },
  games: {
    wordguess: {
      intro:
        "Jogue Adivinhe a Palavra grátis: descubra a palavra secreta de 5 letras em 6 tentativas, com pistas coloridas a cada palpite. Uma palavra do dia nova todo dia e partidas de treino à vontade.",
      howTo: [
        "Digite uma palavra de 5 letras no teclado da tela (ou do computador) e toque em Enviar.",
        "Cada quadrado muda de cor: laranja quer dizer letra no lugar certo, turquesa (com um pontinho) quer dizer que a letra está na palavra, mas em outro lugar, e escuro quer dizer que ela não está.",
        "Use as pistas no próximo palpite. Você tem 6 tentativas para achar a palavra.",
        "Acentos e cedilha não contam: AVIÃO vira AVIAO e BRAÇO vira BRACO.",
        "A palavra do dia é a mesma para todos e muda todo dia. Fácil, Médio e Difícil são partidas de treino que você pode repetir. No Difícil, é preciso reaproveitar todas as pistas.",
      ],
      tips: [
        "Comece com uma palavra de cinco letras diferentes e comuns, como COLAR, CORAL ou TOCAR.",
        "No segundo palpite, teste letras novas em vez de repetir as que ficaram escuras.",
        "As vogais A, E e O aparecem em muitas palavras: descubra-as cedo.",
        "Travou? Toque em Me ensina (Fácil e Médio) e o Hops explica o que você já sabe e sugere uma palavra que combina com todas as pistas.",
      ],
      faq: [
        ["É grátis?", "Sim. Jogue grátis no navegador do celular, tablet ou computador, sem download e sem cadastro."],
        ["Quando muda a palavra do dia?", "À meia-noite, no seu horário. Todo mundo que joga em português recebe a mesma palavra, então dá para comparar resultados com o botão Compartilhar."],
        ["O que significam as cores?", "Laranja: letra certa no lugar certo. Turquesa com ponto: a letra está na palavra, mas em outro lugar. Escuro: a letra não está na palavra."],
        ["Preciso digitar acentos?", "Não. Acentos e cedilha são ignorados, basta digitar as letras."],
        ["Dá para jogar mais de uma palavra por dia?", "Dá. A palavra do dia é uma só, mas no Fácil, no Médio e no Difícil você pega uma palavra nova para treinar quando quiser."],
      ],
    },
    battleship: {
      intro:
        "Jogue Batalha Naval grátis online contra o sapo Hops: esconda seus barquinhos de madeira no lago e atirem um de cada vez até uma das frotas ir a pique. O clássico jogo naval de adivinhação, feito para jogar no celular. Você também pode jogar batalha naval online com um amigo: mande um link e ele entra pelo celular ou computador.",
      howTo: [
        "Você e o Hops escondem cinco barcos cada um num lago de 10×10, com tamanhos 5, 4, 3, 3 e 2. Os barcos nunca encostam uns nos outros.",
        "Toque em Embaralhar barcos até gostar da posição e depois toque em Começar batalha.",
        "Toque num quadrado do lago do Hops para atirar. Um marcador laranja indica acerto, e um anel branco, água.",
        "Se você acertar um barco (ou afundá-lo), atira de novo. Quando errar, é a vez do Hops atirar no seu lago.",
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
        ["É o clássico jogo de afundar navios?", "Sim. É o clássico jogo naval de adivinhação que muita gente conhece, só que num lago tranquilo e com barquinhos de brinquedo."],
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
        "Jogue grátis o Jogo de Blocos (block puzzle): arraste blocos de madeira para uma lagoa de 9×9, complete linhas, colunas e quadrados 3×3 para limpá-los e faça combos para somar muitos pontos. Sem download, feito para o celular e com desafio diário.",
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
      ],
    },
    mahjong: {
      intro:
        "Jogue mahjong grátis online, sem baixar nada: o clássico Mahjong Solitário de combinar peças com um toque GameLake, com peças de lótus, vitória-régia e carpa koi num lago iluminado pela lua. Todo tabuleiro é montado para ter solução.",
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
        ["Quais peças eu posso combinar?", "Peças idênticas, como dois 5 de lótus. As quatro flores combinam entre si, e as quatro estações também."],
        ["Esse Mahjong é grátis?", "É. Jogue mahjong grátis no navegador do celular, tablet ou computador, sem baixar nada e sem cadastro."],
        ["Tem Mahjong diário?", "Tem. O tabuleiro do Diário é o mesmo para todo mundo naquele dia e tem o seu próprio ranking."],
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
      ],
    },
    minesweeper: {
      intro:
        "O Campo Minado clássico, refeito para o celular: limpe o lago sem acordar os baiacus escondidos debaixo das vitórias-régias. Todo tabuleiro pode ser resolvido só com lógica, então você nunca precisa chutar.",
      howTo: [
        "Toque em qualquer vitória-régia para cavar. O primeiro toque é sempre seguro e costuma abrir um bom pedaço de água.",
        "O número mostra quantos baiacus encostam naquele quadrado, contando as diagonais.",
        "Quando tiver certeza de que uma folha esconde um baiacu, segure o dedo nela (ou mude para o modo Bandeira) para marcá-la.",
        "Abra todas as folhas seguras para limpar o lago. Se tocar num baiacu, o jogo acaba.",
        "Escolha Fácil (9×9, 10 baiacus), Médio (14×10, 21) ou Difícil (18×12, 36), ou jogue o lago Diário, que é o mesmo para todo mundo.",
      ],
      tips: [
        "Comece pelas bordas da água aberta: um 1 encostado em uma única folha fechada quer dizer que ali tem um baiacu.",
        "Se um número já está com todos os baiacus marcados com bandeira, todas as outras folhas em volta dele são seguras.",
        "Fique de olho nos padrões 1-2-1 e 1-2-2-1 junto às paredes; eles sempre se resolvem do mesmo jeito.",
        "Travou? Toque em Me ensina: o Hops destaca os números para olhar e as folhas que eles decidem, e explica o porquê, e a Boia salva você uma vez por partida.",
      ],
      faq: [
        ["O Campo Minado é grátis?", "Sim. O Campo Minado do GameLake é grátis e roda no navegador do celular, tablet ou computador, sem baixar nada e sem cadastro."],
        ["Em algum momento eu preciso chutar?", "Não. Todo tabuleiro é gerado para ser resolvido com lógica desde o primeiro toque."],
        ["Como coloco uma bandeira no celular?", "Segure o dedo sobre uma vitória-régia, ou troque o botão de modo para Bandeira e toque."],
        ["O que é o lago Diário?", "Um tabuleiro por dia, igual para todos os jogadores. Seu tempo e sua pontuação entram no ranking do dia, e resolver todo dia aumenta a sua sequência."],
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
      ],
    },
    wordsearch: {
      intro:
        "Caça-palavras grátis com temas variados em seis idiomas. Encontre todas as palavras escondidas na grade de letras, desde tabuleiros tranquilos de 8×8 até grades de 12×12 com palavras em todas as direções.",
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
    groups: {
      intro:
        "Agrupar Palavras é um jogo grátis de conexões: dezesseis palavras escondem quatro grupos de quatro, e você descobre o que as liga. Algumas palavras cabem em dois grupos, então pense antes de conferir. Com quatro erros a rodada acaba. Tem níveis do Fácil ao Difícil, um desafio Diário novo todo dia e corridas contra um amigo.",
      howTo: [
        "Olhe as dezesseis palavras e encontre quatro que tenham algo em comum: um tipo de coisa, uma palavra que completa uma expressão ou um padrão escondido.",
        "Toque nas quatro palavras e depois em Conferir. Se acertar, elas viram uma barra colorida com o nome do grupo.",
        "Cada erro custa uma das suas quatro vitórias-régias. Se três das quatro estavam certas, o Hops avisa que falta uma.",
        "Os grupos têm quatro níveis, em verde-limão (o mais fácil), turquesa, laranja e violeta (jogo de palavras). Fácil usa os dois primeiros; Médio, um de cada; Difícil, os mais complicados.",
        "Embaralhar muda as palavras de lugar e muitas vezes revela uma ligação. Com Me ensina, o Hops diz o grupo mais fácil que falta e uma das palavras dele.",
      ],
      tips: [
        "Ache primeiro uma palavra que só possa ir num grupo e monte o grupo a partir dela.",
        "Cuidado com as pegadinhas: se cinco palavras parecem caber num grupo, uma delas é de outro.",
        "Fale as palavras com um espaço antes ou depois, como PEIXE-___ ou ___ DO MAR.",
        "Olhe dentro das palavras longas: elas podem esconder bichos, números ou outras palavras. O grupo violeta costuma ser jogo de palavras.",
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
        "Palavras cruzadas grátis: uma minicruzadinha nova todo dia e jogos ilimitados no Fácil, Médio e Difícil. Dicas curtas e simpáticas em português, para resolver em poucos minutos no celular ou no computador.",
      howTo: [
        "Toque num quadrado para selecioná-lo e digite as letras no teclado da tela ou no teclado do computador.",
        "Toque de novo no mesmo quadrado para alternar entre Horizontais e Verticais. A dica atual aparece acima do teclado.",
        "Use as setas ao lado da dica, ou Tab e Enter, para pular para a próxima.",
        "Verificar marca em vermelho as letras erradas. Revelar preenche uma letra, e você pode usar três por jogo.",
        "Preencha a grade inteira corretamente para resolver. Quanto menos letras reveladas e mais rápido, mais estrelas você ganha.",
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
      ],
    },
    bubbleshooter: {
      intro:
        "Jogue Bubble Shooter grátis online, o clássico jogo de bolinhas: mire, quique nas paredes e junte três bolinhas da mesma cor para estourá-las. Limpe a lagoa inteira antes que o teto empurre as bolinhas para além da linha. Sem download e feito para o celular.",
      howTo: [
        "Arraste (ou segure) acima do lançador para mirar. A linha pontilhada mostra para onde a bolinha vai, com um quique na parede. Solte para atirar.",
        "A bolinha gruda onde encosta em outra bolinha ou no teto. Junte três ou mais da mesma cor e elas estouram.",
        "Bolinhas que não estão mais presas ao teto caem e valem pontos extras, então mire nas que seguram grupos grandes.",
        "Toque no lançador (ou no botão Trocar) para usar a próxima bolinha. Só aparecem cores que ainda estão no tabuleiro.",
        "A cada poucos tiros o teto desce uma fileira; os pontinhos embaixo do lançador fazem a contagem. Se uma bolinha passar da linha de baixo, acabou. Estoure todas para vencer.",
      ],
      tips: [
        "Procure tiros que derrubem grupos inteiros: estourar três bolinhas no alto de um cacho pode derrubar mais dez.",
        "Use as paredes. Um tiro de tabela passa por trás dos bloqueios e entra em buracos que você não alcança de frente.",
        "Se a bolinha do lançador não encaixa em lugar nenhum, troque ou deixe onde a cor dela já está crescendo.",
        "Mantenha o meio baixo: bolinhas empilhadas no centro chegam primeiro na linha quando o teto desce.",
        "Cada cor tem seu próprio símbolo (coração, estrela, folha, gota, lua e flor), então dá para combinar pela forma também.",
      ],
      faq: [
        ["Como ganhar no Bubble Shooter?", "Estoure todas as bolinhas antes que alguma passe da linha de baixo. Mire nas bolinhas que seguram grupos grandes: tudo o que está pendurado nelas cai de uma vez e vale pontos extras."],
        ["O jogo de bolinhas é grátis?", "Sim. Jogue grátis no navegador do celular, tablet ou computador, sem download e sem conta."],
        ["Qual a diferença entre Fácil, Médio e Difícil?", "O Fácil usa 4 cores, uma linha de mira completa que mostra onde a bolinha vai grudar e um teto lento. O Médio adiciona uma quinta cor e o Difícil uma sexta, com mira mais curta e teto mais rápido."],
        ["Tem fase diária?", "Sim. A fase Diária é igual para todos os jogadores, muda à meia-noite e tem seu próprio ranking."],
        ["Daltônicos conseguem jogar?", "Sim. Cada cor de bolinha também tem seu próprio símbolo, então dá para combinar pela forma."],
      ],
    },
    watersort: {
      intro:
        "Jogue Water Sort grátis online: despeje água colorida entre potes de vidro até cada pote ter uma só cor. Um jogo de ordenar cores tranquilo com centenas de fases, um desafio diário, um pote extra quando precisar e um botão Me ensina que mostra o próximo despejo. Sem download, feito para o celular.",
      howTo: [
        "Toque em um pote para pegá-lo e depois toque em outro para despejar nele.",
        "A água só cai sobre a mesma cor ou em um pote vazio. Todas as camadas da cor de cima são despejadas juntas, quantas couberem.",
        "Cada pote tem 4 camadas. Um pote cheio de uma só cor ganha uma tampa de vitória-régia e fica pronto.",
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
    snake: {
      intro:
        "O clássico jogo da cobrinha num lago pintado à mão. Guie a cobrinha, coma maçãs, frutinhas e flores de lótus douradas, e cresça o máximo que puder sem morder o próprio rabo.",
      howTo: [
        "Deslize o dedo no tabuleiro, use as setas ou WASD, ou toque no controle da tela para virar.",
        "Maçãs e frutinhas valem 10 pontos e aumentam a cobrinha em um. A lótus dourada vale 50 e faz você crescer três.",
        "Coma uma atrás da outra, bem rápido, para montar um combo multiplicador de até ×5.",
        "No Fácil e no Médio, você atravessa as bordas e sai do outro lado. No Difícil as bordas são paredes, e a cobrinha fica no máximo da velocidade.",
        "O jogo acaba quando a cobrinha morde a si mesma (ou bate numa parede no Difícil). Chegue ao tamanho 10 para contar como vitória.",
      ],
      tips: [
        "Quando estiver comprida, fique pelas beiradas do tabuleiro e deixe o meio livre.",
        "Planeje a curva antes de chegar na comida, não em cima dela; uma virada brusca em alta velocidade é o que acaba com a maioria das partidas.",
        "As lótus douradas não ficam muito tempo. Vá atrás delas quando o caminho estiver livre, não por uma passagem apertada.",
      ],
      faq: [
        ["Dá para jogar o jogo da cobrinha no celular?", "Sim. Deslize o dedo em qualquer parte do tabuleiro para virar, ou use as setas na tela."],
        ["O jogo da cobrinha é grátis?", "Sim. Jogue grátis no navegador, sem baixar nada. Seu recorde fica salvo para cada velocidade."],
        ["Qual é a diferença entre as velocidades?", "O Fácil é lento e deixa atravessar as bordas, o Médio é mais rápido, e o Difícil é o mais veloz, com paredes sólidas e mais pontos."],
      ],
    },
    tictactoe: {
      intro:
        "Jogo da velha num tabuleiro de bambu: jogue contra o sapo Hops em três níveis, ou passe o celular e desafie um amigo na mesma tela. Você também pode jogar jogo da velha online com um amigo: mande um link e ele entra pelo celular ou computador.",
      howTo: [
        "Você é o X de bambu e o Hops joga com as boias laranja. Cada um, na sua vez, coloca uma marca num quadrado vazio.",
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
    connect4: {
      intro:
        "4 em Linha online grátis contra o sapo Hops ou um amigo. Solte suas peças, bloqueie o adversário e seja o primeiro a ligar quatro em linha. É o clássico jogo que muita gente conhece como Lig 4. Você também pode jogar 4 em Linha online com um amigo: mande um link e ele entra pelo celular ou computador.",
      howTo: [
        "Toque numa coluna para soltar uma peça. Ela cai até o espaço vazio mais baixo.",
        "Você joga com as peças verdes e o Hops com as laranja. Cada um solta uma peça por vez.",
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
    reversi: {
      intro:
        "Jogue Reversi grátis online contra o sapo Hops ou contra um amigo na mesma tela. Coloque suas vitórias-régias para cercar as flores de lótus cor-de-rosa do Hops, vire-as para o seu lado e termine com mais peças no tabuleiro. Fácil, Médio e Difícil, com um botão Me ensina que mostra uma boa jogada e explica por quê. Você também pode jogar Reversi online com um amigo: mande um link e ele entra pelo celular ou computador.",
      howTo: [
        "O tabuleiro tem 8×8 casas de água e começa com quatro peças no centro, duas de cada cor. Você joga com as vitórias-régias verdes e começa; o Hops joga com as flores de lótus cor-de-rosa.",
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
        "Para jogar online com um amigo, abra a aba Online, escolha Jogar com um amigo e envie o link. A partida começa assim que ele abrir. As cores se alternam a cada partida e cada jogador tem um relógio de 10 minutos que ganha 5 segundos por lance. Dá para propor empate ou desistir. Na Partida rápida você joga com a próxima pessoa que estiver procurando e, se ninguém aparecer em 20 segundos, o Hops senta no lugar.",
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
        "Jogue damas online grátis contra o Hops, o sapo, em três níveis, ou contra um amigo na mesma tela. Aqui é o jogo de damas clássico 8×8 com regras inglesas (damas americanas): captura obrigatória, capturas em sequência e dama coroada. Você também pode jogar damas online com um amigo: mande um link e ele entra pelo celular ou computador.",
      howTo: [
        "Você joga com as vitórias-régias verdes embaixo e começa; o Hops joga com os discos de madeira. As peças ficam só nas casas de água.",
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
        "Jogue Ludo grátis online contra o sapo Hops e os amigos da lagoa, ou passe o celular para 2 a 4 jogadores. Jogue o dado, leve suas quatro peças pela lagoa de vitórias-régias e chegue em casa primeiro. Você também pode jogar Ludo online com amigos, de 2 a 4 jogadores: mande um link e eles entram pelo celular ou computador.",
      howTo: [
        "Escolha Fácil, Médio ou Difícil para jogar contra 1 a 3 bots, ou Amigos para 2 a 4 pessoas no mesmo aparelho. Escolha o número de jogadores e toque em Começar.",
        "Toque no dado para jogar. Você precisa tirar 6 para levar uma peça da sua lagoa até a casa de saída.",
        "Toque numa peça brilhando para andar o número que saiu. Se só houver um movimento possível, ela anda sozinha.",
        "Com 6 você joga de novo, mas três 6 seguidos fazem você perder a vez. Pare em cima de uma peça rival para mandá-la de volta para a lagoa dela. Estrelas e casas de saída são seguras.",
        "Dê uma volta na lagoa e suba pela sua reta colorida. É preciso o número exato para chegar em casa. Vence quem levar as quatro peças primeiro.",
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
        ["Quantas pessoas podem jogar?", "De duas a quatro. Contra 1, 2 ou 3 bots (Hops, o pato Pip e a tartaruga Shelly), ou escolha Amigos e passe o aparelho."],
        ["Os bots jogam bem?", "No Fácil eles jogam quase ao acaso, no Médio jogam direitinho, com um deslize de vez em quando, e no Difícil sempre procuram capturas, casas seguras e o caminho mais rápido até o fim."],
        ["O Ludo é grátis?", "Sim. Jogue grátis no navegador do celular, tablet ou computador, sem download e sem conta. Se você sair no meio, a partida fica salva."],
        ["Dá para jogar Ludo online com amigos?", "Sim. Escolha Online e depois Jogar com um amigo, e mande o link pelo WhatsApp ou por mensagem. Seu amigo toca no link e a partida começa, no celular ou no computador. Cabem até quatro pessoas numa mesa. A Partida rápida encontra um adversário qualquer, e as suas vitórias contra pessoas entram no ranking Online."],
        ["Precisa criar conta para jogar online?", "Não. É grátis e não tem cadastro: o GameLake cria um nome de convidado para cada jogador automaticamente. Não há chat aberto, só alguns emojis amigáveis. Se quiser, você pode criar uma conta depois para guardar seu progresso em outro aparelho."],
      ],
    },
    dominoes: {
      intro:
        "Jogue dominó online grátis contra o Hops, o sapo. Dominó clássico de compra com peças até a carroça de seis: combine as pontas, bata antes dele e chegue a 100 pontos, no Fácil, Médio ou Difícil. Prefere sem comprar? Troque para o dominó bloqueado. Feito para o celular, sem download. Você também pode jogar dominó online com um amigo: mande um link e ele entra pelo celular ou computador.",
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
        "Rochas Espaciais é um jogo de nave grátis: pilote a pequena nave de vitória-régia do Hops por um céu estrelado sobre a lagoa e quebre as rochas antes que elas batam em você. As rochas grandes se partem em médias, as médias em pequenas, e discos voadores aparecem para atirar de volta. Jogue no celular ou no computador, encare a onda diária ou dispute online com um amigo.",
      howTo: [
        "Gire com as setas para a esquerda e para a direita (ou A e D), voe com a seta para cima (ou W) e atire com Espaço. No celular, escolha Mirar (toque no céu onde quer atirar e o Hops vira e atira sozinho) ou Controle (girar e voar à esquerda, Atirar à direita).",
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
        ["É o jogo de fliperama original?", "Não. Rochas Espaciais é um jogo próprio do GameLake no estilo do clássico de fliperama de 1979 Asteroids, com regras parecidas: inércia, bordas que dão a volta, rochas que se partem, discos voadores e naves extras. Ligue o Visual clássico para ver linhas brancas na tela preta."],
        ["Quantos pontos vale cada rocha?", "As grandes 20, as médias 50 e as pequenas 100. Os discos valem 200 (grande) ou 1.000 (pequeno)."],
        ["O que muda entre Fácil, Médio e Difícil?", "O Fácil tem 5 naves, rochas mais lentas, discos tranquilos e uma área de colisão menor. O Médio é como o fliperama. O Difícil começa com mais rochas, mais rápidas, e discos pequenos de boa mira desde a onda 2."],
        ["O que é a onda diária?", "Todo dia todo mundo joga a mesma partida no Médio, com as mesmas rochas em cada onda. Jogue para manter sua sequência diária e comparar pontuações."],
      ],
    },
    minigolf: {
      intro:
        "Jogue mini golf grátis online: dê tacadas sobre vitórias-régias, deques de madeira e caminhos de pedra, tabele nas paredes e acerte o buraco com o menor número de tacadas. Nove buracos por percurso com troncos em movimento, moinhos, rampas, pinos, areia e água. Jogue sozinho ou passe o celular entre até 4 jogadores. Sem download, feito para celular.",
      howTo: [
        "Arraste para trás de qualquer ponto do campo, como um estilingue. A seta mostra a direção e a força: quanto mais você puxa, mais forte a tacada. Solte para tacar.",
        "Coloque a bola no buraco com o menor número de tacadas. Cada buraco tem um par, as tacadas que um bom jogador precisa.",
        "Água custa uma tacada: a bola volta para onde você tacou e uma tacada de penalidade é somada. A areia freia a bola, as rampas a empurram para baixo e os pinos a rebatem.",
        "Acerte o momento para passar pelos troncos em movimento e pelas pás do moinho: se a bola bater neles, volta.",
        "Jogue os nove buracos. O cartão mostra cada buraco em relação ao par. No Fácil uma linha pontilhada mostra por onde a bola vai começar a rolar; no Médio e no Difícil é com você.",
      ],
      tips: [
        "Use as paredes. A bola volta no mesmo ângulo em que bate, então dá para contornar cantos e obstáculos.",
        "Deixe perto em vez de bater forte. Bola lenta cai no buraco; bola rápida pula por cima.",
        "Com água por perto, jogue seguro no meio. Duas tacadas valem mais que um tchibum e uma penalidade.",
        "Veja o tronco ou o moinho dar uma volta antes de tacar e vá logo depois que ele passar.",
        "Subida pede mais força do que parece; descida, bem menos.",
        "Travou? Toque em Me ensina: o Hops desenha uma boa linha com a força certa e explica por que funciona.",
      ],
      faq: [
        ["Como se joga mini golf?", "Leve a bola do ponto de saída até o buraco com o menor número de tacadas. Cada buraco tem um par, o resultado esperado de um bom jogador. Depois de nove buracos, vence o menor total."],
        ["O que significa par no mini golf?", "Par é o número de tacadas que um bom jogador deve precisar em um buraco, normalmente 2 ou 3. Uma abaixo é birdie, duas abaixo é eagle e uma acima é bogey. Acertar na primeira tacada é um hole in one."],
        ["O que acontece se a bola cair na água?", "Você leva uma tacada de penalidade e joga de novo do lugar de onde tacou. Ou seja, cair na água custa duas tacadas: a tacada e a penalidade."],
        ["Como fazer um hole in one?", "Escolha buracos com caminho livre até o buraco ou com uma tabela que leve direto a ele, e bata de leve, para a bola parar logo depois do buraco. Bola rápida pula o buraco."],
        ["Dá para jogar mini golf com amigos?", "Sim. Escolha 2–4 jogadores para passar o celular ou o computador: cada um termina o buraco na sua vez e o cartão guarda as tacadas de todos."],
        ["Tem percurso diário de mini golf?", "Sim. O Diário é um percurso novo de nove buracos todo dia, igual para todos, com três buracos fáceis, três médios e três difíceis."],
        ["Esse jogo de mini golf é grátis?", "Sim. Jogue grátis no navegador do celular, tablet ou computador, sem download e sem cadastro."],
      ],
    },
    brickbreaker: {
      intro:
        "Jogue Quebra-Blocos grátis online: mova o tronco, rebata a pérola e quebre todas as conchas, pedras e blocos de gelo do lago. Fases feitas à mão do Fácil ao Difícil, cinco poderes, combos, uma fase diária nova todo dia e corridas de pontos online com amigos. Sem download e feito para celular.",
      howTo: [
        "Arraste em qualquer lugar do lago para mover o tronco para os lados. No computador, mova o mouse ou use as setas.",
        "Solte o dedo, clique ou aperte Espaço para lançar a pérola. O ponto do tronco onde ela bate decide o ângulo: o meio manda reto para cima, as pontas mandam para os lados.",
        "Quebre todas as conchas, pedras e blocos de gelo para concluir a fase. Conchas quebram com um golpe, pedras com dois e gelo com três. As rochas com musgo nunca quebram: rebata em volta delas.",
        "Pegue as bolhas que caem dos blocos quebrados: Tronco longo, Três pérolas, Pérola lenta, Tronco grudento e Sapo laser. Se perder uma, ela afunda no lago.",
        "Se a pérola passar do tronco, você perde uma vida. Conclua as cinco fases de uma dificuldade, ou a fase diária, antes de acabarem as pérolas.",
      ],
      tips: [
        "Mire com as pontas do tronco. Rebater a pérola perto da borda manda ela inclinada, e é assim que você alcança os lados e os buracos entre as rochas.",
        "Coloque a pérola acima dos blocos. Quando ela quica entre a parede de cima e o fundo dos blocos, quebra vários sozinha e faz um combo enorme.",
        "O combo cresce enquanto a pérola quebra blocos sem tocar no tronco: a cada três blocos o multiplicador sobe, até ×5.",
        "Não corra atrás de todas as bolhas. Olhe primeiro para a pérola e só pegue um poder quando ela estiver lá em cima.",
        "O tronco grudento segura a pérola para você mirar: mova o tronco e solte o dedo para lançá-la onde quiser.",
        "Aprendendo? Toque em Me ensina: o Hops desenha onde a pérola vai cair, um tronco transparente onde pegá-la e a linha até o bloco que ela vai acertar. A pérola fica um pouco mais lenta e partidas com ajuda são treino, então não entram no ranking.",
        "Ative o Visual clássico para ver uma tela retrô de fliperama com fileiras de blocos coloridos, uma raquete reta e uma bola quadrada.",
      ],
      faq: [
        ["Como se joga Quebra-Blocos?", "Mova o tronco embaixo da pérola para ela voltar para cima e quebre todos os blocos. O ponto onde a pérola cai no tronco define o ângulo. Se ela cair no lago, você perde uma vida."],
        ["Como mirar no Quebra-Blocos?", "Use a parte do tronco onde a pérola cai. O meio manda quase reto para cima; quanto mais perto de uma ponta, mais ela vai para aquele lado, até uns 60 graus."],
        ["O que fazem os poderes?", "Tronco longo aumenta o tronco, Três pérolas divide a pérola em três, Pérola lenta deixa ela mais devagar, Tronco grudento segura a pérola para você mirar e Sapo laser senta no tronco e dispara nos blocos."],
        ["O Quebra-Blocos é grátis?", "Sim. Jogue grátis no navegador do celular, tablet ou computador, sem download e sem conta."],
        ["Tem fase diária de Quebra-Blocos?", "Sim. Uma fase diária nova aparece todo dia à meia-noite. Ela é igual para todo mundo, então dá para comparar pontos com amigos e no ranking."],
        ["Posso jogar contra um amigo?", "Sim. Escolha Corrida, depois Jogar com um amigo e envie o link. Vocês recebem as mesmas fases e os mesmos poderes por dois minutos e meio, e vence a maior pontuação quando o tempo acabar."],
      ],
    },
    pinball: {
      intro:
        "Um jogo de pinball grátis num lago pintado, feito para celular e computador. Rebata a bola nos bumpers de lótus, nas vitórias-régias e nas três pistas do topo, acenda H-O-P para o multibola e busque o recorde. Três níveis, uma mesa do dia igual para todos e uma corrida online de 3 minutos. É o fliperama clássico, direto no navegador.",
      howTo: [
        "Lance a bola com o lançador: arraste para baixo na mesa e solte (ou segure Espaço e solte). Quanto mais puxar, mais forte ela sai.",
        "Toque na metade esquerda ou direita da mesa para levantar aquele flipper; segure para mantê-lo erguido. No teclado use ← e → (ou Z e M).",
        "Marque pontos nos bumpers de lótus, nos estilingues e nos alvos. Passe pelas três pistas do topo para subir o multiplicador, até ×5.",
        "Acerte os alvos H, O e P para acender o multibola e coloque a bola no tronco do Hops. Entram mais duas bolas e o tronco paga um jackpot.",
        "Se a bola cair entre os flippers ou pelas laterais, ela se perde. Você tem 3 bolas (5 no Fácil); o jogo acaba quando a última cai.",
      ],
      tips: [
        "Novo no pinball? Toque em Me ensina: o Hops marca o próximo alvo, põe um ponto verde no flipper e avisa quando bater. Jogos com ajuda são treino e não contam para o recorde.",
        "Segure um flipper erguido para prender a bola e pará-la. Assim dá para mirar com calma.",
        "O ponto do flipper decide o tiro: perto da base a bola sobe quase reta, perto da ponta ela cruza a mesa.",
        "Não levante os dois flippers juntos por hábito: isso abre um buraco no meio.",
        "Lance com a força certa para passar pela pista que pisca: é um tiro de habilidade de 3.000 pontos.",
        "Cada batida de flipper move as pistas acesas para o lado. Use isso para pôr a pista apagada sob a bola.",
        "Derrube as quatro vitórias-régias para acender os rebotes que salvam a bola nas pistas externas.",
      ],
      faq: [
        ["Como se joga pinball?", "Lance a bola com o lançador e mantenha-a em jogo com os dois flippers de baixo. Cada bumper, alvo e pista que ela toca vale pontos. Se a bola passar pelos flippers ela se perde, e quando a última cai o jogo acaba. Vence a maior pontuação."],
        ["Como controlo os flippers no celular?", "Toque e segure a metade esquerda da mesa para o flipper esquerdo e a direita para o direito. Dá para usar os dois polegares. Para lançar, arraste para baixo e solte, ou toque na pista de saída à direita."],
        ["O que é multibola?", "Acenda H-O-P acertando os três alvos da esquerda e coloque a bola no tronco do Hops. Saem mais duas bolas e, enquanto houver mais de uma, o tronco paga um jackpot de 5.000 pontos (vezes o multiplicador)."],
        ["O que é um tiro de habilidade?", "Uma das pistas do topo pisca enquanto a bola está no lançador. Lance com a força certa para a bola passar por ela e ganhe 3.000 pontos."],
        ["Esse pinball tem tilt?", "Não. Aqui não dá para empurrar nem sacudir a mesa, então você nunca perde uma bola por isso. No Fácil, os rebotes ficam sempre acesos e, depois do lançamento, a bola perdida é devolvida por mais tempo."],
        ["Esse pinball é grátis?", "Sim. Jogue grátis no navegador do celular, tablet ou computador, sem download e sem conta."],
        ["Posso jogar pinball online contra alguém?", "Sim. Escolha Corrida para uma disputa de pontos de 3 minutos: vocês dois têm a mesma mesa e a mesma sorte, e vence a maior pontuação. Envie um link para jogar com um amigo."],
      ],
    },
    whackamole: {
      intro:
        "Acerte a Toupeira é o clássico jogo de whack a mole na margem ensolarada de um lago: as toupeiras saem dos buracos de lama e você acerta elas com um martelo de brinquedo antes que se escondam de novo. Toupeiras douradas valem mais, a tartaruga dorminhoca tira pontos e cada rodada dura 60 segundos. Jogue grátis no celular ou no computador, faça a rodada diária ou dispute uma corrida online com um amigo.",
      howTo: [
        "Toque (ou clique) numa toupeira enquanto ela está fora do buraco. No computador você também pode usar as teclas Q W E, A S D e Z X C, uma para cada buraco, na mesma posição dos buracos.",
        "Uma toupeira marrom vale 10 pontos e uma toupeira dourada de coroa vale 50. As douradas se escondem mais rápido, então pegue elas primeiro.",
        "Não acerte a tartaruga dorminhoca de touca: ela tira 25 pontos e acaba com o seu combo. Deixe ela descer de novo.",
        "Acerte toupeiras seguidas para fazer combo: 5 seguidas dobram seus pontos, 10 triplicam e 20 multiplicam por quatro. Se uma toupeira escapar, o combo recomeça. Tocar num buraco vazio não tira nada.",
        "As toupeiras saem mais rápido e se escondem mais cedo conforme os 60 segundos passam. No fim você ganha estrelas pela pontuação: o Fácil tem 6 buracos, o Médio e o Difícil têm 9.",
      ],
      tips: [
        "Deixe o dedo ou o martelo perto do meio: assim todo buraco fica perto.",
        "Quando houver duas toupeiras de fora, acerte primeiro a que saiu antes. Ela vai se esconder primeiro.",
        "Pegue sempre a toupeira dourada primeiro: ela vale cinco toupeiras marrons, e mais com combo.",
        "Quando aparecer algo verde, olhe antes de tocar. A tartaruga é mais larga que uma toupeira e usa uma touca azul.",
        "O combo vale mais que qualquer toupeira sozinha: com combo de 20, cada toupeira vale 40 pontos.",
        "Com dificuldade? Ligue o Me ensina: o Hops aponta a próxima toupeira antes de ela sair, avisa da tartaruga e deixa a rodada um pouco mais lenta. Rodadas com ajuda são treino e não contam como recorde.",
      ],
      faq: [
        ["Como se joga Acerte a Toupeira (whack a mole)?", "As toupeiras saem dos buracos por um instante e você acerta elas antes que se escondam. Cada toupeira acertada soma pontos. No GameLake a rodada dura 60 segundos, as toupeiras douradas valem 50 pontos, as marrons 10, e acertar a tartaruga tira 25."],
        ["Esse jogo da toupeira é grátis?", "Sim. É grátis no navegador do celular, tablet ou computador, sem download e sem cadastro."],
        ["Como fazer muitos pontos?", "Faça combos. Cinco acertos seguidos dobram os pontos e vinte seguidos multiplicam por quatro, então não deixar nenhuma toupeira escapar vale mais do que só ser rápido. Pegue todas as douradas e nunca acerte a tartaruga."],
        ["O que muda no Fácil, Médio e Difícil?", "O Fácil tem 6 buracos e toupeiras lentas que ficam de fora quase dois segundos. O Médio tem 9 buracos e até três toupeiras ao mesmo tempo. O Difícil tem 9 buracos, toupeiras que no fim se escondem em meio segundo e mais tartarugas."],
        ["Dá para jogar com um amigo?", "Sim. Abra a aba Corrida e mande o link para o seu amigo, ou espere uma partida rápida. Vocês dois recebem exatamente as mesmas toupeiras na mesma hora durante 60 segundos, veem a pontuação do outro ao vivo e quem fizer mais pontos vence."],
        ["O que é a rodada diária?", "Todo dia todo mundo joga a mesma rodada Média, com as mesmas toupeiras saindo dos mesmos buracos. Jogue para manter sua sequência diária e comparar pontuações."],
        ["Tem uma versão clássica de fliperama?", "Ligue o Visual clássico embaixo do jogo para ver uma máquina de fliperama vermelha com números luminosos para os pontos e o tempo. As regras são as mesmas."],
      ],
    },
    airhockey: {
      intro:
        "Jogue Air Hockey grátis online: deslize sua vitória-régia por uma mesa de lago cristalina e acerte a pérola no gol do Hops. Quem fizer 7 primeiro vence. Hops no Fácil, Médio e Difícil, 2 jogadores no mesmo celular ou computador, um modo Me ensina e um Visual clássico retrô. Sem download, feito para o celular.",
      howTo: [
        "Arraste sua vitória-régia na sua metade da mesa (a de baixo no celular, a esquerda no computador). Com mouse, é só mover; também dá para usar W A S D ou as setas.",
        "Acerte a pérola no gol do Hops, a abertura do outro lado da mesa. Você não pode passar da linha do meio, então espere a pérola vir para o seu lado.",
        "Bata atravessando a pérola em vez de só encostar: a velocidade da vitória-régia passa para a pérola, então um golpe rápido dá um chute rápido.",
        "Proteja o seu gol entre os chutes. Fique na linha entre a pérola e o meio do seu gol, um pouco à frente.",
        "Cada gol vale um ponto, e quem sofreu o gol saca em seguida. Quem fizer 7 gols primeiro vence a partida.",
      ],
      tips: [
        "Tabelas vencem um goleiro parado no meio: mire numa borda lateral e a pérola entra num ângulo difícil de defender.",
        "Não persiga a pérola até o lado do Hops. Bata e volte logo para a frente do seu gol.",
        "Nunca empurre a pérola pela frente na direção do seu próprio gol. Se ela estiver atrás da vitória-régia, dê a volta primeiro.",
        "Uma pérola lenta do seu lado é um chute livre: fique atrás dela, mire no lado do gol que o Hops não cobre e bata.",
        "No Fácil, o Hops não consegue ler tabelas. No Difícil consegue, então misture chutes retos e tabelas para confundi-lo.",
        "Aprendendo? Toque em Me ensina: o Hops marca onde ficar ou qual chute dar, com uma linha pontilhada para a pérola e uma frase explicando o porquê. A pérola fica um pouco mais lenta e as partidas com ajuda são treino, então não contam no seu histórico.",
        "Ative o Visual clássico para jogar numa mesa de fliperama branca com furinhos de ar, rebatedores vermelho e azul e placar de LED.",
      ],
      faq: [
        ["Como se joga Air Hockey?", "Cada jogador tem um rebatedor (aqui, uma vitória-régia) na sua metade da mesa. Acerte o disco (a pérola) no gol adversário e não deixe entrar no seu. Cada gol vale um ponto e quem fizer 7 primeiro vence."],
        ["Quais são as regras básicas do hockey de mesa?", "Fique na sua metade, marque colocando o disco inteiro no outro gol, e quem sofreu o gol saca. Neste jogo a partida vai até 7 gols, que também é a duração comum nas mesas de verdade."],
        ["Como ganhar no air hockey?", "Primeiro defenda: mantenha o rebatedor entre o disco e o meio do seu gol. Depois ataque com tabelas nas bordas e chutes retos e rápidos no lado do gol que o adversário não cobre."],
        ["Dá para jogar em dois no mesmo aparelho?", "Sim. Escolha 2 jogadores. No celular, um jogador fica com a metade de baixo e o outro com a de cima. No computador, o jogador 1 usa o mouse ou W A S D e o jogador 2 as setas."],
        ["O Air Hockey é grátis?", "Sim. Jogue grátis no navegador do celular, tablet ou computador, sem download e sem conta."],
        ["Tem versão para crianças?", "Sim. No Fácil, o Hops é lento e costuma chegar atrasado, então as crianças conseguem ganhar, e o Me ensina mostra onde ficar e onde chutar."],
      ],
    },
    dinorun: {
      intro:
        "Jogue o jogo do dinossauro grátis: em Dino Run um dino fofo corre sem parar pela margem do lago. Pule juncos, pedras e troncos, abaixe sob as libélulas e vá o mais longe que puder enquanto a velocidade sobe e o dia vira noite. Funciona no celular e no computador, com um visual clássico em pixels.",
      howTo: [
        "Toque na margem (ou aperte Espaço ou ↑) para pular. Segure para um pulo mais alto e mais longo: você vai precisar dele nos troncos compridos e em dois obstáculos seguidos.",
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
        ["Tem um visual clássico?", "Sim. Ligue o Visual clássico para ver pixels cinza no fundo branco, no estilo do famoso jogo do dinossauro sem internet dos navegadores, com dino e obstáculos próprios em pixels. À noite as cores se invertem."],
        ["Dá para apostar corrida com um amigo?", "Sim. Escolha Corrida para correr o mesmo percurso que outro jogador ao mesmo tempo. Você vê o dino fantasma dele ao seu lado, e vence quem for mais longe. O servidor repete cada pulo e cada abaixada para conferir a distância, então ninguém consegue trapacear."],
        ["É grátis?", "Sim. Jogue grátis no navegador do celular, tablet ou computador, sem download e sem cadastro."],
      ],
    },
    pingpong: {
      intro:
        "Jogue ping pong grátis online contra o sapo Hops numa mesa que flutua na lagoa. Mova a raquete, dê ângulo com a borda, deslize para dar efeito e vença o rali enquanto a bola acelera. Ganha quem fizer 11 pontos com dois de vantagem. Escolha Fácil, Médio ou Difícil, jogue em 2 no mesmo celular ou teclado, ou jogue online com um amigo em tempo real.",
      howTo: [
        "Arraste em qualquer lugar da mesa para mover a raquete. No computador, use o mouse, W/S ou as setas.",
        "Rebata a bola para passar pela raquete do Hops. O ponto onde ela bate na raquete define o ângulo: o meio manda reto, as bordas mandam para os lados.",
        "Mexa a raquete ao bater para dar efeito: a bola faz curva no caminho. O rali fica mais rápido a cada batida.",
        "Se a bola passa de uma raquete, o outro jogador ganha o ponto. O saque troca a cada dois pontos e, a partir de 10–10, a cada ponto.",
        "Ganha quem fizer 11 pontos, mas é preciso ter dois de vantagem. Escolha Fácil, Médio ou Difícil, 2 jogadores num aparelho, ou Online.",
      ],
      tips: [
        "Olhe as bordas laterais: a bola rebate com o mesmo ângulo, então vá para onde ela vai voltar, não para onde aponta agora.",
        "Use as bordas da raquete. Uma bola com muito ângulo é bem mais difícil para o Hops alcançar do que uma devolvida pelo meio.",
        "Mire longe do Hops. Se a raquete dele está à esquerda, mande a bola para o lado direito da mesa.",
        "Depois de cada batida, volte para o meio. De lá você alcança os dois lados.",
        "Nos ralis longos a bola não para de acelerar, então comece a se mexer assim que o Hops bater.",
        "Aprendendo? Toque em Me ensina: o Hops desenha o caminho da bola, um ponto brilhando onde ela vai chegar e uma raquete fantasma onde a sua deve ficar, com uma frase explicando por quê. O jogo fica um pouco mais lento e as partidas com ajuda são treino: não contam como vitória.",
        "Ligue o Visual clássico para uma tela de fliperama em preto e branco, com raquetes retas, bola quadrada e números de pixel.",
      ],
      faq: [
        ["Como se joga ping pong online?", "Mova a raquete para a bola bater nela e passar pela do adversário. No celular arraste; no computador use o mouse, W/S ou as setas. Você ganha um ponto sempre que a bola passa da outra raquete; vence quem fizer 11 com dois de vantagem."],
        ["Como dar efeito na bola?", "Mexa a raquete para o lado no momento em que ela bate na bola. Quanto mais rápido o movimento, mais a bola faz curva."],
        ["Dá para jogar em dois no mesmo aparelho?", "Sim. Escolha 2 jogadores: no celular, o jogador 1 arrasta na metade de baixo e o jogador 2 na de cima. No computador a mesa fica de lado e o jogador 1 usa W e S, o jogador 2 as setas."],
        ["Posso jogar ping pong online com um amigo?", "Sim. Escolha Online, depois Jogar com um amigo, e envie o link. Vocês jogam ao mesmo tempo, cada um na sua tela; a mesa marca os pontos e julga cada batida, então é justo mesmo numa conexão mais lenta. A Partida rápida encontra um adversário aleatório."],
        ["O Hops é difícil?", "No Fácil o Hops é lento e erra a bola com frequência, bom para começar. O Médio é um jogo equilibrado, e no Difícil ele reage rápido, mira longe de você e usa efeito."],
        ["Este jogo de ping pong é grátis?", "Sim. Jogue grátis no navegador do celular, tablet ou computador, sem download e sem conta."],
      ],
    },
    mancala: {
      intro:
        "Jogue Mancala grátis online num tabuleiro de madeira entalhada que flutua na lagoa. Pegue as pérolas de uma das suas covas e semeie pelo tabuleiro, uma em cada cova. Se a última cair no seu depósito, você joga de novo; se cair numa cova vazia sua, você captura. Jogue contra o sapo Hops no fácil, médio ou difícil, com um amigo na mesma tela ou online, ou resolva o desafio diário.",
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
        "Ative o visual clássico para jogar num tabuleiro de madeira escura com pedras de vidro.",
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
        "Jogue Copas (Hearts) grátis contra o sapo Hops e seus amigos Pip e Shelly. Passe três cartas, siga o naipe e fuja das copas e da dama de espadas: cada copas vale 1 ponto e a dama 13. Leve os 26 e você atira na lua. O jogo termina quando alguém chega a 100, e vence quem tiver menos pontos. Escolha Fácil, Médio ou Difícil, jogue a mão do dia ou jogue online com 2 a 4 amigos.",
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
        "Ligue o visual clássico para jogar no feltro verde, com cartas brancas, janela de pontos cinza e as cartas quicando quando você vence.",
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
        "Jogue Spades grátis online em dupla com o Hops, o sapo, contra Pip e Shelly. Aposte quantas vazas vai fazer, siga o naipe e corte com espadas, que vencem qualquer outro naipe. Cumpra a aposta da sua dupla para ganhar 10 pontos por vaza, evite vazas a mais (sobras) ou aposte Nil e não faça nenhuma. Vence a primeira dupla que chegar a 500, ou a 250 na partida curta. Escolha Fácil, Médio ou Difícil, experimente a mão do dia ou jogue Spades online com amigos.",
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
        "Ligue o visual clássico para jogar numa mesa de feltro verde com cartas brancas e uma janela de pontos cinza.",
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
        "Jogue Paciência Pirâmide grátis online: 28 cartas viradas para cima formam uma pirâmide de sete fileiras, e você a limpa tirando pares de cartas descobertas que somam 13. O rei vale 13 sozinho. Cada mão foi conferida por um solucionador e pode ser vencida. Escolha Fácil, Médio ou Difícil (quantas vezes você pode passar pelo monte), jogue a mão do dia ou ligue o visual clássico.",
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
        "Ligue o visual clássico para jogar no feltro verde com cartas brancas e as cartas quicando quando você limpa a pirâmide.",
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
  },
};

export default pt;
