// clube novo: criação, sorteio de elenco igual para todos, contratos, melhorias, estrelas, uniformes e carreira inteira
global.WORLD = require('../data/world.json'); const E = require('../src/engine.js'), CD = require('../src/clube-dados.js'); E.initWorld(WORLD); const W = E.W;
let bad = 0; const ok = (c, m) => { if (!c) { bad++; console.log('FALHA ' + m); } }; const nomes0 = JSON.stringify(Object.values(W.C).slice(0, 900).map(c => c.name));
const olha = n => Object.assign({ n }, CD.sorteia(Math.random, n));
const BOAS = ['budget', 'mktend', 'sim', 'half', 'end', 'summary'];
function sala(v, gente, bots) {
  const S = E.newGame('T', 'h', 'Ana', 'online'); for (let i = 1; i < gente; i++) E.applyAction(S, { t: 'join', pid: 'p' + i, name: 'P' + i }, -1, false, 0);
  for (let i = 0; i < bots; i++) E.applyAction(S, { t: 'addbot' }, 0, true, 0);
  E.applyAction(S, { t: 'settings', v: Object.assign({ mode: 'career', novo: true, league: 'BRA1', timer: 0, fast: true, seasons: 2 }, v) }, 0, true, 0); return S;
}
function anda(S, t, alvo, passo) {
  let g = 0; while (!alvo(S) && g++ < 200000) { t += 1500; if (passo) passo(S, t); if (BOAS.includes(S.phase) && !(S.phase === 'sim' && E.livePending(S))) E.applyAction(S, { t: 'next' }, 0, true, t); else E.gameTick(S, t); }
  ok(alvo(S), 'travou em ' + S.phase); return t;
}
// cada pessoa escolhe os 5 pacotes (o resto das regras está em test_pacotes.js)
const pacotes = (S, t) => S.managers.forEach((m, i) => { while (S.phase === 'packs' && !S.pk.m[i].fim) ok(E.applyAction(S, { t: 'pacote', k: S.pk.m[i].k, ids: E.pkAuto(S, S.pk.m[i]) }, i, !i, t), 'recusou pacote'); });
const forca = S => S.managers.map(m => E.xiStats(S, m.club).avg);
const PARTE = process.argv[2]; // sem número roda tudo; 0 a 4 roda só uma parte
if (!PARTE || PARTE === '0') { // criação
  const S = sala({}, 3, 5); let t = 1e6;
  ok(!E.applyAction(S, { t: 'criar', n: 'x' }, 0, true, t), 'aceitou clube sem escudo');
  ok(E.applyAction(S, Object.assign({ t: 'criar' }, olha('Trovão <b>Azul</b>'), { es: 'Ninho' }), 0, true, t), 'não guardou no vestiário');
  ok(!/[<>]/.test(S.managers[0].nv.n), 'nome com código');
  const c0 = olha('Ana FC'); c0.crest.stars = 7; c0.kit.sp = 'GRATIS'; E.applyAction(S, Object.assign({ t: 'criar' }, c0), 0, true, t); ok(S.managers[0].nv.crest.stars === 0 && !S.managers[0].nv.kit.sp, 'estrela ou patrocínio de graça');
  E.applyAction(S, { t: 'start' }, 0, true, t); ok(S.phase === 'clubs' && !E.applyAction(S, { t: 'club', cid: 614 }, 1, false, t), 'escolheu clube de verdade');
  E.applyAction(S, Object.assign({ t: 'criar', ok: 1 }, olha('Ana FC')), 1, false, t); ok(S.phase === 'clubs', 'começou sem todo mundo'); E.applyAction(S, Object.assign({ t: 'criar', ok: 1 }, olha('Flamengo')), 2, false, t);
  ok(S.phase === 'packs', 'não abriu os pacotes'); pacotes(S, t); ok(S.phase === 'budget', 'não começou'); ok(new Set(S.managers.map(m => m.team)).size === 8 && new Set(S.managers.map(m => m.club)).size === 8, 'nome ou vaga repetida: ' + S.managers.map(m => m.team));
  ok(S.managers[2].club === 614, 'clube de mesmo nome não ficou com a vaga'); ok(JSON.stringify(Object.values(W.C).slice(0, 900).map(c => c.name)) === nomes0, 'mudou o nome no mundo de todas as salas');
  const f = forca(S); ok(Math.max(...f) - Math.min(...f) < 3.2, 'elencos desiguais ' + f.map(x => x.toFixed(1))); ok(new Set(S.managers.flatMap(m => E.roster(S, m.club))).size === S.managers.reduce((s, m) => s + E.roster(S, m.club).length, 0), 'jogador em dois clubes');
  ok(S.managers.every(m => { const r = E.roster(S, m.club); return r.length >= 22 && r.length <= 30 && r.filter(i => E.pl(S, i).pos === 'GOL').length >= 2; }), 'elenco torto ' + S.managers.map(m => E.roster(S, m.club).length));
  const hum = new Set(S.managers.map(m => m.club)); ok(Object.keys(W.C).every(c => hum.has(+c) || W.byClub[c].length < 16 || E.roster(S, +c).length >= Math.min(16, W.byClub[c].length)), 'clube esvaziado');
  // contratos
  const c = E.ncDe(S, S.managers[0]), m0 = S.managers[0].money; ok(c.deal.m && c.deal.f && !c.deal.n, 'cartas erradas'); ok(E.applyAction(S, { t: 'patro', k: 'm', i: 2 }, 0, true, t) && c.ct.m && Math.abs(S.managers[0].money - m0 - c.ct.m.pay) < .02, 'patrocínio não pagou');
  ok(!E.applyAction(S, { t: 'patro', k: 'm', i: 1 }, 0, true, t), 'virou duas cartas'); ok(E.applyAction(S, { t: 'patrotroca', k: 'm' }, 0, true, t) && Math.abs(S.managers[0].money - m0) < .02 && !c.ct.m, 'troca não devolveu'); E.applyAction(S, { t: 'patro', k: 'm', i: 0 }, 0, true, t); ok(!E.applyAction(S, { t: 'patrotroca', k: 'm' }, 0, true, t), 'trocou duas vezes');
  E.applyAction(S, { t: 'patro', k: 'f', i: 0 }, 0, true, t); const vz = E.ncVisual(S, S.managers[0].club); ok(vz.kit.sp === c.ct.m.b && vz.kit.fn, 'marca não foi para a camisa'); ok(CD.validKit(vz.kit).sp.length === c.ct.m.b.length, 'nome da marca cortado');
  // obras
  const d0 = S.managers[0].money = 500, p = E.ncCusto(S, c, 'est'); ok(E.applyAction(S, { t: 'obra', k: 'est' }, 0, true, t) && c.up.est === 1 && Math.abs(S.managers[0].money - d0 + p) < .02, 'obra errada'); E.applyAction(S, { t: 'obra', k: 'ct' }, 0, true, t); ok(!E.applyAction(S, { t: 'obra', k: 'med' }, 0, true, t), 'passou do limite de obras');
  ok(!E.applyAction(S, Object.assign({ t: 'uniforme' }, olha('q')), 0, true, t), 'trocou uniforme na 1ª temporada');
  // uniformes extras, identidade e setores
  ok(vz.kit3 && vz.kitg, 'faltou o terceiro uniforme ou o de goleiro');
  ok(E.applyAction(S, { t: 'visual', x: { ap: 'O Trovão', grito: 'x'.repeat(200), gr: 'xadrez', hora: 'invalida', mos: 'escudo', cad: '"><b>' } }, 0, true, t), 'não personalizou'); ok(c.x.gr === 'xadrez' && c.x.ap === 'O Trovão' && c.x.grito.length <= 42 && c.x.hora !== 'invalida' && !/[<>"]/.test(c.x.cad || ''), 'personalização sem limpar');
  { const up = Object.assign({}, c.up), a0 = E.ncSetor(S, S.managers[0].club).slice(); c.up.def = c.up.mei = c.up.ata = 4; const a1 = E.ncSetor(S, S.managers[0].club); ok(a1[0] > a0[0] && a1[0] <= .075 && Math.abs(a1[1]) <= .075, 'setor forte demais: ' + a1); c.up = up; }
  const J = JSON.stringify(S.nc).length / 8; ok(J < 6000, 'clube pesado: ' + J);
}
const SALAS = [[{}, 2, 10, 3], [{ league: 'GB1' }, 1, 5, 3], [{ league: 'BRA2' }, 1, 3, 3], [{ multi: 1, ligas: ['GB1', 'BRA1'] }, 2, 4, 2]];
for (const [v, g, b, temps] of SALAS.filter((x, i) => !PARTE || +PARTE === i + 1)) { // carreira inteira com salvar no meio
  let S = sala(Object.assign({ seasons: temps }, v), g, b), t = 1e6; for (let i = 0; i < g; i++) E.applyAction(S, Object.assign({ t: 'criar', lg: 'GB1' }, olha('Clube ' + 'ABC'[i])), i, !i, t);
  E.applyAction(S, { t: 'start' }, 0, true, t); if (S.phase === 'packs' && temps === 3) pacotes(S, t); let uni = 0, ult = '', soma = 1;
  t = anda(S, t, x => x.phase === 'final', (x, tt) => {
    if (!x.season) return;
    if (x.phase + x.season.n === ult) return; ult = x.phase + x.season.n;
    if (x.phase === 'budget' && x.season.n > 1) {
      x.managers.forEach(m => { const l = m.last, cl = E.ncDe(x, m), gasto = cl.gasto, piso = 5 + Object.values(cl.abriu || {}).reduce((s, o) => s + o.of[o.i].pay, 0) + (cl.loja || 0) - gasto; soma = soma && (Math.abs(m.money - piso) < .1 || Math.abs(l.sobra - l.perde + l.base + l.prize + l.titles + l.extra - l.queda - l.fine - l.renew + l.est + l.patro - gasto - m.money) <= 3); });
      if (E.applyAction(x, Object.assign({ t: 'uniforme' }, olha('q')), 0, true, tt)) uni++; ok(!E.applyAction(x, Object.assign({ t: 'uniforme' }, olha('q')), 0, true, tt), 'dois uniformes no ano');
    }
    if (x.phase === 'end') { const u = x.uid, y = JSON.parse(JSON.stringify(x)); Object.assign(x, y); x.uid = u; }
  });
  ok(uni === temps - 1, 'uniforme por temporada: ' + uni); ok(soma, 'a conta do orçamento não fecha');
  S.managers.forEach(m => { const c = E.ncDe(S, m), e = E.ncEstrelas(m); ok(c.hist.length === temps && c.meta, 'museu incompleto'); ok(e.stars === Math.min(7, m.titles.length), 'estrelas erradas'); ok(E.roster(S, m.club).length >= 16, 'elenco minguou ' + E.roster(S, m.club).length); });
  console.log(JSON.stringify(v), 'títulos', S.managers.map(m => m.titles.length).join(), 'fama', S.managers.map(m => E.ncDe(S, m).fama).join(), 'sala', Math.round(JSON.stringify(S).length / 1024) + ' KB');
  const nv = S.managers[0].nv.n; E.applyAction(S, { t: 'relobby' }, 0, true, t); ok(S.phase === 'lobby' && !S.nc && S.managers[0].nv.n === nv, 'revanche perdeu o clube');
}
console.log(bad ? bad + ' falha(s)' : 'tudo certo'); process.exit(bad ? 1 : 0);
