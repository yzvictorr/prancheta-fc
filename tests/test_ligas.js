// várias ligas: escolha, bots, sorteio, ligas marcadas, temporada inteira e salvar no meio
global.WORLD = require('../data/world.json'); const E = require('../src/engine.js'); E.initWorld(WORLD); const W = E.W; let bad = 0; const ok = (c, m) => { if (!c) { bad++; console.log('FALHA ' + m); } };
const lgs = S => S.managers.map(m => W.C[m.club].lg);
function sala(n, v, clubes, temps, fim) {
  let S = E.newGame('T', 'h', 'Ana', 'online'); clubes.slice(1).forEach((c, i) => E.applyAction(S, { t: 'join', pid: 'p' + i, name: 'P' + i }, -1, false, 0)); while (S.managers.length < n) E.applyAction(S, { t: 'addbot' }, 0, true, 0);
  E.applyAction(S, { t: 'settings', v: Object.assign({ mode: 'career', seasons: temps, multi: 1, window: false, timer: 0 }, v) }, 0, true, 0); let t = 1e6;
  ok(E.applyAction(S, { t: 'start' }, 0, true, t), 'não começou'); ok(!S.lg, 'liga única em sala de várias');
  if (v.pick !== 'random') { ok(S.phase === 'clubs', 'sem escolha'); clubes.forEach((lg, i) => { const c = W.byLeague[lg][1]; ok(E.applyAction(S, { t: 'club', cid: c }, i, i === 0, t), 'clube recusado em ' + lg); ok(!E.applyAction(S, { t: 'club', cid: c }, i, i === 0, t), 'trocou de clube'); }); }
  let g = 0; while (S.phase === 'clubs' && g++ < 500) { t += 1000; E.gameTick(S, t); } ok(S.managers.every(m => m.club), 'alguém sem clube'); ok(new Set(S.managers.map(m => m.club)).size === S.managers.length, 'clube repetido');
  if (!fim) return S; g = 0;
  while (S.phase !== 'final' && g++ < 150000) { t += 1500; if (['budget', 'mktend', 'sim', 'half', 'end', 'summary'].includes(S.phase) && !(S.phase === 'sim' && E.livePending(S))) E.applyAction(S, { t: 'next' }, 0, true, t); else E.gameTick(S, t); ok(S.uni !== 'dolar', 'câmbio em várias ligas'); if (g % 400 === 0) { const u = S.uid; S = JSON.parse(JSON.stringify(S)); S.uid = u; } }
  ok(S.phase === 'final', 'travou em ' + S.phase); ok(S.managers.every(m => Number.isFinite(m.pts) && Number.isFinite(m.money) && m.sp.pos > 0), 'pontos quebrados'); return S;
}
let S = sala(6, {}, ['GB1', 'ES1'], 1); ok(lgs(S).slice(0, 2).join() === 'GB1,ES1', 'ligas dos amigos'); ok(lgs(S).slice(2).every(l => ['GB1', 'ES1'].includes(l)) && lgs(S).filter(l => l === 'GB1').length === 3, 'bots mal divididos: ' + lgs(S));
S = sala(6, { ligas: ['BRA1', 'IT1', 'xx', 'IT1'] }, ['BRA1'], 1); ok(S.settings.ligas.join() === 'BRA1,IT1' && lgs(S).every(l => ['BRA1', 'IT1'].includes(l)), 'liga fora da lista'); ok(!E.applyAction(S, { t: 'club', cid: W.byLeague.GB1[0] }, 0, true, 0), 'aceitou liga não marcada');
S = sala(8, { pick: 'random', ligas: ['GB1', 'ES1', 'L1', 'FR1'] }, ['GB1'], 1); ok(['GB1', 'ES1', 'L1', 'FR1'].every(l => lgs(S).filter(x => x === l).length === 2), 'sorteio desigual');
S = sala(20, { pick: 'random' }, ['GB1'], 1); S = sala(6, { ligas: ['BRA1', 'GB1', 'ES1'] }, ['BRA1', 'GB1', 'ES1'], 2, 1); sala(5, { mode: 'one', fast: 1 }, ['IT1', 'ARG1'], 1, 1);
{ const s = E.newGame('T', 'h', 'Ana', 'online'); E.applyAction(s, { t: 'settings', v: { league: 'ES1' } }, 0, true, 0); E.applyAction(s, { t: 'start' }, 0, true, 1); ok(s.lg === 'ES1' && !E.applyAction(s, { t: 'club', cid: W.byLeague.GB1[0] }, 0, true, 2), 'liga única mudou'); }
// equilíbrio: pontos por liga em salas só de bots
if (process.argv[2]) { const P = {}; for (let i = 0; i < +process.argv[2]; i++) sala(10, { pick: 'random', budget: process.argv[3] || 'club', ligas: ['GB1', 'ES1', 'IT1', 'L1', 'BRA1'] }, ['GB1'], 1, 1).managers.forEach(m => { const l = W.C[m.club].lg; (P[l] = P[l] || []).push(m.pts); }); console.log(Object.entries(P).map(([l, v]) => l + ' ' + (v.reduce((a, b) => a + b, 0) / v.length).toFixed(1)).join(' | ')); }
console.log(bad ? bad + ' falha(s)' : 'ok: várias ligas'); process.exit(bad ? 1 : 0);
