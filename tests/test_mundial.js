// Super Mundial: anos certos, 32 clubes, vagas, grupos, mata-mata, ao vivo, salvar no meio; jogos grandes e taças
global.WORLD = require('../data/world.json'); const fs = require('fs'), path = require('path');
const E = require('../src/engine.js'); E.initWorld(WORLD); const W = E.W; let bad = 0; const ok = (c, m) => { if (!c) { bad++; console.log('FALHA ' + m); } }, N = {};
function sala(liga, n, v, modo) { // modo: 0 assiste, 1 pula, 2 desligado
  let S = E.newGame('T', 'h', 'Ana', 'online'); for (let i = 1; i < n; i++) E.applyAction(S, { t: 'addbot' }, 0, true, 0);
  E.applyAction(S, { t: 'settings', v: Object.assign({ mode: 'career', seasons: 3, league: liga, pick: 'random', window: false }, v) }, 0, true, 0);
  let t = 1e6, g = 0, vi = 0; E.applyAction(S, { t: 'start' }, 0, true, t); const anos = []; const lg = c => W.L[E.leagueOf ? E.leagueOf(S, c) : (S.w.lg && S.w.lg[c]) || W.C[c].lg];
  while (S.phase !== 'final' && g++ < 150000) {
    t += modo === 1 ? 700 : 1500; const viva = S.phase === 'sim' && (E.livePending(S) || S.season.fin8);
    if (['budget', 'mktend', 'sim', 'half', 'end', 'summary'].includes(S.phase) && (!viva || modo === 1)) E.applyAction(S, { t: 'next' }, 0, true, t); else E.gameTick(S, t);
    if (S.phase === 'sim' && S.season.step === 9 && g % 15 === 0) { const u = S.uid; S = JSON.parse(JSON.stringify(S)); S.uid = u; }
    const se = S.season; if (S.phase !== 'end' || vi === se.n) continue; vi = se.n;
    const c = se.comps.sm, it = se.comps.inter; ok(it && it.champ, 'Intercontinental sem campeão'); ok(se.champs && se.awards && !se.fin8, 'temporada não fechou'); ok(se.pend == null || se.pend.every(p => p.st === 'done'), 'jogo aberto no fim');
    (se.pend || []).filter(p => p.big).forEach(p => { const k = p.c.split(':')[0]; N[k] = (N[k] || 0) + 1; ok(modo !== 2, 'jogo grande desligado foi ao ar'); });
    if (modo !== 2) ['ucl', 'lib', 'inter'].forEach(id => ok((se.pend || []).some(p => p.c === id && p.lb === 'Final'), 'final fora do ao vivo: ' + id));
    if (!c) continue; anos.push(se.year + 1); const cf = {}; c.teams.forEach(x => { const k = lg(x).conf; cf[k] = (cf[k] || 0) + 1; });
    ok(c.teams.length === 32 && new Set(c.teams).size === 32, 'não são 32 clubes diferentes'); ok(cf.UEFA === 14 && cf.CONMEBOL === 8 && cf.CONCACAF === 5 && cf.AFC === 5, 'vagas erradas ' + JSON.stringify(cf));
    ['ucl', 'lib', 'ccc', 'acl'].forEach(id => ok(c.teams.includes(se.comps[id].champ), 'campeão sem vaga: ' + id));
    const pais = {}; c.teams.filter(x => !c.champs.includes(x)).forEach(x => { const k = lg(x).country; pais[k] = (pais[k] || 0) + 1; }); ok(Object.entries(pais).every(([k, x]) => x <= 2 || ['México', 'Estados Unidos'].includes(k)), 'mais de 2 por país'); // campeão não conta no limite; na CONCACAF são 5 vagas para 2 países
    ok(c.gteams.length === 8 && c.gteams.every(x => x.length === 4), 'grupos errados'); ok(c.groups.every(T => T.every(r => r[1] === 3) && T.reduce((s, r) => s + r[5] - r[6], 0) === 0), 'tabela errada');
    ok(c.ko.map(r => r.ties.length).join() === '8,4,2,1', 'mata-mata errado'); const q = c.groups.flatMap(T => [T[0][0], T[1][0]]); ok(c.ko[0].ties.every(x => q.includes(x.a) && q.includes(x.b)) && new Set(c.ko[0].ties.flatMap(x => [x.a, x.b])).size === 16, 'classificados errados');
    c.ko.forEach((r, i) => { ok(r.ties.every(x => x.w === x.a || x.w === x.b), 'sem vencedor'); if (i) ok(r.ties.flatMap(x => [x.a, x.b]).every(x => c.ko[i - 1].ties.some(y => y.w === x)), 'fase com clube eliminado'); });
    ok(c.champ === c.ko[3].ties[0].w, 'campeão errado'); if (S.managers.some(m => m.club === c.champ)) ok(se.titles.some(x => x.comp === 'sm' && x.cid === c.champ), 'título não contou');
    ok(S.w.tit[se.n - 1][c.champ].includes('z'), 'jogadores sem a taça');
  }
  ok(S.phase === 'final', 'travou em ' + S.phase); return anos.join();
}
const T = [['GB1', 6, {}, 0, '2029'], ['BRA1', 8, { sm: 'todo' }, 0, '2027,2028,2029'], ['ES1', 5, { sm: 'todo' }, 1, '2027,2028,2029'], ['BRA1', 4, { sm: 'nao', big: false }, 2, '']];
const q = process.argv[2]; (q != null ? [T[+q]] : T).forEach(([l, n, v, m, e]) => { const a = sala(l, n, v, m); ok(a === e, `anos errados em ${l}: ${a} e não ${e}`); });
// taças: toda competição tem desenho, sem cor faltando
const tc = new Function('W', 'hashS', fs.readFileSync(path.join(__dirname, '../src/tacas.js'), 'utf8') + ';return { tacaDe, tacaSVG };')(W, s => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7));
const ids = ['ucl', 'uel', 'uecl', 'lib', 'sula', 'ccc', 'acl', 'inter', 'sm', 'usc', 'rec'].concat(Object.keys(W.L), Object.keys(W.countryLeagues).flatMap(c => ['cup:' + c, 'sc:' + c])), dif = new Set();
ids.forEach(id => { const x = tc.tacaDe(id); ok(x, 'sem taça: ' + id); if (x) [true, false].forEach(k => { const s = tc.tacaSVG(x[0], x[1], k); ok(!/\$|undefined|NaN/.test(s), 'desenho errado: ' + id); }); if (x) dif.add(x.join()); });
console.log(bad ? bad + ' falha(s)' : `ok: Super Mundial, jogos grandes ${JSON.stringify(N)} e ${ids.length} competições com ${dif.size} taças diferentes`); process.exit(bad ? 1 : 0);
