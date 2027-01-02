// intervalo: o que sai do servidor não conta o estilo do adversário, só quem já escolheu
global.WORLD = require('../data/world.json'); const E = require('../src/engine.js'); E.initWorld(WORLD);
const ok = (c, m) => { if (!c) throw new Error(m); };
const vaza = V => /"sty":\{"/.test(JSON.stringify(V));
// carreira
const S = E.newGame('T', 'h', 'Ana', 'online'); for (let i = 1; i < 4; i++) E.applyAction(S, { t: 'addbot' }, 0, true, 0);
E.applyAction(S, { t: 'settings', v: { mode: 'career', seasons: 1, league: 'BRA1', pick: 'random', window: false } }, 0, true, 0); let t = 1e6, n = 0, h1 = 0, ht = 0, h2 = 0; E.applyAction(S, { t: 'start' }, 0, true, t);
const vivo = () => S.phase === 'sim' && (S.season.pend || []).some(p => p.st !== 'done');
while (S.phase !== 'end' && n++ < 60000) {
  t += 700; if (vivo()) S.managers.forEach(m => { m.bot = false; }); else S.managers.forEach((m, i) => { m.bot = i > 0; });
  if (!vivo() && ['budget', 'mktend', 'sim', 'half', 'summary'].includes(S.phase)) E.applyAction(S, { t: 'next' }, 0, true, t); else E.gameTick(S, t);
  if (S.phase !== 'sim') continue;
  for (const p of S.season.pend || []) if (p.st === 'pre') E.applyAction(S, { t: 'kickoff', id: p.id }, 0, true, t);
  E.gameTick(S, t);
  for (const p of S.season.pend || []) if (p.st === 'ht' && !p.sty.h) { ok(E.applyAction(S, { t: 'htsty', id: p.id, st: 'posse' }, S.managers.findIndex(m => m.club === p.h), false, t) !== false && p.sty.h === 'posse', 'não deixou escolher'); break; }
  const antes = JSON.stringify(S.season.pend), V = E.pubS(S);
  (S.season.pend || []).forEach((p, i) => { const q = V.season.pend[i];
    if (p.st === 'h1' || p.st === 'ht') { ok(!q.sty.h && !q.sty.a && !q.tk && !q.nx, 'vazou o estilo'); ok(!!q.stq.h === !!p.sty.h && !!q.stq.a === !!p.sty.a, 'não disse quem escolheu'); p.st === 'h1' ? h1++ : ht++; }
    if (p.st === 'h2') { ok(!q.sty.h && !q.sty.a && !q.tk && !q.nx, 'vazou no 2º tempo'); h2++; } if (p.st === 'done') ok(q.tk.h.st && q.tk.a.st, 'não revelou no fim'); });
  ok(JSON.stringify(S.season.pend) === antes, 'mexeu no estado do servidor');
}
ok(h1 && ht && h2, `poucos clássicos: ${h1} ${ht} ${h2}`);
// draft: semifinal e final ao vivo
const D = { phase: 'dmseason', dms: { live: { games: [{ k: 0, h: 0, a: 1, st: 'ht', sty: { h: 'posse', h2h: 1 } }, { k: 1, h: 2, a: 3, st: 'done', sty: {}, tk: { a: { st: 'contra' } } }, { k: 2, h: 4, a: 5, st: 'h2', sty: { h: 'eq' }, tk: { h: { st: 'eq' } }, nx: {} }] } } }, P = E.pubS(D).dms.live.games;
ok(!P[0].sty.h && !P[0].sty.h2h && P[0].stq.h === 1 && P[0].stq.a === 0, 'draft vazou'); ok(P[1].tk.a.st === 'contra', 'draft não revelou'); ok(!P[2].tk && !P[2].sty.h, 'draft vazou no 2º tempo'); ok(D.dms.live.games[0].sty.h === 'posse', 'draft mexeu no estado');
console.log('ok: intervalo secreto', h1, ht, h2);
