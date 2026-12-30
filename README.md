# Prancheta FC ⚽📋

**Monte o time. Ganhe a resenha.**

Prancheta FC é um modo carreira de futebol para jogar online com os amigos, no estilo dos quadros de reconstrução do YouTube. Cada presidente pega um clube da mesma liga, tira as cartas da diretoria, reconstrói o elenco posição por posição no mercado e disputa os jogadores no leilão. Depois, o futebol do mundo inteiro é simulado mês a mês, com ligas, copas e continentais.

🌐 **Jogar:** https://pranchetafc-jogo.vercel.app

🧱 **Todos os jogos da turma:** https://central-da-resenha.vercel.app (o botão no topo da página inicial leva até lá)

## Como é uma partida

1. **Sala e clube**: quem cria a sala escolhe a liga, o modo e as regras, e manda o link para os amigos. Todos pegam um clube da mesma liga, e os bots escolhem por último. O orçamento depende do tamanho do clube, com um sorteio em cima.
2. **Draft de cartas**: cada presidente tira 2 cartas presidenciais (missões da diretoria), 2 financeiras (dinheiro que entra ou sai) e 1 coringa secreta por temporada. A carta universal vale para todos.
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
- **Modo rápido**: uma partida em uns 20 minutos.
- **Solo**: você contra bots, para treinar.

## Destaques

- 🏆 **Copa espera o clássico**: os outros resultados da fase, o próximo sorteio e a fase seguinte só saem quando o último clássico daquela copa acaba. No modo rápido, a simulação para no mês em que houver clássico de copa.
- ⚔️ **Clássico ao vivo**: jogos entre amigos lance a lance, na liga e nas copas (fase de grupos, mata-mata com ida e volta, prorrogação e pênaltis, finais e supercopas), com escolha de estilo no intervalo, secreta até a bola voltar a rolar. Os jogos do mês rolam ao mesmo tempo: o seu fica em destaque e os outros aparecem em quadros (toque para assistir).
- 📋 **Prancheta**: formação, estilo de jogo (pedra, papel e tesoura), titulares, capitão e treino do mês, com o valor de cada jogador.
- 🚑 **Elenco vivo**: lesões raras, expulsões, propostas de clubes de fora e evolução mês a mês, de over, potencial e valor, para o mundo inteiro: clubes da sala, clubes do computador e jogadores do mercado. A carta mostra ▲ ou ▼ com quanto o over mudou.
- 🏆 **Premiações**: campeões de todas as competições, prêmios individuais e seleção do campeonato.
- 💾 **Salvar e continuar outro dia**: quem comanda a sala salva a partida, e todo mundo volta depois pela página inicial ou pelo código, com os mesmos clubes, elencos, dinheiro e títulos. O relógio para e ninguém vira bot enquanto isso. Se todo mundo sair sem salvar, a sala guarda sozinha.
- 🥇 **Títulos**: aba com as taças de cada presidente e os campeões de cada temporada da carreira.
- 🏅 **Ranking entre amigos** e 👥 **lista de amigos** com link de amizade.
- 🔐 **Conta com Discord ou Google**: perfil, foto, histórico e salas em qualquer aparelho.
- 👀 **Espectadores**: quem chega com a sala cheia ou o jogo começado assiste ao vivo.
- 🎥 **Modo streamer**: esconde o código da sala e as escolhas secretas.
- 🎨 Temas Estádio, TV e eSports neon, narração, som da torcida, reações e imagem do resultado para compartilhar. No Modo Draft, a imagem traz quem foi campeão, o placar da final, o time titular no campo, o craque, quem fez mais gols e a colocação de todo mundo.

## Momentos grandes
No fim da temporada, o título mais importante conquistado por um presidente da sala aparece em tela cheia, com o escudo do clube no troféu 3D. O campeão da resenha também ganha a sua cena. Um toque pula.

### Taças 🏆
Cada competição tem a sua taça desenhada (`src/tacas.js`), inspirada na de verdade: Champions, Libertadores, Europa League, Conference, Sul-Americana, mundiais, as grandes ligas, as principais copas nacionais e as supercopas. Os outros países usam modelos com a cor de cada um. Quando uma final ao vivo acaba, a taça sobe na tela na hora. São desenhos próprios, sem foto nem marca oficial.

## Jogos grandes ao vivo ⭐
Além dos clássicos entre presidentes, vão ao vivo: a final da Champions, da Libertadores, da Intercontinental e do Super Mundial (sempre); e, quando um presidente de verdade joga, supercopa, semifinal e final das copas, quartas em diante nas continentais e o mata-mata do Super Mundial. Quem não quiser desliga nas regras da sala. No ritmo rápido só há clássicos.

## Super Mundial 🌍
De 4 em 4 anos, como na vida real (2029, 2033, 2037...), depois das finais de maio. A sala também pode escolher "Todo ano" ou "Não".
- 32 clubes em 8 grupos, passam 2 de cada, e mata-mata de jogo único em campo neutro.
- Campeão continental das últimas 4 temporadas tem vaga garantida. O resto vai para o ranking (força e campanha nas continentais), no máximo 2 por país.
- O jogo não tem clubes da África e da Oceania: as vagas deles foram divididas. Ficam 14 da Europa, 8 da América do Sul, 5 da Concacaf e 5 da Ásia.
- Vale 30 pontos, conta como título do jogador e para a carta "Dono do mundo". A Intercontinental continua todo ano.

Teste: `node tests/test_mundial.js`.

## Cartas

114 presidenciais, 27 universais, 18 coringas e várias financeiras (metade boas, metade ruins). Dá para ver todas no site, em **Todas as cartas**.

- **Sem carta de graça nem impossível**: as metas de fim de temporada só saem para clubes em que elas são um desafio, conforme a força do elenco na liga. "Título" é para os mais fortes, "não cair" é para os mais fracos.
- **Contagem ao vivo**: cada missão mostra quanto falta (2/3 no mercado, 5/7 vitórias fora, melhor série). Missão que sai no meio do mercado avisa a partir de qual rodada conta.
- **O que vale é o momento da compra**: clube, liga, over e títulos que o jogador tinha quando foi contratado.
- Metas de "não faça tal coisa" também pedem contratações, então ficar parado não cumpre.
- Coringa **Perdão da diretoria**: a primeira missão não cumprida é perdoada, sem perder pontos e sem roleta do azar.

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

## Dados

56 ligas, 941 clubes e cerca de 27 mil jogadores, com elencos, idades, valores e fotos do Transfermarkt (dezembro de 2026). Overall e potencial do EA FC 27; quem não está no jogo ganha um overall estimado pelo valor, pela idade e pela liga.
