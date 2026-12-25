// último dia da janela: lances fechados, limites, empate, segredo e jogadores no time certo
global.WORLD = require('../data/world.json'); const E = require('../src/engine.js'); E.initWorld(WORLD);
const ok = (c, m) => { if (!c) throw new Error(m); }; let seen = 0, sold = 0, ties = 0;
for (let g = 0; g < 4; g++) {
  const S = E.newGame('T', 'h', 'Ana', 'local'); for (let i = 0; i < 3; i++) E.applyAction(S, { t: 'addbot' }, 0, true, 0);
  E.applyAction(S, { t: 'settings', v: { mode: 'career', seasons: 2, league: 'BRA1', pick: 'random', fast: true, lastday: g < 3 } }, 0, true, 0);
  let t = 1e6, n = 0; E.applyAction(S, { t: 'start' }, 0, true, t);
  while (S.phase !== 'final' && n++ < 60000) {
    t += 700; const ld = S.phase === 'window' && S.win.ld;
    if (ld) {
      ok(g < 3, 'desligado mas apareceu');
      if (!ld.res && !ld.bids[0]) {
        seen++; const o = ld.pool[0], m = S.managers[0]; ok(ld.pool.length <= 3 && new Set(ld.pool.map(x => x.pid)).size === ld.pool.length, 'pool');
        if (!m.noWin) {
          ok(!E.applyAction(S, { t: 'ldbid', b: { [o.pid]: m.money + 1 } }, 0, false, t), 'aceitou lance sem dinheiro');
          if (o.min > 0.5) ok(!E.applyAction(S, { t: 'ldbid', b: { [o.pid]: o.min - 0.5 } }, 0, false, t), 'aceitou abaixo do mínimo');
          ok(!E.applyAction(S, { t: 'ldbid', b: { [o.pid]: -5, x: 9 } }, 9, false, t), 'aceitou quem não joga');
          // empate forçado com o bot 1, com 1 a menos em caixa
          { const b1 = S.managers[1]; if (!ld.bids[1] && !b1.noWin) { m.money = 900; b1.money = m.money - 0.5; if (b1.money >= o.min) { ok(E.applyAction(S, { t: 'ldbid', b: { [o.pid]: b1.money } }, 1, false, t), 'bot'); ok(E.applyAction(S, { t: 'ldbid', b: { [o.pid]: b1.money } }, 0, false, t), 'eu'); ld.tie = 1; } } }
          if (!ld.bids[0]) ok(E.applyAction(S, { t: 'ldbid', b: {} }, 0, false, t), 'passar');
          ok(ld.res || !E.applyAction(S, { t: 'ldbid', b: {} }, 0, false, t), 'mandou duas vezes');
        }
        if (!ld.res) { const V = E.pubS(S); ok(Object.values(V.win.ld.bids).every(x => x === 1), 'vazou lance'); ok(typeof S.win.ld.bids[0] === 'object', 'estragou o estado'); }
      }
      if (ld.res && !ld.chk) { ld.chk = 1; ld.res.forEach((r, k) => { if (r.win == null) return; sold++; ok(E.pl(S, r.pid).c === S.managers[r.win].club, 'time errado'); ok(r.rows.every(x => x[1] <= r.rows[0][1]), 'não ganhou o maior'); if (k === 0 && ld.tie && r.rows[0][1] === (r.rows[1] || [])[1] && [0, 1].includes(r.win)) { ties++; ok(r.win === 1, 'empate errado'); } }); }
    }
    S.managers.forEach(m => ok(!isNaN(m.money) && m.money >= 0 || !ld, 'dinheiro ' + m.money));
    if (['budget', 'mktend', 'half', 'end', 'summary', 'sim'].includes(S.phase)) E.applyAction(S, { t: 'next' }, 0, true, t);
    else { if (S.deadline && !ld) t = Math.max(t, S.deadline); if (S.mk && S.mk.deadline) t = Math.max(t, S.mk.deadline); E.gameTick(S, t); }
  }
  ok(S.phase === 'final', 'não terminou: ' + S.phase);
}
ok(seen > 0 && sold > 0 && ties > 0, 'nunca aconteceu'); console.log('ok: últimos dias', seen, 'vendidos', sold, 'empates', ties);
