// vagas nas copas continentais (campeão de copa abre vaga na liga) e sorteio que não muda até o jogo
global.WORLD = require('../data/world.json'); const E = require('../src/engine.js'); E.initWorld(WORLD); const W = E.W;
const ok = (c, m) => { if (!c) throw new Error(m); }, eq = (a, b, m) => ok(JSON.stringify(a) === JSON.stringify(b), m + ': ' + JSON.stringify(a) + ' x ' + JSON.stringify(b));
function nova(lg, seasons) {
  const S = E.newGame('T', 'h', 'Ana', 'online'); for (let i = 1; i < 4; i++) E.applyAction(S, { t: 'addbot' }, 0, true, 0);
  E.applyAction(S, { t: 'settings', v: { mode: 'career', seasons, league: lg, pick: 'random', window: false, fast: true } }, 0, true, 0); E.applyAction(S, { t: 'start' }, 0, true, 1e6); return S;
}
const passo = (S, t) => { if (['budget', 'mktend', 'sim', 'half', 'end', 'summary'].includes(S.phase)) E.applyAction(S, { t: 'next' }, 0, true, t); else E.gameTick(S, t); };
let t = 1e6, n = 0; const S = nova('BRA1', 1); while (S.phase !== 'sim' && n++ < 60000) { t += 700; passo(S, t); }
const top = p => W.countryLeagues[p][0], ord = p => E.lastOrder(S, top(p)), br = ord('Brasil'), F = (conf, ch) => E.contSpots(S, conf, ch, ord);
const doPais = (l, p) => l.filter(c => W.countryLeagues[p].includes(S.w.lg && S.w.lg[c] || W.C[c].lg)), CONF = ch => { const [lib, sula] = F('CONMEBOL', ch).out; ok(lib.length === 32 && sula.length === 32 && new Set(lib.concat(sula)).size === 64, 'tamanho ou clube repetido na América'); return [doPais(lib, 'Brasil'), doPais(sula, 'Brasil')]; };
const seis = (L, a) => L.slice(a, a + 6), sem = (...x) => br.filter(c => !x.includes(c)), igual = (r, lib, sula, m) => { eq(r[0].slice().sort(), lib.slice().sort(), m + ' (Libertadores)'); eq(r[1].slice().sort(), sula.slice().sort(), m + ' (Sul-Americana)'); };
igual(CONF(null), seis(br, 0), seis(br, 6), 'sem campeões');
for (const [m, ch] of [['Libertadores', { cont: { lib: br[3] } }], ['Sul-Americana', { cont: { sula: br[3] } }], ['Copa do Brasil', { cup: { Brasil: br[3] } }]]) igual(CONF(ch), br.slice(0, 7), seis(br, 7), 'campeão da ' + m + ' em 4º abre o G7');
igual(CONF({ cont: { lib: br[8] } }), br.slice(0, 6).concat(br[8]), seis(sem(br[8]), 6), 'campeão em 9º entra e o G6 continua');
igual(CONF({ cont: { lib: br[0], sula: br[4] }, cup: { Brasil: br[2] } }), br.slice(0, 9), seis(br, 9), 'três títulos no G6 abrem o G9');
igual(CONF({ cont: { lib: br[1] }, cup: { Brasil: br[1] } }), br.slice(0, 8), seis(br, 8), 'duas copas do mesmo clube abrem duas vagas');
const b2 = W.byLeague.BRA2[0]; igual(CONF({ cup: { Brasil: b2 } }), br.slice(0, 6).concat(b2), seis(br, 6), 'campeão da Série B');
const ing = ord('Inglaterra'), EU = ch => { const o = F('UEFA', ch).out; ok(o.every(l => l.length === 36) && new Set(o.flat()).size === 108, 'tamanho ou clube repetido na Europa'); return o.map(l => doPais(l, 'Inglaterra')); };
eq(EU(null), [ing.slice(0, 5), ing.slice(5, 7), ing.slice(7, 8)], 'Inglaterra sem campeões');
eq(EU({ cup: { Inglaterra: ing[2] } }), [ing.slice(0, 5), ing.slice(5, 7), ing.slice(7, 8)], 'campeão da FA Cup no top 5: a vaga de Europa League desce');
eq(EU({ cup: { Inglaterra: ing[14] } }), [ing.slice(0, 5), [ing[14], ing[5]], [ing[6]]], 'campeão da FA Cup em 15º');
eq(EU({ cont: { uel: ing[16] } }).map(l => l.length), [6, 2, 1], 'campeão da Europa League em 17º abre a 6ª vaga na Champions'); eq(EU({ cont: { ucl: ing[1] } })[0].length, 5, 'campeão da Champions já classificado');
// muitos sorteios de campeões, inclusive de países pequenos e da mesma lista que cede vagas
const R = a => a[Math.random() * a.length | 0], pa = Object.keys(W.countryLeagues); for (let i = 0; i < 400; i++) { const cup = {}; pa.forEach(p => { cup[p] = R(ord(p)); }); const cm = E.SPOT.CONMEBOL.q.map(q => q[0]), ue = E.SPOT.UEFA.q.map(q => q[0]), x = l => R(ord(R(l))); const ch = { cup, cont: { lib: x(cm), sula: x(cm), ucl: x(ue), uel: x(ue), uecl: x(ue) } }; CONF(ch); EU(ch); const l = F('CONMEBOL', ch).out[0], u = F('UEFA', ch).out; ok(l.includes(ch.cont.lib) && l.includes(ch.cont.sula) && l.includes(cup.Brasil) && l.includes(cup.Argentina), 'campeão fora da Libertadores'); ok(u[0].includes(ch.cont.ucl) && u[0].includes(ch.cont.uel) && (u[0].includes(ch.cont.uecl) || u[1].includes(ch.cont.uecl)), 'campeão europeu sem vaga'); }
console.log('ok: vagas por título');
// carreira de verdade: a vaga mostrada na tabela final é a da temporada seguinte, e nenhum confronto muda sem jogo
let conf = 0, viradas = 0; for (const lg of ['BRA1', 'GB1']) {
  const C = nova(lg, 3); C.settings.fast = false; let prev = {}, k = 0, vis = null, ns = 0; t = 1e6;
  while (C.phase !== 'final' && k++ < 60000) {
    const se = C.season; if (C.phase === 'end' && !vis) { const tb = p => E.sortTable(se.comps[W.countryLeagues[p][0]].table).map(r => r[0]); vis = ['UEFA', 'CONMEBOL'].map(c => E.contSpots(C, c, se.champs, tb)); ns = se.n; }
    t += 700; passo(C, t); if (!C.season) continue;
    if (vis && C.season.n === ns + 1) { vis.forEach(v => v.ids.forEach((id, i) => eq(C.season.comps[id].teams.slice().sort(), v.out[i].slice().sort(), 'a tabela prometeu outra vaga: ' + id))); vis = null; prev = {}; viradas++; }
    Object.values(C.season.comps).forEach(c => { if (!c.next) { delete prev[c.id]; return; } const q = c.next.n, p = JSON.stringify(c.next.pairs), a = prev[c.id]; if (a && a.q === q && a.j === c.ko.length && a.n === C.season.n) { conf++; ok(a.p === p, `${c.name}: confronto da fase ${q} mudou sem jogo`); } prev[c.id] = { q, p, j: c.ko.length, n: C.season.n }; });
  }
  ok(C.phase === 'final', 'a carreira não terminou: ' + C.phase);
}
ok(viradas === 4 && conf > 50, 'poucas conferências ' + viradas + ' ' + conf); console.log('ok: carreira,', viradas, 'viradas de temporada e', conf, 'confrontos conferidos');
