// clássicos das copas ao vivo: grupo, mata-mata com ida e volta, prorrogação, pênaltis e supercopa; a copa só segue depois do jogo
global.WORLD = require('../data/world.json'); const E = require('../src/engine.js'); E.initWorld(WORLD);
const ok = (c, m) => { if (!c) throw new Error(m); };
const N = { jogos: 0, tabela: 0, ida: 0, volta: 0, unico: 0, prorr: 0, pen: 0, supers: 0, abertas: 0, tarde: 0 };
function sala(liga, pular) {
  let S = E.newGame('T', 'h', 'Ana', 'online'); for (let i = 1; i < 12; i++) E.applyAction(S, { t: 'addbot' }, 0, true, 0);
  E.applyAction(S, { t: 'settings', v: { mode: 'career', seasons: 2, league: liga, pick: 'random', window: false, fast: pular === 2 } }, 0, true, 0);
  let t = 1e6, n = 0; const vistos = new Set(); E.applyAction(S, { t: 'start' }, 0, true, t); const H = c => S.managers.some(m => m.club === c);
  const confere = fim => {
    const se = S.season, pd = se.pend || [];
    Object.values(se.comps).forEach(c => {
      if (c.kind === 'league') return;
      if (c.open) { N.abertas++; ok(!(c.ko || []).some(r => r.n === c.open.n && r.m === c.open.m), 'mostrou a fase antes do clássico acabar'); ok(!c.champ, 'campeão antes da hora'); ok(c.open.ties.some(x => x.live && pd.some(p => p.id === x.pid && p.st !== 'done')), 'copa parada sem jogo'); }
      if (c.late) { N.tarde++; ok(!c.next, 'sorteou antes do último clássico'); }
      (c.ko || []).forEach(r => r.ties.forEach(x => ok(x.w === x.a || x.w === x.b, 'confronto sem vencedor: ' + c.id)));
      if (c.next && !c.open) { const f = c.next.pairs.flat(); ok(new Set(f).size === f.length && f.every(Boolean), 'sorteio errado ' + c.id); }
      if (fim) { ok(c.champ, 'copa sem campeão: ' + c.id); ok(!c.open && !c.late, 'copa aberta no fim'); [].concat(c.table ? [c.table] : [], c.groups || [], (c.zones || []).map(z => z.table)).forEach(T => ok(T.every(r => r[1] === (c.groups ? 6 : r[1]) && r[1] === r[2] + r[3] + r[4]) && T.reduce((s, r) => s + r[5] - r[6], 0) === 0, 'tabela errada ' + c.id)); if (c.fmt === 'swiss') ok(c.table.every(r => r[1] === 8), 'fase de liga incompleta'); }
    });
    if (fim) { // todo jogo de copa entre presidentes foi ao vivo, uma vez só para cada lado
      Object.values(se.fx).forEach(L => L.forEach(r => { if (H(r.h) && H(r.a) && r.c !== 'inter') ok(r.live, 'clássico fora do ao vivo: ' + r.c + ' ' + r.r); }));
      pd.forEach(p => { const k = se.n + ':' + p.id, c = se.comps[p.c]; if (c.kind === 'league' || vistos.has(k)) return; vistos.add(k); N.jogos++; const r = p.res; ok(r.gh === (r.sh || []).length && r.ga === (r.sa || []).length, 'gols sem autor');
        if (p.k == null) { N.tabela++; ok(!r.et && !r.p, 'prorrogação em jogo de tabela'); return; } if (c.kind === 'super') N.supers++;
        if (!p.dec) { N.ida++; ok(!r.et && !r.p, 'prorrogação na ida'); return; } p.agg ? N.volta++ : N.unico++; ok(p.w === p.h || p.w === p.a, 'sem vencedor'); if (r.et) N.prorr++; if (r.p) N.pen++;
        const th = r.gh + (p.agg ? p.agg[0] : 0), ta = r.ga + (p.agg ? p.agg[1] : 0); ok((th === ta) === !!r.p, 'pênaltis errados'); ok(p.w === (th > ta || (r.p && r.p[0] > r.p[1]) ? p.h : p.a), 'vencedor errado'); });
    }
  };
  let fins = 0, ch = 0;
  while (S.phase !== 'final' && n++ < 120000) {
    t += pular ? 700 : 1500; const viva = S.phase === 'sim' && E.livePending(S);
    if (['budget', 'mktend', 'sim', 'half', 'end', 'summary'].includes(S.phase) && (!viva || pular)) E.applyAction(S, { t: 'next' }, 0, true, t); else E.gameTick(S, t);
    if (S.season && S.phase === 'sim') { confere(false); if (n % 40 === 0) { const u = S.uid; S = JSON.parse(JSON.stringify(S)); S.uid = u; } } // salvar e voltar no meio não muda nada
    if (S.phase === 'end' && S.season.n !== ch) { ch = S.season.n; fins++; confere(true); }
  }
  ok(fins === 2, 'não terminou as 2 temporadas: ' + fins + ' ' + S.phase);
}
const arg = process.argv[2]; (arg ? [arg.split(',')] : [['BRA1', 0], ['GB1', 0], ['BRA1', 1], ['GB1', 2]]).forEach(([l, p]) => sala(l, +p));
ok(N.jogos && (arg || (N.tabela && N.ida && N.unico && N.prorr)), 'faltou clássico de copa ' + JSON.stringify(N)); console.log('ok: copas ao vivo', JSON.stringify(N));
