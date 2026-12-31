// posições secundárias e formações: dados, rendimento, escalação e efeito nos gols
global.WORLD = require('../data/world.json'); const E = require('../src/engine.js'); E.initWorld(WORLD); const W = E.W; let bad = 0; const ok = (c, m) => { if (!c) { bad++; console.log('FALHA ' + m); } };
const POS = ['GOL', 'LD', 'ZAG', 'LE', 'VOL', 'MC', 'MEI', 'PE', 'PD', 'ATA'], L = Object.values(W.P), sec = L.filter(p => p.p2);
ok(sec.length > 9000, 'poucas posições secundárias: ' + sec.length);
sec.forEach(p => { ok(p.pos !== 'GOL' && !p.p2.includes('GOL') && !p.p2.includes(p.pos) && p.p2.every(x => POS.includes(x)) && new Set(p.p2).size === p.p2.length, 'posição errada: ' + p.n); p.p2.forEach(x => ok(E.fitOvr(p, x) === p.o - 1 && E.joga(p, x), 'secundária não perde 1')); });
ok(E.fitOvr({ pos: 'MC', o: 80 }, 'VOL') === 78 && E.fitOvr({ pos: 'ATA', o: 80 }, 'ZAG') === 71 && E.fitOvr({ pos: 'ATA', o: 80, p2: null }, 'GOL') === 50, 'desconto antigo mudou');
const F = Object.keys(E.FORM), src = require('fs').readFileSync(__dirname + '/../src/app.js', 'utf8'), XY = eval('(' + src.match(/const FXY = (\{[\s\S]*?\n\});/)[1] + ')'), NM = eval('(' + src.match(/const FNAME = (\{.*?\});/)[1] + ')');
ok(F.length === 10, 'eram 10 formações');
F.forEach(f => { const s = E.FORM[f]; ok(s.length === 11 && s.filter(x => x === 'GOL').length === 1 && s.every(x => POS.includes(x)), 'formação ' + f); ok(XY[f] && XY[f].length === 11 && NM[f] && NM[f].replace(/-/g, '') === f, 'desenho de ' + f);
  const fx = E.FORM_FX[f] || [0, 0]; ok(fx[0] + fx[1] === 0 && Math.abs(fx[0]) <= .05, 'formação desequilibrada ' + f);
  XY[f] && XY[f].forEach((a, i) => XY[f].forEach((b, j) => { if (j > i) ok(Math.abs(a[0] - b[0]) >= 18 || Math.abs(a[1] - b[1]) >= 11, `${f}: ${i} em cima de ${j}`); })); });
for (const c of W.byLeague.BRA1.concat(W.byLeague.GB1)) for (const f of F) { const S = { managers: [{ club: c, tac: { f, st: 'eq', xi: null } }], w: { rev: 0 }, settings: {}, uid: c + f }, x = E.teamXI(S, c); ok(new Set(x.xi).size === 11 && x.xi.every(Boolean) && W.P[x.xi[x.slots.indexOf('GOL')]].pos === 'GOL', 'escalação furada ' + f + ' ' + c); }
// pela ação do jogo, na carreira
const S = E.newGame('T', 'h', 'Ana', 'online'); E.applyAction(S, { t: 'addbot' }, 0, true, 0); E.applyAction(S, { t: 'settings', v: { mode: 'career', seasons: 2, pick: 'random' } }, 0, true, 0); let t = 1e6, g = 0; E.applyAction(S, { t: 'start' }, 0, true, t);
while (S.phase === 'clubs' && g++ < 500) { t += 1000; E.gameTick(S, t); }
F.forEach(f => { E.applyAction(S, { t: 'tac', v: { f } }, 0, true, t); ok(S.managers[0].tac.f === f && E.teamXI(S, S.managers[0].club).slots === E.FORM[f], 'não trocou para ' + f); }); E.applyAction(S, { t: 'tac', v: { f: '999' } }, 0, true, t); ok(S.managers[0].tac.f === F[F.length - 1], 'aceitou formação inventada');
console.log(bad ? bad + ' falha(s)' : `ok: ${sec.length} com posição secundária, ${F.length} formações`); process.exit(bad ? 1 : 0);
