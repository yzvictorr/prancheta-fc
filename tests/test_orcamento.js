// orçamento entre temporadas: ninguém enriquece sem parar e a conta da tela fecha
global.WORLD = require('../data/world.json');
const E = require('../src/engine.js'); E.initWorld(WORLD);
let bad = 0; const ok = (c, t) => { if (!c) bad++; console.log((c ? 'ok   ' : 'FALHA ') + t); };
function jogo(n, seasons, na) { // na(S): chamado no resumo de cada temporada
  const S = E.newGame('T', 'h', 'Host', 'local'); S.managers[0].cpu = true;
  for (let i = 1; i < n; i++) E.applyAction(S, { t: 'addbot' }, 0, true, 0);
  E.applyAction(S, { t: 'settings', v: { mode: 'career', seasons, league: 'GB1', fast: true } }, 0, true, 0);
  let t = 1e6, g = 0, last = ''; E.applyAction(S, { t: 'start' }, 0, true, t);
  while (S.phase !== 'final' && g++ < 200000) {
    t += 500; if (S.phase !== last) { last = S.phase; na(S, last); }
    if (['budget', 'mktend', 'half', 'end', 'summary', 'sim'].includes(S.phase)) E.applyAction(S, { t: 'next' }, 0, true, t); else E.gameTick(S, t);
  }
  ok(S.phase === 'final', `carreira com ${n} chega ao fim`); return S;
}
const conta = l => l.sobra - l.perde + l.base + l.prize + l.titles + l.extra - l.queda - l.fine - l.renew;
{ // sozinho, ganhando tudo e com 56 bi guardados
  let cx = [], ref = 0, soma = 1, lim = 1;
  jogo(1, 4, (S, f) => {
    const m = S.managers[0];
    if (f === 'budget') { cx.push(m.money); ref = E.ecoRef(S); if (m.last) { soma = soma && Math.abs(conta(m.last) - m.money) <= 3; lim = lim && m.last.sobra - m.last.perde <= E.sobraMax(S) + 1; } }
    if (f === 'summary') { ['GB1', 'ucl', 'inter'].forEach(id => S.season.titles.some(x => x.cid === m.club && x.comp === id) || S.season.titles.push({ cid: m.club, comp: id, name: id })); m.money += 56000; }
  });
  ok(cx.length === 4 && Math.max(...cx) <= ref * 3.5, `não dispara mesmo com 56 bi guardados: ${cx.join(' → ')}`);
  ok(soma && lim, 'conta fecha e a sobra respeita o limite');
}
{ // carreira salva antes da regra: refaz a referência e se ajusta
  let ecos = [], soma = 1;
  jogo(4, 3, (S, f) => { if (f === 'summary' && S.season.n === 1) { ecos.push(S.eco); delete S.eco; S.B0 = 56000; S.managers[1].money = 0; } if (f === 'budget' && S.season.n > 1) { ecos.push(S.eco); S.managers.forEach(m => soma = soma && (m.money === 5 || Math.abs(conta(m.last) - m.money) <= 3)); } });
  ok(ecos[1] > ecos[0] * 0.5 && ecos[1] < ecos[0] * 2 && soma, `carreira antiga refaz a referência (${ecos.join(' → ')})`);
}
console.log(bad ? bad + ' falha(s)' : 'tudo certo'); process.exit(bad ? 1 : 0);
