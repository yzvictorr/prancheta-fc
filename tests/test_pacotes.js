// elenco em 5 pacotes: regras da escolha, troca única, quem some, tempo esgotado e equilíbrio entre as pessoas
global.WORLD = require('../data/world.json'); const E = require('../src/engine.js'), CD = require('../src/clube-dados.js'); E.initWorld(WORLD);
let bad = 0; const ok = (c, m) => { if (!c) { bad++; console.log('FALHA ' + m); } };
const T = 1e6, olha = n => Object.assign({ n }, CD.sorteia(Math.random, n));
function sala(gente, bots, v) {
  const S = E.newGame('T', 'h', 'Ana', 'online'); for (let i = 1; i < gente; i++) E.applyAction(S, { t: 'join', pid: 'p' + i, name: 'P' + i }, -1, false, 0); for (let i = 0; i < bots; i++) E.applyAction(S, { t: 'addbot' }, 0, true, 0);
  E.applyAction(S, { t: 'settings', v: Object.assign({ mode: 'career', novo: true, league: 'BRA1', timer: 0, seasons: 2 }, v) }, 0, true, 0);
  for (let i = 0; i < gente; i++) E.applyAction(S, Object.assign({ t: 'criar', ok: 1, lg: 'GB1' }, olha('Clube ' + i)), i, !i, T); E.applyAction(S, { t: 'start' }, 0, true, T); return S;
}
const fecha = S => S.managers.forEach((m, i) => {
  const r = E.roster(S, m.club).map(id => E.pl(S, id)), f = E.pkFalta(S.nc[m.club].el.map(id => E.pl(S, id)));
  ok(S.nc[m.club].el.length === 24 && Object.values(f).every(x => !x), `${i}: elenco incompleto ${S.nc[m.club].el.length} ${JSON.stringify(f)}`); ok(r.length >= 24 && r.length <= 30, 'tamanho ' + r.length);
});
{ // regras
  const S = sala(2, 3); ok(S.phase === 'packs' && S.pk.m.slice(2).every(x => x.fim) && !S.pk.m[0].fim, 'não abriu os pacotes'); const x = S.pk.m[0], c = x.c.slice();
  const q = E.PK[0].q, n0 = E.PK[0].c.length; ok(x.c.length === n0 && !E.applyAction(S, { t: 'pacote', k: 0, ids: c.slice(0, q - 1) }, 0, true, T) && !E.applyAction(S, { t: 'pacote', k: 0, ids: c.slice(0, q + 1) }, 0, true, T) && !E.applyAction(S, { t: 'pacote', k: 0, ids: c.slice(0, q - 1).concat(c[0]) }, 0, true, T), 'aceitou quantidade errada');
  ok(!E.applyAction(S, { t: 'pacote', k: 0, ids: c.slice(0, q - 1).concat(S.pk.m[1].c[0]) }, 0, true, T) && !E.applyAction(S, { t: 'pacote', k: 0, ids: 'abc' }, 0, true, T) && !E.applyAction(S, { t: 'pacote', k: 1, ids: c.slice(0, q) }, 0, true, T), 'aceitou carta de outro ou pacote errado');
  ok(E.applyAction(S, { t: 'pacote', op: 'troca', k: 0 }, 0, true, T) && x.c.length === n0 && !x.c.some(id => c.includes(id)), 'troca repetiu carta'); ok(!E.applyAction(S, { t: 'pacote', op: 'troca', k: 0 }, 0, true, T), 'trocou duas vezes');
  ok(E.applyAction(S, { t: 'pacote', k: 0, ids: E.pkAuto(S, x) }, 0, true, T) && x.k === 1 && x.el.length === q && x.c.length === E.PK[1].c.length, 'não passou para os craques');
  const Y = JSON.parse(JSON.stringify(S)); ok(JSON.stringify(S.pk).length < 12000, 'sala pesada'); // salvar no meio e voltar
  for (let v = 0; v < 5 && !Y.pk.m[0].fim; v++) ok(E.applyAction(Y, { t: 'pacote', k: Y.pk.m[0].k, ids: E.pkAuto(Y, Y.pk.m[0]) }, 0, true, T), 'travou depois de salvar'); ok(Y.phase === 'packs', 'não esperou o outro');
  ok(!E.applyAction(Y, { t: 'pacote', k: 5, ids: [] }, 0, true, T), 'pacote depois do fim'); Y.away = { 1: T }; E.gameTick(Y, T + 1000); ok(Y.phase === 'budget' && !Y.pk, 'quem saiu travou a sala'); fecha(Y);
  S.away = { 0: T, 1: T }; E.gameTick(S, T + 1000); ok(S.phase === 'packs', 'escolheu por quem só caiu'); S.away = {}; E.gameTick(S, S.deadline + 1); ok(S.phase === 'budget', 'tempo esgotado não fechou'); fecha(S);
  const Z = sala(2, 1); E.applyAction(Z, { t: 'next' }, 0, true, T); if (Z.phase === 'packs') E.gameTick(Z, T + 1); ok(Z.phase === 'budget', 'avançar para todos'); fecha(Z);
  const R = sala(2, 1); E.applyAction(R, { t: 'relobby' }, 0, true, T); ok(R.phase === 'lobby' && !R.pk, 'revanche no meio dos pacotes');
}
// cada pacote só com gente da categoria dele
const DA = { espinha: p => p.age <= 33 && ['GOL', 'ZAG', 'VOL', 'MC', 'MEI', 'ATA'].includes(p.pos), craque: p => p.age <= 33, joia: p => p.age <= 20 && p.pot - p.o >= 5, velha: p => p.age >= 32, ultimo: p => p.age >= 21 && p.age <= 31 };
// qualquer escolha permitida fecha o time, em várias ligas e com a sala cheia
const acaso = (S, x) => { for (let t = 0; t < 5000; t++) { const ids = x.c.slice().sort(() => Math.random() - .5).slice(0, E.PK[x.k].q); if (!E.pkErro(S, x, ids)) return ids; } return null; };
for (const [g, b, v, n] of [[10, 0, {}, 6], [18, 0, { league: 'GB1' }, 2], [6, 6, { multi: 1, ligas: ['GB1', 'BRA1'] }, 3], [4, 4, { league: 'BRA2' }, 4]]) {
  const dif = []; for (let r = 0; r < n; r++) {
    const S = sala(g, b, v); for (let k = 0; k < 5; k++) for (let i = 0; i < g; i++) { if (S.phase !== 'packs') break; const x = S.pk.m[i]; ok(x.c.length === E.PK[x.k].c.length, `faltou carta: ${x.c.length} no pacote ${x.k}`); const fora = x.c.map(id => E.pl(S, id)).filter(p => !DA[E.PK[x.k].k](p)); ok(!fora.length, `fora da categoria ${E.PK[x.k].k}: ` + fora.map(p => [p.n, p.age, p.o, p.pot, p.pos])); const ids = i % 2 ? E.pkAuto(S, x) : acaso(S, x); if (!ids) { ok(0, 'pacote sem saída'); break; } ok(E.applyAction(S, { t: 'pacote', k: x.k, ids }, i, !i, T), 'recusou escolha boa'); }
    ok(S.phase === 'budget', 'parou em ' + S.phase); if (S.phase !== 'budget') continue; fecha(S); const todos = S.managers.flatMap(m => S.nc[m.club].el); ok(new Set(todos).size === todos.length, 'jogador em dois elencos');
    if (!v.multi) { const f = S.managers.filter((m, i) => i % 2).map(m => E.xiStats(S, m.club).avg); dif.push(Math.max(...f) - Math.min(...f)); }
  }
  if (dif.length) { const m = dif.reduce((a, c) => a + c, 0) / dif.length; console.log(JSON.stringify(v), 'diferença entre quem escolhe bem:', m.toFixed(2)); ok(m < 3, 'sorte pesa demais'); }
}
console.log(bad ? bad + ' falha(s)' : 'tudo certo'); process.exit(bad ? 1 : 0);
