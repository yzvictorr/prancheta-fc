// tática com a bola rolando: entra no bloco seguinte, muda os gols, respeita a média de antes, aceita partida salva no meio e pausa
global.WORLD = require('../data/world.json'); const E = require('../src/engine.js'); E.initWorld(WORLD);
const ok = (c, m) => { if (!c) throw new Error(m); }, cp = x => JSON.parse(JSON.stringify(x));
function sala() {
  const S = E.newGame('T', 'h', 'Ana', 'online'); for (let i = 1; i < 8; i++) E.applyAction(S, { t: 'addbot' }, 0, true, 0);
  E.applyAction(S, { t: 'settings', v: { mode: 'career', seasons: 1, league: 'BRA1', pick: 'random', window: false } }, 0, true, 0); let t = 2e12, n = 0; E.applyAction(S, { t: 'start' }, 0, true, t);
  const meu = () => S.phase === 'sim' && (S.season.pend || []).find(p => p.st === 'pre' && p.autoAt && [p.h, p.a].includes(S.managers[0].club));
  while (!meu() && n++ < 60000) { t += 700; if (['budget', 'mktend', 'sim', 'half'].includes(S.phase) && !(S.phase === 'sim' && E.livePending(S))) E.applyAction(S, { t: 'next' }, 0, true, t); else E.gameTick(S, t); }
  return [S, meu(), t];
}
const [S0, p0, T0] = sala(); ok(p0, 'sem clássico'); const volta = () => { const S = cp(S0); S.uid = S0.uid; return [S, S.season.pend.find(p => p.id === p0.id)]; };
{ // pedido no meio do 1º tempo
  const [S, p] = volta(), k = p.h === S.managers[0].club ? 'h' : 'a'; let t = T0; ok(E.applyAction(S, { t: 'kickoff', id: p.id }, 0, true, t), 'não começou'); ok(p.ms === 500, 'ritmo errado');
  for (let i = 0; i < 24; i++) E.gameTick(S, t += 250); const b = p.b; ok(b >= 2 && b < 9, 'blocos ' + b); ok(p.gm.every(g => g[0] <= b * 5), 'gol adiantado demais');
  ok(!E.applyAction(S, { t: 'htsty', id: p.id, st: 'xx' }, 0, false, t), 'aceitou estilo inventado'); const fora = S.managers.findIndex(m => m.club !== p.h && m.club !== p.a); ok(!E.applyAction(S, { t: 'htsty', id: p.id, st: 'posse' }, fora, false, t), 'quem não joga mexeu');
  const novo = p.tk[k].st === 'pressao' ? 'posse' : 'pressao', f = p.tk[k].f === '424' ? '433' : '424', tac = JSON.stringify(S.managers[0].tac); ok(E.applyAction(S, { t: 'htsty', id: p.id, st: novo }, 0, false, t) && E.applyAction(S, { t: 'htsty', id: p.id, f }, 0, false, t), 'recusou a mudança'); ok(p.tk[k].st !== novo, 'entrou na hora');
  for (let i = 0; i < 12; i++) E.gameTick(S, t += 250); ok(p.tk[k].st === novo && p.tk[k].f === f && p.mv[k].length === 1 && p.mv[k][0] === b * 5, 'não entrou no bloco seguinte ' + JSON.stringify(p.mv)); ok(JSON.stringify(S.managers[0].tac) === tac, 'mexeu na prancheta');
  const pb = E.pubS(S).season.pend.find(x => x.id === p.id); ok(!pb.tk && !pb.nx && pb.mv[k].length === 1, 'vazou');
  // pausa no meio: volta dias depois no mesmo minuto
  const b2 = p.b; E.pausar(S, t, 'Ana'); t += 3 * 864e5; E.retomar(S, t); E.gameTick(S, t); ok(p.b - b2 <= 1 && p.st === 'h1', 'a pausa andou o jogo');
  let n = 0; while (p.st !== 'ht' && n++ < 400) E.gameTick(S, t += 250); ok(p.h1[0] + p.h1[1] === p.gm.length, 'placar do intervalo');
  ok(E.applyAction(S, { t: 'htsty', id: p.id, f: '541' }, 0, false, t) && p.st === 'ht', 'formação encerrou o intervalo'); E.applyAction(S, { t: 'htsty', id: p.id, st: 'retranca' }, 0, false, t); n = 0; while (p.st !== 'h2' && n++ < 400) E.gameTick(S, t += 250); E.gameTick(S, t += 250); ok(p.tk[k].st === 'retranca' && p.tk[k].f === '541', 'intervalo não valeu');
  n = 0; while (p.st !== 'done' && n++ < 800) E.gameTick(S, t += 250); ok(p.st === 'done' && p.res.gh + p.res.ga === p.gm.length && p.res.sh.length === p.res.gh, 'fim errado'); ok(!E.applyAction(S, { t: 'htsty', id: p.id, st: 'eq' }, 0, false, t), 'mexeu depois do fim');
}
['h1', 'ht', 'h2'].forEach(st => { // partida salva pela versão antiga
  const [S, p] = volta(), ids = S.w && E.teamXI(S, p.h).xi; let t = T0; Object.assign(p, { st, t0: t - 5000, h1: [1, 0], sh: [ids[10]], sa: [], htAt: t + 9000, htDl: t + 9000 });
  if (st === 'h2') Object.assign(p, { t2: t, endAt: t + 14000, res: { h: p.h, a: p.a, gh: 1, ga: 0, sh: [ids[10]], sa: [], live: p.id } }); ok(E.pubS(S), 'pubS');
  let n = 0; while (p.st !== 'done' && n++ < 800) E.gameTick(S, t += 250); ok(p.st === 'done' && p.res.gh >= 1, 'partida antiga travou: ' + st);
});
const media = (stH, stA) => { let g = 0, c = 0; const [S, p] = volta(), base = cp(p), N = 2500; const F = {}; S.managers.forEach(m => { m.cpu = 0; }); S.away = {};
  for (let i = 0; i < N; i++) { const q = cp(base); delete q.dec; E.liveKick(S, q, 0); q.tk.h.st = stH; q.tk.a.st = stA; q.sp = [0, 0]; while (q.b < 18) E.liveBlock(S, q); g += q.gm.filter(x => x[1] === 'h').length; c += q.gm.filter(x => x[1] === 'a').length; }
  const o = { noSus: true, sth: stH, sta: stA, neutral: p.neutral }, k0 = S.season.ck; S.season.ck = S.season.comps[p.c].kind; const L = E.matchLam(S, p.h, p.a, o); S.season.ck = k0; [g / N, c / N].forEach((v, i) => ok(Math.abs(v - L[i]) < 0.13, `média mudou ${v} x ${L[i]}`)); return [g / N, c / N]; };
const A = media('eq', 'eq'), B = media('retranca', 'eq'); ok(B[0] < A[0] && B[1] < A[1], 'o estilo não mudou o jogo');
{ // mata-mata: sempre tem vencedor, prorrogação e pênaltis
  let et = 0, pe = 0, Z; for (let i = 0; i < 400; i++) { if (i % 100 === 0) Z = volta()[0]; const S = Z, p = cp(p0); p.dec = 1; E.liveRush(S, p, 1); const r = p.res; ok(p.st === 'done', 'não acabou'); if (r.et) et++; if (r.p) pe++; ok(!!r.p === (r.gh === r.ga) && (!r.p || r.p[0] !== r.p[1]), 'pênaltis errados'); } ok(et > 40 && pe > 15, `prorrogação ${et} ${pe}`);
}
console.log('ok: tática ao vivo', A.map(x => x.toFixed(2)).join(' x '), '| retranca', B.map(x => x.toFixed(2)).join(' x '));
