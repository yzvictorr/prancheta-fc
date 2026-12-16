# Reconstrói FC ⚽🛠️

Modo carreira online com os amigos, no formato dos quadros de reconstrução do YouTube: cada um pega um clube da mesma liga, faz o draft das cartas e reconstrói o time no mercado, posição por posição. Depois a temporada é simulada junto com o futebol do mundo todo.

Site: https://reconstroifc.vercel.app · Servidor das salas: Cloudflare (Workers + Durable Objects)

## Como funciona
- **Clubes**: o anfitrião escolhe a liga (ou sorteio) e cada um escolhe o clube (ou aleatório). Todos na mesma liga.
- **Orçamento**: depende do valor do elenco no Transfermarkt, com um sorteio em cima (ou igual para todos).
- **Draft de cartas**: 2 presidenciais, 2 financeiras e 2 coringas por jogador (5 jogadores = 10 de cada). A ordem é sorteada; no começo cada um escolhe 1 de cada tipo, virada para baixo. No meio do mercado, as que sobraram, com a ordem invertida (quem escolheu por último começa). As financeiras são metade boas e metade ruins. A presidencial universal vale para todos.
  - 44 presidenciais, 36 financeiras, 14 coringas e 16 universais.
- **Mercado (11 rodadas)**: alguém escolhe a posição, cada um vende ou mantém o titular (pode ir ao mercado sem vender), e escolhe em segredo:
  - *Uma temporada*: prateleiras ouro, prata e bronze.
  - *Carreira*: veteranos, auge ou promessas (cada um com até 3 prateleiras); primeiro a categoria, depois o jogador. Antes do mercado, cada um decide o destino dos 3 reservas mais caros.
  - As opções sempre melhoram os times da sala e cabem no orçamento. Sem dinheiro = bloqueado. Escolheram o mesmo? **Leilão**. Vendeu e não contratou? Entra o reserva.
- **Janela do meio da temporada**: até 2 reforços, sem leilão (quem clicar primeiro leva), com as sobras do mercado e alguns adicionais.
- **Temporada**: liga, copa nacional, continentais (Champions, Europa League, Conference, Libertadores, Sul-Americana, Concacaf, AFC), supercopas e Intercontinental. Todas as 56 ligas são simuladas.
- **Carta não cumprida**: na carreira, roleta do azar (multa de 5% a 20% do orçamento); numa temporada, −2 de força por carta.
- **Carreira**: evolução e aposentadoria dos jogadores, garotos da base, acesso e rebaixamento, campeão da copa vai para a Europa League/Libertadores, premiação e ranking.

## Dados
Elencos, posições, idades, valores, fotos e escudos do Transfermarkt (dezembro de 2026), 56 ligas, 941 clubes, 27 mil jogadores. Overall e potencial do EA FC 27 pelo SoFIFA; quem não está no jogo ganha over estimado pelo valor, idade e liga (erro médio de ~2 pontos).
Para atualizar: `tools/scrape_transfermarkt.js` e `tools/scrape_sofifa.js` no console do navegador, depois `python3 tools/build_data.py tm_elencos.json sofifa_fc.json tm_fotos.json` e `python3 build.py`.

## Estrutura
```
src/        engine.js (regras e simulação), app.js (telas e rede), server.js (sala na Cloudflare), style.css
data/       world.json
docs/       site (Vercel / GitHub Pages): index.html + world.js + config.js
server/     worker.js gerado para a Cloudflare
dist/       reconstroi-fc.html: arquivo único, modo solo contra bots
tests/      node tests/test_game.js career 3 GB1
```

## Publicar
1. Cloudflare: *Workers & Pages > Create > Import a repository* com este repositório (lê o `wrangler.jsonc`).
2. O endereço do servidor fica em `docs/config.js`.
3. Vercel: importar o repositório, *Framework: Other*, sem build, *Output Directory* `docs`.
