/* Aulas, frases, conquistas, campanha e adversários.
   Passos: {f} fala · {toque} tocar casas · {estrelas} coletar casas · {lance} achar o lance ('#' = qualquer mate, '+' = qualquer xeque)
           {quiz} pergunta · {linha} sequência de lances (o aluno joga o lado "lado") */
const INI=Motor.INICIO;
const UNIDADES=[
{id:'u1',nome:'O exército',desc:'Como cada peça anda',cor:0,aulas:[
 {id:'tabuleiro',n:'O tabuleiro',ic:'t',p:[
  {f:'Este é o tabuleiro. São 64 casas, metade claras e metade escuras.',fen:'8/8/8/8/8/8/8/8 w - - 0 1'},
  {f:'Cada casa tem um nome: uma letra e um número. Esta é a casa e4. Coluna e, fileira 4.',fen:'8/8/8/8/8/8/8/8 w - - 0 1',cas:['e4'],set:['e1e4','a4e4']},
  {toque:['c6'],txt:'Sua vez! Toque na casa c6.',fen:'8/8/8/8/8/8/8/8 w - - 0 1',ok:'Isso mesmo! Você já sabe ler o mapa do tabuleiro.'},
  {toque:['h1'],txt:'Agora toque na casa h1.',fen:'8/8/8/8/8/8/8/8 w - - 0 1',ok:'Perfeito! E repare: no canto direito de quem joga fica sempre uma casa clara.'},
  {quiz:'O canto à sua direita, embaixo, deve ser de que cor?',ops:['Claro','Escuro'],certa:0,ok:'Isso! Canto claro na mão direita. Assim o tabuleiro fica na posição certa.'}],
  mais:'Colunas vão de a até h, fileiras de 1 a 8. Saber o nome das casas é o que permite ler livros, rever partidas e pensar em voz alta.'},
 {id:'torre',n:'A torre',ic:'r',p:[
  {f:'A torre anda em linha reta: para frente, para trás e para os lados. Quantas casas quiser!',fen:'8/8/8/3R4/8/8/8/8 w - - 0 1',set:['d5d8','d5d1','d5a5','d5h5']},
  {estrelas:'a6 f6',txt:'Leve a torre até as estrelas, com poucos lances.',fen:'8/8/8/8/8/8/8/R7 w - - 0 1'},
  {f:'A torre não pula. Se tem peça sua no caminho, ela para antes.',fen:'8/8/8/8/P7/8/8/R7 w - - 0 1',set:['a1a3','a1h1']},
  {estrelas:'a8 d4',txt:'Agora com um peão no caminho. Dê a volta!',fen:'8/8/8/8/P7/8/8/R7 w - - 0 1'},
  {estrelas:'c5 c7 g7',txt:'Para capturar, a torre vai até a casa da peça inimiga e toma o lugar dela. Capture tudo!',fen:'8/2p3p1/8/2p5/8/8/8/2R5 w - - 0 1'}],
  mais:'A torre controla 14 casas em qualquer lugar do tabuleiro vazio. Por isso ela rende tanto em colunas abertas, sem peões.'},
 {id:'bispo',n:'O bispo',ic:'b',p:[
  {f:'O bispo anda na diagonal, como quem sobe e desce uma escada. Quantas casas quiser.',fen:'8/8/8/8/3B4/8/8/8 w - - 0 1',set:['d4h8','d4a1','d4a7','d4g1']},
  {quiz:'Este bispo está numa casa escura. Ele consegue chegar em uma casa clara?',ops:['Sim, se andar bastante','Nunca'],certa:1,fen:'8/8/8/8/3B4/8/8/8 w - - 0 1',ok:'Isso! Cada bispo passa a vida toda na mesma cor.'},
  {estrelas:'e3 h6',txt:'Pegue as estrelas com o bispo.',fen:'8/8/8/8/8/8/8/2B5 w - - 0 1'},
  {estrelas:'b7 e4 h7',txt:'Capture os três peões!',fen:'8/1p5p/8/8/4p3/8/6B1/8 w - - 0 1'}],
  mais:'Dois bispos juntos cobrem as duas cores. É a famosa vantagem do par de bispos, forte em posições abertas.'},
 {id:'dama',n:'A dama',ic:'q',p:[
  {f:'A dama é a peça mais forte. Ela anda como a torre e como o bispo juntos!',fen:'8/8/8/8/3Q4/8/8/8 w - - 0 1',set:['d4d8','d4d1','d4a4','d4h4','d4h8','d4a1','d4a7','d4g1']},
  {estrelas:'d5 g8 b8',txt:'Pegue as três estrelas com a dama.',fen:'8/8/8/8/8/8/8/3Q4 w - - 0 1'},
  {estrelas:'a4 a7 e7 h4',txt:'Capture os quatro peões. Olhe todas as direções antes de sair andando!',fen:'8/p3p3/8/8/p6p/8/8/3Q4 w - - 0 1'},
  {quiz:'A dama é muito forte. Então é bom sair com ela logo no começo?',ops:['Sim, para atacar rápido','Não, ela vira alvo'],certa:1,ok:'Muito bem! Se sair cedo, as peças pequenas do adversário ganham tempo atacando a dama.'}],
  mais:'Há mais de mil anos a dama era a peça fraca do conjunto. Ela ganhou o movimento atual no fim do século 15.'},
 {id:'rei',n:'O rei',ic:'k',p:[
  {f:'O rei anda para qualquer lado, mas só uma casa por vez.',fen:'8/8/8/8/3K4/8/8/8 w - - 0 1',cas:['c3','d3','e3','c4','e4','c5','d5','e5']},
  {estrelas:'e6 g4',txt:'Passeie com o rei até as estrelas.',fen:'8/8/8/8/3K4/8/8/8 w - - 0 1'},
  {f:'O rei é a peça mais importante: se ele cair, a partida acaba. Por isso ele nunca entra em casa atacada.',fen:'8/8/8/8/3K4/8/8/4r3 w - - 0 1',cas:['e3','e4','e5'],set:['e1e8']},
  {quiz:'Qual destas casas é segura para o rei?',ops:['e4','c4','e5'],certa:1,fen:'8/8/8/8/3K4/8/8/4r3 w - - 0 1',ok:'Isso! A torre vigia toda a coluna e.'}],
  mais:'No fim da partida, com poucas peças, o rei vira uma peça de ataque. Leve-o para o centro.'},
 {id:'cavalo',n:'O cavalo',ic:'n',p:[
  {f:'O cavalo anda em L: duas casas para um lado e uma para o outro.',fen:'8/8/8/8/3N4/8/8/8 w - - 0 1',cas:['c6','e6','f5','f3','e2','c2','b3','b5'],set:['d4e6','d4f3']},
  {estrelas:'c3 d5',txt:'Vamos cavalgar! Pegue as estrelas.',fen:'8/8/8/8/8/8/8/1N6 w - - 0 1'},
  {f:'O cavalo é a única peça que pula por cima das outras. Nenhum muro segura!',fen:'8/8/8/2PPP3/2PNP3/2PPP3/8/8 w - - 0 1',set:['d4f5','d4b3']},
  {estrelas:'e5 g6 f8',txt:'Capture os peões, um salto de cada vez.',fen:'5p2/8/6p1/4p3/8/5N2/8/8 w - - 0 1'},
  {estrelas:'d3 d5',txt:'Desafio: planeje o caminho inteiro na cabeça antes do primeiro salto.',fen:'8/8/8/8/8/8/8/3N4 w - - 0 1'}],
  mais:'Um cavalo no centro alcança 8 casas; no canto, só 2. Daí o ditado: cavalo na beira, asneira.'},
 {id:'peao',n:'O peão',ic:'p',p:[
  {f:'O peão anda uma casa para frente. No primeiro lance dele, pode andar duas.',fen:'8/8/8/8/8/8/4P3/8 w - - 0 1',set:['e2e3','e2e4']},
  {f:'Mas ele captura de um jeito diferente: na diagonal, uma casa para frente.',fen:'8/8/8/3p1p2/4P3/8/8/8 w - - 0 1',set:['e4d5','e4f5']},
  {estrelas:'d4 e5 f6',txt:'Capture os três peões, na diagonal.',fen:'8/8/5p2/4p3/3p4/2P5/8/8 w - - 0 1'},
  {quiz:'Este peão pode andar para frente?',ops:['Não, está bloqueado','Sim, ele empurra'],certa:0,fen:'8/8/8/4p3/4P3/8/8/8 w - - 0 1',ok:'Isso! Peão não captura para frente, então um segura o outro.'}],
  mais:'Peão nunca volta. Cada avanço é uma decisão definitiva, por isso vale pensar duas vezes.'},
 {id:'promocao',n:'O peão vira dama',ic:'p',p:[
  {f:'Quando o peão chega na última fileira, ele se transforma! Pode virar dama, torre, bispo ou cavalo.',fen:'8/4P3/8/8/8/8/8/8 w - - 0 1',set:['e7e8']},
  {lance:['e7e8q'],txt:'Leve o peão até o fim e escolha a dama.',fen:'8/4P3/8/8/k7/8/8/K7 w - - 0 1',ok:'O menor soldado virou a peça mais forte!'},
  {lance:['b7a8q','b7a8r'],txt:'Dá para promover capturando uma peça. Ache esse lance!',fen:'rn6/1P6/8/8/7k/8/8/K7 w - - 0 1',ok:'Duplo prêmio: capturou a torre e promoveu.',dica:'Peão captura na diagonal.'},
  {quiz:'Quase sempre escolhemos virar dama. Por quê?',ops:['É a mais bonita','É a que controla mais casas'],certa:1,ok:'Exato! Mas em casos raros um cavalo resolve melhor.'}],
  mais:'Promover para outra peça se chama subpromoção. Aparece para dar um xeque de cavalo ou evitar um afogamento.'},
 {id:'montar',n:'Montar as peças',ic:'t',p:[
  {f:'Assim começa toda partida. Torres nos cantos, depois cavalos, depois bispos. Os peões ficam na frente.',fen:INI},
  {toque:['d1'],txt:'A dama branca começa na casa da cor dela. Toque na dama branca.',fen:INI,ok:'Isso! Dama branca em casa clara, dama preta em casa escura.'},
  {toque:['e8'],txt:'E o rei preto, onde está?',fen:INI,ok:'Certo! Um rei fica de frente para o outro.'},
  {quiz:'Quem joga primeiro?',ops:['As brancas','As pretas','Quem for mais novo'],certa:0,ok:'Sempre as brancas. Depois é um lance de cada vez.'}]}
]},
{id:'u2',nome:'A lei do rei',desc:'Xeque, mate e regras especiais',cor:1,aulas:[
 {id:'xeque',n:'Xeque!',ic:'k',p:[
  {f:'Quando uma peça ataca o rei, é xeque. Quem está em xeque precisa resolver na hora.',fen:'4k3/8/8/8/8/8/8/4R1K1 b - - 0 1',set:['e1e8']},
  {lance:'+',txt:'Dê xeque com a torre.',fen:'2k5/8/8/8/8/8/8/6KR w - - 0 1',ok:'Xeque! O rei agora é obrigado a reagir.'},
  {f:'Existem três jeitos de sair do xeque: fugir, bloquear ou capturar.',fen:'2k5/8/8/8/8/8/8/2R3K1 b - - 0 1',set:['c1c8']},
  {lance:['d1e2','f1e2'],txt:'Bloqueie o xeque: coloque uma peça na frente do rei.',fen:'4r2k/8/8/8/8/8/3P1PPP/3QKB1R w - - 0 1',ok:'Escudo no lugar certo!',dica:'O caminho do ataque é a coluna e.'},
  {lance:['f3h4'],txt:'Agora resolva capturando quem dá o xeque.',fen:'4k3/8/8/8/7b/5N2/3PP3/3QK3 w - - 0 1',ok:'Boa! Capturar o atacante costuma ser a melhor saída.',dica:'O xeque vem do bispo em h4. Quem alcança ele?'}],
  mais:'Ordem útil de pensamento: posso capturar? Posso bloquear? Só depois penso em fugir.'},
 {id:'mate',n:'Xeque-mate',ic:'k',p:[
  {f:'Se o rei está em xeque e não consegue fugir, bloquear nem capturar, é xeque-mate. Fim de jogo!',fen:'R5k1/5ppp/8/8/8/8/8/6K1 b - - 0 1',set:['a8g8']},
  {lance:'#',txt:'Dê mate em um lance.',fen:'6k1/5ppp/8/8/8/8/8/R5K1 w - - 0 1',ok:'Mate! Os próprios peões trancaram o rei.',dica:'O rei preto não tem saída pela frente.'},
  {lance:'#',txt:'Mais um! A dama com a ajuda do rei.',fen:'6k1/8/6KQ/8/8/8/8/8 w - - 0 1',ok:'Mate! A dama encostou no rei com proteção.'},
  {quiz:'Qual é a diferença entre xeque e mate?',ops:['No mate não há saída','No mate se captura o rei'],certa:0,ok:'Isso! O rei nunca é capturado: a partida acaba antes.'}],
  mais:'Antes de dar um xeque, pergunte para onde o rei vai. Xeque que só empurra o rei para um lugar melhor ajuda o adversário.'},
 {id:'afogado',n:'O afogamento',ic:'k',p:[
  {f:'Cuidado! Se o adversário não está em xeque, mas não tem nenhum lance, o rei está afogado. É empate.',fen:'k7/2Q5/1K6/8/8/8/8/8 b - - 0 1',cas:['a7','b7','b8']},
  {quiz:'Vez das pretas. É mate ou afogamento?',ops:['Mate','Afogamento'],certa:1,fen:'7k/5Q2/6K1/8/8/8/8/8 b - - 0 1',ok:'Isso! Ninguém ataca o rei, mas ele não pode andar.'},
  {lance:'#',txt:'Você está ganhando. Dê o mate sem afogar!',fen:'k7/8/1K6/8/8/8/2Q5/8 w - - 0 1',ok:'Vitória de verdade!'}],
  mais:'Quem está perdendo procura o afogamento como salvação. Quem está ganhando deve sempre deixar uma casa para o rei, até o mate.'},
 {id:'valor',n:'Quanto vale cada peça',ic:'q',p:[
  {f:'Para saber se uma troca é boa, usamos pontos. Peão 1, cavalo 3, bispo 3, torre 5, dama 9.',fen:'8/8/8/8/2PNBRQ1/8/8/8 w - - 0 1'},
  {quiz:'Trocar uma torre por um cavalo é bom para quem dá a torre?',ops:['Sim','Não'],certa:1,ok:'Certo: 5 pontos por 3 é prejuízo.'},
  {quiz:'E dar um bispo por três peões?',ops:['Fica mais ou menos igual','Péssimo negócio'],certa:0,ok:'Isso: 3 por 3. Aí depende da posição.'},
  {lance:['e4a8'],txt:'O bispo pode capturar duas peças. Capture a que vale mais!',fen:'r3k3/8/8/8/4B3/8/6n1/K7 w - - 0 1',ok:'Torre vale 5, cavalo vale 3. Ótima conta!',dica:'Olhe as duas pontas da diagonal.'}],
  mais:'Os pontos são um guia, não uma lei. Um cavalo bem colocado pode valer mais que uma torre presa.'},
 {id:'roque',n:'O roque',ic:'r',p:[
  {f:'O roque é um lance duplo: o rei anda duas casas e a torre pula para o outro lado dele. Serve para proteger o rei.',fen:'4k3/8/8/8/8/8/5PPP/4K2R w K - 0 1',set:['e1g1','h1f1']},
  {lance:['e1g1'],txt:'Faça o roque pequeno: leve o rei duas casas para o lado da torre.',fen:'4k3/8/8/8/8/8/5PPP/4K2R w K - 0 1',ok:'Rei guardado no castelo!'},
  {lance:['e1c1'],txt:'Agora o roque grande, do outro lado.',fen:'4k3/8/8/8/8/8/PPP5/R3K3 w Q - 0 1',ok:'Muito bem! É igual, só que a torre anda mais.'},
  {quiz:'Dá para rocar com o rei em xeque?',ops:['Sim, é uma fuga','Não'],certa:1,ok:'Certo. Também não vale se o rei passar por casa atacada, ou se rei ou torre já se mexeram.'}],
  mais:'Tente rocar antes do décimo lance. Rei no centro com colunas abertas é o motivo mais comum de derrotas rápidas.'},
 {id:'passant',n:'En passant',ic:'p',p:[
  {f:'Este é o lance mais misterioso do xadrez. Se um peão inimigo anda duas casas e para bem ao lado do seu, você pode capturá-lo como se ele tivesse andado uma só.',fen:'k7/8/8/4Pp2/8/8/8/K7 w - f6 0 1',set:['f7f5','e5f6']},
  {linha:'f7f5 e5f6',lado:0,txt:'O peão preto vai pular duas casas. Capture en passant!',fen:'k7/5p2/8/4P3/8/8/8/K7 b - - 0 1',ok:'Parece mágica, mas é regra oficial!',dica:'Ande na diagonal, para a casa por onde ele passou.'},
  {quiz:'Se você não capturar agora, pode fazer isso no próximo lance?',ops:['Pode','Não, só na hora'],certa:1,ok:'Isso. Só vale no lance seguinte.'}],
  mais:'O nome é francês e quer dizer "de passagem". Existe para o peão não fugir do combate com o salto de duas casas.'}
]},
{id:'u3',nome:'Pare, olhe, pense',desc:'O segredo de quem joga bem',cor:2,aulas:[
 {id:'solta',n:'Peças soltas',ic:'b',p:[
  {f:'Peça solta é aquela que ninguém protege. É a primeira coisa que um bom jogador procura.',fen:'4k3/pp3ppp/8/3n4/8/2N5/PP3PPP/4K3 w - - 0 1',cas:['d5']},
  {lance:['c3d5'],txt:'O cavalo preto está solto. Aproveite!',fen:'4k3/pp3ppp/8/3n4/8/2N5/PP3PPP/4K3 w - - 0 1',ok:'Três pontos de graça.'},
  {toque:['e4'],txt:'Agora olhe para as SUAS peças. Qual está sendo atacada e ninguém protege?',fen:'4r1k1/5ppp/8/8/1P2B3/P7/5PPP/6K1 w - - 0 1',ok:'Você viu o perigo antes do adversário!',dica:'Siga a coluna da torre preta.'},
  {lance:['a1a7'],txt:'Só um dos peões pretos está solto. Capture o certo!',fen:'4k3/p2n4/1p3p2/8/8/8/1P3P2/R5K1 w - - 0 1',ok:'Antes de capturar, você conferiu quem protegia. É isso!',dica:'Confira quem protege cada peão.'}],
  mais:'Mestres repetem uma sigla em inglês, LPDO: peças soltas caem. Quase toda tática começa por uma peça sem defesa.'},
 {id:'proteger',n:'Proteger e fugir',ic:'r',p:[
  {f:'Sua peça foi atacada? Você pode fugir, proteger, bloquear ou capturar o atacante.',fen:'6k1/1b3ppp/8/8/4N3/8/3P1PPP/6K1 w - - 0 1',set:['b7e4']},
  {lance:['d2d3','f2f3'],txt:'Proteja o cavalo com um peão.',fen:'6k1/1b3ppp/8/8/4N3/8/3P1PPP/6K1 w - - 0 1',ok:'Agora, se ele capturar, você recaptura.',dica:'Peão protege na diagonal.'},
  {quiz:'Um peão ataca a sua torre, que está protegida. O que fazer?',ops:['Nada, ela está protegida','Tirar a torre dali'],certa:1,ok:'Isso! Proteção não adianta se a troca é ruim: 5 pontos por 1.'}],
  mais:'Proteger com peão é o mais econômico. Usar a dama como guarda-costas deixa a dama presa a esse serviço.'},
 {id:'troca',n:'Fazer as contas',ic:'q',p:[
  {f:'Antes de capturar, conte: quantas peças minhas atacam essa casa? Quantas dele defendem?',fen:'3r2k1/5ppp/8/3p4/8/8/3R1PPP/3R2K1 w - - 0 1',set:['d2d5','d1d5','d8d5']},
  {quiz:'Duas torres atacam o peão e só uma defende. Pode capturar?',ops:['Pode','Não pode'],certa:0,fen:'3r2k1/5ppp/8/3p4/8/8/3R1PPP/3R2K1 w - - 0 1',ok:'Certo! Mais atacantes que defensores: a conta fecha.'},
  {quiz:'E a dama pode capturar este peão?',ops:['Sim, é de graça','Não, ele está protegido'],certa:1,fen:'6k1/5ppp/2p5/3p4/8/8/3Q1PPP/6K1 w - - 0 1',ok:'Isso! Você perderia 9 pontos para ganhar 1.'},
  {lance:['d2d5'],txt:'Agora faça a captura que dá certo.',fen:'3r2k1/5ppp/8/3p4/8/8/3R1PPP/3R2K1 w - - 0 1',ok:'Torre protegida por torre. Conta perfeita!'}],
  mais:'Quando valores diferentes entram na conta, capture primeiro com a peça de menor valor.'},
 {id:'elequer',n:'O que ele quer?',ic:'n',p:[
  {f:'Todo lance tem um motivo. Depois que o adversário joga, pergunte: o que ele quer fazer agora?',fen:'r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3',lado:1,set:['h5f7','c4f7']},
  {toque:['f7'],txt:'Você joga de pretas. Dama e bispo miram a mesma casa. Qual?',lado:1,fen:'r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3',ok:'Isso! Ele quer dar mate em f7. Agora que você sabe, dá para defender.'},
  {lance:['g7g6','d8e7','d8f6'],txt:'Defenda! Evite o mate em f7.',lado:1,fen:'r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3',ok:'Defesa de mestre. Quem pergunta "o que ele quer?" não cai em armadilha.',dica:'Bloqueie a dama ou proteja f7 com a sua dama.'}],
  mais:'Essa pergunta sozinha evita a maior parte das derrotas de iniciantes. Ela custa poucos segundos.'},
 {id:'ritual',n:'O ritual do campeão',ic:'k',p:[
  {f:'Jogar rápido demais é o jeito mais fácil de perder. Os bons jogadores seguem um ritual. Primeiro: PARE. O que o último lance dele ameaça?',fen:INI},
  {f:'Depois, OLHE. Eu tenho algum xeque? Alguma captura? Alguma ameaça?',fen:INI},
  {f:'Por fim, PENSE. Se eu jogar aqui, qual é a melhor resposta dele?',fen:INI},
  {quiz:'Você achou um lance bom. E agora?',ops:['Jogo na hora','Procuro um ainda melhor'],certa:1,ok:'Esse é o espírito! Achou um bom lance? Procure um melhor.'},
  {lance:['d1d8'],txt:'Use o ritual. Há um peão solto em a7, mas olhe os xeques primeiro!',fen:'6k1/p4ppp/8/8/8/4B3/5PPP/3R2K1 w - - 0 1',ok:'Quem pegasse o peão perderia a chance do mate!',dica:'Olhe a última fileira. Quem consegue chegar lá?'}],
  mais:'Nas partidas com o computador, o professor vai lembrar o ritual antes de cada lance. Pensar rende mais pontos do que correr.'},
 {id:'prever',n:'Ver o futuro',ic:'q',p:[
  {f:'Pensar à frente é imaginar assim: eu jogo, ele responde, eu jogo de novo.',fen:'7k/8/8/8/8/8/R7/1R4K1 w - - 0 1',set:['a2a7','h8g8','b1b8']},
  {toque:['g8'],txt:'A torre fechou a fileira 7. Vez das pretas: para onde o rei PRECISA ir?',fen:'7k/R7/8/8/8/8/8/1R4K1 b - - 0 1',ok:'Só existe um lance. Quando ele só tem uma resposta, você enxerga o futuro!'},
  {linha:'a2a7 h8g8 b1b8',lado:0,txt:'Mate em dois! Comece fechando a fileira 7 com a torre de a2.',fen:'7k/8/8/8/8/8/R7/1R4K1 w - - 0 1',ok:'Você planejou dois lances e deu mate.',dica:'Comece com uma torre, não com o rei. Leve a torre de a2 até a7: o rei preto fica preso na fileira 8.'}],
  mais:'Xeques, capturas e ameaças limitam as respostas do adversário. Por isso é mais fácil calcular começando por eles.'}
]},
{id:'u4',nome:'Golpes secretos',desc:'Táticas que ganham partidas',cor:3,aulas:[
 {id:'garfo',n:'O garfo',ic:'n',p:[
  {f:'Garfo é atacar duas peças ao mesmo tempo. O adversário só consegue salvar uma!',fen:'r3k3/2N2pp1/8/8/8/8/5PP1/4K3 b - - 0 1',set:['c7a8','c7e8']},
  {lance:['b5c7'],txt:'Dê um garfo com o cavalo: rei e torre!',fen:'r3k3/5pp1/8/1N6/8/8/5PP1/4K3 w - - 0 1',ok:'Garfo real! O rei foge e a torre é sua.',dica:'De qual casa o cavalo ataca a8 e e8?'},
  {lance:['d4d5'],txt:'Até o peão dá garfo. Ache o lance.',fen:'4k3/8/2n1n3/8/3P4/8/PPP5/4K3 w - - 0 1',ok:'O pequeno peão assustou dois cavalos.'}],
  mais:'Procure peças inimigas em casas da mesma cor e a um salto de cavalo da mesma casa: ali mora um garfo.'},
 {id:'cravada',n:'A cravada',ic:'b',p:[
  {f:'Cravada: a peça da frente não pode sair, porque atrás dela está algo mais valioso.',fen:'4k3/ppp2ppp/8/4n3/8/8/PPP2PPP/4R1K1 b - - 0 1',set:['e1e8'],cas:['e5']},
  {lance:['a1e1'],txt:'Crave o cavalo preto no rei.',fen:'4k3/ppp2ppp/8/4n3/8/8/PPP2PPP/R5K1 w - - 0 1',ok:'O cavalo virou estátua!'},
  {linha:'f7f6 f2f4',lado:0,txt:'Ele protegeu o cavalo com um peão. Ataque de novo a peça cravada!',fen:'4k3/ppp2ppp/8/4n3/8/8/PPP2PPP/4R1K1 b - - 0 1',ok:'Peça cravada se ataca com peão. O cavalo não escapa.',dica:'Que peão pode atacar a casa e5?'}],
  mais:'Se atrás está o rei, a cravada é absoluta: sair é ilegal. Se está outra peça, sair é permitido, mas custa caro.'},
 {id:'espeto',n:'O espeto',ic:'r',p:[
  {f:'O espeto é a cravada ao contrário: a peça valiosa está na frente. Ela foge e você captura a de trás.',fen:'6r1/7p/8/3k4/8/1B6/6PP/4K3 b - - 0 1',set:['b3g8']},
  {linha:'d1b3 d5e5 b3g8',lado:0,txt:'Dê o espeto e ganhe a torre.',fen:'6r1/7p/8/3k4/8/8/6PP/3BK3 w - - 0 1',ok:'Espetinho de torre!',dica:'Coloque o bispo na mesma diagonal do rei e da torre.'}],
  mais:'Também se chama raio X. Damas, torres e bispos conseguem fazer; cavalos e peões, não.'},
 {id:'descoberto',n:'Ataque descoberto',ic:'n',p:[
  {f:'Uma peça sai da frente e revela o ataque de outra que estava escondida atrás.',fen:'4k3/1q6/8/8/4N3/8/8/4RK2 w - - 0 1',set:['e1e8']},
  {lance:['e4c5','e4d6'],txt:'Mova o cavalo atacando a dama e abrindo o xeque da torre!',fen:'4k3/1q6/8/8/4N3/8/8/4RK2 w - - 0 1',ok:'Dois ataques em um só lance. A dama está perdida!',dica:'O cavalo precisa pular para uma casa de onde ataque b7.'}],
  mais:'No xeque descoberto, a peça que sai pode ir quase a qualquer lugar de graça, porque o adversário tem de cuidar do rei.'},
 {id:'corredor',n:'Mate do corredor',ic:'r',p:[
  {f:'O rei roca e fica atrás dos peões. Que segurança! Mas e se uma torre chegar na última fileira?',fen:'6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1',set:['d1d8'],cas:['f7','g7','h7']},
  {lance:'#',txt:'Dê o mate do corredor.',fen:'6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1',ok:'O castelo virou prisão.'},
  {lance:['h2h3','h2h4','g2g3','g2g4'],txt:'Agora é você que corre perigo! Abra uma janela para o seu rei.',fen:'3r2k1/5ppp/8/8/8/8/R4PPP/6K1 w - - 0 1',ok:'Com uma janela aberta, o rei respira.',dica:'Mova um peão que está na frente do rei.'}],
  mais:'Criar a janela no momento certo, em geral com h3, é um hábito que salva partidas. Só não gaste esse lance cedo demais.'},
 {id:'escada',n:'Mate da escada',ic:'r',p:[
  {f:'Duas torres trabalham juntas como uma escada: uma tranca a fileira, a outra dá xeque.',fen:'8/8/6k1/1R6/R7/8/8/6K1 b - - 0 1',set:['b5h5','a4a6']},
  {linha:'b3b5 g6f6 a4a6 f6g7 b5b7 g7f8 a6a8',lado:0,txt:'Empurre o rei degrau por degrau. Comece levando a torre de b3 para b5.',fen:'8/8/6k1/8/R7/1R6/8/6K1 w - - 0 1',ok:'Subiu a escada inteira até o mate!',dica:'A torre que está mais atrás passa para a fileira seguinte à da outra.'}],
  mais:'Se o rei chegar perto das torres, leve-as para o outro lado do tabuleiro e continue a escada.'},
 {id:'beijo',n:'Mate do beijo',ic:'q',p:[
  {f:'A dama encosta no rei, mas com proteção. O rei não pode capturá-la nem fugir.',fen:'6k1/5pQp/5Pp1/8/8/8/8/6K1 b - - 0 1',set:['f6g7']},
  {lance:'#',txt:'Dê o beijo do mate!',fen:'6k1/5p1p/5PpQ/8/8/8/8/6K1 w - - 0 1',ok:'O peão segurou a dama. Trabalho em equipe!',dica:'O peão em f6 protege duas casas.'},
  {lance:'#',txt:'Agora com a ajuda do bispo.',fen:'5rk1/5ppp/8/7Q/8/3B4/5PPP/6K1 w - - 0 1',ok:'Bispo e dama na mesma mira: h7 caiu.',dica:'Para onde apontam o bispo e a dama ao mesmo tempo?'}],
  mais:'A dama sozinha raramente dá mate. Conte sempre quantas peças suas participam do ataque.'},
 {id:'pastor',n:'Mate do pastor',ic:'q',p:[
  {f:'O mate do pastor é o truque mais famoso: quatro lances e acabou. Aprenda para reconhecer!',fen:INI},
  {linha:'e2e4 e7e5 f1c4 b8c6 d1h5 g8f6 h5f7',lado:0,txt:'Jogue: peão e4, bispo c4, dama h5 e mate em f7.',fen:INI,ok:'Funciona só contra quem não pergunta "o que ele quer?".',dica:'A sequência é e4, Bc4, Dh5 e Dxf7.'},
  {quiz:'Por que jogadores fortes não usam esse truque?',ops:['Porque é proibido','Porque quem defende ganha tempo atacando a dama'],certa:1,ok:'Isso! Contra quem pensa, a dama só leva sustos.'}],
  mais:'Jogar esperando o erro do outro não faz você evoluir. Jogue lances que continuam bons mesmo contra a melhor resposta.'}
]},
{id:'u5',nome:'Mestre dos planos',desc:'Aberturas, finais e estratégia',cor:4,aulas:[
 {id:'abertura',n:'As três regras da abertura',ic:'p',p:[
  {f:'Regra 1: ocupe o centro. Regra 2: tire cavalos e bispos de casa. Regra 3: faça o roque.',fen:INI,cas:['d4','e4','d5','e5']},
  {linha:'e2e4 e7e5 g1f3 b8c6 f1c4 f8c5 e1g1',lado:0,txt:'Monte a Abertura Italiana: e4, cavalo f3, bispo c4 e roque.',fen:INI,ok:'Centro, peças ativas e rei seguro em quatro lances!',dica:'e4, Cf3, Bc4 e depois rei duas casas para o lado.'},
  {quiz:'Mover o mesmo peão ou peça várias vezes no começo é bom?',ops:['Sim, melhora a peça','Não, as outras ficam dormindo'],certa:1,ok:'Certo! Cada lance deve acordar uma peça nova.'}],
  mais:'Entender a ideia rende mais do que decorar. Se o adversário sair do roteiro, volte às três regras.'},
 {id:'londres',n:'Sistema Londres',ic:'b',p:[
  {f:'Quer uma abertura fácil de lembrar? No Londres você monta quase sempre a mesma casinha.',fen:'rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/4PN2/PPP2PPP/RN1QKB1R b KQkq - 1 4'},
  {linha:'d2d4 d7d5 c1f4 g8f6 e2e3 e7e6 g1f3 f8d6 f4g3',lado:0,txt:'Jogue d4, bispo f4, e3, cavalo f3. Se atacarem o bispo, recue para g3.',fen:INI,ok:'Estrutura firme e nenhuma peça presa.',dica:'d4, Bf4, e3, Cf3 e Bg3.'}],
  mais:'O detalhe importante é tirar o bispo antes de jogar e3; do contrário ele fica preso atrás do peão.'},
 {id:'pretas',n:'Jogando de pretas',ic:'n',p:[
  {f:'De pretas você responde. Contra e4, jogue e5 e brigue pelo centro.',fen:'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1',lado:1},
  {linha:'e2e4 e7e5 g1f3 b8c6 f1c4 g8f6 d2d3 f8c5',lado:1,txt:'Responda: e5, cavalo c6, cavalo f6 e bispo c5.',fen:INI,ok:'Peças ativas e pronto para rocar.',dica:'Cada lance traz uma peça nova: e5, Cc6, Cf6, Bc5.'}],
  mais:'Quer algo mais agressivo? Estude a Defesa Siciliana, que começa com c5 e desequilibra o jogo desde o primeiro lance.'},
 {id:'siciliana',n:'Defesa Siciliana',ic:'n',p:[
  {f:'Na Siciliana, as pretas atacam o centro pelo lado: peão em c5. O jogo fica desigual e cheio de chances.',fen:'rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2',lado:1,set:['c5d4']},
  {linha:'e2e4 c7c5 g1f3 d7d6 d2d4 c5d4 f3d4 g8f6 b1c3 a7a6',lado:1,txt:'Monte a variante Najdorf: c5, d6, troque em d4, cavalo f6 e a6.',fen:INI,ok:'Uma das aberturas mais respeitadas do xadrez.',dica:'c5, d6, cxd4, Cf6, a6.'}],
  mais:'A troca em d4 dá às pretas um peão central a mais e a coluna c aberta. Em troca, as brancas se desenvolvem mais rápido.'},
 {id:'plano',n:'Fazer um plano',ic:'r',p:[
  {f:'Sem golpe à vista? Pergunte: qual das minhas peças está trabalhando menos? Melhore essa.',fen:'6k1/pp3ppp/2p5/8/8/2P5/PP3PPP/R5K1 w - - 0 1',cas:['a1']},
  {lance:['a1d1','a1e1'],txt:'Leve a torre para uma coluna sem peões.',fen:'6k1/pp3ppp/2p5/8/8/2P5/PP3PPP/R5K1 w - - 0 1',ok:'Torre em coluna aberta manda no tabuleiro.',dica:'As colunas d e e estão livres.'},
  {quiz:'Você tem uma peça a mais. Qual plano combina?',ops:['Trocar peças e simplificar','Complicar tudo'],certa:0,ok:'Isso! Com menos peças, a sua vantagem aparece mais.'}],
  mais:'Peão atrasado, casa fraca, rei exposto, peça mal colocada: um bom plano sempre mira um alvo concreto.'},
 {id:'calcular',n:'Calcular três lances',ic:'q',p:[
  {f:'Calcule começando pelos lances fortes: xeques, capturas, ameaças. Conte quem ataca e quem defende a casa e8.',fen:'3rr1k1/5ppp/8/8/8/8/4QPPP/4R1K1 w - - 0 1',set:['e2e8','d8e8','e1e8']},
  {linha:'e2e8 d8e8 e1e8',lado:0,txt:'Enxergue tudo antes de tocar na peça: mate em dois!',fen:'3rr1k1/5ppp/8/8/8/8/4QPPP/4R1K1 w - - 0 1',ok:'Você entregou a dama porque já via o mate. Isso é calcular!',dica:'Um sacrifício que obriga a resposta.'}],
  mais:'Treine sem mover as peças: descreva a sequência em voz alta e só depois confira no tabuleiro.'},
 {id:'reidama',n:'Final: rei e dama',ic:'q',p:[
  {f:'Com rei e dama contra rei, empurre o rei adversário para a borda. A dama fica à distância de um salto de cavalo dele.',fen:'8/8/8/4k3/8/3Q4/8/K7 w - - 0 1',set:['d3e5']},
  {f:'Quando ele estiver na borda, traga o seu rei. E cuidado com o afogamento!',fen:'7k/5K2/8/8/8/8/8/6Q1 w - - 0 1'},
  {lance:'#',txt:'Termine o trabalho.',fen:'7k/8/5K2/8/8/8/6Q1/8 w - - 0 1',ok:'Agora pratique em Jogar, nos treinos especiais.'}],
  mais:'Com técnica, o mate sai em no máximo dez lances a partir de qualquer posição.'},
 {id:'reitorre',n:'Final: rei e torre',ic:'r',p:[
  {f:'A torre desenha uma caixa que o rei não pode atravessar. Vá apertando a caixa, com o seu rei ajudando.',fen:'8/8/8/3k4/8/4R3/8/K7 w - - 0 1',set:['e3e8','e3e1']},
  {lance:'#',txt:'Os reis estão frente a frente. É a hora do mate!',fen:'7k/8/7K/8/8/8/8/R7 w - - 0 1',ok:'Rei contra rei e a torre decide.'},
  {quiz:'O rei atacou a sua torre. O que fazer?',ops:['Levar a torre para longe, na mesma linha','Entregar a torre'],certa:0,ok:'Isso. De longe ela mantém a parede.'}],
  mais:'O mate com torre pode levar até 16 lances. A regra dos 50 lances dá folga, mas não infinita.'},
 {id:'oposicao',n:'Peão contra rei',ic:'k',p:[
  {f:'Rei na frente do peão! Assim ele abre o caminho até a promoção.',fen:'4k3/8/4K3/4P3/8/8/8/8 w - - 0 1',cas:['e6'],set:['e5e8']},
  {linha:'e6d6 e8d8 e5e6 d8e8 e6e7 e8f7 d6d7',lado:0,txt:'Comece com o rei para d6 e leve o peão até a porta da promoção.',fen:'4k3/8/4K3/4P3/8/8/8/8 w - - 0 1',ok:'O rei protege e8. O peão vai virar dama!',dica:'Rei para o lado, depois avance o peão. No fim, o rei escolta por d7.'},
  {quiz:'Vez das brancas. O rei preto alcança este peão?',ops:['Alcança','Não alcança'],certa:1,fen:'8/8/8/P5k1/8/8/8/K7 w - - 0 1',ok:'Desenhe um quadrado do peão até a última fileira. Fora dele, o rei não chega.'}],
  mais:'Oposição é ter os reis frente a frente com uma casa entre eles e a vez do adversário. Quem tem a oposição costuma mandar no final.'},
 {id:'evoluir',n:'Como subir de nível',ic:'t',p:[
  {f:'Resolva alguns desafios todo dia. Pouco e sempre rende mais do que muito de uma vez.',fen:INI},
  {f:'Jogue partidas com tempo para pensar. Partida muito rápida treina a mão, não a cabeça.',fen:INI},
  {f:'Depois de cada partida, veja o momento em que tudo mudou. Aprender com um erro vale mais do que ganhar uma partida.',fen:INI},
  {quiz:'Perdi uma partida. O melhor a fazer é:',ops:['Jogar outra logo, com raiva','Descobrir onde errei'],certa:1,ok:'É assim que se cresce no xadrez!'}],
  mais:'Um roteiro simples por semana: desafios de tática todos os dias, duas partidas longas com revisão e um tema de final.'}
]}];
const AULAS=UNIDADES.flatMap(u=>u.aulas.map(a=>(a.u=u,a)));

const TEMAS_P={mate1:'Mate em 1',mate2:'Mate em 2',mate3:'Mate em 3',garfo:'Garfo',cravada:'Cravada',espeto:'Espeto',descoberto:'Ataque descoberto',solta:'Peça solta',corredor:'Mate do corredor',desvio:'Desvio',presa:'Peça presa',promocao:'Promoção',finais:'Finais',defesa:'Defesa',sufocado:'Mate sufocado'};

/* Frases: {n} nome · {m|f|x} masculino, feminino, neutro */
const FRASES={
 acerto:['Que olho de águia, {n}!','Você pensou antes. Deu para ver!','Isso, {n}! Cabeça de {campeão|campeã|craque}.','Lance de quem planeja.','Brilhou!','Exatamente isso!','{n}, você viu o que muita gente não vê.','Calma e capricho. Assim se joga!'],
 erro:['Quase! Olhe de novo, com calma.','Errar faz parte do treino. Procure outra vez.','Hmm, e se ele responder? Tente outro.','Boa tentativa. O que mudou no tabuleiro?','Pare, olhe, pense. Você consegue!','Todo mestre já errou milhares de vezes.'],
 aula:['Aula completa! Você sabe hoje algo que não sabia ontem.','Mais um passo na trilha, {n}!','Seu exército ficou mais esperto.','{n}, você está ficando {perigoso|perigosa|imparável} no tabuleiro!'],
 vitoria:['Vitória, {n}! Cada lance pensado valeu.','Xeque-mate! Que partida!','{Campeão|Campeã|Craque}! Comemore, você mereceu.'],
 derrota:['Partida dura! Quem revê o erro joga melhor na próxima.','Hoje não deu, mas você aprendeu. Isso conta!','{n}, até campeões mundiais perdem. Vamos ver o que aconteceu?'],
 empate:['Empate! Os dois jogaram firme.','Tudo igual. Na próxima você acha o detalhe.'],
 ola:['Oi, {n}! Que bom ver você.','{n}, o tabuleiro sentiu sua falta!','Vamos pensar juntos, {n}?','Hoje é um bom dia para um xeque-mate.','{Preparado|Preparada|Tudo pronto} para mais um desafio, {n}?'],
 ritual:['Pare: o que ele quer com esse lance?','Olhe: ele pode dar xeque depois disso?','Pense: qual é a melhor resposta dele?','Sua peça fica protegida aí?','Você olhou todas as capturas?','Achou um bom lance? Existe um melhor?','Alguma peça sua ficou sozinha?','E o seu rei, continua seguro?'],
 alerta:['Espere! Olhe de novo. Tem uma peça sua correndo perigo.','Cuidado! Ele pode aproveitar esse lance. Descobre como?','Hmm... o que ele vai fazer se você jogar aí?'],
 legado:['Como anda essa peça mesmo? Pense no desenho do movimento.']
};
const COMO={1:'O peão anda para frente e captura na diagonal.',2:'O cavalo anda em L: duas casas e depois uma para o lado.',3:'O bispo só anda na diagonal.',4:'A torre anda reto: frente, trás e lados.',5:'A dama anda reto ou na diagonal, sem pular ninguém.',6:'O rei anda uma casa e não pode entrar em casa atacada.'};
const NOMEP=['','Peão','Cavalo','Bispo','Torre','Dama','Rei'];

const BOTS=[null,
 {n:'Dudu',m:'dino',d:'Filhote de dinossauro. Está aprendendo e se distrai fácil.'},
 {n:'Olívia',m:'mar',d:'Polvinha curiosa. Oito braços, muitas ideias, pouco plano.'},
 {n:'Nina',m:'floresta',d:'Coruja que já presta atenção nas peças soltas.'},
 {n:'Bip',m:'espaco',d:'Robô novinho. Raramente entrega peças de graça.'},
 {n:'Aníbal',m:'imperios',d:'Elefante de guerra. Avança com um plano.'},
 {n:'Faísca',m:'medieval',d:'Dragão esperto. Castiga cada descuido.'},
 {n:'Mestre Tito',m:'classico',d:'Cavalo veterano. Calcula vários lances à frente.'},
 {n:'Rei Sombra',m:'sombra',d:'O chefão final. Pensa fundo e não perdoa.'}];
/* nível de cada adversário, na ordem de BOTS */
const GRAU=[null,'Muito fácil','Fácil','Tranquilo','Médio','Desafiador','Difícil','Muito difícil','Chefão'];
const nivelBot=n=>`<span class="nivel"><b>Nível ${n}</b> ${GRAU[n]}<i aria-hidden="true">${GRAU.slice(1).map((_,i)=>`<u${i<n?' class="on"':''}></u>`).join('')}</i></span>`;

const TREINOS=[
 {id:'peoes',n:'Batalha de peões',d:'Só peões. Quem promover primeiro vence.',fen:'8/pppppppp/8/8/8/8/PPPPPPPP/8 w - - 0 1',meta:'promover',nv:3,ic:'p'},
 {id:'torrepeoes',n:'Torre contra peões',d:'Capture os cinco peões antes que um promova.',fen:'8/1ppppp2/8/8/8/8/8/3R4 w - - 0 1',meta:'promover',nv:4,ic:'r'},
 {id:'reidama',n:'Rei e dama',d:'Dê mate sem afogar.',fen:'8/8/8/4k3/8/8/8/3QK3 w - - 0 1',meta:'mate',nv:6,ic:'q'},
 {id:'duastorres',n:'Duas torres',d:'Suba a escada até o mate.',fen:'8/8/8/4k3/8/8/8/R3K2R w - - 0 1',meta:'mate',nv:6,ic:'r'},
 {id:'reitorre',n:'Rei e torre',d:'Aperte a caixa. É difícil!',fen:'8/8/8/4k3/8/8/8/R3K3 w - - 0 1',meta:'mate',nv:6,ic:'r'},
 {id:'peaorei',n:'Peão e rei',d:'Leve o peão até a promoção.',fen:'4k3/8/8/8/4K3/8/4P3/8 w - - 0 1',meta:'mate',nv:7,ic:'p'}];

/* Campanha: cada território é uma batalha de 3 desafios. r = dificuldade somada à do jogador */
const IMPERIOS=[
 {id:'india',n:'Índia',ano:'Século 6',t:['solta','mate1'],r:-250,h:'O avô do xadrez nasceu aqui. Chamava-se chaturanga, "quatro partes", como as divisões do exército indiano: infantaria, cavalaria, elefantes e carros de guerra.'},
 {id:'persia',n:'Pérsia',ano:'Cerca de 600',t:['mate1'],r:-200,h:'No Império Sassânida, hoje Irã, o jogo virou chatrang. Da frase persa "shah mat", o rei está sem saída, veio o nosso xeque-mate.'},
 {id:'bagda',n:'Bagdá',ano:'Séculos 8 a 10',t:['garfo'],r:-150,h:'Depois da conquista árabe da Pérsia, o jogo cruzou o mundo islâmico com o nome de shatranj. Mestres como al-Adli e as-Suli escreveram os primeiros livros sobre xadrez.'},
 {id:'espanha',n:'Espanha',ano:'Séculos 10 a 13',t:['cravada'],r:-120,h:'O xadrez entrou na Europa principalmente pela Espanha e pela Itália. No século 13, o rei Afonso X deu a ele lugar de honra em seu Livro dos Jogos.'},
 {id:'noruega',n:'Noruega',ano:'Século 12',t:['corredor'],r:-80,h:'As famosas peças de Lewis provavelmente foram esculpidas em Trondheim. As torres são guerreiros furiosos mordendo o próprio escudo!'},
 {id:'italia',n:'Itália',ano:'Fim do século 15',t:['mate2'],r:-50,h:'No Renascimento as regras mudaram: o bispo passou a cruzar a diagonal inteira e a dama virou a peça mais poderosa. O jogo ficou muito mais rápido.'},
 {id:'prussia',n:'Prússia',ano:'1759',t:['descoberto','desvio'],r:0,h:'O matemático Leonhard Euler apresentou em Berlim um estudo sobre o passeio do cavalo: visitar as 64 casas sem repetir nenhuma. Você consegue?'},
 {id:'londres',n:'Londres',ano:'1851',t:['mate2','espeto'],r:40,h:'A cidade recebeu o primeiro torneio internacional de xadrez, durante a Grande Exposição. O alemão Adolf Anderssen venceu.'},
 {id:'cuba',n:'Cuba',ano:'1921',t:['finais'],r:70,h:'Em Havana, o cubano José Raúl Capablanca venceu Emanuel Lasker, campeão por 27 anos, e se tornou campeão mundial.'},
 {id:'sovietica',n:'União Soviética',ano:'1948 a 1972',t:['defesa','presa'],r:100,h:'Durante a Guerra Fria o xadrez virou disputa entre potências. Os soviéticos mantiveram o título mundial até 1972, quando Bobby Fischer venceu Boris Spassky.'},
 {id:'brasil',n:'Brasil',ano:'1972 a 1978',t:['garfo','mate2'],r:130,h:'O gaúcho Henrique Mecking, o Mequinho, foi o primeiro grande mestre brasileiro, em 1972. Em janeiro de 1978 era o número 3 do mundo.'},
 {id:'eua',n:'Estados Unidos',ano:'1997',t:['mate3','descoberto'],r:170,h:'O computador Deep Blue, da IBM, venceu o campeão mundial Garry Kasparov. Hoje um celular joga melhor do que qualquer pessoa, e continuamos jogando porque pensar é divertido.'}];

const CONQ=[
 ['primeira','Primeiro passo','Complete uma aula','p',s=>s.aulas>=1],['exercito','Comandante','Termine a unidade O exército','p',s=>s.un('u1')],['leis','Guardião da lei','Termine A lei do rei','k',s=>s.un('u2')],['pensador','Mente calma','Termine Pare, olhe, pense','n',s=>s.un('u3')],['secreto','Mestre dos golpes','Termine Golpes secretos','q',s=>s.un('u4')],['planos','Grande estrategista','Termine Mestre dos planos','r',s=>s.un('u5')],
 ['est30','Colecionador','Junte 30 estrelas','b',s=>s.estrelas>=30],['est90','Céu estrelado','Junte 90 estrelas','q',s=>s.estrelas>=90],
 ['p10','Aquecimento','Resolva 10 desafios','p',s=>s.prob>=10],['p50','Caçador de golpes','Resolva 50 desafios','n',s=>s.prob>=50],['p200','Olho de águia','Resolva 200 desafios','q',s=>s.prob>=200],
 ['seq5','Em chamas','Acerte 5 desafios seguidos','b',s=>s.seqMax>=5],['seq15','Imparável','Acerte 15 desafios seguidos','r',s=>s.seqMax>=15],
 ['vidente','Vidente','Adivinhe 10 respostas','b',s=>s.previ>=10],
 ['v1','Primeira vitória','Vença uma partida','k',s=>s.vit>=1],['v10','Veterano','Vença 10 partidas','r',s=>s.vit>=10],['nv4','Desliga-robô','Vença o Bip','n',s=>s.bot>=4],['nv6','Domador de dragão','Vença o Faísca','q',s=>s.bot>=6],['nv8','Luz na sombra','Vença o Rei Sombra','k',s=>s.bot>=8],
 ['gemas20','Pensador de cristal','Ganhe 20 gemas de pensador','b',s=>s.gemas>=20],['gemas100','Tesouro da calma','Ganhe 100 gemas de pensador','k',s=>s.gemas>=100],['semdica','Sem rodinhas','Vença sem pedir dica','n',s=>s.semDica>=1],
 ['terr3','Explorador','Conquiste 3 territórios','n',s=>s.terr>=3],['terr12','Imperador do xadrez','Conquiste os 12 territórios','k',s=>s.terr>=12],
 ['copa','Taça na mão','Vença um campeonato','k',s=>s.copas>=1],['dias7','Hábito de mestre','Jogue em 7 dias diferentes','r',s=>s.dias>=7]];
const TITULOS=[[0,'Peão corajoso'],[150,'Cavaleiro aprendiz'],[450,'Bispo das diagonais'],[1000,'Torre de guarda'],[2000,'Dama estrategista'],[3800,'Rei do tabuleiro'],[6500,'Lenda viva']];
