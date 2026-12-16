// roda um jogo inteiro só com bots e confere as regras principais
global.WORLD = require('../data/world.json');
const E = require('../src/engine.js'); E.initWorld(WORLD);
const mode = process.argv[2] || 'career', nseason = +(process.argv[3] || 2), league = process.argv[4] || '';
const S = E.newGame('TEST', 'h', 'Host', 'local');
S.managers[0].cpu = true;
for (let i = 0; i < 3; i++) E.applyAction(S, { t: 'addbot' }, 0, true, 0);
E.applyAction(S, { t: 'settings', v: { mode, seasons: nseason, league, pick: 'choose' } }, 0, true, 0);
let t = 1e6; E.applyAction(S, { t: 'start' }, 0, true, t);
let guard = 0, lastPh = '';
const t0 = Date.now();
while (!['final'].includes(S.phase) && guard++ < 200000) {
  t += 500;
  if (['budget', 'mktend', 'half', 'end', 'summary', 'sim'].includes(S.phase)) E.applyAction(S, { t: 'next' }, 0, true, t);
  else E.gameTick(S, t);
  if (S.phase !== lastPh) { lastPh = S.phase; }
  if (S.phase === 'summary') { /* career */ }
}
console.log('fases ok, iterações', guard, 'tempo', Date.now() - t0, 'ms', 'fase', S.phase);
console.log('liga', S.lg, E.W.L[S.lg].name);
S.managers.forEach(m => console.log(m.name, m.team, 'dinheiro', m.money, 'pts', m.pts, 'títulos', m.titles.map(x => x.name + ' ' + x.y).join(', '), 'pres', m.pres.map(c => c.k + ':' + c.st).join(' ')));
console.log('tamanho do estado', JSON.stringify(S).length);
const se = S.season; console.log('comps', Object.keys(se.comps).length, 'campeão UCL', se.comps.ucl && E.W.C[se.comps.ucl.champ].name, 'LIB', se.comps.lib && E.W.C[se.comps.lib.champ].name, 'Inter', se.comps.inter && E.W.C[se.comps.inter.champ].name);
console.log(S.log.slice(-15).map(l => l.t).join('\n'));
console.log('prêmios', (se.awards || []).map(a => a.n + ': ' + E.pl(S, a.pid).n).join(' | '));
console.log('cartas', S.managers.map(m => m.pres.map(c => c.k + '(' + (c.seen || 0) + ')').join(',')).join(' / '));
