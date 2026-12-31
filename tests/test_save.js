// salvar e continuar outro dia: a sala guarda clubes, elencos e pessoas, o relógio para e ninguém vira bot enquanto a turma está fora
const fs = require('fs'), os = require('os'), path = require('path'), { pathToFileURL } = require('url');
const ok = (c, m) => { if (!c) { console.error('ERRO: ' + m); process.exit(1); } };
let skew = 0; const real = Date.now; Date.now = () => real() + skew; const HORA = 36e5;
const R0 = global.Response; global.Response = class extends R0 { constructor(b, o) { if (o && o.status === 101) { super(null, { status: 200 }); this.webSocket = o.webSocket; } else super(b, o); } };
global.WebSocketPair = class { constructor() { const mk = () => { const L = {}; return { L, serializeAttachment(a) { this.att = a; }, deserializeAttachment() { return this.att; }, emit(k, e) { const r = this.room; if (r) k === 'close' ? r.webSocketClose(this) : r.webSocketMessage(this, e.data); }, send(d) { this.peer.emit('message', { data: d }); }, close() { if (this.fim) return; this.fim = 1; this.peer.emit('close', {}); } }; }; const a = mk(), b = mk(); a.peer = b; b.peer = a; this[0] = a; this[1] = b; } };
const disco = new Map(), storage = { async get(k) { return Array.isArray(k) ? new Map(k.filter(x => disco.has(x)).map(x => [x, disco.get(x)])) : disco.get(k); }, async put(k, v) { if (typeof k === 'object') Object.entries(k).forEach(([a, b]) => disco.set(a, b)); else disco.set(k, v); }, async setAlarm() { } };
const espera = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const f = path.join(os.tmpdir(), 'prancheta_save_' + process.pid + '.mjs'); fs.writeFileSync(f, fs.readFileSync(path.join(__dirname, '../server/worker.js'), 'utf8').replace(/^import .*cloudflare:workers.*$/m, 'class WorkerEntrypoint { constructor(c, e) { this.ctx = c; this.env = e; } }'));
  const { Room } = await import(pathToFileURL(f)); fs.unlinkSync(f);
  const abre = async () => { const r = new Room({ storage, blockConcurrencyWhile: fn => fn(), acceptWebSocket: w => { w.room = r; }, getWebSockets: () => [], setWebSocketAutoResponse() { }, getWebSocketAutoResponseTimestamp: () => null }, {}); await espera(20); return r; };
  const entra = async (room, pid, create) => { const res = await room.fetch({ url: 'https://x/room/ABCD', headers: new Map([['Upgrade', 'websocket']]) }), ws = res.webSocket; ws.seq = Date.now(); ws.act = a => ws.send(JSON.stringify({ t: 'in', q: [{ s: ++ws.seq, a }] })); ws.send(JSON.stringify({ t: 'hello', pid, code: 'ABCD', create: create ? { name: pid } : undefined })); return ws; };
  const foto = S => JSON.stringify([S.phase, S.season.n, S.season.step, S.w, S.managers.map(m => [m.pid, m.name, m.club, m.money, m.titles, m.pts, m.cpu, m.pres])]);
  let room = await abre(); const a = await entra(room, 'Ana', true), b = await entra(room, 'Bia');
  b.act({ t: 'join', name: 'Bia' }); for (let i = 0; i < 6; i++) a.act({ t: 'addbot' });
  a.act({ t: 'settings', v: { mode: 'career', seasons: 3, league: 'BRA1', pick: 'random', fast: true } }); a.act({ t: 'start' });
  let n = 0; while (!(room.S.season && room.S.season.n === 2 && room.S.phase === 'market') && n++ < 90000) { if (['budget', 'mktend', 'half', 'end', 'summary', 'sim'].includes(room.S.phase)) a.act({ t: 'next' }); else { skew += 700; room.last.Ana = room.last.Bia = Date.now(); room.tick(); } }
  let S = room.S; ok(S.season.n === 2 && S.phase === 'market', 'não chegou no mercado da 2ª temporada');
  ok(S.hist[0].ch && S.hist[0].ch.length >= 5 && S.hist[0].ch.some(c => c[0] === 'BRA1'), 'histórico sem os campeões');
  // 1) quem comanda a sala salva; a outra pessoa não consegue
  b.act({ t: 'pause' }); ok(!room.S.paused, 'convidada pausou a sala'); a.act({ t: 'pause' }); ok(room.S.paused, 'não pausou');
  const antes = foto(room.S), prazo = room.S.deadline || (room.S.mk && room.S.mk.deadline), t0 = room.S.paused.t; a.close(); b.close(); await espera(50); clearInterval(room.loop);
  // 2) cinco dias depois, com o servidor reiniciado
  skew += 5 * 24 * HORA; room = await abre(); ok(room.S && room.S.paused, 'a sala não voltou do disco'); ok(foto(room.S) === antes, 'algo mudou enquanto estava salva');
  const b2 = await entra(room, 'Bia'); room.since -= 60000; skew += 60000; room.last.Bia = Date.now(); room.awayCheck(Date.now()); for (let i = 0; i < 20; i++) room.tick();
  ok(room.S.paused && foto(room.S) === antes, 'andou sozinha com uma pessoa só'); ok(!Object.keys(room.S.away || {}).length, 'virou bot durante a pausa');
  b2.act({ t: 'cat', cat: null }); ok(foto(room.S) === antes, 'aceitou jogada com a sala parada');
  const a2 = await entra(room, 'Ana'); room.last.Ana = room.last.Bia = Date.now(); room.awayCheck(Date.now()); ok(room.S.hostPid === 'Ana', 'o comando não voltou'); ok(room.S.managers.length === 8, 'mudou a quantidade de pessoas');
  a2.act({ t: 'resume' }); ok(!room.S.paused, 'não continuou'); ok(foto(room.S) === antes, 'continuou diferente');
  const p2 = room.S.deadline || (room.S.mk && room.S.mk.deadline); if (prazo) ok(Math.abs((p2 - Date.now()) - (prazo - t0)) < 2000, 'o prazo não foi empurrado');
  // 3) todo mundo cai sem salvar: guarda sozinha e volta sozinha quando a turma chega
  room.S.managers[2].cpu = true; const meio = foto(room.S); a2.close(); b2.close(); skew += 20000; room.tick(); ok(room.S.paused && room.S.paused.auto, 'não salvou sozinha'); await espera(30);
  skew += 48 * HORA; room = await abre(); await entra(room, 'Ana'); room.last.Ana = Date.now(); room.awayCheck(Date.now()); ok(room.S.paused, 'voltou sem a Bia'); await entra(room, 'Bia'); room.awayCheck(Date.now());
  ok(!room.S.paused, 'não voltou com todo mundo'); ok(foto(room.S) === meio, 'voltou diferente'); ok(!Object.keys(room.S.away || {}).length, 'alguém ficou como bot');
  console.log('ok: salvou na temporada 2, voltou dias depois com os mesmos clubes, elencos, dinheiro e pessoas'); process.exit(0);
})();
