// cartas presidenciais: só sai o que dá para cumprir, e o mercado traz opções que servem e cabem no bolso
global.WORLD = require('../data/world.json'); const E = require('../src/engine.js'); E.initWorld(WORLD);
const ok = (c, m) => { if (!c) { console.error('ERRO: ' + m); process.exit(1); } };
const SLOT = { goleiro: ['GOL'], camisa9: ['ATA'], lateral: ['LD', 'LE'], zaga: ['ZAG'], meio: ['VOL', 'MC', 'MEI'], ataque: ['PE', 'PD', 'ATA'] }, rp = p => p === 'ZAG2' ? 'ZAG' : p;
let cartas = 0, meio = 0, semOp = 0, pobres = 0, pobresOk = 0, ops = 0;
for (const [mode, N, lg, fast] of [['career', 12, 'BRA1', false], ['one', 10, 'BRA1', false], ['career', 5, 'GB1', false], ['career', 6, 'BRA1', true], ['one', 3, 'PO1', false]]) for (let g = 0; g < 2; g++) {
  const S = E.newGame('T', 'h', 'Ana', 'local'); S.managers[0].cpu = true; for (let i = 1; i < N; i++) E.applyAction(S, { t: 'addbot' }, 0, true, 0);
  E.applyAction(S, { t: 'settings', v: { mode, seasons: 1, league: lg, pick: 'random', fast } }, 0, true, 0);
  let t = 1e6, n = 0, last = 0; const vistas = new Set(), cont = new Map(); E.applyAction(S, { t: 'start' }, 0, true, t);
  while (S.phase !== 'mktend' && n++ < 60000) {
    t += 700; if (S.phase === 'budget') E.applyAction(S, { t: 'next' }, 0, true, t); else E.gameTick(S, t);
    const mk = S.mk, left = (mk && !mk.done ? mk.left : fast ? E.FAST_POS : E.MARKET_POS).map(rp);
    if (S.phase === 'draw') S.managers.forEach((m, i) => m.pres.forEach(c => { // no instante em que a carta sai
      if (c.uni || vistas.has(c)) return; vistas.add(c); cartas++; if (c.from) meio++;
      const P = SLOT[c.k], comprou = p => ((mk && mk.buys[i]) || []).some(b => b.slot === p);
      if (P) ok(['meio', 'ataque'].includes(c.k) ? P.every(p => left.includes(p) || comprou(p)) : P.some(p => left.includes(p)), `carta ${c.k} saiu sem a posição no mercado`);
      ok(m.pres.every(x => x === c || !E.conflita(x.k, c.k)), 'cartas que se contradizem: ' + m.pres.map(x => x.k)); }));
    if (S.phase === 'market' && mk.stage === 'sell' && mk.round !== last) {
      last = mk.round; ok(new Set(mk.opts.map(o => o.pid)).size === mk.opts.length, 'jogador repetido nas opções'); mk.opts.forEach(o => ok(o.price >= 0 && (o.price > 0 || o.op), 'preço errado'));
      ops += mk.opts.filter(o => o.op).length; const med = S.managers.map(m => m.money).sort((a, b) => a - b)[N >> 1];
      S.managers.forEach((m, i) => { const da = mk.opts.filter(o => o.price <= m.money && E.podeOp(S, i, o)); if (m.money < med * 0.5) { pobres++; if (da.length) pobresOk++; }
        m.pres.forEach(c => { if (da.some(o => E.cardMarks(S, i, o).some(x => x.k === c.k && x.good))) cont.set(c, (cont.get(c) || 0) + 1); }); });
    }
  }
  ok(S.phase === 'mktend', 'o mercado não terminou');
  S.managers.forEach(m => m.pres.forEach(c => { const d = E.PRES[c.k]; if (!d || d.t !== 'mkt' || !E.PF[c.k] || c.st === 'ok') return; const need = c.k === 'meio' || c.k === 'ataque' ? 2 : E.presNeed(c.k); if ((cont.get(c) || 0) < need) { semOp++; console.log('sem opção suficiente:', mode, N, lg, c.k, cont.get(c) || 0, 'de', need); } }));
}
ok(meio > 30, 'poucas cartas no meio do mercado'); ok(semOp / cartas < 0.02, `cartas sem opção suficiente: ${semOp} de ${cartas}`); ok(pobresOk / pobres > 0.85, `pobres com opção: ${pobresOk} de ${pobres}`); ok(ops > 0, 'nenhuma oportunidade');
console.log(`ok: ${cartas} cartas (${meio} no meio), ${semOp} sem opção; caixa baixo com opção em ${Math.round(pobresOk / pobres * 100)}% das rodadas; ${ops} oportunidades`);
