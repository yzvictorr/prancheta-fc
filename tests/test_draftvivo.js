// draft: semifinal e final em blocos, com a tática mudando no meio do jogo
global.WORLD = require('../data/world.json'); const E = require('../src/engine.js'); E.initWorld(WORLD);
const ok = (c, m) => { if (!c) throw new Error(m); };
let mexi = 0, jogos = 0;
for (let r = 0; r < 6; r++) {
  const S = E.newGame('T', 'h', 'Ana', 'online'); for (let i = 1; i < 6; i++) E.applyAction(S, { t: 'addbot' }, 0, true, 0);
  E.applyAction(S, { t: 'settings', v: { mode: 'draft' } }, 0, true, 0); let t = 2e12, n = 0; ok(E.applyAction(S, { t: 'start' }, 0, true, t) !== false && /^dm/.test(S.phase), 'não abriu o draft: ' + S.phase);
  while (S.phase !== 'dmend' && n++ < 60000) {
    const L = S.dms && S.dms.live; t += L ? 250 : 3000; if (!L && ['dmprep', 'dmseason', 'dmdraft'].includes(S.phase)) E.applyAction(S, { t: 'dmnext' }, 0, true, t); E.gameTick(S, t); if (!L) continue;
    if (L.st === 'pre') { E.applyAction(S, { t: 'dmkick' }, 0, true, t); continue; }
    const g = L.games.find(x => x.h === 0 || x.a === 0); L.games.forEach(x => { if (x.st !== 'done') { const V = E.pubS(S).dms.live.games.find(y => y.k === x.k); ok(!V.tk && !V.nx, 'vazou'); } ok(x.sh.concat(x.sa).every(q => q[1] === 3 || (q[2] > 0 && q[2] <= 90)), 'minuto errado'); });
    if (g && g.st === 'h1' && g.b === 3 && !g.nx.h && !g.nx.a) { const k = g.h === 0 ? 'h' : 'a', st = g.tk[k].st === 'posse' ? 'contra' : 'posse', b = g.b; if (!E.applyAction(S, { t: 'dmht', st, f: '352' }, 0, false, t)) throw new Error('recusou'); while (g.b === b) E.gameTick(S, t += 250); ok(g.tk[k].st === st && g.tk[k].f === '352', 'não entrou'); mexi++; }
    if (L.games.every(x => x.st === 'done')) jogos++;
  }
  ok(S.phase === 'dmend', 'draft travou em ' + S.phase);
}
ok(jogos && mexi, 'sem jogo ao vivo ' + jogos + ' ' + mexi); console.log('ok: draft ao vivo', mexi, 'mudanças');
