// Séries C e D: grupos, mata-mata, acesso e queda, Copa do Brasil com 126 e carreira que começou antes das duas divisões
// node tests/test_series.js [temporadas, 0 pula as salas novas] [arquivo com salas antigas] [qual sala] [elencos antigos]
global.WORLD = require('../data/world.json'); const E = require('../src/engine.js'); E.initWorld(WORLD); const W = E.W; let bad = 0; const ok = (c, m) => { if (!c) { bad++; console.log('FALHA ' + m); } };
const N = process.argv[2] ? +process.argv[2] : 3, liga = (S, c) => (S.w.lg && S.w.lg[c]) || W.C[c].lg, tam = { BRA1: 20, BRA2: 20, BRA3: 24, BRA4: 96, BRA5: 25 };
ok(Object.entries(tam).every(([l, n]) => W.byLeague[l].length === n), 'quantidade de clubes'); Object.keys(tam).flatMap(l => W.byLeague[l]).forEach(c => { const p = W.byClub[c].map(i => W.P[i]); ok(p.length >= 15 && p.some(x => x.pos === 'GOL'), 'elenco de ' + W.C[c].name); ok(W.uf[c], 'sem estado'); });
ok(new Set(WORLD.players.map(p => p[0])).size >= WORLD.players.length - 1, 'jogador repetido');
function confere(S) {
  const C = S.season.comps, D = C.BRA4, M = C['BRA4:mm'], cb = C['cup:Brasil'], t = D.table.slice().sort((a, b) => (b[7] || 0) - (a[7] || 0));
  ok(D.gr.length === 16 && D.gr.every(g => g.length === 6) && new Set(D.gr.flat()).size === 96, 'grupos'); ok(D.table.every(r => r[1] === 10), 'jogos no grupo'); ok(D.gr.every(g => g.filter(x => M.teams.includes(x)).length === 4), '4 de cada grupo');
  const hD = S.managers.map(m => m.club).filter(c => D.teams.includes(c)); ok(hD.length < 2 || hD.length > 4 || D.gr.some(g => hD.every(x => g.includes(x))), 'presidentes separados');
  ok([7, 6, 5, 4, 3, 2, 1].every((k, i) => t.filter(r => r[7] === k).length === [1, 1, 2, 4, 8, 16, 32][i]), 'fases da D'); ok(M.champ === D.champ && t[0][0] === D.champ, 'campeão da D');
  ok(!S.season.titles.some(x => x.comp === 'BRA4:mm'), 'título dobrado'); ok(cb.champ && (!cb.teams.length || cb.teams.length === 126), 'Copa do Brasil'); ok(C.BRA3.table.every(r => r[1] === 46), 'jogos da C'); return t.slice(0, 4).map(r => r[0]);
}
const segue = (S, fim) => { let t = 1e9, g = 0, n = 0; while (S.phase !== 'final' && g++ < 200000) {
  if (S.phase === 'end' && S.season.n !== n) { n = S.season.n; const C = S.season.comps; if (C.BRA4) { const sobe = confere(S); S._s = [n, sobe]; } else S._s = null; }
  if (S._s && S.phase === 'budget' && S.season.n === S._s[0] + 1) { ok(S._s[1].every(c => liga(S, c) === 'BRA3'), 'semifinalista não subiu'); S._s = null; }
  if (S.phase === 'budget') Object.entries(tam).forEach(([l, q]) => S.season.comps[l] ? ok(S.season.comps[l].teams.length === q, l + ' com ' + S.season.comps[l].teams.length) : 0);
  if (S.season && S.season.n > fim) break; t += 1500; if (['budget', 'mktend', 'sim', 'half', 'end', 'summary'].includes(S.phase) && !(S.phase === 'sim' && E.livePending(S))) E.applyAction(S, { t: 'next' }, 0, true, t); else E.gameTick(S, t); }
  ok(S.managers.every(m => Number.isFinite(m.pts) && Number.isFinite(m.money)), 'número quebrado'); return S; };
function sala(lgs, v) {
  const S = E.newGame('T', 'h', 'Ana', 'online'); lgs.slice(1).forEach((c, i) => E.applyAction(S, { t: 'join', pid: 'p' + i, name: 'P' + i }, -1, false, 0));
  E.applyAction(S, { t: 'settings', v: Object.assign({ mode: 'career', seasons: N, multi: 1, ligas: [...new Set(lgs)], timer: 0 }, v) }, 0, true, 0); E.applyAction(S, { t: 'start' }, 0, true, 1e6);
  lgs.forEach((lg, i) => ok(E.applyAction(S, { t: 'club', cid: W.byLeague[lg][i * 7 % W.byLeague[lg].length] }, i, i === 0, 1e6), 'clube recusado em ' + lg)); return S;
}
if (N) { const S = segue(sala(['BRA4', 'BRA4', 'BRA4', 'BRA3', 'BRA2', 'BRA5']), N); console.log('carreira:', S.phase, S.managers.map(m => W.C[m.club].short + ' ' + liga(S, m.club) + ' ' + m.pts).join(', '), '· estado', Math.round(JSON.stringify(S).length / 1024), 'KB');
segue(sala(['BRA4', 'BRA4', 'BRA4', 'BRA4', 'BRA4', 'BRA4'], { mode: 'one', fast: 1 }), 1); }
// salas antigas: a temporada em andamento segue sem as duas divisões, e elas entram na próxima
if (process.argv[3]) Object.entries(JSON.parse(require('fs').readFileSync(process.argv[3]))).filter(([k]) => !process.argv[4] || k === process.argv[4]).forEach(([k, j]) => { const V = JSON.parse(j), n = V.season ? V.season.n : 1; V.uid = 'v' + k; const c0 = V.managers.map(m => m.club).join(), R = process.argv[5] && JSON.parse(require('fs').readFileSync(process.argv[5]))[k]; if (R) { E.epoca(V); Object.entries(R).forEach(([c, [lg, el]]) => { const a = E.roster(V, +c); ok(el.every(i => a.includes(i)), 'perdeu jogador: ' + W.C[c].name + ' ' + el.filter(i => !a.includes(i))); ok(liga(V, c) === lg, 'trocou de divisão: ' + W.C[c].name); }); } segue(V, n); ok(V.managers.map(m => m.club).join() === c0, 'clube trocou'); ok(V.season.n > n && V.season.comps.BRA4, 'sala antiga ' + k + ' parou em ' + V.phase + ' ' + V.season.n); console.log('sala antiga', k, '→ temporada', V.season.n, V.phase); });
console.log(bad ? bad + ' falha(s)' : 'ok: Séries C e D'); process.exit(bad ? 1 : 0);
