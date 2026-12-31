// conta da resenha: login, passe de uso único, pontos e amigos no servidor de contas, e as salas dos outros jogos mandando o resultado
const fs = require('fs'), os = require('os'), path = require('path'), { pathToFileURL } = require('url');
const ok = (c, m) => { if (!c) { console.error('ERRO: ' + m); process.exit(1); } };
let skew = 0; const real = Date.now; Date.now = () => real() + skew; global.setInterval = () => 1; global.clearInterval = () => { };
const R0 = global.Response; global.Response = class extends R0 { constructor(b, o) { if (o && o.status === 101) { super(null, { status: 200 }); this.webSocket = o.webSocket; } else super(b, o); } }; global.Response.redirect = (u, s) => new R0(null, { status: s || 302, headers: { location: u } });
class WS { constructor() { this.L = {}; } accept() { } addEventListener(k, f) { this.L[k] = f; } serializeAttachment(a) { this.att = a; } deserializeAttachment() { return this.att; } send(s) { const m = JSON.parse(s); if (m.t === 'S') this.S = m.S; } close() { } }
global.WebSocketPair = class { constructor() { this[0] = new WS(); this[1] = new WS(); } }; global.WebSocketRequestResponsePair = class { };
const abre = async f => { const t = path.join(os.tmpdir(), 'contas_' + process.pid + Math.random().toString(36).slice(2) + '.mjs'); fs.writeFileSync(t, fs.readFileSync(f, 'utf8').replace(/^import .*cloudflare:workers.*$/m, 'class WorkerEntrypoint { constructor(c, e) { this.ctx = c; this.env = e; } }')); const m = await import(pathToFileURL(t)); fs.unlinkSync(t); return m; };
const disco = () => { const M = new Map(), c = x => x === undefined ? x : structuredClone(x); return { M, async get(k) { if (Array.isArray(k)) { ok(k.length <= 128, 'leu mais de 128 chaves de uma vez'); return new Map(k.filter(x => M.has(x)).map(x => [x, c(M.get(x))])); } return c(M.get(k)); }, async put(k, v) { const o = typeof k === 'string' ? { [k]: v } : k; ok(Object.keys(o).length <= 128, 'gravou mais de 128 chaves'); for (const x in o) M.set(x, c(o[x])); }, async delete(k) { M.delete(k); }, async setAlarm() { } }; };
const mk = (Room, env) => { const st = disco(); let p; const r = new Room({ storage: st, blockConcurrencyWhile: f => { p = f(); }, acceptWebSocket() { }, getWebSockets: () => [], setWebSocketAutoResponse() { }, getWebSocketAutoResponseTimestamp: () => null }, env); return p.then(() => r); };
const casa = (Room, env) => { const O = {}; env.ROOMS = { O, idFromName: n => n, get: n => ({ fetch: async q => (await (O[n] = O[n] || mk(Room, env))).fetch(q) }) }; return env; };
const fl = async () => { for (let i = 0; i < 30; i++) await new Promise(r => setImmediate(r)); };
(async () => {
  const W = await abre(path.join(__dirname, '../server/worker.js')), env = casa(W.Room, { AUTH_KEY: 'segredo', DISCORD_ID: '1', DISCORD_SECRET: 'x', GOOGLE_ID: '2', GOOGLE_SECRET: 'y' }), B = 'https://contas.x';
  const pede = async (u, o) => W.default.fetch(new Request(B + u, o), env), conta = async (r, d) => (await pede('/conta/' + r, { method: 'POST', body: JSON.stringify(d) })).json();
  // login pela Central: volta para a Central com um passe, nunca com o login
  const eu = { id: '100', name: 'Ana Clara' }; global.fetch = async u => ({ json: async () => /token/.test(u) ? { access_token: 'a' } : { id: eu.id, global_name: eu.name, avatar: null } });
  const entra = async (id, nome, q) => { eu.id = id; eu.name = nome; const a = new URL((await pede('/auth/discord' + q)).headers.get('location')), st = a.searchParams.get('state'); return { st, url: (await pede('/auth/discord/cb?code=1&state=' + encodeURIComponent(st))).headers.get('location') }; };
  const r1 = await entra('100', 'Ana Clara', '?to=central&v=guerra.ABCD'), h1 = new URLSearchParams(r1.url.split('#')[1]);
  ok(r1.url.startsWith('https://central-da-resenha.vercel.app/#') && h1.get('v') === 'guerra.ABCD' && !h1.get('login'), 'volta errada para a Central: ' + r1.url);
  const t1 = await conta('troca', { p: h1.get('passe') }); ok(t1.ok && t1.tok && t1.name === 'Ana Clara' && t1.pic, 'não trocou o passe');
  ok(!(await conta('troca', { p: h1.get('passe') })).ok, 'o passe valeu duas vezes'); ok(!(await conta('passe', { t: h1.get('passe') })).ok, 'passe serviu de login');
  const p2 = (await conta('passe', { t: t1.tok })).p; ok(p2, 'não criou passe'); ok(!(await conta('troca', { p: p2.replace('dc_100', 'dc_999') })).ok, 'aceitou passe adulterado'); skew += 305000; ok(!(await conta('troca', { p: p2 })).ok, 'aceitou passe vencido');
  ok((await entra('100', 'Ana', '?to=https://mal.x&v=javascript:1')).url.startsWith('https://pranchetafc-jogo.vercel.app/#login='), 'login do próprio Prancheta mudou');
  ok((await pede('/auth/discord/cb?code=1&state=inventado')).headers.get('location').includes('loginerro=expirou'), 'aceitou estado inventado');
  ok((await pede('/placar/soma', { method: 'POST', body: '{}' })).status === 200 && !(await env.ROOMS.O.rank).x, 'x'); ok(!/ok/.test(await (await pede('/placar/soma', { method: 'POST', body: '{}' })).text()), 'placar aberto para a internet');
  const tok = { Ana: t1.tok }; for (const [n, id] of [['Bia', '101'], ['Caio', '102']]) tok[n] = new URLSearchParams((await entra(id, n, '')).url.split('#')[1]).get('login');
  const C = new W.Contas({}, env); ok((await C.quem(tok.Bia)).uid === 'dc_101' && !(await C.quem('x.1.y')), 'quem() errado');
  // Prancheta antigo entra no total
  const rk = await env.ROOMS.O.rank; await rk.state.storage.put('u:dc_102', Object.assign(await rk.state.storage.get('u:dc_102'), { g: 4, w: 2 }));
  // salas dos jogos
  const irmao = path.join(__dirname, '../..'), J = [['guerra-de-clubes', 'guerra', S => { S.phase = 'final'; S.win = { pid: 'Bia', rank: ['Ana', 'Bia', 'Caio', 'Davi'].map(pid => ({ pid })) }; }, { Bia: 135, Ana: 75, Caio: 45 }],
    ['jogo-da-vida-boleiro', 'vida', S => { S.phase = 'final'; S.win = { pid: 'Ana', rank: [['Ana', 9], ['Bia', 5], ['Caio', 5], ['Davi', 1]].map(([pid, leg]) => ({ pid, leg })) }; }, { Ana: 90, Bia: 30, Caio: 30 }],
    ['jogo-comprado', 'comprado', S => { S.phase = 'fim'; S.win = { side: 'vendidos', rank: ['Ana', 'Bia', 'Caio', 'Davi'].map(pid => ({ pid, won: pid === 'Caio' })) }; }, { Caio: 70, Ana: 10, Bia: 10 }],
    ['brasileirao-imobiliario', 'bi', S => { S.phase = 'final'; S.settings.duo = true; S.win = { pid: 'Caio', rank: [['Caio', 1], ['Ana', 1], ['Bia', 0], ['Davi', 0]].map(([pid, team]) => ({ pid, team })) }; }, { Caio: 105, Ana: 105, Bia: 15 }],
    ['concentracao', 'conc', S => { S.phase = 'final'; S.win = { pid: 'Bia', team: null, rank: [['Ana', 9], ['Bia', 9], ['Caio', 2], ['Davi', 2]].map(([pid, pts]) => ({ pid, pts })) }; }, { Bia: 45, Ana: 25, Caio: 5 }],
    ['sintonia', 'sintonia', S => { S.phase = 'final'; S.settings.play = 'solo'; S.players.forEach((p, i) => { p.pts = [3, 8, 3, 0][i]; }); }, { Bia: 45, Ana: 15, Caio: 15 }],
    ['vestiario-em-chamas', 'vestiario', S => { S.phase = 'fim'; S.modo = 'duelo'; S.placar = [3, 6]; S.jogos = []; S.players.forEach((p, i) => { p.time = i % 2; }); }, { Bia: 35, Ana: 5, Caio: 5 }],
    ['kings-leilao', 'kings', S => { S.phase = 'keep'; S.history = [{ final: [2, 0, 1, 3] }]; }, { Caio: 135, Ana: 75, Bia: 45 }]];
  let feitos = 0; for (const [g, k, fim, quer] of J) {
    const f = path.join(irmao, g, 'server/worker.js'); if (!fs.existsSync(f)) continue; feitos++;
    const G = await abre(f), sala = await mk(G.Room, { CONTAS: { quem: t => C.quem(t), soma: d => C.soma(structuredClone(d)) } }), look = '1.1.1.1.1.1', cl = {};
    for (const n of ['Ana', 'Bia', 'Caio', 'Davi']) { const ws = cl[n] = (await sala.fetch({ url: B + '/room/ABCD', headers: { get: () => 'websocket' } })) && [...sala.socks].pop(); sala.onMsg(ws, { t: 'hello', pid: n, code: 'ABCD', tok: n === 'Caio' ? undefined : tok[n], create: n === 'Ana' ? { name: n, team: 'T' + n, look, modo: 'comprado' } : undefined }); sala.onMsg(ws, { t: 'in', q: [{ s: 1, a: { t: 'join', name: n, team: 'T' + n, look } }] }); }
    sala.onMsg(cl.Caio, { t: 'conta', tok: tok.Caio }); await fl(); ok(Object.keys(sala.uids).length === 3, g + ': contas ligadas ' + JSON.stringify(sala.uids));
    const S = sala.S, passo = async s => { skew += s * 1000; Object.keys(cl).forEach(n => { sala.last[n] = Date.now(); }); contaTick(); await fl(); }, contaTick = () => sala.tick();
    // começo: marca a hora; fim: soma uma vez só
    S.phase = 'papel?'; try { sala.tick(); } catch (e) { } ok(S.ct0, g + ': não marcou o começo'); fim(S); await passo(300); ok(S.ctP && S.ctP.p, g + ': não somou'); ok(JSON.stringify(Object.entries(S.ctP.p).sort()) === JSON.stringify(Object.entries(quer).sort()), g + ': pontos ' + JSON.stringify(S.ctP.p));
    ok(cl.Ana && !JSON.stringify(S).includes('dc_10'), g + ': identificador da conta foi para a tela'); const id = S.ctP.id; await passo(20); ok(S.ctP.id === id, g + ': somou de novo');
    // partida de 10 segundos não conta
    S.phase = 'outra'; S.ctP.p; try { sala.tick(); } catch (e) { } ok(!S.ctP, g + ': não limpou para a revanche'); try { sala.tick(); } catch (e) { } fim(S); await passo(10); ok(S.ctP && !Object.keys(S.ctP.p).length, g + ': contou partida relâmpago');
  }
  const l = await conta('ranking', { t: tok.Ana }); ok(l.ok && l.L.length === 3 && !JSON.stringify(l).includes('dc_'), 'placar: ' + JSON.stringify(l).slice(0, 300));
  if (feitos === J.length) { const de = n => l.L.find(x => x.nome.startsWith(n)).j; ok(de('Ana').guerra.t.join() === '75,1,0' && de('Ana').vida.m[l.mes].join() === '90,1,1' && de('Caio').comprado.t.join() === '70,1,1', 'totais'); ok(de('Caio').prancheta.t.join() === '180,4,2', 'histórico do Prancheta'); }
  // Sintonia em grupo: recorde, sem ponto; marca pior não troca
  const gp = rec => [['a', 'dc_100', 'Ana'], ['c', 'dc_101', 'Bia'], ['d', '', 'Davi']].map(([pid, uid, nome]) => ({ pid, uid, nome, rec, de: 8 })), antes = l.L.find(x => x.eu).j.sintonia;
  const g1 = await C.soma({ id: 'r1', jogo: 'sintonia', pl: gp(5) }), g2 = await C.soma({ id: 'r2', jogo: 'sintonia', pl: gp(3) }); ok(g1.p.a.novo && g1.p.a.r === 5 && !g2.p.a.novo && g2.p.a.b === 5 && !g1.p.d, 'recorde ' + JSON.stringify([g1, g2]));
  const js = (await conta('ranking', { t: tok.Ana })).L.find(x => x.eu).j.sintonia; ok(js.r.n === 5 && js.r.com.join() === 'Bia,Davi' && (!antes || js.t.join() === antes.t.join()), 'recorde guardado ' + JSON.stringify(js));
  // perfil do Kings: cada conta lê só o seu, e título de outro aparelho não some
  ok((await conta('perfil', { t: tok.Ana, k: 'kings' })).d === null && (await conta('perfil', { t: 'x', k: 'kings' })).err === 'login' && !(await conta('perfil', { t: tok.Ana, k: 'outro', d: {} })).ok, 'perfil vazio');
  await conta('perfil', { t: tok.Ana, k: 'kings', d: { team: 'A', titles: [{ k: '1', at: 1 }], seasons: [] } }); const pf = await conta('perfil', { t: tok.Ana, k: 'kings', d: { team: 'B', titles: [{ k: '2', at: 2 }] } }); ok(pf.d.team === 'B' && pf.d.titles.map(x => x.k).join() === '1,2', 'perfil ' + JSON.stringify(pf));
  ok((await conta('perfil', { t: tok.Bia, k: 'kings' })).d === null && !(await conta('perfil', { t: tok.Bia, k: 'kings', d: { x: 'a'.repeat(5e5) } })).ok, 'perfil de outra pessoa ou grande demais');
  // repetir a mesma partida não soma; a mesma conta em dois aparelhos conta uma vez
  const pl = [{ pid: 'a', uid: 'dc_100', pos: 1 }, { pid: 'b', uid: 'dc_100', pos: 2 }, { pid: 'c', uid: 'dc_101', pos: 3 }], x1 = await C.soma({ id: 'z', jogo: 'conc', pl }), x2 = await C.soma({ id: 'z', jogo: 'conc', pl }); ok(JSON.stringify(x1) === JSON.stringify(x2) && x1.p.a === 25 && !x1.p.b, 'repetição ' + JSON.stringify([x1, x2]));
  ok((await conta('ranking', { t: tok.Ana })).L.find(x => x.eu).j.conc.t.join() === [25, 1, 1].map((v, i) => v + ((l.L.find(x => x.eu).j.conc || { t: [0, 0, 0] }).t[i])).join(), 'somou duas vezes'); ok(!Object.keys((await C.soma({ id: 'y', jogo: 'conc', pl: pl.slice(0, 2) })).p).length, 'contou partida de uma pessoa só'); ok(!Object.keys((await C.soma({ id: 'w', jogo: 'nada', pl })).p).length, 'jogo inventado');
  // amigos: código, tirar e continuar fora depois de jogar de novo
  const b = await conta('ranking', { t: tok.Bia }), alvo = l.L.find(x => x.nome === 'Bia'); let z = await conta('ranking', { t: tok.Ana, op: 'tira', id: alvo.id }); ok(!z.L.some(x => x.nome === 'Bia'), 'não tirou');
  await C.soma({ id: 'q', jogo: 'conc', pl: pl.slice(1) }); ok(!(await conta('ranking', { t: tok.Ana })).L.some(x => x.nome === 'Bia'), 'voltou sozinha'); z = await conta('ranking', { t: tok.Ana, op: 'add', code: b.code }); ok(z.msg === 'ok' && z.L.some(x => x.nome === 'Bia'), 'não adicionou');
  ok((await conta('ranking', { t: tok.Ana, op: 'add', code: 'ZZZZZZ' })).msg === 'nf' && (await conta('ranking', { t: 'x' })).err === 'login', 'erros');
  console.log('ok: contas, passe e placar (' + feitos + ' jogos)'); process.exit(0);
})();
