/* ================= Prancheta FC: regras e simulação =================
   Roda igual no servidor da sala (Cloudflare) e no aparelho (modo solo).
   Precisa de WORLD (data/world.json) carregado antes. Dinheiro em milhões de euros. */

/* ---------- utilidades e sorteio com semente (o servidor é quem sorteia) ---------- */
function rng(S) { // mulberry32 guardado no estado: mesma semente, mesmos sorteios
  let t = (S.rs = (S.rs + 0x6D2B79F5) | 0);
  t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}
function rint(S, a, b) { return a + Math.floor(rng(S) * (b - a + 1)); }
function pick(S, arr) { return arr[Math.floor(rng(S) * arr.length)]; }
function shuffle(S, arr) { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng(S) * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function wpick(S, items, w) { const tot = items.reduce((s, x) => s + w(x), 0); let r = rng(S) * tot; for (const x of items) { r -= w(x); if (r <= 0) return x; } return items[items.length - 1]; }
const r05 = x => Math.round(x * 2) / 2; // arredonda para 0,5 mi
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
function poisson(S, l) { const L = Math.exp(-l); let k = 0, p = 1; do { k++; p *= rng(S); } while (p > L && k < 12); return k - 1; }
function fmtM(x) { if (Math.abs(x) < 1 && x !== 0) return "€" + Math.round(x * 1000) + " mil"; x = Math.round(x * 10) / 10; if (Math.abs(x) >= 1000) return "€" + (x / 1000).toFixed(2).replace(".", ",") + " bi"; return "€" + String(x).replace(".", ",") + " mi"; }
function addLog(S, txt, kind) { S.log = (S.log || []).concat({ i: (S.logN = (S.logN || 0) + 1), t: txt, k: kind || "" }).slice(-80); }

/* ---------- mundo: ligas, clubes, jogadores ---------- */
const POS11 = ["GOL", "LD", "ZAG", "ZAG", "LE", "VOL", "MC", "MEI", "PE", "PD", "ATA"];
const POS_NAME = { GOL: "Goleiro", LD: "Lateral direito", ZAG: "Zagueiro", LE: "Lateral esquerdo", VOL: "Volante", MC: "Meio-campo", MEI: "Meia", PE: "Ponta esquerda", PD: "Ponta direita", ATA: "Centroavante" };
const MARKET_POS = ["GOL", "ZAG", "ZAG2", "LD", "LE", "VOL", "MC", "MEI", "PE", "PD", "ATA"];
const FAST_POS = ["GOL", "ZAG", "MC", "MEI", "PE", "ATA"];
const W = { L: {}, C: {}, P: {}, byClub: {}, byLeague: {}, countryLeagues: {}, uf: {}, ready: false };
function jogRow(r) { const [id, n, c, pos, age, nat, o, pot, v, fc, foot, dob, ph, tt, p2] = r; return { id, n, c, pos, age, nat, o, pot, v: v / 1e6, fc, foot, ph, tt: tt && Object.keys(tt).length ? tt : null, p2: p2 ? p2.split(" ") : null }; }
/* Carreira que começou antes da virada para 2027: cada clube fica na divisão em que estava e ninguém sai do elenco.
   As mudanças entram no estado da sala do mesmo jeito que acesso, queda e transferência (S.w.lg e S.w.mv). */
const EPOCA = 27;
function epoca(S) {
  const w = S && S.w; if (!w || w.ep === EPOCA) return; w.ep = EPOCA;
  if (!W.antes || !S.season) return; w.lg = w.lg || {}; w.mv = w.mv || {};
  Object.entries(W.antes.lg).forEach(([c, lg]) => { if (!w.lg[c]) w.lg[c] = lg; });
  Object.entries(W.antes.c).forEach(([p, c]) => [+p, REGEN + +p].forEach(k => { if (w.mv[k] == null) w.mv[k] = c; })); // o segundo é o garoto que sobe quando o jogador se aposenta
  w.rev = (w.rev || 0) + 1;
}
function initWorld(world) {
  if (W.ready) return W;
  W.uf = world.uf || {}; // estado dos clubes do Brasil (grupos da Série D)
  // como era antes da virada para 2027, só para carreiras que já tinham começado. W.V = quem saiu do jogo desde então
  W.antes = world.antes || null; W.V = {}; if (W.antes) W.antes.saiu.forEach(r => { W.V[r[0]] = jogRow(r); });
  world.leagues.forEach(([id, name, country, conf, tier, cup]) => { W.L[id] = { id, name, country, conf, tier, cup }; W.byLeague[id] = []; (W.countryLeagues[country] = W.countryLeagues[country] || []).push(id); });
  world.clubs.forEach(([id, name, lg, col]) => { if (!W.L[lg]) return; W.C[id] = { id, name, lg, col: col && col.length ? col : null, short: shortName(name) }; W.byLeague[lg].push(id); W.byClub[id] = []; });
  world.players.forEach(r => { if (!W.C[r[2]]) return; W.P[r[0]] = jogRow(r); W.byClub[r[2]].push(r[0]); });
  Object.values(W.countryLeagues).forEach(a => a.sort((x, y) => W.L[x].tier - W.L[y].tier));
  W.ready = true; return W;
}
function shortName(n) {
  return n.replace(/^(Football Club|FC|AFC|CF|SC|SL|AC|AS|SS|SSC|US|RC|CA|CR|SE|EC|CD|UD|SD|RCD|VfL|VfB|TSG|SV|FK|NK|HNK|GNK|KRC|KAA|KV|RSC|PSV|AZ|SK|IF|BK|AIK)\s+/i, "").replace(/\s+(FC|CF|SC|AFC|F\.C\.|BK|IF|FK)$/i, "").slice(0, 22);
}
function isGK(pos) { return pos === "GOL"; }
// jogador como está nesta sala: clube atual e evolução a cada temporada da carreira (função pura da semente,
// assim ninguém precisa guardar 25 mil jogadores no estado da sala)
const REGEN = 900000000;
function hrand(a, b, c) { let h = hash(a + ":" + b + ":" + c); h ^= h >>> 13; h = Math.imul(h, 0x5bd1e995); h ^= h >>> 15; return ((h >>> 0) % 100000) / 100000; }
// potencial de quem tem até 25 anos, no mundo todo: a temporada boa ou ruim sai da semente e aparece aos poucos, mês a mês.
// S.w.mo = meses já jogados na temporada; S.w.pv = temporada em que isso começou a valer nesta sala (salas antigas não mudam o passado)
function worldPot(S, b) {
  if (S.w.pv == null || b.y0 != null || b.age > 25) return 0; const N = S.w.n || 0, mo = S.w.mo || 0; let t = 0;
  for (let k = S.w.pv; k <= N && b.age + k <= 25; k++) { const r = hrand(S.w.seed || 1, b.id, "p" + k), y = r < 0.06 ? -2 : r < 0.2 ? -1 : r < 0.55 ? 0 : r < 0.8 ? 1 : r < 0.94 ? 2 : 3; t += k < N ? y : Math.trunc(y * mo / 8); }
  return t;
}
// quanto o over já mudou nesta temporada: anda um pouco por mês até o valor da temporada seguinte
function monthO(S, b, e) {
  const mo = S.w.mo || 0; return (mo ? Math.round((e.next - e.o) * mo / 9) : 0) + ((S.w.bplus && S.w.bplus[b.id]) || 0);
}
// para mostrar na carta: evolução na temporada em andamento ou, no mercado do começo, desde a temporada passada
function evoOf(S, id) {
  const b = W.P[id] || (S.w.youth && S.w.youth[id]) || W.V[id], p = b && pl(S, id), n = S.w.n || 0; if (!p) return 0;
  return S.w.mo ? p.o - evolve(S, b, n).o : n && (b.y0 == null || n > b.y0) ? p.o - evolve(S, b, n - 1).o : 0;
}
const OVR_MAX = 99; // teto de over e de potencial
function evolve(S, b, n) {
  let o = b.o, pot = Math.min(OVR_MAX, b.pot + ((S.w.potb && S.w.potb[b.id]) || 0) + worldPot(S, b)), age = b.age, ret = 0;
  if (b.y0 != null) n -= b.y0; // garoto da base: evolui a partir da temporada em que subiu
  // com a temporada em andamento, calcula também o over da próxima (next), numa volta só
  const at = Math.max(0, n), end = S.w.mo ? at + 1 : at; let now = at ? null : { o, pot, age, ret };
  for (let k = 1; k <= end; k++) {
    age++; const r = hrand(S.w.seed || 1, b.id, k);
    let d;
    if (age <= 21) d = 2 + Math.floor(r * 5); else if (age <= 24) d = Math.floor(r * 5); else if (age <= 28) d = Math.floor(r * 4) - 1;
    else if (age <= 30) d = Math.floor(r * 4) - 2; else if (age <= 32) d = -Math.floor(r * 4); else d = -1 - Math.floor(r * 5);
    if (d > 0) d = Math.min(d, Math.max(0, pot - o)); o = clamp(o + d, 40, OVR_MAX); if (o > pot) pot = o;
    if (!ret && age >= 35 && hrand(S.w.seed || 1, b.id, "r" + k) < 0.3 * (age - 34)) ret = k;
    if (k === at) now = { o, pot, age, ret };
  }
  now.next = o; return now;
}
function pl(S, id) {
  const C = cache(S), memo = C.pl || (C.pl = {});
  if (memo[id] !== undefined) return memo[id];
  let b = W.P[id] || (S.w.youth && S.w.youth[id]) || W.V[id], p, rgo = null, regIni = 0, e;
  if (!b && id >= REGEN) { // garoto da base que subiu no lugar de quem se aposentou
    const old = W.P[id - REGEN] || W.V[id - REGEN]; if (!old) return (memo[id] = null);
    const e = evolve(S, old, S.w.n || 0); if (!e.ret) return (memo[id] = null);
    const r = hrand(S.w.seed || 1, id, "g"), lv = clubLevel(S, old.c);
    const yrs = (S.w.n || 0) - e.ret; regIni = e.ret; const age = 18 + yrs;
    const o0 = Math.round(lv - 14 + r * 8), pot = Math.round(lv - 2 + r * 10);
    const o = Math.min(pot, o0 + yrs * 3); rgo = Math.round((Math.min(pot, o0 + yrs * 3 + 3) - o) * (S.w.mo || 0) / 9);
    b = { id, n: regenName(old, r), c: old.c, pos: old.pos, age, nat: old.nat, o, pot: Math.max(o, pot), v: valueFor(o, age), fc: 0, foot: old.foot, regen: 1 };
    p = b;
  } else if (!b) return (memo[id] = null);
  else {
    const n = S.w.n || 0; e = evolve(S, b, n);
    if (n) { p = Object.assign({}, b, { o: e.o, pot: Math.max(e.o, e.pot), age: e.age, v: r05(Math.max(0.05, b.v * Math.exp(0.13 * (e.o - b.o)) * ageMul(e.age) / ageMul(b.age)) * 10) / 10, ret: e.ret }); }
    else { const pot = Math.max(b.o, e.pot); p = pot === b.pot ? b : Object.assign({}, b, { pot }); }
  }
  const c = S.w.mv && S.w.mv[id] != null ? S.w.mv[id] : b.c;
  if (c !== p.c) p = Object.assign({}, p, { c });
  if (S.w.retired && S.w.retired[id] && !p.ret) p = Object.assign({}, p, { ret: 1 });
  else if (p.ret && S.w.keep && S.w.keep[id]) p = Object.assign({}, p, { ret: 0 });
  // evolução dentro da temporada, para o mundo inteiro (sala antiga no meio da temporada: vale o que estava guardado até virar o mês)
  const bo = rgo != null ? rgo + ((S.w.bplus && S.w.bplus[id]) || 0) : S.w.mo == null && S.w.boost && S.w.boost[id] != null ? S.w.boost[id] : monthO(S, b, e);
  if (bo) { const o = clamp(p.o + bo, 40, OVR_MAX); p = Object.assign({}, p, { o, pot: Math.max(p.pot, o), v: r05(Math.max(0.05, p.v * Math.exp(0.13 * (o - p.o))) * 10) / 10 }); }
  const tg = S.w.tit && titJogo(S, id, b, regIni); if (tg) { const tt = Object.assign({}, p.tt); for (const k in tg) tt[k] = (tt[k] || 0) + tg[k]; p = Object.assign({}, p, { tt, tg }); }
  return (memo[id] = p);
}
function ageMul(a) { return a <= 21 ? 1.25 : a <= 24 ? 1.15 : a <= 28 ? 1 : a <= 30 ? 0.8 : a <= 32 ? 0.55 : 0.3; }
function valueFor(o, age) { return Math.round(Math.max(0.05, 0.9 * Math.exp((o - 70) * 0.16)) * ageMul(age) * 10) / 10; }
const RG_FIRST = ["Lucas", "Mateo", "Noah", "Leo", "Enzo", "Rafael", "Theo", "Davi", "Luca", "Adam", "Ethan", "Hugo", "Iker", "Jonas", "Kai", "Malik", "Nico", "Oscar", "Pablo", "Samuel", "Tiago", "Yusuf", "Arthur", "Bruno", "Diego", "Emil", "Gabriel", "Ian", "Joel", "Marco"];
function regenName(old, r) { const last = old.n.split(" ").slice(-1)[0]; return RG_FIRST[Math.floor(r * RG_FIRST.length)] + " " + last + " Jr."; }
function clubLevel(S, cid) { const ids = W.byClub[cid] || []; const os = ids.map(id => W.P[id].o).sort((a, b) => b - a).slice(0, 14); return os.length ? os.reduce((s, x) => s + x, 0) / os.length : 60; }
function clubOf(S, id) { return W.C[id] || null; }
function leagueOf(S, cid) { const lg = S.w.lg && S.w.lg[cid]; return lg || (W.C[cid] && W.C[cid].lg); }

/* ---------- elencos e força do time ---------- */
const CACHE = new Map();
function cache(S) {
  const key = S.uid; let c = CACHE.get(key);
  if (!c || c.wrev !== S.w.rev) { c = { wrev: S.w.rev, ros: {}, xi: {} }; CACHE.set(key, c); if (CACHE.size > 40) CACHE.delete(CACHE.keys().next().value); }
  return c;
}
function roster(S, cid) {
  const C = cache(S); if (C.ros[cid]) return C.ros[cid];
  if (!C.inv) { // quem mudou de clube nesta sala
    C.inv = {}; C.out = {};
    Object.entries(S.w.mv || {}).forEach(([pid, c]) => { pid = +pid; const b = W.P[pid] || W.P[pid - REGEN]; const home = pid >= REGEN ? (b && b.c) : b && b.c; if (home != null && home !== c) (C.out[home] = C.out[home] || new Set()).add(pid); (C.inv[c] = C.inv[c] || []).push(pid); });
  }
  const out = [];
  (W.byClub[cid] || []).forEach(id => {
    if (C.out[cid] && C.out[cid].has(id)) return;
    const p = pl(S, id); if (!p) return;
    if (p.ret) { const rg = REGEN + id; if (!(C.out[cid] && C.out[cid].has(rg)) && pl(S, rg)) out.push(rg); return; }
    out.push(id);
  });
  (C.inv[cid] || []).forEach(id => { if (out.includes(id)) return; const p = pl(S, id); if (!p) return; if (p.ret) return; out.push(id); });
  return (C.ros[cid] = out);
}
// quanto um jogador rende fora da posição dele
const ADJ = {
  GOL: {}, ZAG: { VOL: 4, LD: 5, LE: 5 }, LD: { LE: 3, ZAG: 5, PD: 5, VOL: 7 }, LE: { LD: 3, ZAG: 5, PE: 5, VOL: 7 },
  VOL: { MC: 2, ZAG: 4, MEI: 6 }, MC: { VOL: 2, MEI: 2, PE: 6, PD: 6 }, MEI: { MC: 2, PE: 3, PD: 3, ATA: 4, VOL: 6 },
  PE: { PD: 2, MEI: 3, ATA: 3, LE: 6 }, PD: { PE: 2, MEI: 3, ATA: 3, LD: 6 }, ATA: { PE: 3, PD: 3, MEI: 4 }
};
// posição secundária (p2, do EA FC): perde só 1 ponto. As outras seguem a tabela acima
const joga = (p, slot) => p.pos === slot || !!(p.p2 && p.p2.includes(slot));
function fitOvr(p, slot) { if (p.pos === slot) return p.o; if (p.p2 && p.p2.includes(slot)) return p.o - 1; if (slot === "GOL" || p.pos === "GOL") return p.o - 30; const a = ADJ[slot][p.pos]; return p.o - (a != null ? a : 9); }
const FILL_ORDER = [0, 2, 3, 1, 4, 10, 5, 6, 7, 8, 9];
function bestXI(S, cid) {
  const C = cache(S); if (C.xi[cid]) return C.xi[cid];
  const ids = roster(S, cid), se = S.season, inj = se && se.inj, st = se ? se.step || 0 : 0;
  const ps = ids.map(id => pl(S, id)).filter(p => p && !(inj && inj[p.id] && inj[p.id][0] > st));
  const used = new Set(), xi = new Array(11).fill(null);
  // 1º quem joga na posição de origem, 2º posições parecidas, 3º qualquer um (assim o centroavante não vira zagueiro)
  [p => 0, p => 5, p => 99].forEach((lim, pass) => FILL_ORDER.forEach(si => {
    if (xi[si]) return; const slot = POS11[si]; let best = null, bv = -1e9;
    ps.forEach(p => { if (used.has(p.id)) return; const pen = p.o - fitOvr(p, slot); if (pass === 0 ? p.pos !== slot : pen > lim()) return; const v = fitOvr(p, slot) + p.o * 0.001; if (v > bv) { bv = v; best = p; } });
    if (best) { used.add(best.id); xi[si] = best.id; }
  }));
  if (xi[2] && xi[3]) { const a = pl(S, xi[2]), b = pl(S, xi[3]); if (b.v > a.v) { xi[2] = b.id; xi[3] = a.id; } }
  const bench = ps.filter(p => !used.has(p.id)).sort((a, b) => b.o - a.o).map(p => p.id);
  return (C.xi[cid] = { xi, bench });
}
/* ---------- prancheta: formação, estilo, titulares e capitão (só dos clubes da sala) ---------- */
const FORM = {
  "433": ["GOL", "LD", "ZAG", "ZAG", "LE", "VOL", "MC", "MEI", "PE", "PD", "ATA"],
  "442": ["GOL", "LD", "ZAG", "ZAG", "LE", "VOL", "MC", "PE", "PD", "ATA", "ATA"],
  "4231": ["GOL", "LD", "ZAG", "ZAG", "LE", "VOL", "VOL", "MEI", "PE", "PD", "ATA"],
  "352": ["GOL", "ZAG", "ZAG", "ZAG", "LD", "LE", "VOL", "MC", "MEI", "ATA", "ATA"],
  "532": ["GOL", "LD", "ZAG", "ZAG", "ZAG", "LE", "VOL", "MC", "MEI", "ATA", "ATA"],
  "4141": ["GOL", "LD", "ZAG", "ZAG", "LE", "VOL", "MC", "MC", "PE", "PD", "ATA"],
  "4312": ["GOL", "LD", "ZAG", "ZAG", "LE", "VOL", "MC", "MC", "MEI", "ATA", "ATA"],
  "343": ["GOL", "ZAG", "ZAG", "ZAG", "LD", "LE", "VOL", "MC", "PE", "PD", "ATA"],
  "424": ["GOL", "LD", "ZAG", "ZAG", "LE", "VOL", "MC", "PE", "PD", "ATA", "ATA"],
  "541": ["GOL", "LD", "ZAG", "ZAG", "ZAG", "LE", "VOL", "MC", "PE", "PD", "ATA"]
};
// jeito da formação: [gols a mais, gols sofridos a menos]. O que ganha de um lado perde do outro; as cinco primeiras são neutras
const FORM_FX = { "4141": [-0.02, 0.02], "343": [0.03, -0.03], "424": [0.05, -0.05], "541": [-0.05, 0.05] };
const formFx = t => (t && FORM_FX[t.f]) || [0, 0];
const STY = { eq: ["Equilibrado", 0, 0], pressao: ["Pressão alta", 0.08, -0.06], contra: ["Contra-ataque", -0.03, 0.05], posse: ["Posse de bola", 0.04, 0.02], retranca: ["Retranca", -0.1, 0.12] };
const STY_BEATS = { contra: "pressao", pressao: "posse", posse: "retranca", retranca: "contra" };
function tacOf(S, cid) { const m = (S.managers || []).find(x => x.club === cid); return m && m.tac ? m.tac : null; }
const TAC0 = { f: "433", st: "eq", xi: null, cap: null }; // quem está na sala e ainda não abriu a prancheta
function teamXI(S, cid) {
  const t = tacOf(S, cid) || ((S.managers || []).some(m => m.club === cid) ? TAC0 : null); if (!t) { const b = bestXI(S, cid); return { xi: b.xi, bench: b.bench, slots: POS11 }; }
  const C = cache(S), key = "t" + cid + ":" + t.f + ":" + (t.xi || []).join(","); if (C.xi[key]) return C.xi[key];
  const slots = FORM[t.f] || POS11, se = S.season, inj = se && se.inj, st = se ? se.step || 0 : 0;
  const ros = roster(S, cid), ok = id => ros.includes(id) && !(inj && inj[id] && inj[id][0] > st);
  const ps = ros.map(id => pl(S, id)).filter(p => p && ok(p.id)); const used = new Set(), xi = new Array(11).fill(null);
  (t.xi || []).forEach((id, k) => { if (id && k < 11 && ok(id) && !used.has(id)) { xi[k] = id; used.add(id); } });
  // escalação automática: casa jogador e posição pelo melhor rendimento (o garoto da base não toma a vaga do craque)
  const pairs = []; slots.forEach((slot, si) => { if (xi[si]) return; ps.forEach(p => { if (!used.has(p.id)) pairs.push([fitOvr(p, slot) + (p.pos === slot ? 0.5 : 0), si, p.id]); }); });
  pairs.sort((a, b) => b[0] - a[0]); pairs.forEach(([v, si, id]) => { if (xi[si] || used.has(id)) return; xi[si] = id; used.add(id); });
  const bench = ps.filter(p => !used.has(p.id)).sort((a, b) => b.o - a.o).map(p => p.id);
  return (C.xi[key] = { xi, bench, slots });
}
function teamStr(S, cid) {
  const { xi, bench, slots } = teamXI(S, cid), t = tacOf(S, cid);
  let s = 0, n = 0; xi.forEach((id, i) => { if (!id) { s += 40; n++; return; } s += fitOvr(pl(S, id), slots[i]); n++; });
  if (t && t.cap && xi.includes(t.cap)) s += 11; // capitão em campo: +1 de média
  const xa = s / Math.max(1, n);
  const b = bench.slice(0, 7).map(id => pl(S, id)).filter(Boolean).map(p => p.o); const ba = b.length ? b.reduce((x, y) => x + y, 0) / b.length : xa - 12;
  return xa * 0.9 + Math.min(ba, xa) * 0.1;
}
function squadValue(S, cid) { return roster(S, cid).reduce((s, id) => s + (pl(S, id) || { v: 0 }).v, 0); }

/* ---------- partida rápida (modelo de Poisson pela força dos times) ---------- */
const TRAIN = { none: ["Sem foco", 0, 0], atk: ["Finalização", 0.05, 0], def: ["Defesa", 0, 0.05], fis: ["Físico", 0.02, 0.02], jov: ["Jovens da base", 0, 0] };
function trainOf(S, cid) { const m = (S.managers || []).find(x => x.club === cid); if (S.lv && m) { const t = LV_TREINO[m.train]; return t ? [t[0], t[2], t[3]] : TRAIN.none; } return TRAIN[(m && m.train) || "none"] || TRAIN.none; }
function matchLam(S, h, a, o) {
  o = o || {}; const sh = o.sh != null ? o.sh : SEASON_STR(S, h), sa = o.sa != null ? o.sa : SEASON_STR(S, a);
  const ph = o.noSus ? 0 : susPen(S, h), pa = o.noSus ? 0 : susPen(S, a);
  const d = sh - ph - (sa - pa), home = o.neutral ? 0 : 0.13 + 0.012 * ncNv(S, h, "est");
  const th = tacOf(S, h), ta = tacOf(S, a), sth = o.sth || (th && th.st) || "eq", sta = o.sta || (ta && ta.st) || "eq";
  const Sh = STY[sth] || STY.eq, Sa = STY[sta] || STY.eq, Th = trainOf(S, h), Ta = trainOf(S, a), Fh = formFx(o.fh ? { f: o.fh } : th), Fa = formFx(o.fa ? { f: o.fa } : ta);
  const bh = STY_BEATS[sth] === sta ? 0.07 : 0, ba = STY_BEATS[sta] === sth ? 0.07 : 0;
  const [xh, yh] = ncSetor(S, h), [xa, ya] = ncSetor(S, a); // estruturas do clube novo: gols a mais e gols sofridos a menos
  const lh = clamp(1.28 * Math.exp(0.085 * d / 2 + home + Sh[1] - Sa[2] + bh + Th[1] - Ta[2] + xh - ya + Fh[0] - Fa[1]), 0.15, 5.5), la = clamp(1.28 * Math.exp(-0.085 * d / 2 - (o.neutral ? 0 : 0.07) + Sa[1] - Sh[2] + ba + Ta[1] - Th[2] + xa - yh + Fa[0] - Fh[1]), 0.15, 5.5);
  return [lh, la];
}
// jogo decisivo empatado: prorrogação e, se continuar igual, pênaltis. agg = gols do jogo de ida [mandante, visitante]
function penaltis(S, d) {
  const ph = rng(S) < 0.5 + clamp(d, -10, 10) * 0.01; let pens = ph ? [5, rint(S, 2, 4)] : [rint(S, 2, 4), 5]; if (rng(S) < 0.25) pens = ph ? [rint(S, 6, 8), 0] : [0, 0]; if (pens[1] === 0 && pens[0] > 5) pens[1] = pens[0] - 1; if (pens[0] === 0) { pens[1] = rint(S, 6, 8); pens[0] = pens[1] - 1; }
  return pens;
}
function extraTime(S, gh, ga, lh, la, d, agg) {
  let pens = null; gh += poisson(S, lh / 3); ga += poisson(S, la / 3);
  const th = gh + (agg ? agg[0] : 0), ta = ga + (agg ? agg[1] : 0);
  if (th === ta) pens = penaltis(S, d);
  return [gh, ga, pens];
}
function playMatch(S, h, a, o) {
  o = o || {}; const [lh, la] = matchLam(S, h, a, o), d = (Math.log(lh) - Math.log(la)) / 0.085;
  let gh = poisson(S, lh), ga = poisson(S, la), et = false, pens = null;
  if (o.ko && (o.agg ? gh + o.agg[0] === ga + o.agg[1] : gh === ga)) [gh, ga, pens] = extraTime(S, gh, ga, lh, la, d, o.agg), et = true;
  const r = { h, a, gh, ga }; if (et) r.et = 1; if (pens) r.p = pens;
  [h, a].forEach((cid, k) => { if (!HUMAN(S, cid) || !S.season) return; if (rng(S) < 0.025) { const { xi } = teamXI(S, cid); const id = pick(S, xi.filter(Boolean)); if (id) { const se = S.season; se.sus = se.sus || {}; se.sus[id] = 1; (r.red = r.red || []).push([k ? "a" : "h", id]); se.news = se.news || []; const mi = S.managers.findIndex(m => m.club === cid); se.news.push({ m: se.step || 0, mi, pid: id, k: "sus", t: `${pl(S, id).n} foi expulso e desfalca o próximo jogo.` }); } } });
  scorers(S, h, gh, r, "sh"); scorers(S, a, ga, r, "sa");
  return r;
}
const GW = { GOL: 0, ZAG: 0.35, LD: 0.45, LE: 0.45, VOL: 0.6, MC: 1.1, MEI: 2.2, PE: 2.6, PD: 2.6, ATA: 4.6 };
function scorers(S, cid, n, r, key) {
  if (!n) return; const ST = S.season && S.season.goals; if (!ST) return;
  const { xi } = bestXI(S, cid); const ps = xi.filter(Boolean).map(id => pl(S, id));
  const list = [];
  for (let i = 0; i < n; i++) { const p = wpick(S, ps, x => GW[x.pos] * Math.pow(Math.max(40, x.o) / 70, 4)); ST[p.id] = (ST[p.id] || 0) + 1; list.push(p.id); }
  if (key === "x" || (S.managers && S.managers.some(m => m.club === cid))) r[key] = list; // "x" = jogo ao vivo: mostra o autor mesmo de clube sem presidente
}
// expulso no jogo anterior: desfalca só o próximo jogo
function susPen(S, cid) {
  const se = S.season; if (!se || !se.sus || !HUMAN(S, cid)) return 0;
  const { xi, bench } = teamXI(S, cid); const out = xi.filter(id => id && se.sus[id]); if (!out.length) return 0;
  let pen = 0; out.forEach(id => { const p = pl(S, id), sub = bench[0] ? pl(S, bench[0]) : null; pen += Math.max(0, p.o - (sub ? sub.o - 3 : 55)) / 11; delete se.sus[id]; });
  return pen;
}
function winnerOf(r) { if (r.p) return r.p[0] > r.p[1] ? r.h : r.a; return r.gh > r.ga ? r.h : r.ga > r.gh ? r.a : null; }
function SEASON_STR(S, cid) { const se = S.season; if (se && se.str && se.str[cid] != null) return se.str[cid] + (se.form ? se.form[cid] || 0 : 0) - (penOf(S, cid)) + modOf(S, cid); return teamStr(S, cid); }
function penOf(S, cid) { const m = (S.managers || []).find(m => m.club === cid); return m && m.pen ? m.pen : 0; }

/* ================= TEMPORADA: ligas, copas, continentais ================= */
function lrng(seed) { let s = seed | 0; return () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), s | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function hash(str) { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h | 0; }
function lshuffle(r, a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
// turno e returno pelo método do círculo: rounds[i] = [[casa, fora], ...]
function roundRobin(teams, double, r) {
  const t = lshuffle(r, teams); if (t.length % 2) t.push(null);
  const n = t.length, rounds = [];
  for (let k = 0; k < n - 1; k++) {
    const rd = [];
    for (let i = 0; i < n / 2; i++) { const a = t[i], b = t[n - 1 - i]; if (a != null && b != null) rd.push(k % 2 ? [b, a] : [a, b]); }
    rounds.push(rd); t.splice(1, 0, t.pop());
  }
  return double ? rounds.concat(rounds.map(rd => rd.map(([a, b]) => [b, a]))) : rounds;
}
function emptyRow(cid) { return [cid, 0, 0, 0, 0, 0, 0]; } // clube, J, V, E, D, GP, GC
function pts(r) { return r[2] * 3 + r[3]; }
// o 8º número só existe na Série D: até que fase do mata-mata o clube foi. Vale mais que os pontos dos grupos
function sortTable(rows) { return rows.slice().sort((a, b) => (b[7] || 0) - (a[7] || 0) || pts(b) - pts(a) || (b[5] - b[6]) - (a[5] - a[6]) || b[5] - a[5] || a[0] - b[0]); }
function addRes(tab, res) {
  const h = tab.find(x => x[0] === res.h), a = tab.find(x => x[0] === res.a);
  h[1]++; a[1]++; h[5] += res.gh; h[6] += res.ga; a[5] += res.ga; a[6] += res.gh;
  if (res.gh > res.ga) { h[2]++; a[4]++; } else if (res.gh < res.ga) { a[2]++; h[4]++; } else { h[3]++; a[3]++; }
}
const HUMAN = (S, cid) => (S.managers || []).some(m => m.club === cid);
function logFx(S, comp, label, res) {
  const se = S.season; se.fx = se.fx || {};
  [res.h, res.a].forEach(cid => { if (!HUMAN(S, cid)) return; (se.fx[cid] = se.fx[cid] || []).push(Object.assign({ c: comp, r: label, m: se.step || 0 }, res)); });
}
function reach(S, cid, comp, label, rank) {
  if (!HUMAN(S, cid)) return; const R = (S.season.reach = S.season.reach || {}); R[cid] = R[cid] || {};
  if (!R[cid][comp] || R[cid][comp][1] < rank) R[cid][comp] = [label, rank];
}
function tieWinner(a, b, res) {
  const [r1, r2] = res; if (!r2) return winnerOf(r1);
  const ta = r1.gh + r2.ga, tb = r1.ga + r2.gh; return ta > tb ? a : tb > ta ? b : (r2.p ? (r2.p[0] > r2.p[1] ? b : a) : a);
}
// mata-mata de ida e volta (ou jogo único)
function tie(S, comp, label, a, b, legs, neutral, rank) {
  let res = [], w;
  if (legs === 2) {
    const r1 = playMatch(S, a, b, {}); const r2 = playMatch(S, b, a, { ko: true, agg: [r1.ga, r1.gh] });
    res = [r1, r2]; w = tieWinner(a, b, res);
  } else { const r1 = playMatch(S, a, b, { ko: true, neutral }); res = [r1]; w = winnerOf(r1); }
  res.forEach(r => logFx(S, comp, label, r));
  [a, b].forEach(c => reach(S, c, comp, label, rank));
  return { a, b, r: res, w };
}
const KO_LABEL = n => ({ 2: "Final", 4: "Semifinal", 8: "Quartas", 16: "Oitavas", 32: "16 avos", 64: "32 avos", 128: "64 avos" }[n] || `Fase de ${n}`);
const RANK = { "Fase de liga": 1, "Fase de grupos": 1, "Playoff": 2, "1ª fase": 0.2, "2ª fase": 0.4, "3ª fase": 0.6, "4ª fase": 0.8, "64 avos": 1, "32 avos": 2, "16 avos": 3, "Oitavas": 4, "Quartas": 5, "Semifinal": 6, "Final": 7, "Campeão": 8 };

// ---- quem joga as competições continentais ----
const UEFA_Q = [ // país: [Champions, Europa League, Conference]
  ["Inglaterra", 5, 2, 1], ["Espanha", 5, 2, 1], ["Itália", 4, 2, 1], ["Alemanha", 4, 2, 1], ["França", 3, 2, 1], ["Portugal", 2, 2, 1], ["Holanda", 2, 2, 1],
  ["Bélgica", 1, 2, 1], ["Turquia", 1, 2, 1], ["Rep. Tcheca", 1, 1, 2], ["Escócia", 1, 1, 2], ["Áustria", 1, 1, 2], ["Suíça", 1, 1, 2], ["Noruega", 1, 1, 2],
  ["Dinamarca", 1, 1, 2], ["Grécia", 1, 1, 2], ["Ucrânia", 1, 1, 1], ["Sérvia", 1, 1, 1], ["Croácia", 0, 1, 1], ["Polônia", 0, 1, 2], ["Suécia", 0, 1, 1],
  ["Romênia", 0, 1, 2], ["Israel", 0, 1, 1], ["Chipre", 0, 1, 1], ["Bulgária", 0, 1, 1], ["Hungria", 0, 1, 1], ["Eslováquia", 0, 1, 1], ["Irlanda", 0, 0, 1]];
const CONMEBOL_Q = [["Brasil", 6, 6], ["Argentina", 5, 6], ["Colômbia", 3, 3], ["Equador", 3, 3], ["Uruguai", 3, 3], ["Chile", 3, 3], ["Paraguai", 3, 3], ["Peru", 2, 2], ["Bolívia", 2, 2], ["Venezuela", 2, 1]];
const CONCACAF_Q = [["Estados Unidos", 8], ["México", 8]];
const AFC_Q = [["Arábia Saudita", 4, "O"], ["Catar", 3, "O"], ["Emirados Árabes", 3, "O"], ["Índia", 2, "O"], ["Japão", 4, "L"], ["Coreia do Sul", 3, "L"], ["China", 3, "L"], ["Austrália", 2, "L"]];
// ordem de cada liga "na temporada passada": na 1ª temporada pela força do elenco, depois pela tabela final
function lastOrder(S, lg) {
  const prev = S.w.order && S.w.order[lg]; const clubs = leagueClubs(S, lg);
  if (prev) { const ok = prev.filter(c => clubs.includes(c)); const rest = clubs.filter(c => !ok.includes(c)).sort((a, b) => SEASON_STR(S, b) - SEASON_STR(S, a)); return ok.concat(rest); }
  return clubs.slice().sort((a, b) => SEASON_STR(S, b) - SEASON_STR(S, a));
}
function leagueClubs(S, lg) { // clubes da liga nesta temporada (acesso e rebaixamento mexem)
  if (S.w.lg) { const out = []; Object.values(W.C).forEach(c => { if ((S.w.lg[c.id] || c.lg) === lg) out.push(c.id); }); return out; }
  return W.byLeague[lg].slice();
}
function leagueClubsLg(S, c) { return (S.w.lg && S.w.lg[c]) || (W.C[c] && W.C[c].lg); }
function topLeague(country) { return (W.countryLeagues[country] || [])[0]; }
function allocate(S, quotas, ncomp, size) {
  const used = new Set(), out = Array.from({ length: ncomp }, () => []);
  const ord = {}; quotas.forEach(q => { const lg = topLeague(q[0]); ord[q[0]] = lg ? lastOrder(S, lg) : []; });
  for (let k = 0; k < ncomp; k++) {
    quotas.forEach(q => { const n = q[1 + k]; for (let i = 0; i < n; i++) { const c = ord[q[0]].find(x => !used.has(x)); if (c != null) { used.add(c); out[k].push(c); } } });
    // completa ou corta para o tamanho certo
    let qi = 0, g = 0;
    while (out[k].length < size[k] && g++ < 500) { const q = quotas[qi++ % quotas.length]; const c = ord[q[0]].find(x => !used.has(x)); if (c != null) { used.add(c); out[k].push(c); } }
    while (out[k].length > size[k]) { const c = out[k].pop(); used.delete(c); }
  }
  return out;
}

/* Vagas continentais, como na vida real: quem ganhou uma copa entra pela copa e não gasta vaga da liga. A vaga da tabela desce para o próximo que ainda não tem.
   CONMEBOL: campeões da Libertadores e da Sul-Americana, da Copa do Brasil e da Copa Argentina abrem +1 vaga na Libertadores para o país. Nos outros países, o campeão da copa usa uma das vagas do país.
   UEFA: campeões da Champions e da Europa League vão à Champions, e o da Conference à Europa League; só abre vaga a mais se ele não se classificou pela liga. O campeão da copa nacional usa uma vaga de Europa League do país.
   O número de times de cada copa é fixo: cada vaga a mais sai do país com menos força na lista CEDE (de preferência sem presidente da sala).
   ord(país) = clubes da 1ª divisão na ordem da tabela. Devolve out (clubes de cada copa) e by (por que cada campeão entrou). */
const SPOT = {
  UEFA: { q: UEFA_Q, ids: ["ucl", "uel", "uecl"], size: [36, 36, 36], cede: [["Sérvia", "Ucrânia", "Grécia", "Dinamarca", "Noruega"], ["Eslováquia", "Hungria", "Bulgária", "Chipre", "Israel"], []] },
  CONMEBOL: { q: CONMEBOL_Q, ids: ["lib", "sula"], size: [32, 32], cede: [["Paraguai", "Chile", "Uruguai", "Equador", "Colômbia"], []] }
};
function contSpots(S, conf, champs, ord) {
  const X = SPOT[conf], K = X.ids.length, memo = {}, O = c => memo[c] || (memo[c] = ord(c)), by = [], open = {};
  const n = {}, hold = {}; X.q.forEach(q => { n[q[0]] = q.slice(1, 1 + K); hold[q[0]] = X.ids.map(() => []); });
  const land = c => { const L = W.L[leagueClubsLg(S, c)]; return L && n[L.country] ? L.country : null; };
  const add = (k, c, from, extra) => { const p = c != null && W.C[c] ? land(c) : null; if (!p) return; if (extra) n[p][k]++; if (extra || !from.startsWith("cup:")) open[p] = 1; if (!hold[p][k].includes(c)) hold[p][k].push(c); by.push({ c, k, country: p, from, extra: !!extra }); };
  const ct = (champs && champs.cont) || {}, cups = (champs && champs.cup) || {};
  if (conf === "CONMEBOL") { ["lib", "sula"].forEach(id => add(0, ct[id], id, 1)); X.q.forEach(q => { if (cups[q[0]]) add(0, cups[q[0]], "cup:" + q[0], q[0] === "Brasil" || q[0] === "Argentina"); }); }
  else {
    const top = (c, k) => { const p = land(c), q = p && X.q.find(x => x[0] === p); return !!q && O(p).slice(0, k).includes(c); }, quo = c => (X.q.find(x => x[0] === land(c)) || [0, 0, 0, 0]);
    ["ucl", "uel"].forEach(id => { const c = ct[id]; if (c) add(0, c, id, !top(c, quo(c)[1])); }); const c = ct.uecl; if (c) add(1, c, "uecl", !top(c, quo(c)[1] + quo(c)[2]));
    X.q.forEach(q => { if (cups[q[0]]) add(1, cups[q[0]], "cup:" + q[0], 0); });
  }
  const base = {}; X.q.forEach(q => { base[q[0]] = q.slice(1, 1 + K); });
  for (let k = 0; k < K; k++) {
    let over = X.q.reduce((s, q) => s + n[q[0]][k] - base[q[0]][k], 0); const hum = new Set((S.managers || []).map(m => W.C[m.club] && land(m.club)));
    [p => !open[p] && !hum.has(p), p => !open[p], () => true].forEach(ok => X.cede[k].forEach(p => { if (over > 0 && ok(p) && n[p][k] > 0 && n[p][k] >= base[p][k]) { n[p][k]--; over--; } }));
  }
  const used = new Set(), out = X.ids.map(() => []), put = (k, c) => { used.add(c); out[k].push(c); };
  for (let k = 0; k < K; k++) {
    X.q.forEach(q => {
      const p = q[0]; let left = n[p][k]; const H = hold[p][k].filter(c => !used.has(c));
      H.forEach(c => { if (left > 0) { put(k, c); left--; } else if (k + 1 < K) hold[p][k + 1].unshift(c); }); // sem vaga aqui: entra na copa seguinte
      while (left-- > 0) { const c = O(p).find(x => !used.has(x)); if (c == null) break; put(k, c); }
    });
    // país com poucos clubes: completa com os próximos da fila dos outros
    let qi = 0, g = 0; while (out[k].length < X.size[k] && g++ < 500) { const c = O(X.q[qi++ % X.q.length][0]).find(x => !used.has(x)); if (c != null) put(k, c); }
    while (out[k].length > X.size[k]) used.delete(out[k].pop());
  }
  return { ids: X.ids, out, by };
}

/* ---------- monta a temporada ---------- */
const CONT = {
  ucl: { name: "Champions League", conf: "UEFA", fmt: "swiss", short: "UCL" }, uel: { name: "Europa League", conf: "UEFA", fmt: "swiss", short: "UEL" }, uecl: { name: "Conference League", conf: "UEFA", fmt: "swiss", short: "UECL" },
  lib: { name: "Libertadores", conf: "CONMEBOL", fmt: "groups", short: "LIB" }, sula: { name: "Sul-Americana", conf: "CONMEBOL", fmt: "groups", short: "SULA" },
  ccc: { name: "Concacaf Champions Cup", conf: "CONCACAF", fmt: "ko16", short: "CCC" }, acl: { name: "AFC Champions League Elite", conf: "AFC", fmt: "zones", short: "ACL" }
};
/* Brasil com quatro divisões.
   Série D: 96 clubes em 16 grupos por região, turno e returno. Passam 4 de cada, e o mata-mata (comp SDM) mexe na mesma tabela: os semifinalistas são os 4 primeiros e sobem.
   Copa do Brasil: 126 clubes (A, B e C inteiras e os mais fortes da D). Quatro fases em jogo único, e a Série A entra quando sobram 32. c.pr = quem espera, do mais forte para o mais fraco. */
const SD = "BRA4", SDM = "BRA4:mm", UFS = "AC RO AM RR PA AP TO MA PI CE RN PB PE AL SE BA MT MS GO DF MG ES RJ SP PR SC RS".split(" "), SD_LF = [3, 5, 8, 10], SDM_CT = [64, 64, 64, 64, 32, 16, 8, 2, 1];
const COPA_BR = { 126: [28, "1ª fase"], 112: [88, "2ª fase"], 68: [48, "3ª fase"], 44: [24, "4ª fase"] };
function copaBR(S, c) {
  const L = lg => c.teams.filter(x => leagueOf(S, x) === lg).sort((a, b) => SEASON_STR(S, b) - SEASON_STR(S, a)), A = L("BRA1"), D = L(SD), hum = D.filter(x => HUMAN(S, x));
  const BC = L("BRA2").concat(L("BRA3")), R = BC.concat(hum.concat(D.filter(x => !hum.includes(x))).slice(0, 126 - A.length - BC.length)).sort((a, b) => SEASON_STR(S, b) - SEASON_STR(S, a));
  if (A.length + R.length !== 126) return; c.pr = A.concat(R); c.teams = c.pr.slice(); c.alive = c.pr.slice();
}
// grupos da Série D: vizinhos de estado jogam juntos. Presidentes da sala dividem o grupo (até 4), para se enfrentarem
function gruposD(S, c) {
  const uf = x => { const k = UFS.indexOf(W.uf[x]); return k < 0 ? 12 : k; }, ord = a => a.slice().sort((x, y) => uf(x) - uf(y) || x - y), hum = ord(c.teams.filter(x => HUMAN(S, x))); let rest = ord(c.teams.filter(x => !hum.includes(x))); const G = [];
  for (let i = 0; i < hum.length; i += 4) { const g = hum.slice(i, i + 4), viz = rest.slice().sort((a, b) => Math.abs(uf(a) - uf(g[0])) - Math.abs(uf(b) - uf(g[0]))).slice(0, 6 - g.length); rest = rest.filter(x => !viz.includes(x)); G.push(g.concat(viz)); }
  while (rest.length) G.push(rest.splice(0, 6));
  const m = g => g.reduce((s, x) => s + uf(x), 0) / g.length; return G.sort((a, b) => m(a) - m(b));
}
const sdPend = S => (S.season.pend || []).some(p => p.c === SD && p.st !== "done");
function rodadasD(S, c) { if (!c.gr.length) c.gr = gruposD(S, c); const R = c.gr.map((g, i) => roundRobin(g, true, lrng(S.season.seed ^ hash(SD + i)))); return Array.from({ length: 10 }, (_, i) => R.flatMap(r => r[i] || [])); }
function stepFase(S, c, s) {
  const L = S.season.comps[SD]; if (!c.drawn && s >= 3 && !sdPend(S)) {
    const T = L.gr.map(g => sortTable(L.table.filter(r => g.includes(r[0]))).map(r => r[0])), al = []; // líder pega o 4º do grupo vizinho; do mesmo grupo, só lá na frente
    for (let i = 0; i < T.length; i += 2) { const [a, b] = [T[i], T[i + 1]]; al.push(a[0], b[3], b[1], a[2], b[0], a[3], a[1], b[2]); }
    c.drawn = true; c.teams = al; c.alive = al.slice(); L.table.forEach(r => { if (al.includes(r[0])) r[7] = 1; }); c.next = { n: KO_LABEL(al.length), pairs: KO_PAIRS(al), byes: [] };
  }
  if (c.drawn && s >= 4) stepCup(S, c, s);
}
function newSeason(S) {
  const prev = S.season, n = prev ? prev.n + 1 : 1, year = (S.settings.year0 || 2026) + n - 1;
  S.season = { n, year, part: 0, seed: (rng(S) * 2 ** 31) | 0, comps: {}, fx: {}, reach: {}, titles: [], top: {}, goals: {} };
  const se = S.season;
  se.str = {}; se.form = {}; Object.keys(W.C).forEach(c => { se.str[c] = Math.round(teamStr(S, +c) * 10) / 10; se.form[c] = Math.round((rng(S) * 3 - 1.5) * 10) / 10; });
  // ligas
  Object.values(W.L).forEach(L => { const clubs = leagueClubs(S, L.id); if (clubs.length < 4) return; se.comps[L.id] = { id: L.id, name: L.name, kind: "league", lg: L.id, country: L.country, teams: clubs, table: clubs.map(emptyRow), rd: 0 }; if (L.id === SD) Object.assign(se.comps[SD], { gr: [], nr: 10 }); });
  if (se.comps[SD]) se.comps[SDM] = { id: SDM, kind: "fase", name: "Série D · mata-mata", hide: 1, teams: [], alive: [], ko: [] };
  // copas nacionais (todas as divisões do país)
  Object.entries(W.countryLeagues).forEach(([country, lgs]) => { const teams = [].concat(...lgs.map(lg => leagueClubs(S, lg))); if (teams.length < 4) return; const id = "cup:" + country; se.comps[id] = { id, name: W.L[lgs[0]].cup, kind: "cup", country, teams, ko: [], alive: teams.slice() }; if (country === "Brasil" && se.comps[SD]) copaBR(S, se.comps[id]); });
  // continentais
  const ch = prev && prev.champs, ord = c => { const lg = topLeague(c); return lg ? lastOrder(S, lg) : []; };
  const [ucl, uel, uecl] = contSpots(S, "UEFA", ch, ord).out, [lib, sula] = contSpots(S, "CONMEBOL", ch, ord).out;
  const [ccc] = allocate(S, CONCACAF_Q, 1, [16]);
  const acl = allocate(S, AFC_Q.map(q => [q[0], q[1]]), 1, [24])[0];
  [["ucl", ucl], ["uel", uel], ["uecl", uecl], ["lib", lib], ["sula", sula], ["ccc", ccc], ["acl", acl]].forEach(([id, teams]) => { if (teams.length >= 8) se.comps[id] = Object.assign({ id, kind: "cont", teams, ko: [] }, CONT[id]); });
  // supercopas (a partir da 2ª temporada): campeão da liga x campeão da copa
  if (prev && prev.champs) se.supers = prev.champs;
  return se;
}
// tudo o que um clube humano disputa nesta temporada
function compsOf(S, cid) { const se = S.season; if (!se) return []; return Object.values(se.comps).filter(c => c.teams && c.teams.includes(cid)); }

/* ---------- simulação por calendário ----------
   A temporada anda mês a mês. Para sozinha nos sorteios (fase de liga/grupos e mata-mata) e em cada fase eliminatória. */
const CAL = ["Agosto", "Setembro", "Outubro", "Novembro", "Dezembro", "Fevereiro", "Março", "Abril", "Maio"];
const CAL_WHAT = ["Supercopas e começo da liga", "Sorteio das copas continentais", "Fase de liga/grupos", "Fase de liga/grupos", "Fim da fase de grupos e sorteio do mata-mata", "Playoff/oitavas e copa nacional", "Mata-mata", "Quartas e semifinais", "Finais e prêmios"];
const CAL_STOP = [false, true, false, false, true, true, true, true, true];
const LF = [0.1, 0.2, 0.33, 0.45, 0.5, 0.62, 0.75, 0.88, 1];
const CT = [64, 32, 32, 16, 16, 8, 4, 2, 1];
function simStep(S) {
  const se = S.season, s = se.step || 0; if (s >= CAL.length) return;
  if (cupPending(S) || (s > 3 && sdPend(S))) liveFinishAll(S, 0); // a copa não pula de fase com jogo por terminar
  se.goals = se.goals || {};
  Object.keys(W.C).forEach(c => { se.str[c] = Math.round(teamStr(S, +c) * 10) / 10; }); // reforços, lesões e a evolução do mês mudam a força de todos
  se.cm = s; se.ck = ""; // mês em jogo (decisões do mês valem por ele)
  if (s === 0 && se.supers) simSupers(S);
  Object.values(se.comps).forEach(c => {
    se.ck = c.kind;
    if (c.kind === "league") stepLeague(S, c, s);
    else if (c.kind === "cup") stepCup(S, c, s);
    else if (c.kind === "fase") stepFase(S, c, s);
    else if (c.kind === "cont") stepCont(S, c, s);
  });
  se.ck = "league"; // o clássico ao vivo de copa troca isso na hora do jogo (inComp)
  se.step = s + 1; se.part = s >= 8 ? 2 : s >= 4 ? 1 : 0;
  if (s < 8) monthEvents(S, s);
  if (s === 8) { if (livePending(S)) se.fin8 = 1; else closeSeason(S); }
  if (s === 4 && livePending(S)) se.half4 = 1;
  compactGoals(S);
}
/* ---------- vida do elenco: lesões, suspensões, evolução e propostas ---------- */
const INJ = ["lesão muscular", "entorse no tornozelo", "lesão no joelho", "pancada na coxa", "fratura no pé", "estiramento"];
function monthEvents(S, s) {
  const se = S.season; se.inj = se.inj || {}; se.news = se.news || []; se.growth = se.growth || [];
  S.w.potb = S.w.potb || {}; const antes = [], dps = [];
  (S.managers || []).forEach((m, mi) => {
    const { xi } = teamXI(S, m.club), xs = new Set(xi);
    xi.forEach(id => { // lesão é rara: um ou outro caso por temporada
      if (!id || rng(S) >= (m.train === "fis" ? 0.0035 : S.lv && m.train === "des" ? 0.0015 : 0.007) * (S.lv && lvCom(S, m.club, "fis") ? 0.75 : 1) * injOf(S, m) * (1 - 0.15 * ncNv(S, m.club, "med"))) return; const n = rng(S) < 0.7 || ncNv(S, m.club, "med") >= 3 ? 1 : 2; se.inj[id] = [s + 1 + n, "inj", pick(S, INJ)];
      se.news.push({ m: s, mi, pid: id, k: "inj", t: `${pl(S, id).n} se machucou (${se.inj[id][2]}) e fica fora ${n} ${n === 1 ? "mês" : "meses"}.` });
    });
    // potencial: minutos em campo e gols. O sorteio geral do mundo (worldPot) é descontado, porque aqui vale o que o presidente fez
    roster(S, m.club).forEach(id => {
      const b = W.P[id] || (S.w.youth && S.w.youth[id]) || W.V[id], p0 = pl(S, id); if (!p0 || p0.ret) return; antes.push([id, p0.o, p0.age, mi]);
      if (!b || p0.age > 25) return;
      const g = (se.goals[id] || 0) - ((se.gm && se.gm[id]) || 0); let dp = 0;
      const jv = m.train === "jov" ? 2 : 1;
      if (xs.has(id) && rng(S) < (0.14 + 0.02 * ncNv(S, m.club, "ct")) * jv) dp++; if (g >= 3) dp++; if (!xs.has(id) && rng(S) < 0.07 / jv) dp--;
      dps.push([id, b, dp, worldPot(S, b)]);
    });
  });
  // o mês vira para todo mundo: clubes da sala, clubes do computador e jogadores do mercado
  if (S.w.pv == null) S.w.pv = (S.w.n || 0) + (s ? 1 : 0);
  S.w.mo = s + 1; S.w.boost = {};
  dps.forEach(([id, b, dp, t0]) => { const t1 = worldPot(S, b); if (dp || t1 !== t0) S.w.potb[id] = clamp((S.w.potb[id] || 0) + t0 + dp, -6, 9) - t1; });
  S.w.rev++;
  antes.forEach(([id, o, age, mi]) => { const p = pl(S, id); if (p && p.o !== o && (p.o > o || age >= 30)) se.growth.push([id, o, p.o, mi, s]); });
  se.gm = Object.assign({}, se.goals);
  if (s === 2 || (s === 6 && career(S))) makeOffers(S, s);
  S.w.rev++;
}
function makeOffers(S, s) {
  const se = S.season; se.offers = se.offers || [];
  const hum = new Set(S.managers.map(m => m.club));
  const rich = Object.keys(W.C).map(Number).filter(c => !hum.has(c) && W.L[W.C[c].lg] && W.L[W.C[c].lg].tier === 1 && clubLevel(S, c) >= 76);
  S.managers.forEach((m, mi) => {
    if (rng(S) > 0.7 || !rich.length) return;
    const { xi, bench } = bestXI(S, m.club); const cand = xi.concat(bench.slice(0, 3)).filter(Boolean).map(id => pl(S, id)).filter(p => p.v >= 2);
    if (!cand.length) return;
    const p = wpick(S, cand, x => x.v * (x.age <= 23 ? 1.6 : 1)), from = pick(S, rich), amt = r05(p.v * (1.15 + rng(S) * 0.55));
    const o = { id: se.offers.length + 1, mi, pid: p.id, from, amt, st: null, m: s };
    se.offers.push(o);
    addLog(S, `Proposta! ${cn(S, from)} oferece ${fmtM(amt)} por ${p.n}, do ${m.team}.`, "big");
    if (isBot(S, mi)) answerOffer(S, mi, o.id, amt >= p.v * 1.4 || (p.age >= 30 && rng(S) < 0.5));
  });
}
function answerOffer(S, mi, id, yes) {
  const se = S.season, o = (se.offers || []).find(x => x.id === id); if (!o || o.mi !== mi || o.st) return false;
  const m = S.managers[mi], p = pl(S, o.pid);
  if (!p || p.c !== m.club) { o.st = "no"; return true; }
  o.st = yes ? "yes" : "no";
  if (yes) { m.money = r05(m.money + o.amt); moveTo(S, o.pid, o.from); addLog(S, `${m.team} vendeu ${p.n} para o ${cn(S, o.from)} por ${fmtM(o.amt)}.`, "sell"); se.str[m.club] = Math.round(teamStr(S, m.club) * 10) / 10; }
  else addLog(S, `${m.team} recusou a proposta do ${cn(S, o.from)} por ${p.n}.`);
  return true;
}
/* ---------- decisões do mês: um dilema por técnico + prioridade entre liga e copas ----------
   força extra: m.mods = [{ v, a, b }] vale do mês a até antes do mês b; lesões: m.injm = [{ k, a, b }] multiplica o risco */
const PRIO = { eq: ["Dividir as forças", "sem bônus"], liga: ["Foco na liga", "+1,2 na liga, −1,2 nas copas"], copa: ["Foco nas copas", "+1,2 nas copas, −1,2 na liga"] };
function mgrClub(S, cid) { return (S.managers || []).find(m => m.club === cid); }
function modOf(S, cid) {
  const se = S.season, m = mgrClub(S, cid); if (!se || !m || se.cm == null) return 0;
  let v = 0; (m.mods || []).forEach(x => { if (x.n === se.n && se.cm >= x.a && se.cm < x.b) v += x.v; });
  if (S.nc || S.lv) v += 0.15 * ncNv(S, cid, "ct"); if (S.lv && lvCom(S, cid, "aux")) v += 0.3;
  const k = se.ck === "league" ? "liga" : se.ck === "cup" || se.ck === "cont" ? "copa" : "";
  if (k && m.prio && m.prio !== "eq") v += m.prio === k ? 1.2 : -1.2;
  return v;
}
function injOf(S, m) { const se = S.season; return (m.injm || []).reduce((k, x) => x.n === se.n && se.cm >= x.a && se.cm < x.b ? k * x.k : k, S.uni === "prep" ? 0.5 : S.uni === "insano" ? 2 : 1); }
function addMod(S, m, v, from, n) { const st = S.season.step || 0; (m.mods = m.mods || []).push({ n: S.season.n, v, a: st + from, b: st + from + n }); }
function addInj(S, m, k, n) { const st = S.season.step || 0; (m.injm = m.injm || []).push({ n: S.season.n, k, a: st, b: st + n }); }
function dilCost(m, f) { return r05(Math.max(0.5, (m.budget0 || m.money || 10) * f)); }
// opções: [nome, o que acontece, função que aplica e devolve o resultado, custo (fração do orçamento)]. A última é a que vale para quem não responder.
const DIL = {
  poupar: { ic: "📅", n: "Calendário apertado", d: () => "São três jogos em oito dias e o elenco está no limite.", ops: [
    ["Poupar titulares", "−1,5 de força neste mês; metade das lesões por 3 meses", (S, m) => { addMod(S, m, -1.5, 0, 1); addInj(S, m, 0.5, 3); return "Titulares descansados: menos lesões por 3 meses."; }],
    ["Ir com força máxima", "+1,5 de força neste mês; dobro de lesões", (S, m) => { addMod(S, m, 1.5, 0, 1); addInj(S, m, 2, 1); return "Força máxima! +1,5 neste mês, com o departamento médico rezando."; }],
    ["Manter o rodízio", "Nada muda", () => "Rodízio mantido."]] },
  aumento: { ic: "✍️", n: "Craque quer aumento", pid: (S, m) => { const { xi } = bestXI(S, m.club); return xi.filter(Boolean).sort((a, b) => pl(S, b).o - pl(S, a).o)[0]; }, d: (S, x) => `${pl(S, x.pid).n} bateu na sua porta: ou melhora o contrato, ou o clima azeda.`, ops: [
    ["Pagar o aumento", "+1 de força por 3 meses", (S, m) => { addMod(S, m, 1, 0, 3); return "Contrato novo, craque voando: +1 por 3 meses."; }, 0.05],
    ["Prometer para depois", "60%: +0,5 por 3 meses. 40%: −1,5 por 2 meses", (S, m) => rng(S) < 0.6 ? (addMod(S, m, 0.5, 0, 3), "Ele acreditou na promessa: +0,5 por 3 meses.") : (addMod(S, m, -1.5, 0, 2), "Não colou. Ele ficou de bico: −1,5 por 2 meses.")],
    ["Negar", "−0,5 de força neste mês", (S, m) => { addMod(S, m, -0.5, 0, 1); return "Pedido negado: −0,5 neste mês."; }]] },
  briga: { ic: "🥊", n: "Briga no vestiário", d: () => "Dois titulares se estranharam no treino e o vídeo vazou.", ops: [
    ["Multar os dois", "−1 de força neste mês, depois +1 por 3 meses", (S, m) => { addMod(S, m, -1, 0, 1); addMod(S, m, 1, 1, 3); return "Mão firme: −1 agora, +1 nos 3 meses seguintes."; }],
    ["Passar pano", "50%: +1 por 2 meses. 50%: −1,5 por 2 meses", (S, m) => rng(S) < 0.5 ? (addMod(S, m, 1, 0, 2), "Fizeram as pazes no churrasco: +1 por 2 meses.") : (addMod(S, m, -1.5, 0, 2), "O grupo rachou: −1,5 por 2 meses.")],
    ["Deixar esfriar", "Nada muda", () => "O assunto morreu sozinho."]] },
  bicho: { ic: "💵", n: "Bicho por vitória", d: () => "Os líderes do elenco perguntaram se vai ter premiação neste mês.", ops: [
    ["Bicho gordo", "+3 de força neste mês", (S, m) => { addMod(S, m, 3, 0, 1); return "Bicho gordo na mesa: +3 neste mês."; }, 0.08],
    ["Bicho normal", "+1,5 de força neste mês", (S, m) => { addMod(S, m, 1.5, 0, 1); return "Premiação combinada: +1,5 neste mês."; }, 0.04],
    ["Sem bicho", "Nada muda", () => "Salário em dia já é prêmio."]] },
  base: { ic: "🌱", n: "Garoto da base pede passagem", pid: (S, m) => { const { xi } = teamXI(S, m.club), s = new Set(xi); return roster(S, m.club).filter(id => { const p = pl(S, id); return p && !p.ret && p.age <= 21 && !s.has(id) && p.pot > p.o + 2; }).sort((a, b) => pl(S, b).pot - pl(S, a).pot)[0]; }, d: (S, x) => { const p = pl(S, x.pid); return `${p.n} (${p.age} anos, over ${p.o}) está destruindo no treino.`; }, ops: [
    ["Botar para jogar", "−0,7 de força neste mês; o garoto ganha +2 de over e +2 de potencial", (S, m, x) => { addMod(S, m, -0.7, 0, 1); const o0 = pl(S, x.pid).o; S.w.boost = S.w.boost || {}; S.w.potb = S.w.potb || {}; S.w.potb[x.pid] = clamp((S.w.potb[x.pid] || 0) + 2, -6, 9); (S.w.bplus = S.w.bplus || {})[x.pid] = (S.w.bplus[x.pid] || 0) + 2; if (S.w.mo == null) S.w.boost[x.pid] = (S.w.boost[x.pid] || 0) + 2; S.w.rev++; return `Estreou bem: over ${o0} → ${pl(S, x.pid).o}.`; }],
    ["Só alguns minutos", "O garoto ganha +1 de potencial", (S, m, x) => { S.w.potb = S.w.potb || {}; S.w.potb[x.pid] = clamp((S.w.potb[x.pid] || 0) + 1, -6, 9); S.w.rev++; return "Entrou no fim de alguns jogos: +1 de potencial."; }],
    ["Ainda não é hora", "Nada muda", () => "Segue no sub-20."]] },
  amistoso: { ic: "✈️", n: "Amistoso milionário", d: () => "Um empresário oferece uma bolada por um amistoso do outro lado do mundo.", ops: [
    ["Levar os titulares", "Recebe 6% do orçamento; −1,5 de força neste mês e mais lesões", (S, m) => { const v = dilCost(m, 0.06); m.money = r05(m.money + v); addMod(S, m, -1.5, 0, 1); addInj(S, m, 1.5, 1); return `Caiu ${fmtM(v)} na conta. O elenco voltou moído: −1,5 neste mês.`; }],
    ["Mandar os reservas", "Recebe 2% do orçamento; −0,5 de força neste mês", (S, m) => { const v = dilCost(m, 0.02); m.money = r05(m.money + v); addMod(S, m, -0.5, 0, 1); return `Cachê menor: ${fmtM(v)}.`; }],
    ["Recusar", "Nada muda", () => "Foco no campeonato."]] },
  protesto: { ic: "📣", n: "Torcida na porta do CT", d: () => "Faixas, sinalizador e cobrança: a torcida quer ouvir alguém.", ops: [
    ["Abrir o portão e conversar", "70%: +1 por 2 meses. 30%: −1 neste mês", (S, m) => rng(S) < 0.7 ? (addMod(S, m, 1, 0, 2), "A torcida abraçou o time: +1 por 2 meses.") : (addMod(S, m, -1, 0, 1), "Virou bate-boca: −1 neste mês.")],
    ["Prometer título", "+2 de força neste mês, depois −1 por 2 meses", (S, m) => { addMod(S, m, 2, 0, 1); addMod(S, m, -1, 1, 2); return "Euforia agora (+2), cobrança depois (−1 por 2 meses)."; }],
    ["Sair pelos fundos", "Nada muda", () => "Ninguém viu você sair."]] },
  provoca: { ic: "🎙️", n: "O rival provocou na coletiva", d: () => "O técnico rival disse que o seu time é \"organizado, e só\".", ops: [
    ["Responder à altura", "50%: +1,5 neste mês. 50%: −1,5 neste mês", (S, m) => rng(S) < 0.5 ? (addMod(S, m, 1.5, 0, 1), "A resposta incendiou o elenco: +1,5 neste mês.") : (addMod(S, m, -1.5, 0, 1), "Virou meme e desconcentrou o time: −1,5 neste mês.")],
    ["Ficar quieto", "Nada muda", () => "Resposta só em campo."]] },
  gramado: { ic: "🌧️", n: "Gramado destruído", d: () => "Choveu a semana toda e o campo do seu estádio virou lama.", ops: [
    ["Trocar o gramado", "Metade das lesões por 3 meses", (S, m) => { addInj(S, m, 0.5, 3); return "Tapete novo: menos lesões por 3 meses."; }, 0.03],
    ["Usar a lama a favor", "+1 de força neste mês; dobro de lesões", (S, m) => { addMod(S, m, 1, 0, 1); addInj(S, m, 2, 1); return "Jogo feio, mas é o seu jogo: +1 neste mês."; }],
    ["Jogar assim mesmo", "Nada muda", () => "Vai na raça."]] }
};
/* situações novas (30/12/2026). Mesmo tamanho de efeito das antigas: até 2 pontos de força, por 1 a 4 meses */
const dMais = (v, n, de) => (S, m) => addMod(S, m, v, de || 0, n), dGanha = (S, m, f) => { const v = dilCost(m, f); m.money = r05(m.money + v); return fmtM(v); };
const dSorte = (p, a, ta, b, tb) => (S, m, x) => rng(S) < p ? (a && a(S, m, x), ta) : (b && b(S, m, x), tb);
const dPot = (S, id, n) => { S.w.potb = S.w.potb || {}; S.w.potb[id] = clamp((S.w.potb[id] || 0) + n, -6, 9); S.w.rev++; };
const dFama = (S, m, d) => { const c = ncDe(S, m); if (c) c.fama = clamp(c.fama + d, 5, 100); };
const dJoia = (S, m) => roster(S, m.club).filter(id => { const p = pl(S, id); return p && !p.ret && p.age <= 22 && p.pot > p.o + 1; }).sort((a, b) => pl(S, b).pot - pl(S, a).pot)[0];
const dVelho = (S, m) => teamXI(S, m.club).xi.filter(id => id && pl(S, id).age >= 30).sort((a, b) => pl(S, b).o - pl(S, a).o)[0];
Object.assign(DIL, {
  viagem: { ic: "🗺️", n: "Viagem de 2 mil quilômetros", d: () => "O próximo jogo é do outro lado do país e o voo de carreira faz duas escalas.", ops: [
    ["Fretar um avião", "+1,5 de força neste mês", (S, m) => { addMod(S, m, 1.5, 0, 1); return "Chegaram descansados: +1,5 neste mês."; }, 0.04],
    ["Ir de ônibus com pagode", "50%: +1 neste mês. 50%: −1 neste mês", dSorte(.5, dMais(1, 1), "O grupo desceu cantando: +1 neste mês.", dMais(-1, 1), "Ninguém dormiu: −1 neste mês.")],
    ["Voo de carreira mesmo", "Nada muda", () => "Duas escalas e um pão de queijo."]] },
  festa: { ic: "🎉", n: "Festa na véspera do jogo", d: () => "Quatro jogadores foram filmados numa festa às 4 da manhã.", ops: [
    ["Afastar os quatro", "−1 de força neste mês, depois +0,8 por 3 meses", (S, m) => { addMod(S, m, -1, 0, 1); addMod(S, m, 0.8, 1, 3); return "Recado dado: −1 agora, +0,8 nos 3 meses seguintes."; }],
    ["Multar e escalar", "Recebe 1,5% do orçamento; −0,5 de força neste mês", (S, m) => { const v = dGanha(S, m, 0.015); addMod(S, m, -0.5, 0, 1); return `A caixinha engordou ${v}. Eles jogaram de cara fechada: −0,5.`; }],
    ["Conversar em particular", "Nada muda", () => "Pediram desculpa e vida que segue."]] },
  var: { ic: "📺", n: "Gol anulado no detalhe", d: () => "A linha do impedimento pegou a chuteira do seu atacante. A torcida quer guerra.", ops: [
    ["Ir para cima da arbitragem", "50%: +1,2 neste mês. 50%: −1,2 neste mês", dSorte(.5, dMais(1.2, 1), "O elenco comprou a briga: +1,2 neste mês.", dMais(-1.2, 1), "Só gerou suspensão e nervosismo: −1,2 neste mês.")],
    ["Usar como combustível", "+0,6 de força por 2 meses; lesões um pouco mais comuns", (S, m) => { addMod(S, m, 0.6, 0, 2); addInj(S, m, 1.4, 2); return "Todo mundo jogando com raiva: +0,6 por 2 meses."; }],
    ["Virar a página", "Nada muda", () => "O próximo jogo é o que importa."]] },
  idolo: { ic: "⭐", n: "O ídolo quer voltar", d: () => "O maior ídolo da história do clube ligou. Ele quer ajudar de algum jeito.", ops: [
    ["Contratar para a comissão", "+0,7 de força por 4 meses", (S, m) => { addMod(S, m, 0.7, 0, 4); return "Quando ele fala, o vestiário escuta: +0,7 por 4 meses."; }, 0.045],
    ["Fazer um jogo de despedida", "Recebe 3% do orçamento; −0,6 de força neste mês", (S, m) => { const v = dGanha(S, m, 0.03); addMod(S, m, -0.6, 0, 1); return `Casa cheia: ${v} na conta e pernas pesadas (−0,6).`; }],
    ["Agradecer e deixar para depois", "Nada muda", () => "Ele entendeu e mandou um abraço."]] },
  mente: { ic: "🧠", n: "Cabeça quente", d: () => "O time sente a pressão e erra passe fácil. Alguém sugeriu trazer uma psicóloga.", ops: [
    ["Contratar a psicóloga", "+0,8 de força por 3 meses", (S, m) => { addMod(S, m, 0.8, 0, 3); return "Mais calma na hora de decidir: +0,8 por 3 meses."; }, 0.04],
    ["Deixar o capitão falar", "60%: +1 neste mês. 40%: −0,5 neste mês", dSorte(.6, dMais(1, 1), "Discurso de arrepiar: +1 neste mês.", dMais(-0.5, 1), "Falou demais e cutucou meio time: −0,5 neste mês.")],
    ["Cada um cuida de si", "Nada muda", () => "A fase passa."]] },
  comida: { ic: "🥤", n: "Cardápio do CT", d: () => "O cozinheiro quer trocar o arroz com feijão por um plano de nutrição.", ops: [
    ["Aprovar o plano", "Metade das lesões por 2 meses e +0,3 de força", (S, m) => { addInj(S, m, 0.5, 2); addMod(S, m, 0.3, 0, 2); return "Mais leves e mais inteiros por 2 meses."; }, 0.03],
    ["Churrasco toda sexta", "+1 de força neste mês; lesões mais comuns por 2 meses", (S, m) => { addMod(S, m, 1, 0, 1); addInj(S, m, 1.5, 2); return "O elenco nunca esteve tão unido, nem tão pesado: +1 neste mês."; }],
    ["Deixar como está", "Nada muda", () => "Arroz, feijão e ovo."]] },
  chuteira: { ic: "👟", n: "Chuteira de teste", d: () => "Uma marca paga para o time inteiro usar um modelo que ainda não foi lançado.", ops: [
    ["Todo mundo usa", "Recebe 4% do orçamento; −1 de força neste mês", (S, m) => { const v = dGanha(S, m, 0.04); addMod(S, m, -1, 0, 1); return `${v} na conta e muita bolha no pé: −1 neste mês.`; }],
    ["Só no treino", "Recebe 1% do orçamento", (S, m) => `Foto postada, ${dGanha(S, m, 0.01)} na conta.`],
    ["Recusar", "Nada muda", () => "Em chuteira que ganha não se mexe."]] },
  espiao: { ic: "🕵️", n: "Drone em cima do treino", d: () => "Tem um drone filmando a sua jogada ensaiada. Ninguém sabe de quem é.", ops: [
    ["Ensaiar tudo errado", "60%: +1,2 neste mês. 40%: −0,8 neste mês", dSorte(.6, dMais(1.2, 1), "O rival estudou a jogada falsa: +1,2 neste mês.", dMais(-0.8, 1), "Quem se confundiu foi o seu time: −0,8 neste mês.")],
    ["Alugar um campo fechado", "+0,8 de força por 2 meses", (S, m) => { addMod(S, m, 0.8, 0, 2); return "Segredo guardado: +0,8 por 2 meses."; }, 0.025],
    ["Dar tchau para a câmera", "Nada muda", () => "O vídeo teve 40 visualizações."]] },
  parada: { ic: "🎯", n: "Só dá bola parada", d: () => "Um auxiliar mostrou que o time não faz gol de escanteio há dois meses.", ops: [
    ["Trazer um especialista", "+0,9 de força por 2 meses", (S, m) => { addMod(S, m, 0.9, 0, 2); return "Bola na área virou perigo: +0,9 por 2 meses."; }, 0.03],
    ["Treinar só isso", "+1,3 neste mês, depois −0,5 no mês seguinte", (S, m) => { addMod(S, m, 1.3, 0, 1); addMod(S, m, -0.5, 1, 1); return "Escanteio afiado, resto enferrujado: +1,3 agora, −0,5 depois."; }],
    ["Seguir o plano", "Nada muda", () => "Uma hora a bola entra."]] },
  calor: { ic: "🔥", n: "Onda de calor", d: () => "Quarenta graus na sombra e o jogo é às 16h.", ops: [
    ["Pressionar desde o início", "+1,3 de força neste mês; dobro de lesões", (S, m) => { addMod(S, m, 1.3, 0, 1); addInj(S, m, 2, 1); return "O rival derreteu primeiro: +1,3 neste mês."; }],
    ["Rodar o elenco", "−0,7 de força neste mês; metade das lesões por 2 meses", (S, m) => { addMod(S, m, -0.7, 0, 1); addInj(S, m, 0.5, 2); return "Todo mundo inteiro: menos lesões por 2 meses."; }],
    ["Caprichar na água", "Nada muda", () => "Parada para hidratação aprovada."]] },
  contrato: { ic: "💎", n: "Assédio em cima da joia", pid: dJoia, d: (S, x) => { const p = pl(S, x.pid); return `Empresários não saem de perto de ${p.n} (${p.age} anos). Ele pede um plano de carreira.`; }, ops: [
    ["Bancar treinador particular", "O garoto ganha +2 de potencial", (S, m, x) => { dPot(S, x.pid, 2); return "Ele vai longe: +2 de potencial."; }, 0.03],
    ["Prometer a camisa 10", "+1 de potencial; −0,5 de força neste mês", (S, m, x) => { dPot(S, x.pid, 1); addMod(S, m, -0.5, 0, 1); return "O garoto voou, o dono da 10 emburrou: +1 de potencial, −0,5 neste mês."; }],
    ["Pedir paciência", "Nada muda", () => "Ele topou esperar."]] },
  boato: { ic: "📢", n: "Crise de manchete", d: () => "Um site jurou que o elenco quer a sua saída. É mentira, mas viralizou.", ops: [
    ["Coletiva com o elenco inteiro", "65%: +1 por 2 meses. 35%: −1 neste mês", dSorte(.65, dMais(1, 2), "A foto de todos juntos calou o site: +1 por 2 meses.", dMais(-1, 1), "Alguém riu na hora errada: −1 neste mês.")],
    ["Processar o site", "+0,6 de força por 2 meses", (S, m) => { addMod(S, m, 0.6, 0, 2); return "O elenco gostou da defesa: +0,6 por 2 meses."; }, 0.02],
    ["Não alimentar", "Nada muda", () => "Amanhã a crise é de outro clube."]] },
  capitao: { ic: "💪", n: "O veterano está no limite", pid: dVelho, d: (S, x) => `${pl(S, x.pid).n} joga há três meses com dor e não conta para ninguém.`, ops: [
    ["Mandar descansar", "−0,8 neste mês, depois +0,8 por 3 meses", (S, m) => { addMod(S, m, -0.8, 0, 1); addMod(S, m, 0.8, 1, 3); return "Voltou novo: −0,8 agora, +0,8 nos 3 meses seguintes."; }],
    ["Jogar no sacrifício", "+1 de força neste mês; dobro de lesões por 2 meses", (S, m) => { addMod(S, m, 1, 0, 1); addInj(S, m, 2, 2); return "Exemplo de raça: +1 neste mês, com o médico de olho."; }],
    ["Dividir os minutos", "Nada muda", () => "Meio tempo para cada um."]] },
  portoes: { ic: "🔒", n: "Portões fechados", d: () => "Um sinalizador rendeu punição: o próximo jogo em casa é sem torcida.", ops: [
    ["Recorrer com bons advogados", "60%: +1,2 neste mês. 40%: nada muda", dSorte(.6, dMais(1.2, 1), "Liberou! A torcida lotou: +1,2 neste mês.", null, "O tribunal não quis saber."), 0.02],
    ["Telão na praça", "Recebe 2% do orçamento; −0,3 de força neste mês", (S, m) => { const v = dGanha(S, m, 0.02); addMod(S, m, -0.3, 0, 1); return `A praça encheu: ${v} em ingressos e pastel.`; }],
    ["Aceitar a punição", "Nada muda", () => "Dá para ouvir o técnico gritando da rua."]] },
  tutor: { ic: "🤝", n: "Um conselho de quem já viu tudo", pid: dJoia, se: (S, m) => !!dVelho(S, m), d: (S, x) => `O jogador mais velho do elenco se ofereceu para treinar depois da hora com ${pl(S, x.pid).n}.`, ops: [
    ["Topar todo dia", "O garoto ganha +2 de potencial; −0,6 de força neste mês", (S, m, x) => { dPot(S, x.pid, 2); addMod(S, m, -0.6, 0, 1); return "Aprendeu os atalhos: +2 de potencial."; }],
    ["Uma vez por semana", "O garoto ganha +1 de potencial", (S, m, x) => { dPot(S, x.pid, 1); return "Um truque novo por semana: +1 de potencial."; }],
    ["Preservar o veterano", "Nada muda", () => "Ele foi para o gelo."]] },
  folga: { ic: "🏖️", n: "O elenco pede folga", d: () => "Três dias sem jogo no calendário. O grupo quer ver a família.", ops: [
    ["Dar os três dias", "−0,6 neste mês, depois +0,9 por 2 meses", (S, m) => { addMod(S, m, -0.6, 0, 1); addMod(S, m, 0.9, 1, 2); return "Voltaram com outra cara: −0,6 agora, +0,9 depois."; }],
    ["Levar todos para a praia", "+0,9 de força por 2 meses", (S, m) => { addMod(S, m, 0.9, 0, 2); return "Futevôlei e união: +0,9 por 2 meses."; }, 0.03],
    ["Treinar normalmente", "Nada muda", () => "Reclamaram e treinaram."]] },
  musica: { ic: "🎵", n: "A música da arquibancada", d: () => "A torcida fez uma música que gruda e o elenco quer entrar em campo com ela.", ops: [
    ["Gravar um clipe", "+0,7 de força por 2 meses", (S, m) => { addMod(S, m, 0.7, 0, 2); dFama(S, m, 2); return "O país inteiro cantando: +0,7 por 2 meses."; }, 0.02],
    ["Provocar o rival na letra", "50%: +1,5 neste mês. 50%: −1,2 neste mês", dSorte(.5, dMais(1.5, 1), "O estádio veio abaixo: +1,5 neste mês.", dMais(-1.2, 1), "O rival colou a letra no vestiário dele: −1,2 neste mês.")],
    ["Deixar com a torcida", "Nada muda", () => "Música boa se espalha sozinha."]] },
  dados: { ic: "📊", n: "O estagiário dos números", d: () => "Um estagiário diz que você escala errado e trouxe uma planilha para provar.", ops: [
    ["Montar um setor de análise", "+0,6 de força por 4 meses", (S, m) => { addMod(S, m, 0.6, 0, 4); return "Os números ajudaram: +0,6 por 4 meses."; }, 0.04],
    ["Seguir a planilha à risca", "50%: +1,5 neste mês. 50%: −1,2 neste mês", dSorte(.5, dMais(1.5, 1), "O garoto é gênio: +1,5 neste mês.", dMais(-1.2, 1), "A planilha estava com a coluna trocada: −1,2 neste mês.")],
    ["Agradecer pelo café", "Nada muda", () => "Ele voltou para a impressora."]] },
  onibus: { ic: "🚗", n: "Ônibus preso no trânsito", d: () => "Falta uma hora para o jogo e o ônibus não anda.", ops: [
    ["Ir a pé com a torcida", "60%: +1,3 neste mês. 40%: −0,7 neste mês", dSorte(.6, dMais(1.3, 1), "Chegaram nos braços do povo: +1,3 neste mês.", dMais(-0.7, 1), "Perderam o aquecimento: −0,7 neste mês.")],
    ["Pagar moto para todo mundo", "+0,8 de força neste mês", (S, m) => { addMod(S, m, 0.8, 0, 1); return "Vinte e três motos em fila: +0,8 neste mês."; }, 0.01],
    ["Esperar", "Nada muda", () => "Chegaram em cima da hora."]] },
  amuleto: { ic: "🍀", n: "A camisa da sorte", d: () => "O roupeiro achou a camisa do último título e jura que ela ainda dá sorte.", ops: [
    ["Pendurar no vestiário", "55%: +0,8 por 2 meses. 45%: −0,6 neste mês", dSorte(.55, dMais(0.8, 2), "Superstição ou não: +0,8 por 2 meses.", dMais(-0.6, 1), "Caiu na cabeça do goleiro: −0,6 neste mês.")],
    ["Leiloar", "Recebe 2% do orçamento", (S, m) => `Um colecionador pagou ${dGanha(S, m, 0.02)}.`],
    ["Guardar de novo", "Nada muda", () => "De volta para o armário."]] },
  serie: { ic: "🎬", n: "Câmeras no vestiário", d: () => "Uma produtora quer gravar uma série com o dia a dia do clube.", ops: [
    ["Liberar tudo", "Recebe 5% do orçamento; −0,7 de força por 2 meses", (S, m) => { const v = dGanha(S, m, 0.05); addMod(S, m, -0.7, 0, 2); dFama(S, m, 2); return `Contrato de ${v} e gente atuando até no treino: −0,7 por 2 meses.`; }],
    ["Só entrevistas", "Recebe 2% do orçamento; −0,3 de força neste mês", (S, m) => { const v = dGanha(S, m, 0.02); addMod(S, m, -0.3, 0, 1); return `Cachê de ${v}.`; }],
    ["Vestiário é sagrado", "Nada muda", () => "Eles foram filmar o rival."]] },
  gripe: { ic: "🩺", n: "Gripe no elenco", d: () => "Metade do time acordou com febre na semana do jogo.", ops: [
    ["Isolar os doentes", "−1 de força neste mês; metade das lesões por 3 meses", (S, m) => { addMod(S, m, -1, 0, 1); addInj(S, m, 0.5, 3); return "Parou por aí: menos lesões por 3 meses."; }],
    ["Montar uma enfermaria", "+0,3 de força por 2 meses", (S, m) => { addMod(S, m, 0.3, 0, 2); return "Todo mundo de pé em dois dias: +0,3 por 2 meses."; }, 0.02],
    ["Chá e escalação normal", "50%: nada muda. 50%: −0,8 neste mês", dSorte(.5, null, "O chá funcionou.", dMais(-0.8, 1), "Todo mundo espirrando em campo: −0,8 neste mês.")]] },
  juiz: { ic: "🟨", n: "Árbitro linha-dura", d: () => "O árbitro escalado já deu 14 cartões num jogo só.", ops: [
    ["Jogar com o regulamento", "50%: +1,2 neste mês. 50%: −0,9 neste mês", dSorte(.5, dMais(1.2, 1), "O rival perdeu a cabeça primeiro: +1,2 neste mês.", dMais(-0.9, 1), "Sobrou cartão para o seu lado: −0,9 neste mês.")],
    ["Treinar desarme limpo", "+0,5 de força por 2 meses; −0,3 no terceiro", (S, m) => { addMod(S, m, 0.5, 0, 2); addMod(S, m, -0.3, 2, 1); return "Marcação sem falta: +0,5 por 2 meses."; }],
    ["Não mudar nada", "Nada muda", () => "Cada um com o seu cartão."]] },
  desafio: { ic: "⚔️", n: "Desafio entre presidentes", d: () => "Outro presidente quer apostar a renda de um jogo: quem vencer leva tudo.", ops: [
    ["Topar", "50%: recebe 6% do orçamento. 50%: perde a parte que entrou", dSorte(.5, (S, m) => dGanha(S, m, 0.06), "Venceu o desafio e levou a renda.", null, "Perdeu o desafio e a renda."), 0.03],
    ["Apostar só o churrasco", "+0,4 de força neste mês", (S, m) => { addMod(S, m, 0.4, 0, 1); return "Picanha na conta do outro: +0,4 neste mês."; }],
    ["Recusar", "Nada muda", () => "Negócio é negócio."]] },
  roupeiro: { ic: "👔", n: "Quem cuida da casa", d: () => "Cozinha, limpeza e rouparia pedem um aumento que não vem há três anos.", ops: [
    ["Dar o aumento", "+0,6 de força por 3 meses", (S, m) => { addMod(S, m, 0.6, 0, 3); return "O CT inteiro sorrindo: +0,6 por 3 meses."; }, 0.03],
    ["Jogadores fazem uma vaquinha", "60%: +0,8 neste mês. 40%: −0,4 neste mês", dSorte(.6, dMais(0.8, 1), "Gesto bonito que uniu o grupo: +0,8 neste mês.", dMais(-0.4, 1), "Teve quem não pagou, e todo mundo ficou sabendo: −0,4.")],
    ["Prometer para o ano que vem", "Nada muda", () => "Anotado. De novo."]] },
  // só para quem criou o clube
  socios: { ic: "🎟️", n: "Programa de sócios", se: S => !!S.nc, d: () => "O clube novo vai abrir o programa de sócios. Falta decidir o preço.", ops: [
    ["Preço popular", "+4 de fama; −0,2 de força neste mês", (S, m) => { dFama(S, m, 4); addMod(S, m, -0.2, 0, 1); return "Fila na secretaria: +4 de fama."; }],
    ["Plano de luxo", "Recebe 3% do orçamento; −2 de fama", (S, m) => { const v = dGanha(S, m, 0.03); dFama(S, m, -2); return `${v} em mensalidades, e a geral reclamou.`; }],
    ["Deixar para depois", "Nada muda", () => "O site ainda está em construção."]] },
  escolinha: { ic: "🎓", n: "Escolinha no bairro", se: S => !!S.nc, d: () => "A prefeitura ofereceu um terreno para uma escolinha com o nome do clube.", ops: [
    ["Bancar a escolinha", "+3 de fama; até 3 garotos do elenco ganham +1 de potencial", (S, m) => { dFama(S, m, 3); const L = roster(S, m.club).filter(id => { const p = pl(S, id); return p && !p.ret && p.age <= 20; }).slice(0, 3); L.forEach(id => dPot(S, id, 1)); return `O bairro abraçou o clube: +3 de fama${L.length ? ` e ${L.length} ${L.length === 1 ? "garoto" : "garotos"} com +1 de potencial` : ""}.`; }, 0.03],
    ["Emprestar as bolas velhas", "+1 de fama", (S, m) => { dFama(S, m, 1); return "Ninguém reclamou das bolas carecas: +1 de fama."; }],
    ["Agradecer e recusar", "Nada muda", () => "Virou estacionamento."]] },
  bairro: { ic: "🏠", n: "Amistoso contra o time do bairro", se: S => !!S.nc, d: () => "O time de várzea que deu origem ao clube pede um jogo no campo de terra.", ops: [
    ["Ir com os titulares", "+4 de fama; −0,8 de força neste mês", (S, m) => { dFama(S, m, 4); addMod(S, m, -0.8, 0, 1); return "Deu gente até em cima do muro: +4 de fama, −0,8 neste mês."; }],
    ["Mandar a base", "+1 de fama", (S, m) => { dFama(S, m, 1); return "Os garotos perderam de 3 a 2: +1 de fama."; }],
    ["Não dá na agenda", "Nada muda", () => "Eles entenderam. Mais ou menos."]] },
  mascote: { ic: "🎭", n: "O mascote viralizou", se: S => !!S.nc, d: () => "A pessoa dentro da fantasia dançou no intervalo e o vídeo passou de 10 milhões.", ops: [
    ["Vender pelúcia", "Recebe 2,5% do orçamento", (S, m) => `Esgotou em dois dias: ${dGanha(S, m, 0.025)}.`],
    ["Fazer turnê com o mascote", "+4 de fama; −0,3 de força neste mês", (S, m) => { dFama(S, m, 4); addMod(S, m, -0.3, 0, 1); return "Mais pedido que o camisa 9: +4 de fama."; }],
    ["Dar uma folga para ele", "Nada muda", () => "Faz calor dentro da fantasia."]] },
  obra: { ic: "🏗️", n: "Barulho de obra", se: (S, m) => { const c = ncDe(S, m); return !!c && Object.values(c.up).some(v => v > 0); }, d: () => "A obra do clube atrasou e o bate-estaca não deixa ninguém treinar.", ops: [
    ["Pagar hora extra", "+0,8 de força por 2 meses e +1 de fama", (S, m) => { addMod(S, m, 0.8, 0, 2); dFama(S, m, 1); return "Entregue antes do prazo: +0,8 por 2 meses."; }, 0.025],
    ["Treinar em outro lugar", "50%: +0,6 neste mês. 50%: −0,6 neste mês", dSorte(.5, dMais(0.6, 1), "Ares novos fizeram bem: +0,6 neste mês.", dMais(-0.6, 1), "O campo emprestado era um pasto: −0,6 neste mês.")],
    ["Protetor de ouvido", "Nada muda", () => "Hã?"]] }
});
function makeDils(S) {
  const se = S.season; if (!se || (se.step || 0) >= CAL.length) return; const st = se.step || 0;
  if ((se.dil || []).some(x => x.m === st)) return;
  // cada pessoa só vê a mesma situação de novo depois de passar por todas, mesmo de uma temporada para outra
  S.dilV = S.dilV || {}; se.dil = S.managers.map((m, mi) => {
    const serve = k => { const D = DIL[k]; if (D.se && !D.se(S, m)) return null; const pid = D.pid ? D.pid(S, m) : null; return D.pid && !pid ? null : { mi, k, m: st, pid, st: null, res: "" }; };
    for (let vez = 0; vez < 2; vez++) { const V = S.dilV[mi] = S.dilV[mi] || []; for (const k of shuffle(S, Object.keys(DIL).filter(q => !V.includes(q)))) { const x = serve(k); if (x) { V.push(k); return x; } } S.dilV[mi] = V.slice(-6); }
    return null;
  }).filter(Boolean);
  S.managers.forEach((m, mi) => { if (isBot(S, mi)) { const x = se.dil.find(d => d.mi === mi); if (x) answerDil(S, mi, Math.floor(rng(S) * DIL[x.k].ops.length)) || answerDil(S, mi, DIL[x.k].ops.length - 1); } });
}
function answerDil(S, mi, i) {
  const se = S.season, x = ((se && se.dil) || []).find(d => d.mi === mi); if (!x || x.st != null || x.m !== (se.step || 0)) return false;
  const op = DIL[x.k].ops[i], m = S.managers[mi]; if (!op) return false;
  const c = op[3] ? dilCost(m, op[3]) : 0; if (c > m.money) return false;
  if (x.pid && (!pl(S, x.pid) || pl(S, x.pid).c !== m.club)) { x.st = i; x.res = "O jogador já saiu do clube."; return true; }
  if (c) m.money = r05(m.money - c);
  x.st = i; x.res = op[2](S, m, x); return true;
}
/* ---------- clássico ao vivo: dá para mudar estilo e formação o jogo inteiro ----------
   O jogo é sorteado de 5 em 5 minutos (bloco), sempre com a tática que está valendo. Quem mexe agora muda a partir do próximo bloco.
   p.tk = tática em campo, p.nx = mudança pedida, p.mv = minutos em que cada lado mexeu, p.gm = gols [minuto, lado, jogador], p.b = blocos já jogados. */
const LIVE_MS = 300, LIVE_MS_H = 500; // cada minuto dura 0,3 s, ou 0,5 s quando tem gente de verdade no banco
const LB = 5;
const LIVE_CAP = 1e9; // todos os clássicos são jogados ao vivo
function scorerList(S, cid, n) { const r = {}; scorers(S, cid, n, r, "x"); return r.x || []; }
// clássicos ao mesmo tempo: cada clube joga um por vez. Quem tem 2 ou mais no mês espera o primeiro acabar, e o adversário espera junto
const liveOn = p => p.st !== "done" && (p.st !== "pre" || !!p.autoAt); // chamado para o campo ou com a bola rolando
function liveBusy(S, but) { const b = new Set(); (S.season.pend || []).forEach(p => { if (p !== but && liveOn(p)) { b.add(p.h); b.add(p.a); } }); return b; }
function liveFree(S, p) { const b = liveBusy(S, p); return !b.has(p.h) && !b.has(p.a); }
// chama todos os jogos com os dois clubes livres; quem ainda tem mais jogos no mês entra antes, para a rodada acabar mais cedo
function liveCall(S, now) {
  const pend = S.season.pend || [], wait = pend.filter(p => p.st === "pre" && !p.autoAt); if (!wait.length) return false;
  const busy = liveBusy(S), left = {}; pend.forEach(p => { if (p.st !== "done") [p.h, p.a].forEach(c => { left[c] = (left[c] || 0) + 1; }); });
  const w = p => Math.max(left[p.h], left[p.a]) * 100 + left[p.h] + left[p.a], dl_ = now + (pend.some(p => p.st === "done") ? 8000 : 20000); let ch = false;
  wait.map((p, k) => [p, k]).sort((x, y) => w(y[0]) - w(x[0]) || x[1] - y[1]).forEach(([p]) => { if (busy.has(p.h) || busy.has(p.a)) return; busy.add(p.h); busy.add(p.a); p.autoAt = dl_; ch = true; });
  return ch;
}
function liveKick(S, p, now) {
  if (p.st !== "pre" || (now && !liveFree(S, p))) return false;
  const tk = c => { const t = tacOf(S, c) || TAC0; return { st: t.st || "eq", f: FORM[t.f] ? t.f : "433" }; };
  p.ms = [p.h, p.a].some(c => !liveCpu(S, c)) ? LIVE_MS_H : LIVE_MS; p.b = 0; p.gm = []; p.tk = { h: tk(p.h), a: tk(p.a) }; p.nx = {}; p.mv = {};
  p.sp = [susPen(S, p.h), susPen(S, p.a)]; // suspensos: pesam no 1º tempo
  p.st = "h1"; p.t0 = now; p.htAt = now + 45 * p.ms + 800;
  [["h", p.h], ["a", p.a]].forEach(([k, c]) => { if (liveCpu(S, c)) p.sty[k] = pick(S, Object.keys(STY)); }); // bot e time sem presidente: o jogo escolhe o estilo do 2º tempo
  return true;
}
function liveCpu(S, c) { const i = (S.managers || []).findIndex(m => m.club === c); return i < 0 || isBot(S, i); }
const liveGols = (p, k) => p.gm.filter(g => g[1] === k).length;
// força do clube na formação trocada durante o jogo (a prancheta dele não muda)
function formStr(S, cid, f) { const m = (S.managers || []).find(x => x.club === cid), t = m && m.tac; if (!m || (t || TAC0).f === f) return 0; const a = teamStr(S, cid); m.tac = Object.assign({}, t || TAC0, { f, xi: null }); const b = teamStr(S, cid); m.tac = t; return b - a; }
function liveLam(S, p) {
  const k = p.b < 9 && p.sp ? p.sp : [0, 0];
  return inComp(S, p, () => matchLam(S, p.h, p.a, { noSus: true, sth: p.tk.h.st, sta: p.tk.a.st, fh: p.tk.h.f, fa: p.tk.a.f, neutral: p.neutral, sh: SEASON_STR(S, p.h) + formStr(S, p.h, p.tk.h.f) - k[0], sa: SEASON_STR(S, p.a) + formStr(S, p.a, p.tk.a.f) - k[1] }));
}
// entra em campo o que foi pedido. Guarda só o minuto: o adversário sabe que mexeu, não o quê
function tatica(p, k, x) { const t = p.tk[k], n = Object.assign({}, t); if (x.st) n.st = x.st; if (x.f) n.f = x.f; if (n.st === t.st && n.f === t.f) return; p.tk[k] = n; (p.mv[k] = p.mv[k] || []).push(p.b * LB); }
function trocas(S, p, cpu, gols) {
  ["h", "a"].forEach(k => {
    if (p.nx[k]) { tatica(p, k, p.nx[k]); delete p.nx[k]; }
    if (!cpu(k) || p.b < 14) return; const d = (gols("h") - gols("a")) * (k === "h" ? 1 : -1); // o computador também mexe no fim
    if (d < 0 && p.tk[k].st !== "pressao" && rng(S) < 0.35) tatica(p, k, { st: "pressao" }); else if (d > 0 && p.b >= 16 && p.tk[k].st !== "retranca" && rng(S) < 0.35) tatica(p, k, { st: "retranca" });
  });
}
function liveBlock(S, p) {
  trocas(S, p, k => liveCpu(S, p[k]), k => liveGols(p, k));
  const L = liveLam(S, p), n = [];
  ["h", "a"].forEach((k, i) => { for (let g = poisson(S, L[i] / 18); g > 0; g--) n.push([p.b * LB + 1 + Math.floor(rng(S) * LB), k, scorerList(S, p[k], 1)[0]]); });
  p.gm = p.gm.concat(n.sort((x, y) => x[0] - y[0])); p.b++;
}
// partida salva pela versão antiga no 1º tempo ou no intervalo: aproveita o placar e segue no jeito novo
function liveVelho(S, p) {
  if (p.gm || (p.st !== "h1" && p.st !== "ht")) return; const t = c => { const x = tacOf(S, c) || TAC0; return { st: x.st || "eq", f: FORM[x.f] ? x.f : "433" }; };
  p.gm = []; [["h", p.sh], ["a", p.sa]].forEach(([k, l]) => (l || []).forEach(id => p.gm.push([1 + Math.floor(rng(S) * 44), k, id]))); p.gm.sort((x, y) => x[0] - y[0]);
  p.b = 9; p.tk = { h: t(p.h), a: t(p.a) }; p.nx = {}; p.mv = {};
}
function liveSecond(S, p, now) {
  while (p.b < 9) liveBlock(S, p);
  p.h1 = [liveGols(p, "h"), liveGols(p, "a")];
  ["h", "a"].forEach(k => { if (p.sty[k]) { const n = p.nx[k] || {}; p.nx[k] = Object.assign(n, { st: p.sty[k] }); } });
  p.st = "h2"; p.t2 = now; p.endAt = now + 45 * (p.ms || LIVE_MS) + 800;
}
// acabaram os 90 (ou 120) minutos. Devolve false se o jogo vai para a prorrogação
function liveClose(S, p, now) {
  const fh = liveGols(p, "h"), fa = liveGols(p, "a"), igual = p.dec && (p.agg ? fh + p.agg[0] === fa + p.agg[1] : fh === fa);
  if (igual && !p.n90) { p.n90 = [fh, fa]; p.endAt = p.t2 + 75 * (p.ms || LIVE_MS) + 800; return false; }
  let pens = null; if (igual) { const [lh, la] = liveLam(S, p); pens = penaltis(S, (Math.log(lh) - Math.log(la)) / 0.085); }
  p.sh = p.gm.filter(g => g[1] === "h").map(g => g[2]); p.sa = p.gm.filter(g => g[1] === "a").map(g => g[2]);
  const res = { h: p.h, a: p.a, gh: fh, ga: fa, sh: p.sh, sa: p.sa, live: p.id }; if (p.n90) res.et = 1; if (pens) res.p = pens;
  const c = S.season.comps[p.c];
  if (c && p.k == null) { // jogo de tabela: liga, fase de liga, grupo ou zona
    if (c.groups) { addRes(c.groups[p.g], res); c.groups[p.g] = sortTable(c.groups[p.g]); }
    else if (c.zones) { addRes(c.zones[p.g].table, res); c.zones[p.g].table = sortTable(c.zones[p.g].table); }
    else { addRes(c.table, res); if (c.kind === "cont") c.table = sortTable(c.table); }
  }
  logFx(S, p.c, p.lb || p.r, res); const f = (S.season.fx[p.h] || []).slice(-1)[0]; if (f) f.m = p.m;
  const f2 = (S.season.fx[p.a] || []).slice(-1)[0]; if (f2) f2.m = p.m;
  p.res = res; p.st = "done"; p.doneAt = now;
  addLog(S, `${p.big ? "Jogo grande" : "Clássico"}${c && c.kind !== "league" ? ` (${c.name})` : ""}: ${cs(S, p.h)} ${res.gh} x ${res.ga} ${cs(S, p.a)}${pens ? ` (${pens[0]} x ${pens[1]} nos pênaltis)` : ""}.`, "big");
  return true;
}
// joga de uma vez o que falta (pular os jogos, rodada simulada)
function liveRush(S, p, now) {
  if (p.st === "pre") liveKick(S, p, 0); liveVelho(S, p); if (p.st === "done") return; if (!p.gm) { p.st = "done"; return; }
  if (p.st !== "h2") liveSecond(S, p, now);
  do { const fim = p.n90 ? 24 : 18; while (p.b < fim) liveBlock(S, p); } while (!liveClose(S, p, now));
}
// pedido do técnico: no intervalo escolhe como volta; com a bola rolando, vale no próximo bloco
function liveMexe(p, k, a) {
  const st = STY[a.st] ? a.st : null, f = FORM[a.f] ? a.f : null; if (!p.tk || (!st && !f)) return false;
  if (p.st === "ht") { if (f) p.nx[k] = Object.assign({}, p.nx[k], { f }); if (st) p.sty[k] = st; return true; }
  if ((p.st !== "h1" && p.st !== "h2") || p.b >= (p.n90 ? 24 : p.dec ? 19 : 18)) return false;
  p.nx[k] = Object.assign({}, p.nx[k], st ? { st } : {}, f ? { f } : {}); return true;
}
/* ---------- clássico de copa ao vivo ----------
   A fase fica aberta (c.open) até o último clássico dela acabar; os outros resultados, o sorteio seguinte e a próxima fase saem depois. */
function inComp(S, p, fn) { const se = S.season, k0 = se.ck, c = se.comps[p.c]; se.ck = c ? c.kind : "league"; const r = fn(); se.ck = k0; return r; }
function atMonth(S, c, m, fn) { const se = S.season, k0 = se.ck, st = se.step; se.ck = c.kind; se.step = m; fn(); se.ck = k0; se.step = st; }
function isClassic(S, a, b) { return HUMAN(S, a) && HUMAN(S, b) && (S.managers || []).some((m, i) => !isBot(S, i)); }
/* Jogo grande: também vai ao vivo, mesmo sem dois presidentes. Final da Champions, da Libertadores e dos mundiais sempre;
   das quartas em diante nas continentais (oitavas no Super Mundial), semifinal e final das copas e supercopa, quando um presidente de verdade joga. */
function isBig(S, c, n, a, b) {
  const st = S.settings || {}; if (st.big === false || st.fast || !c || c.kind === "league") return false;
  const real = x => (S.managers || []).some((m, i) => m.club === x && !isBot(S, i)); if (!(S.managers || []).some((m, i) => !isBot(S, i))) return false;
  if (n === "Final" && ["ucl", "lib", "inter", "sm"].includes(c.id)) return true;
  if (!real(a) && !real(b)) return false;
  if (c.kind === "inter") return true;
  return n === "Final" || n === "Semifinal" || (c.kind === "cont" && n === "Quartas");
}
const goLive = (S, c, n, a, b) => isClassic(S, a, b) || isBig(S, c, n, a, b);
function addPend(S, p) { const se = S.season; se.pend = se.pend || []; se.pn = (se.pn || 0) + 1; se.pend.push(Object.assign({ id: se.pn, st: "pre", sty: {} }, p)); return se.pn; }
function cupPending(S) { const se = S.season; return (se.pend || []).some(p => p.st !== "done" && se.comps[p.c] && se.comps[p.c].kind !== "league"); }
function contLive(S, c, h, a, r, m, g) { if (!isClassic(S, h, a)) return false; addPend(S, { c: c.id, r, h, a, m, g }); return true; }
function pendLeg(S, c, O, t, i) {
  const two = O.legs === 2, k = t.r.length, last = !two || k === 1, r1 = t.r[0];
  t.pid = addPend(S, Object.assign({ c: c.id, r: O.n + (two ? k ? " · volta" : " · ida" : ""), lb: O.n, h: k ? t.b : t.a, a: k ? t.a : t.b, m: O.m, k: i }, O.neutral ? { neutral: 1 } : {}, last ? { dec: 1 } : {}, isClassic(S, t.a, t.b) ? {} : { big: 1 }, k ? { agg: [r1.ga, r1.gh] } : {}));
}
// joga uma fase do mata-mata. Devolve os confrontos, ou null se algum clássico foi para o ao vivo
function playRound(S, c, n, pairs, legs, neutral, rank, m, byes) {
  const ties = pairs.map(([a, b]) => { if (!goLive(S, c, n, a, b)) return tie(S, c.id, n, a, b, legs, neutral, rank); [a, b].forEach(x => reach(S, x, c.id, n, rank)); return { a, b, r: [], w: null, live: 1 }; });
  if (!ties.some(t => t.live)) return ties;
  const O = c.open = { n, ties, legs, neutral, m, byes: byes || [] }; ties.forEach((t, i) => { if (t.live) pendLeg(S, c, O, t, i); }); return null;
}
// depois que um clássico acaba: marca a volta, fecha a fase e segue a copa
function liveAfter(S) {
  const se = S.season; let ch = false;
  Object.values(se.comps).forEach(c => {
    if (c.late && !se.pend.some(p => p.c === c.id && p.st !== "done")) { c.late = 0; atMonth(S, c, 4, () => contDraw(S, c)); ch = true; }
    const O = c.open; if (!O) return; let wait = false;
    O.ties.forEach((t, i) => {
      if (!t.live || t.w) return; const p = se.pend.find(x => x.id === t.pid); if (p.st !== "done") { wait = true; return; }
      const r = Object.assign({}, p.res); delete r.live; t.r.push(r); ch = true;
      if (t.r.length < O.legs) { pendLeg(S, c, O, t, i); wait = true; return; }
      t.w = tieWinner(t.a, t.b, t.r); p.w = t.w;
    });
    if (wait) return;
    c.open = null; atMonth(S, c, O.m, () => {
      if (c.kind === "cup" || c.kind === "fase") { cupRound(S, c, O.n, O.ties, O.byes, O.m); stepCup(S, c, O.m); }
      else if (c.kind === "super") superEnd(S, c, O.ties[0]);
      else if (c.kind === "inter") worldRound(S, c, O.n, O.ties);
      else { closeKO(S, c, O.n, O.ties); if (O.m === 8) while (c.next && playKO(S, c)); }
    }); ch = true;
  });
  return ch;
}
function liveTick(S, now) {
  const se = S.season; if (!se || !se.pend) return false; let ch = false;
  se.pend.forEach(p => {
    liveVelho(S, p); const ms = p.ms || LIVE_MS;
    if (p.st === "h1") { while (p.b < 9 && now >= p.t0 + p.b * LB * ms) { liveBlock(S, p); ch = true; } if (now >= p.htAt) { p.h1 = [liveGols(p, "h"), liveGols(p, "a")]; p.st = "ht"; p.htDl = now + 20000; ch = true; } }
    if (p.st === "ht" && (now >= p.htDl || (p.sty.h && p.sty.a))) { liveSecond(S, p, now); ch = true; }
    if (p.st === "h2") {
      if (p.gm) while (p.b < (p.n90 ? 24 : 18) && now >= p.t2 + (p.b - 9) * LB * ms) { liveBlock(S, p); ch = true; }
      if (now >= p.endAt) { if (p.gm) liveClose(S, p, now); else { p.st = "done"; p.doneAt = now; } ch = true; }
    }
    if (p.st === "pre" && p.autoAt && now >= p.autoAt && liveKick(S, p, now)) ch = true;
  });
  if (ch) liveAfter(S);
  if (se.fin8 && !livePending(S)) { closeSeason(S); ch = true; } // acabaram os jogos de maio: vêm os mundiais e os prêmios
  return liveCall(S, now) || ch;
}
// jogos entre presidentes que cada um assiste no próprio aparelho (copas): 30 s a mais no relógio do mês para cada um, até 4
function watchExtra(S) {
  const se = S.season || {}, st = (se.step || 0) - 1, seen = new Set();
  (S.managers || []).forEach(m => ((se.fx || {})[m.club] || []).forEach(r => { if (r.m === st && !r.live && HUMAN(S, r.h) && HUMAN(S, r.a)) seen.add([r.c, r.r, r.h, r.a].join(":")); }));
  return Math.min(4, seen.size) * 30000;
}
function liveFinishAll(S, now) { const se = S.season; while (livePending(S)) { se.pend.forEach(p => { liveRush(S, p, now); }); liveAfter(S); } if (se.fin8) { closeSeason(S); if (livePending(S)) return liveFinishAll(S, now); } if (se.half4) closeHalf(S); }
// compatibilidade: simula até o meio (part 1) ou até o fim (part 2)
function simPart(S, part) { const to = part === 1 ? 5 : 9; while ((S.season.step || 0) < to) { liveFinishAll(S, 0); simStep(S); } liveFinishAll(S, 0); }
function stepLeague(S, c, s) {
  const r = lrng(S.season.seed ^ hash(c.id)); const rounds = c.gr ? rodadasD(S, c) : roundRobin(c.teams, c.teams.length <= 24, r);
  const from = c.rd || 0, to = c.gr ? SD_LF[s] || 10 : Math.round(rounds.length * LF[s]);
  const se = S.season, liveOK = (S.managers || []).filter((m, i) => !isBot(S, i)).length >= 1 && (S.managers || []).length > 1;
  // todo jogo entre presidentes da sala vai ao vivo (os maiores jogos da tabela primeiro)
  const cand = []; if (liveOK) for (let i = from; i < to; i++) rounds[i].forEach(([h, a]) => { if (HUMAN(S, h) && HUMAN(S, a)) cand.push([i, h, a]); });
  if (S.lv && S.settings.big !== false && !S.settings.fast) S.managers.forEach((m, k) => { // carreira livre: o jogo mais difícil do mês de cada presidente vai ao vivo
    if (isBot(S, k) || leagueOf(S, m.club) !== c.id || cand.some(x => x[1] === m.club || x[2] === m.club)) return; let b = null, bv = -99; for (let i = from; i < to; i++) rounds[i].forEach(([h, a]) => { if (h !== m.club && a !== m.club) return; const v = SEASON_STR(S, h === m.club ? a : h); if (v > bv) { bv = v; b = [i, h, a]; } }); if (b) cand.push(b); });
  const posOf = (() => { const t = sortTable(c.table).map(r => r[0]); return x => { const k = t.indexOf(x); return k < 0 ? 99 : k; }; })();
  const live = new Set(cand.sort((x, y) => (posOf(x[1]) + posOf(x[2])) - (posOf(y[1]) + posOf(y[2])) || x[0] - y[0]).slice(0, LIVE_CAP).map(x => x.join(":")));
  for (let i = from; i < to; i++) rounds[i].forEach(([h, a]) => {
    if (live.has([i, h, a].join(":"))) { se.pend = se.pend || []; se.pn = (se.pn || 0) + 1; se.pend.push(Object.assign({ id: se.pn, c: c.id, r: `Rodada ${i + 1}`, h, a, st: "pre", m: s, sty: {} }, S.lv && !(HUMAN(S, h) && HUMAN(S, a)) ? { big: 1 } : {})); return; }
    const res = playMatch(S, h, a); addRes(c.table, res); logFx(S, c.id, `Rodada ${i + 1}`, res);
  });
  c.rd = to; c.nr = rounds.length;
  if (s === 4) c.half = sortTable(c.table).map(x => x.slice());
  if (s === 8 && !c.gr && !(se.pend || []).some(p => p.c === c.id && p.st !== "done")) leagueClose(S, c);
}
function leagueClose(S, c) { if (c.champ) return; const t = sortTable(c.table); c.champ = t[0][0]; t.forEach((row, i) => reach(S, row[0], c.id, `${i + 1}º lugar`, 100 - i)); }
function livePending(S) { return (S.season.pend || []).some(p => p.st !== "done"); }
// fechamento da temporada (depois que o último clássico de maio terminou)
function closeSeason(S) { const se = S.season; Object.values(se.comps).forEach(c => { if (c.kind === "league" && (c.rd || 0) >= (c.nr || 1)) leagueClose(S, c); }); if (!worldStage(S)) { se.fin8 = 1; return; } se.fin8 = 0; finishSeason(S); seasonAwards(S); }
function closeHalf(S) { const se = S.season; Object.values(se.comps).forEach(c => { if (c.kind === "league") c.half = sortTable(c.table).map(x => x.slice()); }); se.half4 = 0; }
function drawCup(S, c) {
  const alive = c.alive; if (c.kind === "fase") return { n: KO_LABEL(alive.length), pairs: KO_PAIRS(alive), byes: [] };
  const F = c.pr && COPA_BR[alive.length];
  if (F) { const byes = c.pr.slice(0, alive.length - F[0]), sh = shuffle(S, alive.filter(x => !byes.includes(x))), pairs = []; for (let i = 0; i < sh.length; i += 2) pairs.push([sh[i], sh[i + 1]]); return { n: F[1], pairs, byes }; }
  let n = 1; while (n * 2 <= alive.length) n *= 2;
  let byes = [], play = alive;
  if (n !== alive.length) { const extra = alive.length - n; const sorted = alive.slice().sort((a, b) => SEASON_STR(S, b) - SEASON_STR(S, a)); byes = sorted.slice(0, alive.length - extra * 2); play = alive.filter(x => !byes.includes(x)); }
  const label = n === alive.length ? KO_LABEL(n) : "Preliminar", sh = shuffle(S, play), pairs = [];
  for (let i = 0; i < sh.length; i += 2) pairs.push([sh[i], sh[i + 1]]);
  return { n: label, pairs, byes };
}
function cupRound(S, c, n, ties, byes, s) {
  const show = ties.filter(t => HUMAN(S, t.a) || HUMAN(S, t.b) || c.alive.length <= 16);
  if (show.length) c.ko.push({ n, ties: show, m: s });
  c.next = null; c.alive = byes.concat(ties.map(t => t.w));
  if (c.kind === "fase") S.season.comps[SD].table.forEach(r => { if (c.alive.includes(r[0])) r[7]++; });
}
function stepCup(S, c, s) {
  const human = () => c.alive.some(t => HUMAN(S, t));
  const ct = c.kind === "fase" ? SDM_CT : CT, legs = c.kind === "fase" ? 2 : 1;
  while (c.alive.length > ct[s]) {
    const d = c.next || drawCup(S, c);
    const ties = playRound(S, c, d.n, d.pairs, legs, legs === 1 && d.n === "Final", RANK[d.n] || 0, s, d.byes); if (!ties) { c.next = d; return; }
    cupRound(S, c, d.n, ties, d.byes, s);
  }
  if (c.alive.length === 1 && !c.champ) { c.champ = c.alive[0]; reach(S, c.champ, c.id, "Campeão", 8); }
  // sorteio da próxima fase (só guarda onde interessa). Mês sem jogo da copa não refaz o sorteio: o confronto já definido continua valendo
  c.next = c.next || (c.alive.length > 1 && (human() || c.alive.length <= 8) ? drawCup(S, c) : null);
}
const KO_PAIRS = al => { const p = []; for (let i = 0; i < al.length; i += 2) p.push([al[i], al[i + 1]]); return p; };
function stepCont(S, c, s) {
  const se = S.season;
  if (s === 1) { // sorteio
    if (c.fmt === "swiss") { c.table = c.teams.map(emptyRow); c.teams.forEach(t => reach(S, t, c.id, "Fase de liga", 1)); }
    else if (c.fmt === "groups") {
      const r = lrng(se.seed ^ hash(c.id + "g")); const pots = c.teams.slice().sort((a, b) => SEASON_STR(S, b) - SEASON_STR(S, a)); const g = Array.from({ length: 8 }, () => []);
      for (let p = 0; p < 4; p++) lshuffle(r, pots.slice(p * 8, p * 8 + 8)).forEach((t, i) => g[i].push(t));
      c.gteams = g; c.groups = g.map(teams => teams.map(emptyRow)); c.teams.forEach(t => reach(S, t, c.id, "Fase de grupos", 1));
    } else if (c.fmt === "zones") {
      const z = { O: [], L: [] }; c.teams.forEach(t => { const q = AFC_Q.find(q => q[0] === W.L[W.C[t].lg].country); z[q ? q[2] : "O"].push(t); });
      c.zones = Object.entries(z).map(([k, teams]) => ({ z: k === "O" ? "Oeste" : "Leste", teams, table: teams.map(emptyRow) })); c.teams.forEach(t => reach(S, t, c.id, "Fase de liga", 1));
    } else if (c.fmt === "ko16") { const t = c.teams.slice().sort((a, b) => SEASON_STR(S, b) - SEASON_STR(S, a)); const al = []; for (let i = 0; i < 8; i++) al.push(t[i], t[15 - i]); c.next = { n: "Oitavas", pairs: KO_PAIRS(al) }; }
    c.drawn = true; return;
  }
  if (s >= 2 && s <= 4 && c.fmt !== "ko16") {
    const M = c.fmt === "groups" ? 6 : 8, from = c.md || 0, to = Math.ceil(M * (s - 1) / 3);
    const lbl = c.fmt === "groups" ? "rodada" : "Fase de liga";
    if (c.fmt === "swiss") { const rounds = roundRobin(c.teams, false, lrng(se.seed ^ hash(c.id))).slice(0, 8); for (let i = from; i < to; i++) rounds[i].forEach(([h, a]) => { if (contLive(S, c, h, a, `${lbl} ${i + 1}`, s, 0)) return; const res = playMatch(S, h, a); addRes(c.table, res); logFx(S, c.id, `${lbl} ${i + 1}`, res); }); c.table = sortTable(c.table); }
    if (c.fmt === "groups") c.gteams.forEach((teams, gi) => { const rr = roundRobin(teams, true, lrng(se.seed ^ hash(c.id + gi))); for (let i = from; i < to; i++) (rr[i] || []).forEach(([h, a]) => { if (contLive(S, c, h, a, `Grupo ${"ABCDEFGH"[gi]} · ${i + 1}ª rodada`, s, gi)) return; const res = playMatch(S, h, a); addRes(c.groups[gi], res); logFx(S, c.id, `Grupo ${"ABCDEFGH"[gi]} · ${i + 1}ª rodada`, res); }); c.groups[gi] = sortTable(c.groups[gi]); });
    if (c.fmt === "zones") c.zones.forEach((Z, zi) => { const rr = roundRobin(Z.teams, false, lrng(se.seed ^ hash(c.id + zi))).slice(0, 8); for (let i = from; i < to; i++) (rr[i] || []).forEach(([h, a]) => { if (contLive(S, c, h, a, `${lbl} ${i + 1}`, s, zi)) return; const res = playMatch(S, h, a); addRes(Z.table, res); logFx(S, c.id, `${lbl} ${i + 1}`, res); }); Z.table = sortTable(Z.table); });
    c.md = to;
    if (s === 4) { if ((se.pend || []).some(p => p.c === c.id && p.st !== "done")) c.late = 1; else contDraw(S, c); } // sorteio espera o último clássico
    return;
  }
  if (s >= 5 && c.next) { // mata-mata: uma fase por mês, e o que sobrar em maio
    let k = 0; while (c.next && (s === 8 || k < 1)) { if (!playKO(S, c)) return; k++; }
  }
}
// fim da primeira fase: sorteio do mata-mata
function contDraw(S, c) {
      if (c.fmt === "swiss") { const t = c.table.map(x => x[0]); const po = t.slice(8, 24); c.wait = t.slice(0, 8); c.next = { n: "Playoff", pairs: Array.from({ length: 8 }, (_, i) => [po[15 - i], po[i]]) }; }
      if (c.fmt === "groups") { const al = []; for (let i = 0; i < 8; i++) al.push(c.groups[i][0][0], c.groups[(i + 1) % 8][1][0]); c.next = { n: "Oitavas", pairs: KO_PAIRS(al) }; }
      if (c.fmt === "zones") { const al = []; c.zones.forEach(Z => { const t = Z.table.map(x => x[0]).slice(0, 8); for (let i = 0; i < 4; i++) al.push(t[i], t[7 - i]); }); c.next = { n: "Oitavas", pairs: KO_PAIRS(al) }; }
}
function playKO(S, c) {
  const d = c.next, n = d.pairs.length * 2, final = d.n === "Final";
  const legs = final ? 1 : c.fmt === "zones" && n <= 8 ? 1 : 2;
  const ties = playRound(S, c, d.n, d.pairs, legs, final, RANK[d.n] || 0, S.season.step || 0); if (!ties) return false;
  closeKO(S, c, d.n, ties); return true;
}
function closeKO(S, c, n, ties) {
  c.ko.push({ n, ties, m: S.season.step }); let al = ties.map(t => t.w);
  if (c.wait) { const w = al; al = []; for (let i = 0; i < 8; i++) al.push(c.wait[i], w[7 - i]); c.wait = null; }
  if (al.length === 1) { c.next = null; c.champ = al[0]; reach(S, c.champ, c.id, "Campeão", 8); }
  else c.next = { n: KO_LABEL(al.length), pairs: KO_PAIRS(al) };
}
// prêmios individuais do fim da temporada
function seasonAwards(S) {
  const se = S.season, A = []; const G = id => se.goals[id] || 0;
  const champOf = id => se.comps[id] && se.comps[id].champ;
  const big = new Set(["ucl", "lib", "inter", "sm"].map(champOf).filter(Boolean));
  const leagueChamps = new Set(Object.values(se.comps).filter(c => c.kind === "league" && W.L[c.lg] && W.L[c.lg].tier === 1).map(c => c.champ));
  const score = p => p.o + G(p.id) * 0.25 + (big.has(p.c) ? 4 : 0) + (leagueChamps.has(p.c) ? 2 : 0) + (p.pos === "GOL" ? -3 : 0);
  let best = null, bv = -1;
  Object.keys(W.P).forEach(k => { const b = W.P[k]; if (b.o < 82) return; const p = pl(S, b.id); if (!p || p.ret) return; const v = score(p); if (v > bv) { bv = v; best = p; } });
  if (best) A.push({ n: "Bola de Ouro", pid: best.id, c: best.c, v: `${best.o} de over, ${G(best.id)} gols` });
  const lgs = [...new Set((S.managers || []).map(m => leagueOf(S, m.club)))];
  lgs.forEach(lg => {
    const c = se.comps[lg]; if (!c) return; const t = sortTable(c.table), n = t.length, posOf = cid => t.findIndex(r => r[0] === cid);
    const ps = [].concat(...c.teams.map(cid => roster(S, cid).map(id => pl(S, id)).filter(Boolean)));
    const sc = p => p.o + G(p.id) * 0.3 + (n - posOf(p.c)) / n * 4;
    const mvp = ps.slice().sort((a, b) => sc(b) - sc(a))[0]; if (mvp) A.push({ n: `Melhor jogador · ${c.name}`, pid: mvp.id, c: mvp.c, lg, v: `${G(mvp.id)} gols, ${posOf(mvp.c) + 1}º lugar com o time` });
    const top = (se.top[lg] || [])[0]; if (top) A.push({ n: `Artilheiro · ${c.name}`, pid: top[0], c: top[2], lg, v: `${top[1]} gols` });
    const yg = ps.filter(p => p.age <= 21).sort((a, b) => sc(b) - sc(a))[0]; if (yg) A.push({ n: `Revelação · ${c.name}`, pid: yg.id, c: yg.c, lg, v: `${yg.age} anos, ${yg.o} de over` });
    const wall = t.slice().sort((a, b) => a[6] - b[6])[0]; const gk = wall && bestXI(S, wall[0]).xi[0]; if (gk) A.push({ n: `Luva de Ouro · ${c.name}`, pid: gk, c: wall[0], lg, v: `${wall[6]} gols sofridos em ${wall[1]} jogos` });
  });
  se.awards = A; se.toty = {};
  lgs.forEach(lg => {
    const c = se.comps[lg]; if (!c) return; const t = sortTable(c.table), n = t.length, posOf = cid => t.findIndex(r => r[0] === cid);
    const ps = [].concat(...c.teams.map(cid => roster(S, cid).map(id => pl(S, id)).filter(p => p && !p.ret)));
    const used = new Set(); se.toty[lg] = POS11.map(slot => { const b = ps.filter(p => !used.has(p.id)).sort((x, y) => (fitOvr(y, slot) + G(y.id) * 0.25 + (n - posOf(y.c)) / n * 3) - (fitOvr(x, slot) + G(x.id) * 0.25 + (n - posOf(x.c)) / n * 3))[0]; if (b) used.add(b.id); return b ? b.id : null; });
  });
}
function playSuper(S, c) { const t = playRound(S, c, "Final", [c.teams], 1, true, 7, 0); if (t) superEnd(S, c, t[0]); }
function superEnd(S, c, t) { c.ko = [{ n: "Final", ties: [t] }]; c.champ = t.w; reach(S, t.w, c.id, "Campeão", 8); }
function simSupers(S) {
  const se = S.season, ch = se.supers; se.comps.sup = { id: "sup", kind: "super", name: "Supercopas", list: [] };
  Object.entries(ch.league || {}).forEach(([lg, champ]) => {
    const L = W.L[lg]; if (!L || L.tier !== 1) return; const cupW = ch.cup && ch.cup[L.country]; let b = cupW;
    if (!b || b === champ) b = ch.vice && ch.vice[lg]; if (!b || !W.C[b]) return;
    const id = "sc:" + L.country; const human = HUMAN(S, champ) || HUMAN(S, b);
    se.comps[id] = { id, kind: "super", name: `Supercopa ${L.country === "Brasil" ? "do Brasil" : L.country === "Inglaterra" ? "da Inglaterra (Community Shield)" : "- " + L.country}`, teams: [champ, b], ko: [], hide: !human };
    playSuper(S, se.comps[id]);
  });
  [["usc", "Supercopa da UEFA", ch.cont && ch.cont.ucl, ch.cont && ch.cont.uel], ["rec", "Recopa Sul-Americana", ch.cont && ch.cont.lib, ch.cont && ch.cont.sula]].forEach(([id, name, a, b]) => {
    if (!a || !b || a === b) return; se.comps[id] = { id, kind: "super", name, teams: [a, b], ko: [] }; playSuper(S, se.comps[id]);
  });
  delete se.comps.sup;
}
/* ---------- mundiais: depois das finais de maio ----------
   Intercontinental: toda temporada, com os campeões continentais. Super Mundial: 32 clubes, de 4 em 4 anos (2029, 2033, 2037...), como na vida real.
   worldStage devolve true quando acabou; se algum jogo foi para o ao vivo, devolve false e continua daqui depois. */
const SM_Q = { UEFA: 14, CONMEBOL: 8, CONCACAF: 5, AFC: 5 }; // o jogo não tem clubes da África e da Oceania: as 6 vagas deles e do país-sede foram divididas
const SM_KO = [[0, 1], [2, 3], [4, 5], [6, 7], [1, 0], [3, 2], [5, 4], [7, 6]]; // 1º do grupo x 2º do grupo ao lado
function smYear(S, year) { const k = S.settings.sm || "real"; return k === "todo" || (k === "real" && (year + 1) % 4 === 2029 % 4); }
const confDe = (S, c) => { const L = W.L[leagueOf(S, c)]; return L ? L.conf : ""; }, paisDe = (S, c) => { const L = W.L[leagueOf(S, c)]; return L ? L.country : ""; };
// pontos de campanha nas continentais: valem 100% na temporada e caem 20% por ano
function smRank(S) {
  const rk = S.w.rk = S.w.rk || {}; Object.keys(rk).forEach(k => { rk[k] = Math.round(rk[k] * 8) / 10; if (rk[k] < 0.3) delete rk[k]; });
  Object.values(S.season.comps).forEach(c => { if (c.kind !== "cont") return; const k = ["ucl", "lib", "acl", "ccc"].includes(c.id) ? 1 : 0.5, best = {}; (c.ko || []).forEach(r => r.ties.forEach(t => [t.a, t.b].forEach(x => { best[x] = Math.max(best[x] || 0, { Playoff: 0.5, Oitavas: 1, Quartas: 2, Semifinal: 3, Final: 4 }[r.n] || 0); }))); if (c.champ) best[c.champ] = 6; Object.entries(best).forEach(([x, v]) => { rk[x] = Math.round(((rk[x] || 0) + v * k) * 10) / 10; }); });
}
// campeões continentais das últimas 4 temporadas: vaga garantida (quem ganhou duas vezes ocupa uma vaga só)
function smChamps(S) {
  const out = [], n = S.w.n || 0, T = S.w.tit || {}; for (let k = Math.max(0, n - 3); k < n; k++) Object.entries(T[k] || {}).forEach(([c, t]) => { if (/[ubo]/.test(t) && !out.includes(+c)) out.push(+c); });
  ["ucl", "lib", "ccc", "acl"].forEach(id => { const c = S.season.comps[id]; if (c && c.champ && !out.includes(c.champ)) out.push(c.champ); });
  return out;
}
function smTeams(S) {
  const champs = smChamps(S), rk = S.w.rk || {}, val = c => SEASON_STR(S, c) + (rk[c] || 0) * 1.2, all = [];
  Object.entries(SM_Q).forEach(([conf, q]) => {
    const pais = {}, inn = [], put = c => { inn.push(c); const p = paisDe(S, c); pais[p] = (pais[p] || 0) + 1; }; champs.filter(c => confDe(S, c) === conf).slice(0, q).forEach(put);
    const L = Object.values(W.C).map(c => c.id).filter(c => { const l = W.L[leagueOf(S, c)]; return l && l.conf === conf && l.tier === 1 && !inn.includes(c); }).sort((a, b) => val(b) - val(a));
    L.forEach(c => { if (inn.length < q && (pais[paisDe(S, c)] || 0) < 2) put(c); }); // no máximo 2 por país, fora os campeões
    L.forEach(c => { if (inn.length < q && !inn.includes(c)) put(c); }); inn.forEach(c => all.push(c));
  });
  return { teams: all, champs: champs.filter(c => all.includes(c)) };
}
function smStart(S) {
  const se = S.season, { teams, champs } = smTeams(S), ord = teams.slice().sort((a, b) => SEASON_STR(S, b) - SEASON_STR(S, a)), g = Array.from({ length: 8 }, () => []);
  // 4 potes por força; times do mesmo continente só se repetem no grupo quando não há outro jeito (a Europa tem 14 clubes para 8 grupos)
  for (let p = 0; p < 4; p++) shuffle(S, ord.slice(p * 8, p * 8 + 8)).sort((a, b) => (confDe(S, a) === "UEFA") - (confDe(S, b) === "UEFA")).forEach(t => {
    const cf = confDe(S, t), free = g.filter(x => x.length === p), cost = x => x.filter(y => confDe(S, y) === cf).length * 10 + x.filter(y => paisDe(S, y) === paisDe(S, t)).length * 100 + (HUMAN(S, t) ? x.filter(y => HUMAN(S, y)).length * 5 : 0);
    free.sort((a, b) => cost(a) - cost(b))[0].push(t);
  });
  const c = se.comps.sm = { id: "sm", kind: "inter", name: `Super Mundial ${se.year + 1}`, teams, champs, ko: [], gteams: g, groups: g.map(t => t.map(emptyRow)), md: 0, drawn: true };
  teams.forEach(t => reach(S, t, "sm", "Fase de grupos", 1)); addLog(S, `Começa o ${c.name}, com 32 clubes!`, "big"); return c;
}
function smGroups(S, c) {
  c.gteams.forEach((teams, gi) => { roundRobin(teams, false, lrng(S.season.seed ^ hash("sm" + gi))).slice(0, 3).forEach((rd, i) => rd.forEach(([h, a]) => {
    const r = `Grupo ${"ABCDEFGH"[gi]} · ${i + 1}ª rodada`; if (isClassic(S, h, a)) { addPend(S, { c: c.id, r, h, a, m: 8, g: gi, neutral: 1 }); return; }
    const res = playMatch(S, h, a, { neutral: true }); addRes(c.groups[gi], res); logFx(S, c.id, r, res);
  })); c.groups[gi] = sortTable(c.groups[gi]); }); c.md = 3;
}
function interStart(S) {
  const se = S.season, ch = id => se.comps[id] && se.comps[id].champ, a = ch("acl"), b = ch("ccc"), l = ch("lib"), u = ch("ucl"); if (!u || !l) return null;
  return (se.comps.inter = { id: "inter", kind: "inter", name: "Copa Intercontinental", teams: [a, b, l, u].filter(Boolean), l, u, ko: [], next: a && b ? { n: "Copa Desafio", pairs: [[a, b]] } : { n: "Final", pairs: [[l, u]] } });
}
const RANK_W = { "Copa Desafio": 4, "Derby das Américas": 5 };
function worldRound(S, c, n, ties) {
  c.ko.push({ n, ties, m: 8 }); const al = ties.map(t => t.w); c.next = null;
  if (n === "Copa Desafio") c.next = { n: "Derby das Américas", pairs: [[al[0], c.l]] };
  else if (n === "Derby das Américas") c.next = { n: "Final", pairs: [[al[0], c.u]] };
  else if (al.length === 1) { c.champ = al[0]; reach(S, c.champ, c.id, "Campeão", 8); addLog(S, `${cn(S, c.champ)} é campeão: ${c.name}!`, "big"); }
  else c.next = { n: KO_LABEL(al.length), pairs: KO_PAIRS(al) };
}
function worldPlay(S, c) {
  if (c.groups) {
    if (!c.md) atMonth(S, c, 8, () => smGroups(S, c));
    if ((S.season.pend || []).some(p => p.c === c.id && p.st !== "done")) return false;
    if (!c.ko.length && !c.next && !c.open) c.next = { n: "Oitavas", pairs: SM_KO.map(([x, y]) => [c.groups[x][0][0], c.groups[y][1][0]]) };
  }
  while (!c.champ) {
    if (c.open || !c.next) return false; const d = c.next; let ties;
    atMonth(S, c, 8, () => { ties = playRound(S, c, d.n, d.pairs, 1, true, RANK[d.n] || RANK_W[d.n] || 0, 8); if (ties) worldRound(S, c, d.n, ties); }); if (!ties) return false;
  }
  return true;
}
function worldStage(S) {
  const se = S.season; if (!se.wd) { se.wd = 1; if (!se.comps.inter) interStart(S); }
  if (se.comps.inter && !worldPlay(S, se.comps.inter)) return false;
  if (se.wd === 1) { se.wd = 2; smRank(S); if (career(S) && smYear(S, se.year)) smStart(S); }
  return !se.comps.sm || worldPlay(S, se.comps.sm);
}
// artilharia: guarda só o que importa (top 15 de cada liga e copa continental + jogadores dos humanos)
function compactGoals(S) {
  const se = S.season, G = se.goals, keep = {};
  const humanP = new Set(); (S.managers || []).forEach(m => roster(S, m.club).forEach(id => humanP.add(id)));
  const byLg = {};
  Object.entries(G).forEach(([pid, g]) => { const p = pl(S, +pid); if (!p) return; const lg = leagueOf(S, p.c); (byLg[lg] = byLg[lg] || []).push([+pid, g]); if (humanP.has(+pid)) keep[pid] = g; });
  se.top = {};
  Object.entries(byLg).forEach(([lg, arr]) => { arr.sort((a, b) => b[1] - a[1]); se.top[lg] = arr.slice(0, 15).map(([pid, g]) => [pid, g, pl(S, pid).c]); arr.slice(0, 60).forEach(([pid, g]) => keep[pid] = g); });
  se.goals = keep;
}
// fim da temporada: campeões, ordem final de cada liga, títulos dos humanos
function finishSeason(S) {
  const se = S.season; const champs = { league: {}, vice: {}, cup: {}, cont: {} };
  Object.values(se.comps).forEach(c => {
    if (c.kind === "league") { const t = sortTable(c.table); c.final = t; champs.league[c.lg] = t[0][0]; champs.vice[c.lg] = t[1] && t[1][0]; S.w.order = S.w.order || {}; S.w.order[c.lg] = t.map(x => x[0]); }
    if (c.kind === "cup" && c.champ) champs.cup[c.country] = c.champ;
    if (c.kind === "cont" && c.champ) champs.cont[c.id] = c.champ;
  });
  se.champs = champs;
  se.titles = [];
  Object.values(se.comps).forEach(c => { if (c.champ && c.kind !== "fase" && HUMAN(S, c.champ)) se.titles.push({ comp: c.id, name: c.name, cid: c.champ }); });
  Object.values(se.comps).forEach(c => { if (c.kind === "cup" && !c.teams.some(t => HUMAN(S, t))) { c.teams = []; c.alive = []; } }); // copas sem humanos: só o campeão
}

/* ================= CARTAS ================= */
const SULAM = ["Brasil", "Argentina", "Uruguai", "Colômbia", "Chile", "Paraguai", "Perú", "Peru", "Equador", "Bolívia", "Venezuela"];
// o Transfermarkt escreve alguns países do jeito de Portugal
const NAT_OF = { "Polônia": "Polónia", "Romênia": "Roménia", "Rep. Tcheca": "República Checa", "Suíça": "Suiça", "Peru": "Perú", "Catar": "Qatar", "Emirados Árabes": "Emirados Árabes Unidos", "Eslováquia": "Eslováquia" };
const natOf = country => NAT_OF[country] || country;
const AFRICA = ["Senegal", "Costa do Marfim", "Nigéria", "Gana", "Camarões", "Marrocos", "Argélia", "Egito", "Tunísia", "Mali", "Guiné", "RD do Congo", "Congo", "Burkina Faso", "África do Sul", "Angola", "Cabo Verde", "Gabão", "Zâmbia", "Zimbabué", "Gâmbia", "Guiné Bissau", "Togo", "Benim", "Quénia", "Etiópia", "Moçambique", "Serra Leoa", "Libéria", "Mauritânia", "Comores", "Madagascar", "Uganda", "Tanzânia", "Sudão", "Líbia", "Níger", "Chade", "Ruanda", "Burundi", "Guiné Equatorial", "Namíbia"];
const ENG_LEAGUES = ["GB1", "GB2", "GB3", "GB4"];
const DEF_POS = ["GOL", "LD", "ZAG", "LE"], MID_POS = ["VOL", "MC", "MEI"], ATK_POS = ["PE", "PD", "ATA"];
// presidencial: metas da diretoria. t = "mkt" (confere no fim do mercado) ou "fim" (fim da temporada, só no modo carreira)
// m = em qual modo aparece: "all", "one" (prateleiras ouro/prata/bronze) ou "car" (veteranos/auge/promessas)
const PRES = {
  pais: { t: "mkt", txt: (L) => `Traga pelo menos 3 jogadores do país da liga (${L ? L.country : ""}).`, ok: x => x.buys.filter(b => b.nat === natOf(x.L.country)).length >= 3 },
  pais1: { t: "mkt", txt: (L) => `Valorize a prata da casa: contrate pelo menos 1 jogador do país da liga (${L ? L.country : ""}).`, ok: x => x.buys.some(b => b.nat === natOf(x.L.country)) },
  sulam: { t: "mkt", txt: () => "Traga pelo menos um jogador sul-americano.", ok: x => x.buys.some(b => SULAM.includes(b.nat)) },
  sulam2: { t: "mkt", txt: () => "Raça sul-americana: contrate 2 sul-americanos.", ok: x => x.buys.filter(b => SULAM.includes(b.nat)).length >= 2 },
  afr: { t: "mkt", txt: () => "Contrate pelo menos um jogador africano.", ok: x => x.buys.some(b => AFRICA.includes(b.nat)) },
  br2: { t: "mkt", txt: () => "Traga 2 brasileiros para o elenco.", ok: x => x.buys.filter(b => b.nat === "Brasil").length >= 2 },
  nac4: { t: "mkt", txt: () => "Elenco global: contrate jogadores de 5 nacionalidades diferentes.", ok: x => new Set(x.buys.map(b => b.nat)).size >= 5 },
  noBronzeAtk: { t: "mkt", m: "one", txt: () => "Ataque de primeira: contrate pelo menos 1 atacante (PE, PD ou centroavante), e nenhum de bronze.", quebra: x => x.buys.some(b => b.tier === "bronze" && ATK_POS.includes(b.slot)), ok: x => x.buys.some(b => ATK_POS.includes(b.slot)), live: 1 },
  noPromAtk: { t: "mkt", m: "car", txt: () => "Ataque pronto: contrate pelo menos 1 atacante (PE, PD ou centroavante), e nenhum da categoria Promessas.", quebra: x => x.buys.some(b => b.cat === "prom" && ATK_POS.includes(b.slot)), ok: x => x.buys.some(b => ATK_POS.includes(b.slot)), live: 1 },
  reform: { t: "mkt", txt: () => "Reformulação de elenco: contrate em todas as rodadas do mercado daqui pra frente (pode falhar em uma).", quebra: x => x.rounds.filter(r => !x.buys.some(b => b.r === r)).length > 1, ok: () => true, live: 1 },
  craque: { t: "mkt", txt: (L, S) => `Traga um craque: um jogador de ${cqOf(S)}+ de over.`, ok: x => x.buys.some(b => b.o >= cqOf(x.S)) },
  base: { t: "mkt", txt: () => "Aposta na base: contrate 2 jogadores com 21 anos ou menos.", ok: x => x.buys.filter(b => b.age <= 21).length >= 2 },
  vet2: { t: "mkt", txt: () => "Queremos experiência: contrate 2 jogadores com 30 anos ou mais.", ok: x => x.buys.filter(b => b.age >= 30).length >= 2 },
  cofre: { t: "mkt", txt: () => "Cofre cheio: termine o mercado com pelo menos 20% do orçamento inicial.", ok: x => x.m.money >= x.m.budget0 * 0.2 },
  gasta: { t: "mkt", txt: () => "Torra tudo: termine o mercado com menos de 10% do orçamento inicial.", ok: x => x.m.money < x.m.budget0 * 0.1 },
  fiel: { t: "mkt", txt: () => "Fidelidade: não venda nenhum titular por 5 rodadas do mercado.", quebra: x => x.sells.some(s => s.r <= x.c.from + 5 && !s.forced && !s.bench), ok: () => true, live: 1 },
  pl2: { t: "mkt", txt: () => "Mercado inglês: contrate 2 jogadores que jogam na Inglaterra.", ok: x => x.buys.filter(b => ENG_LEAGUES.includes(leagueOf(x.S, b.from))).length >= 2 },
  mesmaLiga: { t: "mkt", txt: () => "Conhece o campeonato: contrate 2 jogadores que já jogam na sua liga.", ok: x => x.buys.filter(b => leagueOf(x.S, b.from) === x.lg).length >= 2 },
  ouro2: { t: "mkt", m: "one", txt: () => "Só prateleira de cima: contrate pelo menos 2 jogadores de ouro.", ok: x => x.buys.filter(b => b.tier === "ouro").length >= 2 },
  economia: { t: "mkt", txt: () => "Pé no freio: faça pelo menos 2 contratações, e nenhuma acima de 25% do orçamento inicial.", quebra: x => x.buys.some(b => b.price > x.m.budget0 * 0.25), ok: x => x.buys.length >= 2, live: 1 },
  bomba: { t: "mkt", txt: () => "Contratação bomba: faça uma contratação de pelo menos 25% do orçamento inicial.", ok: x => x.buys.some(b => b.price >= x.m.budget0 * 0.25) },
  media3: { t: "mkt", txt: () => "Time mais forte: suba a média do time titular em pelo menos 3 pontos.", ok: x => x.x.avg >= (x.c.base || 0) + 3 },
  jovem: { t: "mkt", txt: () => "Time jovem: termine o mercado com média de idade dos titulares até 26 anos.", ok: x => x.x.age <= 26 },
  defesa2: { t: "mkt", txt: () => "Mude pelo menos 2 jogadores da linha de defesa (goleiro, laterais e zagueiros).", ok: x => x.buys.filter(b => DEF_POS.includes(b.slot)).length >= 2 },
  meio: { t: "mkt", txt: () => "Troque o meio-campo inteiro: contrate volante, meio-campo e meia.", ok: x => MID_POS.every(p => x.allBuys.some(b => b.slot === p)) },
  ataque: { t: "mkt", txt: () => "Troque o trio de ataque: contrate ponta esquerda, ponta direita e centroavante.", ok: x => ATK_POS.every(p => x.allBuys.some(b => b.slot === p)) },
  goleiro: { t: "mkt", txt: () => "Paredão: contrate um goleiro novo.", ok: x => x.allBuys.some(b => b.slot === "GOL") },
  leilao: { t: "mkt", txt: () => "Ganhe pelo menos um leilão.", ok: x => (x.mk.aucWon[x.mi] || []).some(r => r > x.c.from) },
  semLeilao: { t: "mkt", txt: () => "Diretoria pão-dura: faça pelo menos 2 contratações sem dar nenhum lance em leilão.", quebra: x => ((x.mk.aucBid || {})[x.mi] || []).some(r => r > x.c.from), ok: x => x.buys.length >= 2, live: 1 },
  vendeCaro: { t: "mkt", txt: () => "Faça caixa: venda um titular por pelo menos 10% do orçamento inicial.", ok: x => x.allSells.some(s => !s.bench && s.price >= x.m.budget0 * 0.1) },
  mantem: { t: "mkt", txt: () => "Identidade: termine o mercado com pelo menos 4 titulares que já eram do clube.", ok: x => x.x.ps.filter(p => (x.mk.xi0[x.mi] || []).includes(p.id)).length >= 4 },
  superProm: { t: "mkt", m: "car", txt: (L, S) => `Queremos uma super promessa: contrate alguém de até 23 anos com potencial ${cpOf(S)}+.`, ok: x => x.buys.some(b => b.age <= 23 && ((b.pot || 0) >= cpOf(x.S) || (!x.S.cp && b.shelf === 1))) },
  auge2: { t: "mkt", m: "car", txt: () => "Queremos 2 jogadores no auge para melhorar o time logo.", ok: x => x.buys.filter(b => b.cat === "auge").length >= 2 },
  vet1: { t: "mkt", m: "car", txt: () => "Voz da experiência: contrate pelo menos 1 veterano.", ok: x => x.buys.some(b => b.cat === "vet") },
  prom2: { t: "mkt", m: "car", txt: () => "Olho no futuro: contrate 2 promessas.", ok: x => x.buys.filter(b => b.cat === "prom").length >= 2 },
  ucl: { t: "mkt", txt: () => "Queremos um campeão da Champions League no elenco.", ok: x => x.buys.some(b => b.tt && b.tt.u) },
  mundo: { t: "mkt", txt: () => "Traga um campeão do mundo (Copa do Mundo).", ok: x => x.buys.some(b => b.tt && b.tt.w) },
  liberta: { t: "mkt", txt: () => "Traga um campeão da Libertadores.", ok: x => x.buys.some(b => b.tt && b.tt.b) },
  selecao: { t: "mkt", txt: () => "Campeão por seleção: traga quem já ganhou Copa do Mundo, Euro ou Copa América.", ok: x => x.buys.some(b => b.tt && (b.tt.w || b.tt.e || b.tt.a)) },
  liga2: { t: "mkt", txt: () => "Mentalidade vencedora: traga 3 jogadores que já foram campeões nacionais.", ok: x => x.buys.filter(b => b.tt && b.tt.l).length >= 3 },
  multi: { t: "mkt", txt: () => "Colecionador de taças: traga um jogador com 5 ou mais títulos de liga.", ok: x => x.buys.some(b => b.tt && b.tt.l >= 5) },
  semTitulo: { t: "mkt", txt: () => "Fome de vencer: faça pelo menos 2 contratações, e nenhuma pode ter título de liga nacional.", quebra: x => x.buys.some(b => b.tt && b.tt.l), ok: x => x.buys.length >= 2, live: 1 },
  gringo: { t: "mkt", txt: (L) => `Legião estrangeira: contrate 3 jogadores de fora do país da liga (${L ? L.country : ""}).`, ok: x => x.buys.filter(b => b.nat !== natOf(x.L.country)).length >= 3 },
  sub23: { t: "mkt", txt: () => "Sangue novo: contrate pelo menos 1 jogador com 23 anos ou menos.", ok: x => x.buys.some(b => b.age <= 23) },
  garimpo: { t: "mkt", txt: () => "Garimpo: faça 2 contratações de até 6% do orçamento inicial cada.", ok: x => x.buys.filter(b => b.price <= x.m.budget0 * 0.06).length >= 2 },
  camisa9: { t: "mkt", txt: () => "Camisa 9: contrate um centroavante.", ok: x => x.allBuys.some(b => b.slot === "ATA") },
  lateral: { t: "mkt", txt: () => "Lateral de seleção: contrate um lateral (direito ou esquerdo).", ok: x => x.allBuys.some(b => b.slot === "LD" || b.slot === "LE") },
  zaga: { t: "mkt", txt: () => "Xerife: contrate um zagueiro.", ok: x => x.allBuys.some(b => b.slot === "ZAG") },
  vende1: { t: "mkt", txt: () => "Renovação: venda pelo menos um titular durante o mercado.", ok: x => x.allSells.some(s => !s.bench) },
  media1: { t: "mkt", txt: () => "Time mais forte: suba a média do time titular em pelo menos 1 ponto.", ok: x => x.x.avg >= (x.c.base || 0) + 1 },
  saldo: { t: "fim", txt: () => "Termine a liga com saldo de gols positivo.", ok: x => x.row && x.row[5] > x.row[6] },
  vitorias: { t: "fim", txt: () => "Vença pelo menos 45% dos jogos da liga.", ok: x => x.row && x.row[2] >= x.row[1] * 0.45 },
  semZ4: { t: "fim", txt: () => "Fuja do rebaixamento: termine fora das 4 últimas posições da liga.", ok: x => x.pos > 0 && x.pos <= x.n - 4 },
  titulo: { t: "fim", txt: () => "Ganhe pelo menos um título na temporada.", ok: x => (x.se.titles || Object.values(x.se.comps).filter(c => c.champ).map(c => ({ cid: c.champ }))).some(t => t.cid === x.m.club) },
  top4: { t: "fim", txt: () => "Termine entre os 4 primeiros da liga.", ok: x => x.pos > 0 && x.pos <= 4 },
  metade: { t: "fim", txt: () => "Termine na metade de cima da tabela.", ok: x => x.pos > 0 && x.pos <= Math.ceil(x.n / 2) },
  cont: { t: "fim", txt: () => "Chegue às quartas de final da competição continental.", ok: x => melhorFase(x, k => CONT[k]) >= 5 },
  copa: { t: "fim", txt: () => "Chegue pelo menos às quartas da copa nacional.", ok: x => melhorFase(x, k => k.startsWith("cup:")) >= 5 },
  artil: { t: "fim", txt: () => "Tenha um jogador com 20+ gols na temporada.", ok: x => (golsDe(x)[0] || 0) >= 20 },
  gols: { t: "fim", txt: () => "Ataque avassalador: termine a liga com pelo menos 1,6 gol por jogo.", ok: x => x.row && x.row[5] >= x.row[1] * 1.6 },
  defesa: { t: "fim", txt: () => "Muralha: sofra no máximo 1,1 gol por jogo na liga.", ok: x => x.row && x.row[6] <= x.row[1] * 1.1 },
  rival: { t: "fim", txt: (L, S, m) => `Termine a liga na frente do ${m && m.rival != null && S.managers[m.rival] ? S.managers[m.rival].team : "rival sorteado"}.`, ok: x => { const r = x.S.managers[x.m.rival]; if (!r) return true; const t = x.table.map(r => r[0]); const a = t.indexOf(x.m.club), b = t.indexOf(r.club); return b < 0 || a < b; } }
};
// melhor fase alcançada (5 quartas, 6 semi, 7 final, 8 campeão) nas competições que passam no filtro
function melhorFase(x, f) { return Math.max(0, ...Object.entries((x.se.reach || {})[x.m.club] || {}).filter(([k]) => f(k)).map(([, v]) => v[1])); }
function jogosDe(x, liga) { return ((x.se.fx || {})[x.m.club] || []).filter(r => !liga || r.c === x.lg).map(r => { const casa = r.h === x.m.club, gp = casa ? r.gh : r.ga, gc = casa ? r.ga : r.gh, g = r.p ? (casa ? r.p[0] > r.p[1] : r.p[1] > r.p[0]) : gp > gc; return { casa, gp, gc, v: g, d: !g && (gp < gc || !!r.p), adv: casa ? r.a : r.h }; }); }
function golsDe(x) { return roster(x.S, x.m.club).map(id => (x.se.goals || {})[id] || 0).sort((a, b) => b - a); }
const totTit = t => Object.values(t || {}).reduce((a, b) => a + b, 0);
const CARD_POS = { goleiro: ["GOL"], camisa9: ["ATA"], lateral: ["LD", "LE"], zaga: ["ZAG"], defesa2: DEF_POS, meio: MID_POS, ataque: ATK_POS, corrE: ["LE", "PE"], corrD: ["LD", "PD"], espinha: ["GOL", "ZAG", "VOL", "MC", "ATA"] };
/* ---------- regiões, para as cartas de nacionalidade ---------- */
const NORDICO = ["Dinamarca", "Noruega", "Suécia", "Finlândia", "Islândia"], IBERICO = ["Espanha", "Portugal"], PLATINO = ["Argentina", "Uruguai"], ESCOLA = ["França", "Alemanha", "Itália", "Holanda"];
const ASIA = ["Japão", "Coreia do Sul", "Irão", "Arábia Saudita", "Austrália", "Uzbequistão", "China", "Qatar", "Iraque", "Emirados Árabes Unidos", "Indonésia", "Jordânia", "Índia"], NORTE = ["Estados Unidos", "México", "Canadá", "Jamaica", "Costa Rica", "Panamá", "Honduras", "Curaçau", "Haiti", "Guatemala", "El Salvador"];
const LESTE = ["Croácia", "Sérvia", "Polónia", "Ucrânia", "República Checa", "Eslováquia", "Roménia", "Hungria", "Bósnia-Herzegovina", "Eslovénia", "Albânia", "Kosovo", "Montenegro", "Bulgária", "Geórgia", "Rússia", "Macedónia do Norte"], TOP5 = ["GB1", "ES1", "IT1", "L1", "FR1"];
const ligaDe = (S, c) => leagueOf(S, c);
/* "Contrate N que..." : [quantos, selo curto, texto, teste(jogador, contexto, opção)]. O teste vale para o selo verde, para as opções
   do mercado e para a conferência no fim. x.cur = over do titular da posição antes da contratação. */
const QTD = {
  nordico: [1, "nórdico", "Frieza nórdica: contrate um jogador da Dinamarca, Noruega, Suécia, Finlândia ou Islândia.", p => NORDICO.includes(p.nat)],
  iberico: [2, "ibérico", "Conexão ibérica: contrate 2 jogadores da Espanha ou de Portugal.", p => IBERICO.includes(p.nat)],
  platino: [2, "argentino ou uruguaio", "Garra platina: contrate 2 jogadores da Argentina ou do Uruguai.", p => PLATINO.includes(p.nat)],
  asia: [1, "da Ásia ou Austrália", "Mercado do Oriente: contrate um jogador da Ásia ou da Austrália.", p => ASIA.includes(p.nat)],
  norte: [1, "da América do Norte ou Central", "Sonho americano: contrate um jogador da América do Norte ou Central.", p => NORTE.includes(p.nat)],
  leste: [1, "do Leste Europeu", "Escola do Leste: contrate um jogador do Leste Europeu.", p => LESTE.includes(p.nat)],
  escola: [2, "escola europeia", "Escola europeia: contrate 2 jogadores da França, Alemanha, Itália ou Holanda.", p => ESCOLA.includes(p.nat)],
  canhoto: [2, "canhoto", "Time de canhotos: contrate 2 jogadores canhotos.", p => p.foot === "e"],
  ambi: [1, "chuta com os dois pés", "Os dois pés: contrate um jogador ambidestro.", p => p.foot === "a"],
  potencial: [2, "pode crescer 6+", "Diamante bruto: contrate 2 jogadores com potencial pelo menos 6 pontos acima do over.", p => p.pot - p.o >= 6],
  flor: [3, "de 25 a 28 anos", "Flor da idade: contrate 3 jogadores de 25 a 28 anos.", p => p.age >= 25 && p.age <= 28],
  joia: [1, "até 21 e melhor que o titular", "Joia pronta: contrate um jogador de até 21 anos melhor que o seu titular da posição.", (p, x) => p.age <= 21 && p.o > (x.cur == null ? 99 : x.cur)],
  melhor3: [3, "melhor que o titular", "Reforço de verdade: faça 3 contratações melhores que o seu titular da posição.", (p, x) => p.o > (x.cur == null ? 99 : x.cur)],
  achado: [1, "bom e barato", "Achado do ano: contrate alguém melhor que o seu titular por até 5% do orçamento inicial.", (p, x, o) => p.o > (x.cur == null ? 99 : x.cur) && o.price <= x.m.budget0 * 0.05],
  peso2: [2, "15%+ do orçamento", "Dois nomes de peso: faça 2 contratações de pelo menos 15% do orçamento inicial cada.", (p, x, o) => o.price >= x.m.budget0 * 0.15],
  grife: [2, "de liga grande", "Grife europeia: contrate 2 jogadores que jogam na 1ª divisão da Inglaterra, Espanha, Itália, Alemanha ou França.", (p, x) => TOP5.includes(ligaDe(x.S, p.c)), { se: x => !TOP5.includes(x.lg) }],
  segunda: [1, "joga na 2ª divisão ou abaixo", "Olho na Segundona: contrate um jogador que joga abaixo da 1ª divisão.", (p, x) => { const L = W.L[ligaDe(x.S, p.c)]; return !!L && L.tier > 1; }],
  rota: [2, "joga fora da Europa", "Rota alternativa: contrate 2 jogadores que jogam fora da Europa.", (p, x) => { const L = W.L[ligaDe(x.S, p.c)]; return !!L && L.conf !== "UEFA"; }, { se: x => x.L.conf === "UEFA" }],
  vitrine: [2, "de clube em continental", "Vitrine continental: contrate 2 jogadores de clubes que disputam uma competição continental nesta temporada.", (p, x) => emContinental(x.S, p.c), { m: "car" }],
  uefa: [1, "campeão de outra continental", "Taça continental: traga um campeão da Liga Europa, da Conference ou da Sul-Americana.", p => p.tt && (p.tt.x || p.tt.k || p.tt.s)],
  mundial: [1, "campeão mundial de clubes", "Dono do mundo: traga um campeão mundial de clubes.", p => p.tt && (p.tt.m || p.tt.z)],
  taca3: [2, "3+ taças", "Sala de troféus: contrate 2 jogadores com 3 ou mais taças na carreira.", p => totTit(p.tt) >= 3],
  semTaca: [2, "sem nenhuma taça", "Em busca da primeira: contrate 2 jogadores que nunca ganharam nenhuma taça.", p => !totTit(p.tt)],
  copaNac: [1, "campeão de copa nacional", "Rei de copas: contrate um campeão de copa nacional desta carreira.", p => p.tg && p.tg.c, { se: x => x.se.n > 1, m: "car" }],
  embalo: [2, "ganhou taça nesta carreira", "Embalados: contrate 2 jogadores que ganharam alguma taça durante esta carreira.", p => !!p.tg, { se: x => x.se.n > 1, m: "car" }],
  doCampeao: [1, "do atual campeão", "Tirar do campeão: contrate um jogador de um clube que foi campeão nacional na temporada passada.", (p, x) => { const T = x.S.w.tit && x.S.w.tit[(x.S.w.n || 0) - 1]; return !!T && (T[p.c] || "").includes("l"); }, { se: x => x.se.n > 1, m: "car" }]
};
function emContinental(S, cid) { const C = cache(S); if (!C.cont || C.contN !== (S.season && S.season.n)) { C.contN = S.season && S.season.n; C.cont = new Set(Object.values((S.season && S.season.comps) || {}).filter(c => c.kind === "cont").flatMap(c => c.teams || [])); } return C.cont.has(cid); }
Object.entries(QTD).forEach(([k, [n, , txt, , ex]]) => { PRES[k] = Object.assign({ t: "mkt", txt: () => txt, ok: x => presGot(k, x) >= n }, ex || {}); });
// metas que não são "contrate N que..."
Object.assign(PRES, {
  duplaNac: { t: "mkt", txt: () => "Dupla entrosada: contrate 2 jogadores do mesmo país.", ok: x => presGot("duplaNac", x) >= 2 },
  ligas3: { t: "mkt", txt: () => "Olheiros pelo mundo: contrate jogadores de 5 ligas diferentes.", ok: x => presGot("ligas3", x) >= 5 },
  geracoes: { t: "mkt", m: "car", txt: () => "Três gerações: contrate pelo menos 1 veterano, 1 jogador no auge e 1 promessa.", ok: x => presGot("geracoes", x) >= 3 },
  corrE: { t: "mkt", txt: () => "Corredor esquerdo novo: contrate lateral esquerdo e ponta esquerda.", ok: x => presGot("corrE", x) >= 2 },
  corrD: { t: "mkt", txt: () => "Corredor direito novo: contrate lateral direito e ponta direita.", ok: x => presGot("corrD", x) >= 2 },
  espinha: { t: "mkt", txt: () => "Espinha dorsal: contrate em 3 destas posições: goleiro, zagueiro, volante, meio-campo e centroavante.", ok: x => presGot("espinha", x) >= 3 },
  vende3: { t: "mkt", txt: () => "Barca: venda pelo menos 3 titulares durante o mercado.", ok: x => x.allSells.filter(s => !s.bench).length >= 3 },
  vendeVet: { t: "mkt", txt: () => "Passagem de bastão: venda um titular de 29 anos ou mais.", ok: x => x.allSells.some(s => !s.bench && (pl(x.S, s.pid) || { age: 0 }).age >= 29) },
  contas: { t: "mkt", txt: () => "Contas em dia: faça 2 contratações e receba com vendas pelo menos metade do que gastar no mercado.", ok: x => x.allBuys.length >= 2 && x.allSells.reduce((s, b) => s + b.price, 0) >= x.allBuys.reduce((s, b) => s + b.price, 0) * 0.5 },
  cirurgico: { t: "mkt", txt: () => "Mercado cirúrgico: faça de 2 a 4 contratações, nem mais nem menos.", quebra: x => x.buys.length > 4, ok: x => x.buys.length >= 2, live: 1 },
  quatro: { t: "mkt", txt: () => "Mercado agitado: faça pelo menos 4 contratações.", ok: x => x.buys.length >= 4 },
  cascudo: { t: "mkt", txt: () => "Time cascudo: termine o mercado com média de idade dos titulares de pelo menos 28 anos.", ok: x => x.x.age >= 28 },
  final: { t: "fim", txt: () => "Chegue a uma final: copa nacional ou competição continental.", ok: x => melhorFase(x, k => CONT[k] || k.startsWith("cup:")) >= 7 },
  copaSemi: { t: "fim", txt: () => "Chegue à semifinal da copa nacional.", ok: x => melhorFase(x, k => k.startsWith("cup:")) >= 6 },
  classico: { t: "fim", txt: () => "Dono da resenha: termine com mais vitórias do que derrotas nos clássicos contra os presidentes da sala.", ok: x => { const c = classicos(x); return c[0] > c[1]; } },
  fortaleza: { t: "fim", txt: () => "Fortaleza: perca no máximo 4 jogos em casa pela liga.", ok: x => jogosDe(x, 1).filter(j => j.casa && j.d).length <= 4 },
  visitante: { t: "fim", txt: () => "Visitante indigesto: vença pelo menos 7 jogos fora de casa pela liga.", ok: x => jogosDe(x, 1).filter(j => !j.casa && j.v).length >= 7 },
  derrotas: { t: "fim", txt: () => "Osso duro: perca no máximo 30% dos jogos da liga.", ok: x => x.row && x.row[4] <= x.row[1] * 0.3 },
  sequencia: { t: "fim", txt: () => "Embalou: vença 4 jogos seguidos pela liga.", ok: x => seqVit(x) >= 4 },
  goleada: { t: "fim", txt: () => "Goleada histórica: vença um jogo por 5 ou mais gols de diferença.", ok: x => jogosDe(x).some(j => j.gp - j.gc >= 5) },
  artil2: { t: "fim", txt: () => "Dupla de matadores: tenha 2 jogadores com 14+ gols na temporada.", ok: x => (golsDe(x)[1] || 0) >= 14 },
  selecaoCamp: { t: "fim", txt: () => "Vitrine da rodada: coloque 2 jogadores na seleção do campeonato.", ok: x => ((x.se.toty || {})[x.lg] || []).filter(id => id && (pl(x.S, id) || {}).c === x.m.club).length >= 2 },
  premio: { t: "fim", txt: () => "Noite de gala: tenha um jogador seu entre os prêmios individuais da temporada.", ok: x => (x.se.awards || []).some(a => a.c === x.m.club) },
  largada: { t: "fim", txt: () => "Largada forte: vire o turno entre os 5 primeiros da liga.", ok: x => { const h = x.se.comps[x.lg] && x.se.comps[x.lg].half; return !!h && h.findIndex(r => r[0] === x.m.club) < 5 && h.some(r => r[0] === x.m.club); } },
  lapida: { t: "fim", txt: () => "Fábrica de craques: um jogador seu de até 23 anos precisa subir 5 de over durante a temporada.", ok: x => maiorSalto(x) >= 5 },
  melhorar: { t: "fim", txt: (L, S, m) => `Subir um degrau: termine a liga melhor do que na temporada passada${m && posPassada(S, m) ? ` (${posPassada(S, m)}º)` : ""}.`, ok: x => x.pos > 0 && x.pos < (posPassada(x.S, x.m) || 99), se: x => (posPassada(x.S, x.m) || 0) >= 3 }
});
function classicos(x) { const j = jogosDe(x).filter(j => HUMAN(x.S, j.adv)); return [j.filter(a => a.v).length, j.filter(a => a.d).length]; }
function seqVit(x) { let a = 0, b = 0; jogosDe(x, 1).forEach(j => { a = j.v ? a + 1 : 0; b = Math.max(b, a); }); return b; }
function maiorSalto(x) { const d = {}; (x.se.growth || []).forEach(([id, a, b, mi]) => { if (mi === x.mi && (pl(x.S, id) || { age: 99 }).age <= 23) d[id] = (d[id] || 0) + b - a; }); return Math.max(0, ...Object.values(d)); }
function posPassada(S, m) { const h = (S.hist || [])[S.hist.length - 1], g = h && S.season && h.n === S.season.n - 1 && h.mg[S.managers.indexOf(m)]; return g && g.club === m.club && g.lg === leagueOf(S, m.club) ? g.pos : 0; }
// em que pé está a meta de fim de temporada (para a tela)
const PROG = {
  classico: x => { const c = classicos(x); return `${c[0]} ${c[0] === 1 ? "vitória" : "vitórias"} e ${c[1]} ${c[1] === 1 ? "derrota" : "derrotas"}`; },
  artil: x => `${golsDe(x)[0] || 0}/20 gols`, artil2: x => `${golsDe(x).slice(0, 2).join(" e ") || 0} gols`, top4: x => `hoje em ${x.pos}º`, metade: x => `hoje em ${x.pos}º`, semZ4: x => `hoje em ${x.pos}º`, melhorar: x => `hoje em ${x.pos}º`, rival: x => `hoje em ${x.pos}º`,
  vitorias: x => `${x.row[2]} vitórias em ${x.row[1]} jogos`, gols: x => `${(x.row[5] / Math.max(1, x.row[1])).toFixed(1).replace(".", ",")} gol por jogo`, defesa: x => `sofreu ${x.row[6]} em ${x.row[1]} jogos`, saldo: x => `saldo ${x.row[5] - x.row[6]}`, derrotas: x => `${x.row[4]} derrotas em ${x.row[1]} jogos`,
  fortaleza: x => `${jogosDe(x, 1).filter(j => j.casa && j.d).length}/4 derrotas em casa`, visitante: x => `${jogosDe(x, 1).filter(j => !j.casa && j.v).length}/7 vitórias fora`, sequencia: x => `melhor série: ${seqVit(x)}`, lapida: x => `maior salto: +${maiorSalto(x)}`
};
// metas que só contam o que acontece depois que a carta sai (as outras olham o mercado inteiro ou o time final)
const CONTA_TUDO = new Set(["meio", "ataque", "corrE", "corrD", "espinha", "vende1", "vende3", "vendeCaro", "vendeVet", "contas", "cofre", "gasta", "media1", "media3", "jovem", "cascudo", "mantem", "goleiro", "camisa9", "lateral", "zaga"]);
const quebrou = (k, x) => !!(PRES[k].quebra && PRES[k].quebra(x));
function cumpriu(k, x) { return !quebrou(k, x) && !!PRES[k].ok(x); }
// universal: vale para todo mundo na temporada
function uniTxt(S, k) { const u = UNI[k]; if (!u) return k; return k === "craque" ? `Exigência da torcida: todo time precisa de um titular ${cqOf(S)}+ no fim do mercado.` : u.txt; }
const UNI = {
  infl: { txt: "Mercado inflacionado: todos os preços do mercado sobem 20%." },
  crise: { txt: "Crise no futebol: todo mundo perde 15% do orçamento." },
  tv: { txt: "Nova cota de TV: todo mundo ganha 10% a mais de orçamento." },
  semJanela: { txt: "Janela fechada: não tem mercado no meio da temporada." },
  janela3: { txt: "Janela aberta: no meio da temporada dá pra reforçar até 3 posições." },
  sorteio: { txt: "Sem leilão: se dois escolherem o mesmo jogador, decide no sorteio." },
  casa: { txt: "Valoriza a casa: todo time precisa terminar o mercado com 3 titulares do país da liga.", goal: 1 },
  craque: { txt: "Exigência da torcida: todo time precisa de um titular craque no fim do mercado.", goal: 1 },
  veterano: { txt: "Todo mundo precisa contratar pelo menos um jogador com 30 anos ou mais.", goal: 1 },
  promessa: { txt: "Todo mundo precisa contratar pelo menos um jogador com 21 anos ou menos.", goal: 1 },
  venda: { txt: "Mercado comprador: quem vende titular recebe 100% do valor (em vez de 90%)." },
  liquida: { txt: "Liquidação: todos os jogadores da prateleira de bronze custam 30% a menos." },
  juros: { txt: "Rendimento: quem terminar o mercado com dinheiro sobrando ganha 20% em cima da sobra." },
  luxo: { txt: "Taxa de luxo: jogadores que valem mais de 25% do orçamento médio da sala custam 10% a mais." },
  capitao: { txt: "Capitão intocável: ninguém pode vender o titular mais caro do time." },
  sulamU: { txt: "Raça para todos: todo mundo precisa contratar pelo menos um sul-americano.", goal: 1 },
  canhotoU: { txt: "Canhota de ouro: todo mundo precisa contratar pelo menos um canhoto.", goal: 1 },
  campeaoU: { txt: "Cultura vencedora: todo mundo precisa contratar pelo menos um jogador com título de liga.", goal: 1 },
  vendaU: { txt: "Hora de renovar: todo mundo precisa vender pelo menos 2 titulares no mercado.", goal: 1 },
  dolar: { txt: "Câmbio em alta: jogadores estrangeiros (de fora do país da liga) custam 15% a mais." },
  baseBarata: { txt: "Incentivo à base: jogadores de até 21 anos custam 20% a menos." },
  vetBarato: { txt: "Última dança: jogadores de 30 anos ou mais custam 25% a menos." },
  cota: { txt: "Cota solidária: a metade da sala com menos dinheiro recebe um reforço de 15% do orçamento médio." },
  prep: { txt: "Preparação de elite: metade das lesões para todo mundo nesta temporada." },
  insano: { txt: "Calendário insano: o dobro de lesões para todo mundo nesta temporada." },
  cobranca: { txt: "Ano de cobrança: missão cumprida vale +4 pontos e não cumprida vale −6 nesta temporada." },
  nada: { txt: "Calmaria na federação: nenhuma regra especial nesta temporada." }
};
// coringa: secreta, só o dono vê; cada um usa na hora certa
const COR = {
  bloq: { name: "Bloqueio de mercado", when: "Na escolha da posição ou na hora de vender", txt: "Escolha um rival: ele não vende nem contrata nesta rodada." },
  semd: { name: "Jogador sem disputa", when: "Junto com a sua escolha", txt: "Se alguém escolher o mesmo jogador, ele é seu pelo preço normal, sem leilão. Se dois usarem no mesmo jogador, vai a leilão." },
  infl: { name: "Aumentar o preço", when: "Num leilão em que você não está na frente", txt: "Quem ganhar o leilão paga um valor extra, proporcional ao orçamento da sala." },
  espiao: { name: "Espião", when: "Durante as escolhas", txt: "Veja a escolha de um rival nesta rodada antes de escolher." },
  desc: { name: "Desconto de 30%", when: "Junto com a sua escolha", txt: "A contratação desta rodada sai 30% mais barata, mesmo se for decidida no leilão." },
  olheiro: { name: "Olheiro", when: "Durante as escolhas", txt: "Aparece uma opção extra de jogador só para você." },
  valor: { name: "Valor superfaturado", when: "Na hora de vender", txt: "Você vende o seu titular por 150% do valor." },
  chance: { name: "Segunda chance", when: "Quando perder um jogador", txt: "Perdeu no leilão ou na carta sem disputa? Leve uma das opções que sobraram." },
  forcada: { name: "Venda forçada", when: "Na hora de vender", txt: "Obrigue um rival a vender o titular desta posição e ir ao mercado." },
  posicao: { name: "Eu escolho a posição", when: "Na escolha da posição", txt: "Tome a vez e escolha você a posição desta rodada." },
  escudo: { name: "Escudo", when: "Automático", txt: "Anula a primeira carta na manga que um rival usar contra você (bloqueio, venda forçada ou aumento de preço)." },
  dobro: { name: "Contratação dupla", when: "Junto com a sua escolha", txt: "Nesta rodada você pode levar mais um jogador entre os que sobrarem." },
  martelo: { name: "Martelo", when: "Num leilão em que você está na frente", txt: "Bate o martelo: o leilão acaba na hora com o seu lance." },
  reroll: { name: "Mercado novo", when: "Na hora de vender", txt: "Troca todas as opções desta rodada por outras." },
  aporte: { name: "Aporte da diretoria", when: "Em qualquer momento do mercado", txt: "Entra na hora 8% do orçamento médio da sala no seu caixa." },
  imposto: { name: "Dívida cobrada", when: "Na escolha da posição ou na hora de vender", txt: "Escolha um rival: ele paga a você 5% do orçamento inicial dele." },
  perdao: { name: "Perdão da diretoria", when: "Automático", txt: "A primeira missão que você não cumprir na temporada é perdoada: sem perder pontos e sem roleta do azar." },
  troca: { name: "Nova missão", when: "Na escolha da posição ou na hora de vender", txt: "Troque uma missão ainda em aberto por outra, sorteada na hora." }
};
// financeira: metade boa, metade ruim em cada partida (valores para orçamento de ~300 mi; escala com a sala)
const FIN_GOOD = [["Vendemos um garoto da base", 10], ["Patrocinador novo", 15], ["Ganhamos um torneio de pré-temporada", 15], ["Patrocínio master com uma marca gigante", 45], ["Bilheteria recorde", 20], ["Venda recorde de camisas", 25], ["Cota de TV atrasada caiu na conta", 20], ["Amistoso no exterior", 8], ["Investidor estrangeiro", 35], ["Naming rights do estádio", 30], ["Indenização do seguro de um lesionado", 12], ["Vendemos uma promessa", 20], ["Prêmio de fair play", 6], ["Mais-valia de uma venda antiga", 18], ["Sócio-torcedor bombando", 12], ["Parceria com casa de apostas", 22], ["Turnê de pré-temporada na Ásia", 16], ["Doação de um torcedor milionário", 28]];
const FIN_BAD = [["Reforma no CT", -10], ["Investimos nas categorias de base", -10], ["Processo trabalhista", -15], ["Dívida antiga cobrada", -20], ["Multa da federação", -6], ["Crise política no clube", -25], ["Perdemos processo de ex-jogador", -10], ["Estádio interditado por 3 jogos", -12], ["Salários atrasados", -18], ["Patrocinador rompeu o contrato", -15], ["Tratamento caro de um lesionado", -8], ["Punição por briga de torcida", -10], ["Gastos com viagens", -6], ["Folha salarial estourou", -20], ["Organizada quebrou o CT", -12], ["Impostos atrasados", -14], ["Gramado novo no estádio", -9], ["Comissão de empresário", -11]];
function finScale(S) { const B = S.B0 || 300; return clamp(B / 300, 0.1, 3); }

/* ================= ESTADO DO JOGO ================= */
const COLORS = ["#f5c542", "#4cc9f0", "#ff4d61", "#2fd47e", "#b388ff", "#ff9f43", "#f06292", "#26c6da", "#cddc39", "#a1887f", "#90a4ae", "#ffffff", "#e056fd", "#1e6bd6", "#ff6b6b", "#00e5ff", "#c6a15b", "#7ee787", "#ff9ecb", "#8d6e63"];
const MAX_MGR = 20;
const TIMER = { pos: 20, sell: 20, cat: 25, pick: 35, repick: 20, auc: 12, draw: 20, club: 60, criar: 480, packs: 300, win: 90, last: 50, lastres: 30, bench: 40, ready: 120 };
function newGame(code, pid, name, mode) {
  const S = {
    code, uid: code + ":" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), rev: 0, rs: (Math.random() * 2 ** 31) | 0,
    phase: "lobby", hostPid: pid, owner: pid, net: mode || "online",
    settings: { mode: "career", seasons: 3, pick: "choose", league: "", timer: 1, window: true, lastday: true, universal: true, budget: "club", year0: 2026 },
    managers: [], log: [], chat: [], w: { ep: EPOCA, rev: 0, mv: {}, n: 0, mo: 0, pv: 0, seed: (Math.random() * 2 ** 31) | 0 }, hist: [], ready: {}
  };
  addManager(S, pid, name);
  return S;
}
function addManager(S, pid, name, cpu) {
  if (S.managers.length >= MAX_MGR) return null;
  const used = S.managers.map(m => m.color); const color = COLORS.find(c => !used.includes(c)) || COLORS[S.managers.length % COLORS.length];
  const m = { pid, name: String(name || "Presidente").slice(0, 16), color, cpu: !!cpu, club: null, team: "", money: 0, budget0: 0, pres: [], cor: [], fin: [], pen: 0, titles: [], pts: 0 };
  S.managers.push(m); return m;
}
const BOT_NAMES = ["Bot Textor", "Bot Florentino", "Bot Laporta", "Bot Leila", "Bot Al-Khelaifi", "Bot Agnelli", "Bot Abramovich", "Bot Eurico", "Bot Andrés", "Bot Mustafá"];
const isBot = (S, mi) => { const m = S.managers[mi]; return !!m && (m.cpu || !!(S.away && S.away[mi])); };
function dl(S, k, now) { const mult = [0.6, 1, 1.6, 999][S.settings.timer != null ? S.settings.timer : 1]; return now + Math.round(TIMER[k] * 1000 * mult); }
const career = S => S.settings.mode === "career" || S.settings.mode === "livre";

/* ---------- início: liga e clubes ---------- */
function bigLeagues() { return Object.values(W.L).filter(L => L.tier === 1 && W.byLeague[L.id].length >= 10).map(L => L.id); }
/* ---------- várias ligas: cada presidente na liga que quiser ----------
   st.ligas = as ligas marcadas na sala; vazio = qualquer 1ª divisão grande. S.lg fica vazio: a liga de cada um sai do clube (leagueOf). */
function multi(S) { return !!S.settings.multi && S.settings.mode !== "draft"; }
function ligasMulti(S) { const L = (S.settings.ligas || []).filter(id => W.L[id]); return L.length ? L : bigLeagues(); }
function clubesLivres(S) { return [].concat(...(multi(S) ? ligasMulti(S) : [S.lg]).map(l => W.byLeague[l])).filter(c => !clubTaken(S, c)); }
// liga para quem não escolheu: as marcadas na sala ou as que já têm presidente, sempre a mais vazia. Assim aparecem rivais e clássicos
function ligaVaga(S) {
  if (!multi(S)) return S.lg; const n = {}; S.managers.forEach(m => { if (m.club) n[W.C[m.club].lg] = (n[W.C[m.club].lg] || 0) + 1; });
  const st = S.settings.ligas || [], all = ligasMulti(S), vaga = l => W.byLeague[l].some(c => !clubTaken(S, c)); let L = (st.length ? all : Object.keys(n)).filter(vaga);
  if (!L.length) L = all.filter(l => ["GB1", "ES1", "IT1", "L1", "FR1"].includes(l) && vaga(l)); if (!L.length) L = all.filter(vaga);
  const mn = Math.min(...L.map(l => n[l] || 0)); return pick(S, L.filter(l => (n[l] || 0) === mn));
}
function startGame(S, now) {
  const st = S.settings; let lg = st.league;
  if (st.mode === "draft") return dmStart(S, now);
  if (novo(S) && multi(S)) { S.lg = ""; if (st.fast) st.timer = 0; return ncAbre(S, now); }
  if (multi(S)) {
    S.lg = ""; addLog(S, `Várias ligas: ${(st.ligas || []).length ? ligasMulti(S).map(l => W.L[l].name).join(", ") : "cada presidente escolhe a sua"}.`, "big"); if (st.fast) st.timer = 0;
    // sorteio só entre os maiores de cada liga: clube médio no Brasil briga pelo título muito mais que na Europa
    if (st.pick === "random") { const L = shuffle(S, (st.ligas || []).length ? ligasMulti(S) : ["GB1", "ES1", "IT1", "L1", "FR1", "BRA1"]); S.managers.forEach((m, i) => { const f = l => W.byLeague[l].slice().sort((a, b) => teamStr(S, b) - teamStr(S, a)).slice(0, Math.max(4, Math.ceil(S.managers.length / L.length) + 1)).filter(c => !clubTaken(S, c)); let c = f(L[i % L.length]); if (!c.length) c = clubesLivres(S); setClub(S, i, pick(S, c)); }); toBudget(S, now); }
    else { S.phase = "clubs"; S.deadline = now + (dl(S, "club", now) - now) * 1.5; }
    return;
  }
  if (!lg || !W.L[lg]) {
    const ok = bigLeagues().filter(id => W.byLeague[id].length >= S.managers.length + 2);
    lg = wpick(S, ok, id => ({ GB1: 12, ES1: 10, IT1: 10, L1: 10, FR1: 9, BRA1: 10, PO1: 5, NL1: 4, ARG1: 4, TR1: 3, SA1: 3, MLS1: 3, BE1: 2, MEX1: 2, SC1: 1 }[id] || 0.15));
  }
  S.lg = lg; addLog(S, `Liga: ${W.L[lg].name} (${W.L[lg].country}).`, "big");
  if (st.fast) st.timer = 0;
  if (novo(S)) return ncAbre(S, now);
  if (st.pick === "random") { const clubs = shuffle(S, W.byLeague[lg]); S.managers.forEach((m, i) => setClub(S, i, clubs[i])); toBudget(S, now); }
  else { S.phase = "clubs"; S.deadline = dl(S, "club", now); }
}
// clube novo: quem já deixou o clube pronto no vestiário não espera; os outros têm o tempo do estúdio
function ncAbre(S, now) {
  S.phase = "clubs"; S.deadline = dl(S, "criar", now); S.managers.forEach((m, i) => { m.nvOk = m.nv && !isBot(S, i) ? 1 : 0; });
  if (ncTodos(S)) ncFecha(S, now);
}
const ncTodos = S => S.managers.every((m, i) => m.nvOk || isBot(S, i));
function setClub(S, mi, cid) { const m = S.managers[mi]; m.club = cid; m.team = cn(S, cid); }
function clubTaken(S, cid) { return S.managers.some(m => m.club === cid); }
function budgetFor(S, cid) { const v = squadValue(S, cid); return Math.max(15, Math.round(v * (0.48 + rng(S) * 0.3) / 5) * 5); } // orçamento inicial ~45% maior que antes: dá pra montar um time melhor no primeiro mercado
/* ---------- base: 2 garotos sobem por temporada em cada clube da sala ---------- */
const YOUTH = 950000000;
function promoteYouth(S) {
  S.w.youth = S.w.youth || {}; S.w.yn = S.w.yn || 0; S.w.mv = S.w.mv || {};
  const POSS = ["GOL", "ZAG", "ZAG", "LD", "LE", "VOL", "MC", "MEI", "PE", "PD", "ATA", "ATA"];
  S.managers.forEach((m, mi) => {
    const L = W.L[leagueOf(S, m.club)], nat = natOf(L.country), pool = (W.byLeague[L.id] || []).flatMap(c => W.byClub[c] || []).map(id => W.P[id]).filter(p => p && p.nat === nat);
    const nb = ncNv(S, m.club, "base"), qt = 2 + (nb >= 2) + (nb >= 4);
    for (let k = 0; k < qt; k++) {
      const id = YOUTH + (++S.w.yn), age = rint(S, 16, 18), tier = nb ? Math.min(0.99, rng(S) + 0.06 * nb) : rng(S), pot = tier < 0.6 ? rint(S, 70, 78) : tier < 0.9 ? rint(S, 79, 85) : rint(S, 86, 92), o = Math.min(pot - 6, rint(S, 57, 67));
      const last = pool.length ? pick(S, pool).n.split(" ").slice(-1)[0] : "Silva";
      S.w.youth[id] = { id, n: pick(S, RG_FIRST) + " " + last, c: m.club, pos: pick(S, POSS), age, nat, o, pot, v: valueFor(o, age), fc: 0, ph: 0, y0: S.w.n || 0, youth: 1 };
      S.w.mv[id] = m.club; (m.youth = m.youth || []).push(id);
    }
    m.newYouth = m.youth.slice(-qt);
  });
  S.w.rev++;
}
function toBudget(S, now) {
  S.managers.forEach((m, i) => { if (!m.club) setClub(S, i, pick(S, W.byLeague[ligaVaga(S)].filter(c => !clubTaken(S, c)))); });
  if (livre(S)) return lvComeca(S, now);
  S.managers.forEach(m => { m.money = budgetFor(S, m.club); m.budget0 = m.money; });
  if (S.settings.budget === "equal" || (novo(S) && !multi(S))) { const avg = Math.round(S.managers.reduce((s, m) => s + m.money, 0) / S.managers.length / 5) * 5; S.managers.forEach(m => { m.money = avg; m.budget0 = avg; }); }
  const bs = S.managers.map(m => m.money).sort((a, b) => a - b); S.B0 = bs[Math.floor(bs.length / 2)]; S.eco = Math.round(bs.reduce((a, b) => a + b, 0) / bs.length);
  newSeason(S); promoteYouth(S);
  S.phase = "budget"; S.ready = {}; S.deadline = null; if (S.nc) ncComeca(S);
  addLog(S, "Clubes definidos! Confira o orçamento de cada um.", "big");
}

/* ---------- draft das cartas ----------
   Cada tipo (presidencial, financeira, coringa) tem 2 cartas por jogador, viradas para baixo.
   Sorteio define a ordem; no começo cada um escolhe 1 de cada tipo nessa ordem.
   No meio do mercado, as que sobraram: quem escolheu por último começa. */
// over de "craque" muda com a liga: na Premier League é 86, no Brasileirão fica mais baixo (o que dá pra contratar de verdade)
function cqOf(S) { return (S && S.cq) || 86; }
function cpOf(S) { return (S && S.cp) || 85; } // potencial da "super promessa", também conforme a sala
// jogadores que o mercado da sala consegue oferecer (cabem no bolso e não são dos clubes da sala)
function mktReach(S) {
  const money = S.managers.map(m => m.money || 0), B = Math.max(10, Math.exp(money.reduce((s, v) => s + Math.log(Math.max(5, v)), 0) / Math.max(1, money.length)));
  const top = Math.max(1, Math.min(Math.max(...money) * 0.95, B * 0.55)), hum = new Set(S.managers.map(m => m.club));
  const lvl = S.managers.map(m => xiStats(S, m.club).avg).sort((a, b) => a - b), med = lvl[Math.floor((lvl.length - 1) / 2)] || 70;
  const out = []; Object.keys(W.P).forEach(id => { const p = pl(S, +id); if (!p || p.ret || hum.has(p.c) || p.age > 35 || p.v > Math.min(top, B * 0.3) || p.o < med - 6) return; out.push(p); });
  return { list: out, B, top, med };
}
const CARD_HARD = { craque: 15, ucl: 25, mundo: 15, multi: 20, pl2: 14, afr: 10, selecao: 25, liberta: 20, liga2: 25, nordico: 8, iberico: 14, platino: 14, asia: 8, norte: 8, leste: 8, escola: 14, canhoto: 20, ambi: 8, potencial: 14, joia: 6, taca3: 16, semTaca: 14, uefa: 10, mundial: 10, copaNac: 10, embalo: 16, doCampeao: 10, grife: 14, segunda: 8, rota: 8, vitrine: 14, nac4: 30, sulam2: 14, br2: 14, pais: 20, mesmaLiga: 14, vet2: 14, base: 14, sulam: 8, gringo: 8, sub23: 8 };
function cardFeasible(S, R) {
  const lg = leagueOf(S, S.managers[0].club), x = { S, L: W.L[lg], lg, buys: [], m: S.managers[0], se: S.season, cur: R.med }, ok = {};
  Object.keys(CARD_HARD).forEach(k => { const f = PF[k]; if (!f) { ok[k] = true; return; } if (PRES[k] && PRES[k].se && !PRES[k].se(x)) { ok[k] = true; return; } let n = 0; for (const p of R.list) { try { if (f(p, x, {})) n++; } catch (e) { } if (n >= CARD_HARD[k]) break; } ok[k] = n >= CARD_HARD[k]; });
  ["reform", "media3"].forEach(k => ok[k] = R.B >= 60); // em mercados pobres essas ficam quase impossíveis
  return ok;
}
// menos repetição: cartas que já saíram nesta sala vão para o fim da fila
function byFresh(S, kind, keys) { const H = (S.cardHist = S.cardHist || {})[kind] || {}; return shuffle(S, keys).sort((a, b) => (H[a] || 0) - (H[b] || 0)); }
function markSeen(S, kind, k) { const H = (S.cardHist = S.cardHist || {}); H[kind] = H[kind] || {}; H[kind][k] = (H[kind][k] || 0) + 1; }
// sem leilão (carta universal "sorteio"): cartas que dependem de leilão saem do baralho
const NEEDS_AUC = { pres: ["leilao", "semLeilao"], cor: ["infl", "martelo"] };
function adaptToUni(S) {
  if (S.uni !== "sorteio" || !S.pools) return;
  const presOK = k => !NEEDS_AUC.pres.includes(k), corOK = k => !NEEDS_AUC.cor.includes(k) && corServe(S, k);
  const freePres = byFresh(S, "pres", Object.keys(PRES).filter(k => presOK(k) && (career(S) || PRES[k].t === "mkt") && (!PRES[k].m || PRES[k].m === (career(S) ? "car" : "one")) && !S.pools.pres.some(y => y.c === k) && (!S.feas || S.feas[k] !== false)));
  S.pools.pres.forEach(sl => { if (sl.by == null && !presOK(sl.c) && freePres.length) sl.c = freePres.shift(); });
  const freeCor = byFresh(S, "cor", Object.keys(COR).filter(corOK));
  S.pools.cor.forEach(sl => { if (sl.by == null && !corOK(sl.c)) sl.c = freeCor[Math.floor(rng(S) * Math.min(4, freeCor.length))]; });
  S.managers.forEach(m => { m.cor.forEach(c => { if (!c.used && !corOK(c.k)) c.k = freeCor[Math.floor(rng(S) * Math.min(4, freeCor.length))]; }); m.pres.forEach(c => { if (!c.st && !c.uni && !presOK(c.k) && freePres.length) c.k = freePres.shift(); }); });
}
const COR_RIVAL = ["bloq", "semd", "infl", "espiao", "chance", "forcada", "posicao", "escudo", "martelo", "imposto"];
function corServe(S, k) { return S.managers.length > 1 || !COR_RIVAL.includes(k); }
function buildPools(S) {
  const n = S.managers.length, mode = career(S) ? "car" : "one";
  const R = mktReach(S); { const os = R.list.map(p => p.o).sort((a, b) => b - a); S.cq = clamp(os[Math.min(os.length - 1, 14)] || 86, 76, 95); const ps = R.list.filter(p => p.age <= 23).map(p => p.pot).sort((a, b) => b - a); S.cp = clamp(ps[Math.min(ps.length - 1, 29)] || 85, 76, 97); }
  const feas = S.feas = cardFeasible(S, R);
  const presKeys = byFresh(S, "pres", Object.keys(PRES).filter(k => feas[k] !== false && (!PRES[k].m || PRES[k].m === mode) && (career(S) || PRES[k].t === "mkt") && (k !== "rival" || n > 1) && !(S.settings.fast && ["meio", "ataque", "defesa2"].includes(k)) && (k !== "liberta" || S.managers.some(m => W.L[W.C[m.club].lg].conf === "CONMEBOL"))));
  const pres = []; const CONFL = { liga2: "semTitulo", semTitulo: "liga2", multi: "semTitulo", cofre: "gasta", gasta: "cofre", economia: "bomba", bomba: "economia", jovem: "vet2", vet2: "jovem", semLeilao: "leilao", leilao: "semLeilao" };
  for (const k of presKeys) { if (pres.length >= 2 * n) break; pres.push(k); }
  while (pres.length < 2 * n) pres.push(pick(S, presKeys));
  pres.splice(0, pres.length, ...shuffle(S, pres));
  const cyc = A => { let o = []; while (o.length < n) o = o.concat(shuffle(S, A)); return o.slice(0, n); }, good = cyc(FIN_GOOD), bad = cyc(FIN_BAD); // mais de 18 presidentes: algumas cartas financeiras se repetem
  const fin = shuffle(S, good.concat(bad));
  const ck = byFresh(S, "cor", Object.keys(COR).filter(k => corServe(S, k))); let cor = ck.slice(); while (cor.length < 2 * n) cor = cor.concat(shuffle(S, ck)); cor = shuffle(S, cor.slice(0, n));
  S.pools = { pres: pres.map(c => ({ c, by: null })), fin: fin.map(c => ({ c, by: null })), cor: cor.map(c => ({ c, by: null })), confl: CONFL };
  S.order = shuffle(S, S.managers.map((m, i) => i));
  addLog(S, `Sorteio da ordem do draft de cartas: ${S.order.map(i => S.managers[i].name).join(", ")}.`, "big");
}
function startDraft(S, stage, now) {
  let kinds = stage === 1 ? (S.settings.universal ? ["uni", "pres", "fin", "cor"] : ["pres", "fin", "cor"]) : ["pres", "fin"];
  if (S.settings.fast) kinds = (S.settings.universal ? ["uni"] : []).concat(["pres", "pres", "fin", "fin", "cor"]); // rápido: tudo de uma vez
  const order = stage === 1 ? S.order.slice() : S.order.slice().reverse();
  S.phase = "draw"; S.draft = { stage, kinds, k: 0, order, i: 0 };
  if (stage === 1 && S.settings.universal) S.draft.uni = shuffle(S, byFresh(S, "uni", Object.keys(UNI).filter(k => uniServe(S, k) && (k !== "craque" || !S.feas || S.feas.craque !== false))).slice(0, 5));
  prepPick(S, now);
}
function uniServe(S, k) { if (k === "dolar" && multi(S)) return false; const n = S.managers.length; if (["janela3", "prep", "insano", "cobranca"].includes(k) && !career(S)) return false; if (["semJanela", "janela3"].includes(k) && !S.settings.window) return false; if (["sorteio", "cota"].includes(k) && n < 2) return false; return true; }
function prepPick(S, now) {
  const d = S.draft; d.kind = d.kinds[d.k];
  if (!d.kind) { S.draft = null; return afterDraft(S, now); }
  if (d.kind === "uni") d.i = 0;
  d.turn = d.order[d.i]; d.deadline = dl(S, "draw", now); S.deadline = d.deadline; d.botAt = now + 900;
}
function draftPick(S, mi, num, now) {
  const d = S.draft; if (!d || d.turn !== mi) return false;
  const m = S.managers[mi], L = W.L[leagueOf(S, m.club)];
  if (d.kind === "uni") {
    if (num < 1 || num > d.uni.length) return false;
    S.uni = d.uni[num - 1]; d.uniPick = num; markSeen(S, "uni", S.uni); adaptToUni(S); addLog(S, `${m.name} abriu o jornal. Manchete do dia: ${uniTxt(S, S.uni)}`, "big");
    if (S.uni === "crise" || S.uni === "tv") S.managers.forEach(x => { x.money = r05(x.money * (S.uni === "crise" ? 0.85 : 1.1)); });
    if (S.uni === "cota") { const v = r05((S.B0 || 100) * 0.15), L = S.managers.slice().sort((a, b) => a.money - b.money).slice(0, Math.floor(S.managers.length / 2)); L.forEach(x => { x.money = r05(x.money + v); }); if (L.length) addLog(S, `Cota solidária: ${L.map(x => x.team).join(", ")} ${L.length > 1 ? "recebem" : "recebe"} ${fmtM(v)}${L.length > 1 ? " cada" : ""}.`, "fin+"); }
    d.k++; d.i = 0; prepPick(S, now); return true;
  }
  const pool = S.pools[d.kind], slot = pool[num - 1]; if (!slot || slot.by != null) return false;
  { const free = pool.filter(x => x.by == null); const sw = pick(S, free); if (sw !== slot) [sw.c, slot.c] = [slot.c, sw.c]; } // a carta embaixo do número é sorteada só agora
  if (d.kind === "fin" && (m.prevFin || []).includes(slot.c[0])) { const alt = pool.find(x => x.by == null && x !== slot && !(m.prevFin || []).includes(x.c[0]) && Math.sign(x.c[1]) === Math.sign(slot.c[1])); if (alt) [alt.c, slot.c] = [slot.c, alt.c]; }
  if (d.kind === "cor" && (m.prevCor || []).includes(slot.c)) { const alt = pool.find(x => x.by == null && x !== slot && !(m.prevCor || []).includes(x.c)); if (alt) [alt.c, slot.c] = [slot.c, alt.c]; }
  slot.by = mi; slot.stage = d.stage;
  if (d.kind === "pres") {
    let k = slot.c; const have = m.pres.map(c => c.k);
    const prev = m.prevPres || [];
    const D = presDados(S, mi), viavel = {}, vi = x => viavel[x] === undefined ? (viavel[x] = presViable(S, mi, x, D)) : viavel[x];
    const okx = (x, nova, pv) => !(S.uni === "sorteio" && NEEDS_AUC.pres.includes(x)) && !have.includes(x) && !have.some(h => conflita(h, x)) && (!pv || !prev.includes(x)) && (!nova || !S.pools.pres.some(y => y.c === x)) && (x !== "rival" || S.managers.length > 1) && (x !== "liberta" || W.L[leagueOf(S, m.club)].conf === "CONMEBOL") && (!PRES[x].m || PRES[x].m === (career(S) ? "car" : "one")) && (career(S) || PRES[x].t === "mkt") && vi(x);
    if (!okx(k, 0, 1)) { // repetida, em conflito ou impossível para este clube agora: sai outra no lugar
      let alt = []; for (const [a, b] of [[1, 1], [0, 1], [0, 0]]) if (!alt.length) alt = byFresh(S, "pres", Object.keys(PRES).filter(x => okx(x, a, b)));
      if (alt.length) k = slot.c = alt[Math.floor(rng(S) * Math.min(6, alt.length))]; }
    const c = { k, st: null, from: S.mk ? S.mk.round : 0, base: Math.round(xiStats(S, m.club).avg * 10) / 10 };
    if (k === "rival") sorteiaRival(S, mi);
    m.pres.push(c); markSeen(S, "pres", k); addLog(S, `${m.name} abriu o envelope nº ${num}: ${PRES[k].txt(L, S, m)}`, "pres");
  } else if (d.kind === "fin") {
    const [t, base] = slot.c; const amt = Math.round(base * finScale(S) * 2) / 2;
    m.money = r05(Math.max(0, m.money + amt)); m.fin.push({ t, amt });
    addLog(S, `${m.name} tirou o extrato nº ${num}: ${t} (${amt >= 0 ? "+" : "−"}${fmtM(Math.abs(amt))}).`, amt >= 0 ? "fin+" : "fin-");
  } else if (d.kind === "cor") {
    m.cor.push({ k: slot.c, used: false, half: d.stage }); markSeen(S, "cor", slot.c); addLog(S, `${m.name} guardou a carta na manga nº ${num} (segredo).`, "cor");
  }
  d.i++; if (d.i >= d.order.length) { d.k++; d.i = 0; }
  prepPick(S, now); return true;
}
function afterDraft(S, now) {
  if (!S.mk || S.mk.done) return startMarket(S, now);
  S.phase = "market"; nextRound(S, now);
}

/* ================= MERCADO =================
   Modo 1 temporada (vídeo 1): prateleiras ouro, prata e bronze.
   Modo carreira (vídeo 2): veteranos, auge e promessas, cada um com até 3 prateleiras. */
const CATS = { vet: "Veteranos", auge: "Auge", prom: "Promessas" };
function startMarket(S, now) {
  const B = Math.max(10, Math.exp(S.managers.reduce((s, m) => s + Math.log(Math.max(5, m.money)), 0) / S.managers.length));
  const POSL = S.settings.fast ? FAST_POS : MARKET_POS;
  S.mk = { style: career(S) ? "cat" : "shelf", round: 0, left: POSL.slice(), all: POSL.slice(), B, seen: [], log: [], buys: {}, sells: {}, aucIn: {}, aucWon: {}, xi0: {}, done: false, mid: false, money0: {} };
  S.season.pool = [];
  S.managers.forEach((m, i) => { S.mk.buys[i] = []; S.mk.sells[i] = []; S.mk.xi0[i] = bestXI(S, m.club).xi.slice(); S.mk.money0[i] = m.money; });
  S.phase = "market";
  addLog(S, S.mk.style === "cat" ? "Mercado aberto! Em cada posição: veteranos, auge ou promessas." : "Mercado aberto! Em cada posição: ouro, prata ou bronze.", "big");
  if (career(S)) return startBench(S, now);
  nextRound(S, now);
}
// modo carreira: antes do mercado, cada um decide o destino dos 3 reservas mais caros
function startBench(S, now) {
  const mk = S.mk; mk.stage = "bench"; mk.bench = {}; mk.benchDone = {};
  S.managers.forEach((m, i) => { const { bench } = bestXI(S, m.club); mk.bench[i] = bench.map(id => pl(S, id)).sort((a, b) => b.v - a.v).slice(0, 3).map(p => p.id); });
  mk.deadline = dl(S, "bench", now); S.deadline = mk.deadline;
}
function benchSell(S, mi, ids, now) {
  const mk = S.mk; if (mk.stage !== "bench" || mk.benchDone[mi]) return false;
  const m = S.managers[mi]; (ids || []).filter(id => mk.bench[mi].includes(id)).forEach(id => { const p = pl(S, id); const price = sellPrice(S, p); m.money = r05(m.money + price); sendAway(S, id); mk.sells[mi].push({ pid: id, price, r: 0, bench: 1 }); addLog(S, `${m.name} vendeu o reserva ${p.n} por ${fmtM(price)}.`, "sell"); });
  mk.benchDone[mi] = true;
  if (S.managers.every((x, i) => mk.benchDone[i])) nextRound(S, now);
  return true;
}
function slotOf(pos) { return pos === "ZAG2" ? 3 : POS11.indexOf(pos); }
function realPos(pos) { return pos === "ZAG2" ? "ZAG" : pos; }
function starterAt(S, mi, pos) { const m = S.managers[mi]; return bestXI(S, m.club).xi[slotOf(pos)]; }
function nextRound(S, now) {
  const mk = S.mk;
  if (!mk.left.length) return endMarket(S, now);
  if (!mk.mid && mk.round >= Math.ceil((mk.all || MARKET_POS).length / 2)) { mk.mid = true; if (S.settings.fast) return nextRound(S, now); startDraft(S, 2, now); return; }
  S.phase = "market";
  Object.assign(mk, { stage: "pos", pos: null, opts: [], sell: {}, picks: {}, cats: {}, flags: {}, blocked: {}, forced: {}, extra: {}, spy: {}, auc: null, res: null, rp: null, lost: {}, rpDone: false, rerolled: false });
  mk.chooser = S.order[mk.round % S.order.length];
  mk.deadline = dl(S, "pos", now); S.deadline = mk.deadline;
}
function choosePos(S, pos, now) {
  const mk = S.mk; if (mk.stage !== "pos" || !mk.left.includes(pos)) return false;
  if (pos === "ZAG2" && mk.left.includes("ZAG")) pos = "ZAG";
  mk.pos = pos; mk.left.splice(mk.left.indexOf(pos), 1); mk.round++;
  mk.ov0 = S.managers.map((m, i) => { const id = starterAt(S, i, pos), p = id && pl(S, id); return p ? p.o : 50; });
  mk.baixo = caixaBaixo(S); mk.opts = marketOptions(S, realPos(pos));
  mk.stage = "sell"; nextSeller(S, now);
  addLog(S, `Rodada ${mk.round}: ${POS_NAME[realPos(pos)]}${pos === "ZAG2" ? " (2º zagueiro)" : ""}.`, "big");
  return true;
}
// referência das opções: o titular dos humanos nessa posição (as opções têm que melhorar o time)
function posRef(S, pos) {
  const os = S.managers.map((m, i) => { const id = bestXI(S, m.club).xi[slotOf(pos)]; const p = id && pl(S, id); return p ? fitOvr(p, realPos(pos)) : 55; }).sort((a, b) => a - b);
  return { med: os[Math.floor((os.length - 1) / 2)], max: os[os.length - 1], min: os[0] };
}
function candidates(S, pos, avoid) {
  const hum = new Set(S.managers.map(m => m.club)), seen = new Set((S.mk ? S.mk.seen : []).concat(avoid || []));
  // quem apareceu no mercado passado só volta se ainda melhora o time de alguém da sala
  const antes = new Set(S.w.shown || []), volta = posRef(S, pos).min, all = [];
  W.byPos = W.byPos || (() => { const o = {}; Object.values(W.P).forEach(b => (o[b.pos] = o[b.pos] || []).push(b.id)); return o; })();
  (W.byPos[pos] || []).forEach(id => { if (seen.has(id)) return; const p = pl(S, id); if (!p || p.ret || hum.has(p.c) || p.age > 35 || (antes.has(id) && p.o <= volta)) return; all.push(p); });
  return all;
}
function marketOptions(S, pos, avoid, semOp) {
  const mk = S.mk, B = mk.B, maxM = Math.max(...S.managers.map(m => m.money)), ref = posRef(S, pos);
  const all = candidates(S, pos, avoid); const out = [], used = new Set(), N = Math.max(3, S.managers.length);
  const top = Math.max(1, Math.min(maxM * 0.95, B * 0.55));
  const pickFrom = (list, k, by) => { list = list.filter(p => !used.has(p.id)).sort(by); if (!list.length) return null; const p = pick(S, list.slice(0, k)); used.add(p.id); return p; };
  const byO = (a, b) => b.o - a.o || a.v - b.v;
  // nunca deixa a rodada vazia: se ninguém melhora o time, mostra os melhores que cabem no bolso
  const fill = (n, filt) => { const got = []; for (const lim of [top, maxM, 1e9]) { while (got.length < n) { const p = pickFrom(all.filter(x => x.v <= lim && (!filt || filt(x))), 6, byO); if (!p) break; got.push(p); } if (got.length >= n) break; } return got; };
  if (mk.style === "shelf") {
    // uma opção por jogador da sala, divididas entre ouro, prata e bronze
    const nO = Math.ceil(N / 3), nP = Math.ceil((N - nO) / 2), nB = N - nO - nP;
    const bands = [["ouro", nO, 0.18, 0.5, Math.max(ref.med + 3, Math.min(ref.max + 1, ref.med + 6))], ["prata", nP, 0.09, 0.24, ref.med + 1], ["bronze", nB, 0.025, 0.13, ref.med + 1]];
    bands.forEach(([tier, n, lo, hi, minO]) => {
      let got = 0;
      for (let f = 1; f <= 5 && got < n; f++) {
        const cand = all.filter(x => x.v >= B * lo / f && x.v <= Math.min(B * hi * f, top) && x.o >= minO - (f - 1) * 1.5);
        while (got < n) { const p = pickFrom(cand, tier === "ouro" ? 4 + n : 6 + n, byO); if (!p) break; out.push({ pid: p.id, tier }); got++; }
      }
    });
    if (out.length < N) fill(N - out.length).forEach(p => out.push({ pid: p.id, tier: "bronze" }));
    // prateleira pelo preço (ouro é a mais cara), como no vídeo
    out.forEach(o => o.price = priceOf(S, pl(S, o.pid))); out.sort((a, b) => b.price - a.price || pl(S, b.pid).o - pl(S, a.pid).o);
    out.forEach((o, i) => { o.tier = i < nO ? "ouro" : i < nO + nP ? "prata" : "bronze"; o.shelf = i + 1; o.price = priceOf(S, pl(S, o.pid), o.tier); });
  } else {
    const ages = { vet: [30, 35], auge: [24, 29], prom: [16, 23] }, K = Math.max(3, Math.ceil(N * 2 / 3)); // opções suficientes em cada categoria
    Object.entries(ages).forEach(([cat, [a0, a1]]) => {
      const got = [], inAge = x => x.age >= a0 && x.age <= a1;
      const sorter = cat === "prom" ? (a, b) => (b.pot + b.o) - (a.pot + a.o) : byO;
      for (let f = 1; f <= 4 && got.length < K; f++) {
        const minO = cat === "prom" ? ref.med - 2 - f * 1.5 : ref.med + 2 - f * 1.5;
        const cand = all.filter(x => inAge(x) && x.v >= B * 0.02 / f && x.v <= Math.min(B * 0.5 * f, top) && x.o >= minO && (cat !== "prom" || x.pot >= ref.med + 4 - f));
        while (got.length < K) { const p = pickFrom(cand, 4 + K, sorter); if (!p) break; got.push(p); }
      }
      if (got.length < K) fill(K - got.length, inAge).forEach(p => got.push(p));
      got.sort(sorter).forEach((p, i) => { const tier = ["ouro", "prata", "bronze"][Math.min(2, Math.floor(i * 3 / got.length))]; out.push({ pid: p.id, cat, shelf: i + 1, tier, price: priceOf(S, p, tier === "bronze" ? "bronze" : "") }); });
    });
  }
  cardBias(S, out, all, used, pos);
  if (!semOp) oportunidades(S, out, all, used);
  out.forEach(o => mk.seen.push(o.pid));
  return out;
}
/* ---------- cartas presidenciais x jogadores do mercado ----------
   PF: o jogador ajuda a cumprir a carta. PBAD: contratar esse jogador quebra a carta. */
const PF = {
  pais: (p, x) => p.nat === natOf(x.L.country), pais1: (p, x) => p.nat === natOf(x.L.country), sulam: p => SULAM.includes(p.nat), sulam2: p => SULAM.includes(p.nat),
  afr: p => AFRICA.includes(p.nat), br2: p => p.nat === "Brasil", nac4: (p, x) => !x.buys.some(b => b.nat === p.nat), craque: (p, x) => p.o >= cqOf(x.S),
  gringo: (p, x) => p.nat !== natOf(x.L.country), sub23: p => p.age <= 23, garimpo: (p, x, o) => o.price <= x.m.budget0 * 0.06,
  camisa9: (p, x) => x.pos === "ATA", lateral: (p, x) => x.pos === "LD" || x.pos === "LE", zaga: (p, x) => x.pos === "ZAG",
  base: p => p.age <= 21, vet2: p => p.age >= 30, pl2: (p, x) => ENG_LEAGUES.includes(leagueOf(x.S, p.c)), mesmaLiga: (p, x) => leagueOf(x.S, p.c) === x.lg,
  ouro2: (p, x, o) => o.tier === "ouro", bomba: (p, x, o) => o.price >= x.m.budget0 * 0.25,
  superProm: (p, x) => p.age <= 23 && p.pot >= cpOf(x.S), auge2: (p, x, o) => o.cat === "auge", vet1: (p, x, o) => o.cat === "vet", prom2: (p, x, o) => o.cat === "prom",
  ucl: p => p.tt && p.tt.u, mundo: p => p.tt && p.tt.w, liberta: p => p.tt && p.tt.b, selecao: p => p.tt && (p.tt.w || p.tt.e || p.tt.a), liga2: p => p.tt && p.tt.l, multi: p => p.tt && p.tt.l >= 5,
  goleiro: (p, x) => x.pos === "GOL", defesa2: (p, x) => DEF_POS.includes(x.pos), meio: (p, x) => MID_POS.includes(x.pos), ataque: (p, x) => ATK_POS.includes(x.pos),
  corrE: (p, x) => CARD_POS.corrE.includes(x.pos), corrD: (p, x) => CARD_POS.corrD.includes(x.pos), espinha: (p, x) => CARD_POS.espinha.includes(x.pos),
  duplaNac: (p, x) => !x.buys.length || x.buys.some(b => b.nat === p.nat), ligas3: (p, x) => !x.buys.some(b => leagueOf(x.S, b.from) === leagueOf(x.S, p.c)), geracoes: (p, x, o) => !x.buys.some(b => b.cat === o.cat),
  semTitulo: p => !(p.tt && p.tt.l), noBronzeAtk: (p, x, o) => ATK_POS.includes(x.pos) && o.tier !== "bronze", noPromAtk: (p, x, o) => ATK_POS.includes(x.pos) && o.cat !== "prom", economia: (p, x, o) => o.price <= x.m.budget0 * 0.25
};
Object.entries(QTD).forEach(([k, q]) => { PF[k] = q[3]; });
const PBAD = { semTitulo: p => p.tt && p.tt.l, noBronzeAtk: (p, x, o) => o.tier === "bronze" && ATK_POS.includes(x.pos), noPromAtk: (p, x, o) => o.cat === "prom" && ATK_POS.includes(x.pos), economia: (p, x, o) => o.price > x.m.budget0 * 0.25 };
const PNEED = { garimpo: 2, sulam2: 2, br2: 2, base: 2, vet2: 2, pl2: 2, mesmaLiga: 2, liga2: 3, auge2: 2, prom2: 2, ouro2: 2, pais: 3, nac4: 5, gringo: 3, duplaNac: 2, ligas3: 5, geracoes: 3, corrE: 2, corrD: 2, espinha: 3, meio: 3, ataque: 3, defesa2: 2, semTitulo: 2, economia: 2 };
Object.entries(QTD).forEach(([k, q]) => { PNEED[k] = q[0]; });
// short names para a marcação nas cartas de jogador
const PSHORT = { gringo: "estrangeiro", sub23: "até 23 anos", garimpo: "garimpo barato", camisa9: "centroavante", lateral: "lateral", zaga: "zagueiro", pais: "jogador do país", pais1: "jogador do país", sulam: "sul-americano", sulam2: "sul-americano", afr: "africano", br2: "brasileiro", nac4: "nacionalidade nova", craque: "craque", base: "jovem até 21", vet2: "experiente 30+", pl2: "joga na Inglaterra", mesmaLiga: "joga na sua liga", ouro2: "prateleira de ouro", bomba: "contratação bomba", superProm: "potencial alto", auge2: "jogador no auge", vet1: "veterano", prom2: "promessa", ucl: "campeão da Champions", mundo: "campeão do mundo", liberta: "campeão da Libertadores", selecao: "campeão por seleção", liga2: "campeão nacional", multi: "5+ títulos de liga", goleiro: "goleiro novo", defesa2: "defesa nova", meio: "meio-campo novo", ataque: "ataque novo", semTitulo: "tem título de liga", noBronzeAtk: "bronze no ataque", noPromAtk: "promessa no ataque", economia: "acima de 25% do orçamento" };
Object.assign(PSHORT, { duplaNac: "mesmo país de outro reforço", ligas3: "de liga nova", geracoes: "categoria que falta", corrE: "lado esquerdo", corrD: "lado direito", espinha: "espinha dorsal" });
Object.entries(QTD).forEach(([k, q]) => { PSHORT[k] = q[1]; });
const PBOM = { semTitulo: "sem título de liga", noBronzeAtk: "atacante que serve", noPromAtk: "atacante que serve", economia: "dentro do limite" };
// meta universal: o jogador que ajuda a cumprir
const UPF = { veterano: [p => p.age >= 30, "30 anos ou mais"], promessa: [p => p.age <= 21, "até 21 anos"], sulamU: [p => SULAM.includes(p.nat), "sul-americano"], canhotoU: [p => p.foot === "e", "canhoto"], campeaoU: [p => p.tt && p.tt.l, "tem título de liga"], casa: [(p, S, m) => p.nat === natOf(W.L[leagueOf(S, m.club)].country), "jogador do país"], craque: [(p, S) => p.o >= cqOf(S), "craque"] };
function uniOk(S, i) {
  const m = S.managers[i], k = S.uni, x = xiStats(S, m.club), buys = (S.mk && S.mk.buys[i]) || [];
  if (k === "casa") return x.ps.filter(p => UPF.casa[0](p, S, m)).length >= 3;
  if (k === "craque") return x.ps.some(p => p.o >= cqOf(S));
  if (k === "vendaU") return ((S.mk && S.mk.sells[i]) || []).filter(b => !b.bench).length >= 2;
  return buys.some(b => UPF[k][0](compradoComo(S, b), S, m));
}
function cardMarks(S, mi, o) {
  const m = S.managers[mi]; if (!m || !o || !S.mk) return [];
  const p = pl(S, o.pid); if (!p) return [];
  const out = [];
  m.pres.forEach(c => {
    if (c.st || c.uni) return; let x; try { x = Object.assign(cardCtx(S, mi, c), { pos: realPos(S.mk.pos || p.pos) }); } catch (e) { return; }
    x.cur = overAntes(S, mi, o);
    try { if (PBAD[c.k] && PBAD[c.k](p, x, o)) out.push({ k: c.k, good: false, t: PSHORT[c.k] }); else if (PF[c.k] && presGot(c.k, x) < presNeed(c.k) && PF[c.k](p, x, o)) out.push({ k: c.k, good: true, t: c.k === "craque" ? `craque ${cqOf(S)}+` : PBOM[c.k] || PSHORT[c.k] }); } catch (e) { }
  });
  const U = S.uni && UNI[S.uni] && UNI[S.uni].goal && !S.mk.done && UPF[S.uni]; if (U && !uniOk(S, mi) && U[0](p, S, m)) out.push({ k: "uni", good: true, t: "manchete: " + U[1] });
  return out;
}
/* ---------- opções garantidas ----------
   1) cada carta pendente ganha opções que servem para ela E cabem no bolso de quem tem a carta;
   2) todo presidente encontra pelo menos 3 jogadores melhores que o titular dele e que consegue pagar, se existirem no mundo;
      se não existir nenhum, aparecem promessas que podem passar o titular ou substitutos bem mais novos e quase no mesmo nível;
   3) quem está com o caixa baixo tem Oportunidades: preço 40% menor, só para esse grupo. */
const MELHORAS = 3;
const TODAS = new Set(["meio", "ataque", "corrE", "corrD"]); // precisam de todas as posições do grupo
function presNeed(k) { return PNEED[k] || 1; }
// o jogador como era quando foi contratado: clube de origem, over e taças daquele momento
function compradoComo(S, b) { const p = pl(S, b.pid) || {}; return Object.assign({}, p, { c: b.from, age: b.age, o: b.o, pot: b.pot != null ? b.pot : p.pot, nat: b.nat, pos: b.pos, tt: b.tt !== undefined ? b.tt : p.tt, tg: b.tg !== undefined ? b.tg : p.tg }); }
// over do titular da posição da rodada, antes de vender
function overAntes(S, mi) { const mk = S.mk; if (!mk || !mk.pos) return null; return mk.ov0 && mk.ov0[mi] != null ? mk.ov0[mi] : 50; }
// quantos já contam para a carta
function presGot(k, x) {
  const B = x.buys, G = CARD_POS[k];
  if (k === "nac4") return new Set(B.map(b => b.nat)).size;
  if (k === "ligas3") return new Set(B.map(b => leagueOf(x.S, b.from))).size;
  if (k === "geracoes") return new Set(B.map(b => b.cat).filter(c => CATS[c])).size;
  if (k === "duplaNac") { const n = {}; B.forEach(b => n[b.nat] = (n[b.nat] || 0) + 1); return Math.max(0, ...Object.values(n)); }
  if (k === "defesa2") return B.filter(b => G.includes(b.slot)).length;
  if (TODAS.has(k) || k === "espinha") return G.filter(p => x.allBuys.some(b => b.slot === p)).length;
  if (G) return x.allBuys.some(b => G.includes(b.slot)) ? 1 : 0;
  return B.filter(b => { try { return PF[k](compradoComo(x.S, b), Object.assign({}, x, { pos: b.slot, cur: b.st, buys: B.filter(y => y !== b) }), b); } catch (e) { return false; } }).length;
}
function cardBias(S, out, all, used, pos) {
  const mk = S.mk; if (!out.length) return; const n = S.managers.length, rl = mk.left.length + 1, prot = new Set(), cheio = out.length + Math.ceil(n / 2) + 3;
  const maxM = Math.max(...S.managers.map(m => m.money)), top = Math.max(1, Math.min(maxM * 0.95, mk.B * 0.55)), slot = mk.pos || pos;
  const ageOk = (o, p) => !o.cat || (o.cat === "vet" ? p.age >= 30 : o.cat === "auge" ? p.age >= 24 && p.age <= 29 : p.age <= 23);
  const catDe = p => p.age >= 30 ? "vet" : p.age >= 24 ? "auge" : "prom";
  const st = S.managers.map((m, i) => { const id = starterAt(S, i, slot), p = id && pl(S, id); return p ? p.o : 50; }), idade = S.managers.map((m, i) => { const id = starterAt(S, i, slot), p = id && pl(S, id); return p ? p.age : 99; });
  const ctx = S.managers.map((m, i) => m.pres.filter(c => !c.st && !c.uni).map(c => { try { return { c, x: Object.assign(cardCtx(S, i, c), { pos, cur: st[i] }) }; } catch (e) { return null; } }).filter(Boolean));
  const ruim = (mi, p, o) => ctx[mi].some(({ c, x }) => { try { return PBAD[c.k] && PBAD[c.k](p, x, o); } catch (e) { return false; } });
  // garante uma opção que passa em f e custa até lim para o presidente mi (troca uma que ninguém precisa ou acrescenta)
  const garante = (mi, f, lim, qtd, minO) => {
    const serve = (p, o) => o.price <= lim && p.o >= minO && !ruim(mi, p, o) && f(p, o);
    const tem = out.filter(o => serve(pl(S, o.pid), o)); tem.sort((a, b) => prot.has(b) - prot.has(a)).slice(0, qtd).forEach(o => prot.add(o));
    for (let falta = qtd - tem.length; falta > 0; falta--) {
      const novo = p => ({ pid: p.id, tier: "bronze", cat: mk.style === "cat" ? catDe(p) : undefined, price: priceOf(S, p, "") });
      const c = all.filter(p => !used.has(p.id) && p.v <= Math.min(top, lim) && serve(p, novo(p))).sort((a, b) => b.o - a.o || a.v - b.v).slice(0, 8); if (!c.length) return false;
      const p = pick(S, c), o = novo(p); used.add(p.id); if (o.cat === undefined) delete o.cat;
      const livres = out.filter(x => !prot.has(x) && ageOk(x, p)), nc = x => out.filter(y => y.cat === x.cat).length;
      const vai = livres.length && (mk.style !== "cat" || nc(livres[0]) > 2) ? pick(S, livres) : null;
      if (vai) out[out.indexOf(vai)] = o; else if (out.length < cheio) out.push(o); else return false;
      prot.add(o);
    }
    return true;
  };
  const fila = S.managers.map((m, i) => i).sort((a, b) => S.managers[a].money - S.managers[b].money);
  // cartas: quem tem menos rodadas para cumprir passa na frente
  const ped = []; fila.forEach(mi => ctx[mi].forEach(({ c, x }) => {
    const f = PF[c.k]; if (!f || c.k === "ouro2" || PBAD[c.k]) return; const falta = presNeed(c.k) - presGot(c.k, x); if (falta <= 0) return;
    const P = CARD_POS[c.k]; if (P && !P.includes(pos)) return; if (P && (TODAS.has(c.k) || c.k === "espinha") && x.allBuys.some(b => b.slot === pos)) return;
    ped.push({ mi, c, x, f, falta, folga: P ? 0 : rl - falta });
  }));
  ped.sort((a, b) => a.folga - b.folga).forEach(({ mi, c, x, f, falta, folga }) => {
    if (folga > 2 && rng(S) > Math.max(0.55, (falta + 1) / rl)) return; // ainda dá tempo: sorteia a rodada
    const din = S.managers[mi].money, F = (p, o) => { try { return !!f(p, x, o); } catch (e) { return false; } }, q = CARD_POS[c.k] ? 2 : 1;
    let ok = false; for (const [lim, mo] of [[din * (falta > 1 ? 0.5 : 0.8), st[mi] - 3], [din * 0.95, st[mi] - 8], [din * 0.95, 0]]) if (!ok) ok = garante(mi, F, lim, q, mo);
    if (ok) c.seen = (c.seen || 0) + 1;
  });
  // bolso: do mais pobre para o mais rico
  fila.forEach(mi => {
    const din = S.managers[mi].money, t = st[mi]; if (din < 0.5) return;
    for (const mo of [t + 2, t + 1]) if (garante(mi, () => true, din * 0.7, 1, mo)) break;
    garante(mi, () => true, din * 0.95, MELHORAS, t + 1);
    if (!out.some(o => pl(S, o.pid).o > t && o.price <= din)) garante(mi, p => (p.age <= 23 && p.pot > t) || (p.age <= 27 && p.age <= idade[mi] - 4 && p.o >= t - 3), din * 0.95, 2, t - 8);
    garante(mi, () => true, din * 0.95, 2, t - 4);
  });
  // arruma as prateleiras de novo
  if (mk.style === "cat") {
    const ord = c => c === "prom" ? (a, b) => { const x = pl(S, a.pid), y = pl(S, b.pid); return (y.pot + y.o) - (x.pot + x.o); } : (a, b) => { const x = pl(S, a.pid), y = pl(S, b.pid); return y.o - x.o || x.v - y.v; };
    const nova = []; Object.keys(CATS).forEach(c => { const g = out.filter(o => o.cat === c).sort(ord(c)); g.forEach((o, i) => { o.shelf = i + 1; o.tier = ["ouro", "prata", "bronze"][Math.min(2, Math.floor(i * 3 / g.length))]; nova.push(o); }); });
    out.splice(0, out.length, ...nova);
  } else {
    out.sort((a, b) => pl(S, b.pid).v - pl(S, a.pid).v || pl(S, b.pid).o - pl(S, a.pid).o); const nO = Math.ceil(out.length / 3), nP = Math.ceil((out.length - nO) / 2);
    out.forEach((o, i) => { o.tier = i < nO ? "ouro" : i < nO + nP ? "prata" : "bronze"; o.shelf = i + 1; });
  }
  out.forEach(o => { o.price = priceOf(S, pl(S, o.pid), o.tier === "bronze" ? "bronze" : ""); });
}
// caixa baixo: menos da metade do dinheiro de um presidente médio da sala, ou quase nada para o mercado; no máximo 2 oportunidades por mercado
const OP_MAX = 2, OP_DESC = 0.6;
function caixaBaixo(S) {
  const mk = S.mk, v = S.managers.map(m => m.money).sort((a, b) => a - b), med = v[Math.floor(v.length / 2)];
  return S.managers.map((m, i) => i).filter(i => (S.managers[i].money < med * 0.5 || S.managers[i].money < mk.B * 0.1) && ((mk.opU || {})[i] || 0) < OP_MAX);
}
function podeOp(S, mi, o) { return !o || !o.op || ((S.mk && S.mk.baixo) || []).includes(mi); }
function oportunidades(S, out, all, used) {
  const mk = S.mk, L = (mk.baixo || []).slice().sort((a, b) => S.managers[a].money - S.managers[b].money); if (!L.length) return;
  const q = Math.min(4, Math.ceil(L.length / 2) + 1), n0 = out.length;
  for (let k = 0; k < q; k++) {
    const mi = L[Math.floor(k * L.length / q)], din = S.managers[mi].money, id = starterAt(S, mi, mk.pos), cur = id ? pl(S, id).o : 50, pr = p => din < 1 && p.v < Math.max(3, mk.B * 0.02) ? 0 : r05(Math.max(0.5, priceOf(S, p, "") * OP_DESC));
    const fx = [[24, 29], [16, 23], [30, 35]][(mk.round + k) % 3]; // varia a idade: não só veterano barato
    let c = []; for (const [mo, l, livre] of [[cur + 1, 0.8, 0], [cur + 3, 0.6, 1], [cur + 1, 0.8, 1], [cur - 2, 1, 1], [0, 1, 1]]) { c = all.filter(p => !used.has(p.id) && (livre || (p.age >= fx[0] && p.age <= fx[1])) && p.o >= mo && p.v <= mk.B * 0.2 && pr(p) <= din * l); if (c.length) break; }
    if (!c.length) continue;
    const p = pick(S, c.sort((a, b) => b.o - a.o || a.v - b.v).slice(0, 6)); used.add(p.id);
    const o = { pid: p.id, tier: "bronze", op: 1, de: priceOf(S, p, ""), price: pr(p) }; if (mk.style === "cat") o.cat = p.age >= 30 ? "vet" : p.age >= 24 ? "auge" : "prom";
    o.shelf = (o.cat ? out.filter(x => x.cat === o.cat).length : out.length) + 1; out.push(o);
  }
  if (mk.style === "cat" && out.length > n0) { const g = Object.keys(CATS).flatMap(c => out.filter(o => o.cat === c)); out.splice(0, out.length, ...g); }
}
/* ---------- dá para cumprir? ----------
   Antes de entregar uma presidencial, confere com o clube, o dinheiro e as posições que ainda faltam no mercado. */
const CONFLITO = [["liga2", "semTitulo"], ["multi", "semTitulo"], ["ucl", "semTitulo"], ["mundo", "semTitulo"], ["cofre", "gasta"], ["cofre", "reform"], ["economia", "bomba"], ["economia", "craque"], ["jovem", "vet2"], ["leilao", "semLeilao"], ["fiel", "vende1"], ["fiel", "vendeCaro"], ["mantem", "reform"], ["prom2", "noPromAtk"], ["gringo", "pais"], ["segunda", "grife"], ["semTaca", "taca3"], ["liga2", "semTaca"], ["doCampeao", "semTitulo"], ["taca3", "semTitulo"], ["vende3", "fiel"], ["vende3", "mantem"], ["vendeVet", "fiel"], ["contas", "fiel"], ["cirurgico", "quatro"], ["cirurgico", "reform"], ["cirurgico", "nac4"], ["cascudo", "jovem"], ["cascudo", "base"], ["cascudo", "prom2"], ["peso2", "economia"], ["peso2", "cofre"], ["pl2", "mesmaLiga"], ["semTaca", "embalo"], ["mantem", "quatro"], ["contas", "gasta"], ["mantem", "nac4"]];
const conflita = (a, b) => CONFLITO.some(([x, y]) => (x === a && y === b) || (x === b && y === a));
// lugar do clube na liga pela força do elenco: 0 = o mais forte, 1 = o mais fraco. Cada meta só sai para quem ela não é nem de graça nem impossível
function forcaNaLiga(S, cid) { const c = S.season && S.season.comps[leagueOf(S, cid)]; if (!c || !c.teams) return 0.5; const f = teamStr(S, cid); return c.teams.filter(t => t !== cid && teamStr(S, t) > f).length / Math.max(1, c.teams.length - 1); }
const FIM_FORCA = { saldo: [0.2, 0.8], vitorias: [0, 0.4], semZ4: [0.6, 1], titulo: [0, 0.25], top4: [0, 0.4], metade: [0.3, 0.8], copa: [0, 0.7], gols: [0, 0.45], defesa: [0, 0.45], final: [0, 0.3], copaSemi: [0, 0.3], fortaleza: [0, 0.6], visitante: [0, 0.6], derrotas: [0, 0.45], sequencia: [0, 0.8], selecaoCamp: [0, 0.3], premio: [0, 0.3], largada: [0, 0.4], cont: [0, 0.8] };
function sorteiaRival(S, mi) { const m = S.managers[mi], lg = leagueOf(S, m.club), f = teamStr(S, m.club), o = S.managers.map((x, i) => i).filter(i => i !== mi), L = o.filter(i => leagueOf(S, S.managers[i].club) === lg).sort((a, b) => Math.abs(teamStr(S, S.managers[a].club) - f) - Math.abs(teamStr(S, S.managers[b].club) - f)).slice(0, 3); m.rival = pick(S, L.length ? L : o); }
function presDados(S, mi) {
  const m = S.managers[mi], on = S.mk && !S.mk.done, left = on ? S.mk.left : S.settings.fast ? FAST_POS : MARKET_POS, x = cardCtx(S, mi, { from: on ? S.mk.round : 0 }); if (!on) Object.assign(x, { allBuys: [], buys: [], allSells: [] });
  const B = Math.max(10, Math.exp(S.managers.reduce((s, q) => s + Math.log(Math.max(5, q.money)), 0) / S.managers.length)), top = Math.max(1, Math.min(Math.max(...S.managers.map(q => q.money)) * 0.95, B * 0.55));
  const cache = {}, vagas = left.map(pos => { const rp = realPos(pos), id = starterAt(S, mi, pos), p = id && pl(S, id), cur = p ? p.o : 50; return { pos: rp, st: p || null, cur, cand: (cache[rp] = cache[rp] || candidates(S, rp).filter(q => q.v <= Math.min(top, m.money * 0.95))).filter(q => q.o >= cur - 8) }; });
  return { m, x, left, vagas, B, on, n: left.length, xs: xiStats(S, m.club) };
}
function presViable(S, mi, k, D) {
  const { m, x, vagas, n } = D, d = PRES[k], b0 = m.budget0 || 1, din = m.money, tem = (...P) => vagas.filter(v => P.includes(v.pos) && v.cand.length > 1).length, ja = p => x.allBuys.some(b => b.slot === p);
  if (d.se && !d.se(x)) return false;
  if (d.t === "fim") {
    const K = f => compsOf(S, m.club).some(f), r = forcaNaLiga(S, m.club), F = FIM_FORCA[k];
    if (["copa", "copaSemi"].includes(k) && !K(c => c.kind === "cup")) return false; if (k === "cont" && !K(c => c.kind === "cont")) return false; if (k === "final" && !K(c => c.kind === "cup" || c.kind === "cont")) return false;
    if ((k === "rival" || k === "classico") && !S.managers.some((o, i) => i !== mi && leagueOf(S, o.club) === x.lg)) return false;
    return !F || (r >= F[0] && r <= F[1]);
  }
  switch (k) {
    case "goleiro": return !ja("GOL") && tem("GOL") > 0;
    case "camisa9": return !ja("ATA") && tem("ATA") > 0;
    case "lateral": return !ja("LD") && !ja("LE") && tem("LD", "LE") > 0;
    case "zaga": return !ja("ZAG") && tem("ZAG") > 0;
    case "defesa2": return tem(...DEF_POS) >= 3;
    case "corrE": case "corrD": return CARD_POS[k].every(p => !ja(p) && tem(p)) && din >= b0 * 0.12;
    case "espinha": return CARD_POS[k].filter(p => !ja(p) && tem(p)).length >= 4 && din >= b0 * 0.15;
    case "meio": case "ataque": { const P = CARD_POS[k]; return P.every(p => ja(p) || tem(p)) && P.filter(p => !ja(p)).length >= 2 && din >= b0 * 0.15; }
    case "noBronzeAtk": case "noPromAtk": return vagas.filter(v => ATK_POS.includes(v.pos)).length >= 2;
    case "reform": return n <= 6 && n >= 3 && din >= b0 * 0.3 && vagas.every(v => v.cand.filter(p => p.v <= din / n).length > 1);
    case "fiel": return n >= 5;
    case "leilao": return S.managers.length > 3 && n >= 4 && din >= b0 * 0.15;
    case "semLeilao": return S.managers.length > 1 && n >= 4;
    case "semTitulo": case "economia": return n >= 4 && vagas.filter(v => v.cand.some(p => p.v <= Math.min(din / 2, b0 * 0.25) && (k === "economia" || !(p.tt && p.tt.l)) && p.o >= v.cur - 2)).length >= 3;
    case "cirurgico": return n >= 5;
    case "quatro": return n >= 6 && din >= b0 * 0.2;
    case "vende3": return n >= 5;
    case "vendeVet": return vagas.filter(v => v.st && v.st.age >= 29).length >= 2;
    case "contas": return n >= 5 && x.allSells.reduce((s, b) => s + b.price, 0) >= x.allBuys.reduce((s, b) => s + b.price, 0) * 0.3;
    case "cascudo": return D.xs.age >= 28 - n * 0.2 && D.xs.age < 28.5;
    case "cofre": return din >= b0 * 0.3;
    case "gasta": return din > b0 * 0.15 && n >= 3;
    case "ouro2": return n >= 4 && din >= D.B * 0.7;
    case "vende1": return !x.allSells.some(s => !s.bench) && vagas.some(v => v.st);
    case "vendeCaro": return !x.allSells.some(s => !s.bench && s.price >= b0 * 0.1) && vagas.filter(v => v.st && sellPrice(S, v.st) >= b0 * 0.1).length >= 2;
    case "mantem": return !D.on ? n <= 8 : D.xs.ps.filter(p => (S.mk.xi0[mi] || []).includes(p.id)).length >= 5;
    case "jovem": return D.xs.age <= 26 + n * 0.2 && D.xs.age > 25.3;
    case "media1": case "media3": { // soma o que dá para melhorar gastando por igual nas posições que faltam (metade disso já tem que bastar)
      const g = vagas.reduce((s, v) => s + Math.max(0, v.cand.reduce((a, p) => p.v <= din / n * 1.3 + (v.st ? v.st.v * 0.9 : 0) && p.o > a ? p.o : a, 0) - v.cur), 0); return g / 11 >= (k === "media1" ? 1 : 3) * 1.8; }
  }
  const f = PF[k]; if (!f) return true; const need = presNeed(k); if (n < (need >= 5 ? 9 : need >= 3 ? 7 : need > 1 ? 4 : 1)) return false;
  const lim = need > 1 ? din / need : din * 0.9; let ok = 0;
  for (const v of vagas) { const X = Object.assign({}, x, { pos: v.pos, cur: v.cur, buys: ["nac4", "ligas3", "geracoes", "duplaNac"].includes(k) ? [] : x.buys }); let c = 0; for (const p of v.cand) { const o = { pid: p.id, price: priceOf(S, p, ""), tier: "", cat: p.age >= 30 ? "vet" : p.age >= 24 ? "auge" : "prom" }; try { if (o.price <= lim && f(p, X, o) && ++c > 1) break; } catch (e) { } } if (c > 1) ok++; }
  return ok >= need + (n > need + 1 ? 1 : 0);
}
function priceOf(S, p, tier) { let v = Math.max(0.5, p.v); if (S.uni === "infl") v *= 1.2; if (S.uni === "dolar" && S.lg && p.nat !== natOf(W.L[S.lg].country)) v *= 1.15; if (S.uni === "baseBarata" && p.age <= 21) v *= 0.8; if (S.uni === "vetBarato" && p.age >= 30) v *= 0.75; if (S.uni === "liquida" && tier === "bronze") v *= 0.7; if (S.uni === "luxo" && v > (S.B0 || 100) * 0.25) v *= 1.1; return r05(v); }
function sellPrice(S, p, valor) { let k = S.uni === "venda" ? 1 : 0.9; if (valor) k = 1.5; return r05(Math.max(0.5, p.v * k)); }
function useCor(S, mi, k) { const m = S.managers[mi]; const c = m.cor.find(c => c.k === k && !c.used); if (!c) return false; c.used = true; c.when = S.mk ? S.mk.round : 0; return true; }
function hasCor(S, mi, k) { return S.managers[mi].cor.some(c => c.k === k && !c.used); }
// escudo: a primeira coringa contra você é anulada
function shielded(S, target, by, what) { if (!hasCor(S, target, "escudo")) return false; useCor(S, target, "escudo"); addLog(S, `${S.managers[target].name} tinha um Escudo! A carta na manga ${what} de ${S.managers[by].name} foi anulada.`, "cor"); return true; }
function captainOf(S, mi) { const { xi } = bestXI(S, S.managers[mi].club); let b = null; xi.forEach(id => { if (!id) return; const p = pl(S, id); if (!b || p.v > b.v) b = p; }); return b && b.id; }

// ---- vender ou manter ----
function mkSell(S, mi, v, valor, now) {
  const mk = S.mk; if (mk.stage !== "sell" || mk.sell[mi] != null || mk.blocked[mi] != null || mk.sellTurn !== mi) return false;
  const st = starterAt(S, mi, mk.pos); if (!st && v) return false;
  if (!v && mk.forced[mi] != null && st) return false; // venda forçada: não pode manter
  if (v && S.uni === "capitao" && st === captainOf(S, mi)) return false;
  if (valor && v) { if (!useCor(S, mi, "valor")) return false; mk.flags[mi] = Object.assign({}, mk.flags[mi], { valor: true }); addLog(S, `${S.managers[mi].name} usou Valor superfaturado!`, "cor"); }
  mk.sell[mi] = !!v; const p = st && pl(S, st);
  addLog(S, `${S.managers[mi].name}: ${v ? `vende ${p.n}` : p ? `fica com ${p.n}` : "segue sem titular"}.`, v ? "sell" : "");
  nextSeller(S, now); return true;
}
// sentido horário: começa em quem escolheu a posição; cada um tem o seu tempo
function nextSeller(S, now) {
  const mk = S.mk, n = S.managers.length, start = S.order.indexOf(mk.chooser);
  for (let k = 0; k < n; k++) { const i = S.order[(start + k) % n]; if (mk.sell[i] == null && mk.blocked[i] == null) { mk.sellTurn = i; mk.deadline = dl(S, "sell", now); S.deadline = mk.deadline; mk.botAt = now + 1200; return; } }
  mk.sellTurn = null; checkSellDone(S, now);
}
function checkSellDone(S, now) {
  const mk = S.mk; if (!S.managers.every((m, i) => mk.sell[i] != null || mk.blocked[i] != null)) return;
  S.managers.forEach((m, i) => {
    if (!mk.sell[i]) return; const pid = starterAt(S, i, mk.pos); if (!pid) return; const p = pl(S, pid);
    const price = sellPrice(S, p, mk.flags[i] && mk.flags[i].valor); m.money = r05(m.money + price);
    sendAway(S, pid); mk.sells[i].push({ pid, price, r: mk.round, forced: mk.forced[i] != null }); addLog(S, `${m.name} vendeu ${p.n} (${p.o}) por ${fmtM(price)}.`, "sell");
  });
  if (mk.style === "cat") { mk.stage = "cat"; mk.deadline = dl(S, "cat", now); }
  else { mk.stage = "pick"; mk.deadline = dl(S, "pick", now); }
  S.deadline = mk.deadline;
}
function sendAway(S, pid) {
  const p = pl(S, pid); const hum = new Set(S.managers.map(m => m.club));
  const cands = Object.keys(W.C).map(Number).filter(c => !hum.has(c) && c !== p.c && W.L[W.C[c].lg].tier === 1);
  let c = null; for (let g = 0; g < 40 && !c; g++) { const x = pick(S, cands); const sv = squadValue(S, x); if (sv > p.v * 6 && sv < p.v * 60) c = x; }
  moveTo(S, pid, c || pick(S, cands));
}
function moveTo(S, pid, cid) {
  if (S.w.mv[pid] == null) { const n = S.w.n || 0; (S.w.m0 = S.w.m0 || {})[pid] = S.w.tit && S.w.tit[n] ? n + 1 : n; } // primeira mudança de clube: até aqui os títulos vêm do clube de origem
  S.w.mv[pid] = cid; S.w.rev++;
}
/* ---------- títulos ganhos durante a carreira ----------
   No fim de cada temporada, todo o elenco do campeão ganha a taça, no mundo inteiro. Para a sala não crescer demais, guarda só
   os clubes campeões (S.w.tit) e, para quem já mudou de clube, as taças dele (S.w.tp). Cada letra é um título (a mesma de tt). */
const TIT_CONT = { ucl: "u", lib: "b", uel: "x", uecl: "k", sula: "s", ccc: "o", acl: "o" };
function guardarTitulos(S) {
  const n = S.w.n || 0, T = {}; S.w.tit = S.w.tit || {}; if (S.w.tit[n]) return;
  Object.values(S.season.comps).forEach(c => {
    const k = c.kind === "league" ? (W.L[c.lg] && W.L[c.lg].tier === 1 ? "l" : "") : c.kind === "cup" ? "c" : c.id === "sm" ? "z" : c.id === "inter" ? "m" : TIT_CONT[c.id] || "";
    const cid = c.champ || (c.kind === "league" && S.season.champs && S.season.champs.league[c.lg]); if (k && cid) T[cid] = (T[cid] || "") + k;
  });
  S.w.tp = S.w.tp || {}; Object.entries(S.w.mv || {}).forEach(([id, cid]) => { if (T[cid]) { const p = pl(S, +id); if (p && !p.ret) S.w.tp[id] = (S.w.tp[id] || "") + T[cid]; } });
  S.w.tit[n] = T; S.w.rev++;
}
// taças que o jogador ganhou nesta carreira, ex.: { l: 1, c: 1 }
function titJogo(S, id, b, ini) {
  const T = S.w.tit; if (!T) return null; let t = (S.w.tp && S.w.tp[id]) || "";
  const lim = S.w.mv && S.w.mv[id] != null ? (S.w.m0 && S.w.m0[id]) || 0 : Infinity;
  for (const k in T) if (+k >= (ini || 0) && +k < lim && T[k][b.c]) t += T[k][b.c];
  if (!t) return null; const o = {}; for (const k of t) o[k] = (o[k] || 0) + 1; return o;
}
// ---- modo carreira: primeiro a categoria (secreta), depois o jogador ----
function catsAvail(S) { const mk = S.mk; return Object.keys(CATS).filter(c => mk.opts.some(o => o.cat === c)); }
function mkCat(S, mi, cat, now) {
  const mk = S.mk; if (mk.stage !== "cat" || mk.blocked[mi] != null || mk.cats[mi] !== undefined) return false;
  if (cat) { const os = mk.opts.filter(o => o.cat === cat); if (!os.length || !os.some(o => o.price <= S.managers[mi].money && podeOp(S, mi, o))) return false; }
  mk.cats[mi] = cat || null;
  if (S.managers.every((m, i) => mk.cats[i] !== undefined || mk.blocked[i] != null)) {
    mk.stage = "pick"; mk.deadline = dl(S, "pick", now); S.deadline = mk.deadline;
    S.managers.forEach((m, i) => { if (!mk.cats[i]) mk.picks[i] = -1; });
    const txt = Object.keys(CATS).map(c => { const w = S.managers.map((m, i) => i).filter(i => mk.cats[i] === c); return w.length ? `${CATS[c]}: ${w.map(i => S.managers[i].name).join(", ")}` : null; }).filter(Boolean).join(" · ");
    addLog(S, txt ? `Escolhas: ${txt}.` : "Ninguém foi ao mercado nesta posição.", "big");
    checkPickDone(S, now);
  }
  return true;
}
function optsFor(S, mi) { const mk = S.mk; let o = mk.opts; if (mk.style === "cat") o = o.filter(x => x.cat === mk.cats[mi]); return mk.extra[mi] ? o.concat([mk.extra[mi]]) : o; }
function mkPick(S, mi, i, fl, now) {
  const mk = S.mk; if (mk.stage !== "pick" || mk.blocked[mi] != null || mk.picks[mi] != null) return false;
  const opts = optsFor(S, mi); if (i !== -1 && !opts[i]) return false;
  fl = fl || {};
  if (i !== -1) { if (!podeOp(S, mi, opts[i])) return false; let price = opts[i].price; if (fl.desc) price = r05(price * 0.7); if (price > S.managers[mi].money + 1e-9) return false; } // sem dinheiro: bloqueado
  ["semd", "desc", "dobro"].forEach(k => { if (fl[k] && i !== -1 && useCor(S, mi, k)) { mk.flags[mi] = Object.assign({}, mk.flags[mi], { [k]: true }); } });
  mk.picks[mi] = i; checkPickDone(S, now); return true;
}
function checkPickDone(S, now) { const mk = S.mk; if (S.managers.every((m, i) => mk.picks[i] != null || mk.blocked[i] != null)) resolvePicks(S, now); }
function resolvePicks(S, now) {
  const mk = S.mk; const by = {};
  S.managers.forEach((m, i) => { const k = mk.picks[i]; if (k == null || k < 0 || mk.blocked[i] != null) return; const o = optsFor(S, i)[k]; (by[o.pid] = by[o.pid] || []).push(i); });
  mk.res = { picks: Object.assign({}, mk.picks), cats: Object.assign({}, mk.cats), buys: [] }; mk.queue = [];
  Object.entries(by).forEach(([pid, who]) => {
    pid = +pid; const o = findOpt(S, pid);
    if (who.length === 1) return buy(S, who[0], o, o.price);
    const sd = who.filter(i => mk.flags[i] && mk.flags[i].semd);
    if (sd.length === 1) { buy(S, sd[0], o, o.price); addLog(S, `${S.managers[sd[0]].name} usou Jogador sem disputa e levou ${pl(S, pid).n} sem leilão!`, "cor"); who.filter(i => i !== sd[0]).forEach(i => mk.lost[i] = "free"); return; }
        mk.queue.push({ pid, who, price: o.price });
  });
  S.managers.forEach((m, i) => { if (mk.flags[i] && mk.flags[i].dobro && mk.res.buys.some(b => b[0] === i)) mk.lost[i] = mk.lost[i] || "dobro"; });
  nextAuction(S, now);
}
function findOpt(S, pid) { const mk = S.mk; return mk.opts.find(x => x.pid === pid) || Object.values(mk.extra || {}).find(x => x.pid === pid) || (S.win && S.win.pool || []).find(x => x.pid === pid) || { pid, tier: "?", price: pl(S, pid).v }; }
function buy(S, mi, o, price) {
  const m = S.managers[mi], mk = S.mk; if (mk.flags[mi] && mk.flags[mi].desc) { price = r05(price * 0.7); mk.flags[mi].desc = false; } // vale para uma contratação, com ou sem leilão
  price = Math.min(price, m.money); m.money = r05(m.money - price); const p = pl(S, o.pid);
  moveTo(S, o.pid, m.club); mk.buys[mi].push({ pid: o.pid, tt: p.tt || null, tg: p.tg || null, st: overAntes(S, mi), price, tier: o.tier, cat: o.cat, shelf: o.shelf, r: mk.round, pos: p.pos, slot: mk.pos ? realPos(mk.pos) : p.pos, nat: p.nat, age: p.age, o: p.o, pot: p.pot, from: p.c });
  if (o.op) { mk.opU = mk.opU || {}; mk.opU[mi] = (mk.opU[mi] || 0) + 1; }
  if (mk.res) mk.res.buys.push([mi, o.pid, price]);
  addLog(S, `${m.team} contratou ${p.n} (${p.o}${o.cat ? ", " + CATS[o.cat].toLowerCase() : o.tier ? ", " + o.tier : ""}) por ${fmtM(price)}.`, "buy");
}
function auctionStep(S) { const B = S.mk.B; return B >= 400 ? 10 : B >= 150 ? 5 : B >= 50 ? 2 : 1; }
function nextAuction(S, now) {
  const mk = S.mk; mk.auc = null;
  const q = mk.queue && mk.queue.shift();
  if (q) {
    const who = q.who.filter(i => S.managers[i].money >= q.price);
    if (who.length <= 1) { if (who.length) buy(S, who[0], findOpt(S, q.pid), q.price, "auc"); return nextAuction(S, now); }
    if (S.uni === "sorteio") { // sem leilão: sorteio na tela, com a roleta girando entre quem escolheu
      const w = pick(S, who); mk.drw = { pid: q.pid, who, w, price: q.price, t0: now, at: now + 6500 }; mk.stage = "sorteio"; mk.deadline = mk.drw.at; S.deadline = mk.deadline; return;
    }
    mk.auc = { pid: q.pid, who, base: q.price, bid: q.price, lead: null, step: auctionStep(S), out: {}, infl: [], deadline: dl(S, "auc", now) + 4000 };
    who.forEach(i => (mk.aucIn[i] = mk.aucIn[i] || []).push(mk.round));
    mk.stage = "auction"; S.deadline = mk.auc.deadline;
    addLog(S, `Leilão! ${who.map(i => S.managers[i].name).join(" x ")} disputam ${pl(S, q.pid).n}. Lance mínimo ${fmtM(q.price + mk.auc.step)}.`, "auc");
    return;
  }
  const left = mk.opts.filter(o => !mk.res.buys.some(b => b[1] === o.pid) && !S.managers.some(m => pl(S, o.pid).c === m.club));
  const rp = Object.keys(mk.lost).map(Number).filter(i => left.length && (mk.lost[i] === "free" || mk.lost[i] === "dobro" || hasCor(S, i, "chance")));
  if (rp.length && !mk.rpDone) { mk.rpDone = true; mk.rp = { who: rp, picks: {}, left: left.map(o => o.pid) }; mk.stage = "repick"; mk.deadline = dl(S, "repick", now); S.deadline = mk.deadline; return; }
  finishRound(S, now);
}
function mkBid(S, mi, amt, now) {
  const a = S.mk.auc; if (!a || S.mk.stage !== "auction" || !a.who.includes(mi) || a.out[mi] || a.lead === mi) return false;
  const min = a.lead == null ? a.base + a.step : a.bid + a.step; amt = Math.max(min, r05(amt || min));
  if (amt > S.managers[mi].money) return false; // sem dinheiro: bloqueado
  { const L = S.mk.aucBid = S.mk.aucBid || {}; (L[mi] = L[mi] || []).push(S.mk.round); }
  a.bid = amt; a.lead = mi; a.deadline = Math.max(a.deadline, now + 7000); S.deadline = a.deadline;
  a.hist = (a.hist || []).concat([[mi, amt]]).slice(-12);
  if (a.who.filter(i => !a.out[i]).length === 1) endAuction(S, now);
  return true;
}
function mkPass(S, mi, now) {
  const a = S.mk.auc; if (!a || !a.who.includes(mi) || a.out[mi] || a.lead === mi) return false;
  a.out[mi] = true; const alive = a.who.filter(i => !a.out[i]);
  if (alive.length === 1 && (a.lead === alive[0] || a.lead == null)) { if (a.lead == null) { a.lead = alive[0]; a.bid = a.base; } endAuction(S, now); }
  else if (!alive.length) endAuction(S, now);
  return true;
}
function mkMartelo(S, mi, now) { const a = S.mk && S.mk.auc; if (!a || a.lead !== mi || !useCor(S, mi, "martelo")) return false; addLog(S, `${S.managers[mi].name} bateu o martelo!`, "cor"); endAuction(S, now); return true; }
function endAuction(S, now) {
  const mk = S.mk, a = mk.auc; if (!a) return;
  if (a.lead == null) { a.lead = pick(S, a.who); a.bid = a.base; addLog(S, `Ninguém deu lance: sorteio deu ${S.managers[a.lead].name}.`, "auc"); }
  let price = a.bid; const infl = a.infl.filter(i => !shielded(S, a.lead, i, "Aumentar o preço")); const extra = infl.length * inflDe(S);
  if (extra) { price += extra; addLog(S, `${infl.map(i => S.managers[i].name).join(" e ")} usou Aumentar o preço: +${fmtM(extra)} no leilão!`, "cor"); }
  const o = findOpt(S, a.pid);
  buy(S, a.lead, o, price, "auc"); (mk.aucWon[a.lead] = mk.aucWon[a.lead] || []).push(mk.round);
  a.who.filter(i => i !== a.lead).forEach(i => { if (!mk.lost[i]) mk.lost[i] = "chance"; });
  addLog(S, `${S.managers[a.lead].team} levou ${pl(S, a.pid).n} no leilão.`, "auc");
  mk.auc = null; nextAuction(S, now);
}
function inflDe(S) { return r05(25 * finScale(S)); }
function mkInfl(S, mi) {
  const a = S.mk && S.mk.auc; if (!a || a.infl.includes(mi) || a.lead === mi) return false;
  if (!useCor(S, mi, "infl")) return false; a.infl.push(mi); addLog(S, `${S.managers[mi].name} guardou uma surpresa para quem ganhar este leilão...`, "cor"); return true;
}
function mkRepick(S, mi, pid, now) {
  const mk = S.mk, rp = mk.rp; if (!rp || mk.stage !== "repick" || !rp.who.includes(mi) || rp.picks[mi] !== undefined) return false;
  if (pid != null && !rp.left.includes(pid)) return false;
  if (pid != null) { const o = findOpt(S, pid); if (o.price > S.managers[mi].money || !podeOp(S, mi, o)) return false; if (!["free", "dobro"].includes(mk.lost[mi]) && !useCor(S, mi, "chance")) return false; }
  rp.picks[mi] = pid; if (rp.who.every(i => rp.picks[i] !== undefined)) resolveRepick(S, now);
  return true;
}
function resolveRepick(S, now) {
  const mk = S.mk, rp = mk.rp; const by = {};
  rp.who.forEach(i => { const pid = rp.picks[i]; if (pid != null) (by[pid] = by[pid] || []).push(i); });
  mk.queue = []; mk.lost = {};
  Object.entries(by).forEach(([pid, who]) => { const o = findOpt(S, +pid); if (who.length === 1) buy(S, who[0], o, o.price); else mk.queue.push({ pid: +pid, who, price: o.price }); });
  mk.rp = null; nextAuction(S, now);
}
function finishRound(S, now) {
  const mk = S.mk; mk.stage = "result"; mk.deadline = now + 7000; S.deadline = mk.deadline;
  mk.opts.forEach(o => { if (!o.op && !mk.res.buys.some(b => b[1] === o.pid)) S.season.pool.push(Object.assign({ pos: realPos(mk.pos) }, o)); });
  // quem vendeu e não contratou fica com o reserva
  mk.res.subs = {}; S.managers.forEach((m, i) => { if (mk.sells[i].some(s => s.r === mk.round) && !mk.res.buys.some(b => b[0] === i)) mk.res.subs[i] = starterAt(S, i, mk.pos) || null; });
  mk.log.push({ r: mk.round, blk: Object.keys(mk.blocked).map(Number), pos: mk.pos, opts: mk.opts, picks: mk.res.picks, cats: mk.res.cats, buys: mk.res.buys });
  checkLiveCards(S);
}
function mkCard(S, mi, k, target, now) {
  const mk = S.mk; if (!mk || S.phase !== "market") return false;
  const T = target != null ? S.managers[target] : null;
  if (k === "bloq") { if (!["pos", "sell"].includes(mk.stage) || !T || target === mi || mk.blocked[target] != null || mk.sell[target] != null) return false; if (!useCor(S, mi, "bloq")) return false; if (shielded(S, target, mi, "Bloqueio")) return true; mk.blocked[target] = mi; addLog(S, `${S.managers[mi].name} usou Bloqueio de mercado em ${T.name}! Ele fica fora desta rodada.`, "cor"); if (mk.stage === "sell" && mk.sellTurn === target) nextSeller(S, now); return true; }
  if (k === "forcada") { if (mk.stage !== "sell" || !T || target === mi || mk.blocked[target] != null || !starterAt(S, target, mk.pos) || mk.forced[target] != null || (S.uni === "capitao" && starterAt(S, target, mk.pos) === captainOf(S, target))) return false; if (!useCor(S, mi, "forcada")) return false; if (shielded(S, target, mi, "Venda forçada")) return true; mk.forced[target] = mi; if (mk.sell[target] === false) mk.sell[target] = true; addLog(S, `${S.managers[mi].name} usou Venda forçada: ${T.name} é obrigado a vender o titular!`, "cor"); return true; }
  if (k === "posicao") { if (mk.stage !== "pos" || mk.chooser === mi || !useCor(S, mi, "posicao")) return false; mk.chooser = mi; mk.deadline = dl(S, "pos", now); S.deadline = mk.deadline; addLog(S, `${S.managers[mi].name} tomou a vez e vai escolher a posição!`, "cor"); return true; }
  if (k === "reroll") { if (mk.stage !== "sell" || mk.rerolled || !useCor(S, mi, "reroll")) return false; mk.rerolled = true; const old = mk.opts.map(o => o.pid); mk.opts = marketOptions(S, realPos(mk.pos), old); addLog(S, `${S.managers[mi].name} usou Mercado novo: as opções mudaram!`, "cor"); return true; }
  if (k === "espiao") { if (!["pick", "cat"].includes(mk.stage) || !T || target === mi || mk.spy[mi] != null) return false; if (!useCor(S, mi, "espiao")) return false; mk.spy[mi] = target; addLog(S, `${S.managers[mi].name} mandou um espião...`, "cor"); return true; }
  if (k === "olheiro") {
    if (mk.stage !== "pick" || mk.extra[mi] || mk.picks[mi] != null || mk.blocked[mi] != null) return false;
    const ex = marketOptions(S, realPos(mk.pos), mk.opts.map(o => o.pid), true).filter(o => o.price <= S.managers[mi].money && (mk.style !== "cat" || o.cat === mk.cats[mi]));
    if (!ex.length) return false; if (!useCor(S, mi, "olheiro")) return false;
    const o = ex.sort((a, b) => pl(S, b.pid).o - pl(S, a.pid).o)[0]; o.tier = "olheiro"; o.cat = mk.cats[mi] || o.cat; mk.extra[mi] = o; addLog(S, `${S.managers[mi].name} acionou o olheiro e tem uma opção secreta.`, "cor"); return true;
  }
  if (k === "aporte") { if (!useCor(S, mi, "aporte")) return false; const m = S.managers[mi], v = r05((S.B0 || 100) * 0.08); m.money = r05(m.money + v); addLog(S, `${m.name} usou Aporte da diretoria: +${fmtM(v)}.`, "cor"); return true; }
  if (k === "imposto") { if (!["pos", "sell"].includes(mk.stage) || !T || target === mi || T.money < 0.5) return false; if (!useCor(S, mi, "imposto")) return false; if (shielded(S, target, mi, "Dívida cobrada")) return true; const v = Math.min(T.money, r05((T.budget0 || 10) * 0.05)); T.money = r05(T.money - v); S.managers[mi].money = r05(S.managers[mi].money + v); addLog(S, `${S.managers[mi].name} cobrou uma dívida: ${T.name} pagou ${fmtM(v)}.`, "cor"); return true; }
  if (k === "troca") { // target = qual das missões do dono
    const m = S.managers[mi], c = m.pres[target]; if (!["pos", "sell"].includes(mk.stage) || !c || c.st || c.uni) return false;
    const D = presDados(S, mi), have = m.pres.map(x => x.k), alt = byFresh(S, "pres", Object.keys(PRES).filter(x => !have.includes(x) && !have.some(h => h !== c.k && conflita(h, x)) && !(S.uni === "sorteio" && NEEDS_AUC.pres.includes(x)) && (x !== "rival" || S.managers.length > 1) && (x !== "liberta" || W.L[leagueOf(S, m.club)].conf === "CONMEBOL") && (!PRES[x].m || PRES[x].m === (career(S) ? "car" : "one")) && (career(S) || PRES[x].t === "mkt") && presViable(S, mi, x, D)));
    if (!alt.length || !useCor(S, mi, "troca")) return false; const nk = alt[Math.floor(rng(S) * Math.min(8, alt.length))]; if (nk === "rival") sorteiaRival(S, mi);
    m.pres[target] = { k: nk, st: null, from: mk.stage === "sell" ? mk.round - 1 : mk.round, base: Math.round(xiStats(S, m.club).avg * 10) / 10 }; markSeen(S, "pres", nk); addLog(S, `${m.name} trocou de missão: ${PRES[nk].txt(W.L[leagueOf(S, m.club)], S, m)}`, "cor"); return true;
  }
  if (k === "infl") return mkInfl(S, mi);
  if (k === "martelo") return mkMartelo(S, mi, now);
  return false;
}
function cardCtx(S, mi, c) {
  const m = S.managers[mi], mk = S.mk || { buys: {}, sells: {}, aucIn: {}, aucWon: {}, xi0: {}, log: [] }, se = S.season, lg = leagueOf(S, m.club);
  const from = c.from || 0, allBuys = (mk.buys[mi] || []).concat((S.win && S.win.buys && S.win.buys[mi]) || []);
  const table = se && se.comps[lg] && se.comps[lg].table ? sortTable(se.comps[lg].table) : [];
  const pos = table.findIndex(r => r[0] === m.club) + 1;
  return { S, m, mi, c, mk, se, lg, L: W.L[lg], buys: allBuys.filter(b => b.r > from), allBuys, sells: (mk.sells[mi] || []).filter(s => s.r > from), allSells: mk.sells[mi] || [], x: xiStats(S, m.club), rounds: mk.log.filter(l => l.r > from && !(l.blk || []).includes(mi)).map(l => l.r), table, pos, n: table.length, row: table[pos - 1] };
}
// missão não cumprida; a coringa Perdão da diretoria livra a primeira
function falhou(S, mi, c) { if (hasCor(S, mi, "perdao")) { useCor(S, mi, "perdao"); c.st = "perd"; addLog(S, `${S.managers[mi].name} usou Perdão da diretoria: a missão não cumprida não conta.`, "cor"); } else c.st = "fail"; }
function checkLiveCards(S) { S.managers.forEach((m, i) => m.pres.forEach(c => { if (c.st || c.uni || !PRES[c.k] || !PRES[c.k].live) return; if (quebrou(c.k, cardCtx(S, i, c))) falhou(S, i, c); })); }
function endMarket(S, now) {
  const mk = S.mk; mk.done = true; mk.stage = null;
  if (S.uni === "juros") S.managers.forEach(m => { if (m.money > 0) { const j = r05(m.money * 0.2); m.money = r05(m.money + j); addLog(S, `${m.team} rendeu ${fmtM(j)} com a sobra.`, "fin+"); } });
  evalCards(S, "mkt");
  S.w.shown = mk.seen.slice(-500);
  S.managers.forEach(m => { const f = m.pres.filter(c => c.st === "fail").length; if (!career(S)) m.pen = 2 * f; });
  S.phase = "mktend"; S.ready = {}; S.deadline = null;
  addLog(S, "Mercado fechado! Hora de conferir os times e as missões da diretoria.", "big");
}
function xiStats(S, cid) { const { xi } = bestXI(S, cid); const ps = xi.filter(Boolean).map(id => pl(S, id)); return { avg: ps.reduce((s, p) => s + p.o, 0) / Math.max(1, ps.length), age: ps.reduce((s, p) => s + p.age, 0) / Math.max(1, ps.length), ps }; }
function evalCards(S, when) {
  S.managers.forEach((m, i) => m.pres.forEach(c => {
    if (c.st || c.uni || !PRES[c.k] || PRES[c.k].t !== when) return;
    let ok = true; try { ok = cumpriu(c.k, cardCtx(S, i, c)); } catch (e) { ok = true; }
    if (ok) c.st = "ok"; else falhou(S, i, c);
  }));
  if (when === "mkt" && S.uni && UNI[S.uni].goal) S.managers.forEach((m, i) => {
    const c = { k: "uni:" + S.uni, st: "ok", uni: true, from: 0 }; if (!uniOk(S, i)) falhou(S, i, c); m.pres.push(c);
  });
}

/* ================= JANELA DO MEIO DA TEMPORADA =================
   Sem leilão: quem clicar primeiro leva. Até 2 posições (3 com a universal), com o dinheiro que sobrou.
   Opções: quem sobrou do mercado + alguns adicionais por posição. */
function startWindow(S, now) {
  const left = (S.season.pool || []).filter(o => { const p = pl(S, o.pid); return p && !S.managers.some(m => m.club === p.c); });
  const extra = [];
  MARKET_POS.filter(p => p !== "ZAG2").forEach(pos => {
    const avoid = left.map(o => o.pid).concat(extra.map(o => o.pid)); const ref = posRef(S, pos);
    const cand = candidates(S, pos, avoid).filter(p => p.o >= ref.med && p.v <= Math.max(...S.managers.map(m => m.money)) && p.v >= 0.3).sort((a, b) => b.o - a.o).slice(0, 14);
    shuffle(S, cand).slice(0, 2).forEach(p => extra.push({ pid: p.id, pos, tier: "adicional", price: priceOf(S, p) }));
  });
  S.phase = "window"; S.win = { pool: left.concat(extra), buys: {}, done: {}, max: S.uni === "janela3" ? 3 : 2 };
  S.managers.forEach((m, i) => { S.win.buys[i] = []; if (m.noWin) { S.win.done[i] = true; addLog(S, `${m.team} está sem janela (roleta do azar).`); } });
  S.deadline = dl(S, "win", now); S.win.deadline = S.deadline;
  addLog(S, `Janela do meio da temporada: até ${S.win.max} reforços, sem leilão. Quem clicar primeiro leva!`, "big");
}
function winBuy(S, mi, pid, sell, now) {
  const w = S.win; if (!w || w.done[mi] || w.buys[mi].length >= w.max) return false;
  const o = w.pool.find(x => x.pid === pid); if (!o) return false;
  const m = S.managers[mi]; const slot = o.pos === "ZAG" ? (w.buys[mi].some(b => b.slot === "ZAG") ? "ZAG2" : "ZAG") : o.pos;
  const st = sell ? starterAt(S, mi, slot) : null; const plus = st ? sellPrice(S, pl(S, st)) : 0;
  if (o.price > m.money + plus) return false; // sem dinheiro: bloqueado
  if (st) { const p = pl(S, st); m.money = r05(m.money + plus); sendAway(S, st); addLog(S, `${m.name} vendeu ${p.n} por ${fmtM(plus)}.`, "sell"); }
  m.money = r05(m.money - o.price); const p = pl(S, pid);
  moveTo(S, pid, m.club); w.pool = w.pool.filter(x => x.pid !== pid);
  w.buys[mi].push({ pid, price: o.price, slot: o.pos, pos: p.pos, nat: p.nat, age: p.age, o: p.o, from: p.c, r: 99 });
  addLog(S, `Janela: ${m.team} contratou ${p.n} (${p.o}) por ${fmtM(o.price)}.`, "buy");
  if (w.buys[mi].length >= w.max) w.done[mi] = true;
  checkWinDone(S, now); return true;
}
function winDone(S, mi, now) { const w = S.win; if (w && w.ld) return lastOk(S, mi, now); if (!w || w.done[mi]) return false; w.done[mi] = true; checkWinDone(S, now); return true; }
function checkWinDone(S, now) { const w = S.win; if (S.managers.every((m, i) => w.done[i])) { S.deadline = null; startLast(S, now); } }

/* ---------- último dia da janela ----------
   Três jogadores aparecem e todo mundo dá lances fechados ao mesmo tempo. Maior lance leva e paga o que ofereceu;
   empate: leva quem tem menos dinheiro em caixa. Quem está sem janela (roleta do azar) só assiste. */
function startLast(S, now) {
  const w = S.win, inn = S.managers.filter(m => !m.noWin), cash = inn.map(m => m.money).sort((a, b) => b - a), cap = cash[1] != null ? cash[1] : cash[0];
  if (S.settings.lastday === false || !(cap >= 1)) return toSecondHalf(S, now);
  const avoid = w.pool.map(o => o.pid), pool = [];
  shuffle(S, MARKET_POS.filter(p => p !== "ZAG2")).forEach(pos => {
    if (pool.length >= 3) return;
    const ref = posRef(S, pos), min = p => r05(Math.max(0.5, p.v * 0.6)), all = candidates(S, pos, avoid).filter(p => min(p) <= cap * 0.7);
    const good = all.filter(p => p.o > ref.max), L = (good.length ? good : all.filter(p => p.o > ref.med)).sort((a, b) => b.o - a.o).slice(0, 8);
    if (!L.length) return; const p = pick(S, L); pool.push({ pid: p.id, pos, tier: "ultimo", price: r05(Math.max(0.5, p.v)), min: min(p) });
  });
  if (!pool.length) return toSecondHalf(S, now);
  w.ld = { pool, bids: {}, ok: {}, res: null, n: S.season.n }; S.managers.forEach((m, i) => { if (m.noWin) w.ld.bids[i] = {}; });
  S.deadline = w.deadline = dl(S, "last", now);
  addLog(S, "Último dia da janela! Três jogadores e lances fechados: o maior leva.", "big");
}
function lastBid(S, mi, bids, now) {
  const w = S.win, ld = w && w.ld, m = S.managers[mi]; if (!ld || ld.res || !m || ld.bids[mi]) return false;
  const b = {}; let sum = 0;
  for (const o of ld.pool) { const v = r05(+((bids || {})[o.pid]) || 0); if (v <= 0) continue; if (v < o.min) return false; b[o.pid] = v; sum += v; }
  if (sum > m.money) return false; // a soma dos lances tem que caber no caixa
  ld.bids[mi] = b; if (S.managers.every((x, i) => ld.bids[i])) lastResolve(S, now); return true;
}
function lastResolve(S, now) {
  const w = S.win, ld = w.ld, cash = S.managers.map(m => m.money);
  ld.res = ld.pool.map(o => {
    const rows = shuffle(S, S.managers.map((m, i) => i)).filter(i => (ld.bids[i] || {})[o.pid]).map(i => [i, ld.bids[i][o.pid]]).sort((a, b) => b[1] - a[1] || cash[a[0]] - cash[b[0]]);
    const p = pl(S, o.pid); if (!rows.length) { addLog(S, `Último dia: ninguém quis ${p.n}.`); return { pid: o.pid, rows, win: null, from: p.c }; }
    const [mi, v] = rows[0], m = S.managers[mi], from = p.c;
    m.money = r05(m.money - v); w.buys[mi].push({ pid: o.pid, price: v, slot: o.pos, pos: p.pos, nat: p.nat, age: p.age, o: p.o, from, r: 99 }); moveTo(S, o.pid, m.club);
    addLog(S, `Último dia: ${m.team} levou ${p.n} (${p.o}) por ${fmtM(v)}.`, "buy"); return { pid: o.pid, rows, win: mi, from };
  });
  S.deadline = w.deadline = dl(S, "lastres", now);
}
function lastOk(S, mi, now) {
  const ld = S.win.ld; if (!ld.res || ld.ok[mi]) return false; ld.ok[mi] = 1;
  if (S.managers.every((m, i) => ld.ok[i] || isBot(S, i))) { S.deadline = null; toSecondHalf(S, now); } return true;
}
function botLast(S, mi, now) {
  const m = S.managers[mi], b = {}; let left = m.money * 0.8;
  shuffle(S, S.win.ld.pool).forEach(o => { const st = starterAt(S, mi, o.pos), g = pl(S, o.pid).o - (st ? pl(S, st).o : 50); if (g < 1 || o.min > left || rng(S) < 0.25) return; const v = r05(Math.min(left, o.min * (1 + rng(S) * Math.min(1, g / 8)))); b[o.pid] = Math.max(o.min, v); left -= b[o.pid]; });
  if (!lastBid(S, mi, b, now)) lastBid(S, mi, {}, now);
}
function lastTick(S, now) {
  const w = S.win, ld = w.ld, late = (w.deadline && now >= w.deadline) || (S.deadline && now >= S.deadline); let ch = false;
  if (ld.res) { if (late) { S.deadline = null; toSecondHalf(S, now); return true; } return false; }
  ld.botAt = ld.botAt || {};
  S.managers.forEach((m, i) => { if (ld.res || ld.bids[i]) return; if (late) { lastBid(S, i, {}, now); ch = true; return; } if (!isBot(S, i)) return; if (!ld.botAt[i]) ld.botAt[i] = now + 2000 + rng(S) * 5000; else if (now >= ld.botAt[i]) { botLast(S, i, now); ch = true; } });
  return ch;
}
// o que vai para os aparelhos: enquanto os lances estão abertos, só dá para saber quem já mandou
// a tática do jogo ao vivo é segredo até o apito final: vai só quem já escolheu no intervalo (stq) e os minutos em que cada um mexeu (mv)
const rola = g => g.st === "h1" || g.st === "ht" || (g.st === "h2" && !!g.tk);
function hideSty(g) { if (!rola(g)) return g; const o = Object.assign({}, g, { sty: {}, stq: { h: g.sty.h ? 1 : 0, a: g.sty.a ? 1 : 0 } }); delete o.tk; delete o.nx; return o; }
function pubS(S) {
  if (S.season && (S.season.pend || []).some(rola)) S = Object.assign({}, S, { season: Object.assign({}, S.season, { pend: S.season.pend.map(hideSty) }) });
  if (S.dms && S.dms.live) S = Object.assign({}, S, { dms: Object.assign({}, S.dms, { live: Object.assign({}, S.dms.live, { games: S.dms.live.games.map(hideSty) }) }) });
  if (S.lv) S = lvPub(S);
  const ld = S.phase === "window" && S.win && S.win.ld; if (!ld || ld.res) return S;
  const bids = {}; Object.keys(ld.bids).forEach(i => { bids[i] = 1; });
  return Object.assign({}, S, { win: Object.assign({}, S.win, { ld: Object.assign({}, ld, { bids }) }) });
}

/* ================= FLUXO DA TEMPORADA ================= */
function toFirstHalf(S, now) { S.phase = "sim"; S.ready = {}; S.deadline = null; S.season.step = S.season.step || 0; addLog(S, "Começa a temporada! Simule mês a mês pelo calendário.", "big"); makeDils(S); }
// simula até o mês "to" (índice do CAL), parando sozinho nos sorteios e fases de mata-mata
function runSim(S, now, to) {
  const se = S.season; if (S.phase !== "sim") return false;
  if (to == null) to = se.step || 0;
  to = Math.max(to, se.step || 0);
  (se.offers || []).forEach(o => { if (!o.st) answerOffer(S, o.mi, o.id, false); });
  if (se.step < CAL.length) (se.dil || []).forEach(x => { if (x.st == null) answerDil(S, x.mi, DIL[x.k].ops.length - 1); }); // sem resposta: fica a opção neutra
  liveFinishAll(S, now);
  if (se.step === 5 && !se.halfShown) { se.halfShown = 1; S.phase = "half"; S.ready = {}; S.deadline = null; return true; }
  if (se.step >= CAL.length) { endOfSeason(S, now); return true; }
  const fast = !!S.settings.fast;
  do {
    const s = se.step || 0; simStep(S); if (S.lv) lvMes(S, s);
    if ((se.offers || []).some(o => !o.st && o.m === s)) break; // chegou proposta: para para decidir
    addLog(S, `${CAL[s]} simulado: ${CAL_WHAT[s].toLowerCase()}.`, "big");
    if (cupPending(S)) break; // clássico de copa: a copa só segue depois dele
    if (se.step === 5 || se.step >= CAL.length) break; // dezembro e maio: mostra o mês (revelando aos poucos) antes do meio/fim da temporada
    if (!fast && CAL_STOP[s] && se.step <= to) break;
  } while (se.step <= to || fast);
  if (se.step !== 5) makeDils(S); // em dezembro o dilema vem depois da janela
  S.ready = {}; S.deadline = null; return true;
}
function afterHalf(S, now) { if (S.lv) return lvAbre(S, 1, now); if (S.settings.window && S.uni !== "semJanela") startWindow(S, now); else toSecondHalf(S, now); }
// pontos de título: o Mundial (Intercontinental) é a maior taça do jogo
const TITLE_PTS = (comp, lg) => comp === lg ? (W.L[lg] && W.L[lg].tier === 1 ? 12 : 6) : comp.startsWith("cup:") ? 6 : comp.startsWith("sc:") ? 2 : ({ sm: 30, inter: 25, ucl: 16, lib: 14, uel: 9, uecl: 7, sula: 8, ccc: 9, acl: 9, usc: 3, rec: 3 }[comp] || (W.L[comp] ? 6 : 2));
// pontos por colocação na liga (1º ao 8º) e campanha nas copas (sem contar o título, que já vale TITLE_PTS)
const POS_PTS = [8, 6, 5, 4, 3, 2, 1, 1];
const RUN_PTS = { 5: 1, 6: 2, 7: 3 }; // quartas, semi, final (vice)
// quem cai: os últimos de cada liga que tem divisão de baixo no jogo
const DROP = { GB1: ["GB2", 3], GB2: ["GB3", 3], GB3: ["GB4", 4], ES1: ["ES2", 3], L1: ["L2", 2], IT1: ["IT2", 3], FR1: ["FR2", 2], BRA1: ["BRA2", 4], BRA2: ["BRA3", 4], BRA3: ["BRA4", 4], BRA4: ["BRA5", 8] };
function relegated(S, cid, lg, t) { const d = DROP[lg]; if (!d || !S.season.comps[d[0]]) return false; return t.slice(-d[1]).some(r => r[0] === cid); }
const compLabel = (S, id) => (S.season.comps[id] && S.season.comps[id].name) || (W.L[id] && W.L[id].name) || id;
function toSecondHalf(S, now) { S.phase = "sim"; S.ready = {}; S.deadline = null; S.win = S.win; addLog(S, "Segunda metade da temporada: de volta ao calendário.", "big"); makeDils(S); }
function endOfSeason(S, now) {
  guardarTitulos(S);
  evalCards(S, "fim");
  const se = S.season; S.phase = "end"; S.ready = {}; S.deadline = null;
  S.managers.forEach(m => {
    const lg = leagueOf(S, m.club), t = se.comps[lg] ? sortTable(se.comps[lg].table) : [], pos = t.findIndex(r => r[0] === m.club) + 1;
    let p = 0; const det = [];
    se.titles.filter(x => x.cid === m.club).forEach(x => { const v = TITLE_PTS(x.comp, lg); p += v; det.push([x.name, v]); });
    if (pos) { const tier1 = W.L[lg].tier === 1, n = t.length; let v = (POS_PTS[pos - 1] || 0) * (tier1 ? 1 : 0.5); if (v) { p += v; det.push([`${pos}º lugar na liga`, v]); }
      if (relegated(S, m.club, lg, t)) { p -= 6; det.push(["Rebaixado", -6]); m.down = 1; } else if (pos > n - 4) { p -= 2; det.push([`Zona de rebaixamento (${pos}º)`, -2]); } }
    Object.entries((se.reach || {})[m.club] || {}).forEach(([comp, [lbl, rk]]) => { if (comp === lg || !(comp === "inter" || comp === "sm" || CONT[comp] || comp.startsWith("cup:")) || se.titles.some(x => x.cid === m.club && x.comp === comp)) return; const v = comp === "inter" ? (rk >= 7 ? 6 : 3) : (RUN_PTS[rk] || 0) * (CONT[comp] || comp === "sm" ? 2 : 1); if (v) { p += v; det.push([`${comp === "inter" ? "Mundial" : compLabel(S, comp)}: ${lbl === "Final" ? "vice" : lbl.toLowerCase()}`, v]); } });
    (se.awards || []).filter(a => a.c === m.club).forEach(a => { p += 1; det.push([a.n.split(" · ")[0], 1]); });
    const ty = (se.toty || {})[lg]; if (ty) { const cnt = mm => ty.filter(id => id && pl(S, id) && pl(S, id).c === mm.club).length; const mine = cnt(m), best = Math.max(...S.managers.filter(x => leagueOf(S, x.club) === lg).map(cnt)); if (mine > 0 && mine === best) { p += 1; det.push([`Seleção do campeonato (${mine} jogadores)`, 1]); } }
    m.pres.forEach(c => { if (c.counted) return; c.counted = true; const v = (c.st === "ok" ? 2 : c.st === "fail" ? -3 : 0) * (S.uni === "cobranca" ? 2 : 1); if (v) { p += v; det.push([c.uni ? "Meta da manchete" : "Missão da diretoria", v]); } });
    m.sp = { p, det, pos, lg }; m.pts = (m.pts || 0) + p;
    se.titles.filter(x => x.cid === m.club).forEach(x => m.titles.push({ y: se.year, name: x.name, comp: x.comp }));
  });
  if (S.nc) ncAvalia(S);
  if (S.lv) lvFim(S);
  addLog(S, "Fim da temporada!", "big");
}
const ROLETA = [
  { k: "m5", t: "Multa de 5% do orçamento", w: 3, f: 0.05 }, { k: "livre", t: "Escapou! Nada acontece", w: 2 }, { k: "m10", t: "Multa de 10% do orçamento", w: 3, f: 0.1 },
  { k: "craque", t: "Perde o titular mais caro (vendido pela metade)", w: 1 }, { k: "m15", t: "Multa de 15% do orçamento", w: 2, f: 0.15 }, { k: "forca", t: "Crise no vestiário: −2 de força na próxima temporada", w: 2 },
  { k: "m20", t: "Multa de 20% do orçamento", w: 2, f: 0.2 }, { k: "semjan", t: "Sem janela no meio da próxima temporada", w: 2 }, { k: "torcida", t: "Torcida revoltada: receita 25% menor", w: 2 },
  { k: "m30", t: "Multa pesada: 30% do orçamento", w: 1, f: 0.3 }, { k: "base", t: "Perde o reserva mais jovem de graça", w: 2 }, { k: "dupla", t: "Azar em dobro: duas multas de 5%", w: 2, f: 0.1 }
];
function spinRoleta(S, m) { const i = ROLETA.indexOf(wpick(S, ROLETA, x => x.w)); const r = ROLETA[i]; return { i, k: r.k, t: r.t, amt: r.f ? r05(m.budget0 * r.f) : 0 }; }
function toSummary(S, now) {
  const se = S.season, last = !career(S) || (S.settings.seasons && se.n >= S.settings.seasons);
  S.hist.push({ n: se.n, year: se.year, mg: S.managers.map(m => ({ club: m.club, pos: m.sp && m.sp.pos, lg: m.sp && m.sp.lg, p: m.sp ? m.sp.p : 0, titles: se.titles.filter(t => t.cid === m.club).map(t => t.name) })), ch: histChamps(S) });
  // roleta do azar: cada carta presidencial não cumprida vira multa sorteada (5% a 20% do orçamento)
  if (career(S) && !last) S.managers.forEach((m, mi) => {
    m.roleta = m.pres.filter(c => c.st === "fail").map(() => spinRoleta(S, m));
    // veteranos de 33+ podem querer parar: renova pagando ou deixa ir
    m.retReq = roster(S, m.club).map(id => pl(S, id)).filter(p => p && p.age >= 33 && !(S.w.keep && S.w.keep[p.id]) && rng(S) < 0.5).map(p => ({ pid: p.id, cost: r05(Math.max(0.5, p.v * 0.6)), st: null }));
    if (isBot(S, mi)) m.retReq.forEach(r => { r.st = pl(S, r.pid).o >= 79 && rng(S) < 0.7 ? "yes" : "no"; });
  });
  S.phase = last ? "final" : "summary"; S.ready = {}; S.deadline = null;
}
/* ---------- finanças entre temporadas ----------
   Tudo parte da referência da sala: a média dos orçamentos do começo da carreira, com reajuste de 5% por temporada (até 50%).
   Ela nunca depende do dinheiro em caixa, senão quem está rico fica cada vez mais rico. */
const FP = { sobra: 0.5 }; // quanto da referência dá para guardar de uma temporada para a outra
function ecoRef(S) {
  if (!S.eco) { // carreira salva antes desta regra: refaz a referência pelos elencos originais dos clubes da sala
    const v = S.managers.map(m => (W.byClub[m.club] || []).reduce((s, id) => s + W.P[id].v, 0) * 0.63);
    S.eco = Math.max(15, Math.round(v.reduce((a, b) => a + b, 0) / Math.max(1, v.length)));
  }
  return S.eco * Math.min(1.5, 1 + 0.05 * ((S.season && S.season.n) || 1));
}
function sobraMax(S) { return r05(ecoRef(S) * FP.sobra); }
/* ---------- revelações ----------
   Com o tempo a sala junta os melhores do mundo e o mercado fica sem ninguém melhor. Na virada, em cada posição com poucos
   jogadores de fora acima do melhor titular da sala, alguns sobem de nível (até 95), nos clubes onde já estão. */
const REV_MAX = 95;
function revelacoes(S) {
  S.w.bplus = S.w.bplus || {}; S.revs = []; const quer = clamp(Math.ceil(S.managers.length / 2) + 1, 3, 5);
  [...new Set(MARKET_POS.map(realPos))].forEach(pos => {
    const t = posRef(S, pos).max; if (t >= REV_MAX) return;
    const todos = candidates(S, pos), falta = quer - todos.filter(p => p.o > t).length; if (falta <= 0) return;
    const L = todos.filter(p => p.o <= t && p.age >= 18 && p.age <= 29).sort((a, b) => b.o - a.o || a.age - b.age).slice(0, falta + 2);
    shuffle(S, L).slice(0, falta).forEach(p => { const o = Math.min(REV_MAX, t + rint(S, 1, 2)); S.w.bplus[p.id] = (S.w.bplus[p.id] || 0) + o - p.o; S.revs.push([p.id, p.o, o]); });
  });
  if (!S.revs.length) return; S.w.rev++;
  addLog(S, `Revelações da temporada: ${S.revs.slice(0, 6).map(([id, , o]) => `${pl(S, id).n} (${o})`).join(", ")}${S.revs.length > 6 ? ` e mais ${S.revs.length - 6}` : ""}.`, "big");
}
function offseason(S, now) {
  const se = S.season, ref = ecoRef(S), lim = sobraMax(S);
  if (S.lv) lvVirada(S); else S.managers.forEach(m => {
    const lg = leagueOf(S, m.club), t = sortTable(se.comps[lg].table), pos = t.findIndex(r => r[0] === m.club) + 1, n = t.length;
    // orçamento da próxima temporada: uma cota igual + o que o time conquistou (colocação, copas e títulos) + a sobra, até o limite; o tamanho do clube pesa pouco
    const tierK = W.L[lg].tier === 1 ? 1 : 0.6;
    const base = ref * 0.3 * tierK + budgetFor(S, m.club) * 0.08, prize = ref * 0.45 * Math.pow((n - pos + 1) / n, 1.6) * tierK;
    let titles = 0; se.titles.filter(x => x.cid === m.club).forEach(x => titles += ref * TITLE_PTS(x.comp, lg) / 45);
    Object.entries((se.reach || {})[m.club] || {}).forEach(([comp, [lbl, rk]]) => { if (comp !== lg && rk >= 4) titles += ref * (CONT[comp] || comp === "inter" || comp === "sm" ? 0.05 : 0.025) * (rk - 3) * (comp.startsWith("sc:") || comp === "rec" || comp === "usc" ? 0 : 1); });
    let queda = 0; if (m.sp && m.sp.det && m.sp.det.some(d => d[0] === "Rebaixado")) queda = ref * 0.15;
    S.w.keep = S.w.keep || {}; S.w.retired = S.w.retired || {}; let renew = 0;
    (m.retReq || []).forEach(r => { const p = pl(S, r.pid); if (!p) return; if (r.st === "yes") { S.w.keep[r.pid] = 1; renew += r.cost; addLog(S, `${m.team} renovou com ${p.n} por ${fmtM(r.cost)}.`); } else { S.w.retired[r.pid] = 1; addLog(S, `${p.n} se aposentou (${m.team}).`, "big"); } });
    m.retReq = null;
    const R = m.roleta || [], has = k => R.some(x => x.k === k);
    const fine = r05(R.reduce((s, x) => s + (x.amt || 0), 0)), torc = has("torcida") ? r05(base * 0.25) : 0;
    let extra = 0;
    if (has("craque")) { const { xi } = bestXI(S, m.club); const ps = xi.filter(Boolean).map(id => pl(S, id)).sort((a, b) => b.v - a.v); if (ps[0]) { extra += r05(ps[0].v * 0.5); sendAway(S, ps[0].id); addLog(S, `Roleta do azar: ${m.team} perdeu ${ps[0].n}.`, "big"); } }
    if (has("base")) { const { bench } = bestXI(S, m.club); const y = bench.map(id => pl(S, id)).sort((a, b) => a.age - b.age)[0]; if (y) { sendAway(S, y.id); addLog(S, `Roleta do azar: ${m.team} perdeu o garoto ${y.n}.`, "big"); } }
    m.last = { sobra: m.money, base: r05(base), prize: r05(prize), titles: r05(titles), queda: r05(queda), fine: r05(fine + torc), extra };
    m.last.renew = r05(renew);
    const nv = ncVirada(S, m, ref); if (nv) Object.assign(m.last, nv);
    const guarda = Math.min(m.money, lim); m.last.perde = r05(m.money - guarda);
    m.money = r05(Math.max(5, guarda + base + prize + titles - queda - fine - torc + extra - renew + (nv ? nv.est + nv.patro : 0))); m.budget0 = m.money;
    m.prevPres = m.pres.map(c => c.k); m.prevFin = m.fin.map(f => f.t); m.prevCor = m.cor.map(c => c.k);
    m.pres = []; m.fin = []; m.cor = []; m.pen = has("forca") ? 2 : 0; m.noWin = has("semjan"); m.sp = null; m.roleta = null;
  });
  const PAIRS = [["GB1", "GB2", 3], ["GB2", "GB3", 3], ["GB3", "GB4", 4], ["ES1", "ES2", 3], ["L1", "L2", 2], ["IT1", "IT2", 3], ["FR1", "FR2", 2], ["BRA1", "BRA2", 4], ["BRA2", "BRA3", 4], ["BRA3", "BRA4", 4], ["BRA4", "BRA5", 8]];
  S.w.lg = S.w.lg || {}; const moves = [];
  PAIRS.forEach(([a, b, k]) => { const A = se.comps[a], B = se.comps[b]; if (!A || !B) return; const ta = sortTable(A.table), tb = sortTable(B.table); ta.slice(-k).forEach(r => { S.w.lg[r[0]] = b; moves.push([r[0], "down", a]); }); tb.slice(0, k).forEach(r => { S.w.lg[r[0]] = a; moves.push([r[0], "up", b]); }); });
  const before = {}; S.managers.forEach((m, mi) => roster(S, m.club).forEach(id => { const p = pl(S, id); if (p) before[id] = [p.o, mi]; }));
  S.w.n = (S.w.n || 0) + 1; S.w.mo = 0; S.w.boost = {}; if (S.w.pv == null) S.w.pv = S.w.n; S.w.rev++;
  S.growth = Object.entries(before).map(([id, [o, mi]]) => { const p = pl(S, +id); return p && !p.ret ? [+id, o, p.o, mi] : null; }).filter(x => x && x[2] !== x[1]).sort((a, b) => Math.abs(b[2] - b[1]) - Math.abs(a[2] - a[1])).slice(0, 40);
  S.uni = null; S.mk = null; S.win = null; S.pools = null;
  moves.filter(x => HUMAN(S, x[0])).forEach(([c, d]) => addLog(S, `${cn(S, c)} ${d === "up" ? "subiu de divisão!" : "foi rebaixado..."}`, "big"));
  S.prevSeason = { n: se.n, year: se.year, moves };
  newSeason(S); if (!S.lv) promoteYouth(S);
  revelacoes(S); S.B0 = Math.round(ref);
  S.phase = "budget"; S.ready = {}; S.deadline = null; if (S.nc) ncComeca(S);
  if (S.lv) lvVolta(S, now);
  addLog(S, `Começa a temporada ${S.season.year}/${String(S.season.year + 1).slice(2)}! Orçamentos atualizados.`, "big");
}

/* ================= CLUBE NOVO =================
   Cada presidente cria um clube do zero (nome, escudo e uniformes) e monta o elenco em 5 pacotes. O clube entra na vaga de um clube fraco da liga
   e usa o mesmo número dele, então ligas, copas e mundiais funcionam igual. Tudo fica em S.nc[número do clube]; W é de todas as salas e não muda. */
const CD = typeof CLB_D !== "undefined" ? CLB_D : require("./clube-dados.js");
const novo = S => !!S.settings.novo && S.settings.mode === "career";
const ncDe = (S, m) => (m && m.club && S.nc && S.nc[m.club]) || null;
const cn = (S, c) => S.nc && S.nc[c] ? S.nc[c].n : W.C[c].name, cs = (S, c) => S.nc && S.nc[c] ? S.nc[c].n : W.C[c].short;
const NC_NOMES = ["Trovão Azul", "Real Madrugada", "Unidos do Asfalto", "Estrela da Vila", "Atlético Meia-Noite", "Leões do Porto", "Furacão do Sul", "Sporting Capivara", "Racing do Morro", "Dínamo Paulista", "Juventude Rebelde", "Águias de Aço", "Independente da Serra", "Olympique Tropical", "Galácticos FC", "Tubarões da Costa", "Inter de Itapema", "Coral do Norte", "Esporte Clube Pantera", "Nova Aliança"];
const ncNorm = s => String(s || "").normalize("NFD").replace(/[^A-Za-z0-9]/g, "").toLowerCase();
// departamentos: nível 0 a 4. custo = parte da referência da sala (ecoRef) para chegar em cada nível
const NC_DEP = {
  est: { n: "Estádio", k: 1.3, nv: ["Campo da vila", "Estádio acanhado", "Estádio da cidade", "Arena", "Templo do futebol"], fx: l => l ? `${NC_CAP[l].toLocaleString("pt-BR")} lugares: bilheteria ${[1, 3, 5, 7, 10][l]} vezes maior que a do campo da vila e mais força em casa${l === 3 ? ". Libera a venda do nome do estádio" : ""}.` : `${NC_CAP[0].toLocaleString("pt-BR")} lugares e pouca bilheteria.` },
  base: { n: "Categorias de base", k: 1, nv: ["Peneira na praça", "Alojamento", "Academia", "Fábrica de talentos", "Escola de craques"], fx: l => `${2 + (l >= 2) + (l >= 4)} garotos sobem por temporada${l ? ", com mais chance de sair craque" : ""}.` },
  ct: { n: "Centro de treinamento", k: 1, nv: ["Terreno emprestado", "Campo próprio", "CT com academia", "CT completo", "CT de elite"], fx: l => l ? `+${String(l * 15 / 100).replace(".", ",")} de força em todo jogo e o potencial dos titulares jovens sobe mais.` : "Ainda não dá nenhum bônus." },
  def: { n: "Escola de defesa", k: 0.7, nv: ["Bronca do zagueiro", "Preparador de goleiros", "Treinador de zaga", "Estudo dos rivais", "Muralha"], fx: l => l ? `Goleiro e defesa: o time sofre ${ncPct(l)}% menos gols.` : "Ainda não dá nenhum bônus." },
  mei: { n: "Laboratório do meio", k: 0.7, nv: ["Rachão de sexta", "Treino de passe", "Campo reduzido", "Sala de análise", "Cérebro do time"], fx: l => l ? `Meio-campo: ${ncPct(l / 2)}% mais gols feitos e ${ncPct(l / 2)}% menos gols sofridos.` : "Ainda não dá nenhum bônus." },
  ata: { n: "Centro de finalização", k: 0.7, nv: ["Chute no muro", "Traves pequenas", "Treinador de ataque", "Cabine de cruzamentos", "Fábrica de gols"], fx: l => l ? `Ataque: o time faz ${ncPct(l)}% mais gols.` : "Ainda não dá nenhum bônus." },
  med: { n: "Departamento médico", k: 0.8, nv: ["Bolsa de gelo", "Fisioterapeuta", "Clínica", "Laboratório", "Centro de recuperação"], fx: l => l ? `${l * 15}% menos lesões${l >= 3 ? ", e ninguém fica fora mais de um mês" : ""}.` : "Ainda não dá nenhum bônus." },
  olh: { n: "Olheiros", k: 0.8, nv: ["O primo que entende", "Olheiro da região", "Rede nacional", "Rede internacional", "Olhos no mundo todo"], fx: l => l ? `Todo começo de temporada chega de graça um jovem para a posição mais fraca do time${l >= 3 ? ". Neste nível, quase sempre com cara de craque" : ""}.` : "Ainda não acham ninguém." },
  mkt: { n: "Marketing", k: 0.9, nv: ["Panfleto na feira", "Rede social", "Agência", "Marca forte", "Marca mundial"], fx: l => l ? `Contratos pagam ${l * 6}% mais e as marcas grandes aparecem mais nas cartas.` : "Ainda não dá nenhum bônus." }
};
const NC_CUSTO = [0.06, 0.1, 0.15, 0.21], NC_MAXN = 4, NC_OBRAS = 2, NC_CAP = [4000, 12000, 28000, 48000, 82000];
const NC_SET = 0.005, ncPct = l => String(Math.round(l * 50) / 100).replace(".", ","); // cada nível de setor vale 0,5% nos gols; com 1,2% quem só fazia essas obras disparava
const ncSetor = (S, c) => S.nc && S.nc[c] ? [NC_SET * (ncNv(S, c, "ata") + ncNv(S, c, "mei") / 2), NC_SET * (ncNv(S, c, "def") + ncNv(S, c, "mei") / 2)] : [0, 0];
const ncNv = (S, cid, k) => S.lv ? lvNv(S, cid, k) : (S.nc && S.nc[cid] && S.nc[cid].up[k]) || 0;
const ncCusto = (S, c, k) => (c.up[k] || 0) >= NC_MAXN ? 0 : Math.max(1, r05(ecoRef(S) * NC_CUSTO[c.up[k] || 0] * NC_DEP[k].k));
const ncRenda = (S, c, ref) => r05(ref * (0.014 + 0.03 * c.up.est) * (0.6 + 0.8 * c.fama / 100));
// marcas: [nome, porte de 1 a 4, jeito de escrever na camisa]. As inventadas têm logo desenhado em marcas.js; as de verdade são só o nome escrito
const NC_MARCA = {
  m: [["PADARIA 2 IRMÃOS", 1, "texto"], ["POSTO ESTRELA", 1, "placa"], ["MERCADO DA VILA", 1, "contorno"], ["ZÉ AUTOPEÇAS", 1, "placa"], ["ÓTICA VISÃO", 1, "texto"], ["ALÔ TELECOM", 2, "inclinado"], ["GUARANÁ ONÇA", 2, "texto"], ["ZAP ENTREGAS", 2, "inclinado"], ["MURALHA OBRAS", 2, "contorno"], ["CAFÉ SERRANO", 2, "placa"], ["BANCO MARÉ", 3, "texto"], ["SOLARIS", 3, "contorno"], ["AEROSUL", 3, "inclinado"], ["MEGALOJA", 3, "placa"], ["SHEIK AIRWAYS", 4, "texto"], ["ORBITAL", 4, "contorno"], ["FALCO MOTORS", 4, "inclinado"]],
  f: [["Topper", 1], ["Penalty", 1], ["Lotto", 1], ["Diadora", 1], ["Joma", 1], ["Raiz", 1], ["Olympikus", 2], ["Kappa", 2], ["Umbro", 2], ["Mizuno", 2], ["Fila", 2], ["Vulcano", 2], ["New Balance", 3], ["Puma", 3], ["Under Armour", 3], ["Arpão", 3], ["Nike", 4], ["Adidas", 4], ["Zênite", 4]],
  n: [["PADARIA 2 IRMÃOS", 1], ["RÁDIO DA CIDADE", 1], ["ALÔ TELECOM", 2], ["CAFÉ SERRANO", 2], ["BANCO MARÉ", 3], ["SOLARIS", 3], ["ORBITAL", 4], ["SHEIK AIRWAYS", 4]]
};
const NC_TIPO = { m: "Patrocínio master", f: "Fornecedor de material", n: "Nome do estádio" }, NC_PORTE = ["", "Marca local", "Marca nacional", "Marca continental", "Marca mundial"];
const NC_PAGA = { m: [0.04, 0.07, 0.1, 0.14], f: [0.025, 0.045, 0.065, 0.09], n: [0.03, 0.045, 0.06, 0.08] }, NC_CARTAS = 5;
const NC_META = { // meta do contrato: texto e conferência no fim da temporada (x = { pos, n, row, tits, rk })
  top: [() => "Terminar a liga na metade de cima", x => x.pos <= Math.ceil(x.n / 2), 0.35], g4: [() => "Terminar a liga entre os 4 primeiros", x => x.pos <= 4, 0.6],
  copa: [() => "Chegar às quartas de uma copa", x => x.rk >= 4, 0.5], tit: [() => "Ganhar um título", x => x.tits > 0, 0.9],
  gols: [v => `Marcar ${v} gols na liga`, (x, v) => x.row[5] >= v, 0.45], def: [v => `Levar no máximo ${v} gols na liga`, (x, v) => x.row[6] <= v, 0.45],
  vit: [v => `Vencer ${v} jogos na liga`, (x, v) => x.row[2] >= v, 0.45], jov: [() => "Terminar com um titular de até 20 anos", x => x.jov, 0.4]
};
const NC_METAS = { m: ["top", "g4", "copa", "tit"], f: ["gols", "def", "jov", "tit"], n: ["top", "vit", "vit", "copa"] };
const ncMetaTxt = g => NC_META[g.k][0](g.v);
function ncOferta(S, m, k, ja) { // ja = marcas que já saíram nesta mesa: só repete se o porte não tiver outra
  const c = ncDe(S, m), f = clamp((c.fama + c.up.mkt * 12) / 100, 0, 1.4), w = [0, 50 * Math.max(0.15, 1 - f * 0.8), 30, 15 * (1 + 1.5 * f), 5 * (1 + 4 * f)];
  const porte = wpick(S, [1, 2, 3, 4], t => w[t]), L = NC_MARCA[k].filter(x => x[1] === porte), L2 = L.filter(x => !(ja || []).includes(x[0])), b = pick(S, L2.length ? L2 : L), g = { k: pick(S, NC_METAS[k]) }, jogos = Math.max(10, (leagueClubs(S, leagueOf(S, m.club)).length - 1) * 2);
  if (g.k === "gols") g.v = Math.round(jogos * 1.5 / 5) * 5; if (g.k === "def") g.v = Math.round(jogos * 1.1 / 5) * 5; if (g.k === "vit") g.v = Math.round(jogos * 0.45);
  const pay = Math.max(0.5, r05(ecoRef(S) * NC_PAGA[k][porte - 1] * (0.88 + rng(S) * 0.24) * (1 + 0.06 * c.up.mkt)));
  return { b: b[0], t: porte, s: b[2], pay, anos: rint(S, 1, 3), g, bon: Math.max(0.5, r05(pay * NC_META[g.k][2])) };
}
function ncPaga(S, m, v) { m.money = r05(m.money + v); m.budget0 = r05(m.budget0 + v); if (m.last) m.last.patro = r05((m.last.patro || 0) + v); }
// vira uma das cartas: as ofertas só nascem na hora, então ninguém consegue espiar
function ncVira(S, mi, k, i) {
  const m = S.managers[mi], c = ncDe(S, m); if (!c || !(c.deal || {})[k] || !(i >= 0 && i < NC_CARTAS)) return false;
  const of = []; while (of.length < NC_CARTAS) of.push(ncOferta(S, m, k, of.map(x => x.b))); const o = of[i];
  c.ct[k] = Object.assign({ left: o.anos }, o); c.abriu = Object.assign({}, c.abriu, { [k]: { of, i } }); delete c.deal[k]; ncPaga(S, m, o.pay);
  addLog(S, `${m.team} fechou com ${o.b}: ${fmtM(o.pay)} por temporada (${NC_TIPO[k].toLowerCase()}).`, "big"); return true;
}
// uma vez por temporada dá para recusar uma oferta e virar outra carta; a segunda vale
function ncTroca(S, mi, k) {
  const m = S.managers[mi], c = ncDe(S, m); if (!c || c.trocou || !c.abriu || !c.abriu[k] || !c.ct[k]) return false;
  ncPaga(S, m, -c.ct[k].pay); delete c.ct[k]; delete c.abriu[k]; c.trocou = 1; c.deal[k] = 1; return true;
}
function ncObra(S, mi, k) {
  const m = S.managers[mi], c = ncDe(S, m); if (!c || !NC_DEP[k] || !NC_OBRA_PH.includes(S.phase) || c.up[k] >= NC_MAXN || (c.ob || 0) >= NC_OBRAS) return false;
  const v = ncCusto(S, c, k); if (m.money < v) return false;
  m.money = r05(m.money - v); c.up[k] = (c.up[k] || 0) + 1; c.ob = (c.ob || 0) + 1; c.gasto = r05((c.gasto || 0) + v);
  if (k === "est" && c.up.est === 3 && S.phase === "budget" && !c.ct.n) c.deal.n = 1;
  if (S.season && S.season.str) S.season.str[m.club] = Math.round(teamStr(S, m.club) * 10) / 10;
  addLog(S, `${m.team} melhorou: ${NC_DEP[k].n.toLowerCase()} agora é ${NC_DEP[k].nv[c.up[k]].toLowerCase()}.`, "big"); return true;
}
const NC_OBRA_PH = ["budget", "mktend", "sim", "half", "end", "summary"], NC_UNI_PH = ["budget", "draw", "market", "mktend"];
const ncPodeUni = (S, c) => !!c && NC_UNI_PH.includes(S.phase) && S.season.n > 1 && c.ku !== S.season.n;
const ncKit = k => { const v = CD.validKit(k); if (!v) return null; v.sp = v.sp2 = ""; v.fo = "nenhum"; return v; };
const ncCrest = k => { const v = CD.validCrest(k); if (!v) return null; v.stars = v.scup = 0; v.sa = "auto"; return v; };
// uniformes extras: sem desenho próprio, o terceiro usa a cor de destaque e o goleiro uma cor que nenhum dos dois usa
function ncExtras(o, crest, kit, kit2) {
  const cor = c => CD.validCrest(crest)[c] || "#ffffff", viva = ["#f2c230", "#2fbf71", "#ff7a1a", "#7b4be0", "#19b5c9", "#e8488b"].sort((a, b) => Math.min(CD.longeCor(b, kit.c1), CD.longeCor(b, kit2.c1)) - Math.min(CD.longeCor(a, kit.c1), CD.longeCor(a, kit2.c1)))[0];
  const c3 = cor("i2"), t3 = CD.longeCor(c3, kit.c1) > 90 && CD.longeCor(c3, kit2.c1) > 90 ? c3 : kit.c2;
  const faz = (a, b) => ncKit(Object.assign({}, kit, { c1: a, c2: b, c3: null, pat2: "liso", ton: true, num: CD.lerCor(a, [b, "#ffffff", "#111318"]), nc: null, gc: b, pc: b, cm: null, gr: "nenhum", sh: a, sh2: b, mi: a, mi2: b, ex: [] }));
  return { kit3: ncKit(o && o.kit3) || faz(t3, CD.lerCor(t3, [kit.c1, kit.c2])), kitg: ncKit(o && o.kitg) || faz(viva, "#15171c") };
}
// estádio e identidade: só aparência
const NC_GR = { listras: "Listras", diagonal: "Diagonal", xadrez: "Xadrez", aneis: "Anéis", liso: "Liso" }, NC_HORA = { noite: "Noite", tarde: "Fim de tarde", dia: "Dia" }, NC_MOS = { nenhum: "Só as cores", sigla: "Sigla gigante", escudo: "Escudo gigante", listras: "Listras", papel: "Chuva de papel" };
function ncX(x) {
  x = x && typeof x === "object" ? x : {}; const h = v => /^#[0-9a-fA-F]{6}$/.test(v) ? v : null, um = (L, v, d) => Object.prototype.hasOwnProperty.call(L, v) ? v : d, tx = (v, n) => CD.limpaTxt(v, n).trim();
  return { ap: tx(x.ap, 24), torc: tx(x.torc, 24), grito: tx(x.grito, 42), masc: CD.CREST_ICONS.includes(x.masc) && !["letra", "nenhum"].includes(x.masc) ? x.masc : "", cad: h(x.cad), cob: h(x.cob), gr: um(NC_GR, x.gr, "listras"), hora: um(NC_HORA, x.hora, "noite"), mos: um(NC_MOS, x.mos, "nenhum") };
}
// uniforme novo da temporada: a torcida corre para a loja, e isso rende conforme a fama
function ncUniforme(S, mi, a) {
  const m = S.managers[mi], c = ncDe(S, m), k = ncKit(a.kit), k2 = ncKit(a.kit2); if (!ncPodeUni(S, c) || !k || !k2 || JSON.stringify(k) === JSON.stringify(ncKit(c.kit))) return false;
  c.kit = k; c.kit2 = k2; Object.assign(c, ncExtras(a, c.crest, k, k2)); c.ku = S.season.n; c.loja = Math.max(0.5, r05(ecoRef(S) * (0.01 + 0.03 * c.fama / 100))); ncPaga(S, m, c.loja);
  addLog(S, `${m.team} lançou o uniforme novo e vendeu ${fmtM(c.loja)} em camisas.`, "big"); return true;
}
// guarda só o que foge do padrão, para o museu de camisas não pesar na sala
const ncCurto = k => { const z = CD.validKit({}), o = {}; for (const f in k) if (JSON.stringify(k[f]) !== JSON.stringify(z[f])) o[f] = k[f]; return o; };
// estrelas: dourada para liga, continental e mundial; prateada para copa nacional e supercopa. O escudo mostra até 7
const ncOuro = t => ["sm", "inter"].includes(t.comp) || (!!CONT[t.comp] && !["usc", "rec"].includes(t.comp)) || !!W.L[t.comp];
function ncEstrelas(m) { const g = m.titles.filter(ncOuro).length, ouro = Math.min(7, g), prata = Math.min(7 - ouro, m.titles.length - g); return { stars: ouro + prata, scup: prata, ouro: g, prata: m.titles.length - g }; }
// o visual completo do clube hoje: escudo com estrelas, camisas com patrocinador e fornecedor
function ncVisual(S, cid) {
  const c = S.nc && S.nc[cid], m = S.managers.find(x => x.club === cid); if (!c || !m) return null;
  const e = ncEstrelas(m), marca = k => k && Object.assign({}, k, c.ct.m ? { sp: c.ct.m.b, sps: c.ct.m.s } : {}, c.ct.f ? { fn: c.ct.f.b.toUpperCase() } : {}, c.ct.n ? { sp2: c.ct.n.b.slice(0, 12) } : {}, c.campeao ? { __ch: "LIGA" } : {});
  return { crest: Object.assign({}, c.crest, { stars: e.stars, scup: e.scup, sa: "auto" }), kit: marca(c.kit), kit2: marca(c.kit2), kit3: marca(c.kit3 || c.kit2), kitg: marca(c.kitg || c.kit2) };
}
/* ---------- criação e sorteio do elenco ---------- */
function ncGuarda(S, m, a) {
  const n = CD.limpaTxt(a.n, 22).trim(), crest = ncCrest(a.crest), kit = ncKit(a.kit), kit2 = ncKit(a.kit2); if (n.length < 2 || !crest || !kit || !kit2) return false;
  m.nv = { n, es: CD.limpaTxt(a.es, 26).trim(), lg: W.L[a.lg] ? a.lg : "", crest, kit, kit2, x: ncX(a.x), ...ncExtras(a, crest, kit, kit2) }; return true;
}
function ncFecha(S, now) {
  S.nc = {}; const nomes = shuffle(S, NC_NOMES), ja = new Set();
  shuffle(S, S.managers.map((m, i) => i)).forEach(i => {
    const m = S.managers[i]; let v = m.nv;
    if (!v) { let nm; do nm = nomes.pop() || "Clube " + (i + 1); while (ja.has(ncNorm(nm)) && nomes.length); v = Object.assign({ n: nm, es: "" }, CD.sorteia(() => rng(S), nm)); v.crest = ncCrest(v.crest); v.kit = ncKit(v.kit); v.kit2 = ncKit(v.kit2); }
    let n = v.n; for (let k = 2; ja.has(ncNorm(n)); k++) n = v.n.slice(0, 19) + " " + k; ja.add(ncNorm(n));
    const vaga = l => W.byLeague[l].filter(c => !clubTaken(S, c)), lg = multi(S) && ligasMulti(S).includes(v.lg) && vaga(v.lg).length ? v.lg : ligaVaga(S), L = vaga(lg);
    const cid = L.find(c => [W.C[c].name, W.C[c].short].some(x => ncNorm(x) === ncNorm(n))) || L.sort((a, b) => teamStr(S, a) - teamStr(S, b))[0]; // entra no lugar do mais fraco (ou do clube de mesmo nome)
    S.nc[cid] = { n, es: v.es || "Estádio " + n, no: W.C[cid].name, col: [v.crest.c1, v.crest.c2], crest: v.crest, kit: v.kit, kit2: v.kit2, ...ncExtras(v, v.crest, v.kit, v.kit2), x: ncX(v.x || { gr: pick(S, Object.keys(NC_GR)), hora: pick(S, Object.keys(NC_HORA)), mos: pick(S, Object.keys(NC_MOS)) }), up: Object.fromEntries(Object.keys(NC_DEP).map(k => [k, 0])), fama: 10, ct: {}, deal: {}, hist: [] };
    setClub(S, i, cid); delete m.nvOk;
  });
  pkAbre(S, now);
}
/* ---------- elenco em 5 pacotes ----------
   Cada pacote mostra mais cartas do que cabem: a pessoa escolhe quem fica e o resto volta para o mercado. As cartas saem só na hora de
   abrir e a força delas é medida pelo meio da tabela da liga, então todos abrem a mesma receita. Ao fim dos 5 são 24 jogadores.
   Cada pacote só traz gente da categoria dele. c: distância de cada carta para a média da liga. ok: quem é da categoria (o segundo teste
   só vale se faltar gente no mundo, e continua dentro da categoria). pos: posições que podem sair. */
const PK_ADULTO = p => p.age >= 21 && p.age <= 31;
const PK = [
  { k: "espinha", n: "Espinha dorsal", t: "Só o eixo do time: goleiro, zagueiro, meio-campo e centroavante.", um: "Titular", q: 6, c: [2, 1, 1, 0, 0, -1, -1, -2, -3, -4], pos: ["GOL", "ZAG", "VOL", "MC", "MEI", "ATA"], ok: [PK_ADULTO, p => p.age <= 33] },
  { k: "craque", n: "Craques", t: "Só gente de cima. São os melhores do seu time.", um: "Craque", q: 3, c: [5, 5, 4, 4, 3, 3], ok: [PK_ADULTO, p => p.age <= 33] },
  { k: "joia", n: "Joias", t: "Só garotos de até 20 anos: rendem pouco agora e muito daqui a uns anos.", um: "Joia", q: 4, c: [-5, -6, -7, -7, -8, -8, -9, -10], pos: ["ZAG", "LD", "LE", "VOL", "MC", "MEI", "PE", "PD", "ATA"], ok: [(p, L) => p.age <= 20 && p.pot >= L + 3, (p, L) => p.age <= 20 && p.pot >= L - 1] },
  { k: "velha", n: "Velha guarda", t: "Só veteranos de 32 anos ou mais: fortes hoje, com pouco tempo de futebol.", um: "Veterano", q: 5, c: [3, 2, 1, 0, 0, -1, -2, -3, -4], ok: [p => p.age >= 32 && p.age <= 36, p => p.age >= 32] },
  { k: "ultimo", n: "Operários", t: "Só gente de elenco, nas posições que ainda faltam.", um: "Operário", q: 6, c: [-1, -2, -2, -3, -3, -4, -4, -5, -5, -6], ok: [PK_ADULTO, PK_ADULTO] }];
const PK_GR = { GOL: "GOL", ZAG: "ZAG", LD: "LD", LE: "LE", VOL: "MEI", MC: "MEI", MEI: "MEI", PE: "ATA", PD: "ATA", ATA: "ATA" };
const PK_MIN = { GOL: 2, ZAG: 3, LD: 1, LE: 1, MEI: 5, ATA: 4 }; // sem isso o time não fecha; as outras 8 vagas são livres
const PK_SAI = [["GOL", 3], ["ZAG", 5], ["LD", 3], ["LE", 3], ["VOL", 3], ["MC", 4], ["MEI", 3], ["PE", 3], ["PD", 3], ["ATA", 4]];
const pkFalta = L => { const f = Object.assign({}, PK_MIN); L.forEach(p => { const g = PK_GR[p.pos]; if (f[g] > 0) f[g]--; }); return f; };
const pkSoma = f => Object.values(f).reduce((a, b) => a + b, 0);
const pkResto = k => PK.slice(k + 1).reduce((s, x) => s + x.q, 0); // vagas que ainda vêm depois do pacote k
let PKI = null; // jogadores por posição e força: a lista do mundo não muda, serve para todas as salas
function pkMundo() { if (!PKI) { PKI = {}; Object.keys(W.P).forEach(id => { const p = W.P[id]; ((PKI[p.pos] = PKI[p.pos] || {})[p.o] = PKI[p.pos][p.o] || []).push(p); }); } return PKI; }
function pkPosicoes(S, el, k) { // posições do pacote: variadas, mas sempre com o que falta para fechar o time
  const n = PK[k].c.length, pode = PK[k].pos || Object.keys(PK_GR), L = [], qtd = ps => L.filter(x => x === ps).length;
  while (L.length < n) L.push(wpick(S, PK_SAI.filter(x => pode.includes(x[0]) && qtd(x[0]) < (x[0] === "ZAG" ? 3 : 2)), x => x[1])[0]);
  const f = pkFalta(el); Object.keys(f).forEach(g => { if (!pode.some(ps => PK_GR[ps] === g)) delete f[g]; }); const alvo = Math.min(PK[k].q, pkSoma(f));
  for (let v = 0; v < 40; v++) {
    const c = {}; L.forEach(ps => { const g = PK_GR[ps]; c[g] = (c[g] || 0) + 1; });
    if (Object.keys(f).reduce((s, g) => s + Math.min(f[g], c[g] || 0), 0) >= alvo) break;
    const g = pick(S, Object.keys(f).filter(x => f[x] > (c[x] || 0))), sobra = L.map((ps, i) => i).filter(i => (c[PK_GR[L[i]]] || 0) > f[PK_GR[L[i]]]);
    if (!sobra.length) break; L[pick(S, sobra)] = pick(S, Object.keys(PK_GR).filter(ps => PK_GR[ps] === g && pode.includes(ps)));
  }
  return shuffle(S, L);
}
function pkGera(S, mi) { // abre o próximo pacote desta pessoa
  const m = S.managers[mi], x = S.pk.m[mi], d = PK[x.k], lg = leagueOf(S, m.club), hum = new Set(S.managers.map(q => q.club)), M = pkMundo();
  const usados = new Set(x.v), clubes = {}; S.pk.m.forEach(y => y.el.concat(y.c).forEach(id => { usados.add(id); const c = W.P[id].c; clubes[c] = (clubes[c] || 0) + 1; }));
  const L = S.pk.lv[lg], nat = natOf(W.L[lg].country), ps = pkPosicoes(S, x.el.map(id => pl(S, id)), x.k);
  x.c = [];
  // as posições são as sorteadas; qual carta fica com qual depende de quem existe no mundo
  d.c.forEach(o => {
    let achou = null;
    for (let afrouxa = 0; afrouxa < 2 && !achou; afrouxa++) for (let t = 0; t < 14 && !achou; t++) {
      const C = [...new Set([L + o - t, L + o + t])].flatMap(ov => [...new Set(ps)].flatMap(q => (M[q] || {})[ov] || [])).filter(p => !usados.has(p.id) && !hum.has(p.c) && (clubes[p.c] || 0) < 4 && d.ok[afrouxa](p, L));
      if (C.length) achou = wpick(S, C, p => p.nat === nat ? 9 : 1);
    }
    if (!achou) return; ps.splice(ps.indexOf(achou.pos), 1); usados.add(achou.id); clubes[achou.c] = (clubes[achou.c] || 0) + 1; x.c.push(achou.id);
  });
  x.c = shuffle(S, x.c); x.v = x.v.concat(x.c);
}
// por que a escolha não vale ("" = vale). A tela usa a mesma conta para avisar antes de confirmar
function pkErro(S, x, ids) {
  const d = PK[x.k]; if (ids.length !== d.q) return ids.length < d.q ? `Escolha mais ${d.q - ids.length}.` : `Passou da conta: ficam só ${d.q}.`;
  const f = pkFalta(x.el.concat(ids).map(id => pl(S, id))), vagas = pkResto(x.k); if (pkSoma(f) <= vagas) return "";
  return (vagas ? "Assim não sobra vaga para fechar o time. Ainda falta " : "Para fechar o time falta ") + pkLista(f) + ".";
}
const pkLista = f => { // "2 goleiros, 1 zagueiro"
  const N = { GOL: ["goleiro", "goleiros"], ZAG: ["zagueiro", "zagueiros"], LD: ["lateral direito", "laterais direitos"], LE: ["lateral esquerdo", "laterais esquerdos"], MEI: ["de meio", "de meio"], ATA: ["de ataque", "de ataque"] };
  return Object.keys(f).filter(g => f[g]).map(g => f[g] + " " + N[g][f[g] > 1 ? 1 : 0]).join(", ");
};
function pkAuto(S, x) { // escolha do bot e de quem deixou o tempo acabar
  const P = x.c.map(id => pl(S, id)), fica = [], n = PK[x.k].q, vagas = pkResto(x.k), base = x.el.map(id => pl(S, id));
  while (fica.length < n) {
    const jun = base.concat(fica), f = pkFalta(jun), livre = n - fica.length + vagas - pkSoma(f);
    const nota = p => { const mesma = jun.filter(q => q.pos === p.pos), dono = Math.max(0, ...mesma.map(q => q.o)); return p.o + Math.max(0, p.pot - p.o) * (p.age <= 21 ? .35 : .1) + (f[PK_GR[p.pos]] ? 3 : 0) + (mesma.length ? Math.min(0, p.o - dono) * .3 - mesma.length * 2 : 2); };
    const C = P.filter(p => !fica.includes(p) && (livre > 0 || f[PK_GR[p.pos]])).sort((a, b) => nota(b) - nota(a)); if (!C.length) break; fica.push(C[0]);
  }
  return fica.map(p => p.id);
}
function pkFica(S, mi, ids) {
  const x = S.pk.m[mi], m = S.managers[mi], cr = PK[x.k].k === "craque" && ids.slice().sort((a, b) => W.P[b].o - W.P[a].o)[0]; x.el = x.el.concat(ids); if (cr) addLog(S, `${m.name} abriu ${W.P[cr].n} (${W.P[cr].o}) e ficou com ele no ${m.team}.`, "big");
  x.k++; x.c = []; if (x.k < PK.length) pkGera(S, mi); else { x.fim = 1; delete x.v; }
}
const pkTermina = (S, i) => { while (!S.pk.m[i].fim) pkFica(S, i, pkAuto(S, S.pk.m[i])); };
function pkAbre(S, now) {
  const hum = new Set(S.managers.map(m => m.club)), lv = {};
  // meio da tabela dos rivais. Com a sala cheia sobram só os gigantes da liga, e não há craque desse nível para todos: aí vale a liga inteira
  const meio = (lg, ok) => { const f = leagueClubs(S, lg).filter(ok).map(c => xiStats(S, c).avg).sort((a, b) => a - b); return f[Math.floor(f.length / 2)] || 99; };
  S.managers.forEach(m => { const lg = leagueOf(S, m.club); if (lv[lg] == null) lv[lg] = Math.round(Math.min(meio(lg, c => !hum.has(c)), meio(lg, () => true) + 1)); });
  // sala grande em liga forte: desce o nível até haver craque e veteranos bons para todo mundo, senão quem abre por último sai perdendo
  const G = Object.values(W.P), n = S.managers.length, folga = Math.max(1, n / 10); Object.keys(lv).forEach(lg => {
    const tem = (ok, o) => G.reduce((q, p) => q + (p.o >= o && ok(p, 0) ? 1 : 0), 0);
    for (let t = 0; t < 6 && (tem(PK[1].ok[0], lv[lg] + 4) < n * 6 * folga || tem(PK[3].ok[0], lv[lg]) < n * 4 * folga); t++) lv[lg]--;
  });
  S.phase = "packs"; S.deadline = dl(S, "packs", now); S.pk = { lv, m: S.managers.map(() => ({ k: 0, el: [], c: [], v: [], tr: 1 })) };
  shuffle(S, S.managers.map((m, i) => i)).forEach(i => pkGera(S, i)); S.managers.forEach((m, i) => { if (m.cpu) pkTermina(S, i); });
  addLog(S, "Hora dos pacotes: escolha quem fica no seu elenco.", "big"); pkConfere(S, now);
}
function pkConfere(S, now, acabou) { // quem saiu da sala espera os outros: se voltar a tempo, continua escolhendo
  const falta = S.managers.map((m, i) => i).filter(i => !S.pk.m[i].fim); if (falta.length && !acabou && (falta.some(i => !isBot(S, i)) || S.managers.every((m, i) => isBot(S, i)) && S.managers.some(m => !m.cpu))) return false;
  falta.forEach(i => pkTermina(S, i)); pkFecha(S); toBudget(S, now); return true;
}
function pkAcao(S, mi, a, now) {
  const x = S.phase === "packs" && S.managers[mi] && S.pk.m[mi]; if (!x || x.fim || (a.k | 0) !== x.k) return false;
  if (a.op === "troca") { if (!x.tr) return false; x.tr = 0; x.tk = x.k; pkGera(S, mi); return true; }
  const ids = Array.isArray(a.ids) ? [...new Set(a.ids.map(Number))] : []; if (ids.some(id => !x.c.includes(id)) || pkErro(S, x, ids)) return false;
  pkFica(S, mi, ids); pkConfere(S, now); return true;
}
// troca direta: quem chega vem de um clube, e um antigo da mesma posição vai para lá. Nenhum elenco do mundo encolhe
function pkFecha(S) {
  S.managers.forEach((m, i) => {
    const el = S.pk.m[i].el.map(id => pl(S, id)), old = roster(S, m.club).map(id => pl(S, id)), sai = [];
    el.forEach(p => { let k = old.findIndex(q => q.pos === p.pos); if (k < 0) k = 0; const q = old.splice(k, 1)[0]; if (q) sai.push([q.id, p.c]); });
    old.forEach(q => sai.push([q.id, pick(S, el).c])); sai.forEach(([id, c]) => moveTo(S, id, c)); el.forEach(p => moveTo(S, p.id, m.club));
    S.nc[m.club].el = el.map(p => p.id);
  });
  delete S.pk;
}
/* ---------- começo de temporada, fim de temporada e bots ---------- */
function ncComeca(S) {
  S.managers.forEach((m, i) => {
    const c = ncDe(S, m); if (!c) return; c.ob = 0; c.gasto = 0; c.abriu = {}; c.trocou = 0; c.deal = {}; c.achado = null; c.meta = null; c.loja = 0;
    ["m", "f"].concat(c.up.est >= 3 ? ["n"] : []).forEach(k => { if (!c.ct[k]) c.deal[k] = 1; });
    if (c.up.olh && S.season.n > 1) ncAchado(S, m, c);
    if (isBot(S, i)) ncBot(S, i);
  });
}
// olheiros: um garoto de clube pequeno para a posição em que o time é mais fraco
function ncAchado(S, m, c) {
  const { xi } = bestXI(S, m.club), v = POS11.map((ps, i) => [ps, xi[i] ? fitOvr(pl(S, xi[i]), ps) : 0]).sort((a, b) => a[1] - b[1]), L = xiStats(S, m.club).avg, nv = c.up.olh, hum = new Set(S.managers.map(x => x.club));
  for (const [ps] of v) {
    const cand = Object.keys(W.P).map(id => pl(S, +id)).filter(p => p && !p.ret && p.pos === ps && p.age <= 22 && !hum.has(p.c) && p.o >= L - 13 + nv && p.o <= L - 5 + nv && p.pot >= L - 2 + nv * 2 && p.pot <= L + 3 + nv * 2 && roster(S, p.c).length > 18);
    if (!cand.length) continue; const p = pick(S, cand); moveTo(S, p.id, m.club); c.achado = p.id; if (S.season.str) S.season.str[m.club] = Math.round(teamStr(S, m.club) * 10) / 10;
    addLog(S, `Os olheiros do ${m.team} acharam ${p.n}, ${p.age} anos.`, "big"); return;
  }
}
function ncBot(S, mi) {
  const m = S.managers[mi], c = ncDe(S, m); if (!c) return; Object.keys(c.deal).forEach(k => ncVira(S, mi, k, rint(S, 0, NC_CARTAS - 1)));
  if (!m.cpu || S.season.n < 2) return;
  if (ncPodeUni(S, c) && rng(S) < 0.6) { const q = CD.makeId(pick(S, CD.CLUB_IDS), [c.crest.c1, c.crest.c2, c.crest.i2 || "#ffffff"], c.n); ncUniforme(S, mi, q); }
  for (let k = 0; k < NC_OBRAS; k++) { const L = Object.keys(NC_DEP).filter(d => c.up[d] < NC_MAXN && ncCusto(S, c, d) <= m.money * 0.14); if (L.length && S.phase === "budget") ncObra(S, mi, pick(S, L)); }
}
// fim da temporada: confere as metas dos contratos e mexe na fama
function ncAvalia(S) {
  const se = S.season; S.managers.forEach(m => {
    const c = ncDe(S, m); if (!c) return; const lg = leagueOf(S, m.club), t = sortTable(se.comps[lg].table), pos = t.findIndex(r => r[0] === m.club) + 1, meus = se.titles.filter(x => x.cid === m.club), rs = Object.entries((se.reach || {})[m.club] || {}).filter(([k]) => k !== lg && !k.startsWith("sc:") && !["rec", "usc"].includes(k));
    const x = { pos, n: t.length, row: t[pos - 1], tits: meus.length, rk: Math.max(0, ...rs.map(([, r]) => r[1])), jov: teamXI(S, m.club).xi.some(id => id && pl(S, id).age <= 20) };
    c.meta = {}; Object.keys(c.ct).forEach(k => { c.meta[k] = NC_META[c.ct[k].g.k][1](x, c.ct[k].g.v) ? 1 : 0; });
    const caiu = relegated(S, m.club, lg, t); let d = meus.reduce((s, y) => s + Math.min(14, TITLE_PTS(y.comp, lg)), 0) + (pos <= 4 ? 6 : pos <= t.length / 2 ? 3 : -3) + (x.rk >= 5 ? 3 : 0) - (caiu ? 12 : 0) - (c.fama > 60 ? 3 : 0);
    const f = clamp(Math.round(c.fama + clamp(d, -15, 25)), 5, 100); c.famaD = f - c.fama; c.fama = f; c.campeao = meus.some(y => y.comp === lg) ? 1 : 0; c.caiu = caiu ? 1 : 0;
    c.hist = c.hist.concat({ y: se.year, k: ncCurto(ncVisual(S, m.club).kit), pos, tit: meus.map(y => y.name) }).slice(-12);
  });
}
// virada: bilheteria, contratos que continuam e metas cumpridas. Quem cai perde o patrocinador master
function ncVirada(S, m, ref) {
  const c = ncDe(S, m); if (!c) return null; const est = ncRenda(S, c, ref); let patro = 0;
  Object.keys(c.ct).forEach(k => { const x = c.ct[k]; if (c.meta && c.meta[k]) patro += x.bon; x.left--; if (x.left <= 0 || (k === "m" && c.caiu)) { if (x.left > 0) addLog(S, `${x.b} rompeu com o ${m.team} por causa do rebaixamento.`, "big"); delete c.ct[k]; } else patro += x.pay; });
  return { est, patro: r05(patro) };
}

/* ================= AÇÕES DOS JOGADORES ================= */
/* ---------- salvar e continuar outro dia ----------
   Com a sala pausada o relógio não anda e nenhum bot assume time. Ao continuar, todos os prazos são empurrados pelo tempo parado. */
const PAUSA_NAO = ["lobby", "final", "dmend"];
function andarRelogio(o, d) {
  for (const k in o) { const v = o[k]; if (typeof v === "number") { if (v > 1e12) o[k] = v + d; } else if (v && typeof v === "object") andarRelogio(v, d); }
}
function empurrarPrazos(S, d) { // seqs, conversa e saídas guardam horas de verdade: ficam como estão
  if (!(d > 0)) return; const fora = ["seqs", "chat", "log", "away", "now", "paused", "hist"];
  for (const k in S) { if (fora.includes(k)) continue; const v = S[k]; if (typeof v === "number") { if (v > 1e12) S[k] = v + d; } else if (v && typeof v === "object") andarRelogio(v, d); }
}
function pausar(S, now, by, auto) {
  if (S.paused || PAUSA_NAO.includes(S.phase)) return false; const A = S.away || {};
  // quem é esperado na volta: todo mundo, menos quem já tinha largado a partida há mais de 10 minutos
  S.paused = { t: now, by: by || "", auto: auto ? 1 : 0, esp: S.managers.filter((m, i) => !m.cpu && !(typeof A[i] === "number" && now - A[i] > 6e5)).map(m => m.pid) };
  addLog(S, auto ? "Todo mundo saiu: a partida ficou salva neste ponto." : `${by} salvou a partida para continuar outro dia.`, "big"); return true;
}
function retomar(S, now) { if (!S.paused) return false; empurrarPrazos(S, now - S.paused.t); S.paused = null; addLog(S, "Partida retomada de onde parou!", "big"); return true; }
// campeões que entram no histórico: ligas, copas e supercopas dos países da sala, continentais e Mundial
function histChamps(S) {
  const se = S.season, lgs = [...new Set(S.managers.map(m => leagueOf(S, m.club)))], pais = new Set(lgs.map(l => W.L[l].country));
  const de = c => c.country || (c.teams && W.C[c.teams[0]] && W.L[W.C[c.teams[0]].lg].country);
  const ord = c => c.id === "sm" ? -1 : c.id === "inter" ? 0 : c.kind === "cont" ? 1 : lgs.includes(c.id) ? 2 : c.kind === "cup" ? 3 : 4;
  return Object.values(se.comps).filter(c => c.champ && !c.hide && (c.kind === "inter" || c.kind === "cont" || lgs.includes(c.id) || ((c.kind === "cup" || c.kind === "super") && pais.has(de(c))) || se.titles.some(t => t.comp === c.id)))
    .sort((a, b) => ord(a) - ord(b)).map(c => [c.id, c.name, c.champ]);
}
const READY_PH = ["budget", "mktend", "half", "end", "summary", "sim"];
function applyAction(S, a, mi, adm, now) {
  epoca(S);
  now = now || Date.now();
  const m = S.managers[mi];
  if (a && a.t === "pause") return !!(adm && m && pausar(S, now, m.name));
  if (a && a.t === "resume") return !!(m && S.paused && (adm || S.managers.every((x, i) => x.cpu || (S.on || "")[i] === "1")) && retomar(S, now));
  if (S.paused && !["join", "chat", "profile", "react"].includes(a && a.t)) return false;
  if (a && typeof a.t === "string" && a.t.startsWith("dm")) { const r = dmAction(S, a, mi, adm, now); return !!r; }
  if (a && typeof a.t === "string" && a.t.startsWith("lv")) return livre(S) && !!m && lvAcao(S, mi, a, now);
  switch (a.t) {
    case "join": {
      if (S.managers.some(x => x.pid === a.pid)) { const x = S.managers.find(x => x.pid === a.pid); if (a.name) x.name = String(a.name).slice(0, 16); return true; }
      if (S.phase !== "lobby") return false;
      if (S.managers.length >= MAX_MGR) { let b = -1; S.managers.forEach((x, k) => { if (x.cpu) b = k; }); if (b < 0) return false; S.managers.splice(b, 1); } // sala cheia: o novo presidente pega o lugar de um bot
      return !!addManager(S, a.pid, a.name);
    }
    case "leave": { // sair no vestiário tira o presidente da lista; durante o jogo um bot assume até ele voltar
      if (!m || S.phase !== "lobby") return false; if (S.managers.filter(x => !x.cpu).length <= 1) return false;
      S.managers.splice(mi, 1); const nx = S.managers.find(x => !x.cpu);
      if (S.hostPid === m.pid && nx) S.hostPid = nx.pid; if (S.owner === m.pid && nx) S.owner = nx.pid;
      addLog(S, `${m.name} saiu da sala.`); return true;
    }
    case "takebot": {
      const t = S.managers[a.mi]; if (!t || (!t.cpu && !(S.away && S.away[a.mi]))) return false; if (S.managers.some(x => x.pid === a.pid)) return false;
      if (!t.cpu && typeof S.away[a.mi] === "number" && now - S.away[a.mi] < 120000) return false; // o dono tem 2 minutos para voltar
      t.pid = a.pid; t.cpu = false; if (a.name) t.name = String(a.name).slice(0, 16); if (S.away) delete S.away[a.mi]; addLog(S, `${t.name} assumiu o ${t.team || "time"}.`); return true;
    }
    case "chat": { if (!m) return false; const txt = String(a.txt || "").slice(0, 200).trim(); if (!txt) return false; S.chatN = (S.chatN || 0) + 1; S.chat = (S.chat || []).concat({ i: S.chatN, mi, n: m.name, c: m.color, txt }).slice(-60); return true; }
    case "settings": {
      if (!adm || S.phase !== "lobby") return false; const v = a.v || {}, st = S.settings;
      if (v.mode) st.mode = ["one", "draft", "livre"].includes(v.mode) ? v.mode : "career";
      if (v.dpool) st.dpool = DM_POOLS[v.dpool] ? v.dpool : "BRA1";
      if (v.dfmt) st.dfmt = v.dfmt === "grupos" ? "grupos" : "liga";
      if (v.dtime != null) st.dtime = DM_TIMES.includes(+v.dtime) ? +v.dtime : 45;
      if (v.dhide != null) st.dhide = !!v.dhide;
      if (v.seasons != null) st.seasons = clamp(+v.seasons | 0, 0, 20);
      if (v.pick) st.pick = v.pick === "random" ? "random" : "choose";
      if (v.league != null) st.league = W.L[v.league] ? v.league : "";
      if (v.multi != null) st.multi = !!v.multi;
      if (v.ligas) st.ligas = (Array.isArray(v.ligas) ? v.ligas : []).filter((l, i, A) => W.L[l] && A.indexOf(l) === i).slice(0, 12);
      if (v.timer != null) st.timer = clamp(+v.timer | 0, 0, 3);
      if (v.window != null) st.window = !!v.window;
      if (v.lastday != null) st.lastday = !!v.lastday;
      if (v.universal != null) st.universal = !!v.universal;
      if (v.budget) st.budget = v.budget === "equal" ? "equal" : "club";
      if (v.novo != null) st.novo = !!v.novo;
      if (v.fast != null) st.fast = !!v.fast;
      if (v.lvc != null) st.lvc = !!v.lvc;
      if (v.big != null) st.big = !!v.big;
      if (v.sm) st.sm = ["real", "todo", "nao"].includes(v.sm) ? v.sm : "real";
      return true;
    }
    case "addbot": { if (!adm || S.phase !== "lobby") return false; const used = S.managers.map(x => x.name); return !!addManager(S, "bot" + Date.now() + Math.random(), BOT_NAMES.find(n => !used.includes(n)) || "Bot", true); }
    case "kick": { if (!adm || S.phase !== "lobby") return false; const t = S.managers[a.mi]; if (!t || t.pid === S.hostPid) return false; S.managers.splice(a.mi, 1); return true; }
    case "start": { if (!adm || S.phase !== "lobby" || S.managers.length < 1) return false; if (multi(S) ? clubesLivres(S).length < S.managers.length : S.settings.mode !== "draft" && S.settings.league && W.byLeague[S.settings.league] && W.byLeague[S.settings.league].length < S.managers.length) return false; startGame(S, now); return true; }
    case "club": {
      if (S.phase !== "clubs" || !m || m.club || novo(S)) return false; const c = W.C[a.cid]; if (!c || !(multi(S) ? ligasMulti(S).includes(c.lg) : c.lg === S.lg) || clubTaken(S, a.cid)) return false;
      setClub(S, mi, a.cid); addLog(S, `${m.name} escolheu o ${c.name}.`);
      if (S.managers.every(x => x.club)) toBudget(S, now); return true;
    }
    case "criar": {
      if (!m || !novo(S) || !["lobby", "clubs"].includes(S.phase) || !ncGuarda(S, m, a)) return false;
      if (S.phase === "clubs") { m.nvOk = a.ok ? 1 : 0; if (ncTodos(S)) ncFecha(S, now); } return true;
    }
    case "pacote": return pkAcao(S, mi, a, now);
    case "patro": return !!m && S.phase === "budget" && !!NC_TIPO[a.k] && ncVira(S, mi, a.k, a.i | 0);
    case "patrotroca": return !!m && S.phase === "budget" && ncTroca(S, mi, a.k);
    case "obra": return !!m && !!S.nc && ncObra(S, mi, a.k);
    case "visual": { const c = ncDe(S, m); if (!c) return false; c.x = ncX(a.x); return true; }
    case "uniforme": return !!m && !!S.nc && ncUniforme(S, mi, a);
    case "ready": { if (!m || !READY_PH.includes(S.phase)) return false; S.ready[mi] = true; checkReady(S, now); return true; }
    case "next": { if (!adm) return false; return advance(S, now); }
    case "tac": {
      if (!m || !m.club || ["lobby", "clubs", "packs"].includes(S.phase)) return false; const v = a.v || {}; const t = m.tac = m.tac || { f: "433", st: "eq", xi: null, cap: null };
      if (v.f && FORM[v.f]) { t.f = v.f; t.xi = null; }
      if (v.st && STY[v.st]) t.st = v.st;
      if (v.xi !== undefined) { const ros = roster(S, m.club); t.xi = Array.isArray(v.xi) ? v.xi.slice(0, 11).map(x => ros.includes(+x) ? +x : null) : null; }
      if (v.cap !== undefined) t.cap = roster(S, m.club).includes(+v.cap) ? +v.cap : null;
      if (S.season && S.season.str) S.season.str[m.club] = Math.round(teamStr(S, m.club) * 10) / 10;
      return true;
    }
    case "profile": { if (!m) return false; m.av = String(a.av || "").slice(0, 7); m.fav = W.C[a.fav] ? +a.fav : null; m.ph = typeof a.ph === "string" && /^data:image\/(jpeg|webp|png);base64,[A-Za-z0-9+/=]+$/.test(a.ph) && a.ph.length < 14000 ? a.ph : null; return true; }
    case "kickoff": { if (S.phase !== "sim" || !m) return false; const p = (S.season.pend || []).find(x => x.id === (a.id | 0)); return !!p && liveKick(S, p, now); }
    case "htsty": { if (S.phase !== "sim" || !m) return false; const p = (S.season.pend || []).find(x => x.id === (a.id | 0)), k = p && (m.club === p.h ? "h" : m.club === p.a ? "a" : null); if (!k) return false; liveVelho(S, p); if (!liveMexe(p, k, a)) return false; if (p.st === "ht" && p.sty.h && p.sty.a) liveSecond(S, p, now); return true; }
    case "train": { if (!m || S.lv || !TRAIN[a.k]) return false; m.train = a.k; return true; }
    case "renew": { if (S.phase !== "summary" || !m || !m.retReq) return false; const r = m.retReq.find(x => x.pid === +a.pid); if (!r) return false; r.st = a.v ? "yes" : "no"; return true; }
    case "react": { if (!m) return false; const k = String(a.k || "").slice(0, 24); if (!k) return false; S.rn = (S.rn || 0) + 1; S.reacts = (S.reacts || []).concat({ i: S.rn, mi, k, t: now }).slice(-12); return true; }
    case "dil": { if (S.phase !== "sim" || !m) return false; return answerDil(S, mi, a.i | 0); }
    case "prio": { if (!m || !PRIO[a.k]) return false; m.prio = a.k; return true; }
    case "offer": { if (S.phase !== "sim" || !m) return false; return answerOffer(S, mi, a.id | 0, !!a.v); }
    case "simto": { if (!adm || S.phase !== "sim") return false; return runSim(S, now, clamp(a.to | 0, 0, CAL.length - 1)); }
    case "draw": { if (S.phase !== "draw") return false; return draftPick(S, mi, a.n | 0, now); }
    case "bench": { if (!S.mk || S.phase !== "market") return false; return benchSell(S, mi, Array.isArray(a.ids) ? a.ids.map(Number) : [], now); }
    case "pos": { if (S.phase !== "market" || S.mk.stage !== "pos" || S.mk.chooser !== mi) return false; return choosePos(S, a.pos, now); }
    case "sell": { if (S.phase !== "market") return false; return mkSell(S, mi, !!a.v, !!a.valor, now); }
    case "cat": { if (S.phase !== "market") return false; return mkCat(S, mi, a.cat && CATS[a.cat] ? a.cat : null, now); }
    case "pick": { if (S.phase !== "market") return false; return mkPick(S, mi, a.i | 0, a.fl, now); }
    case "bid": { if (!S.mk || S.mk.stage !== "auction") return false; return mkBid(S, mi, +a.amt || 0, now); }
    case "pass": { if (!S.mk || S.mk.stage !== "auction") return false; return mkPass(S, mi, now); }
    case "repick": { if (S.phase !== "market") return false; return mkRepick(S, mi, a.pid == null ? null : +a.pid, now); }
    case "card": return mkCard(S, mi, a.k, a.target == null ? null : +a.target, now);
    case "wbuy": { if (S.phase !== "window") return false; return winBuy(S, mi, +a.pid, !!a.sell, now); }
    case "ldbid": { if (S.phase !== "window") return false; return lastBid(S, mi, a.b, now); }
    case "wdone": { if (S.phase !== "window") return false; return winDone(S, mi, now); }
    case "skip": { if (!adm) return false; S.deadline = now; if (S.mk) { if (S.mk.auc) S.mk.auc.deadline = now; S.mk.deadline = now; } if (S.draft) S.draft.deadline = now; if (S.win) S.win.deadline = now; return gameTick(S, now + 1) || true; }
    case "rematch": { if (!m || (S.phase !== "final" && S.phase !== "dmend")) return false; S.rm = S.rm || {}; S.rm[m.pid] = 1; addLog(S, `${m.name} quer revanche!`); return true; }
    case "relobby": { // revanche: mesma sala, mesmos presidentes e mesmas regras
      if (!adm) return false; S.managers.forEach((x, k) => { delete S["lv" + k]; }); const keep = S.managers.map(x => ({ pid: x.pid, name: x.name, cpu: x.cpu, av: x.av, fav: x.fav, ph: x.ph, nv: x.nv })), st = Object.assign({}, S.settings), owner = S.owner;
      const fresh = newGame(S.code, S.hostPid, "x", S.net); Object.assign(S, fresh, { managers: [], settings: st, owner, rm: null, lv: undefined, nc: null, pk: null, dilV: null, on: S.on, ranked: 0, dm: null, dms: null });
      keep.forEach(k => { const m2 = addManager(S, k.pid, k.name, k.cpu); if (m2) Object.assign(m2, { av: k.av, fav: k.fav, ph: k.ph, nv: k.nv }); }); addLog(S, "Revanche! Mesma sala, mesmas regras.", "big"); return true;
    }
  }
  return false;
}
function checkReady(S, now) { if (S.managers.every((m, i) => S.ready[i] || isBot(S, i))) advance(S, now); }
function advance(S, now) {
  switch (S.phase) {
    case "clubs": case "packs": case "lvwin": S.deadline = now; return gameTick(S, now) || true;
    case "budget": S.ready = {}; if (S.nc) S.managers.forEach((x, i) => { const c = ncDe(S, x); if (!c) return; Object.keys(c.deal).forEach(k => ncVira(S, i, k, rint(S, 0, NC_CARTAS - 1))); delete c.el; }); buildPools(S); startDraft(S, 1, now); return true;
    case "mktend": toFirstHalf(S, now); return true;
    case "half": afterHalf(S, now); return true;
    case "end": toSummary(S, now); return true;
    case "summary": offseason(S, now); return true;
    case "sim": return runSim(S, now);
    case "draw": case "market": case "window": S.deadline = now; return gameTick(S, now + 1) || true;
  }
  return false;
}

/* ================= RELÓGIO: prazos e bots ================= */
function gameTick(S, now) {
  const velha = S.w && S.w.ep !== EPOCA; epoca(S);
  if (S.paused) return velha;
  let ch = velha; const late = d => d && now >= d;
  if (S.phase === "dmdraft") return dmTick(S, now);
  if (S.phase === "dmprep" || S.phase === "dmseason") return dmTickSeason(S, now);
  switch (S.phase) {
    case "lvwin": ch = lvTick(S, now); break;
    case "packs": ch = pkConfere(S, now, late(S.deadline)); break;
    case "clubs": {
      if (novo(S)) { if (ncTodos(S) || late(S.deadline)) { ncFecha(S, now); ch = true; } break; }
      const humansDone = S.managers.every((m, i) => m.club || isBot(S, i));
      S.managers.forEach((m, i) => { if (!m.club && ((isBot(S, i) && humansDone && now >= (S.botClubAt || 0)) || late(S.deadline))) { if (isBot(S, i)) S.botClubAt = now + 900; const free = W.byLeague[ligaVaga(S)].filter(c => !clubTaken(S, c)).sort((a, b) => squadValue(S, b) - squadValue(S, a)); const c = pick(S, free.slice(0, Math.max(3, Math.ceil(free.length / 2)))); setClub(S, i, c); addLog(S, `${m.name} ficou com o ${W.C[c].name}${isBot(S, i) ? "" : " (tempo esgotado)"}.`); ch = true; if (isBot(S, i) && !late(S.deadline)) return; } });
      if (S.managers.every(x => x.club)) { toBudget(S, now); ch = true; } break;
    }
    case "budget": case "mktend": case "half": case "end": case "summary": case "sim": {
      if (S.phase === "sim") { if (S.managers.every((m, i) => isBot(S, i))) liveFinishAll(S, now); ch = liveTick(S, now) || ch; }
      if (S.managers.every((m, i) => isBot(S, i))) break;
      // o relógio do mês só começa depois do último clássico: ninguém perde jogo porque o tempo acabou
      if (S.phase === "sim" && livePending(S)) { if (S.deadline) { S.deadline = null; ch = true; } }
      else if (!S.deadline) { S.deadline = dl(S, "ready", now) + (S.phase === "sim" ? watchExtra(S) : 0); ch = true; } else if (late(S.deadline)) { S.deadline = null; advance(S, now); ch = true; break; }
      if (S.managers.some((m, i) => isBot(S, i) && !S.ready[i])) { S.managers.forEach((m, i) => { if (isBot(S, i)) S.ready[i] = true; }); ch = true; checkReady(S, now); }
      break;
    }
    case "draw": {
      const d = S.draft; if (!d) break;
      if ((isBot(S, d.turn) && now >= d.botAt) || late(d.deadline)) {
        let free = [];
        if (d.kind === "uni") free = d.uni.map((x, k) => k + 1); else S.pools[d.kind].forEach((x, k) => { if (x.by == null) free.push(k + 1); });
        if (draftPick(S, d.turn, pick(S, free), now)) ch = true;
      }
      break;
    }
    case "market": ch = marketTick(S, now) || ch; break;
    case "window": {
      const w = S.win; if (!w) break;
      if (w.ld) { ch = lastTick(S, now) || ch; break; }
      S.managers.forEach((m, i) => { if (w.done[i] || S.phase !== "window") return; if (isBot(S, i)) { if (!w.botAt) w.botAt = {}; if (!w.botAt[i]) { w.botAt[i] = now + 2000 + rng(S) * 6000; return; } if (now >= w.botAt[i]) { botWindow(S, i, now); ch = true; } } });
      if (S.phase === "window" && late(w.deadline)) { S.managers.forEach((m, i) => { if (!w.done[i]) w.done[i] = true; }); checkWinDone(S, now); ch = true; }
      break;
    }
  }
  return ch;
}
function marketTick(S, now) {
  const mk = S.mk; if (!mk) return false; let ch = false; const late = d => d && now >= d;
  if (mk.stage === "bench") {
    S.managers.forEach((m, i) => { if (mk.stage !== "bench" || mk.benchDone[i]) return; if (isBot(S, i)) { const ids = mk.bench[i].filter(id => { const p = pl(S, id); return p.age >= 30 || rng(S) < 0.4; }); benchSell(S, i, ids, now); ch = true; } else if (late(mk.deadline)) { benchSell(S, i, mk.bench[i].filter(id => pl(S, id).age >= 31), now); ch = true; } });
  } else if (mk.stage === "pos") {
    const c = mk.chooser;
    S.managers.forEach((m, i) => { if (!isBot(S, i)) return; if (hasCor(S, i, "aporte")) ch = mkCard(S, i, "aporte", null, now) || ch; if (hasCor(S, i, "imposto") && mk.round > 1) { const t = richest(S, i); if (t != null) ch = mkCard(S, i, "imposto", t, now) || ch; } if (hasCor(S, i, "troca") && mk.left.length <= 5) { const k = m.pres.findIndex(x => { if (x.st || x.uni || PRES[x.k].t !== "mkt") return false; try { return !cumpriu(x.k, cardCtx(S, i, x)); } catch (e) { return false; } }); if (k >= 0) ch = mkCard(S, i, "troca", k, now) || ch; } });
    if (isBot(S, c) ? now > mk.deadline - (TIMER.pos * 1000 * 0.85) || late(mk.deadline) : late(mk.deadline)) { choosePos(S, botPos(S, c), now); return true; }
    S.managers.forEach((m, i) => { if (isBot(S, i) && hasCor(S, i, "bloq") && rng(S) < 0.004) { const t = richest(S, i); if (t != null) ch = mkCard(S, i, "bloq", t, now) || ch; } });
  } else if (mk.stage === "sell") {
    const i = mk.sellTurn; if (i != null && ((isBot(S, i) && now >= (mk.botAt || 0)) || late(mk.deadline))) { botSell(S, i, now); if (late(mk.deadline) && !isBot(S, i)) addLog(S, `Tempo esgotado: o jogo decidiu por ${S.managers[i].name}.`); ch = true; }
  } else if (mk.stage === "cat") {
    S.managers.forEach((m, i) => { if (mk.stage !== "cat" || mk.cats[i] !== undefined || mk.blocked[i] != null) return; if (isBot(S, i)) { botCat(S, i, now); ch = true; } else if (late(mk.deadline)) { botCat(S, i, now); ch = true; } });
  } else if (mk.stage === "pick") {
    S.managers.forEach((m, i) => { if (mk.stage !== "pick" || mk.picks[i] != null || mk.blocked[i] != null) return; if (isBot(S, i)) { botPick(S, i, now); ch = true; } else if (late(mk.deadline)) { botPick(S, i, now); ch = true; } });
  } else if (mk.stage === "auction") ch = auctionTick(S, now);
  else if (mk.stage === "sorteio") { const d = mk.drw; if (d && now >= d.at) { buy(S, d.w, findOpt(S, d.pid), d.price, "auc"); d.who.filter(i => i !== d.w).forEach(i => mk.lost[i] = mk.lost[i] || "chance"); (mk.res.draws = mk.res.draws || []).push({ pid: d.pid, who: d.who, w: d.w }); addLog(S, `Sorteio: ${pl(S, d.pid).n} vai pro ${S.managers[d.w].team}.`, "auc"); mk.drw = null; nextAuction(S, now); ch = true; } }
  else if (mk.stage === "repick") {
    S.managers.forEach((m, i) => { const rp = mk.rp; if (!rp || !rp.who.includes(i) || rp.picks[i] !== undefined) return; if (isBot(S, i)) { const best = rp.left.map(pid => findOpt(S, pid)).filter(o => o.price <= m.money * 0.6 && podeOp(S, i, o) && (mk.lost[i] !== "chance" || hasCor(S, i, "chance"))).sort((a, b) => pl(S, b.pid).o - pl(S, a.pid).o)[0]; mkRepick(S, i, best ? best.pid : null, now); ch = true; } else if (late(mk.deadline)) { mkRepick(S, i, null, now); ch = true; } });
  } else if (mk.stage === "result") { if (late(mk.deadline)) { nextRound(S, now); ch = true; } }
  return ch;
}
function auctionTick(S, now) {
  const mk = S.mk, a = mk.auc; if (!a) return false;
  if (now >= a.deadline) { endAuction(S, now); return true; }
  let ch = false;
  if (now - (a.botAt || 0) > 1400) {
    a.botAt = now;
    for (const i of a.who) {
      if (!isBot(S, i) || a.out[i] || a.lead === i) continue; if (S.managers[i].pres.some(c => c.k === "semLeilao" && !c.st)) { mkPass(S, i, now); ch = true; if (!S.mk.auc) break; continue; }
      const cap = Math.min(S.managers[i].money, r05(a.base * (1.15 + rng(S) * 0.25)));
      const nxt = (a.lead == null ? a.base : a.bid) + a.step;
      if (nxt <= cap && rng(S) < 0.75) { mkBid(S, i, nxt, now); ch = true; break; } else if (nxt > cap) { mkPass(S, i, now); ch = true; if (!S.mk.auc) break; }
    }
    S.managers.forEach((m, i) => { if (S.mk.auc && isBot(S, i) && !a.who.includes(i) && hasCor(S, i, "infl") && rng(S) < 0.05) ch = mkInfl(S, i) || ch; });
  }
  return ch;
}
// ---- cabeça dos bots ----
function richest(S, mi) { let b = null, bv = -1; S.managers.forEach((m, i) => { if (i !== mi && m.money > bv && !(S.mk.blocked || {})[i]) { bv = m.money; b = i; } }); return b; }
function roundsLeft(S) { return S.mk ? S.mk.left.length + 1 : 1; }
function botPos(S, mi) { const m = S.managers[mi], { xi } = bestXI(S, m.club); let best = null, bv = 1e9; S.mk.left.forEach(pos => { const id = xi[slotOf(pos)]; const o = id ? pl(S, id).o : 30; if (o < bv) { bv = o; best = pos; } }); return best || S.mk.left[0]; }
function botBest(S, mi, opts, sold) {
  const mk = S.mk, m = S.managers[mi], st = starterAt(S, mi, mk.pos), sp = st ? pl(S, st) : null;
  const cur = sp ? sp.o : 50, cash = m.money + (sold && sp ? sellPrice(S, sp) : 0), budget = Math.max(cash * 0.6, cash * 2.4 / roundsLeft(S));
  const ok = [];
  opts.forEach(o => { const p = pl(S, o.pid); const gain = p.o - cur; if (!podeOp(S, mi, o) || o.price > cash || o.price > budget * 1.15) return; const marks = cardMarks(S, mi, o); const v = gain * 2 - o.price / Math.max(10, mk.B) * 6 + (p.age <= 21 ? (p.pot - p.o) / 5 : 0) + marks.filter(x => x.good).length * 5 - marks.filter(x => !x.good).length * 6 + rng(S) * 4; const util = marks.some(x => x.good) && !marks.some(x => !x.good) && o.price <= cash * 0.3 && gain >= -8; if ((gain >= (sold ? 1 : 2) && v > 0) || util) ok.push([o, Math.max(v, util ? 7 : 0)]); });
  if (!ok.length) return null;
  // não vai sempre no melhor: sorteia entre os bons, com peso pela vontade
  ok.sort((a, b) => b[1] - a[1]); const top = ok.slice(0, 4);
  return wpick(S, top, x => Math.max(0.5, x[1]))[0];
}
function botSell(S, mi, now) {
  const mk = S.mk, st = starterAt(S, mi, mk.pos); if (!st) return mkSell(S, mi, false, false, now);
  const p = pl(S, st), b = botBest(S, mi, mk.opts, true); const forced = mk.forced[mi] != null;
  const tem = k => S.managers[mi].pres.some(c => c.k === k && !c.st), quer = (tem("vende1") || tem("vende3") || tem("vendeCaro") || (tem("vendeVet") && p.age >= 29)) && !!b && pl(S, b.pid).o >= p.o - 1;
  const v = forced || (quer && !(S.uni === "capitao" && st === captainOf(S, mi))) || (!tem("fiel") && !(tem("mantem") && xiStats(S, S.managers[mi].club).ps.filter(q => (mk.xi0[mi] || []).includes(q.id)).length <= 5) && !!b && pl(S, b.pid).o >= p.o + 1 && (p.age >= 29 || rng(S) < 0.6) && !(S.uni === "capitao" && st === captainOf(S, mi)));
  if (!v && hasCor(S, mi, "forcada") && rng(S) < 0.1) { const t = richest(S, mi); if (t != null) mkCard(S, mi, "forcada", t, now); }
  if (!mkSell(S, mi, v, v && hasCor(S, mi, "valor"), now)) mkSell(S, mi, !v, false, now) || (mk.sell[mi] = false, nextSeller(S, now));
}
function botCat(S, mi, now) {
  const mk = S.mk, sold = !!mk.sell[mi], b = botBest(S, mi, mk.opts, false) || (sold ? mk.opts.filter(o => o.price <= S.managers[mi].money && podeOp(S, mi, o)).sort((x, y) => pl(S, y.pid).o - pl(S, x.pid).o)[0] : null);
  mkCat(S, mi, b ? b.cat : null, now);
}
function botPick(S, mi, now) {
  const mk = S.mk, m = S.managers[mi], opts = optsFor(S, mi), sold = !!mk.sell[mi];
  let b = botBest(S, mi, opts, false);
  if (!b && (sold || mk.style === "cat")) { const aff = opts.filter(o => o.price <= m.money && podeOp(S, mi, o)).sort((x, y) => pl(S, y.pid).o - pl(S, x.pid).o).slice(0, 3); b = aff.length ? pick(S, aff) : null; }
  const i = b ? opts.indexOf(b) : -1; const fl = {};
  if (i >= 0 && hasCor(S, mi, "semd") && b.shelf === 1 && rng(S) < 0.5) fl.semd = true;
  if (i >= 0 && hasCor(S, mi, "desc") && b.price > m.money * 0.25) fl.desc = true;
  mkPick(S, mi, i, fl, now);
}
function botWindow(S, mi, now) {
  const w = S.win, m = S.managers[mi]; let best = null, bv = 2;
  w.pool.forEach(o => { if (o.price > m.money * 0.8) return; const p = pl(S, o.pid); const st = starterAt(S, mi, o.pos === "ZAG" ? "ZAG2" : o.pos); const cur = st ? pl(S, st).o : 50; const g = p.o - cur; if (g > bv) { bv = g; best = o; } });
  if (best && w.buys[mi].length < w.max) { if (!winBuy(S, mi, best.pid, rng(S) < 0.5, now)) winDone(S, mi, now); else if (rng(S) < 0.5) winDone(S, mi, now); else w.botAt[mi] = now + 3000; }
  else winDone(S, mi, now);
}

/* ==== DRAFT: modo draft com campeonato (Brasileirão ou Champions) ==== */
// Todos os jogadores da competição ficam disponíveis. Draft em cobra (ida e volta), 18 jogadores
// (11 titulares + 7 reservas) e um técnico por time; depois pontos corridos ou grupos, e mata-mata.
const DM_POOLS = {
  BRA1: { n: "Brasileirão", sub: "Série A", lg: "BRA1" },
  UCL: { n: "Champions League", sub: "2026/27", clubs: [583, 27, 418, 31, 46, 281, 11, 131, 13, 16, 12, 336, 405, 720, 985, 2282, 150, 383, 234, 1082, 501, 6195, 23826, 1050, 36, 660, 141, 62, 540, 79, 2441, 413, 1047, 826, 239, 63993] }
};
// técnicos: [nome, clube (id no banco), país]. Brasileirão: técnicos confirmados para 2027; Champions: início da fase de liga 2026/27
// técnicos: [nome, clube (id no banco = id do Transfermarkt), país, foto]. Técnico principal de cada clube no Transfermarkt em 23/12/2026
// (Flamengo e São Paulo já com os confirmados para 2027: Joaquín Papa e Rafael Guanaes)
const DM_COACH = {
  BRA1: [["Clarence Seedorf", 199, "Holanda", "32998-1794052815.jpg"], ["Renato Gaúcho", 210, "Brasil", "4728-1731016916.jpg"], ["Cuca", 221, "Brasil", "4732-1756394612.jpg"], ["Eduardo Domínguez", 330, "Argentina", "42453-1739830365.jpg"], ["Paulo Pezzolano", 537, "Uruguai", "50425-1758796176.jpg"], ["Rafael Guanaes", 585, "Brasil", "65455-1674928354.jpg"], ["Artur Jorge", 609, "Portugal", "24055-1762261521.jpg"], ["Joaquín Papa", 614, "Uruguai", "112209-1785978058.jpg"], ["Odair Hellmann", 679, "Brasil", "41640-1593786299.jpg"], ["Guila Bossle", 776, "Brasil", "124852-1769213634.png"], ["Pedro Emanuel", 978, "Portugal", "14217-1489051114.jpg"], ["Abel Ferreira", 1023, "Portugal", "23009-1765225207.jpg"], ["Rafael Lacerda", 2125, "Brasil", "83174-1705675705.jpg"], ["Marcão", 2462, "Brasil", "38610-1610006043.jpg"], ["Mozart", 3876, "Brasil", "82979-1717543703.jpg"], ["Jair Ventura", 6600, "Brasil", "22198-1662690190.jpeg"], ["Vagner Mancini", 8793, "Brasil", "5667-1499239587.jpg"], ["Rogério Ceni", 10010, "Brasil", "50290-1499162635.jpg"], ["Eduardo Baptista", 10997, "Brasil", "34959-1493989448.jpg"], ["Vinícius Bergantin", 17776, "Brasil", "82173-1754005937.jpg"]],
  UCL: [["Luis Enrique", 583, "Espanha", "6499-1746692948.jpg"], ["Vincent Kompany", 27, "Bélgica", "69681-1757939467.jpg"], ["José Mourinho", 418, "Portugal", "781-1717168225.jpg"], ["Andoni Iraola", 31, "Espanha", "60677-1737451260.jpg"], ["Cristian Chivu", 46, "Romênia", "56780-1626163546.jpg"], ["Enzo Maresca", 281, "Itália", "53749-1717428745.jpg"], ["Mikel Arteta", 11, "Espanha", "47620-1758796375.jpg"], ["Hansi Flick", 131, "Alemanha", "67-1730118788.jpg"], ["Diego Simeone", 13, "Argentina", "2868-1666861792.jpg"], ["Niko Kovač", 16, "Croácia", "10463-1790592795.jpg"], ["Gian Piero Gasperini", 12, "Itália", "3436-1663862210.jpg"], ["Paulo Fonseca", 336, "Portugal", "19944-1502877907.jpg"], ["Unai Emery", 405, "Espanha", "5075-1696964165.jpg"], ["Francesco Farioli", 720, "Itália", "73923-1772616892.jpg"], ["Mauricio Pochettino", 985, "Argentina", "9044-1780912040.jpg"], ["Ivan Leko", 2282, "Croácia", "34157-1674833197.jpg"], ["Manuel Pellegrini", 150, "Chile", "1558-1762430406.jpg"], ["Peter Bosz", 383, "Holanda", "1269-1502447980.jpg"], ["Sipke Hulshoff", 234, "Holanda", "45237-1704540093.jpg"], ["Davide Ancelotti", 1082, "Itália", "47370-1766180304.jpg"], ["Kjetil Knutsen", 501, "Noruega", "22987-1603281352.jpg"], ["Massimiliano Allegri", 6195, "Itália", "7671-1663973141.jpg"], ["Martín Demichelis", 23826, "Argentina", "70585-1788868938.jpg"], ["Iñigo Pérez", 1050, "Espanha", "107085-1795561871.jpg"], ["Emre Belözoğlu", 36, "Turquia", "82796-1757670593.jpg"], ["Arda Turan", 660, "Turquia", "115059-1755368878.png"], ["Okan Buruk", 141, "Turquia", "23531-1660089259.png"], ["Jindřich Trpišovský", 62, "Rep. Tcheca", "29521-1566372426.jpg"], ["Yaya Touré", 540, "Costa do Marfim", "89315-1699009768.jpg"], ["Sebastian Hoeneß", 79, "Alemanha", "20940-1723706842.jpg"], ["Marko Nikolić", 2441, "Sérvia", "8142-1754430184.png"], ["Dietmar Kühbauer", 413, "Áustria", "8364-1726595998.jpg"], ["Cesc Fàbregas", 1047, "Espanha", "117406-1699867535.jpg"], ["Didier Digard", 826, "França", "92937-1675679296.jpg"], ["Bjarte Lunde Aarsheim", 239, "Noruega", "32421-1711127117.jpg"], ["Valdas Dambrauskas", 63993, "Lituânia", "19743-1788947537.png"]]
};
// Sabah FK (Azerbaijão): o banco não tem a liga azeri, então o elenco entra só no draft da Champions.
// Elenco e fotos do Transfermarkt (23/12/2026); over e potencial estimados pelo valor de mercado e pela idade,
// com a mesma conta usada para quem não está no EA FC (ligas médias da Europa)
const DM_XCLUB = [63993, "Sabah FK", ["#021FAD", "#FFFFFF"]];
const DM_XRAW = [[240178, "Stas Pokatilov", "GOL", 34, "Cazaquistão", 70, 70, 0.6, "d", "240178-1788946458.png"], [1203719, "Ravan Mirzammadov", "GOL", 21, "Azerbaijão", 59, 68, 0.15, "d", "1203719-1786983607.png"], [669155, "Amin Ramazanov", "GOL", 23, "Azerbaijão", 58, 63, 0.075, "d", "669155-1788946400.png"], [780990, "Steve Solvet", "ZAG", 30, "Guadalupe", 70, 70, 1.0, "d", "780990-1788946555.png"], [965990, "Aden McCarthy", "ZAG", 23, "África do Sul", 65, 70, 0.8, "e", "965990-1788946646.png"], [481981, "Rahman Dashdamirov", "ZAG", 27, "Azerbaijão", 67, 68, 0.6, "e", "481981-1745500164.png"], [796739, "Júnior Almeida", "ZAG", 26, "Brasil", 64, 66, 0.3, "e", "796739-1788946718.png"], [361575, "Tymoteusz Puchacz", "LE", 27, "Polônia", 71, 72, 3.0, "e", "361575-1788946511.png"], [327863, "Akim Zedadka", "LD", 31, "Argélia", 70, 70, 0.75, "d", "327863-1788946598.png"], [393249, "Tellur Mütallimov", "LD", 31, "Azerbaijão", 66, 66, 0.2, "d", "393249-1745500115.png"], [494851, "Ivan Lepinjica", "VOL", 27, "Croácia", 71, 72, 3.0, "e", "494851-1745500187.png"], [837432, "Umarali Rakhmonaliev", "VOL", 23, "Uzbequistão", 67, 72, 1.5, "d", "837432-1745500238.png"], [650104, "Zinédine Ould Khaled", "VOL", 26, "França", 64, 66, 0.25, "d", "650104-1788946964.png"], [489212, "Rodrigo Fernandes", "VOL", 25, "Portugal", 62, 65, 0.15, "e", "489212-1788947052.png"], [906774, "Du Queiroz", "MC", 26, "Brasil", 69, 71, 1.7, "d", "906774-1788946838.png"], [332242, "Aleksey Isayev", "MC", 31, "Azerbaijão", 70, 70, 0.9, "d", "332242-1788946909.png"], [654118, "Abdulakh Khaybulayev", "MC", 25, "Azerbaijão", 65, 68, 0.6, "a", "654118-1745500342.png"], [711727, "Rauf Rüstamli", "MC", 23, "Azerbaijão", 61, 66, 0.225, "d", "711727-1788947002.png"], [1239794, "Christian Nwachukwu", "PE", 20, "Nigéria", 63, 74, 0.8, "d", "1239794-1727615476.png"], [152634, "Joy-Lance Mickels", "PE", 32, "Ruanda", 70, 70, 0.8, "a", "152634-1745500428.png"], [895891, "Khayal Aliyev", "PE", 22, "Azerbaijão", 64, 71, 0.75, "a", "895891-1788947103.png"], [190268, "Veljko Simic", "PE", 31, "Sérvia", 69, 69, 0.7, "d", "190268-1788947160.png"], [1035659, "Younes Lachaab", "PE", 21, "França", 59, 68, 0.15, "d", "1035659-1788947393.png"], [530414, "Kaheem Parris", "PD", 26, "Jamaica", 68, 70, 1.0, "e", "530414-1745500450.png"], [778540, "Xander Severina", "PD", 25, "Curaçao", 65, 68, 0.6, "e", "778540-1788947223.png"], [927714, "Carlos Eduardo", "ATA", 24, "Brasil", 65, 69, 0.6, "e", "927714-1788947656.png"], [744641, "Orphé Mbina", "ATA", 26, "Gabão", 65, 67, 0.4, "d", "744641-1788947346.png"]];
const DM_XP = {};
function dmEnsureX() {
  if (W.C[DM_XCLUB[0]] && DM_XP[DM_XRAW[0][0]]) return;
  const [cid, name, col] = DM_XCLUB; W.C[cid] = W.C[cid] || { id: cid, name, lg: "AZ1", col, short: shortName(name), x: 1 };
  DM_XRAW.forEach(([id, n, pos, age, nat, o, pot, v, foot, img]) => { DM_XP[id] = { id, n, c: cid, pos, age, nat, o, pot, v, fc: 0, foot, img, tt: null }; });
  W.byClub[cid] = DM_XRAW.map(r => r[0]);
}
function dmP(id) { return W.P[id] || DM_XP[id] || null; }
const dmHide = S => S.settings.dhide !== false && S.phase === "dmdraft";
const DM_SQUAD = 18, DM_TIMES = [30, 45, 60, 90];
const DM_NEED = { GOL: 2, LD: 2, ZAG: 3, LE: 2, VOL: 2, MC: 2, MEI: 2, PE: 1, PD: 1, ATA: 1 };
function dmClubs(pool) { const P0 = DM_POOLS[pool] || DM_POOLS.BRA1; if (pool === "UCL") dmEnsureX(); return P0.clubs ? P0.clubs.filter(c => W.C[c]) : (W.byLeague[P0.lg] || []).slice(); }
function dmFindClub(name, pool) {
  if (typeof name === "number") return W.C[name] ? name : null;
  const n = String(name).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const all = Object.values(W.C).filter(c => ["BRA1", "BRA2"].includes(c.lg)), nn = c => c.name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const hit = all.find(c => nn(c) === n) || all.find(c => nn(c).includes(n)) || all.find(c => n.includes(nn(c).split(" ").slice(-1)[0]));
  return hit ? hit.id : null;
}
const DM_C = {}; // cache por pool: { players: [ids], coaches: [{i, n, c, nat, r}] }
function dmData(pool) {
  if (DM_C[pool]) return DM_C[pool];
  if (pool === "UCL") dmEnsureX();
  const clubs = dmClubs(pool), ids = []; clubs.forEach(c => (W.byClub[c] || []).forEach(id => { if (dmP(id)) ids.push(id); }));
  ids.sort((a, b) => dmP(b).o - dmP(a).o || dmP(b).pot - dmP(a).pot);
  const lvl = cid => { const os = (W.byClub[cid] || []).map(id => dmP(id).o).sort((a, b) => b - a).slice(0, 14); return os.length ? os.reduce((s, x) => s + x, 0) / os.length : 70; };
  const coaches = (DM_COACH[pool] || []).map(([n, c, nat, img], i) => ({ i, n, c: W.C[c] ? c : null, cn: W.C[c] ? W.C[c].name : "", nat, img, L: W.C[c] ? lvl(c) : 60 }));
  const byL = coaches.slice().sort((a, b) => b.L - a.L); byL.forEach((c, k) => { c.r = 5 - Math.min(4, Math.floor(k / Math.max(1, coaches.length / 5))); });
  return (DM_C[pool] = { players: ids, coaches, clubs });
}
function dmIsOn(S) { return S.settings.mode === "draft"; }
function dmSeq(S, round) { const o = S.dm.order; return round % 2 === 0 ? o : o.slice().reverse(); }
function dmPicker(S) { const d = S.dm; return d.done ? -1 : dmSeq(S, d.round)[d.idx]; }
function dmTeam(S, mi) { return S.dm.teams[mi]; }
function dmTaken(S) { const t = new Set(); S.dm.teams.forEach(T => T.ids.forEach(id => t.add(id))); return t; }
function dmCoachTaken(S) { return new Set(S.dm.teams.map(T => T.coach).filter(x => x != null)); }
function dmPicksLeft(T) { return DM_SQUAD - T.ids.length + (T.coach == null ? 1 : 0); }
function dmGKs(T) { return T.ids.filter(id => dmP(id).pos === "GOL").length; }
// o que esse time ainda pode escolher agora
function dmCanPick(S, mi, kind, id) {
  const T = dmTeam(S, mi), left = dmPicksLeft(T);
  if (kind === "c") { if (T.coach != null) return false; const co = dmData(S.dm.pool).coaches[id]; return !!co && !dmCoachTaken(S).has(id); }
  const p = dmP(id); if (!p || !dmAllowed(S).has(id) || dmTaken(S).has(id) || T.ids.length >= DM_SQUAD) return false;
  if (T.coach == null && left <= 1) return false; // última escolha tem que ser o técnico
  const pLeft = DM_SQUAD - T.ids.length;
  if (dmGKs(T) === 0 && pLeft <= 1 && p.pos !== "GOL") return false; // precisa de pelo menos 1 goleiro
  return true;
}
function dmStart(S, now) {
  const st = S.settings, pool = DM_POOLS[st.dpool] ? st.dpool : "BRA1", D = dmData(pool);
  const order = shuffle(S, S.managers.map((m, i) => i));
  S.dm = { pool, order, round: 0, idx: 0, n: 0, picks: [], teams: S.managers.map(m => ({ ids: [], coach: null, fav: [], tac: { f: "433", st: "eq", xi: null } })), allowed: null, deadline: 0, botAt: 0, done: false };
  Object.defineProperty(S.dm, "allowed", { value: new Set(D.players), enumerable: false, writable: true });
  S.managers.forEach(m => { m.club = null; m.team = (m.dmName || m.name) + " FC"; });
  S.phase = "dmdraft"; S.season = null;
  addLog(S, `Draft da ${DM_POOLS[pool].n}: ${D.players.length} jogadores e ${D.coaches.length} técnicos disponíveis.`, "big");
  addLog(S, `Ordem do draft: ${order.map(i => S.managers[i].name).join(", ")}.`);
  dmArm(S, now);
}
function dmAllowed(S) { if (!S.dm.allowed || !(S.dm.allowed instanceof Set)) Object.defineProperty(S.dm, "allowed", { value: new Set(dmData(S.dm.pool).players), enumerable: false, writable: true }); return S.dm.allowed; }
function dmArm(S, now) { const d = S.dm, t = S.settings.dtime || 45; d.deadline = now + t * 1000; d.botAt = now + 900 + Math.floor(rng(S) * 1400); }
function dmPick(S, mi, kind, id, now, how) {
  const d = S.dm; dmAllowed(S); if (!d || d.done || dmPicker(S) !== mi || !dmCanPick(S, mi, kind, id)) return false;
  const T = dmTeam(S, mi), m = S.managers[mi]; d.n++;
  if (kind === "c") { T.coach = id; const co = dmData(d.pool).coaches[id]; d.picks.push({ n: d.n, mi, c: id, r: d.round, how }); addLog(S, `Pick ${d.n}: ${m.team} escolhe o técnico ${co.n}.`); }
  else { T.ids.push(id); d.picks.push({ n: d.n, mi, p: id, r: d.round, how }); addLog(S, `Pick ${d.n}: ${m.team} escolhe ${dmP(id).n}.`); }
  T.fav = T.fav.filter(x => x !== (kind === "c" ? "c" + id : id));
  dmNext(S, now); return true;
}
function dmNext(S, now) {
  const d = S.dm, n = d.order.length;
  if (d.teams.every(T => dmPicksLeft(T) <= 0)) { d.done = true; dmToPrep(S, now); return; }
  for (let g = 0; g < n * 40; g++) { d.idx++; if (d.idx >= n) { d.idx = 0; d.round++; } if (dmPicksLeft(dmTeam(S, dmPicker(S))) > 0) break; }
  dmArm(S, now);
}
// escolha automática: 1º a lista de favoritos, depois a melhor opção para o que falta no elenco
function dmAuto(S, mi) {
  const T = dmTeam(S, mi), D = dmData(S.dm.pool), taken = dmTaken(S), ct = dmCoachTaken(S);
  for (const f of T.fav) { if (typeof f === "string" && f[0] === "c") { const ci = +f.slice(1); if (dmCanPick(S, mi, "c", ci)) return ["c", ci]; } else if (dmCanPick(S, mi, "p", f)) return ["p", f]; }
  const left = dmPicksLeft(T), isBotM = isBot(S, mi);
  const coachFree = D.coaches.filter(c => !ct.has(c.i)).sort((a, b) => b.r - a.r);
  if (T.coach == null && coachFree.length && (left <= 1 || (coachFree[0].r >= 4 && S.dm.round >= 2 && rng(S) < (isBotM ? 0.35 : 0.2)) || (S.dm.round >= 8 && rng(S) < 0.4))) return ["c", coachFree[0].i];
  const cnt = {}; T.ids.forEach(id => { const p = dmP(id).pos; cnt[p] = (cnt[p] || 0) + 1; });
  let best = null, bv = -1e9;
  D.players.forEach(id => { if (taken.has(id) || !dmCanPick(S, mi, "p", id)) return; const p = dmP(id), need = (DM_NEED[p.pos] || 1) - (cnt[p.pos] || 0); let v = p.o + (need > 0 ? 3 + need : -7 * (1 - need)) + (p.pot - p.o) * 0.08; if (p.pos === "GOL" && (cnt.GOL || 0) >= 2) v -= 30; if (isBotM) v += rng(S) * 3; if (v > bv) { bv = v; best = id; } });
  if (best != null) return ["p", best];
  if (T.coach == null && coachFree.length) return ["c", coachFree[0].i];
  return null;
}
function dmTick(S, now) {
  const d = S.dm; if (!d || d.done) return false; const mi = dmPicker(S); if (mi < 0) return false;
  if ((isBot(S, mi) && now >= d.botAt) || now >= d.deadline) { const ch = dmAuto(S, mi); if (ch) return dmPick(S, mi, ch[0], ch[1], now, now >= d.deadline && !isBot(S, mi) ? "auto" : null); d.n++; dmNext(S, now); return true; }
  return false;
}
function dmFav(S, mi, list) {
  const T = dmTeam(S, mi); if (!T || !Array.isArray(list)) return false; const D = dmData(S.dm.pool); dmAllowed(S);
  T.fav = list.slice(0, 40).map(x => typeof x === "string" && /^c\d+$/.test(x) && D.coaches[+x.slice(1)] ? x : +x).filter(x => typeof x === "string" || S.dm.allowed.has(x)).filter((x, i, a) => a.indexOf(x) === i);
  return true;
}
/* ---- escalação: formação, estilo e titulares ---- */
function dmXI(S, mi) {
  const T = dmTeam(S, mi), t = T.tac, slots = FORM[t.f] || POS11, ps = T.ids.map(id => dmP(id)).filter(Boolean);
  const used = new Set(), xi = new Array(11).fill(null);
  (t.xi || []).forEach((id, k) => { if (id != null && k < 11 && T.ids.includes(id) && !used.has(id)) { xi[k] = id; used.add(id); } });
  const pairs = []; slots.forEach((slot, si) => { if (xi[si]) return; ps.forEach(p => { if (!used.has(p.id)) pairs.push([fitOvr(p, slot) + (p.pos === slot ? 0.5 : 0), si, p.id]); }); });
  pairs.sort((a, b) => b[0] - a[0]); pairs.forEach(([v, si, id]) => { if (xi[si] || used.has(id)) return; xi[si] = id; used.add(id); });
  const bench = ps.filter(p => !used.has(p.id)).sort((a, b) => b.o - a.o).map(p => p.id);
  return { xi, bench, slots };
}
function dmCoach(S, mi) { const T = dmTeam(S, mi); return T.coach != null ? dmData(S.dm.pool).coaches[T.coach] : null; }
function dmStr(S, mi) {
  const { xi, bench, slots } = dmXI(S, mi); let s = 0; xi.forEach((id, i) => { s += id ? fitOvr(dmP(id), slots[i]) : 40; });
  const xa = s / 11, b = bench.slice(0, 7).map(id => dmP(id).o), ba = b.length ? b.reduce((x, y) => x + y, 0) / b.length : xa - 12;
  const co = dmCoach(S, mi); return xa * 0.9 + Math.min(ba, xa) * 0.1 + (co ? co.r * 0.35 : -1);
}
function dmTac(S, mi, v) {
  const T = dmTeam(S, mi); if (!T || !v) return false; const t = T.tac;
  if (v.f && FORM[v.f]) { t.f = v.f; t.xi = null; }
  if (v.st && STY[v.st]) t.st = v.st;
  if (v.xi !== undefined) t.xi = Array.isArray(v.xi) ? v.xi.slice(0, 11).map(x => T.ids.includes(+x) ? +x : null) : null;
  return true;
}
/* ---- campeonato ---- */
function dmToPrep(S, now) { S.phase = "dmprep"; S.ready = {}; S.deadline = now + 120000; addLog(S, "Draft encerrado! Hora de montar a escalação.", "big"); }
function dmGroups(n) { return n <= 8 ? 2 : n <= 12 ? 3 : 4; }
function dmStartSeason(S, now) {
  const n = S.managers.length, r = lrng(S.rs + 77), fmt = S.settings.dfmt === "grupos" && n >= 6 ? "grupos" : "liga";
  const ids = S.managers.map((m, i) => i);
  const se = S.dms = { fmt, stage: "league", rd: 0, rounds: [], groups: null, res: [], goals: {}, ko: null, champ: null };
  if (fmt === "liga") { se.groups = [ids]; se.rounds = roundRobin(ids, n <= 5, r).map(rd => rd.map(([h, a]) => [h, a, 0])); }
  else {
    const g = dmGroups(n), sorted = ids.slice().sort((a, b) => dmStr(S, b) - dmStr(S, a)), G = Array.from({ length: g }, () => []);
    sorted.forEach((mi, k) => { const row = Math.floor(k / g), col = row % 2 ? g - 1 - (k % g) : k % g; G[col].push(mi); }); // potes, como num sorteio
    se.groups = G.map(x => lshuffle(r, x));
    const per = G.map((grp, gi) => roundRobin(grp, true, r).map(rd => rd.map(([h, a]) => [h, a, gi])));
    const L = Math.max(...per.map(x => x.length)); for (let k = 0; k < L; k++) se.rounds.push([].concat(...per.map(x => x[k] || [])));
  }
  S.phase = "dmseason"; S.ready = {}; S.deadline = now + 60000;
  addLog(S, fmt === "liga" ? `Começa o campeonato: pontos corridos com ${n} times, depois mata-mata.` : `Começa o campeonato: ${se.groups.length} grupos, depois mata-mata.`, "big");
}
function dmTable(S, gi) {
  const se = S.dms, rows = {}; se.groups[gi].forEach(mi => { rows[mi] = [mi, 0, 0, 0, 0, 0, 0]; });
  se.res.filter(x => x.st === "L" && x.g === gi).forEach(x => { const H = rows[x.h], A = rows[x.a]; if (!H || !A) return; H[1]++; A[1]++; H[5] += x.gh; H[6] += x.ga; A[5] += x.ga; A[6] += x.gh; if (x.gh > x.ga) { H[2]++; A[4]++; } else if (x.gh < x.ga) { A[2]++; H[4]++; } else { H[3]++; A[3]++; } });
  return sortTable(Object.values(rows));
}
function dmLam(S, h, a, neutral, sty) {
  const sh = dmStr(S, h), sa = dmStr(S, a), d = sh - sa, home = neutral ? 0 : 0.12;
  const th = (sty && sty.h) || dmTeam(S, h).tac.st, ta = (sty && sty.a) || dmTeam(S, a).tac.st, Sh = STY[th] || STY.eq, Sa = STY[ta] || STY.eq, Fh = formFx(dmTeam(S, h).tac), Fa = formFx(dmTeam(S, a).tac);
  const bh = STY_BEATS[th] === ta ? 0.07 : 0, ba = STY_BEATS[ta] === th ? 0.07 : 0;
  return [clamp(1.3 * Math.exp(0.085 * d / 2 + home + Sh[1] - Sa[2] + bh + Fh[0] - Fa[1]), 0.15, 5.5), clamp(1.3 * Math.exp(-0.085 * d / 2 - (neutral ? 0 : 0.06) + Sa[1] - Sh[2] + ba + Fa[0] - Fh[1]), 0.15, 5.5)];
}
function dmScorers(S, mi, n) { const { xi, slots } = dmXI(S, mi), out = []; for (let k = 0; k < n; k++) { const c = xi.map((id, i) => [id, id ? (GW[slots[i]] || 0.5) * Math.exp((dmP(id).o - 75) * 0.05) : 0]).filter(x => x[0]); if (!c.length) break; const id = wpick(S, c, x => x[1])[0]; out.push(id); } return out; }
function dmRate(S, mi, gf, ga, scorers) {
  const se = S.dms, { xi, slots } = dmXI(S, mi); se.rat = se.rat || {};
  xi.forEach((id, k) => { if (!id) return; const p = dmP(id), pos = slots[k], g = scorers.filter(x => x === id).length, def = ["GOL", "ZAG", "LD", "LE"].includes(pos);
    let n = 6.2 + (p.o - 75) * 0.045 + (gf > ga ? 0.5 : gf < ga ? -0.35 : 0) + g * 1.1 + (def && ga === 0 ? 0.6 : 0) - (def ? ga * 0.15 : 0) + (rng(S) - 0.5) * 1.2;
    n = clamp(n, 3, 10); const r = se.rat[id] || (se.rat[id] = [0, 0, mi, pos]); r[0] += n; r[1]++; r[2] = mi; r[3] = pos; });
}
function dmPlay(S, h, a, o) {
  o = o || {}; const [lh, la] = dmLam(S, h, a, o.neutral); let gh = poisson(S, lh), ga = poisson(S, la), et = false, p = null;
  if (o.ko && gh === ga) { et = true; gh += poisson(S, lh / 3); ga += poisson(S, la / 3); if (gh === ga) { const w = rng(S) < 0.5 + clamp(dmStr(S, h) - dmStr(S, a), -10, 10) * 0.01; p = w ? [rint(S, 3, 5), rint(S, 1, 4)] : [rint(S, 1, 4), rint(S, 3, 5)]; if (p[0] === p[1]) p[w ? 0 : 1]++; } }
  const r = { h, a, gh, ga, sh: dmScorers(S, h, gh), sa: dmScorers(S, a, ga) }; if (et) r.et = 1; if (p) r.p = p;
  r.sh.concat(r.sa).forEach(id => { S.dms.goals[id] = (S.dms.goals[id] || 0) + 1; });
  dmRate(S, h, gh, ga, r.sh); dmRate(S, a, ga, gh, r.sa);
  return r;
}
const dmWin = r => r.p ? (r.p[0] > r.p[1] ? r.h : r.a) : r.gh > r.ga ? r.h : r.a;
function dmKOStart(S) {
  const se = S.dms, n = S.managers.length; let q = [];
  if (se.fmt === "liga") { const t = dmTable(S, 0).map(r => r[0]), k = n >= 8 ? 8 : n >= 4 ? 4 : 2; q = t.slice(0, k); }
  else {
    const T = se.groups.map((g, gi) => dmTable(S, gi)), rank = rows => rows.filter(Boolean).sort((a, b) => pts(b) - pts(a) || (b[5] - b[6]) - (a[5] - a[6]) || b[5] - a[5]).map(r => r[0]);
    const firsts = rank(T.map(t => t[0])), seconds = rank(T.map(t => t[1])), thirds = rank(T.map(t => t[2]));
    q = firsts.concat(seconds); if (q.length === 6) q = q.concat(thirds.slice(0, 2)); if (q.length > 8) q = q.slice(0, 8); if (q.length === 3) q = q.slice(0, 2);
  }
  const k = q.length, pairs = []; for (let i = 0; i < k / 2; i++) pairs.push([q[i], q[k - 1 - i]]);
  se.stage = "ko"; se.ko = { rounds: [pairs], res: [] };
  addLog(S, `Mata-mata: ${k === 8 ? "quartas de final" : k === 4 ? "semifinais" : "final"}!`, "big");
}
// craque do campeonato e seleção do torneio pelas notas (mínimo de metade dos jogos do time)
function dmAwards(S) {
  const se = S.dms; if (!se || !se.rat) return null; const games = {}; se.res.forEach(r => { games[r.h] = (games[r.h] || 0) + 1; games[r.a] = (games[r.a] || 0) + 1; });
  const L = Object.entries(se.rat).map(([id, [sum, n, mi, pos]]) => ({ id: +id, avg: sum / n, n, mi, pos, g: se.goals[id] || 0 })).filter(x => x.n >= Math.max(1, Math.ceil((games[x.mi] || 1) / 2)));
  L.sort((a, b) => b.avg - a.avg || b.g - a.g);
  const craque = L.slice().sort((a, b) => (b.avg + b.g * 0.08) - (a.avg + a.g * 0.08))[0] || null;
  const XI = ["GOL", "LD", "ZAG", "ZAG", "LE", "VOL", "MC", "MEI", "PE", "PD", "ATA"], used = new Set(), xi = XI.map(pos => { const c = L.find(x => !used.has(x.id) && x.pos === pos) || L.find(x => !used.has(x.id) && dmP(x.id).pos === pos); if (c) used.add(c.id); return c || null; });
  return { craque, xi, top: L.slice(0, 8) };
}
function dmRound(S, now) {
  const se = S.dms; if (!se || se.champ != null) return false;
  if (se.stage === "league") {
    const rd = se.rounds[se.rd]; if (!rd) { dmKOStart(S); return dmRound(S, now); }
    rd.forEach(([h, a, g]) => { const r = dmPlay(S, h, a); r.st = "L"; r.g = g; r.rd = se.rd; se.res.push(r); });
    se.rd++; addLog(S, `Rodada ${se.rd} de ${se.rounds.length} jogada.`);
    if (se.rd >= se.rounds.length) dmKOStart(S);
  } else {
    const K = se.ko, pairs = K.rounds[K.rounds.length - 1];
    if (pairs.length <= 2 && !se.live && !se.fast) { // semifinal e final: jogo ao vivo, com intervalo para mudar o estilo
      se.live = { st: "pre", games: pairs.map(([h, a], k) => ({ k, h, a, st: "pre", sty: {}, sh: [], sa: [] })), at: now + 45000 };
      S.ready = {}; S.deadline = null; addLog(S, `${pairs.length === 1 ? "A final" : "As semifinais"} vão ser ao vivo!`, "big"); return true;
    }
    if (se.live) return false;
    const res = pairs.map(([h, a]) => { const r = dmPlay(S, h, a, { ko: 1, neutral: 1 }); r.st = "K"; r.k = K.rounds.length - 1; return r; });
    dmKOAfter(S, now, res); return true;
  }
  S.ready = {}; S.deadline = now + 60000; return true;
}
function dmKOAfter(S, now, res) {
  const se = S.dms, K = se.ko; {
    K.res.push(res); se.res = se.res.concat(res);
    const win = res.map(dmWin);
    if (win.length === 1) { se.champ = win[0]; const m = S.managers[se.champ]; addLog(S, `🏆 ${m.team} (${m.name}) é campeão!`, "big"); S.phase = "dmend"; S.ready = {}; S.deadline = null; return true; }
    const nx = []; for (let i = 0; i < win.length; i += 2) nx.push([win[i], win[i + 1]]); K.rounds.push(nx);
  }
  S.ready = {}; S.deadline = now + 60000; return true;
}
const DM_LMS = 330, DM_MS = 550; // cada minuto do jogo ao vivo dura 0,55 s (0,33 s nas partidas salvas pela versão antiga)
function dmLamV(S, g) { // tática que está em campo agora, sem mexer na prancheta de ninguém
  const H = dmTeam(S, g.h), A = dmTeam(S, g.a), th = H.tac, ta = A.tac, tr = (t, f) => t.f === f ? t : Object.assign({}, t, { f, xi: null });
  H.tac = tr(th, g.tk.h.f); A.tac = tr(ta, g.tk.a.f); const r = dmLam(S, g.h, g.a, true, { h: g.tk.h.st, a: g.tk.a.st }); H.tac = th; A.tac = ta; return r;
}
function dmBlock(S, g) {
  trocas(S, g, k => isBot(S, g[k]), k => (k === "h" ? g.sh : g.sa).length);
  const L = dmLamV(S, g), half = g.b < 9 ? 1 : 2;
  ["h", "a"].forEach((k, i) => { const key = "s" + k, n = dmScorers(S, g[k], poisson(S, L[i] / 18)).map(id => [id, half, g.b * LB + 1 + Math.floor(rng(S) * LB)]); g[key] = g[key].concat(n.sort((x, y) => x[2] - y[2])); }); g.b++;
}
function dmIni(S, g) { const t = mi => { const x = dmTeam(S, mi).tac; return { st: x.st || "eq", f: FORM[x.f] ? x.f : "433" }; }; g.tk = { h: t(g.h), a: t(g.a) }; g.nx = {}; g.mv = {}; }
function dmVelho(S, g) { if (!g.tk && (g.st === "h1" || g.st === "ht")) { dmIni(S, g); g.b = 9; } }
function dmSecond(S, g, now) {
  while (g.b < 9) dmBlock(S, g); g.h1 = [g.sh.length, g.sa.length];
  ["h", "a"].forEach(k => { if (g.sty[k]) g.nx[k] = Object.assign({}, g.nx[k], { st: g.sty[k] }); });
  g.st = "h2"; g.t2 = now; g.endAt = now + 45 * (g.ms || DM_LMS) + 1200;
}
function dmRush(S, g, now) { if (g.st === "pre") { dmIni(S, g); g.b = 0; g.st = "h1"; } dmVelho(S, g); if (g.st === "h1" || g.st === "ht") dmSecond(S, g, now); if (g.st === "h2" && g.tk) while (g.b < 18) dmBlock(S, g); if (g.st !== "done") dmLiveEnd(S, g); }
function dmLiveKick(S, now) {
  const L = S.dms && S.dms.live; if (!L || L.st !== "pre") return false;
  L.st = "on"; L.games.forEach(g => { dmIni(S, g); g.b = 0; g.ms = DM_MS; g.st = "h1"; g.t0 = now; g.htAt = now + 45 * g.ms + 800; [g.h, g.a].forEach((mi, k) => { if (isBot(S, mi)) g.sty[k ? "a" : "h"] = pick(S, Object.keys(STY)); }); });
  return true;
}
function dmLiveEnd(S, g) { // fim dos 90': se empatar, prorrogação e pênaltis
  const gh = g.sh.length, ga = g.sa.length, r = { h: g.h, a: g.a, gh, ga, sh: g.sh.map(x => x[0]), sa: g.sa.map(x => x[0]), st: "K", k: S.dms.ko.rounds.length - 1, live: 1 };
  if (gh === ga) { const [lh, la] = g.tk ? dmLamV(S, g) : dmLam(S, g.h, g.a, true, g.sty), eh = poisson(S, lh / 3), ea = poisson(S, la / 3); r.et = 1; const xs = dmScorers(S, g.h, eh), xa = dmScorers(S, g.a, ea); r.sh = r.sh.concat(xs); r.sa = r.sa.concat(xa); r.gh += eh; r.ga += ea; g.sh = g.sh.concat(xs.map(id => [id, 3])); g.sa = g.sa.concat(xa.map(id => [id, 3]));
    if (r.gh === r.ga) { const w = rng(S) < 0.5 + clamp(dmStr(S, g.h) - dmStr(S, g.a), -10, 10) * 0.01; r.p = w ? [rint(S, 3, 5), rint(S, 1, 4)] : [rint(S, 1, 4), rint(S, 3, 5)]; if (r.p[0] === r.p[1]) r.p[w ? 0 : 1]++; } }
  r.sh.concat(r.sa).forEach(id => { S.dms.goals[id] = (S.dms.goals[id] || 0) + 1; });
  dmRate(S, g.h, r.gh, r.ga, r.sh); dmRate(S, g.a, r.ga, r.gh, r.sa);
  g.res = r; g.st = "done";
}
function dmLiveTick(S, now) {
  const L = S.dms && S.dms.live; if (!L) return false; let ch = false;
  if (L.st === "pre") { if (now >= L.at || S.managers.every((m, i) => isBot(S, i))) { dmLiveKick(S, now); ch = true; } return ch; }
  L.games.forEach(g => {
    dmVelho(S, g); const ms = g.ms || DM_LMS;
    if (g.st === "h1") { while (g.b < 9 && now >= g.t0 + g.b * LB * ms) { dmBlock(S, g); ch = true; } if (now >= g.htAt) { g.h1 = [g.sh.length, g.sa.length]; g.st = "ht"; g.htDl = now + 20000; ch = true; } }
    if (g.st === "ht" && (now >= g.htDl || ((g.sty.h2h || isBot(S, g.h)) && (g.sty.h2a || isBot(S, g.a))))) { dmSecond(S, g, now); ch = true; }
    if (g.st === "h2" && g.tk) while (g.b < 18 && now >= g.t2 + (g.b - 9) * LB * ms) { dmBlock(S, g); ch = true; }
    if (g.st === "h2" && now >= g.endAt) { dmLiveEnd(S, g); g.doneAt = now; ch = true; }
  });
  if (L.games.every(g => g.st === "done") && now >= Math.max(...L.games.map(g => g.doneAt || 0)) + 6000) { const res = L.games.map(g => g.res); S.dms.live = null; S.dms.lastLive = L; dmKOAfter(S, now, res); ch = true; }
  return ch;
}
function dmHtSty(S, mi, a) {
  const L = S.dms && S.dms.live; if (!L) return false; const g = L.games.find(x => x.h === mi || x.a === mi); if (!g) return false;
  dmVelho(S, g); const k = g.h === mi ? "h" : "a"; if (!liveMexe(g, k, a)) return false; if (g.st === "ht" && STY[a.st]) g.sty["h2" + k] = 1; return true;
}
function dmTickSeason(S, now) {
  if (S.phase === "dmseason" && S.dms && S.dms.live) return dmLiveTick(S, now);
  if (S.phase === "dmprep" || S.phase === "dmseason") {
    if (S.managers.every((m, i) => isBot(S, i))) { if (S.phase === "dmprep") dmStartSeason(S, now); else dmRound(S, now); return true; }
    if (S.deadline && now >= S.deadline) { if (S.phase === "dmprep") dmStartSeason(S, now); else dmRound(S, now); return true; }
  }
  return false;
}
function dmReady(S, mi, now) {
  if (!["dmprep", "dmseason"].includes(S.phase) || (S.dms && S.dms.live)) return false; S.ready[mi] = true;
  if (S.managers.every((m, i) => S.ready[i] || isBot(S, i))) { if (S.phase === "dmprep") dmStartSeason(S, now); else dmRound(S, now); }
  return true;
}
function dmAction(S, a, mi, adm, now) {
  switch (a.t) {
    case "dmpick": return S.phase === "dmdraft" && mi >= 0 && dmPick(S, mi, a.k === "c" ? "c" : "p", +a.id, now);
    case "dmfav": return S.dm && mi >= 0 && dmFav(S, mi, a.v);
    case "dmtac": return S.dm && mi >= 0 && ["dmdraft", "dmprep", "dmseason"].includes(S.phase) && dmTac(S, mi, a.v || {});
    case "dmready": return mi >= 0 && dmReady(S, mi, now);
    case "dmnext": if (!adm) return false; if (S.phase === "dmprep") { dmStartSeason(S, now); return true; } if (S.phase === "dmseason") return dmRound(S, now); if (S.phase === "dmdraft") { S.dm.deadline = now; return dmTick(S, now); } return false;
    case "dmsimall": if (!adm || S.phase !== "dmseason") return false; { S.dms.fast = 1; if (S.dms.live) { const L = S.dms.live; L.games.forEach(g => dmRush(S, g, now)); S.dms.live = null; S.dms.lastLive = L; dmKOAfter(S, now, L.games.map(g => g.res)); } let g = 0; while (S.phase === "dmseason" && g++ < 200) dmRound(S, now); return true; }
    case "dmkick": return S.phase === "dmseason" && mi >= 0 && dmLiveKick(S, now);
    case "dmht": return S.phase === "dmseason" && mi >= 0 && dmHtSty(S, mi, a);
  }
  return null;
}
/* ==== /DRAFT ==== */
// classificação final do draft (para o ranking entre amigos): campeão, vice, semifinalistas... e o resto pela tabela
function dmFinal(S) {
  const se = S.dms; if (!se || se.champ == null) return null;
  const tab = {}; (se.groups || []).forEach((g, gi) => dmTable(S, gi).forEach(r => { tab[r[0]] = r; }));
  const sc = mi => { const r = tab[mi]; return r ? pts(r) * 1000 + (r[5] - r[6]) * 10 + r[5] : 0; };
  const order = [se.champ], seen = new Set(order);
  const K = se.ko; if (K) for (let k = K.res.length - 1; k >= 0; k--) {
    const los = K.res[k].map(r => { const w = dmWin(r); return w === r.h ? r.a : r.h; }).filter(mi => !seen.has(mi)).sort((a, b) => sc(b) - sc(a));
    los.forEach(mi => { order.push(mi); seen.add(mi); });
  }
  S.managers.map((m, i) => i).filter(i => !seen.has(i)).sort((a, b) => sc(b) - sc(a)).forEach(i => order.push(i));
  return order.map((mi, k) => ({ mi, pos: k + 1, pts: tab[mi] ? pts(tab[mi]) : 0, tit: mi === se.champ ? 1 : 0 }));
}
/* ================= CARREIRA LIVRE =================
   Sem rodada de posições: cada janela tem dias, o mercado inteiro aberto e lances fechados. A temporada usa o mesmo calendário do jogo.
   S.lv = o que é de todos; S.lv0, S.lv1... = o que é de cada presidente (separado para a sala mandar só o que mudou). */
const livre = S => S.settings.mode === "livre", lvm = (S, i) => S["lv" + i], lvIdx = (S, cid) => S.managers.findIndex(m => m.club === cid);
const r1 = x => Math.round(x * 10) / 10, LV_MAX = 60, LV_MIN = 18, LV_VENDA = 4, LV_DIAS = [10, 6], LV_SEG = [60, 90, 180], LV_NIVEL = 4;
const sal = p => Math.round((0.05 + Math.max(0, p.o - 60) * 0.016 + p.v * 0.006) * 100) / 100; // salário por mês
const lvNv = (S, cid, k) => { const i = S.lv ? lvIdx(S, cid) : -1, x = i >= 0 && lvm(S, i); return x ? x.up[k] || 0 : 0; };
const lvCom = (S, cid, k) => { const i = S.lv ? lvIdx(S, cid) : -1, x = i >= 0 && lvm(S, i); return !!(x && x.com[k]); };
const lvClube = (S, p) => W.V[p.id] && !(S.w.mv && S.w.mv[p.id] != null) ? 0 : p.c || 0; // 0 = passe livre
const folha = (S, i) => r1(roster(S, S.managers[i].club).reduce((s, id) => s + sal(pl(S, id)), 0) * 10) / 10;
const LV_TREINO = {
  atk: ["Ataque", "Um pouco mais de gol.", 0.05, 0, "contra quem joga aberto"], def: ["Defesa", "Sofre um pouco menos gol.", 0, 0.05, "contra quem ataca com muita gente"],
  par: ["Bola parada", "Mais perigo em falta e escanteio, e um pouco mais de segurança.", 0.035, 0.015, "contra quem se fecha"], fis: ["Físico", "O time aguenta melhor e metade das lesões não acontece.", 0.02, 0.02, "quando o calendário aperta"],
  tat: ["Tático", "Time mais organizado para atacar e para defender.", 0.025, 0.025, "contra time do mesmo nível"], des: ["Descanso", "Nenhum ganho no jogo, mas quase ninguém se machuca.", 0, 0, "quando o elenco está curto"]
};
const LV_OBRA = {
  est: { n: "Estádio", k: 1.5, nv: ["Campo da vila", "Estádio acanhado", "Estádio da cidade", "Arena", "Templo do futebol"], fx: "Mais bilheteria todo mês e um pouco mais de força em casa." },
  base: { n: "Categorias de base", k: 1, nv: ["Peneira na praça", "Alojamento", "Academia", "Fábrica de talentos", "Escola de craques"], fx: "Mais garotos por ano, com mais chance de sair um craque." },
  ct: { n: "Centro de treinamento", k: 1.1, nv: ["Terreno emprestado", "Campo próprio", "CT com academia", "CT completo", "CT de elite"], fx: "+0,15 de força em todo jogo por nível, e os jovens titulares crescem mais." },
  med: { n: "Departamento médico", k: 0.8, nv: ["Bolsa de gelo", "Fisioterapeuta", "Clínica", "Laboratório", "Centro de recuperação"], fx: "15% menos lesões por nível." },
  olh: { n: "Rede de olheiros", k: 0.8, nv: ["O primo que entende", "Olheiro da região", "Rede nacional", "Rede internacional", "Olhos no mundo todo"], fx: "As viagens trazem gente melhor. Nos níveis 2 e 4, uma viagem a mais ao mesmo tempo." },
  mkt: { n: "Marketing", k: 0.9, nv: ["Panfleto na feira", "Rede social", "Agência", "Marca forte", "Marca mundial"], fx: "Patrocínio paga mais todo mês." }
};
const LV_CUSTO = [0.08, 0.14, 0.22, 0.32], LV_OBRAS = 2;
const LV_COM = { aux: ["Auxiliar técnico", "+0,3 de força em todo jogo"], fis: ["Preparação física", "25% menos lesões"], olh: ["Chefia dos olheiros", "Observa um jogador a mais por vez"], base: ["Coordenação da base", "Os garotos da base crescem mais rápido"] };
const LV_BASE = { fis: ["Treino físico", "Cresce rápido, mas o limite fica igual.", 0.75, 0], tec: ["Treino técnico", "Cresce bem e o limite sobe um pouco.", 0.5, 0.15], cab: ["Treino de cabeça", "Cresce devagar e o limite sobe mais.", 0.2, 0.35] };
const SULA = ["Brasil", "Argentina", "Uruguai", "Colômbia", "Chile", "Paraguai", "Equador", "Peru", "Bolívia", "Venezuela"], LV_TOP5 = ["GB1", "ES1", "IT1", "L1", "FR1"];
const LV_REG = { br: ["Brasil", L => L.country === "Brasil"], sul: ["Resto da América do Sul", L => L.conf === "CONMEBOL" && L.country !== "Brasil"], top: ["Grandes ligas da Europa", L => LV_TOP5.includes(L.id)], eur: ["Resto da Europa", L => L.conf === "UEFA" && !LV_TOP5.includes(L.id)], nor: ["América do Norte e Central", L => L.conf === "CONCACAF"], asi: ["Ásia e Oceania", L => L.conf === "AFC"] };
const lvLiga = (S, p) => { const c = lvClube(S, p); return c ? W.L[leagueOf(S, c)] : null; };

/* ---------- cartas da janela ---------- */
const lvBase = (S, i) => lvm(S, i).man.f, lvPais = (S, i) => W.L[leagueOf(S, S.managers[i].club)];
const LV_ORD = {
  pro: { n: "Aposte numa promessa", q: 1, pr: 0.1, pe: 0.06, f: 7, d: f => `Contrate alguém de até 20 anos com força ${f} ou mais.`, t: p => p.age <= 20 },
  lig: { n: "Alguém que conheça a liga", q: 1, pr: 0.1, pe: 0.06, f: 3, d: (f, L) => `Contrate um jogador que já está na mesma liga (${L.name}), com força ${f} ou mais.`, t: (p, S, i) => { const l = lvLiga(S, p); return !!l && l.id === lvPais(S, i).id; } },
  rep: { n: "Traga alguém de volta para casa", q: 1, pr: 0.12, pe: 0.07, f: 3, d: (f, L) => `Contrate um jogador nascido no país do clube (${L.country}) que joga fora, com força ${f} ou mais.`, t: (p, S, i) => { const l = lvLiga(S, p), L = lvPais(S, i); return !!l && p.nat === natOf(L.country) && l.country !== L.country; } },
  exp: { n: "Falta experiência", q: 1, pr: 0.07, pe: 0.05, f: 2, d: f => `Contrate alguém com 33 anos ou mais e força ${f} ou mais.`, t: p => p.age >= 33 },
  sul: { n: "Olho nos vizinhos", q: 1, pr: 0.1, pe: 0.06, f: 4, d: f => `Contrate alguém que joga em outro país do mesmo continente, com força ${f} ou mais.`, t: (p, S, i) => { const l = lvLiga(S, p), L = lvPais(S, i); return !!l && l.conf === L.conf && l.country !== L.country; } },
  def: { n: "Feche a casinha", q: 2, pr: 0.15, pe: 0.08, f: 3, d: f => `Contrate 2 jogadores de defesa, goleiro incluído, com força ${f} ou mais.`, t: p => ["GOL", "LD", "ZAG", "LE"].includes(p.pos) },
  ata: { n: "A torcida quer gol", q: 1, pr: 0.12, pe: 0.07, f: 0, d: f => `Contrate um atacante ou ponta com força ${f} ou mais.`, t: p => ["ATA", "PD", "PE"].includes(p.pos) },
  riv: { n: "Tire de quem está na sala", q: 1, pr: 0.16, pe: 0.06, f: 5, d: f => `Contrate um jogador de outro presidente da sala, com força ${f} ou mais.`, t: (p, S, i) => { const k = lvIdx(S, lvClube(S, p)); return k >= 0 && k !== i; } },
  emp: { n: "Sem gastar muito", q: 1, pr: 0.06, pe: 0.05, f: 4, tp: "emp", d: f => `Traga alguém por empréstimo, com força ${f} ou mais.`, t: (p, S) => lvPodeEmp(S, p) },
  liv: { n: "De graça é mais gostoso", q: 1, pr: 0.06, pe: 0.05, f: 3, tp: "liv", d: f => `Assine com alguém dos passes livres, com força ${f} ou mais.`, t: (p, S) => !lvClube(S, p) },
  jov: { n: "Time mais novo", q: 2, pr: 0.15, pe: 0.08, f: 5, d: f => `Contrate 2 jogadores com força ${f} ou mais, e ninguém com mais de 27 anos.`, t: p => p.age <= 27, x: p => p.age > 27 },
  tit: { n: "Venda um titular", q: 1, pr: 0.1, pe: 0.07, out: 1, d: () => "Venda alguém do time titular de hoje. Empréstimo não conta.", t: (p, S, i) => lvm(S, i).man.tit.includes(p.id) },
  enx: { n: "Elenco inchado", q: 2, pr: 0.08, pe: 0.06, out: 1, d: () => "Venda 2 jogadores. Empréstimo não conta.", t: () => true }
};
const LV_EXT = [
  ["Patrocinador novo na manga", "Uma marca pagou adiantado para aparecer na camisa.", 0.09], ["Camisa esgotada", "A camisa nova acabou em três dias e a loja pediu mais.", 0.06], ["Dinheiro de ex-jogador", "Um garoto da base foi revendido lá fora, e o clube tinha uma parte.", 0.11], ["Amistoso de luxo", "Um clube do exterior pagou para jogar aqui.", 0.05], ["Rifa da torcida", "A torcida organizou uma rifa para ajudar nos reforços.", 0.05],
  ["Gramado condenado", "O gramado não passou na vistoria e vai ser trocado inteiro.", -0.06], ["Conta antiga", "Um ex-jogador ganhou na Justiça um salário atrasado.", -0.09], ["Multa da torcida", "Objeto jogado no campo virou multa.", -0.05], ["Ônibus quebrado", "O motor foi embora na estrada, no meio da viagem.", -0.05], ["Goteira no vestiário", "A chuva entrou e levou armário, maca e som.", -0.06]];
const lvParte = (S, i, x) => Math.max(0.1, r1(lvm(S, i).c0 * Math.abs(x))), lvFixo = o => !!(o.out || o.tp), lvPiso = (S, i, k) => Math.round(lvBase(S, i)) - (LV_ORD[k].f || 0);
const lvOrdTxt = (S, i, k) => LV_ORD[k].d(lvPiso(S, i, k), lvPais(S, i));
const lvAtiva = (S, i) => { const M = lvm(S, i).man; return M && M.sel && !M.ok && !M.nao && !M.fim ? LV_ORD[M.sel] : null; };
function lvServeK(S, i, k, p) { const o = LV_ORD[k]; return (o.out ? p.c === S.managers[i].club : p.c !== S.managers[i].club && p.o >= lvPiso(S, i, k)) && o.t(p, S, i); }
// selo no jogador: 1 ajuda na ordem, -1 quebra a ordem, 0 nada
function lvSelo(S, i, p) { const M = lvm(S, i) && lvm(S, i).man, o = lvAtiva(S, i); if (!o) return 0; if (o.x && p.c !== S.managers[i].club && o.x(p)) return -1; return lvServeK(S, i, M.sel, p) ? 1 : 0; }
function lvCartas(S, i) {
  const x = lvm(S, i), m = S.managers[i], xi = bestXI(S, m.club).xi.filter(Boolean), M = x.man = { f: teamStr(S, m.club), tit: xi, q: 0, pg: 0, quem: [], n: {} };
  const cab = {}, IN = Object.keys(LV_ORD).filter(k => !LV_ORD[k].out); IN.forEach(k => { cab[k] = 0; });
  const conta = p => { if (!p || p.ret || p.c === m.club) return; const c = lvClube(S, p); if (lvQuer(S, i, p) < 0) return; IN.forEach(k => { const o = LV_ORD[k], preco = o.tp === "emp" ? p.v * 0.1 : c ? p.v * 1.1 : lvLuvas(p); if (cab[k] < 999 && preco <= m.money * 0.6 / o.q && lvServeK(S, i, k, p)) cab[k]++; }); };
  const lo = Math.round(M.f) - 9; for (const id in W.P) { const b = W.P[id]; if (b.o + 14 < lo || b.o > M.f + 22) continue; conta(pl(S, +id)); } lvLivres(S).forEach(id => conta(pl(S, id)));
  const ops = []; shuffle(S, Object.keys(LV_ORD)).filter(k => k !== x.ultO && (LV_ORD[k].out || cab[k] >= 8)).forEach(k => { if (ops.length < 3 && (!LV_ORD[k].out || !ops.some(z => LV_ORD[z].out))) ops.push(k); });
  ["tit", "enx"].forEach(k => { if (ops.length < 1) ops.push(k); }); M.ops = ops; ops.forEach(k => { M.n[k] = cab[k] || 0; });
  const E = LV_EXT.map((e, k) => k).filter(k => k !== x.ultE && (!x.azar || LV_EXT[k][2] > 0)); M.ext = x.ultE = pick(S, E); x.azar = LV_EXT[M.ext][2] < 0 ? 1 : 0;
}
function lvEscolhe(S, i, k) { const x = lvm(S, i); if (!x.man || x.man.sel || !x.man.ops.includes(k)) return false; x.man.sel = x.ultO = k; return true; }
function lvAbreExt(S, i) { const M = lvm(S, i).man, m = S.managers[i]; if (!M || M.ab) return false; const e = LV_EXT[M.ext], v = lvParte(S, i, e[2]); M.ab = 1; M.exv = e[2] > 0 ? v : -Math.min(v, Math.max(0, m.money)); m.money = r1(m.money + M.exv); return true; }
// chamada toda vez que alguém entra ou sai do elenco
function lvConta(S, i, out, p, tp, v) {
  const o = lvAtiva(S, i), M = lvm(S, i).man; if (!o) return;
  if (!out && o.x && o.x(p)) { M.nao = 1; M.pq = `${p.n} tem ${p.age} anos.`; return; }
  if (!!o.out !== !!out || (o.tp && o.tp !== tp) || (out && tp !== "com") || (!out && p.o < lvPiso(S, i, M.sel)) || !o.t(p, S, i)) return;
  M.q++; M.pg = r1(M.pg + (v || 0)); M.quem.push(p.n); if (M.q < o.q) return;
  M.ok = 1; M.rec = lvFixo(o) ? lvParte(S, i, o.pr) : r1(Math.min(lvParte(S, i, o.pr), M.pg * 2)); S.managers[i].money = r1(S.managers[i].money + M.rec); lvAviso(S, i, `Ordem cumprida! Entraram ${fmtM(M.rec)} no caixa.`, 1);
}
function lvAviso(S, i, t, k) { const x = lvm(S, i); x.avn = (x.avn || 0) + 1; x.av = (x.av || []).concat({ i: x.avn, t, k: k || 0, d: S.phase === "sim" ? CAL[Math.max(0, (S.season.step || 1) - 1)] : `Dia ${S.lv.dia}` }).slice(-25); }

/* ---------- mercado ---------- */
function lvLivres(S) { const out = Object.keys(W.V).map(Number).filter(id => !(S.w.mv && S.w.mv[id] != null)); Object.entries(S.w.mv || {}).forEach(([id, c]) => { if (c === 0) out.push(+id); }); return out.filter(id => { const p = pl(S, id); return p && !p.ret && p.age < 40; }); }
const lvRuido = (S, id, k) => hrand(S.w.seed || 1, id, `${k}:${S.season.n}:${S.lv.meio}`);
const lvLuvas = p => Math.max(0.1, r1(p.v * 0.12 + sal(p) * 2)); // quem está sem clube cobra luvas
function lvPede(S, p) { const c = lvClube(S, p); if (!c) return lvLuvas(p); const tit = teamXI(S, c).xi.includes(p.id); return Math.max(0.1, r1(p.v * (tit ? 1.12 : 0.97) * (p.age <= 22 && p.pot - p.o >= 6 ? 1.1 : 1) * (0.92 + lvRuido(S, p.id, "pede") * 0.2))); }
const lvMedia = (S, c) => S.season && S.season.str && S.season.str[c] || teamStr(S, c);
function lvPodeEmp(S, p) { const c = lvClube(S, p); return !!c && lvIdx(S, c) < 0 && !(S.lv.emp && S.lv.emp[p.id]) && (p.age <= 23 || p.o < 78) && !(p.o > lvMedia(S, c) + 1); }
// 1 quer vir, 0 dá para convencer (salário maior), -1 não vem de jeito nenhum
function lvQuer(S, i, p) { const d = p.o - lvm(S, i).f0; return d > 11 ? -1 : d > 7 ? 0 : 1; }
const lvSal = (S, i, p) => Math.round(sal(p) * 100) / 100;
const lvAberta = (S, i) => S.phase === "lvwin" && !S.lv.fim[i], lvPreso = x => r1(Object.values(x.lan).reduce((s, l) => s + l.v, 0));
function lvErro(S, i, pid, v, tp, tr) {
  const x = lvm(S, i), m = S.managers[i], p = pl(S, pid); if (!x || !p || p.ret) return "Jogador não encontrado."; const c = lvClube(S, p), o = x.lan[pid];
  if (c === m.club) return "Já é seu."; if (S.phase === "lvwin" ? S.lv.fim[i] : !(S.phase === "sim" && !c)) return "A janela está fechada."; if (!c !== (tp === "liv")) return "Proposta errada.";
  if (S.lv.emp && S.lv.emp[pid]) return "Está emprestado até o fim da temporada."; if (S.lv.novo && S.lv.novo[pid]) return "Acabou de trocar de clube.";
  if (lvQuer(S, i, p) < 0) return "Ele só aceita clube mais forte."; if (tp === "emp" && !lvPodeEmp(S, p)) return "O clube não empresta.";
  if (!(v >= 0) || (!tr && v < 0.1)) return "Valor baixo demais."; if (v + lvPreso(x) - (o ? o.v : 0) > m.money + 0.001) return "Não cabe no caixa.";
  const ps = Object.keys(x.lan).filter(k => +k !== pid); if (roster(S, m.club).length + ps.length + 1 - (tr ? 1 : 0) > LV_MAX) return `Elenco cheio: o máximo é ${LV_MAX}. Venda, empreste ou dispense alguém antes.`;
  const q = tr && pl(S, tr); if (tr && (tp !== "com" || !q || q.c !== m.club || (S.lv.emp && S.lv.emp[tr]) || ps.some(k => x.lan[k].tr === tr))) return "Essa troca não vale.";
  const fo = folha(S, i) + ps.reduce((s, k) => s + sal(pl(S, +k)), 0) + lvSal(S, i, p) - (q ? sal(q) : 0); if (fo > x.teto + 0.001) return `Passa do limite de salários (${fmtM(x.teto)} por mês).`;
  return "";
}
const lvNoticia = (S, n) => { S.lv.news = (S.lv.news || []).concat(Object.assign({ d: S.lv.dia, m: S.season.step || 0 }, n)).slice(-40); };
const lvForca = (S, c) => { if (S.season && S.season.str) S.season.str[c] = r1(teamStr(S, c)); };
function lvNaoFica(S, i, id) { const ros = roster(S, S.managers[i].club); if (ros.length <= LV_MIN) return `O elenco não pode ficar com menos de ${LV_MIN}.`; const p = pl(S, id); return p.pos === "GOL" && ros.filter(k => pl(S, k).pos === "GOL").length <= 1 ? "É o seu último goleiro." : ""; }
function lvLimpa(S, pid, i) { const x = lvm(S, i); x.vd = x.vd.filter(k => k !== pid); x.of.forEach(o => { if (!o.st && o.pid === pid) o.st = "caiu"; }); }
// fecha o negócio: dinheiro, elenco, cartas e notícia
function lvFecha(S, i, pid, v, tp, tr) {
  const m = S.managers[i], x = lvm(S, i), p = pl(S, pid), de = lvClube(S, p), j = lvIdx(S, de), q = tr && pl(S, tr); delete x.lan[pid];
  const conta = Object.assign({}, p, { c: de }); lvConta(S, i, 0, conta, tp, r1(v + (q ? q.v * 0.85 : 0))); if (j >= 0) lvConta(S, j, 1, conta, tp, v);
  if (q) { lvLimpa(S, tr, i); moveTo(S, tr, de); S.lv.novo[tr] = 1; lvConta(S, i, 1, q, "com", v); if (j >= 0) { lvConta(S, j, 0, q, "com", p.v); } }
  m.money = r1(m.money - v); if (j >= 0) { S.managers[j].money = r1(S.managers[j].money + v); lvLimpa(S, pid, j); }
  moveTo(S, pid, m.club); S.lv.novo[pid] = 1; x.obs[pid] = 2; x.nv = (x.nv || []).concat(pid).slice(-40); if (tp === "emp") (S.lv.emp = S.lv.emp || {})[pid] = de;
  S.managers.forEach((y, k) => { if (k !== i) delete lvm(S, k).lan[pid]; }); lvForca(S, m.club); if (de) lvForca(S, de);
  lvNoticia(S, { pid, de, a: m.club, v, tp, tr: tr || 0 }); addLog(S, `${m.team} ${tp === "emp" ? "pegou emprestado" : tp === "liv" ? "assinou com" : "contratou"} ${p.n} (${p.o})${v ? ` por ${fmtM(v)}` : ""}${q ? ` e mandou ${q.n}` : ""}.`, "buy");
}
function lvSai(S, i, pid, para, v, tp) { // venda ou empréstimo para clube do computador
  const m = S.managers[i], p = pl(S, pid); lvConta(S, i, 1, p, tp, v); lvLimpa(S, pid, i); m.money = r1(m.money + v); moveTo(S, pid, para); S.lv.novo[pid] = 1; if (tp === "emp") (S.lv.emp = S.lv.emp || {})[pid] = m.club;
  lvForca(S, m.club); lvNoticia(S, { pid, de: m.club, a: para, v, tp }); addLog(S, para ? `${m.team} ${tp === "emp" ? "emprestou" : "vendeu"} ${p.n} para o ${cn(S, para)}${v ? ` por ${fmtM(v)}` : ""}.` : `${m.team} dispensou ${p.n}.`, "sell");
}
function lvInteressado(S, p, n) { // clube do computador do nível do jogador
  const L = S.lv.cpu || (S.lv.cpu = Object.keys(W.C).map(Number).filter(c => lvIdx(S, c) < 0 && W.L[W.C[c].lg].tier <= 2)), out = []; for (let g = 0; g < 60 && out.length < (n || 1); g++) { const c = pick(S, L), d = p.o - lvMedia(S, c); if (c !== p.c && d > -4 && d < 6 && !out.includes(c)) out.push(c); } return out;
}
function lvOferta(S, i, o) { const x = lvm(S, i); x.ofn = (x.ofn || 0) + 1; x.of = x.of.filter(z => !z.st || z.d >= S.lv.dia - 1).concat(Object.assign({ id: x.ofn, d: S.lv.dia, st: "" }, o)).slice(-30); }
function lvResponde(S, i, id, sim) {
  const x = lvm(S, i), o = x.of.find(z => z.id === id); if (!o || o.st || !lvAberta(S, i)) return false; const p = pl(S, o.pid), de = o.i != null ? S.managers[o.i] : null;
  if (!p || p.c !== S.managers[i].club) { o.st = "caiu"; return true; }
  if (!sim) { o.st = "nao"; if (de) lvAviso(S, o.i, `${S.managers[i].team} recusou a proposta por ${p.n}.`); return true; }
  const e = o.tr ? "" : lvNaoFica(S, i, o.pid); if (e) { lvAviso(S, i, e); return true; }
  if (!de) { o.st = "sim"; lvSai(S, i, o.pid, o.from, o.v, o.tp); return true; }
  const ex = lvErro(S, o.i, o.pid, o.v, o.tp, o.tr), q = o.tr && pl(S, o.tr), cabe = !q || (folha(S, i) - sal(p) + sal(q) <= x.teto || sal(q) <= sal(p)); // a janela de quem ofereceu pode ter fechado: aí o negócio cai
  if (ex || !cabe) { o.st = "caiu"; lvAviso(S, i, `O negócio de ${p.n} caiu: ${ex ? "quem ofereceu não consegue mais pagar ou inscrever" : "o salário de quem viria passa do seu limite"}.`); lvAviso(S, o.i, `O negócio de ${p.n} caiu. ${ex}`); return true; }
  o.st = "sim"; lvFecha(S, o.i, o.pid, o.v, o.tp, o.tr); lvAviso(S, o.i, `${S.managers[i].team} aceitou: ${p.n} é seu!`, 1); return true;
}
// resolve os lances fechados. livres = só quem está sem clube (durante a temporada)
function lvResolve(S, livres) {
  const B = {}; S.managers.forEach((m, i) => Object.entries(lvm(S, i).lan).forEach(([pid, l]) => { (B[pid] = B[pid] || []).push(Object.assign({ i }, l)); }));
  shuffle(S, Object.keys(B)).forEach(k => {
    const pid = +k, p = pl(S, pid), c = p ? lvClube(S, p) : 0, L = B[k], tot = l => l.v + (l.tr ? (pl(S, l.tr) || { v: 0 }).v * 0.85 : 0); if (livres && c) return;
    const dono = c ? lvIdx(S, c) : -1; L.sort((a, b) => tot(b) - tot(a) || S.managers[a.i].money - S.managers[b.i].money);
    if (dono >= 0) { L.forEach(l => { lvOferta(S, dono, { pid, i: l.i, v: l.v, tp: l.tp, tr: l.tr || 0 }); delete lvm(S, l.i).lan[pid]; lvAviso(S, l.i, `Proposta por ${p.n} entregue a ${S.managers[dono].name}. Falta a resposta.`); }); return; }
    const compra = L.filter(l => l.tp !== "emp"), emp = L.filter(l => l.tp === "emp"), pede = lvPede(S, p), pemp = Math.max(0.1, r1(p.v * (0.07 + 0.05 * lvRuido(S, pid, "emp")))); let foi = null;
    const tenta = (l, min) => { if (foi) return; const e = lvErro(S, l.i, pid, l.v, l.tp, l.tr); if (e) { lvAviso(S, l.i, `${p.n}: ${e}`); return; } if (tot(l) + 0.001 < min) { lvAviso(S, l.i, `${c ? cn(S, c) : p.n} recusou ${fmtM(r1(tot(l)))} por ${c ? p.n : "assinar"}. ${l.tp === "emp" ? "Pelo empréstimo, pede" : "Pede"} perto de ${fmtM(r1(min))}.`); l.rec = 1; return; } if (lvQuer(S, l.i, p) === 0 && lvRuido(S, pid, "quer" + l.i) < 0.35) { lvAviso(S, l.i, `O clube aceitou, mas ${p.n} preferiu esperar um time mais forte.`); l.rec = 1; return; } foi = l; };
    compra.forEach(l => tenta(l, pede)); emp.forEach(l => tenta(l, pemp)); L.forEach(l => { delete lvm(S, l.i).lan[pid]; });
    if (!foi) return; lvFecha(S, foi.i, pid, foi.v, foi.tp, foi.tr); lvAviso(S, foi.i, `${p.n} é seu${foi.v ? ` por ${fmtM(foi.v)}` : ""}!`, 1);
    L.forEach(l => { if (l !== foi && !l.rec) lvAviso(S, l.i, `${S.managers[foi.i].team} levou ${p.n} por ${fmtM(foi.v)}. Você ofereceu ${fmtM(r1(tot(l)))}.`); });
  });
}
const lvObsMax = (S, i) => 3 + (lvm(S, i).com.olh ? 1 : 0), lvViaMax = (S, i) => 1 + (lvm(S, i).up.olh >= 2) + (lvm(S, i).up.olh >= 4);
function lvObserva(S, i) { const x = lvm(S, i); x.ob.forEach(id => { x.obs[id] = Math.min(2, (x.obs[id] || 0) + 1); }); x.ob = []; }
function lvViagens(S, i) {
  const x = lvm(S, i), m = S.managers[i]; x.via.forEach(v => { v.f--; if (v.f > 0) return; const nv = x.up.olh, R = LV_REG[v.reg], T = []; let g = 0; const ids = lvRegiao(v.reg);
    while (T.length < 3 && g++ < 6000) { const id = ids[Math.floor(rng(S) * ids.length)], b = W.P[id]; if (v.pos && b.pos !== v.pos) continue; const p = pl(S, id); if (!p || p.ret || p.c === m.club || T.includes(id) || x.obs[id] || p.age > 24 || p.pot - p.o < 4 || p.pot < x.f0 - 3 + nv * 1.5 || p.o < x.f0 - 16 || (g < 4000 && p.v > Math.max(1, m.money) * 0.9) || lvQuer(S, i, p) < 0) continue; T.push(id); }
    T.forEach(id => { x.obs[id] = 1; }); x.ach = T.map(id => [id, v.reg]).concat(x.ach || []).slice(0, 12); lvAviso(S, i, T.length ? `O olheiro voltou (${R[0]}) com ${T.length === 1 ? "um nome" : T.length + " nomes"}.` : `O olheiro voltou (${R[0]}) sem ninguém que servisse.`, T.length ? 1 : 0); });
  x.via = x.via.filter(v => v.f > 0);
}
function lvRegiao(k) { const C = lvRegiao.c || (lvRegiao.c = {}); if (C[k]) return C[k]; return C[k] = [].concat(...Object.values(W.L).filter(LV_REG[k][1]).map(L => [].concat(...W.byLeague[L.id].map(c => W.byClub[c])))); }

/* ---------- começo da carreira e da janela ---------- */
function lvCaixa(S, c) { const v = squadValue(S, c); return Math.max(0.5, Math.round(Math.min(4.6 * Math.sqrt(v), v * 0.6 + 1) * 2) / 2); }
function lvComeca(S, now) {
  S.lv = { meio: 0, dia: 1, dias: LV_DIAS[0], pr: {}, fim: {}, news: [], novo: {}, emp: {} };
  const cx = S.managers.map(m => lvCaixa(S, m.club)), med = r1(cx.reduce((a, b) => a + b, 0) / cx.length), ig = S.settings.budget === "equal", fl = S.managers.map((m, i) => folha(S, i)), fm = fl.reduce((a, b) => a + b, 0) / fl.length;
  S.managers.forEach((m, i) => {
    m.money = m.budget0 = ig ? med : cx[i]; const n = clamp(Math.round((teamStr(S, m.club) - 62) / 6), 0, 3);
    S["lv" + i] = { c0: m.money, base: Math.max(0.3, fl[i]), teto: Math.max(0.5, r1(ig ? Math.max(fm * 1.25, fl[i] * 1.05) : fl[i] * 1.25)), f0: r1(teamStr(S, m.club)), up: { est: n, base: Math.max(0, n - 1), ct: n, med: Math.max(0, n - 1), olh: Math.max(0, n - 1), mkt: Math.max(0, n - 1) }, com: {}, obs: {}, ob: [], vd: [], of: [], lan: {}, via: [], ach: [], gar: [], ct: null, man: null, nv: [], ob2: 0 };
    m.train = "tat";
  });
  S.eco = med; S.B0 = med; newSeason(S); lvDispensas(S, 220); lvTemporada(S); lvAbre(S, 0, now); addLog(S, "Carreira livre! A janela está aberta para o mundo inteiro.", "big");
}
// reservas que ficaram sem contrato: abastecem os passes livres todo ano
function lvDispensas(S, q) {
  const ids = Object.keys(W.P); let n = 0, g = 0; while (n < q && g++ < 9000) { const id = +ids[Math.floor(rng(S) * ids.length)], b = W.P[id]; if (b.o < 58 || b.age < 23) continue; const p = pl(S, id); if (!p || p.ret || !p.c || lvIdx(S, p.c) >= 0 || p.age < 26 || p.age > 37 || (S.lv.emp && S.lv.emp[id]) || p.o > lvMedia(S, p.c) - 1.5 || (W.byClub[p.c] || []).length < 22 || S.w.mv[id] != null) continue; if (S.w.mv[id] == null) (S.w.m0 = S.w.m0 || {})[id] = S.w.n || 0; S.w.mv[id] = 0; n++; } S.w.rev++;
}
function lvGarotos(S, i) {
  const x = lvm(S, i), m = S.managers[i], L = lvPais(S, i), nat = natOf(L.country), pool = (W.byLeague[L.id] || []).flatMap(c => W.byClub[c]).map(id => W.P[id]).filter(p => p.nat === nat), nb = x.up.base, f = x.f0, P = ["GOL", "ZAG", "ZAG", "LD", "LE", "VOL", "MC", "MEI", "PE", "PD", "ATA", "ATA"];
  for (let k = 0; k < 3 + (nb >= 2) + (nb >= 4); k++) { const r = Math.min(0.99, rng(S) + 0.05 * nb), age = rint(S, 16, 18), pot = clamp(Math.round(f + (r < 0.55 ? rint(S, -7, -1) : r < 0.88 ? rint(S, 0, 5) : rint(S, 6, 12))), 55, 94), o = Math.min(pot - 7, Math.round(f - rint(S, 11, 19))); S.lv.gn = (S.lv.gn || 0) + 1;
    x.gar.push({ id: S.lv.gn, n: pick(S, RG_FIRST) + " " + (pool.length ? pick(S, pool).n.split(" ").slice(-1)[0] : "Silva"), pos: pick(S, P), age, nat, o: Math.max(40, o), pot, fo: "tec", st: "" }); }
}
function lvTemporada(S) { // metas da diretoria e garotos do ano
  S.managers.forEach((m, i) => { const x = lvm(S, i), T = leagueClubs(S, leagueOf(S, m.club)).slice().sort((a, b) => lvMedia(S, b) - lvMedia(S, a)), r = T.indexOf(m.club) + 1, n = T.length, pos = clamp(Math.ceil(r * 1.15) + 1, 2, Math.max(2, n - 4)); x.meta = { pos, pr: r1(x.c0 * 0.2), st: "" }; x.ob2 = 0; x.f0 = r1(teamStr(S, m.club)); lvGarotos(S, i); if (isBot(S, i) && m.cpu) m.train = pick(S, ["atk", "def", "tat", "fis"]); });
}
function lvAbre(S, meio, now) {
  Object.assign(S.lv, { meio, dia: 1, dias: LV_DIAS[meio], pr: {}, fim: {}, novo: {}, cpu: null, news: [] }); S.ready = {}; S.phase = "lvwin";
  S.managers.forEach((m, i) => { const x = lvm(S, i); x.vd = []; x.of = []; x.lan = {}; x.nv = []; x.f0 = r1(teamStr(S, m.club)); if (S.settings.lvc === false) x.man = null; else lvCartas(S, i); });
  S.deadline = now + lvPrazo(S) * (S.settings.lvc === false ? 1 : 1.5);
}
const lvPrazo = S => LV_SEG[S.settings.timer] ? LV_SEG[S.settings.timer] * 1000 : 9e8;
/* ---------- o dia vira ---------- */
function lvBot(S, i) { // só presidente do computador negocia sozinho. Quem caiu da sala não perde dinheiro nem jogador
  const x = lvm(S, i), m = S.managers[i], f = x.f0; if (!x || S.lv.fim[i]) return; const ros = roster(S, m.club).map(id => pl(S, id)), xi = teamXI(S, m.club);
  x.of.filter(o => !o.st).forEach(o => { const p = pl(S, o.pid); if (!p) return; const tit = xi.xi.includes(o.pid); lvResponde(S, i, o.id, !o.tr && o.tp === "com" && o.v >= p.v * (tit ? 1.4 : 1.02)); });
  if (S.lv.dia === 2) ros.slice().sort((a, b) => a.o - b.o).filter(p => !xi.xi.includes(p.id)).slice(0, 2).forEach(p => { if (ros.length > 23) x.vd.push(p.id); });
  const fraco = xi.xi.map((id, k) => [id ? fitOvr(pl(S, id), xi.slots[k]) : 40, xi.slots[k]]).sort((a, b) => a[0] - b[0]), lan = Object.keys(x.lan).length; if (lan || rng(S) < 0.35 || (x.nv || []).length >= 5) return;
  const [o0, pos] = fraco[rint(S, 0, 2)], ids = Object.keys(W.P), ord = lvAtiva(S, i); for (let g = 0, t = 0; g < 2500 && t < 1; g++) { const id = +ids[Math.floor(rng(S) * ids.length)], b = W.P[id]; if (!(ord && !ord.out ? b.o > f - 8 : b.pos === pos)) continue; const p = pl(S, id); if (!p || p.ret || lvIdx(S, p.c) === i) continue; if (ord && !ord.out && !ord.tp ? lvSelo(S, i, p) !== 1 : p.o < o0 + 1) continue; const tp = lvClube(S, p) ? "com" : "liv", v = r1(lvPede(S, p) * (1 + rng(S) * 0.12)); if (v > m.money * 0.6 || lvErro(S, i, id, v, tp)) continue; x.lan[id] = { v, tp }; t = 1; }
}
function lvViraDia(S, now) {
  const L = S.lv; S.managers.forEach((m, i) => { const x = lvm(S, i); if (isBot(S, i) && m.cpu) lvBot(S, i); if (x.man && !x.man.sel) lvEscolhe(S, i, x.man.ops[0]); if (x.man) lvAbreExt(S, i); });
  lvResolve(S); S.managers.forEach((m, i) => { lvObserva(S, i); lvViagens(S, i); });
  if (L.dia >= L.dias || S.managers.every((m, i) => L.fim[i] || (isBot(S, i) && m.cpu))) return lvFechaJan(S, now);
  L.dia++; L.pr = {}; S.deadline = now + lvPrazo(S);
  S.managers.forEach((m, i) => { // propostas de clubes do mundo por quem está à venda, e de vez em quando por quem não está
    const x = lvm(S, i); x.of.forEach(o => { if (!o.st && o.d <= L.dia - 3) { o.st = "caiu"; if (o.i != null) lvAviso(S, o.i, `${m.team} não respondeu a proposta por ${pl(S, o.pid).n}.`); } }); if (L.fim[i]) return;
    const quer = (id, lo, hi) => { const p = pl(S, id); if (!p || p.c !== m.club || (L.emp && L.emp[id])) return; lvInteressado(S, p).forEach(c => lvOferta(S, i, { pid: id, from: c, v: Math.max(0.1, r1(p.v * (lo + rng(S) * (hi - lo)))), tp: "com", tr: 0 })); };
    x.vd.forEach(id => { if (rng(S) < 0.6) quer(id, 0.78, 1.12); }); if (rng(S) < 0.16) { const t = teamXI(S, m.club).xi.filter(Boolean); if (t.length) quer(pick(S, t), 1.05, 1.45); } });
  for (let k = 0, g = 0; k < 2 && g < 300; g++) { const ids = Object.keys(W.P), id = +ids[Math.floor(rng(S) * ids.length)], p = pl(S, id); if (!p || p.ret || !p.c || p.o < 74 || lvIdx(S, p.c) >= 0 || (L.emp && L.emp[id])) continue; const c = lvInteressado(S, p)[0]; if (!c) continue; lvNoticia(S, { pid: id, de: p.c, a: c, v: r1(p.v * (0.9 + rng(S) * 0.3)), tp: "com" }); moveTo(S, id, c); k++; } // o resto do mundo também negocia
}
function lvFechaJan(S, now) {
  S.managers.forEach((m, i) => { const x = lvm(S, i), M = x.man; x.lan = {}; x.vd = []; x.of.forEach(o => { if (!o.st) o.st = "caiu"; }); if (!M || M.fim) return; if (!M.ok) { const v = Math.min(Math.max(0, m.money), lvParte(S, i, LV_ORD[M.sel].pe)); m.money = r1(m.money - v); M.cor = v; } M.fim = 1; lvForca(S, m.club); });
  addLog(S, "A janela fechou.", "big"); S.deadline = null; if (S.lv.meio) toSecondHalf(S, now); else toFirstHalf(S, now);
}
function lvTick(S, now) {
  const L = S.lv, gente = S.managers.map((m, i) => i).filter(i => !isBot(S, i)); if (!gente.length) return false;
  if (gente.every(i => L.fim[i] || L.pr[i]) || (S.deadline && now >= S.deadline)) { lvViraDia(S, now); return true; } return false;
}

/* ---------- o mês vira ---------- */
function lvContas(S, i) {
  const x = lvm(S, i), m = S.managers[i], L = lvPais(S, i), B = x.base, t = S.season.comps[L.id] ? sortTable(S.season.comps[L.id].table) : [], pos = t.findIndex(r => r[0] === m.club), bom = pos < 0 || !t.length ? 1 : 1.12 - 0.24 * pos / Math.max(1, t.length - 1), div = [1, 1, 0.75, 0.6, 0.5][L.tier] / [1, 1, 0.75, 0.6, 0.5][x.tier0 || L.tier];
  return [["Bilheteria", r1(B * (0.2 + 0.07 * x.up.est) * bom)], ["Patrocínio", r1(B * (0.26 + 0.06 * x.up.mkt))], ["Televisão", r1(B * 0.42 * div)], ["Salários", -folha(S, i)], ["Comissão técnica", -r1(B * 0.035 * Object.values(x.com).filter(Boolean).length)], ["Base e olheiros", -r1(B * (0.02 + 0.01 * (x.up.base + x.up.olh)))]];
}
function lvMes(S, s) {
  S.managers.forEach((m, i) => { const x = lvm(S, i), c = lvContas(S, i), tot = r1(c.reduce((a, b) => a + b[1], 0)); x.ct = { m: s, l: c, t: tot }; m.money = r1(m.money + tot); if (m.money < 0) lvAviso(S, i, `O caixa ficou negativo em ${CAL[s].toLowerCase()}. Sem dinheiro não dá para contratar, e dívida no fim da temporada tira pontos.`);
    x.gar.forEach(g => { const b = LV_BASE[g.fo], k = (g.st === "emp" ? 1 : b[2]) * (x.com.base ? 1.25 : 1); g.pot = Math.min(95, g.pot + b[3] * (g.st === "emp" ? 0 : 1)); g.o = Math.min(g.pot, g.o + k * (0.6 + rng(S) * 0.8)); }); });
  lvResolve(S, true); S.managers.forEach((m, i) => { lvObserva(S, i); lvViagens(S, i); if (isBot(S, i) && m.cpu) lvBotMes(S, i); });
}
function lvBotMes(S, i) { const x = lvm(S, i), m = S.managers[i]; if (x.ob2 < LV_OBRAS && rng(S) < 0.3) { const L = Object.keys(LV_OBRA).filter(k => x.up[k] < LV_NIVEL && lvCusto(S, i, k) < m.money * 0.3); if (L.length) lvObra(S, i, pick(S, L)); } x.gar.filter(g => g.o >= x.f0 - 7).forEach(g => lvGaroto(S, i, g.id, "sobe")); }
const lvCusto = (S, i, k) => Math.max(0.1, r1(lvm(S, i).c0 * LV_CUSTO[lvm(S, i).up[k]] * LV_OBRA[k].k));
function lvObra(S, i, k) { const x = lvm(S, i), m = S.managers[i]; if (!LV_OBRA[k] || x.up[k] >= LV_NIVEL || x.ob2 >= LV_OBRAS) return false; const v = lvCusto(S, i, k); if (m.money < v) return false; m.money = r1(m.money - v); x.up[k]++; x.ob2++; addLog(S, `${m.team} melhorou: ${LV_OBRA[k].n.toLowerCase()} agora é ${LV_OBRA[k].nv[x.up[k]].toLowerCase()}.`, "big"); return true; }
const lvGarV = g => Math.max(0.1, r1(valueFor(Math.round(g.o), g.age) * (1 + Math.max(0, g.pot - g.o) * 0.03)));
function lvGaroto(S, i, id, v) {
  const x = lvm(S, i), m = S.managers[i], g = x.gar.find(z => z.id === id); if (!g) return false;
  if (LV_BASE[v]) { g.fo = v; return true; } if (v === "emp") { if (g.st) return false; g.st = "emp"; return true; } if (g.st) return false;
  if (v === "vende") { m.money = r1(m.money + lvGarV(g)); x.gar = x.gar.filter(z => z !== g); addLog(S, `${m.team} vendeu o garoto ${g.n} por ${fmtM(lvGarV(g))}.`, "sell"); return true; }
  if (v !== "sobe" || roster(S, m.club).length >= LV_MAX) return false; const o = Math.round(g.o), pid = YOUTH + (S.w.yn = (S.w.yn || 0) + 1);
  (S.w.youth = S.w.youth || {})[pid] = { id: pid, n: g.n, c: m.club, pos: g.pos, age: g.age, nat: g.nat, o, pot: Math.round(g.pot), v: valueFor(o, g.age), fc: 0, ph: 0, y0: S.w.n || 0, youth: 1 }; S.w.mv[pid] = m.club; S.w.rev++; x.obs[pid] = 2; (m.youth = m.youth || []).push(pid); x.gar = x.gar.filter(z => z !== g); addLog(S, `${g.n} (${o}) subiu da base do ${m.team}.`, "big"); return true;
}
/* ---------- a temporada vira ---------- */
function lvFim(S) { // entra na conta dos pontos da temporada
  S.managers.forEach((m, i) => { const x = lvm(S, i), sp = m.sp; if (!sp || !x.meta) return; const ok = sp.pos && sp.pos <= x.meta.pos; x.meta.st = ok ? "ok" : "nao"; const add = (t, v) => { sp.p += v; m.pts += v; sp.det.push([t, v]); }; add(ok ? "Meta da diretoria" : "Meta da diretoria não cumprida", ok ? 2 : -2); if (m.money < 0) add("Terminou devendo", -3); });
}
function lvVirada(S) {
  const se = S.season; Object.entries(S.lv.emp || {}).forEach(([id, c]) => { const p = pl(S, +id); if (p && !p.ret) moveTo(S, +id, c); }); S.lv.emp = {};
  S.w.keep = S.w.keep || {}; S.w.retired = S.w.retired || {};
  S.managers.forEach((m, i) => {
    const x = lvm(S, i), lg = leagueOf(S, m.club), t = sortTable(se.comps[lg].table), n = t.length, pos = t.findIndex(r => r[0] === m.club) + 1, c0 = x.c0; let tit = 0, renew = 0; x.tier0 = x.tier0 || W.L[lg].tier;
    se.titles.filter(z => z.cid === m.club).forEach(z => { tit += c0 * TITLE_PTS(z.comp, lg) / 45; }); Object.entries((se.reach || {})[m.club] || {}).forEach(([c, [, rk]]) => { if (c !== lg && rk >= 4 && !c.startsWith("sc:") && c !== "rec" && c !== "usc") tit += c0 * (CONT[c] || c === "inter" || c === "sm" ? 0.05 : 0.025) * (rk - 3); });
    (m.retReq || []).forEach(r => { const p = pl(S, r.pid); if (!p || p.c !== m.club) return; if (r.st === "yes") { S.w.keep[r.pid] = 1; renew += r.cost; } else { S.w.retired[r.pid] = 1; addLog(S, `${p.n} se aposentou (${m.team}).`, "big"); } }); m.retReq = null;
    const ok = x.meta && x.meta.st === "ok", sobra = m.money, lim = r1(c0 * 1.2), perde = sobra > lim ? r1((sobra - lim) / 2) : 0, prize = r1(c0 * 0.45 * Math.pow((n - pos + 1) / n, 1.6)), base = r1(c0 * 0.25), meta = ok ? x.meta.pr : 0, perdao = sobra < 0 ? -sobra : 0;
    m.last = { sobra, base, prize, titles: r1(tit), queda: 0, fine: 0, extra: 0, renew: r1(renew), perde, meta, perdao }; m.money = m.budget0 = Math.max(0.5, r1(sobra + perdao - perde + base + prize + tit + meta - renew)); x.c0 = r1(c0 * 1.05); x.base = Math.round(x.base * 104) / 100; x.teto = r1(Math.max(x.teto * 1.05, x.teto * (1 + tit / Math.max(1, c0) * 0.3)));
    m.prevPres = []; m.pres = []; m.fin = []; m.cor = []; m.pen = 0; m.noWin = false; m.sp = null; m.roleta = null; x.ach = []; x.via = []; x.ob = [];
    x.gar = x.gar.filter(g => { g.age++; if (g.st === "emp") g.st = ""; if (g.age < 20) return true; m.money = r1(m.money + lvGarV(g)); addLog(S, `O garoto ${g.n} passou da idade da base e foi vendido.`); return false; });
  });
}
function lvVolta(S, now) { lvDispensas(S, 70); lvTemporada(S); lvAbre(S, 0, now); S.managers.forEach((m, i) => { const ros = roster(S, m.club); for (let k = ros.length; k < LV_MIN; k++) { const g = lvm(S, i).gar.sort((a, b) => b.o - a.o)[0]; if (!g || !lvGaroto(S, i, g.id, "sobe")) break; } }); }

/* ---------- pedidos dos presidentes ---------- */
function lvAcao(S, i, a, now) {
  const m = S.managers[i], x = lvm(S, i), L = S.lv; if (!x || !["lvwin", "sim", "half", "end", "summary"].includes(S.phase)) return false; const pid = +a.pid, meu = () => { const p = pl(S, pid); return p && p.c === m.club && !(L.emp && L.emp[pid]) ? p : null; }, viva = S.phase === "lvwin" || S.phase === "sim";
  switch (a.t) {
    case "lvord": return S.phase === "lvwin" && lvEscolhe(S, i, a.k);
    case "lvext": return S.phase === "lvwin" && lvAbreExt(S, i);
    case "lvpronto": if (S.phase !== "lvwin" || L.fim[i]) return false; if (L.pr[i]) delete L.pr[i]; else L.pr[i] = 1; lvTick(S, now); return true;
    case "lvfim": if (S.phase !== "lvwin" || L.fim[i]) return false; L.fim[i] = 1; x.vd = []; if (x.man && !x.man.sel) lvEscolhe(S, i, x.man.ops[0]); if (x.man) lvAbreExt(S, i); lvTick(S, now); return true; // os lances já mandados ainda valem hoje
    case "lvbid": { const v = r1(+a.v || 0), tp = ["com", "emp", "liv"].includes(a.tp) ? a.tp : "com", tr = +a.tr || 0; if (L.pr[i] && S.phase === "lvwin") delete L.pr[i]; if (lvErro(S, i, pid, v, tp, tr)) return false; x.lan[pid] = Object.assign({ v, tp }, tr ? { tr } : {}); return true; }
    case "lvtira": if (!x.lan[pid]) return false; delete x.lan[pid]; return true;
    case "lvresp": return lvResponde(S, i, a.id | 0, !!a.v);
    case "lvvende": { if (!lvAberta(S, i) || !meu() || (L.novo && L.novo[pid])) return false; if (x.vd.includes(pid)) x.vd = x.vd.filter(k => k !== pid); else { if (x.vd.length >= LV_VENDA) return false; x.vd.push(pid); } return true; }
    case "lvempresta": { const p = meu(); if (!lvAberta(S, i) || !p || (L.novo && L.novo[pid]) || lvNaoFica(S, i, pid)) return false; const c = lvInteressado(S, p)[0]; if (!c) return false; lvSai(S, i, pid, c, 0, "emp"); return true; }
    case "lvdispensa": { const p = meu(); if (!lvAberta(S, i) || !p || (L.novo && L.novo[pid]) || lvNaoFica(S, i, pid)) return false; const v = r1(sal(p) * 3); if (m.money < v) return false; lvSai(S, i, pid, 0, -v, "liv"); return true; }
    case "lvobs": { const p = pl(S, pid); if (!viva || !p || p.c === m.club || (x.obs[pid] || 0) >= 2) return false; if (x.ob.includes(pid)) { x.ob = x.ob.filter(k => k !== pid); return true; } if (x.ob.length >= lvObsMax(S, i)) return false; x.ob.push(pid); return true; }
    case "lvvia": if (!viva || !LV_REG[a.reg] || x.via.length >= lvViaMax(S, i)) return false; x.via.push({ reg: a.reg, pos: POS_NAME[a.pos] ? a.pos : "", f: S.phase === "sim" ? 1 : 2 }); return true;
    case "lvobra": return lvObra(S, i, a.k);
    case "lvcom": if (!LV_COM[a.k]) return false; x.com[a.k] = x.com[a.k] ? 0 : 1; return true;
    case "lvgar": return lvGaroto(S, i, a.id | 0, a.v);
    case "lvtreino": if (!LV_TREINO[a.k]) return false; m.train = a.k; return true;
  }
  return false;
}
// os valores dos lances só saem quando o dia vira
function lvPub(S) { const o = {}; let n = 0; S.managers.forEach((m, i) => { const x = lvm(S, i); if (!x || !Object.keys(x.lan).length) return; n++; o["lv" + i] = Object.assign({}, x, { lan: Object.fromEntries(Object.entries(x.lan).map(([k, l]) => [k, { tp: l.tp, s: 1 }])) }); }); return n ? Object.assign({}, S, o) : S; }

if (typeof module !== "undefined") module.exports = { livre, lvm, sal, folha, lvErro, lvLivres, lvPede, lvClube, lvPodeEmp, lvQuer, lvSelo, lvContas, lvCusto, lvGarV, lvParte, lvPiso, LV_ORD, LV_EXT, LV_OBRA, LV_COM, LV_TREINO, LV_REG, LV_BASE, LV_DIAS, LV_MAX, LV_MIN, pubS_: pubS, epoca, liveRush, liveBlock, liveKick, liveSecond, liveClose, dmRush, dmLamV, LB, fitOvr, joga,  FORM, FORM_FX, matchLam, teamXI, teamStr, dmLam, novo, cn, ncSetor, ncDe, NC_DEP, NC_MARCA, NC_TIPO, NC_META, ncVisual, ncEstrelas, ncCusto, ncRenda, ncPodeUni, PK, PK_MIN, pkErro, pkAuto, pkFalta, NC_CARTAS, NC_OBRAS, NC_MAXN, multi, ligasMulti, clubesLivres, ligaVaga, smYear, smTeams, smChamps, isBig, isClassic, TITLE_PTS, guardarTitulos, presGot, presNeed, cardCtx, moveTo, QTD, PNEED, PSHORT, cumpriu, quebrou, compradoComo, forcaNaLiga, FIM_FORCA, uniOk, uniTxt, OVR_MAX, CONTA_TUDO, PROG, revelacoes, posRef, ecoRef, sobraMax, candidates, cupPending, evoOf, worldPot, contSpots, SPOT, lastOrder, newSeasonRaw: newSeason, presDados, presViable, presNeed, presGot, podeOp, caixaBaixo, conflita, cardCtx, cardMarks, starterAt, MARKET_POS, pausar, retomar, histChamps, PAUSA_NAO, pubS, mktReach, PF, cqOf, dmAwards, dmFinal, dmLiveTick, dmLiveKick, dmData, dmStart, dmPick, dmAuto, dmTick, dmXI, dmStr, dmTable, dmRound, dmStartSeason, dmAction, dmPicker, DM_POOLS, dmCanPick,  TRAIN, liveFinishAll, liveTick, liveOn, liveBusy, FORM, STY, teamXI, FAST_POS, answerOffer, livePending, watchExtra, CAL, simStep, runSim, ROLETA, cardMarks, initWorld, newGame, applyAction, gameTick, W, pl, roster, bestXI, teamStr, squadValue, sortTable, PRES, UNI, COR, POS11, POS_NAME, fmtM, leagueOf, compsOf, addManager, simPart, newSeason, xiStats };
