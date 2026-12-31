/* ===== Prancheta FC: servidor da sala (Cloudflare Worker + Durable Object) =====
   Cada sala é um "Room": o jogo roda AQUI, não no aparelho de ninguém. Os jogadores só mandam ações
   e recebem o estado pelo WebSocket. Quem fecha o site vira bot até voltar.
   Este arquivo é juntado com world.json + engine.js pelo build.py em server/worker.js. */

const AWAY_GRACE = 12000, SILENT_MS = 45000;
initWorld(WORLD);

const ARR_KEYS = { managers: 1, log: 1, chat: 1 };
// diferença entre o que já foi mandado e o estado novo: só vai o que mudou
function mkDiff(prev, obj) {
  const d = {}, next = {}; let n = 0;
  for (const k of Object.keys(obj)) {
    const v = obj[k];
    if (k === "season" && v && typeof v === "object") { // a temporada é grande: compara por competição
      const { comps: _c, ...rest } = v; const sub = mkDiff(prev && prev[k] && prev[k].__o, rest), cs = {}, cnext = {};
      Object.entries(v.comps || {}).forEach(([id, c]) => { const j = JSON.stringify(c); cnext[id] = j; if (!prev || !prev[k] || !prev[k].__c || prev[k].__c[id] !== j) cs[id] = c; });
      const cdel = prev && prev[k] && prev[k].__c ? Object.keys(prev[k].__c).filter(id => !(id in (v.comps || {}))) : [];
      next[k] = { __o: sub.next, __c: cnext };
      if (!prev || !prev[k] || !prev[k].__o) { d[k] = v; n++; } else if (sub.n || sub.del.length || Object.keys(cs).length || cdel.length) { d[k] = { __s: sub.d, __del: sub.del, __cs: cs, __cdel: cdel }; n++; }
      continue;
    }
    const x = JSON.stringify(v === undefined ? null : v); next[k] = x; if (!prev || prev[k] !== x) { d[k] = v; n++; }
  }
  const del = prev ? Object.keys(prev).filter(k => !(k in obj)) : [];
  return { d, del, next, n };
}


/* ---------- login com Discord e Google ----------
   Segredos (Cloudflare > Worker > Configurações > Variáveis e segredos):
   DISCORD_ID, DISCORD_SECRET, GOOGLE_ID, GOOGLE_SECRET, AUTH_KEY */
const SITE = "https://pranchetafc-jogo.vercel.app/";
const CORS = { "access-control-allow-origin": "*", "access-control-allow-methods": "GET, POST, OPTIONS", "access-control-allow-headers": "content-type" };
const b64u = buf => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
async function hmac(key, msg) { const k = await crypto.subtle.importKey("raw", new TextEncoder().encode(key), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]); return b64u(await crypto.subtle.sign("HMAC", k, new TextEncoder().encode(msg))); }
const akey = env => env.AUTH_KEY || env.DISCORD_SECRET || env.GOOGLE_SECRET;
async function mkToken(env, uid) { const exp = Date.now() + 400 * 864e5, body = uid + "." + exp; return body + "." + await hmac(akey(env), body); }
async function readToken(env, t) { if (!akey(env) || !t) return null; const p = String(t).split("."); if (p.length !== 3) return null; const body = p[0] + "." + p[1]; if (await hmac(akey(env), body) !== p[2] || +p[1] < Date.now()) return null; return p[0]; }
const PROV = {
  discord: { auth: "https://discord.com/oauth2/authorize", token: "https://discord.com/api/oauth2/token", me: "https://discord.com/api/users/@me", scope: "identify", id: "DISCORD_ID", sec: "DISCORD_SECRET", pre: "dc_",
    user: u => ({ id: u.id, name: u.global_name || u.username, pic: u.avatar ? `https://cdn.discordapp.com/avatars/${u.id}/${u.avatar}.png?size=128` : `https://cdn.discordapp.com/embed/avatars/${Number((BigInt(u.id) >> 22n) % 6n)}.png` }) },
  google: { auth: "https://accounts.google.com/o/oauth2/v2/auth", token: "https://oauth2.googleapis.com/token", me: "https://openidconnect.googleapis.com/v1/userinfo", scope: "openid profile", id: "GOOGLE_ID", sec: "GOOGLE_SECRET", pre: "gg_",
    user: u => ({ id: u.sub, name: u.given_name || u.name, pic: u.picture || "" }) }
};
async function authRoute(req, env, u) {
  const m = u.pathname.match(/^\/auth\/(discord|google)(\/cb)?$/);
  if (u.pathname === "/auth/config") return new Response(JSON.stringify({ discord: !!(env.DISCORD_ID && env.DISCORD_SECRET && akey(env)), google: !!(env.GOOGLE_ID && env.GOOGLE_SECRET && akey(env)) }), { headers: Object.assign({ "content-type": "application/json" }, CORS) });
  if (!m) return null;
  let volta = SITE; // site de onde a pessoa veio: o próprio jogo ou a Central
  const P = PROV[m[1]], redirect = (m[1] === "google" ? SITE.replace(/\/$/, "") : u.origin) + "/auth/" + m[1] + "/cb"; // Google passa pelo endereço do site (o Vercel repassa /auth/ para cá)
  if (!env[P.id] || !env[P.sec] || !akey(env)) return Response.redirect(SITE + "#loginerro=config", 302);
  if (!m[2]) { // começa o login
    const st = await mkEstado(env, u.searchParams.get("to"), u.searchParams.get("v"));
    const q = new URLSearchParams({ client_id: env[P.id], redirect_uri: redirect, response_type: "code", scope: P.scope, state: st, prompt: m[1] === "google" ? "select_account" : "none" });
    return Response.redirect(P.auth + "?" + q, 302);
  }
  try {
    const est = await leEstado(env, u.searchParams.get("state")); if (est && est.to === "central") volta = CENTRAL; if (!est || est.velho) return Response.redirect(volta + "#loginerro=expirou", 302);
    const code = u.searchParams.get("code"); if (!code) return Response.redirect(volta + "#loginerro=cancelado", 302);
    const tr = await fetch(P.token, { method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" }, body: new URLSearchParams({ client_id: env[P.id], client_secret: env[P.sec], grant_type: "authorization_code", code, redirect_uri: redirect }) });
    const tj = await tr.json(); if (!tj.access_token) return Response.redirect(volta + "#loginerro=token", 302);
    const me = await (await fetch(P.me, { headers: { authorization: "Bearer " + tj.access_token } })).json();
    const usr = P.user(me); if (!usr.id) return Response.redirect(volta + "#loginerro=usuario", 302);
    const tok = await mkToken(env, P.pre + usr.id);
    try { await env.ROOMS.get(env.ROOMS.idFromName("user:" + P.pre + usr.id)).fetch(new Request("https://x/acct/who", { method: "POST", body: JSON.stringify({ name: usr.name || "", pic: usr.pic || "" }) })); } catch (e) { }
    try { await placar(env, "eu", { uid: P.pre + usr.id, name: usr.name || "", pic: usr.pic || "" }); } catch (e) { }
    if (volta === CENTRAL) return Response.redirect(CENTRAL + "#" + new URLSearchParams({ passe: await mkPasse(env, P.pre + usr.id), v: est.v }), 302);
    return Response.redirect(SITE + "#" + new URLSearchParams({ login: tok, via: m[1], n: usr.name || "", pic: usr.pic || "" }), 302);
  } catch (e) { return Response.redirect(volta + "#loginerro=falha", 302); }
}
async function userRoute(req, env, u) {
  if (u.pathname !== "/user") return null;
  if (req.method === "OPTIONS") return new Response(null, { headers: CORS });
  let t = u.searchParams.get("t"), body = null;
  if (req.method === "POST") { const txt = await req.text(); try { const j = JSON.parse(txt); t = j.t; body = JSON.stringify(j.d || {}); } catch (e) { return new Response('{"ok":false}', { status: 400, headers: CORS }); } }
  const uid = await readToken(env, t); if (!uid) return new Response('{"ok":false,"err":"login"}', { status: 401, headers: Object.assign({ "content-type": "application/json" }, CORS) });
  const stub = env.ROOMS.get(env.ROOMS.idFromName("user:" + uid));
  return stub.fetch(new Request("https://x/acct/u", { method: req.method === "POST" ? "POST" : "GET", body: req.method === "POST" ? body : undefined }));
}
const HB = '{"t":"hb"}', PARADA_MS = 180000; // depois de 3 min sem ninguém mexer e sem cronômetro, a sala dorme
export class Room {
  constructor(state, env) {
    this.state = state; this.env = env; this.S = null;
    this.socks = new Set(); this.last = {}; this.closedAt = {}; this.bye = {};
    this.dirty = false; this.lastS = 0; this.lastSave = 0; this.saveDirty = false; this.loop = null; this.since = Date.now(); this.awayChk = 0;
    // o estado passa de 128 KB: é guardado em pedaços
    this.uids = {};
    this.tentou = 0; this.recolhe();
    state.blockConcurrencyWhile(async () => { try { this.uids = (await state.storage.get("uids")) || {}; } catch (e) { } try { const n = await state.storage.get("n"); if (n) { const parts = await state.storage.get(Array.from({ length: n }, (_, i) => "s" + i)); let j = ""; for (let i = 0; i < n; i++) j += parts.get("s" + i) || ""; this.S = JSON.parse(j); this.velho = !this.socks.size; } } catch (e) { } });
  }
  async fetch(req) {
    const url = new URL(req.url);
    if (url.pathname.startsWith("/acct/")) return this.acct(req);
    if (url.pathname.startsWith("/rank/")) return this.rank(req, url);
    if (url.pathname.startsWith("/placar/")) return placarRota(this.state.storage, req, url);
    if (req.headers.get("Upgrade") !== "websocket") return new Response("Prancheta FC: sala " + (this.S ? this.S.code : "vazia"), { headers: { "content-type": "text/plain; charset=utf-8" } });
    const pair = new WebSocketPair(), [client, ws] = Object.values(pair);
    this.state.acceptWebSocket(ws); ws.pid = null; this.socks.add(ws); this.mexeu = Date.now();
    this.startLoop();
    return new Response(null, { status: 101, webSocket: client });
  }
  // conta do jogador: perfil + histórico guardados com um código secreto (para trocar de aparelho)
  async acct(req) {
    const H = { "content-type": "application/json; charset=utf-8", "access-control-allow-origin": "*", "access-control-allow-methods": "GET, POST, OPTIONS", "access-control-allow-headers": "content-type" };
    if (req.method === "OPTIONS") return new Response(null, { headers: H });
    if (new URL(req.url).pathname === "/acct/who") { if (req.method === "POST") { try { const w = JSON.parse(await req.text()); await this.state.storage.put("who", { name: String(w.name || "").slice(0, 40), pic: String(w.pic || "").slice(0, 300) }); } catch (e) { } } return new Response('{"ok":true}', { headers: H }); }
    if (req.method === "POST") {
      const txt = await req.text(); if (txt.length > 120000) return new Response('{"ok":false,"err":"grande"}', { status: 413, headers: H });
      let d; try { d = JSON.parse(txt); } catch (e) { return new Response('{"ok":false}', { status: 400, headers: H }); }
      d.t = Date.now(); await this.state.storage.put("acct", d); return new Response(JSON.stringify({ ok: true, t: d.t }), { headers: H });
    }
    const d = await this.state.storage.get("acct"), who = await this.state.storage.get("who"); return new Response(JSON.stringify(d ? { ok: true, d, who } : { ok: false, who }), { headers: H });
  }
  async alarm() { if (!this.socks.size) this.autoPausa(); if (this.socks.size) { this.startLoop(); await this.save(); await this.state.storage.setAlarm(Date.now() + 30000); } else await this.save(true); }
  send(ws, o) { try { ws.send(typeof o === "string" ? o : JSON.stringify(o)); } catch (e) { } }
  all(o) { const s = JSON.stringify(o); this.socks.forEach(ws => { if (ws.ok) this.send(ws, s); }); }
  online(pid, t) {
    if (!pid) return false;
    for (const ws of this.socks) if (ws.pid === pid && t - this.visto(ws) < SILENT_MS) return true;
    if (this.bye[pid]) return false;
    const c = this.closedAt[pid]; return !!c && t - c < AWAY_GRACE;
  }
  // todo mundo saiu: a partida para onde está e espera a turma voltar, seja daqui a um minuto ou em outro dia
  autoPausa() {
    const S = this.S; if (!S || S.paused || !S.managers || PAUSA_NAO.includes(S.phase)) return;
    const c = Object.values(this.closedAt), t = c.length ? Math.max(...c) : S.now || Date.now();
    if (pausar(S, t, "", true)) this.commit();
  }
  onMsg(ws, m) {
    const t = Date.now(); if (!m || typeof m !== "object") return;
    if (m.t === "hello") {
      const pid = String(m.pid || "").slice(0, 40); if (!pid) return;
      if (this.velho) { this.velho = false; if (this.S && t - (this.S.now || t) > 60000) this.autoPausa(); } // a sala foi recarregada depois de um tempo parada
      ws.pid = pid; this.last[pid] = t; delete this.bye[pid]; delete this.closedAt[pid];
      if (m.tok) readToken(this.env, m.tok).then(uid => { if (uid && this.uids[pid] !== uid) { this.uids[pid] = uid; this.state.storage.put("uids", this.uids).catch(() => { }); } }).catch(() => { });
      if (m.create) {
        if (this.S && this.S.managers && this.S.managers.length) { if (this.S.owner === pid) return this.welcome(ws); return this.send(ws, { t: "taken" }); }
        this.S = newGame(String(m.code || "XXXX").slice(0, 4), pid, String(m.create.name || "Presidente").slice(0, 16), "online");
        this.prevS = null; this.prevRev = null; this.commit(); this.save(true);
      }
      if (!this.S) return this.send(ws, { t: "nf" });
      this.welcome(ws); this.awayChk = 0; return;
    }
    const pid = ws.pid; if (!pid || !this.S) return;
    this.last[pid] = t;
    if (m.t === "hb") return;
    if (m.t === "bye") { this.bye[pid] = true; this.awayChk = 0; return; }
    if (m.t === "fullS") { if (this.dirty) this.sendS(t); this.send(ws, { t: "S", S: pubS(this.S) }); return; }
    if (m.t === "in") this.intents(pid, Array.isArray(m.q) ? m.q : [m]);
  }
  welcome(ws) { if (this.dirty || !this.prevS) this.sendS(Date.now()); this.send(ws, { t: "S", S: pubS(this.S) }); ws.ok = true; this.marca(ws); }
  sendS(t) {
    this.dirty = false; this.lastS = t; this.S.now = t; const S = pubS(this.S);
    const base = this.prevRev, df = mkDiff(this.prevS, S); this.prevS = df.next; this.prevRev = S.rev;
    if (base == null) this.all({ t: "S", S }); else this.all({ t: "Sd", base, rev: S.rev, d: df.d, del: df.del });
  }
  intents(pid, q) {
    const S = this.S; S.seqs = S.seqs || {}; let changed = false;
    q.slice().sort((x, y) => x.s - y.s).forEach(it => {
      if (!it || typeof it.s !== "number" || it.s <= (S.seqs[pid] || 0)) return;
      S.seqs[pid] = it.s;
      const a = Object.assign({}, it.a || {}), t = Date.now();
      if (a.t === "join" || a.t === "takebot") a.pid = pid;
      const mi = S.managers.findIndex(x => x.pid === pid), adm = pid === S.hostPid;
      let ok = false; try { ok = applyAction(S, a, mi, adm, t); } catch (e) { ok = false; }
      if (ok) changed = true;
    });
    if (changed) this.commit(); else this.saveDirty = true;
    if (changed && q.some(it => it && it.a && it.a.t === "pause")) this.save(true);
  }
  commit() { this.S.rev = (this.S.rev || 0) + 1; this.dirty = true; this.saveDirty = true; }
  // ---- sala parada dorme: a conexão continua aberta, mas o Cloudflare tira a sala da memória e para de cobrar.
  // Quem responde ao "estou aqui" (hb) é o próprio Cloudflare; a primeira ação de alguém acorda tudo onde estava.
  recolhe() { // conexões que já existiam antes da soneca
    try { this.state.setWebSocketAutoResponse(new WebSocketRequestResponsePair(HB, HB)); } catch (e) { }
    this.state.getWebSockets().forEach(ws => this.adota(ws));
    this.mexeu = this.socks.size ? 0 : Date.now(); if (this.socks.size) this.since = 0;
  }
  adota(ws) { if (this.socks.has(ws)) return; const a = ws.deserializeAttachment() || {}; ws.pid = a.pid || null; ws.ok = !!a.ok; this.socks.add(ws); }
  marca(ws) { try { ws.serializeAttachment({ pid: ws.pid, ok: ws.ok ? 1 : 0 }); } catch (e) { } }
  visto(ws) { const a = this.state.getWebSocketAutoResponseTimestamp(ws); return Math.max(this.last[ws.pid] || 0, a ? +a : 0); }
  webSocketMessage(ws, j) {
    this.adota(ws); let m; try { m = JSON.parse(j); } catch (e) { return; }
    if (m && m.t !== "hb") this.mexeu = Date.now();
    this.startLoop(); try { this.onMsg(ws, m); } catch (e) { }
  }
  webSocketClose(ws) { this.adota(ws); this.foi(ws); try { ws.close(1000); } catch (e) { } }
  webSocketError(ws) { this.adota(ws); this.foi(ws); }
  foi(ws) {
    if (!this.socks.has(ws)) return; if (ws.pid) { this.last[ws.pid] = this.visto(ws); this.closedAt[ws.pid] = Date.now(); }
    this.socks.delete(ws); this.awayChk = 0; this.mexeu = Date.now(); this.startLoop();
  }
  parada(t) { // nenhum cronômetro para vencer: testa numa cópia se o jogo andaria sozinho
    try { const c = JSON.parse(JSON.stringify(this.S)); return !gameTick(c, t + 600000) && !gameTick(c, t + 1200000); } catch (e) { return false; }
  }
  async dormir(t) {
    this.tentou = t; if (!this.parada(t)) return;
    clearInterval(this.loop); this.loop = null; const st = this.state.storage, nova = !!this.mexeu; this.mexeu = 0;
    try {
      await this.save(nova); if (nova) await st.put("sono", t);
      const z = nova ? t : (await st.get("sono")) || t;
      if (this.loop) return; if (this.saveDirty) return this.startLoop();
      await st.setAlarm(Date.now() + (t - z < 600000 ? 60000 : 300000)); // de vez em quando confere se alguém caiu
    } catch (e) { this.startLoop(); }
  }
  startLoop() { if (this.loop) return; this.loop = setInterval(() => this.tick(), 250); this.state.storage.setAlarm(Date.now() + 30000).catch(() => { }); }
  tick() {
    const S = this.S, t = Date.now();
    if (!this.socks.size) { if (t - Math.max(...Object.values(this.closedAt), this.since) > 15000) { clearInterval(this.loop); this.loop = null; this.autoPausa(); this.save(true); } return; }
    if (!S) return;
    if ((S.phase === "final" || S.phase === "dmend") && !S.ranked) { S.ranked = 1; this.commit(); this.sendRank(S).catch(() => { }); }
    // quem está logado na mesma sala vira amigo assim que a partida começa (ex.: a galera da call do Discord)
    if (S.phase !== "lobby") { const us = [...new Set(S.managers.filter(m => !m.cpu && this.uids[m.pid]).map(m => this.uids[m.pid]))].sort(), mk = us.join(","); if (us.length > 1 && this.metK !== mk) { this.metK = mk; this.meet(us).catch(() => { }); } }
    try { if (gameTick(S, t)) { this.mexeu = t; this.commit(); } if (t - this.awayChk > 2000) { this.awayChk = t; this.awayCheck(t); } } catch (e) { }
    if (this.dirty && t - this.lastS >= 150) this.sendS(t);
    if (this.saveDirty && t - this.lastSave > 10000) this.save();
    if (!this.dirty && t - this.mexeu > PARADA_MS && t - this.tentou > 30000) this.dormir(t);
  }
  async save(now) {
    if (!this.S || (!this.saveDirty && !now)) return;
    this.saveDirty = false; this.lastSave = Date.now();
    try { const j = JSON.stringify(this.S), CH = 100000, o = {}; const n = Math.ceil(j.length / CH); for (let i = 0; i < n; i++) o["s" + i] = j.slice(i * CH, (i + 1) * CH); o.n = n; await this.state.storage.put(o); } catch (e) { this.saveDirty = true; }
  }
  // ranking entre amigos: guarda o resultado de quem jogou logado
  async sendRank(S) {
    const rk = S.managers.slice().sort((a, b) => b.pts - a.pts), DF = S.dms ? dmFinal(S) : null;
    const pl = S.managers.filter(m => !m.cpu && this.uids[m.pid]).map(m => { const mi = S.managers.indexOf(m), d = DF && DF.find(x => x.mi === mi);
      return d ? { uid: this.uids[m.pid], name: m.name, ph: m.ph || "", av: m.av || "", pos: d.pos, n: S.managers.length, pts: d.pts, tit: d.tit }
        : { uid: this.uids[m.pid], name: m.name, ph: m.ph || "", av: m.av || "", pos: rk.indexOf(m) + 1, n: S.managers.length, pts: m.pts || 0, tit: (m.titles || []).length }; });
    if (!pl.length) return;
    if (!S.dms || DF) { const pos = m => { const mi = S.managers.indexOf(m), d = DF && DF.find(x => x.mi === mi); return d ? d.pos : 1 + S.managers.filter(x => !x.cpu && (x.pts || 0) > (m.pts || 0)).length; }; // só entre pessoas: bot não conta no ranking da resenha
      try { await placar(this.env, "soma", { id: S.uid || S.code + ":" + Date.now(), jogo: "prancheta", pl: S.managers.filter(m => !m.cpu).map(m => ({ pid: m.pid, uid: this.uids[m.pid], nome: m.name, pos: pos(m) })) }); } catch (e) { } }
    await this.env.ROOMS.get(this.env.ROOMS.idFromName("rank")).fetch(new Request("https://x/rank/add", { method: "POST", body: JSON.stringify({ g: S.uid || S.code + ":" + Date.now(), pl }) }));
  }
  async meet(us) { await this.env.ROOMS.get(this.env.ROOMS.idFromName("rank")).fetch(new Request("https://x/rank/meet", { method: "POST", body: JSON.stringify({ us }) })); }
  async rank(req, url) {
    const st = this.state.storage, J = o => new Response(JSON.stringify(o), { headers: { "content-type": "application/json" } });
    if (url.pathname === "/rank/add") {
      const d = await req.json(); if (!d || !Array.isArray(d.pl)) return J({ ok: false });
      if (await st.get("g:" + d.g)) return J({ ok: true, dup: 1 }); await st.put("g:" + d.g, 1);
      const ids = d.pl.map(p => p.uid); const cur = await st.get(ids.map(u => "u:" + u));
      const o = {};
      d.pl.forEach(p => { const u = cur.get("u:" + p.uid) || { g: 0, w: 0, tit: 0, pts: 0, pod: 0, f: {} };
        Object.assign(u, { name: String(p.name || "").slice(0, 16), ph: String(p.ph || "").slice(0, 14000), av: String(p.av || "").slice(0, 8), last: Date.now() });
        u.g++; u.pts += p.pts; u.tit += p.tit; if (p.pos === 1 && p.n > 1) u.w++; if (p.pos <= 3 && p.n > 2) u.pod++;
        ids.forEach(x => { if (x !== p.uid) u.f[x] = (u.f[x] || 0) + 1; }); o["u:" + p.uid] = u; });
      await st.put(o); return J({ ok: true });
    }
    if (url.pathname === "/rank/meet") { // todos da sala viram amigos entre si (quem já removeu alguém continua sem ele)
      const d = await req.json().catch(() => ({})), us = Array.isArray(d.us) ? d.us.map(String).slice(0, 16) : []; if (us.length < 2) return J({ ok: false });
      const cur = await st.get(us.map(u => "u:" + u)), o = {};
      us.forEach(u => { const x = cur.get("u:" + u) || { g: 0, w: 0, tit: 0, pts: 0, pod: 0, f: {} }; x.fr = x.fr || {}; x.hide = x.hide || {};
        us.forEach(v => { if (v !== u && !x.hide[v]) x.fr[v] = 1; }); o["u:" + u] = x; });
      await st.put(o); return J({ ok: true });
    }
    if (url.pathname === "/rank/op") { // perfil, código de amigo, adicionar e remover amigos, e a lista
      const d = await req.json().catch(() => ({})), uid = String(d.uid || ""); if (!uid) return J({ ok: false });
      const blank = () => ({ g: 0, w: 0, tit: 0, pts: 0, pod: 0, f: {} });
      let me = (await st.get("u:" + uid)) || blank(); me.fr = me.fr || {}; me.hide = me.hide || {}; const o = {};
      if (d.name) me.name = String(d.name).slice(0, 16); if (d.ph !== undefined) me.ph = String(d.ph || "").slice(0, 14000); if (d.av !== undefined) me.av = String(d.av || "").slice(0, 8);
      if (!me.code) { const A = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; for (let k = 0; k < 8; k++) { const c = Array.from({ length: 6 }, () => A[Math.floor(Math.random() * A.length)]).join(""); if (!(await st.get("c:" + c))) { me.code = c; o["c:" + c] = uid; break; } } }
      let msg = null;
      if (d.op === "add") {
        const c = String(d.code || "").toUpperCase().replace(/[^A-Z0-9]/g, ""), fid = c ? await st.get("c:" + c) : null;
        if (!fid) msg = "nf"; else if (fid === uid) msg = "self";
        else { const f = (await st.get("u:" + fid)) || blank(); f.fr = f.fr || {}; f.hide = f.hide || {}; me.fr[fid] = 1; delete me.hide[fid]; f.fr[uid] = 1; delete f.hide[uid]; o["u:" + fid] = f; msg = me.fr[fid] ? "ok:" + (f.name || "") : "ok"; }
      }
      if (d.op === "del" && d.id) { delete me.fr[d.id]; me.hide[d.id] = 1; }
      o["u:" + uid] = me; await st.put(o);
      const ids = [...new Set(Object.keys(me.fr).concat(Object.keys(me.f || {})))].filter(id => !me.hide[id] && id !== uid).slice(0, 150);
      const got = ids.length ? await st.get(ids.map(u => "u:" + u)) : new Map();
      const pub = (u, id) => ({ id, name: u.name || "?", ph: u.ph || "", av: u.av || "", g: u.g || 0, w: u.w || 0, tit: u.tit || 0, pts: u.pts || 0, pod: u.pod || 0, with: id === uid ? null : ((me.f || {})[id] || 0), fr: id !== uid && !!me.fr[id] });
      const list = [pub(me, uid)]; ids.forEach(id => { const u = got.get("u:" + id); if (u) list.push(pub(u, id)); });
      return J({ ok: true, me: uid, code: me.code, msg, list });
    }
    return J({ ok: false });
  }
  // quem saiu vira bot até voltar; os controles de anfitrião passam pra outro se o criador sair
  awayCheck(t) {
    const S = this.S, A = S.away = S.away || {}; let ch = false;
    if (t - this.since > 12000 && !S.managers.some(m => !m.cpu && this.online(m.pid, t))) this.autoPausa();
    if (S.paused && S.paused.auto && S.paused.esp.length && S.paused.esp.every(p => this.online(p, t) || !S.managers.some(m => m.pid === p))) ch = retomar(S, t) || ch; // voltou todo mundo
    S.managers.forEach((m, i) => {
      if (m.cpu) { if (A[i]) { delete A[i]; ch = true; } return; }
      const on = this.online(m.pid, t);
      if (!on && !A[i] && !S.paused && S.phase !== "lobby" && t - this.since > 12000) { A[i] = t; ch = true; addLog(S, `${m.name} saiu da sala. Um bot cuida do ${m.team || "time"} até ele voltar.`); }
      if (on && A[i]) { delete A[i]; ch = true; addLog(S, `${m.name} voltou!`); }
    });
    const on = S.managers.map((m, i) => !m.cpu && this.online(m.pid, t) ? 1 : 0).join("");
    if (S.on !== on) { S.on = on; ch = true; }
    const own = S.owner && S.managers.some(m => m.pid === S.owner) ? S.owner : null;
    if (own && S.hostPid !== own && this.online(own, t)) { S.hostPid = own; ch = true; }
    else if (!this.online(S.hostPid, t) && t - this.since > 12000) { const c = S.managers.find((m, i) => !m.cpu && !A[i] && this.online(m.pid, t)); if (c && c.pid !== S.hostPid) { S.hostPid = c.pid; ch = true; } }
    if (ch) this.commit();
  }
}

export default {
  async fetch(req, env) {
    const u = new URL(req.url); const m = u.pathname.match(/^\/room\/([A-Za-z]{4})$/);
    if (u.pathname.startsWith("/auth/")) { const r = await authRoute(req, env, u); if (r) return r; }
    if (u.pathname.startsWith("/conta/")) return contaRoute(req, env, u);
    if (u.pathname === "/user") return userRoute(req, env, u);
    if (u.pathname === "/rank") { // POST text/plain {t, op, name, ph, av, code, id}
      const H = Object.assign({ "content-type": "application/json" }, CORS); if (req.method === "OPTIONS") return new Response(null, { headers: CORS });
      let d = {}; try { d = req.method === "POST" ? JSON.parse(await req.text()) : { t: u.searchParams.get("t") }; } catch (e) { }
      const uid = await readToken(env, d.t); if (!uid) return new Response('{"ok":false,"err":"login"}', { status: 401, headers: H });
      const r = await env.ROOMS.get(env.ROOMS.idFromName("rank")).fetch(new Request("https://x/rank/op", { method: "POST", body: JSON.stringify({ uid, op: d.op, name: d.name, ph: d.ph, av: d.av, code: d.code, id: d.id }) }));
      return new Response(await r.text(), { headers: H }); }
    const ac = u.pathname.match(/^\/acct\/([A-Z0-9]{16})$/);
    if (ac) return env.ROOMS.get(env.ROOMS.idFromName("acct:" + ac[1])).fetch(req);
    if (u.pathname.startsWith("/acct/")) return new Response('{"ok":false}', { status: req.method === "OPTIONS" ? 200 : 400, headers: { "access-control-allow-origin": "*", "access-control-allow-methods": "GET, POST, OPTIONS", "access-control-allow-headers": "content-type" } });
    if (m) return env.ROOMS.get(env.ROOMS.idFromName(m[1].toUpperCase())).fetch(req);
    return new Response("Prancheta FC: servidor das salas no ar.", { headers: { "content-type": "text/plain; charset=utf-8", "access-control-allow-origin": "*" } });
  }
};
