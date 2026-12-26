// relógio do mês: com vários clássicos na fila e ninguém clicando, o mês só avança depois do último, com o tempo inteiro
global.WORLD = require('../data/world.json'); const E = require('../src/engine.js'); E.initWorld(WORLD);
const ok = (c, m) => { if (!c) throw new Error(m); };
const N = 8, S = E.newGame('T', 'h', 'Ana', 'online'); for (let i = 1; i < N; i++) E.applyAction(S, { t: 'addbot' }, 0, true, 0);
E.applyAction(S, { t: 'settings', v: { mode: 'career', seasons: 1, league: 'BRA1', pick: 'random', window: false } }, 0, true, 0);
let t = 1e6, n = 0; E.applyAction(S, { t: 'start' }, 0, true, t);
while (S.phase !== 'sim' && n++ < 60000) { t += 700; if (['budget', 'mktend'].includes(S.phase)) E.applyAction(S, { t: 'next' }, 0, true, t); else E.gameTick(S, t); }
ok(S.phase === 'sim', 'não chegou na temporada');
let step = 0, doneAt = 0, months = 0, most = 0, waited = 0, start = t; n = 0;
while (S.phase !== 'end' && S.phase !== 'final' && S.phase !== 'summary' && n++ < 200000) {
  t += 250; const pend = E.livePending(S), had = (S.season.pend || []).length; E.gameTick(S, t);
  if (S.phase === 'half') { E.applyAction(S, { t: 'next' }, 0, true, t); doneAt = t; step = S.season.step; start = t; continue; }
  if (S.phase !== 'sim') break;
  if (S.season.step !== step) { ok(!pend, 'o mês avançou com clássico pendente'); ok(t - doneAt >= 119000, 'faltou tempo depois do último clássico: ' + (t - doneAt)); months++; step = S.season.step; start = doneAt = t; }
  if (E.livePending(S)) { ok(!S.deadline, 'relógio correndo durante o clássico'); doneAt = t; waited = Math.max(waited, t - start); }
  else if (pend) { doneAt = t; ok(S.deadline >= t + 119000, 'relógio não recomeçou inteiro'); }
  most = Math.max(most, (S.season.pend || []).filter(p => p.m === step - 1).length);
}
ok(months >= 6 && most >= 3, 'poucos meses ou clássicos ' + months + ' ' + most);
ok(waited > 120000, 'nenhum mês passou dos 2 minutos antigos');
console.log('ok: meses', months, '| mais clássicos num mês', most, '| maior fila', Math.round(waited / 1000), 's');
// todo mundo pronto ainda pula os jogos que faltam
const Q = E.newGame('U', 'h', 'Ana', 'online'); for (let i = 1; i < N; i++) E.applyAction(Q, { t: 'addbot' }, 0, true, 0);
E.applyAction(Q, { t: 'settings', v: { mode: 'career', seasons: 1, league: 'BRA1', pick: 'random' } }, 0, true, 0); t = 1e6; n = 0; E.applyAction(Q, { t: 'start' }, 0, true, t);
while (!(Q.phase === 'sim' && E.livePending(Q)) && n++ < 60000) { t += 700; if (['budget', 'mktend', 'sim'].includes(Q.phase)) E.applyAction(Q, { t: 'next' }, 0, true, t); else E.gameTick(Q, t); }
const s0 = Q.season.step; E.gameTick(Q, t + 1); E.applyAction(Q, { t: 'ready' }, 0, false, t + 2); ok(Q.season.step > s0, 'Simular não pulou os clássicos'); console.log('ok: Simular pula a fila');
