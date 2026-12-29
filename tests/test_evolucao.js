// evolução mês a mês para o mundo inteiro: mercado, clubes do computador e clubes da sala, sem salto na virada e sem quebrar sala antiga
global.WORLD = require('../data/world.json'); const E = require('../src/engine.js'); E.initWorld(WORLD); const W = E.W;
const ok = (c, m) => { if (!c) throw new Error(m); }; const ids = Object.keys(W.P).map(Number).filter(i => W.P[i].o >= 72);
const S = E.newGame('T', 'h', 'Ana', 'online'); for (let i = 1; i < 4; i++) E.applyAction(S, { t: 'addbot' }, 0, true, 0);
E.applyAction(S, { t: 'settings', v: { mode: 'career', seasons: 3, league: 'BRA1', pick: 'random', window: false } }, 0, true, 0); let t = 1e6, n = 0; E.applyAction(S, { t: 'start' }, 0, true, t);
const passo = C => { t += 700; if (['budget', 'mktend', 'sim', 'half', 'end', 'summary'].includes(C.phase)) E.applyAction(C, { t: 'next' }, 0, true, t); else E.gameTick(C, t); };
const foto = C => new Map(ids.map(i => { const p = E.pl(C, i); return [i, p && !p.ret ? [p.o, p.pot, p.v, p.age] : null]; })), dif = (a, b, k) => ids.filter(i => a.get(i) && b.get(i) && a.get(i)[k] !== b.get(i)[k]).length;
while (S.phase !== 'sim' && n++ < 60000) passo(S); const ini = foto(S); ok(ids.every(i => ini.get(i)[0] === W.P[i].o && E.evoOf(S, i) === 0), 'mudou antes de começar');
// sala antiga: a mesma partida no formato de antes, com a evolução guardada em boost e sem S.w.mo
const V = JSON.parse(JSON.stringify(S)); V.uid = 'velha'; for (let i = 0; i < 3; i++) { E.liveFinishAll(V, 0); E.simStep(V); } V.w.potb = {}; delete V.w.mo; delete V.w.pv; const al = V.managers[0].club, um = E.roster(V, al)[0]; V.w.boost = { [um]: 2 }; V.w.rev++; ok(E.pl(V, um).o === Math.min(95, W.P[um].o + 2), 'sala antiga perdeu a evolução guardada'); const v0 = foto(V);
let k = 0; while (V.season.step < 9) { E.liveFinishAll(V, 0); E.simStep(V); k++; } ok(V.w.mo === 8 && dif(v0, foto(V), 0) > 500, 'sala antiga não evoluiu o mercado'); ok(V.w.pv === 1, 'sala antiga mudou o potencial do passado');
// temporada: anda aos poucos, com valor e potencial juntos
let ant = ini, meses = 0; while (S.season.step < 9) { E.liveFinishAll(S, 0); E.simStep(S); const f = foto(S); if (S.season.step < 9) { ids.forEach(i => { const a = ant.get(i), b = f.get(i); if (a && b) ok(Math.abs(a[0] - b[0]) <= 2, `salto num mês só: ${W.P[i].n} ${a[0]} ${b[0]}`); ok(!b || b[1] >= b[0], 'potencial menor que o over'); }); if (dif(ant, f, 0) > 100) meses++; } ant = f; }
E.liveFinishAll(S, 0); const fim = foto(S); ok(meses >= 6, 'poucos meses com evolução: ' + meses); ok(dif(ini, fim, 0) > ids.length * 0.5 && dif(ini, fim, 1) > ids.length * 0.08, 'mercado parado'); ids.forEach(i => { const a = ini.get(i), b = fim.get(i); if (b[0] > a[0]) ok(b[2] >= a[2], 'subiu e o valor caiu'); if (b[0] < a[0]) ok(b[2] <= Math.max(0.05, a[2]), 'caiu e o valor subiu'); });
// a virada continua de onde a temporada parou
n = 0; while (!(S.season.n === 2 && S.phase !== 'summary') && n++ < 90000) passo(S); const v = foto(S); let pulo = 0; ids.forEach(i => { if (fim.get(i) && v.get(i) && Math.abs(fim.get(i)[0] - v.get(i)[0]) > 2) pulo++; }); ok(S.w.mo === 0 && pulo <= ids.length * 0.01, 'salto na virada: ' + pulo);
ok(ids.filter(i => v.get(i) && E.evoOf(S, i) !== 0).length > ids.length * 0.4, 'a carta do mercado não mostra a evolução'); ok(Object.keys(S.w.potb).length < 500, 'estado da sala cresceu demais');
console.log('ok: evolução do mundo,', dif(ini, fim, 0), 'de', ids.length, 'mudaram de over na 1ª temporada,', dif(ini, fim, 1), 'de potencial | saltos na virada', pulo);
