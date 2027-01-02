// carreira livre: temporadas inteiras com gente e bots, conferindo dinheiro, elenco, cartas, lances, empréstimos e save
global.WORLD = require('../data/world.json'); const E = require('../src/engine.js'), W = E.initWorld(WORLD);
const ok = (c, m) => { if (!c) { console.error('ERRO: ' + m); process.exit(1); } }, N = +process.argv[2] || 4, T = +process.argv[3] || 2, LG = process.argv[4] || 'BRA1';
let S = E.newGame('T', 'h0', 'Ana', 'online'), t = 1.8e12; for (let i = 1; i < 3; i++) E.applyAction(S, { t: 'join', pid: 'h' + i, name: 'P' + i }, -1, false, t); for (let i = 3; i < N; i++) E.applyAction(S, { t: 'addbot' }, 0, true, t);
const ac = (i, a) => E.applyAction(S, a, i, i === 0, t), L = i => E.lvm(S, i), R = Math.random;
ac(0, { t: 'settings', v: { mode: 'livre', seasons: T, league: LG, pick: 'random' } }); ok(S.settings.mode === 'livre', 'modo'); ac(0, { t: 'start' }); ok(S.phase === 'lvwin', 'abriu em ' + S.phase);
const est = { ord: 0, cumpr: 0, compras: 0, vendas: 0, emp: 0, liv: 0, gar: 0, obras: 0, disputa: 0, caixa: [], tam: 0, ms: 0, pub: 0, live: 0 }; let n = 0, ult = '', dias = 0;
function confere() {
  const vis = new Map(); S.managers.forEach((m, i) => { const r = E.roster(S, m.club); ok(r.length <= 60 && r.length >= 11, `elenco com ${r.length}`); r.forEach(id => { ok(!vis.has(id), 'jogador em dois clubes'); vis.set(id, i); }); ok(Number.isFinite(m.money), 'dinheiro quebrado'); const x = L(i); ok(x.man == null || x.man.ops.length, 'sem ordem para escolher'); Object.keys(x.lan).forEach(k => ok(E.pl(S, +k), 'lance em ninguém')); });
}
function gente(i) {
  const m = S.managers[i], x = L(i), ids = Object.keys(W.P); if (x.man && !x.man.sel) { ok(ac(i, { t: 'lvord', k: x.man.ops[Math.floor(R() * x.man.ops.length)] }), 'ordem'); est.ord++; ok(!ac(i, { t: 'lvord', k: x.man.ops[0] }), 'trocou de ordem'); } const d0 = m.money; if (x.man && !x.man.ab) { ok(ac(i, { t: 'lvext' }), 'extrato'); ok(Math.abs(m.money - d0 - x.man.exv) < 0.11, 'valor do extrato'); }
  x.of.filter(o => !o.st).forEach(o => ac(i, { t: 'lvresp', id: o.id, v: R() < 0.6 }));
  if (S.lv.dia === 2) E.roster(S, m.club).slice(-4).forEach(pid => ac(i, { t: 'lvvende', pid })); ok(x.vd.length <= 4, 'venda');
  for (let g = 0, c = 0; g < 4000 && c < 2; g++) { const livre = R() < 0.01, LV = livre ? E.lvLivres(S) : null, id = +(livre ? LV[Math.floor(R() * LV.length)] : ids[Math.floor(R() * ids.length)]), p = E.pl(S, id); if (!p || p.ret || p.o < x.f0 - 4) continue; if (x.man && x.man.sel && !x.man.ok && !E.LV_ORD[x.man.sel].out && E.lvSelo(S, i, p) !== 1 && g < 3500) continue; const tp = !E.lvClube(S, p) ? 'liv' : x.man && x.man.sel === 'emp' && E.lvPodeEmp(S, p) ? 'emp' : 'com', v = Math.round(E.lvPede(S, p) * (tp === 'emp' ? 0.15 : 1.05) * 10) / 10 || 0.1, e = E.lvErro(S, i, id, v, tp), f = ac(i, { t: 'lvbid', pid: id, v, tp }); ok(!e === !!f, `aceitou lance errado: ${e}`); if (f) { c++; if (i === 0) { const r = ac(1, { t: 'lvbid', pid: id, v: Math.round(v * 11) / 10, tp }); if (r) est.disputa++; } } }
  const alvo = +ids[Math.floor(R() * ids.length)]; ac(i, { t: 'lvobs', pid: alvo }); if (R() < 0.3) ac(i, { t: 'lvvia', reg: Object.keys(E.LV_REG)[Math.floor(R() * 6)], pos: '' });
  const pub = E.pubS_(S); Object.entries(pub['lv' + i].lan).forEach(([k, l]) => ok(l.v === undefined, 'o valor do lance vazou')); est.pub = Math.max(est.pub, JSON.stringify(pub['lv' + i]).length);
}
while (S.phase !== 'final' && n++ < 20000) {
  t += 500; const k = S.phase + (S.phase === 'lvwin' ? S.season.n + ':' + S.lv.meio + ':' + S.lv.dia : S.season.step + ':' + S.season.n);
  if (S.phase === 'lvwin') { if (k !== ult) { ult = k; dias++; for (let i = 0; i < 3; i++) gente(i); confere(); const n0 = S.lv.news.length; const a = Date.now(); for (let i = 0; i < 3; i++) ac(i, { t: 'lvpronto' }); est.ms = Math.max(est.ms, Date.now() - a); S.lv.news.slice(n0).forEach(z => { const h = c => S.managers.some(m => m.club === c); if (h(z.a)) { est.compras++; if (z.tp === 'emp') est.emp++; if (z.tp === 'liv') est.liv++; } if (h(z.de)) est.vendas++; }); } else { E.gameTick(S, t); } continue; }
  if (S.phase === 'sim') {
    if (k !== ult) { ult = k; for (let i = 0; i < 3; i++) { const x = L(i), g = x.gar.find(z => !z.st && z.o > x.f0 - 9); if (g && ac(i, { t: 'lvgar', id: g.id, v: 'sobe' })) est.gar++; if (x.gar[0]) ac(i, { t: 'lvgar', id: x.gar[0].id, v: ['fis', 'cab', 'emp'][Math.floor(R() * 3)] }); if (R() < 0.3 && ac(i, { t: 'lvobra', k: Object.keys(E.LV_OBRA)[Math.floor(R() * 6)] })) est.obras++; if (S.season.step === 1) ac(i, { t: 'lvcom', k: 'aux' }); ok(ac(i, { t: 'lvtreino', k: 'def' }), 'treino'); } est.live += (S.season.pend || []).filter(p => p.st !== 'done').length; confere(); if (S.season.step) ok(L(0).ct && L(0).ct.l.length === 6, 'conta do mês'); }
    if (n % 7 === 0) { S = JSON.parse(JSON.stringify(S)); } for (let i = 0; i < 3; i++) ac(i, { t: 'ready' }); E.gameTick(S, t); continue; }
  if (S.phase === 'end') { S.managers.forEach((m, i) => { const M = L(i).man; if (M && M.ok) est.cumpr++; }); S.managers.forEach((m, i) => est.caixa.push([m.team, S.season.n, m.sp.pos, L(i).meta.pos, Math.round(m.money), L(i).man && L(i).man.ok ? 1 : 0].join(' '))); }
  ac(0, { t: 'pause' }); ok(S.paused, 'pausa'); ok(!ac(0, { t: 'ready' }), 'andou pausado'); ac(0, { t: 'resume' }); if (S.paused) { S.on = '1'.repeat(N); ac(0, { t: 'resume' }); }
  for (let i = 0; i < 3; i++) ac(i, { t: 'ready' }); E.gameTick(S, t);
}
ok(S.phase === 'final', `parou em ${S.phase}`); ok(S.hist.length === T, 'temporadas no histórico'); est.tam = Math.round(JSON.stringify(S).length / 1024); ok(JSON.stringify(E.pubS_(S)).length, 'x');
console.log(`ok: ${T} temporadas, ${N} presidentes, ${dias} dias de janela`); console.log(JSON.stringify(est)); if (process.argv[5]) console.log(S.log.map(l => l.t || l.txt || JSON.stringify(l)).slice(-60).join('\n'));
