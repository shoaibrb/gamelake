import type { LegalSet } from "./types";

const pt: LegalSet = {
  updatedLabel: "Última atualização",
  about: {
    title: "Sobre o GameLake",
    description: "O GameLake é um site de jogos grátis no navegador: {games} jogos para jogar sozinho, com amigos online ou no mesmo aparelho, em 12 idiomas.",
    sections: [
      {
        heading: "O que é o GameLake",
        body: [
          "O GameLake é um site de jogos grátis que roda no navegador do celular, tablet ou computador. São {games} jogos, todos feitos por nós, cada um com seu próprio visual e som.",
          "Categorias: jogos de cartas, de tabuleiro, de quebra-cabeça, de palavras, arcade, io e idle, além de jogos para casais e festas.",
        ],
      },
      {
        heading: "Jogue junto",
        body: [
          "{online} jogos podem ser jogados online. Mande para um amigo um link ou um código de seis letras, publique um desafio aberto ou jogue no mesmo aparelho. Se ninguém entrar, o Hops ocupa o lugar vazio.",
          "Com uma conta você adiciona amigos, vê quem está online e conversa em mesas privadas (13+).",
        ],
      },
      {
        heading: "Novidade todo dia",
        body: [
          "{daily} jogos têm um desafio diário, igual para todos naquele dia. Mantenha a sequência, suba de nível, ganhe recompensas e suba nos rankings.",
        ],
      },
      {
        heading: "Doze idiomas",
        body: [
          "Inglês, espanhol, português, turco, francês, alemão, polonês, italiano, holandês, sueco, japonês e coreano. Os jogos de palavras usam listas reais de cada idioma: uma cruzadinha em português é uma cruzadinha em português.",
        ],
      },
      {
        heading: "Justo de verdade",
        body: [
          "Quem decide é a habilidade. Quebra-cabeças, cartas e fases vêm só das regras do jogo, nunca do seu jeito de jogar, então nada é ajustado para você perder. Travou? Toque no Hops para Me ensina: ele mostra a próxima jogada e o porquê.",
          "Os anúncios nunca aparecem dentro de um jogo nem na página inicial. Os guias e as páginas de jogos podem mostrar anúncios da Google ao redor do conteúdo.",
        ],
      },
      {
        heading: "Do seu jeito",
        body: [
          "Jogue como convidado sem preencher nada. Uma conta pede só nome de usuário e senha, sem e-mail, e guarda seu progresso em todos os aparelhos. Qualquer jogo pode ser salvo para jogar offline.",
        ],
      },
      {
        heading: "Quem faz o GameLake",
        id: "contact",
        body: [
          "O GameLake é independente e cria os próprios jogos. Ideias, bugs ou perguntas: [hello@gamelake.com](mailto:hello@gamelake.com).",
        ],
      },
      {
        heading: "Avisos de código aberto",
        body: [
          "As listas de palavras usam dados do wordfreq, de Robyn Speer e colaboradores (CC BY-SA 4.0). A análise de partidas do Xadrez usa o [Stockfish](https://stockfishchess.org) (GNU GPL v3; [licença e código](https://gamelake.com/stockfish/README.txt)).",
        ],
      },
    ],
  },
  privacy: {
    title: "Política de Privacidade",
    description: "O que o GameLake armazena no seu dispositivo e nos servidores, por quê, por quanto tempo, suas opções e direitos, e como apagar.",
    updated: "2026-12-04",
    sections: [
      {
        heading: "Resumindo",
        body: [
          "O GameLake recolhe o mínimo possível. Não precisa de nos dar o seu nome nem o seu email para jogar. Não vendemos os seus dados e pode eliminar a sua conta e as suas pontuações a qualquer momento. Os anúncios nunca aparecem dentro de um jogo; os guias e as páginas de jogos podem mostrar anúncios da Google ao redor do conteúdo, que só usam cookies com o seu consentimento quando a lei o exige.",
        ],
      },
      {
        heading: "Quem administra o GameLake",
        body: ["O GameLake (gamelake.com) é responsável pelos dados descritos aqui. Contato: hello@gamelake.com."],
      },
      {
        heading: "O que fica armazenado no seu dispositivo",
        body: [
          "Para os jogos funcionarem, guardamos algumas coisas no armazenamento local do seu navegador: seu progresso e seus jogos salvos, configurações como o som, seu nível, XP e os prêmios que você usa e, depois que você termina uma partida, uma chave de sessão aleatória que vincula este dispositivo ao seu jogador convidado ou à sua conta.",
          "Enquanto uma aba está aberta, ela também guarda um pequeno marcador dos dados mais recentes que recebeu do nosso banco de dados, para que as próximas páginas que você abrir mostrem suas pontuações e configurações mais recentes. Ele não contém nada sobre você e é apagado quando você fecha a aba.",
          "Essas informações ficam no seu dispositivo. Você pode removê-las a qualquer momento limpando os dados deste site no seu navegador.",
        ],
      },
      {
        heading: "O que fica armazenado nos nossos servidores",
        body: [
          "Perfil de jogador: um ID de jogador aleatório, seu apelido (um aleatório como \"Ripple902\" até você mudar), seu nível, os prêmios que você usa e o progresso nos jogos, para que tudo possa ser restaurado em outro dispositivo. Também guardamos um país aproximado (um código de duas letras da Cloudflare, nunca o seu IP nem a cidade), que a nossa equipa vê junto ao seu perfil.",
          "Conta (só se você criar uma): seu nome de usuário e uma senha protegida por hash seguro. Nunca armazenamos a sua senha em si, e um endereço de e-mail só se você adicionar um ou entrar com Google ou Discord (veja abaixo). Se você não conseguir entrar na sua conta, nossa equipe pode criar um link de uso único (vale uma vez, por 24 horas) para você escolher uma senha nova; nunca a vemos. Guardamos um registro das mudanças que nossa equipe faz numa conta, como uma pontuação corrigida ou uma recompensa dada, até a conta ser apagada. Alguns jogos também guardam uma cópia do seu jogo salvo na sua conta, para você continuar em outro dispositivo (por enquanto: Puddle to Sea, Starseed, Candy Counter, Lantern Night, Scribble Scuffle, Armory Range). Ela é substituída sempre que você joga e apagada junto com a sua conta.",
          "Pontuações: o jogo, o modo, a pontuação, se você venceu e quando jogou, para que os rankings e o seu histórico funcionem. Seu apelido, nível, moldura e título aparecem publicamente nos rankings.",
          "Ligas (com conta): cada partida terminada soma pontos de liga no nosso servidor a partir do jogo, do modo, se você venceu e do dia; os jogos online são somados pelo servidor das mesas. Guardamos seus pontos, sua liga e seu grupo de cada semana, os dias em que jogou, como terminou cada semana (posição e se subiu ou desceu), os prêmios de liga, os jogos em que ganhou pontos e as cutucadas entre amigos (uma por dia). Seu apelido, bandeira, nível, moldura, pontos e dias jogados aparecem para os outros jogadores do seu grupo e nos placares. As contagens diárias são apagadas após 3 dias e as cutucadas após 2; o histórico semanal fica enquanto você tiver conta e é apagado com ela. Este aparelho lembra as posições do seu grupo que você viu por último (gl-lb-seen) e as partidas que faltam enviar (gl-league-q).",
          "Contagens de uso anônimas: todo dia contamos quantas vezes as páginas são abertas e os jogos são iniciados e terminados, por idioma e tipo de dispositivo (celular, tablet ou computador). Essas contagens não são vinculadas a você, ao seu dispositivo nem ao seu endereço IP. Para distinguir visitantes de páginas vistas, cada visita também recebe um código diário: um código de mão única criado a partir do seu endereço IP e do tipo de navegador, misturados com uma chave aleatória que muda todo dia e depois é apagada. Nunca guardamos o endereço IP; o código não permite identificar você, muda de um dia para o outro e é apagado após 35 dias.",
          "Atividade de visitas e partidas: durante uma visita registramos quais jogos você abre, começa, termina ou abandona, quanto tempo joga ativamente (só enquanto a página está aberta e você a está usando) e se você compartilha um jogo, convida alguém ou pede revanche, junto com o código do país, o tipo de dispositivo, o idioma e de onde você veio (por exemplo, um buscador, o app que abriu o link ou as etiquetas de campanha do link) e a página em que você entrou. Se você tem uma conta ou um perfil de convidado, isso fica ligado a ele para que nossa equipe possa ver a atividade de um jogador. Para contar quem volta usamos um cookie, gl_v, com um código aleatório. Ele só é enviado ao nosso endereço de contagem, dura 13 meses e é renovado quando você volta. Onde a lei exige consentimento (UE/EEE, Reino Unido, Suíça, Turquia e Brasil), ele só é criado depois que você aceita no aviso de cookies, e nunca se o seu navegador enviar o sinal Global Privacy Control; se você recusar depois, ele é apagado na sua próxima visita. Para deixar os robôs de fora, também verificamos se uma visita vem da rede de um data center. Esses registros são apagados após 13 meses. Também contamos quando o logotipo ou o botão de um patrocinador é exibido ou tocado, e quando uma recompensa patrocinada é conquistada ou usada, para informar totais aos patrocinadores; eles nunca sabem quem você é. Em cada partida também contamos quantas vezes você toca na tela ou aperta uma tecla no jogo e anotamos se você saiu com a tela inicial ainda aberta, para ver onde um jogo perde jogadores. Quando publicamos uma notificação (no sino de Perfil ou como um cartão no canto da página), contamos quando ela é mostrada, fechada ou quando o botão dela é tocado. O seu navegador lembra quais notificações você viu e fechou (gl-notice-seen, gl-notice-closed, gl-notice-shown) e, se você tiver uma conta, as que fechou ficam salvas com o seu progresso para continuarem fechadas nos seus outros aparelhos. Quando você compartilha ou abre um link de convite, cria ou entra numa mesa online, ou joga uma partida rápida, também guardamos o código curto dessa mesa e se você conseguiu um lugar (e, se não, por quê: por exemplo, a mesa estava cheia ou nosso servidor não respondeu), para que nossa equipe veja quais convites funcionam e quem jogou com quem. Também anotamos o fuso horário do seu dispositivo (por exemplo, UTC+3), para que nossa equipe veja os horários de jogo no seu próprio horário. Em alguns jogos também anotamos até onde uma partida chegou (por exemplo, qual pergunta, carta ou fechadura você alcançou), para ver onde as pessoas param. Também registramos quais páginas você abre durante uma visita (por exemplo um guia, um jogo ou uma página de categoria), em que ordem e quanto tempo você passa ativamente em cada uma, para ver quais páginas as pessoas leem e se depois vão jogar. Esses registros de páginas são apagados após 100 dias.",
          "Relatórios de erro: se algo der errado em uma página, ela nos envia a mensagem de erro, a página e o jogo, a versão do site e uma breve descrição do dispositivo (como \"iOS, Safari, celular\"), para que possamos corrigir. Nada que identifique você é incluído, e os relatórios são apagados após 30 dias.",
          "Registros de segurança: para impedir que alguém tente adivinhar senhas ou sobrecarregar o site, registramos por um curto período o endereço IP usado nas tentativas de login, cadastro e criação de convidado. Esses registros são apagados após 24 horas.",
        ],
      },
      {
        heading: "Entrar com Google, Discord ou e-mail",
        body: [
          "Você pode se cadastrar ou entrar com Google ou Discord em vez de uma senha. Nesse caso recebemos deles o número da sua conta lá, o nome que você usa lá e seu endereço de e-mail (do Discord só se o Discord o tiver verificado). Usamos esses dados só para você entrar, para mostrar o nome na primeira vez e para o \"Esqueceu a senha?\" chegar até você. Nunca publicamos nada por você nem recebemos seus contatos ou sua senha. Você pode desligar Google ou Discord em Eu › Configurações › Formas de entrar (desde que sobre uma forma de entrar); excluir a conta apaga tudo.",
          "Se você mesmo adicionar um e-mail, mandamos uma mensagem com um link para confirmá-lo; o link vale por 24 horas. Quando você usa \"Esqueceu a senha?\", mandamos um link para o e-mail da sua conta para você mesmo escolher uma senha nova; ele vale uma vez, por 30 minutos. Não mandamos nenhum outro e-mail nem colocamos você em listas de e-mail. Os e-mails saem pelo serviço de e-mail da Cloudflare.",
        ],
      },
      {
        heading: "Chat em mesas privadas",
        body: [
          "Nas mesas abertas pelo link de um amigo, jogadores com conta que já terminaram 3 partidas online podem escrever mensagens; as mesas de partida rápida só têm emotes prontos. O chat é para maiores de 13 anos.",
          "Guardamos cada mensagem escrita com seu ID de jogador, nome de usuário, código da mesa, jogo e horário, incluindo as mensagens que nosso filtro automático bloqueou (nunca mostradas a ninguém). Elas ficam guardadas por 30 dias para analisarmos denúncias e proteger os jogadores, e depois são apagadas. Se um jogador for denunciado, advertido, silenciado ou bloqueado, as mensagens dele ficam guardadas com esse caso por até 1 ano.",
          "Se alguém denunciar um jogador, a denúncia guarda uma cópia das mensagens recentes da mesa. Denúncias, silenciamentos e banimentos, e qualquer recurso que você enviar, ficam guardados por 1 ano como registro de como os tratamos, e podem ser compartilhados com as autoridades se a lei exigir. Ocultar as mensagens de alguém muda só a sua tela e não é guardado.",
          "Para que jogadores bloqueados não possam simplesmente criar outra conta, também guardamos uma impressão codificada da rede de onde você escreve: um hash de mão única, com chave, do seu endereço IP (o endereço em si nunca é guardado). Ela é apagada após 30 dias. Se uma conta for bloqueada, as impressões das redes dela ficam guardadas enquanto o bloqueio durar, no máximo 30 dias, e uma conta nova criada depois do bloqueio que escreva de uma delas fica retida até analisarmos. Contas criadas antes do bloqueio nunca são afetadas.",
          "O filtro e os silenciamentos automáticos rodam nos nossos servidores; uma pessoa da nossa equipe analisa denúncias e recursos. Você pode recorrer de um silenciamento ou banimento uma vez pelo chat.",
        ],
      },
      {
        heading: "Amigos, desafios e notificações",
        body: [
          "Antes de conversar ou adicionar amigos, perguntamos o ano em que você nasceu. Guardamos só se você tem 13 anos ou mais, nunca o ano: na sua conta e neste dispositivo (gl-age). Com menos de 13 não há chat nem amigos; todos os jogos, inclusive online, continuam funcionando. Para proteger crianças com menos de 13 anos, as mensagens do chat são verificadas automaticamente caso alguém diga que tem menos de 13, e os jogadores podem denunciar quem pareça ter menos de 13. Nossa equipe pode então ver o chat, os jogos e as pessoas com quem essa conta joga, e pode marcar a conta como menor de 13 ou perguntar a idade de novo.",
          "Com uma conta você pode adicionar amigos. Guardamos seus amigos, os pedidos de amizade (apagados após 60 dias sem resposta), os jogadores que você bloqueia e com qual conta você jogou online e quando (apagado após 90 dias; serve para \"vocês jogaram juntos\" e para saber quem pode te mandar pedidos). Suas escolhas de privacidade (quem pode mandar pedidos, quem pode te desafiar, quem vê você online) ficam na sua conta. Tudo começa privado, e tudo é apagado com a sua conta.",
          "Os desafios abertos que você posta ficam no nosso servidor de mesas por até 10 minutos com seu nome, nível e o jogo; nada mais é guardado. Seus amigos veem que você está online só enquanto o GameLake está aberto numa aba sua, e só se você permitir. Numa mesa online, os outros jogadores veem uma pequena bandeira do país de onde vem a sua conexão; a mesa a esquece ao fechar.",
          "Quando seus amigos podem ver que você está online, eles também veem em qual página de jogo você está (\"Jogando Xadrez\"); nada fica guardado quando você fecha. Numa partida entre duas contas guardamos quantas vezes cada um ganhou do outro nesse jogo (apagado após um ano), para Amigos mostrar \"você está 2–1 contra ela\".",
          "Se você ativar as notificações, guardamos o endereço push do seu navegador, o idioma e o fuso horário e, se você estiver conectado, sua conta, para que o desafio de um amigo ou o aviso de que alguém aceitou o seu cheguem até você. Todo push vai vazio; seu dispositivo nos pede o texto, que guardamos por 30 dias na sua caixa de notificações do Perfil. Não enviamos entre 23h e 8h no seu horário. Desative quando quiser em Perfil › Configurações.",
          "Em Perfil › Configurações você escolhe quais notificações recebe: desafios diários, sequência quase acabando (às 20h, pelo seu progresso salvo: último dia de diário, sequência e escudos), desafios e revanches, e recompensas desbloqueadas (como a coroa da semana passada). Guardamos essa escolha com o seu endereço de push e neste aparelho (gl-push-off). Com uma conta, desafios, sequência quase acabando e coroas também vão para a caixa de notificações do Perfil, mesmo com as notificações desligadas; este aparelho lembra o que você leu ou dispensou ali e quais recompensas viu serem desbloqueadas (gl-inbox-read, gl-inbox-hide, gl-rw-known, gl-rw-log). Seu progresso também guarda alguns números de cada mês (partidas jogadas, seu jogo favorito, sua maior sequência de diários, sua melhor posição semanal e as novas medalhas) para o resumo do mês no Perfil; a imagem do resumo é feita no seu aparelho e não vai a lugar nenhum, a não ser que você a compartilhe ou salve. Este aparelho lembra quando você abriu o Perfil pela última vez e a sua posição semanal (gl-me-seen, gl-me-rank0), para o card \"Enquanto você estava fora\" e as posições que você subiu nesta semana. Quando o jogador logo acima de você no ranking desta semana bate um dos seus recordes, Perfil e a caixa de avisos mostram isso, a partir das pontuações que já estão nos rankings; este aparelho lembra quando mostrou isso pela primeira vez (gl-rival-seen).",
        ],
      },
      {
        heading: "Se você enviar um jogo",
        body: [
          "Quando você envia um jogo pela página Para desenvolvedores, guardamos seu nome ou o nome do seu estúdio, seu email, o nome, a descrição, a categoria e os idiomas do jogo, os links que você informar, o idioma da página e quando você enviou. Usamos isso só para analisar o jogo e responder a você sobre ele, com o seu consentimento. Não colocamos você em nenhuma lista de emails.",
          "Guardamos os envios por até 12 meses depois de terminar a análise, ou por mais tempo se publicarmos o jogo (para poder dar o crédito). Peça em hello@gamelake.com e apagamos o seu antes. Para conter spam, o endereço IP usado para enviar o formulário fica nos nossos registros de segurança por até 24 horas.",
          "Jogos incorporados: quando um jogo do GameLake está incorporado em outro site, contamos quantas vezes ele carrega por dia e em qual site (só o nome de domínio), e quantas pessoas diferentes o viram naquele dia, com o mesmo código diário. Jogos incorporados não criam perfil de jogador nem enviam pontuações; o progresso fica no navegador.",
        ],
      },
      {
        heading: "Se você nos enviar um email",
        body: [
          "Quando você escreve para hello@gamelake.com, guardamos sua mensagem, seu endereço de email e seu nome como o seu app de email os envia, os anexos e as nossas respostas na nossa própria caixa de entrada, hospedada na Cloudflare (que também entrega os emails que enviamos). Usamos esses dados só para responder você e nunca colocamos você em uma lista de emails. Guardamos cada conversa por até 2 anos após a última mensagem; mensagens que apagamos ou marcamos como spam são excluídas após 30 dias. Peça e apagaremos as suas antes.",
        ],
      },
      {
        heading: "Se você apoiar o GameLake no Patreon",
        onlyWhen: "support",
        body: [
          "Se você decidir apoiar o GameLake no Patreon, os pagamentos são feitos pelo Patreon, de acordo com a política de privacidade dele; nunca vemos seu cartão nem seus dados bancários. Quando você conecta o Patreon à sua conta do GameLake, o Patreon nos informa só o número da sua conta no Patreon, se você apoia o GameLake e quanto por mês. Guardamos isso com a sua conta para ativar ou desativar suas vantagens e seu selo, e o Patreon nos avisa quando algo muda. Seu nome no GameLake pode aparecer no mural de apoiadores (nunca o valor); você pode escondê-lo ou desconectar o Patreon em Eu › Configurações, e tudo é apagado junto com a sua conta.",
        ],
      },
      {
        heading: "Por que usamos esses dados",
        body: [
          "Usamos esses dados apenas para rodar os jogos, salvar seu progresso, exibir os rankings, manter o site seguro e entender de quais jogos as pessoas gostam. Nossa base legal é a prestação do serviço que você solicita e o nosso legítimo interesse em mantê-lo seguro e melhorá-lo.",
        ],
      },
      {
        heading: "Cookies",
        body: [
          "O GameLake não usa cookies para jogar. Definimos um cookie de segurança para os administradores do site. Também usamos o Google Analytics (Google Ireland Limited e Google LLC), que define os cookies _ga e _ga_ seguido de um código. Duram até 2 anos e ajudam-nos a ver que páginas e jogos são usados, com o seu endereço IP anonimizado. Onde a lei exige o seu consentimento (UE/EEE, Reino Unido, Suíça, Turquia e Brasil) perguntamos uma só vez, com um aviso pequeno, e nada da Google é carregado se não aceitar; \"Recusar\" funciona tão bem como \"Aceitar\". Nos outros locais, incluindo os Estados Unidos, o Google Analytics funciona a menos que recuse. Em todo o lado pode mudar a escolha a qualquer momento em \"Definições de cookies\", no rodapé (ao recusar, os cookies são apagados), e respeitamos o sinal Global Privacy Control do seu navegador. Na UE/EEE, no Reino Unido e na Suíça, este aviso pode ser a mensagem de consentimento da Google, que também pergunta sobre os anúncios dos nossos guias (ver \"Anúncios nos guias\"). Nosso próprio contador de visitas também usa um cookie, gl_v (um código aleatório para contar quem volta, 13 meses), com as mesmas regras de consentimento. O nosso aviso também tem \"Mais opções\", onde você pode permitir a análise e os anúncios personalizados separadamente; com os anúncios personalizados desligados, os anúncios do GameLake não usam cookies para traçar seu perfil.",
        ],
      },
      {
        heading: "Anúncios nos guias",
        body: [
          "Os nossos guias de estratégia podem mostrar anúncios do Google AdSense (Google Ireland Limited e Google LLC). Os jogos em si e a página inicial nunca mostram anúncios. As páginas de jogos podem mostrá-los ao redor do jogo (ao lado, abaixo da fileira de jogos e ao lado do guia), nunca dentro dele; tudo o que esta seção diz sobre os guias vale também para elas. Nos guias, a Google e os seus parceiros de publicidade podem usar cookies e tecnologias semelhantes para mostrar anúncios, limitar quantas vezes os vê, medi-los e evitar fraudes e, se o permitir, escolher anúncios de acordo com os seus interesses. A Google atua como responsável independente por este tratamento; pode ver como a Google usa os dados em [policies.google.com/technologies/partner-sites](https://policies.google.com/technologies/partner-sites).",
          "Na UE/EEE, no Reino Unido e na Suíça pedimos o seu consentimento com a mensagem da Google, que indica as finalidades e os parceiros de publicidade; pode aceitar, recusar ou escolher, e mudar de ideias a qualquer momento em \"Definições de cookies\", no rodapé. Se recusar, os guias podem continuar a mostrar anúncios básicos que não usam cookies para traçar o seu perfil. Nos Estados Unidos pode desativar os anúncios personalizados com o link de privacidade que a Google mostra nos guias ou a qualquer momento em [myadcenter.google.com](https://myadcenter.google.com).",
          "Fornecedores terceiros, incluindo a Google, usam cookies para mostrar anúncios com base nas suas visitas anteriores ao GameLake ou a outros sites. O uso de cookies de publicidade permite à Google e aos seus parceiros mostrar-lhe anúncios com base nas suas visitas ao GameLake e/ou a outros sites da internet. Pode desativar a publicidade personalizada nas [Definições de anúncios](https://adssettings.google.com) da Google e desativar os cookies de alguns fornecedores terceiros para publicidade personalizada em [aboutads.info](https://www.aboutads.info/choices/) (na Europa, [youronlinechoices.eu](https://www.youronlinechoices.eu)).",
        ],
      },
      {
        heading: "Quem mais trata os dados",
        body: [
          "O site é hospedado pela Cloudflare, que entrega as páginas e armazena o banco de dados. Como qualquer serviço de hospedagem, a Cloudflare trata o seu endereço IP para entregar o site e protegê-lo contra ataques. Se aceitar os cookies de análise, a Google (Google Analytics) também recebe as suas visitas a páginas e um endereço IP anonimizado, e atua como nosso subcontratante; os dados podem ser transferidos para fora do seu país com as garantias padrão da Google. Com a mesma escolha, a Ahrefs (Ahrefs Pte. Ltd., Singapura) conta para nós as visitas a páginas com o Ahrefs Web Analytics: não usa cookies nem guarda nada no seu dispositivo, recebe o endereço da página, de onde você veio e o seu endereço IP (usado só para saber o seu país, sem ser guardado), e atua como nosso subcontratante. Fora isso, não compartilhamos seus dados com mais ninguém.",
          "Nos guias, a Google (AdSense) e os parceiros de publicidade indicados na mensagem de consentimento da Google recebem dados como o seu endereço IP e informações do dispositivo para mostrar e medir anúncios, como explicado em \"Anúncios nos guias\".",
        ],
      },
      {
        heading: "Por quanto tempo guardamos",
        body: [
          "Guardamos seu perfil, sua conta e suas pontuações até que você os exclua. Jogadores convidados que não jogam há muito tempo podem ser removidos. Os registros de segurança são apagados após 24 horas.",
        ],
      },
      {
        heading: "Suas escolhas e seus direitos",
        body: [
          "Você pode mudar seu apelido, sair da conta ou excluir sua conta e todas as suas pontuações a qualquer momento na página Meus jogos. Dependendo de onde você mora (no Brasil, por exemplo, pela LGPD), você também pode ter o direito de acessar, corrigir, exportar ou excluir seus dados, ou de se opor à forma como são usados; escreva para hello@gamelake.com e nós ajudamos. Você também pode apresentar uma reclamação à autoridade de proteção de dados do seu país (no Brasil, a ANPD).",
        ],
      },
      {
        heading: "Crianças",
        body: [
          "O GameLake é um site para o público em geral e qualquer pessoa pode jogar como convidado. Não coletamos intencionalmente informações pessoais de crianças menores de 13 anos além do necessário para rodar os jogos. Se você acredita que uma criança criou uma conta, fale com a gente e nós a excluiremos.",
        ],
      },
      {
        heading: "Alterações",
        body: ["Se mudarmos a forma como tratamos os dados, atualizaremos esta página e a data no topo."],
      },
    ],
  },
  terms: {
    title: "Termos de Uso",
    description: "As regras simples para usar o GameLake: contas e apelidos, jogo limpo, nosso conteúdo, incorporar nossos jogos, envio de jogos e mudanças.",
    updated: "2026-11-21",
    sections: [
      {
        heading: "Usando o GameLake",
        body: [
          "O GameLake é gratuito para entretenimento pessoal. Ao jogar, você concorda com estes termos. Se não concordar, por favor, não use o site.",
        ],
      },
      {
        heading: "Contas e apelidos",
        body: [
          "Não compartilhe sua senha com ninguém; você é responsável pelo que acontece na sua conta. Os apelidos aparecem publicamente nos rankings, então não use nomes ofensivos, que se passem por outra pessoa ou que incluam informações pessoais. Podemos alterar qualquer apelido ou remover qualquer conta que desrespeite essas regras.",
        ],
      },
      {
        heading: "Jogue limpo",
        body: [
          "Não trapaceie, não use bots ou scripts, não envie pontuações falsas e não tente derrubar, sobrecarregar ou obter acesso não autorizado ao site. Podemos remover pontuações e suspender jogadores que fizerem isso.",
        ],
      },
      {
        heading: "Chat",
        body: [
          "Seja gentil. Nada de insultos, ódio, conversa sexual, ameaças, spam ou anúncios, e nunca peça nem compartilhe dados pessoais (nomes reais, endereços, telefones, redes sociais ou outros apps). Não tente burlar o filtro.",
          "Mensagens que quebram essas regras são bloqueadas automaticamente, e repeti-las silencia você: 2 em 10 minutos, uma hora; uma terceira no mesmo dia, 24 horas. Denúncias de 2 pessoas silenciam você até analisarmos. Podemos advertir, silenciar ou banir qualquer pessoa do chat, ou encerrar a conta; 3 advertências ou silenciamentos confirmados em um ano dão um banimento de 7 dias do chat. Você pode recorrer uma vez pelo chat. Não é permitido criar uma conta nova para driblar um bloqueio: contas novas que conversam pela rede de um jogador bloqueado ficam retidas até analisarmos.",
        ],
      },
      {
        heading: "Nosso conteúdo",
        body: [
          "Os jogos, a arte, os personagens (incluindo o Hops), os textos e o código do GameLake pertencem ao GameLake. Fique à vontade para compartilhar links e capturas de tela, mas, por favor, não copie nem republique os jogos ou a arte.",
        ],
      },
      {
        heading: "Incorporar nossos jogos",
        body: [
          "Você pode incorporar de graça os jogos próprios do GameLake no seu site, usando o código do botão Incorporar ou da página Para desenvolvedores. Mantenha o quadro, a barra do GameLake e o link de crédito como estão: não corte, cubra, sobreponha nem esconda, não apresente os jogos como seus e não os incorpore em sites com conteúdo ilegal, adulto, de ódio ou de apostas. Incorporar não dá a você nenhum outro direito sobre os jogos. Podemos desativar a incorporação em sites que quebrem estas regras (no lugar do jogo aparece um link para jogar no GameLake) e mudar ou tirar jogos do ar a qualquer momento.",
        ],
      },
      {
        heading: "Envio de jogos",
        body: [
          "Se você nos enviar um jogo, os direitos autorais continuam seus. Você dá ao GameLake uma licença gratuita, não exclusiva e mundial para hospedar, adaptar, traduzir e exibir o jogo com a marca GameLake, inclusive incorporado em outros sites, e confirma que tem os direitos de tudo o que há nele. Em troca, damos crédito a você com seu nome e um link na página do jogo e nos nossos créditos. Não pagamos pelos envios nem somos obrigados a publicar nenhum jogo. Nós mesmos revisamos e refazemos os jogos aceitos; o código enviado nunca roda no GameLake sem revisão.",
        ],
      },
      {
        heading: "Sem garantias",
        body: [
          "Nos esforçamos para manter o GameLake funcionando bem, mas o site é fornecido no estado em que se encontra, sem garantias. O progresso salvo apenas no seu dispositivo pode ser perdido se os dados do navegador forem apagados. Na medida em que a lei permitir, o GameLake não se responsabiliza por nenhuma perda decorrente do uso do site.",
        ],
      },
      {
        heading: "Alterações",
        body: [
          "Podemos atualizar os jogos e estes termos de tempos em tempos. A data no topo mostra a versão mais recente. Dúvidas? Escreva para hello@gamelake.com.",
        ],
      },
    ],
  },
};

export default pt;
