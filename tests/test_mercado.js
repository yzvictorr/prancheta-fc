// mercado das próximas temporadas: havendo alguém melhor no mundo que caiba no bolso, ele aparece
global.WORLD = require('../data/world.json');
const E = require('../src/engine.js'); E.initWorld(WORLD);
let bad = 0; const ok = (c, t) => { if (!c) bad++; console.log((c ? 'ok   ' : 'FALHA ') + t); };
function mede(n, lg) {
  const S = E.newGame('T', 'h', 'Host', 'local'); S.managers[0].cpu = true; for (let i = 1; i < n; i++) E.applyAction(S, { t: 'addbot' }, 0, true, 0);
  E.applyAction(S, { t: 'settings', v: { mode: 'career', seasons: 3, league: lg, pick: 'random' } }, 0, true, 0);
  let t = 1e6, g = 0, rod = 0, tot = 0, falta = 0, revs = 0, maxO = 0, dup = 0; E.applyAction(S, { t: 'start' }, 0, true, t);
  while (S.phase !== 'final' && g++ < 200000) {
    t += 500;
    if (['budget', 'mktend', 'half', 'end', 'summary', 'sim'].includes(S.phase)) { if (S.phase === 'budget' && S.revs) { revs += S.revs.length; S.revs.forEach(r => maxO = Math.max(maxO, r[2])); S.revs = []; } E.applyAction(S, { t: 'next' }, 0, true, t); }
    else E.gameTick(S, t);
    const mk = S.mk; if (S.phase !== 'market' || !mk || mk.stage !== 'sell' || S.season.n < 2 || rod === S.season.n * 100 + mk.round) continue; rod = S.season.n * 100 + mk.round;
    dup += mk.opts.length - new Set(mk.opts.map(o => o.pid)).size;
    const pos = mk.pos === 'ZAG2' ? 'ZAG' : mk.pos, vistos = mk.seen, top = Math.min(Math.max(...S.managers.map(m => m.money)) * 0.95, mk.B * 0.55); mk.seen = []; const mundo = E.candidates(S, pos); mk.seen = vistos;
    S.managers.forEach((m, i) => { const id = E.starterAt(S, i, mk.pos), c = id ? E.pl(S, id).o : 50; if (mundo.filter(p => p.o > c && p.v * 1.3 <= Math.min(m.money * 0.95, top) && !vistos.slice(0, -mk.opts.length).includes(p.id)).length < 6) return; tot++; if (!mk.opts.some(o => E.pl(S, o.pid).o > c && o.price <= m.money)) falta++; });
  }
  ok(S.phase === 'final' && dup === 0, `${lg} com ${n}: carreira completa, sem opção repetida`);
  ok(tot > 5 && falta / tot <= 0.05, `${lg} com ${n}: ${tot - falta} de ${tot} vezes apareceu alguém melhor que o titular e que cabe no bolso`);
  return { revs, maxO };
}
const a = mede(4, 'GB1'), b = mede(10, 'BRA1');
ok(a.revs > 0 && a.maxO <= 95 && b.maxO <= 95, `revelações: ${a.revs} na Inglaterra, ${b.revs} no Brasil, over até ${Math.max(a.maxO, b.maxO)}`);
console.log(bad ? bad + ' falha(s)' : 'tudo certo'); process.exit(bad ? 1 : 0);
