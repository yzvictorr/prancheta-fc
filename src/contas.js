/* ===== contas e placar da resenha: um login só para todos os jogos =====
   O login (Discord e Google) mora aqui porque as chaves já estão neste Worker. A Central e os jogos usam estas rotas:
     /auth/<discord|google>?to=central   entra e volta para a Central
     /conta/passe    troca o login por um passe de 5 minutos, que vale uma vez (é o que vai no link de um site para o outro)
     /conta/troca    troca o passe pelo login, no site de chegada
     /conta/perfil   perfil do Kings (escudo, uniformes, salas e títulos), para valer em qualquer aparelho
     /conta/ranking  placar de quem é amigo, adicionar e tirar amigo
   Os servidores das salas falam com a classe Contas por uma ligação interna do Cloudflare ("services" no wrangler.jsonc),
   que não tem endereço na internet: por isso ninguém consegue mandar resultado inventado. */
import { WorkerEntrypoint } from "cloudflare:workers";
const CENTRAL = "https://central-da-resenha.vercel.app/";
// partida longa vale mais no placar geral
const PESO = { sintonia: 1, conc: 1, vestiario: 1, comprado: 2, vida: 2, guerra: 3, kings: 3, bi: 3, prancheta: 3 };
const limpaVolta = v => (String(v || "").match(/^[a-z]{2,12}(\.[A-Z]{4})?$/) || [""])[0];
async function mkEstado(env, to, v) { const b = [Date.now(), to === "central" ? "central" : "prancheta", limpaVolta(v)].join("~"); return b + "~" + await hmac(akey(env), "st|" + b); }
async function leEstado(env, s) { const p = String(s || "").split("~"); if (p.length !== 4) return null; if (await hmac(akey(env), "st|" + p.slice(0, 3).join("~")) !== p[3]) return null; return { to: p[1], v: p[2], velho: Date.now() - +p[0] > 9e5 }; }
async function mkPasse(env, uid) { const b = [uid, Date.now() + 300000, crypto.randomUUID().replace(/-/g, "")].join("."); return b + "." + await hmac(akey(env), "passe|" + b); }
async function lePasse(env, p) {
  const x = String(p || "").split("."); if (x.length !== 4 || !akey(env)) return null;
  if (await hmac(akey(env), "passe|" + x.slice(0, 3).join(".")) !== x[3] || +x[1] < Date.now()) return null;
  return (await placar(env, "usa", { n: x[2], exp: +x[1] })).ok ? x[0] : null;
}
async function placar(env, op, d) { return (await env.ROOMS.get(env.ROOMS.idFromName("rank")).fetch(new Request("https://x/placar/" + op, { method: "POST", body: JSON.stringify(d) }))).json(); }
async function contaRoute(req, env, u) {
  const H = Object.assign({ "content-type": "application/json", "cache-control": "no-store" }, CORS), J = (o, s) => new Response(JSON.stringify(o), { status: s || 200, headers: H });
  if (req.method === "OPTIONS") return new Response(null, { headers: CORS }); if (req.method !== "POST") return J({ ok: false }, 405);
  let d = {}; try { d = JSON.parse(await req.text()) || {}; } catch (e) { return J({ ok: false }, 400); }
  if (u.pathname === "/conta/troca") {
    const uid = await lePasse(env, d.p); if (!uid) return J({ ok: false, err: "passe" }, 401);
    const q = await placar(env, "eu", { uid }); return J({ ok: true, tok: await mkToken(env, uid), via: uid.startsWith("gg_") ? "google" : "discord", name: q.name, pic: q.pic });
  }
  const uid = await readToken(env, d.t); if (!uid) return J({ ok: false, err: "login" }, 401);
  if (u.pathname === "/conta/passe") return J({ ok: true, p: await mkPasse(env, uid) });
  if (u.pathname === "/conta/perfil") return J(await placar(env, "perfil", { uid, k: d.k, d: d.d }));
  if (u.pathname === "/conta/ranking") return J(await placar(env, "lista", { uid, op: d.op, code: d.code, id: d.id, sal: akey(env) }));
  return J({ ok: false }, 404);
}
// chamada só pelos servidores das salas dos outros jogos
export class Contas extends WorkerEntrypoint {
  async quem(t) { const uid = await readToken(this.env, t); return uid ? { uid } : null; }
  async soma(d) { return placar(this.env, "soma", d); }
}

/* pontos de uma partida. L = todas as pessoas da sala (bot não entra), com ou sem conta: [{ pid, uid, nome, pos }] ou, em jogo de time, [{ ..., venceu }]
   Terminou: 5. Cada pessoa que ficou atrás: 10. Venceu: mais 10. Em jogo de time, quem venceu ganha 10 por metade da sala. Tudo vezes o peso do jogo. */
function pontosDe(jogo, L) {
  const k = PESO[jogo], ja = new Set(), G = (Array.isArray(L) ? L : []).slice(0, 40).filter(p => p && p.pid && (!p.uid || !ja.has(p.uid) && ja.add(p.uid))), n = G.length;
  if (!k || n < 2) return [];
  return G.map(p => { const time = p.venceu !== undefined, w = time ? !!p.venceu : p.pos === 1, atras = time ? (w ? Math.ceil(n / 2) : 0) : G.filter(x => x.pos > p.pos).length; return { p, w, pts: (5 + 10 * atras + (w ? 10 : 0)) * k }; });
}
// jogo em que a sala toda joga junta: não dá ponto, guarda a melhor marca e com quem foi
function recordeDe(L) {
  const ja = new Set(), G = L.slice(0, 40).filter(p => p && p.pid && (!p.uid || !ja.has(p.uid) && ja.add(p.uid))), nome = p => String(p.nome || "").slice(0, 16);
  return G.length < 2 ? [] : G.map(p => ({ p, r: { n: Math.max(0, p.rec | 0), de: Math.max(0, p.de | 0), com: G.filter(x => x !== p).map(nome) } }));
}
const mesDe = t => new Date(t - 108e5).toISOString().slice(0, 7); // mês no horário de Brasília
const contaNova = () => ({ g: 0, w: 0, tit: 0, pts: 0, pod: 0, f: {} });
// quem já jogava o Prancheta logado não começa do zero: partidas e vitórias antigas entram no total, com pontos estimados
function comAntigo(j, u) { j = j || {}; if (!j.prancheta && u && u.g) j.prancheta = { t: [((u.g || 0) * 5 + (u.w || 0) * 20) * PESO.prancheta, u.g || 0, u.w || 0], m: {} }; return j; }
async function pega(st, ids, pre) { const M = new Map(); for (let i = 0; i < ids.length; i += 100) (await st.get(ids.slice(i, i + 100).map(x => pre + x))).forEach((v, k) => M.set(k.slice(pre.length), v)); return M; }
async function placarRota(st, req, url) {
  const J = o => new Response(JSON.stringify(o), { headers: { "content-type": "application/json" } }), d = await req.json().catch(() => ({})), op = url.pathname.slice(8), t = Date.now();
  if (op === "usa") { const P = (await st.get("passes")) || {}; for (const k in P) if (P[k] < t) delete P[k]; if (P[d.n]) return J({ ok: false }); P[d.n] = d.exp; await st.put("passes", P); return J({ ok: true }); }
  if (op === "eu") { const u = (await st.get("u:" + d.uid)) || contaNova(); if (d.pic !== undefined) { u.pic = String(d.pic || "").slice(0, 400); if (!u.name) u.name = String(d.name || "").slice(0, 16); await st.put("u:" + d.uid, u); } return J({ ok: true, name: u.name || "", pic: u.ph || u.pic || "" }); }
  if (op === "perfil") {
    if (d.k !== "kings") return J({ ok: false }); const id = "p:" + d.k + ":" + d.uid, v = (await st.get(id)) || null; if (!d.d || typeof d.d !== "object" || Array.isArray(d.d)) return J({ ok: true, d: v });
    // dois aparelhos salvando: vale o último, mas título e temporada nunca somem
    const n = d.d, une = (k, max) => { const M = new Map(); [v && v[k], n[k]].forEach(L => (Array.isArray(L) ? L : []).forEach(x => { if (x && x.k) M.set(x.k, x); })); n[k] = [...M.values()].sort((a, b) => (a.at || 0) - (b.at || 0)).slice(-max); };
    une("titles", 300); une("seasons", 60); n.at = t; if (JSON.stringify(n).length > 4e5) return J({ ok: false, err: "grande" }); await st.put(id, n); return J({ ok: true, d: n });
  }
  if (op === "soma") {
    const rec = PESO[d.jogo] && (d.pl || []).some(x => x.rec !== undefined), R = rec ? recordeDe(d.pl) : pontosDe(d.jogo, d.pl), id = "g:" + d.jogo + ":" + d.id, dup = await st.get(id); if (dup) return J({ ok: true, p: dup === 1 ? {} : dup });
    const C = R.filter(x => x.p.uid), ids = C.map(x => x.p.uid), U = await pega(st, ids, "u:"), T = await pega(st, ids, "j:"), o = {}, p = {}, mes = mesDe(t);
    C.forEach(({ p: q, w, pts, r }) => {
      const u = U.get(q.uid) || contaNova(), j = comAntigo(T.get(q.uid), u), x = j[d.jogo] = j[d.jogo] || { t: [0, 0, 0], m: {} };
      if (r) { const a = x.r ? x.r.n : 0, novo = r.n > a; if (novo) x.r = Object.assign({ t }, r, { com: r.com }); p[q.pid] = { r: r.n, b: Math.max(a, r.n), novo }; }
      else { const m = x.m[mes] = x.m[mes] || [0, 0, 0]; [x.t, m].forEach(a => { a[0] += pts; a[1]++; if (w) a[2]++; }); Object.keys(x.m).sort().slice(0, -13).forEach(k => delete x.m[k]); p[q.pid] = pts; }
      if (!u.name) u.name = String(q.nome || "").slice(0, 16); u.last = t; u.fr = u.fr || {}; u.hide = u.hide || {}; ids.forEach(f => { if (f !== q.uid && !u.hide[f]) u.fr[f] = 1; }); // quem joga junto entra no placar um do outro
      o["j:" + q.uid] = j; o["u:" + q.uid] = u;
    });
    o[id] = p; const K = Object.keys(o); for (let i = 0; i < K.length; i += 100) await st.put(Object.fromEntries(K.slice(i, i + 100).map(k => [k, o[k]])));
    return J({ ok: true, p });
  }
  if (op === "lista") {
    const uid = String(d.uid), me = (await st.get("u:" + uid)) || contaNova(), o = {}; me.fr = me.fr || {}; me.hide = me.hide || {}; let msg = null, muda = false;
    const apelido = async x => (await hmac(String(d.sal), "id|" + x)).slice(0, 12); // o identificador da conta do Google ou do Discord não sai daqui
    if (!me.code) { const A = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; for (let k = 0; k < 8; k++) { const c = Array.from({ length: 6 }, () => A[Math.floor(Math.random() * A.length)]).join(""); if (!(await st.get("c:" + c))) { me.code = c; o["c:" + c] = uid; muda = true; break; } } }
    if (d.op === "add") {
      const c = String(d.code || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 6), f = c && await st.get("c:" + c);
      if (!f) msg = "nf"; else if (f === uid) msg = "self"; else { const u = (await st.get("u:" + f)) || contaNova(); u.fr = u.fr || {}; me.fr[f] = 1; delete me.hide[f]; if (!(u.hide || {})[uid]) u.fr[uid] = 1; o["u:" + f] = u; msg = "ok"; muda = true; }
    }
    let ids = [...new Set(Object.keys(me.fr).concat(Object.keys(me.f || {})))].filter(x => x !== uid && !me.hide[x]);
    if (d.op === "tira") for (const x of ids) if (await apelido(x) === d.id) { delete me.fr[x]; me.hide[x] = 1; ids = ids.filter(y => y !== x); muda = true; break; }
    if (muda) { o["u:" + uid] = me; await st.put(o); }
    ids = [uid].concat(ids.slice(0, 150)); const U = await pega(st, ids, "u:"), T = await pega(st, ids, "j:"); U.set(uid, me);
    const L = await Promise.all(ids.filter(x => U.has(x)).map(async x => { const u = U.get(x); return { id: await apelido(x), eu: x === uid ? 1 : undefined, nome: u.name || "Sem nome", pic: u.ph || u.pic || "", j: comAntigo(T.get(x), u) }; }));
    return J({ ok: true, code: me.code, msg, mes: mesDe(t), L });
  }
  return J({ ok: false });
}
