/** Banco de palavras cruzadas em português: "PALAVRA|dica" por linha (sem acentos ou til; mantém o Ç). */
const bank = `
ABACAXI|Fruta tropical com coroa
ABELHA|Faz o mel
AGULHA|Serve para costurar
ALHO|Dente de cheiro forte
ANEL|Joia para o dedo
ARANHA|Tece teia com oito patas
ARCO|Lança flechas
AREIA|Cobre a praia
ARROZ|Acompanha o feijão
ARVORE|Tem tronco, galhos e folhas
ASA|O pássaro usa para voar
AVIAO|Voa com passageiros
AÇUCAR|Adoça o café
BALAO|Sobe cheio de gás
BALEIA|Maior mamífero do mar
BANCO|Assento comprido da praça
BANHEIRA|Para tomar banho deitado
BARCO|Navega na água
BICICLETA|Duas rodas e pedais
BIGODE|Pelo acima da boca
BISCOITO|Doce assado e crocante
BOLA|Chutada no futebol
BOLO|Doce de aniversário
BOLSA|Carregada no ombro
BORBOLETA|Inseto de asas coloridas
BOTA|Calçado de cano alto
BOTAO|Fecha a camisa
BRUXA|Voa de vassoura
CABRA|Animal com chifres e barba
CACTO|Planta espinhosa do deserto
CADEIRA|Assento com encosto
CAFE|Bebida preta da manhã
CAIXA|Embalagem de papelão
CAMA|Móvel para dormir
CAMELO|Animal do deserto com corcovas
CAMINHO|Trilha para andar
CANETA|Escreve com tinta
CANGURU|Pula e tem bolsa
CARACOL|Leva a casa nas costas
CARTA|Vai dentro do envelope
CASTELO|Casa do rei
CAVALO|Galopa com cavaleiro
CAVERNA|Buraco na montanha
CEBOLA|Faz chorar ao cortar
CENOURA|O coelho adora
CEREJA|Fruta pequena e vermelha
CHAPEU|Vai na cabeça
CHAVE|Abre a porta
CHUVA|Água que cai das nuvens
CHUVEIRO|Banho de pé
CIRCO|Show com palhaços
COELHO|Orelhudo que pula
COFRE|Guarda o dinheiro
COLAR|Joia para o pescoço
COMETA|Viajante gelado com cauda
COPO|Para beber água
CORAÇAO|Bate no peito
CORDA|Serve para amarrar
COROA|Usada pela rainha
CORUJA|Ave da noite
COZINHA|Onde se faz a comida
DADO|Cubo com pontos
DEDO|São cinco em cada mão
DENTE|Escovado todo dia
DESERTO|Lugar seco e de areia
DIAMANTE|A pedra mais dura
DRAGAO|Monstro que solta fogo
ESCADA|Serve para subir
ESCOLA|Lugar de aprender
ESPADA|Arma do cavaleiro
ESPELHO|Mostra o seu reflexo
ESTRELA|Brilha à noite
FADA|Ser mágico com asas
FAROL|Torre que guia os navios
FEIJAO|Grão do prato brasileiro
FLAUTA|Instrumento de sopro
FLOR|A rosa é uma
FLORESTA|Muitas árvores juntas
FOCA|Animal marinho que bate palmas
FOGO|Queima e esquenta
FOGUETE|Vai para o espaço
FORMIGA|Inseto trabalhador
FRUTA|Maçã ou banana
GALINHA|Põe ovos
GATO|Mia
GELO|Água congelada
GIGANTE|Pessoa enorme das histórias
GIRAFA|Animal de pescoço longo
GIRASSOL|Flor amarela que segue o sol
GRAMA|Cobre o jardim
GUARDA|Vigia que protege um lugar
GUITARRA|Instrumento de seis cordas
IGLU|Casa de gelo
ILHA|Terra cercada de água
INSETO|Tem seis patas
INVERNO|Estação mais fria
JACARE|Réptil de boca grande
JANELA|Abertura com vidro
JARDIM|Lugar com flores
JOANINHA|Besouro vermelho de pintas pretas
LAGO|Água cercada de terra
LAPIS|Escreve e apaga
LARANJA|Fruta e cor
LEAO|Rei da selva
LEITE|Bebida branca da vaca
LIMAO|Fruta azeda
LIVRO|Tem páginas para ler
LOBO|Uiva para a lua
LUA|Brilha à noite no céu
LUVA|Esquenta a mão
MACACO|Adora banana
MALA|Leva roupas na viagem
MAMAO|Fruta laranja com sementes pretas
MANTEIGA|Passa no pão
MAPA|Desenho de um lugar
MAR|Água salgada sem fim
MARTELO|Bate o prego
MEL|Feito pelas abelhas
MELANCIA|Verde por fora, vermelha por dentro
MESA|Móvel para comer
MOCHILA|Bolsa das costas
MOEDA|Dinheiro de metal
MONTANHA|Elevação muito alta
MORANGO|Fruta vermelha com sementes por fora
MORCEGO|Voa à noite de cabeça para baixo
MUSEU|Prédio com obras de arte
NARIZ|Serve para cheirar
NATAL|Festa de 25 de dezembro
NAVIO|Barco grande
NEVE|Flocos brancos do inverno
NINHO|Casa do passarinho
NOZ|Fruto seco enrugado
NUVEM|Algodão branco do céu
OCEANO|Mar enorme
OLHO|Serve para ver
ONDA|Movimento do mar
ORELHA|Serve para ouvir
OURO|Metal amarelo precioso
OVELHA|Dá lã
OVO|A galinha bota
PALACIO|Casa dos reis
PALHAÇO|Faz rir no circo
PANELA|Cozinha o arroz
PAO|Feito na padaria
PAPAGAIO|Ave que fala
PATO|Faz quá-quá
PEDRA|Pedaço de rocha
PEIXE|Nada com barbatanas
PENTE|Arruma o cabelo
PERA|Fruta em forma de sino
PIANO|Teclas pretas e brancas
PINGUIM|Ave que não voa e nada
PIPA|Voa presa a uma linha
PIRATA|Ladrão do mar
PISCINA|Para nadar no verão
PLANETA|A Terra é um
PLANTA|Cresce no vaso
PONTE|Atravessa o rio
PORTA|Abre para entrar
POLVO|Tem oito braços
PRAIA|Areia junto ao mar
PRATO|Onde se serve a comida
QUEIJO|O rato adora
RAINHA|Esposa do rei
RAIO|Luz da tempestade
RATO|Roedor pequeno
RELOGIO|Marca as horas
RIO|Corre para o mar
ROBO|Máquina que imita pessoas
RODA|Gira no carro
ROSA|Flor com espinhos
SABAO|Faz espuma
SAL|Tempero branco
SANDALIA|Calçado aberto de verão
SAPATO|Vai no pé
SAPO|Coaxa na lagoa
SEMENTE|Dela nasce a planta
SINO|Toca na igreja
SOL|Estrela que nos ilumina
SOMBRA|Silhueta escura
SOPA|Prato quente de colher
TAMBOR|Toca com baquetas
TARTARUGA|Réptil de casco
TELEFONE|Serve para ligar
TELHADO|Parte de cima da casa
TESOURA|Corta papel
TESOURO|Baú do pirata
TIGRE|Gato grande listrado
TOMATE|Vermelho na salada
TORRE|Construção alta
TREM|Anda nos trilhos
TROMBETA|Instrumento de metal
TUBARAO|Peixe de dentes afiados
TUNEL|Passa sob a montanha
UVA|Cresce em cachos
VACA|Dá leite
VALE|Terra entre montanhas
VASSOURA|Varre o chão
VELA|Ilumina com pavio
VERAO|Estação mais quente
VIOLAO|Instrumento de cordas do samba
VIOLINO|Tocado com arco
VULCAO|Montanha que solta lava
ZEBRA|Cavalo listrado
`;

export default bank;
