# Prancheta FC ⚽📋

**Monte o time. Ganhe a resenha.**

Prancheta FC é um modo carreira de futebol para jogar online com os amigos, no estilo dos quadros de reconstrução do YouTube. Cada presidente pega um clube, na mesma liga ou cada um na sua, tira as cartas da diretoria, reconstrói o elenco posição por posição no mercado e disputa os jogadores no leilão. Depois, o futebol do mundo inteiro é simulado mês a mês, com ligas, copas e continentais.

🌐 **Jogar:** https://pranchetafc-jogo.vercel.app

🧱 **Todos os jogos da turma:** https://central-da-resenha.vercel.app (o botão no topo da página inicial leva até lá)

## Como é uma partida

1. **Sala e clube**: quem cria a sala escolhe a liga, o modo e as regras, e manda o link para os amigos. Cada um pega um clube, e os bots escolhem por último. O orçamento depende do tamanho do clube, com um sorteio em cima.
2. **Draft de cartas**: cada presidente tira 2 missões da diretoria (envelope lacrado), 2 extratos (dinheiro que entra ou sai) e 1 carta na manga (secreta) por temporada. A manchete do dia vale para todos.
3. **Mercado**: uma posição por vez. Em sentido horário, cada um decide se vende ou mantém o titular, e depois escolhe um reforço em segredo. Tem uma opção para cada presidente, e os selos mostram quem ajuda (verde) ou atrapalha (vermelho) nas missões. Em toda rodada o jogo procura opções que cada presidente consiga pagar. Quem está com o caixa baixo ainda recebe **Oportunidades**: jogadores com 40% de desconto que só esse grupo pode levar, até 2 por mercado.
4. **Leilão**: dois presidentes no mesmo jogador? Quem paga mais leva.
5. **Temporada**: o mundo todo é simulado mês a mês. O jogo para nos sorteios e no mata-mata, e os resultados são revelados um por um. **Todo mês você decide**: um dilema (poupar titulares, aumento do craque, bicho, briga no vestiário, garoto da base...) com efeito em força, dinheiro ou lesões, e se a prioridade é a liga ou as copas. No meio da temporada abre a janela de transferências, que termina com o **último dia da janela**: 3 jogadores e lances fechados ao mesmo tempo (dá para desligar na sala).
   - **Vagas nas copas**: o campeão da Libertadores, da Sul-Americana, da Copa do Brasil ou da Copa Argentina entra na próxima Libertadores e abre +1 vaga para o país. Se ele já estava na zona de classificação, a vaga da tabela desce para o próximo sem vaga, e as da Sul-Americana descem junto. Na Europa, os campeões da Champions e da Europa League vão à Champions, o da Conference à Europa League, e o da copa nacional usa uma vaga de Europa League do país. A tabela mostra as vagas e quem entrou por título (`contSpots`, em `src/engine.js`).
   - **Tabela da Champions, Europa League e Conference**: aparece inteira, com a posição real de cada clube e as cores de quem vai direto às oitavas (1º ao 8º), ao playoff (9º ao 24º) ou sai (25º em diante).
   - **Sorteio das copas**: o confronto sorteado vale até o jogo, mesmo nos meses em que a copa não tem rodada.
   - **Relógio do mês**: fica parado enquanto houver clássico entre presidentes e só começa a contar depois do último. Todo clássico com os dois times livres começa junto; quem tem 2 ou mais no mês joga um depois do outro, e o adversário espera. Se todos apertarem Simular, os jogos que faltam terminam na hora.
6. **Resenha**: títulos, prêmios individuais, seleção do campeonato e missões viram pontos. Missão não cumprida? Gira a **roleta do azar**.

## Modos

- **Uma temporada**: mercado com prateleiras ouro, prata e bronze.
- **Carreira**: várias temporadas, com veteranos, jogadores no auge e promessas, evolução de over e potencial, garotos da base, aposentadorias, acesso e rebaixamento.
- **Carreira livre**: mercado do mundo inteiro aberto em dias, com propostas fechadas, e gestão do clube mês a mês (contas, obras, comissão, olheiros e base).
- **Modo rápido**: uma partida em uns 20 minutos.
- **Solo**: você contra bots, para treinar.

## Clube novo 🏗️
Na Carreira, a opção "Cada um cria o seu" troca os clubes de verdade por clubes criados na hora.
- **Estúdio**: nome, estádio, escudo e quatro uniformes (principal, reserva, terceiro e goleiro), com as peças do Kings e mais 10 estampas, 1 gola, 10 combinações de cores e 6 identidades. Quem tem time salvo no Kings traz com a mesma conta. O clube fica guardado para as próximas partidas.
- **Elenco em 5 pacotes**: Espinha dorsal, Craques, Joias, Velha guarda e Operários (`PK`, em `src/engine.js`). Cada um só traz jogadores da categoria dele e mostra de 6 a 10 cartas; a pessoa escolhe de 3 a 6 e o resto volta para o mercado, até fechar 24 jogadores. A receita é a mesma para todos, medida pelo meio da tabela da liga. O jogo não deixa terminar sem 2 goleiros, 3 zagueiros, 1 lateral de cada lado, 5 de meio e 4 de ataque (`PK_MIN`). Dá para trocar um pacote inteiro uma vez. Quem deixa o tempo acabar tem a escolha feita pelo jogo. O clube criado entra na vaga de um dos mais fracos da liga. Teste: `node tests/test_pacotes.js`.
- **Contratos na sorte**: 5 cartas fechadas para o patrocínio master, 5 para o fornecedor e, com o estádio no nível Arena, 5 para o nome do estádio. Cada contrato tem valor, duração e meta com bônus, e a marca aparece no uniforme. Os patrocinadores e 4 fornecedores são inventados e têm logo desenhado em `src/marcas.js`. As 15 marcas de verdade usam o símbolo oficial (traçados do Simple Icons e da Wikimedia); na camisa vai só o símbolo. Uma troca por temporada.
- **Melhorias**: cada obra mostra o caminho inteiro, do nível atual ao último. São 9 estruturas com 4 níveis, até 2 obras por temporada. Escola de defesa, laboratório do meio e centro de finalização mexem nos gols em 0,5% por nível (`NC_SET`). As três no máximo valem uns 2 pontos em 38 rodadas. Com 1,2%, quem só fazia essas obras fazia o dobro de pontos na carreira; com 0,5% (24 carreiras simuladas) quem investe fica igual a quem guarda o dinheiro.
- **Estádio e identidade**: gramado, mosaico, hora, cores, apelido, torcida, grito e mascote. Só aparência (`c.x`, ação `visual`). O rascunho aberto e não salvo vale só na carreira em que foi aberto (`UI.ncPx.uid`).
- **Fama**: sobe e desce com a campanha, e aumenta contratos e venda de camisas.
- **Estrelas**: dourada para liga, continental e mundial; prateada para copa nacional e supercopa.
- **Uniforme novo**: um por temporada, a partir da segunda. As camisas antigas vão para o museu da aba Clube.

Arquivos: regras na seção "CLUBE NOVO" de `src/engine.js`, telas em `src/clube-tela.js`. `src/clube-dados.js` e `src/clube-arte.js` são gerados por `python -X utf8 tools/traz_estudio.py`, que lê a pasta do Kings ao lado: mude o desenho lá e rode de novo. Os dados do clube ficam na sala (`S.nc`), nunca na lista de clubes, que é dividida entre as salas do servidor.

Teste: `node tests/test_clube.js` (ou com um número de 0 a 4 para rodar uma parte) e `node tests/test_clube_save.js` (salvar e voltar outro dia).

## Situações do mês 📅
Antes de cada mês, cada presidente resolve uma situação. São 39 (`DIL`, em `src/engine.js`), 5 delas só para quem criou o clube. `S.dilV` guarda as que cada pessoa já viu, valendo pela carreira toda, então nada se repete antes de acabar a lista. O efeito fica em até 2 pontos de força por poucos meses, para situação nova não desequilibrar.

Teste: `node tests/test_decisoes.js`.

## Várias ligas na mesma sala 🗺️
Na sala, "Cada um na sua liga" deixa uma pessoa jogar com time da Premier League e outra com time da LaLiga. Quem cria a sala marca as ligas que valem (até 12); sem marcar nenhuma, valem todas as primeiras divisões grandes.
- Todos disputam a mesma pontuação. Quem está em ligas diferentes se enfrenta nas copas continentais e nos mundiais; quem está na mesma liga também tem clássico nela.
- No sorteio de clubes só entram os maiores de cada liga. Um clube médio do Brasil briga pelo título muito mais do que um da Europa, e a medição mostrou que isso desequilibrava a sala.
- Salas e carreiras salvas antes desta opção continuam com uma liga só.

Teste: `node tests/test_ligas.js`.

## Destaques

- 🏆 **Copa espera o clássico**: os outros resultados da fase, o próximo sorteio e a fase seguinte só saem quando o último clássico daquela copa acaba. No modo rápido, a simulação para no mês em que houver clássico de copa.
- ⚔️ **Clássico ao vivo**: jogos entre amigos lance a lance, na liga e nas copas (fase de grupos, mata-mata com ida e volta, prorrogação e pênaltis, finais e supercopas), com **tática liberada o jogo inteiro**: estilo e formação mudam com a bola rolando, valem em até 5 minutos de jogo e ficam em segredo até o apito final (o adversário só vê que você mexeu). O jogo é sorteado em blocos de 5 minutos (`liveBlock`), nas semifinais e na final do draft também. Os jogos do mês rolam ao mesmo tempo: o seu fica em destaque e os outros aparecem em quadros (toque para assistir).
- 📋 **Prancheta**: 10 formações, cada uma com a força do seu time nela (4-3-3, 4-4-2, 4-2-3-1, 3-5-2, 5-3-2, 4-1-4-1, 4-3-1-2, 3-4-3, 4-2-4 e 5-4-1), estilo de jogo (pedra, papel e tesoura), titulares, capitão e treino do mês, com o valor de cada jogador. Formação aberta faz e sofre mais gols; fechada, o contrário (`FORM_FX`).
- 🔀 **Posições secundárias**: 11 mil jogadores jogam em mais de um lugar e perdem só 1 ponto na secundária. Vêm do EA FC (SoFIFA) por `tools/posicoes.py`, na coluna `pos2` de `data/world.json`.
- 🚑 **Elenco vivo**: lesões raras, expulsões, propostas de clubes de fora e evolução mês a mês, de over, potencial e valor, para o mundo inteiro: clubes da sala, clubes do computador e jogadores do mercado. A carta mostra ▲ ou ▼ com quanto o over mudou.
- 🏆 **Premiações**: campeões de todas as competições, prêmios individuais e seleção do campeonato.
- 💾 **Salvar e continuar outro dia**: quem comanda a sala salva a partida, e todo mundo volta depois pela página inicial ou pelo código, com os mesmos clubes, elencos, dinheiro e títulos. O relógio para e ninguém vira bot enquanto isso. Se todo mundo sair sem salvar, a sala guarda sozinha.
- 🥇 **Títulos**: aba com as taças de cada presidente e os campeões de cada temporada da carreira.
- 🏅 **Ranking entre amigos** e 👥 **lista de amigos** com link de amizade.
- 🔐 **Conta com Discord ou Google**: perfil, foto, histórico e salas em qualquer aparelho.
- 👀 **Espectadores**: quem chega com a sala cheia ou o jogo começado assiste ao vivo.
- 🎥 **Modo streamer**: esconde o código da sala e as escolhas secretas.
- 🎨 Narração, som da torcida, reações e imagem do resultado para compartilhar. No Modo Draft, a imagem traz quem foi campeão, o placar da final, o time titular no campo, o craque, quem fez mais gols e a colocação de todo mundo.

## Momentos grandes
No fim da temporada, o título mais importante conquistado por um presidente da sala aparece em tela cheia, com o escudo do clube no troféu 3D. O campeão da resenha também ganha a sua cena. Um toque pula.

### Taças 🏆
Cada competição tem a sua taça desenhada (`src/tacas.js`), inspirada na de verdade: Champions, Libertadores, Europa League, Conference, Sul-Americana, mundiais, as grandes ligas, as principais copas nacionais e as supercopas. Os outros países usam modelos com a cor de cada um. Quando uma final ao vivo acaba, a taça sobe na tela na hora. São desenhos próprios, sem foto nem marca oficial.

## Jogos grandes ao vivo ⭐
Além dos clássicos entre presidentes, vão ao vivo: a final da Champions, da Libertadores, da Intercontinental e do Super Mundial (sempre); e, quando um presidente de verdade joga, supercopa, semifinal e final das copas, quartas em diante nas continentais e o mata-mata do Super Mundial. Quem não quiser desliga nas regras da sala. No ritmo rápido só há clássicos.

## Super Mundial 🌍
De 4 em 4 anos, como na vida real (2029, 2033, 2037...), depois das finais de maio. A sala também pode escolher "Todo ano" ou "Não".
- 32 clubes em 8 grupos, passam 2 de cada, e mata-mata de jogo único em campo neutro.
- Campeão continental das últimas 4 temporadas tem vaga garantida. O resto vai para o ranking (força e campanha nas continentais), no máximo 2 por país. Os campeões não contam nesse limite, então um país pode ter 3 ou mais clubes. Na Concacaf o limite também não vale, porque o jogo só tem clubes dos Estados Unidos e do México.
- O jogo não tem clubes da África e da Oceania: as vagas deles foram divididas. Ficam 14 da Europa, 8 da América do Sul, 5 da Concacaf e 5 da Ásia.
- Vale 30 pontos, conta como título do jogador e para a carta "Dono do mundo". A Intercontinental continua todo ano.

Teste: `node tests/test_mundial.js`.

## Cartas

114 missões da diretoria, 27 manchetes do dia, 18 cartas na manga e vários extratos (metade bons, metade ruins). Dá para ver todas no site, em **Todas as cartas**.

- **Sem carta de graça nem impossível**: as metas de fim de temporada só saem para clubes em que elas são um desafio, conforme a força do elenco na liga. "Título" é para os mais fortes, "não cair" é para os mais fracos.
- **Contagem ao vivo**: cada missão mostra quanto falta (2/3 no mercado, 5/7 vitórias fora, melhor série). Missão que sai no meio do mercado avisa a partir de qual rodada conta.
- **O que vale é o momento da compra**: clube, liga, over e títulos que o jogador tinha quando foi contratado.
- Metas de "não faça tal coisa" também pedem contratações, então ficar parado não cumpre.
- Carta na manga **Perdão da diretoria**: a primeira missão não cumprida é perdoada, sem perder pontos e sem roleta do azar.

### Títulos ganhos na carreira 🏆
Quem estava no elenco do campeão leva a taça para o currículo, em qualquer clube do mundo: liga, copa nacional, continentais e Mundial. A taça aparece dourada na carta do jogador, com "nesta carreira", e passa a contar para as missões. Um jogador sem liga na vida real que foi campeão na temporada 1 já serve para "contrate um campeão de liga" na temporada 2.

### Potencial até 99
O potencial muda a cada temporada, conforme minutos, gols e a fase do jogador, e agora vai até 99. O over acompanha: numa carreira longa, alguns craques chegam lá.

Testes: `node tests/test_cartas.js` e `node tests/test_titulos.js`.

Antes de entregar uma missão, o jogo confere o clube, o dinheiro e as posições que ainda faltam: no meio do mercado não sai carta de trocar uma posição que já passou. Enquanto a missão está aberta, o mercado traz jogadores que servem para ela e cabem no bolso de quem tem a carta. Outro presidente ainda pode disputar o mesmo jogador.

## Orçamento e dinheiro guardado 💶
Na carreira, o orçamento de cada temporada soma receita do clube, colocação na liga, títulos e copas, mais o que sobrou no caixa. Tudo parte de uma **referência da sala**: a média dos orçamentos iniciais, com reajuste de 5% por temporada (até 50%). Ela não depende do caixa de ninguém, então o dinheiro não se multiplica sozinho.

A **sobra** passa para a temporada seguinte até metade da referência (`FP.sobra`, em `src/engine.js`). O que passar disso se perde. A tela de orçamentos mostra a conta e o limite. Carreiras salvas antes desta regra se ajustam na virada. Teste: `node tests/test_orcamento.js`.

## Mercado das próximas temporadas 🔎
- Cada presidente encontra, em cada posição, pelo menos 3 jogadores melhores que o titular dele e que cabem no bolso, sempre que existirem. Se não existir nenhum, aparecem promessas ou substitutos mais novos.
- Quem apareceu no mercado passado pode voltar, se ainda melhora o time de alguém.
- **Revelações**: na virada, em posições nas quais quase ninguém no mundo supera os titulares da sala, alguns jogadores de outros clubes sobem 1 ou 2 pontos acima do melhor titular (até 95). Aparecem na tela de orçamentos.

Teste: `node tests/test_mercado.js`.

## Modo claro e escuro
Modo claro e modo escuro: o botão fica no topo e, no celular, no menu ☰, também durante a partida. A escolha fica guardada no aparelho.

## Como jogar e novidades 📖
O botão de regras abre o guia do jogo: a partida passo a passo, um exemplo, dicas e as regras completas. O megafone no topo da página inicial mostra o que mudou em cada atualização, com um ponto vermelho enquanto houver novidade não vista.
- `src/guia-texto.js`: os textos do guia deste jogo.
- `src/novidades.json`: a lista de atualizações, da mais nova para a mais antiga. **Toda publicação ganha uma entrada aqui**: `d` é a data, `t` o título e `i` os itens. O `build.py` copia para `docs/novidades.json`, que a Central da Resenha lê.
- `src/guia.js`: a janela, igual nos 9 jogos. Mudou num, copie para os outros.

## Contas e ranking de todos os jogos 🏅
O servidor do Prancheta guarda o login e o ranking da turma para a Central e os outros jogos (`src/contas.js`), porque as chaves do Discord e do Google já estão nele.
- **Login de um site para o outro**: cada jogo tem o próprio endereço, então quem sai de um para o outro leva um passe que vale uma vez, por 5 minutos (`/conta/passe` e `/conta/troca`). O login nunca vai no link.
- **Resultados**: só os servidores das salas mandam, pela classe `Contas`, que é uma ligação interna do Cloudflare e não tem endereço na internet.
- **Pontos**: 5 por terminar, 10 por pessoa que ficou atrás e mais 10 para quem venceu. Em jogo de time, quem venceu ganha 10 por metade da sala. O total é multiplicado pelo peso do jogo (`PESO`: 1 rápido, 2 médio, 3 longo).
- **Não conta**: bot, partida de uma pessoa só, partida com menos de 2 minutos e a mesma conta duas vezes na sala.
- O mês vira no horário de Brasília. Cada conta guarda os últimos 13 meses e o total.
- Quem já tinha partidas no ranking do Prancheta começa com elas no total, com pontos estimados: 15 por partida e 60 por vitória.
- Quem joga junto entra no ranking um do outro. Quem foi tirado não volta sozinho.
- O Sintonia em grupo manda `rec` em vez de colocação: não soma ponto, guarda a melhor marca (`recordeDe`).
- `/conta/perfil` guarda o perfil do Kings. Com dois aparelhos salvando vale o último, mas título e temporada nunca somem.
- Jogo novo com conta: ponha o peso em `PESO`, copie `conta.js` e `conta-sala.js`, escreva o `placar.js` do jogo e marque `conta: 1` em `src/jogos.js` da Central.

Teste: `node tests/test_contas.js` (usa também os servidores dos outros jogos, se estiverem na pasta ao lado).

## Séries C, D e Acesso 🇧🇷
O Brasil tem as quatro divisões e a Divisão de Acesso, com 185 clubes e elencos reais. Dá para escolher qualquer uma como liga da sala, ou marcar várias em "Cada um na sua liga".
As divisões são as de 2027, com os elencos do começo de janeiro. Ficam em `data/brasil.json`, e `tools/brasil.py` junta com o resto.

- **Série C**: 24 clubes em pontos corridos, turno e returno. Sobem 4 e caem 4.
- **Série D**: 96 clubes em 16 grupos por região, turno e returno, até novembro. Passam 4 de cada grupo, e o mata-mata é em ida e volta. Os semifinalistas sobem. Presidentes da sala caem no mesmo grupo (até 4 por grupo), para se enfrentarem.
- **Divisão de Acesso**: os 25 clubes que ficaram sem vaga na D de 2027, em turno único. Sobem 8 e caem os 8 piores da D. Nenhum clube sai do jogo.
- **Carreira salva**: quem começou antes da virada para 2027 segue com as divisões e os elencos que tinha (`epoca`, em `src/engine.js`).
- **Copa do Brasil**: 126 clubes (A, B e C inteiras e 62 da D). São quatro fases em jogo único, e a Série A entra quando sobram 32.
- Uma carreira que já estava em andamento termina a temporada como estava. As divisões novas entram na temporada seguinte.
- Depois de rodar o `build_data.py`, rode `python -X utf8 tools/brasil.py` para pôr as divisões de volta.

Teste: `node tests/test_series.js 3`.

## Dados

59 ligas, 1.086 clubes e cerca de 31 mil jogadores, com elencos, idades, valores e fotos do Transfermarkt (dezembro de 2026; no Brasil, janeiro de 2027). Overall e potencial do EA FC 27; quem não está no jogo ganha um overall estimado pelo valor, pela idade e pela liga.

## Visual e sala de espera 🎨
- O visual novo fica em `src/pele.css` e `src/pele.js`, por cima do estilo de base. É verde, com o campo em pé.
- Na sala de espera, cada presidente tem um armário com a sua camisa (`src/espera.js`).
  Não há uma segunda lista de nomes: remover alguém fica embaixo do armário.
- Os botões têm só o contorno. As opções já escolhidas continuam preenchidas.
- Cada missão mostra o prazo (`presPrazo`, em `src/app.js`): uma casinha por rodada do mercado, quantas faltam e de qual até qual ela vale. Missão de fim de temporada mostra os jogos da liga que faltam.
- As cartas do draft são objetos (`src/cartas.js`): o envelope da **missão da diretoria**, o papel do **extrato**, a **carta na manga** do paletó e o jornal da **manchete do dia**. Quem tira a carta vê a cena grande; os outros veem um resumo na mesa, e a carta na manga continua secreta. No código elas seguem como `pres`, `fin`, `cor` e `uni`, por causa das carreiras salvas.
- O modo streamer também esconde o estilo escolhido no intervalo.

## Leveza no celular 📱
- `temhas.py` troca, na hora do build, cada regra `:has()` do CSS por uma classe posta por um script pequeno. Com `:has()`, até o relógio andando fazia o celular recalcular a página inteira.
- A largura da tela fica guardada em `LARG` e só muda no `resize`. Não leia `innerWidth` dentro de timer.
- Brilhos e barras que se repetem animam com `translate` e `scale`, nunca com `left` ou `width`.

## Carreira livre 🌍
- Regras em `src/engine.js`, no bloco "CARREIRA LIVRE"; telas em `src/livre-tela.js`. Modo `livre` em `settings.mode`. O estado fica em `S.lv` (a janela) e em `S.lv0`, `S.lv1`... (cada presidente).
- **Ordem da temporada**: clubes, janela de 10 dias, meses até dezembro, janela de 6 dias, meses finais, resumo e virada.
- **Dia**: vira quando todos apertam Pronto ou quando o tempo acaba. Aí saem as respostas, as notícias e as viagens dos olheiros.
- **Propostas**: o servidor manda aos outros só que existe uma proposta, nunca o valor. Duas pessoas no mesmo jogador: a maior leva.
- **Lista do mercado**: é uma amostra sorteada por janela, igual para todos, sem ranking de melhores. Limite e valor exato só aparecem depois de observar.
- **Ordens da diretoria**: três por janela, e cada pessoa fica com uma. O selo verde marca quem ajuda e o vermelho, quem quebra.
- **Evolução**: não depende do treino do mês, que só mexe nos jogos. Os garotos da base têm treino próprio, igual para qualquer posição.
- Teste: `node tests/test_livre.js 4 1` (presidentes e temporadas).
