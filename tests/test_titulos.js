// títulos ganhos na carreira contam para as cartas; cartas conferem o momento da compra; potencial chega a 99
global.WORLD = require('../data/world.json');
const E = require('../src/engine.js'); const W = E.initWorld(WORLD) || E.W;
let bad = 0; const ok = (c, t) => { if (!c) bad++; console.log((c ? 'ok   ' : 'FALHA ') + t); };
const S = E.newGame('T', 'h', 'Host', 'local'); S.managers[0].cpu = true; for (let i = 1; i < 4; i++) E.applyAction(S, { t: 'addbot' }, 0, true, 0);
E.applyAction(S, { t: 'settings', v: { mode: 'career', seasons: 5, league: 'GB1', pick: 'random', fast: true } }, 0, true, 0);
let t = 1e6, g = 0, fase = '', elenco = null, liga = null, testou = 0, max = 0; const st = {}; E.applyAction(S, { t: 'start' }, 0, true, t);
while (S.phase !== 'final' && g++ < 2e5) {
  t += 700;
  if (S.phase !== fase) {
    fase = S.phase;
    if (fase === 'sim' && S.season.n === 1) elenco = null;
    if (fase === 'end' && S.season.n === 1) {
      liga = S.season.champs.league.GB1; elenco = E.roster(S, liga); const T = S.w.tit[0];
      ok(T[liga].includes('l'), 'o campeão da liga ficou guardado');
      ok(elenco.every(id => { const p = E.pl(S, id); return p.tg && p.tg.l === 1 && p.tt.l >= 1; }), `os ${elenco.length} jogadores do campeão ganharam a taça de liga`);
      const novo = elenco.find(id => { const b = E.W.P[id]; return b && !(b.tt && b.tt.l); }); ok(!!novo, 'há campeão que não tinha liga na vida real');
      if (novo) ok(E.QTD && E.PRES.liga2.ok({ S, buys: [novo, novo, novo].map(id => ({ pid: id, tt: E.pl(S, id).tt })) }), 'ele conta para a carta de campeões nacionais');
      const outro = Object.keys(E.W.P).map(Number).find(id => { const b = E.W.P[id]; return !T[b.c] && !(S.w.mv && S.w.mv[id] != null); });
      ok(!E.pl(S, outro).tg, 'quem não foi campeão continua sem taça nova');
      const antes = E.pl(S, outro).tt; E.moveTo(S, outro, liga); ok(!E.pl(S, outro).tg && JSON.stringify(E.pl(S, outro).tt) === JSON.stringify(antes), 'quem chega depois não herda a taça do clube');
      const tk = JSON.stringify(E.pl(S, elenco[0]).tg); E.moveTo(S, elenco[0], E.W.P[outro].c); ok(JSON.stringify(E.pl(S, elenco[0]).tg) === tk, 'quem sai leva a taça junto');
      E.guardarTitulos(S); ok(JSON.stringify(E.pl(S, elenco[1]).tg) === tk || E.pl(S, elenco[1]).tg.l === 1, 'a taça não é contada duas vezes');
    }
    if (fase === 'budget' && S.season.n === 5) for (const id in E.W.P) { const p = E.pl(S, +id); if (p && !p.ret) max = Math.max(max, p.pot); }
  }
  // o clube de origem vale depois da compra
  if (S.phase === 'market' && S.mk) S.managers.forEach((m, i) => (S.mk.buys[i] || []).forEach(b => { if (b.vis) return; b.vis = 1; testou++; const p = E.compradoComo(S, b); if (p.c !== b.from || p.c === m.club) st.erro = 1; }));
  if (S.phase === 'end') S.managers.forEach(m => m.pres.forEach(c => { if (!c.st) st.aberta = (st.aberta || 0) + 1; }));
  if (['budget', 'mktend', 'half', 'end', 'summary', 'sim'].includes(S.phase)) E.applyAction(S, { t: 'next' }, 0, true, t); else E.gameTick(S, t);
}
ok(S.phase === 'final', 'carreira completa');
ok(testou > 20 && !st.erro, `${testou} compras lembram o clube de origem`); ok(!st.aberta, 'nenhuma missão ficou sem resposta no fim');
ok(max >= 98 && max <= 99, `maior potencial na 5ª temporada: ${max}`);
// save antigo: sem os campos novos
const V = JSON.parse(JSON.stringify(S)); delete V.w.tit; delete V.w.tp; delete V.w.m0; V.w.rev++; let q = 0; for (const id of Object.keys(E.W.P).slice(0, 3000)) if (E.pl(V, +id)) q++; ok(q > 0, 'carreira antiga, sem os campos novos, continua abrindo');
// todas as cartas têm texto e conferência que não quebra
const L = E.W.L.GB1, x = E.cardCtx(S, 0, { k: 'x', from: 0 }); const ruins = Object.keys(E.PRES).filter(k => { try { const s = E.PRES[k].txt(L, S, S.managers[0]); E.cumpriu(k, x); return !s || /undefined|null|NaN/.test(s); } catch (e) { return k; } });
ok(!ruins.length, `${Object.keys(E.PRES).length} missões com texto e conferência${ruins.length ? ': ' + ruins : ''}`);
console.log(bad ? bad + ' falha(s)' : 'tudo certo'); process.exit(bad ? 1 : 0);
