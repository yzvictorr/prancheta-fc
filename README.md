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

## Cartas

51 presidenciais, 16 universais, 14 coringas e várias financeiras (metade boas, metade ruins). Dá para ver todas no site, em **Todas as cartas**.

Antes de entregar uma missão, o jogo confere o clube, o dinheiro e as posições que ainda faltam: no meio do mercado não sai carta de trocar uma posição que já passou. Enquanto a missão está aberta, o mercado traz jogadores que servem para ela e cabem no bolso de quem tem a carta. Outro presidente ainda pode disputar o mesmo jogador.

## Modo claro e escuro
Modo claro e modo escuro: o botão fica no topo e, no celular, no menu ☰, também durante a partida. A escolha fica guardada no aparelho.

## Dados

56 ligas, 941 clubes e cerca de 27 mil jogadores, com elencos, idades, valores e fotos do Transfermarkt (dezembro de 2026). Overall e potencial do EA FC 27; quem não está no jogo ganha um overall estimado pelo valor, pela idade e pela liga.
