
/* ---------- ícones desenhados (traço único, 24×24) no lugar dos emojis ---------- */
const ICO = {
  qr2: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM20 14v.01M14 20h.01M17 17h4v4h-4"/>',
  olho: '<path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  olhox: '<path d="M3 3l18 18M10.6 6.1c.5-.1.9-.1 1.4-.1 6.4 0 10 6 10 6a17 17 0 0 1-3 3.6M6.6 6.7A16.6 16.6 0 0 0 2 12s3.6 6.5 10 6.5c1.8 0 3.3-.5 4.6-1.2M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
  bola: '<circle cx="12" cy="12" r="9"/><path d="M12 7.6l3.5 2.5-1.3 4.1H9.8l-1.3-4.1z"/><path d="M12 7.6V3.2M15.5 10.1l4.2-1.4M14.2 14.2l2.6 3.6M9.8 14.2l-2.6 3.6M8.5 10.1L4.3 8.7"/>',
  chuteira: '<path d="M3 15.5V9.5h4.5l1.5 2h3.5l2-1.5h1.5c2.5 0 5 1.5 5 4v1.5z"/><path d="M3 15.5v1.5h18v-1.5M6.5 17v2.2M10.5 17v2.2M14.5 17v2.2M18.5 17v2.2M10 9.5l1.2-1.8M13 10l1.2-1.8"/>',
  celular: '<rect x="7" y="2.5" width="10" height="19" rx="2.2"/><path d="M10.5 18.2h3"/>',
  dupla: '<circle cx="8" cy="8" r="3"/><circle cx="16.5" cy="9" r="2.6"/><path d="M2.5 20c0-3.3 2.5-5.6 5.5-5.6s5.5 2.3 5.5 5.6M13.2 15c.9-.6 2-.9 3.3-.9 2.8 0 5 2.1 5 5.4"/>',
  moeda: '<circle cx="12" cy="12" r="8.5"/><path d="M14.6 9.4c-.5-.9-1.5-1.4-2.6-1.4-1.5 0-2.6.8-2.6 2s1 1.6 2.6 2 2.6.8 2.6 2-1.1 2-2.6 2c-1.1 0-2.1-.5-2.6-1.4M12 6.4v1.6M12 16v1.6"/>',
  taca: '<path d="M7 3.5h10v4.5a5 5 0 0 1-10 0z"/><path d="M7 5.5H4.2a3 3 0 0 0 3.1 4M17 5.5h2.8a3 3 0 0 1-3.1 4M12 13v3.5M8.5 20.5h7M9.5 16.5h5v4h-5z"/>',
  estrela: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
  quiz: '<circle cx="12" cy="12" r="9"/><path d="M9.4 9.4a2.6 2.6 0 1 1 3.7 2.4c-.7.3-1.1.9-1.1 1.6v.6M12 16.9v.2"/>',
  contrato: '<path d="M6 2.5h8.5l4 4v15H6z"/><path d="M14.5 2.5v4h4M9 11h7M9 14.5h4.5M13 19.2l4.2-4.2 1.6 1.6-4.2 4.2H13z"/>',
  lesao: '<path d="M4.4 15.3l10.9-10.9a3.1 3.1 0 0 1 4.3 0l0 0a3.1 3.1 0 0 1 0 4.3L8.7 19.6a3.1 3.1 0 0 1-4.3 0l0 0a3.1 3.1 0 0 1 0-4.3z"/><path d="M9.4 9.4l5.2 5.2M11 12h.01M12.6 10.4h.01M12.6 13.6h.01M14.2 12h.01"/>',
  cartas: '<rect x="4" y="7" width="11" height="14" rx="1.6"/><path d="M8 7V4.6A1.6 1.6 0 0 1 9.6 3h8.8A1.6 1.6 0 0 1 20 4.6v11.8a1.6 1.6 0 0 1-1.6 1.6H15"/>',
  bifurca: '<path d="M12 22v-8.5M12 13.5L6.5 8M12 13.5L17.5 8M6.5 8V3.5M6.5 3.5L4 6M6.5 3.5L9 6M17.5 8V3.5M17.5 3.5L15 6M17.5 3.5L20 6"/>',
  broto: '<path d="M12 21v-9.5"/><path d="M12 11.5c0-4.2-3-6.5-7.5-6.5 0 4.2 3 6.5 7.5 6.5zM12 14c0-3.3 2.6-5.5 6.5-5.5 0 3.3-2.6 5.5-6.5 5.5z"/>',
  guardasol: '<path d="M12 3a9 9 0 0 1 9 9H3a9 9 0 0 1 9-9zM12 3c-2.5 2.5-3.5 5.5-3.5 9M12 3c2.5 2.5 3.5 5.5 3.5 9M12 12v8.5M8.5 21h7"/>',
  estadio: '<path d="M2.5 10c3.2-3.4 15.8-3.4 19 0v7.5c-3.2 3.4-15.8 3.4-19 0z"/><path d="M2.5 10c3.2 3.4 15.8 3.4 19 0M6 7.6V3.5M18 7.6V3.5M4.5 3.5h3M16.5 3.5h3M12 12.5v6"/>',
  escudo: '<path d="M12 2.5l8 3v6c0 5-3.4 8.7-8 10.5-4.6-1.8-8-5.5-8-10.5v-6z"/>',
  alvo: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>',
  espadas: '<path d="M4 4l10 10M4 4h3.5M4 4v3.5M20 4L10 14M20 4h-3.5M20 4v3.5M8 13l-4 4 3 3 4-4M16 13l4 4-3 3-4-4"/>',
  carrinho: '<path d="M2.5 4h2.6l2.4 11h10.4L20.5 7.5H6.2"/><circle cx="9" cy="19.5" r="1.3"/><circle cx="17" cy="19.5" r="1.3"/>',
  casa: '<path d="M3 11l9-7 9 7v9.5H3z"/><path d="M9.5 20.5V14h5v6.5"/>',
  coroa: '<path d="M3 8l4.5 4.5L12 5l4.5 7.5L21 8l-2 11H5z"/><path d="M5 19h14"/>',
  microfone: '<rect x="9" y="2.5" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5v4M8.5 21.5h7"/>',
  aviao: '<path d="M21.5 4.5L2.5 11l6.5 2.5L21.5 4.5zM9 13.5l2.5 6.5 3-4.5M21.5 4.5L14.5 16"/>',
  coracao: '<path d="M12 20s-8.5-5.2-8.5-11.2A4.6 4.6 0 0 1 12 6.5a4.6 4.6 0 0 1 8.5 2.3C20.5 14.8 12 20 12 20z"/>',
  nota: '<rect x="2.5" y="6" width="19" height="12" rx="1.8"/><circle cx="12" cy="12" r="3"/><path d="M6 9.5v5M18 9.5v5"/>',
  livro: '<path d="M4 5.2A2.2 2.2 0 0 1 6.2 3H19.5v15.5H6.2A2.2 2.2 0 0 0 4 20.7z"/><path d="M4 20.7A2.2 2.2 0 0 1 6.2 18.5h13.3V21H6.2"/>',
  dado: '<rect x="3.5" y="3.5" width="17" height="17" rx="3.5"/><path d="M8.5 8.5h.01M15.5 8.5h.01M12 12h.01M8.5 15.5h.01M15.5 15.5h.01"/>',
  raio: '<path d="M13.5 2.5L4.5 13.5h6.5l-1 8 9-11h-6.5z"/>',
  apito: '<path d="M3 11.5a5.5 5.5 0 1 0 11 0V9h7.5V5.5H8.5A5.5 5.5 0 0 0 3 11z"/><circle cx="8.5" cy="11.5" r="1.6"/>',
  grupo: '<circle cx="12" cy="7.5" r="3"/><circle cx="5.5" cy="9.5" r="2.2"/><circle cx="18.5" cy="9.5" r="2.2"/><path d="M6.5 20.5c0-3.2 2.4-5.5 5.5-5.5s5.5 2.3 5.5 5.5M1.5 19c0-2.3 1.7-4 4-4M22.5 19c0-2.3-1.7-4-4-4"/>',
  mapa: '<path d="M3 6.5l6-2.5 6 2.5 6-2.5v13.5l-6 2.5-6-2.5-6 2.5z"/><path d="M9 4v13.5M15 6.5V20"/>',
  balao: '<path d="M4 5.5h16v10.5H10l-4.5 4v-4H4z"/>',
  relogio: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5.2l3.2 2"/>',
  bandeira: '<path d="M5 21V3.5M5 4h12.5l-2.5 4 2.5 4H5"/>',
  cadeado: '<rect x="5" y="10.5" width="14" height="10.5" rx="2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3M12 14.5v2.5"/>',
  setas: '<path d="M4 8h13l-3.5-3.5M20 16H7l3.5 3.5"/>',
  predio: '<path d="M4 21V5.5l8-3v18.5M12 21V9l8 2.5V21M7 8.5h2M7 12h2M7 15.5h2M15 14h2M15 17.5h2M2.5 21h19"/>'
};
function ico(n, cls) { return `<svg class="ico ${cls || ""}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICO[n] || ICO.bola}</svg>`; }
/* não redesenha a tela no meio de um toque/clique (senão o botão some e o clique se perde) */
const HOLD = { down: false, pend: false, at: 0 };
function holdRender(fn) { if (HOLD.down && Date.now() - HOLD.at < 1500) { HOLD.pend = fn; return true; } return false; }
document.addEventListener("pointerdown", () => { HOLD.down = true; HOLD.at = Date.now(); }, true);
["pointerup", "pointercancel"].forEach(ev => document.addEventListener(ev, () => { HOLD.down = false; if (HOLD.pend) { const f = HOLD.pend; HOLD.pend = false; setTimeout(f, 40); } }, true));
/* ================= Prancheta FC: telas e rede ================= */
initWorld(WORLD);
const $ = s => document.querySelector(s);
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const store = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { return null; } };
const MYPID = store("rfc_pid") || (() => { const p = "p" + Math.random().toString(36).slice(2, 10) + Date.now().toString(36); store("rfc_pid", p); return p; })();
let S = null;
const UI = { benchSel: {}, wsell: false, tab: "time", lg: null, comp: null, winPos: "", cardTarget: null, cardMode: null, err: "", name: store("rfc_name") || "", sel: null, flags: {}, reveal: {}, fichaClub: null, spyOpen: false };
const NET = { mode: "none", ws: null, code: null, seq: Date.now(), queue: [], tries: 0, hb: null, loop: null, off: 0 };

/* ---------- utilidades de tela ---------- */
function myIdx() { return S ? S.managers.findIndex(m => m.pid === MYPID) : -1; }
function me() { const i = myIdx(); return i >= 0 ? S.managers[i] : null; }
function isHost() { return S && (S.hostPid === MYPID || NET.mode === "local"); }
function now() { return Date.now() + (NET.off || 0); }
function toast(t) { const el = $("#toast"); el.textContent = t; el.classList.add("on"); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove("on"), 2600); }
function money(x) { return fmtM(x); }
function P(id) { return pl(S, id); }
function ovrCls(o) { return o >= 85 ? "color:var(--gold)" : o >= 78 ? "color:#e6edf6" : o >= 70 ? "color:var(--bronze)" : "color:var(--muted)"; }
function season() { return S && S.season; }
function seasonLabel(se) { se = se || season(); return se ? `${se.year}/${String(se.year + 1).slice(2)}` : ""; }
function compName(id) { const se = season(); const c = se && se.comps[id]; if (c) return c.name; if (W.L[id]) return W.L[id].name; return id; }
function mLg(m) { return leagueOf(S, m.club); }
function dlEl(d) { return `<b class="clock num" data-dl="${d || 0}">–</b>`; }
function plural(n, a, b) { return n === 1 ? a : b; }

/* ---------- rede: modo online (servidor na Cloudflare) e modo solo (tudo neste aparelho) ---------- */
function act(a) {
  if (!S) return;
  if (NET.mode === "local") { const mi = myIdx(); let ok = false; try { ok = applyAction(S, a, a.mi != null && a.t === "takebot" ? a.mi : mi, true, now()); } catch (e) { console.error(e); } if (ok) { S.rev++; saveLocal(); } render(); return ok; }
  NET.seq++; const it = { s: NET.seq, a }; NET.queue.push(it); srvSend({ t: "in", q: [it] }); return true;
}
function srvUrl(code) { return String(window.CG_SERVER).replace(/^http/, "ws").replace(/\/+$/, "") + "/room/" + code; }
function srvSend(o) { try { if (NET.ws && NET.ws.readyState === 1) NET.ws.send(JSON.stringify(o)); } catch (e) { } }
function srvConnect(code, create) {
  NET.mode = "online"; NET.code = code; store("rfc_last", code);
  let ws; try { ws = new WebSocket(srvUrl(code)); } catch (e) { return srvRetry(); }
  NET.ws = ws;
  ws.onopen = () => { NET.tries = 0; ws.send(JSON.stringify({ t: "hello", pid: MYPID, tok: store("rfc_tok") || undefined, code, create: create ? { name: UI.name } : undefined })); if (NET.queue.length) srvSend({ t: "in", q: NET.queue }); };
  ws.onmessage = ev => { let m; try { m = JSON.parse(ev.data); } catch (e) { return; } onSrv(m); };
  ws.onclose = () => { if (NET.ws === ws) { NET.ws = null; srvRetry(); } };
  clearInterval(NET.hb); NET.hb = setInterval(() => srvSend({ t: "hb" }), 15000);
}
function srvRetry() { if (NET.mode !== "online") return; NET.tries++; setTimeout(() => { if (NET.mode === "online" && !NET.ws) srvConnect(NET.code, false); }, Math.min(8000, 600 * NET.tries)); }
function onSrv(m) {
  if (m.t === "nf") { UI.err = "Sala não encontrada. Confira o código."; leaveRoom(); return; }
  if (m.t === "taken") { UI.err = "Esse código já está em uso."; leaveRoom(); return; }
  if (m.t === "S") { S = m.S; afterState(); return; }
  if (m.t === "Sd") {
    if (!S || S.rev !== m.base) { srvSend({ t: "fullS" }); return; }
    Object.entries(m.d).forEach(([k, v]) => {
      if (k === "season" && v && v.__s) { const se = S.season || (S.season = {}); Object.assign(se, v.__s); (v.__del || []).forEach(x => delete se[x]); se.comps = se.comps || {}; Object.assign(se.comps, v.__cs || {}); (v.__cdel || []).forEach(x => delete se.comps[x]); }
      else S[k] = v;
    });
    (m.del || []).forEach(k => delete S[k]); S.rev = m.rev; afterState(); return;
  }
}
function roomFull() { return !!S && S.managers.length >= 12 && !S.managers.some(m => m.cpu); }
function afterState() {
  if (S && S.now) NET.off = S.now - Date.now();
  const sq = S && S.seqs && S.seqs[MYPID]; if (sq) NET.queue = NET.queue.filter(it => it.s > sq);
  // entrou numa sala em andamento sem time: pega o lugar de um bot? (oferecido na tela)
  if (S && S.phase === "lobby" && myIdx() < 0 && NET.mode === "online" && !NET.spect && !roomFull() && (!NET.joined || Date.now() - (NET.joinT || 0) > 4000)) { NET.joined = true; NET.joinT = Date.now(); act({ t: "join", name: UI.name }); }
  if (S && me() && UI.profSent !== S.uid) { UI.profSent = S.uid; setTimeout(sendProf, 300); }
  if (S && NET.mode === "online" && me() && S.phase !== "lobby") rememberRoom();
  render();
}
function rooms() { try { return JSON.parse(store("rfc_rooms") || "[]").filter(r => Date.now() - r.t < 3 * 864e5).slice(0, 1); } catch (e) { return []; } }
function rememberRoom() { const m = me(); if (rememberRoom.k === S.code + S.phase) return; rememberRoom.k = S.code + S.phase; if (S.phase === "final") { store("rfc_rooms", JSON.stringify(rooms().filter(r => r.code !== S.code))); if (store("rfc_last") === S.code) store("rfc_last", null); return; } store("rfc_rooms", JSON.stringify([{ code: S.code, team: m.team || "", club: m.club || null, t: Date.now(), ph: S.phase }])); }
function leaveRoom() { NET.spect = false; if (NET.ws && S && S.phase === "lobby" && me()) act({ t: "leave" }); if (NET.ws) { srvSend({ t: "bye" }); try { NET.ws.close(); } catch (e) { } } NET.ws = null; NET.mode = "none"; NET.joined = false; clearInterval(NET.loop); S = null; store("rfc_last", null); render(); }
function newCode() { const A = "ABCDEFGHJKLMNPQRSTUVWXYZ"; let c = ""; for (let i = 0; i < 4; i++) c += A[Math.floor(Math.random() * A.length)]; return c; }
// modo solo: o jogo roda aqui mesmo, com bots
function startLocal(resume) {
  NET.mode = "local";
  if (resume) { try { S = JSON.parse(store("rfc_local")); } catch (e) { S = null; } }
  if (!S) { S = newGame("SOLO", MYPID, UI.name || "Presidente", "local"); S.net = "local"; for (let i = 0; i < 2; i++) applyAction(S, { t: "addbot" }, 0, true, now()); }
  setTimeout(sendProf, 100);
  clearInterval(NET.loop); NET.loop = setInterval(() => { if (!S) return; let ch = false; try { ch = gameTick(S, now()); } catch (e) { console.error(e); } if (ch) { S.rev++; saveLocal(); render(); } }, 300);
  render();
}
function saveLocal() { if (NET.mode === "local" && S) { try { store("rfc_local", JSON.stringify(S)); } catch (e) { } } }

/* ---------- relógios na tela ---------- */
setInterval(() => {
  document.querySelectorAll("[data-dl]").forEach(el => { const d = +el.dataset.dl; if (!d) { el.textContent = "–"; return; } const s = Math.max(0, Math.ceil((d - now()) / 1000)); el.textContent = s > 900 ? "∞" : s; el.classList.toggle("hot", s <= 5); });
  document.querySelectorAll("[data-bar]").forEach(el => { const [d, tot] = el.dataset.bar.split(":").map(Number); const left = Math.max(0, d - now()); el.style.width = Math.min(100, 100 * left / tot) + "%"; });
}, 250);

/* ================= PEÇAS VISUAIS ================= */
const FLAG = { "Brasil": "br", "Argentina": "ar", "Inglaterra": "gb-eng", "Espanha": "es", "França": "fr", "Alemanha": "de", "Japão": "jp", "Colômbia": "co", "Itália": "it", "Uruguai": "uy", "Estados Unidos": "us", "Holanda": "nl", "Suécia": "se", "Sérvia": "rs", "Coreia do Sul": "kr", "Equador": "ec", "Portugal": "pt", "Paraguai": "py", "Noruega": "no", "Venezuela": "ve", "Irlanda": "ie", "Bolívia": "bo", "China": "cn", "Ucrânia": "ua", "Dinamarca": "dk", "Perú": "pe", "Polónia": "pl", "Chile": "cl", "República Checa": "cz", "Bélgica": "be", "Croácia": "hr", "México": "mx", "Austrália": "au", "Roménia": "ro", "Índia": "in", "Turquia": "tr", "Arábia Saudita": "sa", "Áustria": "at", "Israel": "il", "Hungria": "hu", "Suiça": "ch", "Grécia": "gr", "Eslováquia": "sk", "Escócia": "gb-sct", "Nigéria": "ng", "Bulgária": "bg", "Senegal": "sn", "Marrocos": "ma", "Costa do Marfim": "ci", "Gana": "gh", "Chipre": "cy", "Qatar": "qa", "Emirados Árabes Unidos": "ae", "País de Gales": "gb-wls", "Bósnia-Herzegovina": "ba", "Camarões": "cm", "Mali": "ml", "Canadá": "ca", "Argélia": "dz", "Eslovénia": "si", "Irlanda do Norte": "gb-nir", "RD do Congo": "cd", "Kosovo": "xk", "Gâmbia": "gm", "Albânia": "al", "Nova Zelândia": "nz", "Finlândia": "fi", "Islândia": "is", "Jamaica": "jm", "Montenegro": "me", "Guiné": "gn", "Geórgia": "ge", "Tunísia": "tn", "Cabo Verde": "cv", "Panamá": "pa", "Burkina Faso": "bf", "Guiné Bissau": "gw", "Angola": "ao", "Suriname": "sr", "Macedónia do Norte": "mk", "Egito": "eg", "Síria": "sy", "Moldávia": "md", "Congo": "cg", "Irão": "ir", "Costa Rica": "cr", "Curacao": "cw", "Togo": "tg", "África do Sul": "za", "Haiti": "ht", "Serra Leoa": "sl", "Palestina": "ps", "Estónia": "ee", "Gabão": "ga", "Rússia": "ru", "Iraque": "iq", "Arménia": "am", "Quénia": "ke", "Martinica": "mq", "Comores": "km", "Bielorrússia": "by", "Guadalupe": "gp", "Indonésia": "id", "Mauritânia": "mr", "República Central Africana": "cf", "Trinidad e Tobago": "tt", "Jordânia": "jo", "Zimbabué": "zw", "Uganda": "ug", "Luxemburgo": "lu", "Zâmbia": "zm", "Benim": "bj", "Madagascar": "mg", "Lituânia": "lt", "Honduras": "hn", "República Dominicana": "do", "Letónia": "lv", "Hong Kong": "hk", "Granada": "gd", "Guiana": "gy", "Libéria": "lr", "Malta": "mt", "Azerbaijão": "az", "Guiné Equatorial": "gq", "Ilhas Faroe": "fo", "Uzbequistão": "uz", "Sudão": "sd", "Líbano": "lb", "Filipinas": "ph", "Burundi": "bi", "Santa Lúcia": "lc", "Tanzânia": "tz", "Ruanda": "rw", "Níger": "ne", "El Salvador": "sv", "Malawi": "mw", "Iémen": "ye", "Eritreia": "er", "Líbia": "ly", "Malásia": "my", "Somália": "so", "Liechtenstein": "li", "Moçambique": "mz", "Chade": "td", "Guatemala": "gt", "Sudão do Sul": "ss", "Afeganistão": "af", "Porto Rico": "pr", "Paquistão": "pk", "Guiana Francesa": "gf", "Antígua e Barbuda": "ag", "Bahrain": "bh", "Taipé Chinesa": "tw", "Namíbia": "na", "Gibraltar": "gi", "Tailândia": "th", "Bangladeche": "bd", "Barbados": "bb", "Singapura": "sg", "Andorra": "ad", "Bermuda": "bm", "Cazaquistão": "kz", "Cuba": "cu", "Tajiquistão": "tj", "Botsuana": "bw", "Dominica": "dm", "Quirguistão": "kg", "Coreia do Norte": "kp", "Mongólia": "mn", "Maurícias": "mu" };
const LOGO = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
<defs><linearGradient id="ag" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe08a"/><stop offset="1" stop-color="#e0a21f"/></linearGradient>
<linearGradient id="ap" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1fd08a"/><stop offset="1" stop-color="#0b8a57"/></linearGradient></defs>
<rect x="18" y="14" width="84" height="100" rx="14" fill="#0e1a2e" stroke="url(#ag)" stroke-width="4"/>
<rect x="27" y="28" width="66" height="78" rx="6" fill="url(#ap)"/>
<g stroke="#e9fff4" stroke-opacity=".55" stroke-width="1.6" fill="none"><line x1="27" y1="67" x2="93" y2="67"/><circle cx="60" cy="67" r="9"/><rect x="45" y="28" width="30" height="10"/><rect x="45" y="96" width="30" height="10"/></g>
<rect x="42" y="6" width="36" height="16" rx="5" fill="url(#ag)"/><circle cx="60" cy="10" r="3" fill="#0e1a2e"/>
<g stroke="#0e1a2e" stroke-width="4" stroke-linecap="round"><line x1="36" y1="46" x2="44" y2="54"/><line x1="44" y1="46" x2="36" y2="54"/></g>
<circle cx="78" cy="86" r="5" fill="none" stroke="#0e1a2e" stroke-width="3.5"/>
<path d="M44 58 C 52 82, 66 88, 72 84" fill="none" stroke="#ffd24a" stroke-width="3.2" stroke-dasharray="5 4" stroke-linecap="round"/>
<path d="M70 79 L76 84 L69 88 Z" fill="#ffd24a"/>
</svg>`;
const SILH = `<svg viewBox="0 0 40 44"><circle cx="20" cy="14" r="9" fill="#fff"/><path d="M2 44c1-11 8-17 18-17s17 6 18 17z" fill="#fff"/></svg>`;
function fallbackCrest(cid, size) { const c = W.C[cid]; const col = c && c.col ? c.col : ["#334", "#ccd"]; const ini = c ? c.short.replace(/[^A-Za-zÀ-ÿ0-9 ]/g, "").split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0]).join("").toUpperCase() || "FC" : "FC"; return `<span class="crestf ${size || ""}" style="--a:${col[0]};--b:${col[1] || col[0]}">${esc(ini)}</span>`; }
window.cgImgFail = (el, kind) => { const d = document.createElement("span"); d.innerHTML = kind === "crest" ? fallbackCrest(+el.dataset.c, el.dataset.s) : `<span class="${el.className} silh">${SILH}</span>`; el.replaceWith(d.firstChild); };
function crest(cid, size) { if (!W.C[cid]) return ""; return `<img class="crest ${size || ""}" src="https://tmssl.akamaized.net/images/wappen/head/${cid}.png" alt="" loading="lazy" data-c="${cid}" data-s="${size || ""}" onerror="cgImgFail(this,'crest')">`; }
function photo(p, cls) { if (!p || !p.ph) return `<span class="${cls} silh">${SILH}</span>`; return `<img class="${cls}" src="https://img.a.transfermarkt.technology/portrait/big/${p.id}-${p.ph}.jpg" alt="" loading="lazy" onerror="cgImgFail(this,'p')">`; }
function flag(nat) { const k = FLAG[nat]; return k ? `<img class="flag" src="https://flagcdn.com/w40/${k}.png" alt="" title="${esc(nat)}" loading="lazy" onerror="this.remove()">` : ""; }
function clubTag(cid, opt) { opt = opt || {}; if (!W.C[cid]) return "—"; const m = S && S.managers.find(x => x.club === cid); return `<span class="club">${crest(cid)}<span${m ? ` style="color:${m.color};font-weight:800"` : ""}>${esc(opt.short ? W.C[cid].short : W.C[cid].name)}</span>${m && !opt.noMgr ? `<span class="tagw" style="--c:${m.color}">${esc(m.name)}</span>` : ""}</span>`; }
function mgrDot(i) { const m = S.managers[i]; return m ? `<span class="tagw" style="--c:${m.color}"><span class="dot"></span>${esc(m.name)}</span>` : ""; }
const CAT_NAME = { vet: "Veterano", auge: "Auge", prom: "Promessa" };
// carta de jogador estilo FUT
function fut(p, o, x) {
  x = x || {}; if (!p) return "";
  const cls = o ? (o.cat || o.tier) : "atual";
  const label = x.label || (o ? (o.tier === "olheiro" ? "Olheiro · só você" : o.tier === "adicional" ? "Adicional" : o.cat ? `${CAT_NAME[o.cat]} · ${o.shelf}` : o.tier) : "Seu titular");
  const marks = o && o.pid ? marksHTML(o) : "";
  return `<div class="pc ${cls} ${x.cls || ""} ${marks.includes("good") ? "helps" : ""}" ${x.style ? `style="${x.style}"` : ""}>
    <div class="head"><span class="shelf">${esc(label)}</span>${o && o.shelf ? `<span class="shnum">${o.shelf}</span>` : ""}</div>
    <div class="mid"><div class="stat"><span class="ovr">${p.o}</span><span class="pos">${p.pos}</span>${flag(p.nat)}${crest(p.c)}</div>${photo(p, "photo")}</div>
    <div class="nm">${esc(p.n)}</div>
    <div class="meta"><span>${p.age} anos</span><span>· ${esc(W.C[p.c] ? W.C[p.c].short : "")}</span></div>
    ${titBadges(p, 3)}${marks}
    <div class="bars"><span>Potencial<b>${p.pot}</b></span><span>Valor<b>${money(p.v)}</b></span></div>
    ${x.price != null ? `<div class="price num">${money(x.price)}${x.priceNote ? `<small>${x.priceNote}</small>` : ""}</div>` : o ? `<div class="price num">${money(o.price)}</div>` : ""}
    ${x.foot || ""}</div>`;
}
function miniP(p, right, k) { return `<div class="mini" ${k ? `style="--k:${k}"` : ""}>${photo(p, "")}<div><b>${esc(p.n)}</b><div class="small muted row" style="gap:6px">${flag(p.nat)}${p.age} anos · ${esc(W.C[p.c] ? W.C[p.c].short : "")} · pot ${p.pot}</div></div><div style="text-align:right"><div class="o num">${p.o}</div>${right || ""}</div></div>`; }
const PITCH_XY = [[50, 89], [85, 70], [63, 75], [37, 75], [15, 70], [50, 58], [72, 44], [28, 44], [17, 22], [83, 22], [50, 14]];
function pitch(cid, newIds) {
  const { xi } = bestXI(S, cid), nw = new Set(newIds || []);
  return `<div class="pitchbox"><div class="lines"></div><div class="half"></div><div class="circ"></div><div class="box"></div><div class="box t"></div>${xi.map((id, k) => { const p = id && P(id); const [x, y] = PITCH_XY[k]; return `<div class="pp ${p && nw.has(id) ? "new" : ""}" style="left:${x}%;top:${y}%">${p ? photo(p, "") : `<span class="silh">${SILH}</span>`}<span class="o">${p ? p.o : "–"}</span><span class="n">${p ? esc(p.n.split(" ").slice(-1)[0]) : POS11[k]}</span></div>`; }).join("")}</div>`;
}

/* ================= TELAS ================= */
const PH_NAME = { lobby: "Vestiário", clubs: "Clubes", budget: "Orçamentos", draw: "Cartas", market: "Mercado", mktend: "Fim do mercado", half: "Meio da temporada", sim: "Calendário", window: "Janela", end: "Fim da temporada", summary: "Resumo", final: "Resultado final" };
const STEPS = [["Clubes", ["lobby", "clubs", "budget"]], ["Cartas", ["draw"]], ["Mercado", ["market", "mktend"]], ["Temporada", ["sim", "half", "window", "end"]], ["Resumo", ["summary", "final"]]];
function render() {
  if (holdRender(render)) return;
  const ae = document.activeElement, keep = ae && ae.id ? { id: ae.id, s: ae.selectionStart } : null;
  const key = S ? S.phase + (S.mk && S.phase === "market" ? S.mk.stage + S.mk.round : "") + (S.season ? S.season.n : "") : "home";
  const sy = key === render.key ? window.scrollY : 0; render.key = key;
  const mb = document.querySelector(".mbox"), msy = mb ? mb.scrollTop : 0;
  setApp(topBar() + `<main class="wrap">${body()}</main>` + rulesModal() + profModal() + (UI.qr && S ? qrModal() : "") + rankModal() + reactBar() + mobileNav());
  if (UI.qr && S) drawQR();
  vinheta(); recordGame();
  const cn = document.querySelector(".calstrip .cal.next"); if (cn && cn.parentElement.scrollWidth > cn.parentElement.clientWidth) cn.parentElement.scrollLeft = Math.max(0, cn.offsetLeft - cn.parentElement.offsetLeft - 130);
  const mb2 = document.querySelector(".mbox"); if (mb2) mb2.scrollTop = msy;
  if (keep) { const el = document.getElementById(keep.id); if (el) { el.focus(); if (keep.s != null && el.setSelectionRange) try { el.setSelectionRange(keep.s, keep.s); } catch (e) { } } }
  window.scrollTo(0, sy);
  const log = document.querySelector(".chat .msgs"); if (log) log.scrollTop = log.scrollHeight;
}
function topBar() {
  const m = S && me(); const si = S ? STEPS.findIndex(s => s[1].includes(S.phase)) : -1, mob = isMobile();
  const codeChip = S ? `<span class="chip">${NET.mode === "local" ? "Solo" : `${mob ? "" : "Sala "}<b>${UI.streamer ? "••••" : esc(S.code)}</b> <button class="btn sm ghost" data-a="copycode" style="min-height:26px;padding:2px 8px" title="Copiar o link da sala">🔗 ${mob ? "" : "Link"}</button>`}</span>` : "";
  const extras = `<button class="btn sm ${UI.streamer ? "red" : "ghost"}" data-a="streamer" title="Modo streamer: esconde o código da sala e as suas informações secretas">🎥${UI.streamer ? " AO VIVO" : mob ? " Modo streamer" : ""}</button>
    <div class="themes" title="Visual do jogo">${[["estadio", "Estádio"], ["tv", "Transmissão"], ["neon", "eSports"]].map(([k, t]) => `<button class="th ${UI.theme === k ? "on" : ""} th-${k}" data-a="theme" data-k="${k}" title="${t}"><i></i><span>${t}</span></button>`).join("")}</div>
    <button class="btn sm ghost" data-a="rules" data-k="how" title="Como funciona">${S && !mob ? "?" : "Como funciona"}</button>`;
  const leave = S ? `<button class="btn sm ${UI.leaveAsk ? "red" : "ghost"}" data-a="leave">${UI.leaveAsk ? (NET.mode === "local" ? "Sair? (o jogo fica salvo)" : "Sair? Um bot cuida do seu time") : "Sair"}</button>` : "";
  const pb = `<button class="pbtn" data-a="prof" title="Seu perfil"><span>${prof().photo ? `<img src="${prof().photo}" alt="">` : AV({ av: prof().av, name: UI.name })}</span>${S || mob ? "" : `<b>${esc(UI.name || "Perfil")}</b>`}</button>`;
  if (mob) return `<header class="top"><div class="wrap tm"><div class="brand" data-a="home">${LOGO}${S ? "" : `<span>Prancheta <b>FC</b></span>`}</div>${codeChip}
    ${S && S.phase !== "lobby" ? `<span class="chip ph">${esc(PH_NAME[S.phase] || "")}</span>` : ""}<span class="spacer"></span>
    ${m && m.club ? `<span class="chip">${crest(m.club)} <b>${money(m.money)}</b></span>` : ""}${pb}<button class="btn sm ghost" data-a="menu">☰</button></div>
    ${UI.menu ? `<div class="sheet" data-a="menuclose"><div class="sheetbox col" data-stop="1">${extras}${S && season() ? `<span class="chip">Temporada ${seasonLabel()}</span>` : ""}${leave}</div></div>` : ""}</header>`;
  return `<header class="top"><div class="wrap"><div class="brand" data-a="home">${LOGO}<span>Prancheta <b>FC</b></span></div>${codeChip}
    ${S && S.phase !== "lobby" ? `<div class="steps">${STEPS.map((s, k) => `<span class="${k === si ? "on" : k < si ? "done" : ""}">${s[0]}</span>`).join("")}</div>` : ""}
    <span class="spacer"></span>${pb}${extras}
    ${S && season() && S.phase !== "lobby" ? `<span class="chip">${seasonLabel()}</span>` : ""}
    ${m && m.club ? `<span class="chip">${crest(m.club)} <b>${money(m.money)}</b></span>` : ""}${leave}</div></header>`;
}
function body() {
  if (!S) return homeView();
  const v = { lobby: lobbyView, clubs: clubsView, budget: budgetView, draw: drawView, market: marketView, mktend: mktEndView, half: halfView, sim: simView, window: windowView, end: endView, summary: summaryView, final: summaryView }[S.phase];
  if (S.phase === "lobby" || !season()) return takeover() + (v ? v() : "");
  const view = UI.view || "jogo";
  const tabs = { prancheta: tacView, time: squadsTab, cartas: cardsTab, tab: tablesTab, comp: compsTab, jogos: fixturesTab, art: scorersTab, chat: chatView };
  const title = (NAV.find(n => n[0] === view) || [])[2];
  const content = view === "jogo" ? takeover() + tipBox() + (v ? v() : "") : `<div class="vhead"><h2>${title}</h2>${needsMe() ? `<button class="btn sm gold" data-a="view" data-k="jogo">⚡ É a sua vez: voltar ao jogo</button>` : ""}</div>` + (tabs[view] ? tabs[view]() : "");
  return `<div class="shell">${isMobile() ? "" : navBar()}<div class="main">${content}</div></div>`;
}
function takeover() {
  if (!S || myIdx() >= 0 || NET.mode !== "online") return "";
  if (S.phase === "lobby") return NET.spect ? `<div class="flash" style="margin-top:14px">👀 Você está assistindo esta sala. O jogo começa quando o anfitrião der início.</div>` : roomFull() ? `<div class="flash" style="margin-top:14px">👀 <b>Sala cheia</b> (12 presidentes). Você entrou como <b>espectador</b> e assiste tudo ao vivo. Se alguém sair, você entra no lugar.</div>` : "";
  if (NET.spect) return `<div class="flash" style="margin-top:14px">👀 <b>Modo público:</b> você está assistindo a partida ao vivo.</div>`;
  const free = S.managers.map((m, i) => ({ m, i })).filter(({ m, i }) => m.cpu || (S.away && S.away[i]));
  return `<div class="flash" style="margin-top:14px"><b>👀 A partida já começou: você entrou como espectador.</b> ${free.length ? "Assuma um time:" : "Todos os times têm dono."} ${free.map(({ m, i }) => { const w = !m.cpu && typeof S.away[i] === "number" ? Math.ceil((120000 - (now() - S.away[i])) / 1000) : 0; return `<button class="btn sm ${w > 0 ? "" : "gold"}" data-a="takebot" data-i="${i}" ${w > 0 ? "disabled" : ""}>${esc(m.team || m.name)}${m.cpu ? " (bot)" : w > 0 ? ` (de ${esc(m.name)}: livre em ${w}s)` : ` (de ${esc(m.name)})`}</button>`; }).join(" ")}</div>`;
}
function readyBar(label) {
  const i = myIdx(), r = i >= 0 && S.ready[i];
  return `<div class="row" style="margin-top:16px">${i >= 0 ? `<button class="btn ${r ? "" : "gold"} big" data-a="ready" ${r ? "disabled" : ""}>${r ? "Esperando os outros..." : label}</button>` : ""}${isHost() ? `<button class="btn ghost" data-a="next">Avançar para todos</button>` : ""}<span class="muted small">${S.managers.filter((m, k) => S.ready[k] || isBot(S, k)).length}/${S.managers.length} prontos</span></div>`;
}

/* ---------- início ---------- */
function stars() { if (stars.c) return stars.c; const all = Object.values(W.P).filter(p => p.ph).sort((a, b) => b.o - a.o || b.pot - a.pot); const f = (a, b) => all.find(p => p.age >= a && p.age <= b); return (stars.c = [f(30, 40), f(24, 29), f(16, 21)].filter(Boolean)); }
function inviteView() {
  return `<section class="invwrap"><div class="card col play invcard" id="jogar"><span class="kick">Você foi convidado</span><h2>Sala <b class="num">${esc(UI.invite)}</b></h2><label class="f" for="nm">Seu nome<input type="text" id="nm" maxlength="16" value="${esc(UI.name)}" placeholder="Ex.: Igão" autocomplete="off" enterkeyhint="go"></label><div class="f">Camisa do presidente${kitPicker(prof().av, UI.name).replace(/data-a="av"/g, 'data-a="pav"')}</div><input type="hidden" id="code" value="${esc(UI.invite)}"><button class="btn gold big" data-a="join">Entrar na sala</button><div class="err">${esc(UI.err)}</div><button class="btn sm ghost" data-a="noinv">Ver o jogo ou criar outra sala</button></div></section>`;
}
function homeView() {
  if (UI.invite && !NET.code) return inviteView();
  const last = store("rfc_last"), hasLocal = !!store("rfc_local");
  const tiers = [{ cat: "vet", shelf: 1 }, { cat: "auge", shelf: 1 }, { cat: "prom", shelf: 1 }];
  const top = Object.values(W.P).filter(p => p.ph).sort((a, b) => b.o - a.o).slice(0, 24);
  const steps = [[ico("estadio"), "Clube", "Escolha a liga e o clube. O orçamento depende do tamanho do time.", "var(--gold)"], ["🃏", "Draft de cartas", "Missões da diretoria, dinheiro que entra ou sai e uma coringa secreta.", "var(--blue)"], [ico("setas"), "Mercado", "Uma posição por vez: vende ou mantém, depois escolha secreta.", "var(--silver)"], [ico("predio"), "Leilão", "Dois no mesmo jogador? Quem paga mais leva.", "var(--bronze)"], [ico("relogio"), "Temporada", "O mundo inteiro simulado mês a mês, com sorteios e mata-mata.", "var(--pitch)"], [ico("taca"), "Resenha", "Títulos, prêmios, missões e a roleta do azar decidem o campeão.", "var(--violet)"]];
  return `<section class="hero2"><div class="lights"><i></i><i></i></div><div class="hcol">
    <div class="hbrand">${LOGO}<span>Prancheta <b>FC</b></span></div>
    <h1>Pega um time ruim<br>e <em>faz ele ganhar.</em></h1>
    <p>Igual aqueles vídeos de reconstrução, mas contra os amigos. Todo mundo pega um clube da mesma liga, refaz o elenco posição por posição e briga no leilão quando dois querem o mesmo cara. Depois a temporada roda inteira e a resenha começa.</p>
    <div class="row hcta"><a class="btn gold big" href="#jogar">Jogar agora</a><button class="btn big" data-a="rules" data-k="how">Como funciona</button><button class="btn ghost" data-a="rank">${ico("estrela")} Ranking</button><button class="btn ghost" data-a="friends">${ico("grupo")} Amigos</button><button class="btn ghost" data-a="rules" data-k="cards">Todas as cartas</button></div>
    <div class="hstats"><div><b class="num">${Object.keys(W.C).length}</b><span>clubes</span></div><div><b class="num">${Object.keys(W.L).length}</b><span>ligas</span></div><div><b class="num">${(Object.keys(W.P).length / 1000).toFixed(1).replace(".", ",")} mil</b><span>jogadores</span></div><div><b class="num">FC 27</b><span>over e valores reais</span></div></div></div>
    <div class="fan">${stars().map((p, k) => fut(p, Object.assign({ price: priceOf(S || { B0: 300 }, p) }, tiers[k]))).join("")}</div></section>
  <div class="marquee"><div class="mtrack">${top.concat(top).map(p => `<span class="mq">${photo(p, "mqp")}<b>${esc(p.n.split(" ").slice(-1)[0])}</b><i class="num">${p.o}</i></span>`).join("")}</div></div>
  <div class="sec"><h2>Como é uma partida</h2></div>
  <div class="how2">${steps.map(([ic, t, d, c], k) => `<div style="--c:${c}"><span class="hn">${k + 1}</span><span class="hi">${ic}</span><b>${t}</b><span>${d}</span></div>`).join("")}</div>
  ${UI.invite ? `<div class="flash invite" style="margin-top:18px">${ico("casa")} Você foi convidado para a sala <b>${esc(UI.invite)}</b>. Coloque seu nome abaixo e clique em <b>Entrar</b>.</div>` : ""}
  <div class="grid2" id="jogar" style="margin-top:22px"><div class="card col play on">
    <div class="row"><span class="pi">${ico("grupo")}</span><div><h3>Jogar online</h3><span class="muted small">Crie uma sala e mande o código para os amigos.</span></div></div>
    <label class="f" for="nm">Seu nome<input type="text" id="nm" maxlength="16" value="${esc(UI.name)}" placeholder="Ex.: Igão"></label>
    ${window.CG_SERVER ? `<div class="row"><button class="btn gold big" data-a="create">Criar sala</button><span class="muted small">ou</span><input type="text" id="code" maxlength="4" placeholder="Código" value="${esc(UI.invite || "")}" style="max-width:130px;text-transform:uppercase"><button class="btn" data-a="join">Entrar</button></div>
    ${rooms().length ? `<div class="recent"><div class="small muted">Voltar para uma sala</div>${rooms().slice(0, 3).map(r => `<button class="btn sm" data-a="rejoin" data-k="${esc(r.code)}">${r.club ? crest(r.club) : ""} ${UI.streamer ? "••••" : esc(r.code)}${r.team ? ` · ${esc(r.team)}` : ""}</button>`).join("")}</div>` : last ? `<button class="btn sm ghost" data-a="rejoin">Voltar para a sala ${UI.streamer ? "••••" : esc(last)}</button>` : ""}` : `<p class="muted small" style="margin:0">O servidor das salas não está configurado nesta versão. Dá pra jogar sozinho contra bots.</p>`}
    <div class="err">${esc(UI.err)}</div></div>
  <div class="card col play"><div class="row"><span class="pi">${ico("dado")}</span><div><h3>Jogar sozinho</h3><span class="muted small">Você contra bots, tudo neste aparelho. Bom para treinar.</span></div></div>
    <div class="row" style="margin-top:auto"><button class="btn big" data-a="solo">Novo jogo solo</button>${hasLocal ? `<button class="btn ghost" data-a="resume">Continuar o jogo salvo</button>` : ""}</div></div></div>
  <div class="feat">${[[ico("espadas"), "Clássico ao vivo", "Jogo entre amigos lance a lance"], [ico("dado"), "Roleta do azar", "Missão falhou? Gira a roleta"], [ico("lesao"), "Lesões e propostas", "O elenco vive durante a temporada"], [ico("raio"), "Modo rápido", "Uma partida em uns 20 minutos"]].map(([i, t, d]) => `<div><span>${i}</span><b>${t}</b><small>${d}</small></div>`).join("")}</div>`;
}
function seg(key, cur, opts, dis) { return `<div class="seg">${opts.map(([v, t]) => `<button data-a="set" data-k="${key}" data-v="${v}" class="${String(cur) === String(v) ? "on" : ""}" ${dis ? "disabled" : ""}>${t}</button>`).join("")}</div>`; }
function lobbyView() {
  const st = S.settings, h = isHost(), dis = !h, L = st.league && W.L[st.league];
  return banner("Vestiário", NET.mode === "online" ? `Sala ${UI.streamer ? "••••" : esc(S.code)}` : "Jogo solo", NET.mode === "online" ? "Manda o link pros amigos: quem abrir entra direto na sala." : "Você contra bots. Ajuste as regras e comece.", `${NET.mode === "online" ? `<button class="btn sm gold" data-a="copycode">🔗 ${isMobile() ? "Enviar link da sala" : "Copiar link da sala"}</button><button class="btn sm" data-a="qr">${ico("qr2")} QR code</button>` : ""}<span class="pill">${S.managers.length}/12 presidentes</span><span class="pill">${st.mode === "career" ? "Carreira" : "Uma temporada"}</span><span class="pill">${L ? esc(L.name) : "Liga sorteada"}</span>`) +
  `<div class="card col lgcard"><div class="row"><h3>Liga</h3><span class="spacer"></span>${L ? `<span class="row" style="gap:8px">${flag(L.country)}<b style="font:900 24px var(--display)">${esc(L.name)}</b><span class="muted small">${esc(L.country)}</span></span>` : `<b style="font:900 24px var(--display)">🎲 Sorteada no começo</b>`}${h ? `<button class="btn sm ${UI.lgOpen ? "gold" : ""}" data-a="lgopen">${UI.lgOpen ? "Fechar" : "Trocar liga"}</button>` : ""}</div>${UI.lgOpen && h ? leaguePicker(dis) : L ? `<div class="crests big">${lgInfo(L.id).top.map(c => crest(c, "lg")).join("")}<span class="muted small">${lgInfo(L.id).n} clubes</span></div>` : ""}</div>` +
  `<div class="flash row" style="margin-top:12px"><span>Primeira vez? Leia como funciona antes de começar.</span><span class="spacer"></span><button class="btn sm gold" data-a="rules" data-k="how">Como funciona</button><button class="btn sm ghost" data-a="rules" data-k="cards">Todas as cartas</button></div><div class="side"><div class="col">
    <div class="card col"><div class="row"><h3>Regras</h3>${h ? "" : `<span class="muted small">(quem criou a sala escolhe)</span>`}</div>
      <label class="f">Modo${seg("mode", st.mode, [["one", "Uma temporada (ouro, prata e bronze)"], ["career", "Carreira (veteranos, auge e promessas)"]], dis)}</label>
      ${st.mode === "career" ? `<label class="f">Temporadas${seg("seasons", st.seasons, [[2, "2"], [3, "3"], [5, "5"], [10, "10"], [0, "Sem fim"]], dis)}</label>` : ""}
      <div class="grid2"><label class="f">Clubes${seg("pick", st.pick, [["choose", "Cada um escolhe"], ["random", "Aleatório"]], dis)}</label>
      <label class="f">Orçamento${seg("budget", st.budget, [["club", "Depende do clube"], ["equal", "Igual para todos"]], dis)}</label>
      <label class="f">Tempo para decidir${seg("timer", st.timer, [[0, "Rápido"], [1, "Normal"], [2, "Com calma"]], dis)}</label>
      <label class="f">Janela no meio da temporada${seg("window", st.window ? 1 : 0, [[1, "Sim"], [0, "Não"]], dis)}</label>
      <label class="f">Carta universal${seg("universal", st.universal ? 1 : 0, [[1, "Sim"], [0, "Não"]], dis)}</label>
      <label class="f">Ritmo${seg("fast", st.fast ? 1 : 0, [[0, "Normal"], [1, "Rápido (~20 min)"]], dis)}</label></div>
      <p class="muted small" style="margin:0">Cartas por jogador: 2 presidenciais, 2 financeiras e 1 coringa por temporada, num draft com ordem sorteada. No mercado tem uma opção por presidente em cada rodada. Venda em ordem, um de cada vez; se o tempo acabar, o jogo decide. Missão não cumprida: ${st.mode === "career" ? "roleta do azar (multas, perder jogador, ficar sem janela...)" : "crise com a diretoria (−2 de força na temporada)"}.</p>
    </div>
    ${lobbyPeople()}</div>
    <div class="col">${chatBox()}</div></div>`;
}
function clubsView() {
  const m = me(), L = W.L[S.lg];
  const clubs = W.byLeague[S.lg].map(c => ({ c, v: squadValue(S, c), s: teamStr(S, c) })).sort((a, b) => b.v - a.v);
  const humansLeft = S.managers.filter((x, i) => !x.club && !isBot(S, i)).length;
  return banner(`${esc(L.country)} · escolha do clube`, esc(L.name), `Cada presidente escolhe um clube. ${humansLeft ? "Os bots escolhem depois que todos os jogadores escolherem." : "Agora é a vez dos bots."}`, dlEl(S.deadline), "var(--gold)") +
  `<div class="row" style="margin-bottom:12px">${S.managers.map(x => `<span class="tagw" style="--c:${x.color}"><span class="dot"></span>${esc(x.name)}: ${x.club ? esc(W.C[x.club].short) : "escolhendo..."}</span>`).join("")}</div>
  <div class="clubgrid">${clubs.map(({ c, v, s }) => { const t = S.managers.find(x => x.club === c); const col = (W.C[c].col || ["#334", "#ccd"]); return `<div class="clubtile ${t ? "taken" : ""}" style="--k1:${col[0]};--k2:${col[1] || col[0]};${t ? `--c:${t.color}` : ""}">${crest(c, "lg")}<b>${esc(W.C[c].name)}</b><div class="small muted">Força <b class="num" style="color:var(--gold);font-size:18px">${s.toFixed(1)}</b> · elenco ${money(v)}</div><div class="small muted">Orçamento ≈ ${money(Math.round(v * 0.32 / 5) * 5)} a ${money(Math.round(v * 0.58 / 5) * 5)}</div>${t ? mgrDot(S.managers.indexOf(t)) : m && !m.club ? `<button class="btn sm gold" data-a="club" data-c="${c}">Escolher</button>` : ""}</div>`; }).join("")}</div>`;
}
function budgetView() {
  const se = season(); const maxS = Math.max(...S.managers.map(m => teamStr(S, m.club)));
  return banner(se.n > 1 ? `Temporada ${seasonLabel()}` : "Pré-temporada", se.n > 1 ? "Novos orçamentos" : "Os orçamentos", se.n > 1 ? "Sobra + receita do clube + premiação − multas da roleta do azar." : "Depende do tamanho do clube, com um sorteio em cima. Agora é ver quem tem bala na agulha.", dlEl(S.deadline), "var(--gold)") +
  youthBox() + (se.n > 1 ? growthBox((S.growth || []).filter(g => g[3] === myIdx() || myIdx() < 0), "Evolução na pré-temporada", "Quem subiu e quem caiu de over no seu elenco.") : "") +
  (se.n > 1 && S.prevSeason && S.prevSeason.moves.some(x => S.managers.some(m => m.club === x[0])) ? `<div class="flash">${S.prevSeason.moves.filter(x => S.managers.some(m => m.club === x[0])).map(x => `${esc(W.C[x[0]].name)} ${x[1] === "up" ? "subiu" : "caiu"} de divisão.`).join(" ")}</div>` : "") +
  `<div class="grid3">${S.managers.map((m, i) => { const x = xiStats(S, m.club), s = teamStr(S, m.club); return clubCard(m, i, `
    <div class="big-n num" style="color:var(--gold);font-size:56px">${money(m.money)}</div>
    ${m.last ? `<div class="small muted">Sobra ${money(m.last.sobra)} + receita ${money(m.last.base)} + premiação ${money(m.last.prize)}${m.last.titles ? ` + títulos ${money(m.last.titles)}` : ""}${m.last.fine ? ` <span class="bad">− roleta ${money(m.last.fine)}</span>` : ""}</div>` : ""}
    <div class="small row" style="justify-content:space-between"><span>Força do time</span><b class="num" style="font-size:20px">${s.toFixed(1)}</b></div><div class="gauge"><i style="width:${Math.max(8, 100 - (maxS - s) * 8)}%"></i></div>
    <div class="row"><span class="pill">Média ${x.avg.toFixed(1)}</span><span class="pill">Idade ${x.age.toFixed(1)}</span><span class="pill">${esc(W.L[mLg(m)].name)}</span></div>
    <div class="st ${S.ready[i] || isBot(S, i) ? "on" : ""}">${S.ready[i] || isBot(S, i) ? "✓ Pronto" : "..."}</div>`); }).join("")}</div>
  ${readyBar("Ir para o draft das cartas")}`;
}
const KIND = { uni: ["Carta universal", "Vale para todo mundo nesta temporada.", "uni"], pres: ["Cartas presidenciais", "Metas da diretoria. Todo mundo vê.", "pres"], fin: ["Cartas financeiras", "Metade boas, metade ruins. Todo mundo vê.", "fin"], cor: ["Cartas coringa", "Secretas: só você vê a sua.", "cor"] };
function presTxt(m, c) { if (c.uni) { const u = UNI[c.k.slice(4)]; return u ? u.txt : c.k; } const d = PRES[c.k]; return d ? d.txt(W.L[mLg(m)], S, m) : c.k; }
function presFace(m, c) {
  const [k, t] = presStatus(m, c);
  return `<div class="face pres mission ${c.st || ""} ${k}"><div class="row" style="justify-content:space-between"><b>${c.uni ? "Meta universal" : "Missão da diretoria"}</b><span class="mst ${k}">${c.st === "ok" ? "✓ " : c.st === "fail" ? "✗ " : ""}${esc(t)}</span></div><div class="mtx">${esc(presTxt(m, c))}</div></div>`;
}
function drawView() {
  const d = S.draft, i = myIdx(), info = KIND[d.kind], my = d.turn === i, turnM = S.managers[d.turn];
  let deck = "";
  if (d.kind === "uni") deck = d.uni.map((u, k) => `<button class="fd uni" data-a="draw" data-n="${k + 1}" ${my ? "" : "disabled"}>${k + 1}</button>`).join("");
  else deck = S.pools[d.kind].map((x, k) => { const taken = x.by != null; const w = taken ? S.managers[x.by] : null; return `<button class="fd ${d.kind} ${taken ? "taken" : ""}" data-a="draw" data-n="${k + 1}" ${my && !taken ? "" : "disabled"}>${k + 1}${w ? `<span class="who" style="--c:${w.color}">${esc(w.name)}</span>` : ""}</button>`; }).join("");
  return banner(d.stage === 1 ? "Draft de cartas · começo do mercado" : "Draft de cartas · meio do mercado", info[0], info[1] + (d.stage === 2 ? " Ordem invertida: quem escolheu por último começa." : ""), dlEl(d.deadline), { uni: "var(--blue)", pres: "var(--gold)", fin: "var(--pitch)", cor: "var(--violet)" }[d.kind]) +
  `<div class="felt col"><div class="order" style="justify-content:center">${d.kind === "uni" ? `<span class="now" style="--c:${turnM.color}">${esc(turnM.name)} vira a carta universal</span>` : d.order.map((k, n) => `<span class="${n === d.i ? "now" : ""}" style="--c:${S.managers[k].color}"><i>${n + 1}</i>${esc(S.managers[k].name)}</span>`).join("")}</div>
    <div style="text-align:center">${my ? `<b style="font:900 30px var(--display);color:var(--gold)">SUA VEZ!</b> <span>Escolha um número.</span>` : `<span>Vez de <b style="color:${turnM.color}">${esc(turnM.name)}</b>...</span>`}</div>
    <div class="deck">${deck}</div></div>
  ${i >= 0 ? myCards(i) : ""}${cardsBoard()}`;
}
function myCards(i) {
  const m = S.managers[i], cs = m.cor.filter(c => !c.used);
  return `<div class="sec"><h2>Suas cartas</h2></div>
    ${m.pres.length ? `<div class="grid2">${m.pres.map(c => presFace(m, c)).join("")}</div>` : ""}
    <div class="cards" style="margin-top:12px">
    ${m.fin.map(f => `<div class="face fin ${f.amt < 0 ? "neg" : ""}"><b>Financeira</b><div class="small">${esc(f.t)}</div><div class="amt num">${f.amt >= 0 ? "+" : "−"}${money(Math.abs(f.amt))}</div></div>`).join("")}
    ${cs.map(c => hideSecret() ? secretBox("Coringa escondida") : `<div class="face cor"><b>${esc(COR[c.k].name)}</b><div class="small">${esc(COR[c.k].txt)}</div><div class="small muted">Quando: ${esc(COR[c.k].when)}</div></div>`).join("")}
    ${!m.pres.length && !m.fin.length && !cs.length ? `<div class="muted">Nenhuma carta ainda.</div>` : ""}</div>`;
}
function cardsBoard() {
  return `<div class="sec"><h2>Cartas na mesa</h2></div>
  ${S.uni ? `<div class="face uni" style="margin-bottom:12px"><b>Universal</b><div>${esc(UNI[S.uni].txt)}</div></div>` : ""}
  <div class="grid3">${S.managers.map((m, i) => `<div class="card col" style="border-top:4px solid ${m.color}"><div class="row">${crest(m.club)}<b>${esc(m.team)}</b><span class="muted small">${esc(m.name)}</span><span class="spacer"></span><span class="num" style="font-size:22px;color:var(--gold)">${money(m.money)}</span></div>
    ${m.pres.map(c => `<div class="mline ${c.st || ""}"><span>📋</span><span>${esc(presTxt(m, c))}</span>${c.st ? `<b class="${c.st === "ok" ? "ok" : "bad"}">${c.st === "ok" ? "✓" : "✗"}</b>` : ""}</div>`).join("") || `<div class="muted small">Sem missão ainda.</div>`}
    ${m.fin.map(f => `<div class="small">💰 ${esc(f.t)}: <b class="${f.amt >= 0 ? "ok" : "bad"}">${f.amt >= 0 ? "+" : "−"}${money(Math.abs(f.amt))}</b></div>`).join("")}
    <div class="small muted">Coringa na mão: ${m.cor.filter(c => !c.used).length}${m.cor.some(c => c.used) ? ` · já usou: ${m.cor.filter(c => c.used).map(c => COR[c.k].name).join(", ")}` : ""}</div></div>`).join("")}</div>`;
}
function marketView() {
  const mk = S.mk, i = myIdx(), m = me();
  const stTxt = { bench: "Reservas: vende ou fica?", pos: "Escolha da posição", sell: "Vender ou manter o titular", cat: "Veteranos, auge ou promessas? (secreto)", pick: "Escolha secreta", auction: "Leilão!", repick: "Segunda chance", result: "Resultado da rodada" }[mk.stage] || "";
  const done = mk.log.map(l => l.pos);
  const bar = `<div class="roundbar">${(mk.all || MARKET_POS).map(p => `<span class="${p === mk.pos && mk.stage !== "pos" ? "now" : done.includes(p) ? "done" : ""}">${p === "ZAG2" ? "ZAG 2" : p}</span>`).join("")}</div>`;
  const head = `<div class="sec"><h2>${mk.stage === "bench" ? "Pré-mercado" : `Rodada ${Math.max(1, mk.round)}/${(mk.all || MARKET_POS).length}`}</h2>${mk.pos && mk.stage !== "pos" ? `<span class="pill you">${esc(POS_NAME[realPos(mk.pos)])}${mk.pos === "ZAG2" ? " (2º)" : ""}</span>` : ""}<span class="muted small">${stTxt}</span>${mk.stage !== "auction" ? dlEl(mk.deadline) : ""}</div>${bar}`;
  const v = { bench: benchStage, pos: posStage, sell: sellStage, cat: catStage, pick: pickStage, auction: auctionStage, repick: repickStage, result: resultStage }[mk.stage];
  return head + `<div class="side" style="margin-top:14px"><div class="col">${v ? v(i) : ""}${i >= 0 ? corPanel(i) : ""}</div><div class="col">${i >= 0 ? missionsPanel(i) : ""}${mgrPanel()}${i >= 0 ? `<div class="card col"><div class="row"><h3>Seu time</h3><span class="spacer"></span><span class="pill">média ${xiStats(S, m.club).avg.toFixed(1)}</span></div>${pitch(m.club, mk.buys[i].map(b => b.pid))}</div>` : ""}</div></div>`;
}
function mgrPanel() {
  const mk = S.mk;
  return `<div class="mgrs">${S.managers.map((m, i) => {
    let st = "";
    if (mk && S.phase === "market") {
      if (mk.blocked && mk.blocked[i] != null) st = `<span class="st bad">bloqueado</span>`;
      else if (mk.stage === "sell") st = `<span class="st ${mk.sell[i] != null ? "on" : ""}">${mk.forced[i] != null ? "venda forçada · " : ""}${mk.sell[i] != null ? "decidiu" : "pensando..."}</span>`;
      else if (mk.stage === "cat") st = `<span class="st ${mk.cats[i] !== undefined ? "on" : ""}">${mk.cats[i] !== undefined ? "escolheu" : "pensando..."}</span>`;
      else if (mk.stage === "pick") st = `<span class="st ${mk.picks[i] != null ? "on" : ""}">${mk.cats[i] ? CATS[mk.cats[i]] + " · " : ""}${mk.picks[i] != null ? "escolheu" : "pensando..."}</span>`;
      else if (mk.stage === "pos" && mk.chooser === i) st = `<span class="st on">escolhe a posição</span>`;
      else if (mk.stage === "bench") st = `<span class="st ${mk.benchDone[i] ? "on" : ""}">${mk.benchDone[i] ? "decidiu" : "pensando..."}</span>`;
    }
    if (S.away && S.away[i]) st += ` <span class="st">(fora, bot no lugar)</span>`;
    return `<div class="mgr ${m.pid === MYPID ? "me" : ""}" style="--c:${m.color}"><div class="t"><span class="club">${crest(m.club)}<span>${esc(m.team)}</span></span><span class="money">${money(m.money)}</span></div><div class="row" style="justify-content:space-between"><span class="small muted row" style="gap:6px">${onDot(i)}${avHTML(m, "sm")}${esc(m.name)}${m.cpu ? " · bot" : ""}</span>${st}</div></div>`;
  }).join("")}</div>`;
}
function benchStage(i) {
  const mk = S.mk; if (i < 0) return `<div class="card muted">Os presidentes estão decidindo o destino dos reservas.</div>`;
  if (mk.benchDone[i]) return `<div class="flash">Feito! Esperando os outros...</div>`;
  const sel = UI.benchSel;
  return `<div class="card col"><h3>Os 3 reservas mais caros</h3><p class="muted small" style="margin:0">Como no vídeo: antes do mercado, decida quem fica e quem vaza. O dinheiro entra na hora.</p>
   <div class="cards three">${mk.bench[i].map(id => { const p = P(id); const on = !!sel[id]; return fut(p, null, { label: on ? "Vai vazar" : "Reserva", cls: on ? "dim" : "", price: sellPrice(S, p), priceNote: "se vender", foot: `<button class="btn ${on ? "red" : ""}" data-a="benchsel" data-p="${id}">${on ? "Desfazer" : "Vender"}</button>` }); }).join("")}</div>
   <button class="btn gold big" data-a="benchok">Confirmar (${Object.keys(sel).filter(k => sel[k] && mk.bench[i].includes(+k)).length} ${plural(Object.keys(sel).filter(k => sel[k]).length, "venda", "vendas")})</button></div>`;
}
function posStage(i) {
  const mk = S.mk, c = mk.chooser;
  if (c === i) return `<div class="card col"><h3>Sua vez de escolher a posição</h3><div class="row">${mk.left.map(p => `<button class="btn" data-a="pos" data-p="${p}">${esc(POS_NAME[realPos(p)])}${p === "ZAG2" ? " (2º)" : ""}</button>`).join("")}</div></div>`;
  return `<div class="card"><b style="color:${S.managers[c].color}">${esc(S.managers[c].name)}</b> está escolhendo a posição. Faltam: ${mk.left.map(p => POS_NAME[realPos(p)] + (p === "ZAG2" ? " (2º)" : "")).join(", ")}.</div>`;
}
function othersAt(i) { const mk = S.mk; return S.managers.map((m, k) => { if (k === i) return ""; const s = starterAt(S, k, mk.pos); const q = s && P(s); return `<div class="small row" style="gap:6px">${mgrDot(k)} ${q ? `${esc(q.n)} <b class="num">${q.o}</b> <span class="muted">(${money(q.v)})</span>` : "sem titular"}${mk.sell[k] != null ? (mk.sell[k] ? " · <span class='bad'>vende</span>" : " · fica") : ""}</div>`; }).join(""); }
function sellStage(i) {
  const mk = S.mk, turn = mk.sellTurn, my = turn === i;
  const head = `<div class="card col"><div class="row"><b>Ordem (sentido horário)</b><span class="muted small">Cada um decide na sua vez. Tempo esgotado: o jogo decide.</span></div>${sellQueue()}</div>`;
  if (i < 0 || !my) {
    const tm = turn != null ? S.managers[turn] : null, ts = tm && starterAt(S, turn, mk.pos), tp = ts && P(ts);
    const mine = i >= 0 && mk.sell[i] != null ? `<div class="flash">Você decidiu: ${mk.sell[i] ? "vender" : "manter"}.</div>` : i >= 0 && mk.blocked[i] != null ? `<div class="warn">Você foi bloqueado por ${esc(S.managers[mk.blocked[i]].name)} e está fora desta rodada.</div>` : "";
    return head + mine + (tm ? `<div class="grid2">${tp ? fut(tp, null, { label: `Titular de ${tm.name}`, price: sellPrice(S, tp), priceNote: "se vender" }) : `<div class="card">${esc(tm.name)} não tem titular nesta posição.</div>`}<div class="card col turn"><h3 style="color:${tm.color}">${esc(tm.name)} está decidindo</h3><div class="row">${dlEl(mk.deadline)}<span class="muted small">segundos</span></div>${mk.forced[turn] != null ? `<div class="warn small">Venda forçada por ${esc(S.managers[mk.forced[turn]].name)}.</div>` : ""}</div></div>` : "") + optionsPreview();
  }
  const st = starterAt(S, i, mk.pos), p = st && P(st), forced = mk.forced[i] != null, cap = S.uni === "capitao" && st === captainOf(S, i), sale = p ? sellPrice(S, p) : 0;
  return head + `<div class="grid2"><div>${p ? fut(p, null, { label: "Seu titular", price: sale, priceNote: "se vender" }) : `<div class="card">Você não tem titular nesta posição.</div>`}</div>
   <div class="card col turn"><h3>Sua vez: vende ou fica?</h3><div class="row">${dlEl(mk.deadline)}<span class="muted small">segundos</span></div>${forced ? `<div class="warn">Venda forçada por ${esc(S.managers[mk.forced[i]].name)}: você tem que vender.</div>` : ""}${cap ? `<div class="warn small">Universal: o capitão (titular mais caro) não pode ser vendido.</div>` : ""}
     <p class="muted small" style="margin:0">Dá pra ir ao mercado mesmo sem vender. Se vender e não contratar ninguém, entra o reserva.</p>
     ${p && !cap ? `<button class="btn red big" data-a="sell" data-v="1">Vender por ${money(sale)}</button>${hasCor(S, i, "valor") ? `<button class="btn" data-a="sell" data-v="1" data-valor="1">Vender com Valor superfaturado: ${money(sellPrice(S, p, true))}</button>` : ""}` : ""}
     ${forced && p ? "" : `<button class="btn green big" data-a="sell" data-v="0">${p ? "Manter" : "Seguir"}</button>`}
     <div class="col" style="gap:4px"><div class="muted small">Titulares dos outros:</div>${othersAt(i)}</div></div></div>${optionsPreview()}`;
}
function optionsPreview() { const mk = S.mk; return `<div class="sec" style="margin-top:8px"><h3>Opções desta rodada</h3><span class="muted small">${mk.opts.length} opções. A escolha abre depois que todos decidirem.</span></div>${mk.style === "cat" ? catColumns(-1) : `<div class="cards three">${mk.opts.map((o, k) => { const fs = flipStyle(k); return fut(P(o.pid), o, { style: fs, cls: fs ? "flipin" : "" }); }).join("")}</div>`}`; }
/* ---------- revelação da tabela: som e confete ---------- */
function catColumns(i) {
  const mk = S.mk, m = i >= 0 ? S.managers[i] : null;
  return `<div class="grid3">${Object.keys(CATS).map(c => { const os = mk.opts.filter(o => o.cat === c); const can = m && os.some(o => o.price <= m.money); return `<div class="catcol ${c}"><h3>${CATS[c]} <span class="muted small">${os.length} opções</span></h3>${os.map(o => miniP(P(o.pid), `<div class="small num" style="font-size:15px">${money(o.price)}</div>`) + marksHTML(o, true)).join("")}
    ${i >= 0 && mk.stage === "cat" && mk.cats[i] === undefined && mk.blocked[i] == null ? `<button class="btn ${can ? "gold" : ""}" data-a="cat" data-c="${c}" ${os.length && can ? "" : "disabled"}>${can ? `Ir em ${CATS[c]}` : "Sem dinheiro"}</button>` : ""}</div>`; }).join("")}</div>`;
}
// presidencial: missão da diretoria, com progresso
function catStage(i) {
  const mk = S.mk;
  const spy = i >= 0 && mk.spy[i] != null ? hideSecret() ? secretBox("Resultado do espião") : `<div class="flash">Espião: ${esc(S.managers[mk.spy[i]].name)} ${mk.cats[mk.spy[i]] === undefined ? "ainda não escolheu" : mk.cats[mk.spy[i]] ? `vai em ${CATS[mk.cats[mk.spy[i]]]}` : "não vai ao mercado"}.</div>` : "";
  if (i >= 0 && mk.blocked[i] != null) return `<div class="warn">Você foi bloqueado e está fora desta rodada.</div>${catColumns(-1)}`;
  const done = i >= 0 && mk.cats[i] !== undefined;
  return `${spy}${done ? `<div class="flash">Você escolheu: <b>${hideSecret() ? "••••" : mk.cats[i] ? CATS[mk.cats[i]] : "não ir ao mercado"}</b>. Esperando os outros...</div>` : i >= 0 ? `<div class="row"><span class="muted">Feche os olhos: escolha a categoria. Depois cada um escolhe o jogador dentro dela.</span><span class="spacer"></span><button class="btn" data-a="cat" data-c="">Não vou ao mercado</button></div>` : ""}${catColumns(i)}`;
}
function pickStage(i) {
  const mk = S.mk;
  const reveal = mk.style === "cat" ? `<div class="row">${Object.keys(CATS).map(c => { const w = S.managers.map((x, k) => k).filter(k => mk.cats[k] === c); return w.length ? `<span class="pill">${CATS[c]}: ${w.map(k => esc(S.managers[k].name)).join(", ")}${w.length === 1 ? " (sozinho)" : ""}</span>` : ""; }).join("")}</div>` : "";
  if (i < 0) return reveal + (mk.style === "cat" ? catColumns(-1) : shelves(-1));
  if (mk.blocked[i] != null) return `<div class="warn">Você foi bloqueado por ${esc(S.managers[mk.blocked[i]].name)} e está fora desta rodada.</div>${reveal}`;
  if (mk.style === "cat" && !mk.cats[i]) return `${reveal}<div class="flash">Você não foi ao mercado nesta posição. Esperando os outros...</div>`;
  const done = mk.picks[i] != null, fl = UI.flags, m = S.managers[i];
  const spy = mk.spy[i] != null ? hideSecret() ? secretBox("Resultado do espião") : `<div class="flash">Espião: ${esc(S.managers[mk.spy[i]].name)} ${mk.picks[mk.spy[i]] == null ? "ainda não escolheu (atualiza sozinho)" : mk.picks[mk.spy[i]] === -1 ? "escolheu NINGUÉM" : `escolheu a opção ${mk.picks[mk.spy[i]] + 1}`}.</div>` : "";
  const toggles = done ? "" : ["semd", "desc", "dobro"].filter(k => hasCor(S, i, k)).map(k => `<label class="chip"><input type="checkbox" data-flag="${k}" ${fl[k] ? "checked" : ""}> Usar ${esc(COR[k].name)}</label>`).join("");
  return `${reveal}${spy}${shelves(i)}<div class="row">${toggles}</div>
    <div class="row">${done ? `<div class="flash">Escolha feita: ${hideSecret() ? "••••" : mk.picks[i] === -1 ? "ninguém" : "opção " + (mk.picks[i] + 1)}. Esperando os outros...</div>` : `<button class="btn" data-a="pick" data-i="-1">Não contratar ninguém</button>`}<span class="muted small">Dinheiro: <b class="num" style="font-size:18px">${money(m.money)}</b></span></div>`;
}
function shelves(i) {
  const mk = S.mk, opts = i >= 0 ? optsFor(S, i) : mk.opts, done = i >= 0 && mk.picks[i] != null, m = i >= 0 ? S.managers[i] : null;
  return `<div class="cards three">${opts.map((o, k) => {
    let price = o.price; if (i >= 0 && UI.flags.desc) price = Math.round(price * 0.7 * 2) / 2;
    const can = m && price <= m.money && !done && mk.stage === "pick", fs = flipStyle(k);
    if (o.tier === "olheiro" && hideSecret()) return secretBox("Opção secreta do olheiro");
    return fut(P(o.pid), o, { price, style: fs, cls: (fs ? "flipin " : "") + (hideSecret() ? "" : done && mk.picks[i] === k ? "sel" : done ? "dim" : ""), foot: m && mk.stage === "pick" && !done ? `<button class="btn ${can ? "gold" : ""}" data-a="pick" data-i="${k}" ${can ? "" : "disabled"}>${can ? `Escolher ${o.shelf || k + 1}` : "🔒 Sem dinheiro"}</button>` : "" });
  }).join("")}</div>`;
}
function auctionStage(i) {
  const mk = S.mk, a = mk.auc, p = P(a.pid), lead = a.lead != null ? S.managers[a.lead] : null;
  const inA = i >= 0 && a.who.includes(i) && !a.out[i], m = i >= 0 ? S.managers[i] : null;
  const base = a.lead == null ? a.base : a.bid;
  const btns = inA && a.lead !== i ? [1, 2, 5].map(k => { const v = base + a.step * k; return `<button class="btn ${k === 1 ? "gold" : ""}" data-a="bid" data-v="${v}" ${v > m.money ? "disabled" : ""}>${v > m.money ? "🔒 " : ""}${money(v)}</button>`; }).join("") + `<button class="btn ghost" data-a="pass">Desistir</button>` : "";
  return `<div class="grid2">${fut(p, findOpt(S, a.pid))}
   <div class="card col"><h3>Leilão</h3><div class="row">${a.who.map(k => mgrDot(k)).join(" ")}</div>
     <div class="row" style="align-items:flex-end"><div class="big-n num" style="color:var(--gold);font-size:72px">${money(base)}</div><div>${lead ? `<b style="color:${lead.color}">${esc(lead.name)}</b> na frente` : `Preço base. Lance mínimo ${money(a.base + a.step)}`}</div></div>
     <div class="row">${dlEl(a.deadline)}<span class="muted small">segundos (cada lance dá mais tempo)</span></div>
     <div class="row">${btns}</div>${inA && a.lead === i ? `<div class="flash">Você está na frente!</div>` : ""}
     ${a.who.filter(k => a.out[k]).map(k => `<div class="small muted">${esc(S.managers[k].name)} desistiu.</div>`).join("")}
     ${(a.hist || []).slice().reverse().map(([k, v]) => `<div class="small row">${mgrDot(k)} ${money(v)}</div>`).join("")}</div></div>`;
}
function repickStage(i) {
  const mk = S.mk, rp = mk.rp; const opts = rp.left.map(pid => findOpt(S, pid));
  if (i < 0 || !rp.who.includes(i)) return `<div class="card">${rp.who.map(k => esc(S.managers[k].name)).join(", ")} ${plural(rp.who.length, "pode", "podem")} pegar uma das opções que sobraram.</div>`;
  if (rp.picks[i] !== undefined) return `<div class="flash">Feito. Esperando...</div>`;
  const m = S.managers[i]; const why = mk.lost[i] === "free" ? "Alguém usou Jogador sem disputa no seu jogador: pode pegar uma das que sobraram." : mk.lost[i] === "dobro" ? "Contratação dupla: pode levar mais um." : "Você perdeu o jogador. Use a Segunda chance para levar uma das que sobraram.";
  return `<div class="card col"><h3>Segunda chance</h3><p class="muted small" style="margin:0">${why}</p>
   <div class="cards three">${opts.map(o => fut(P(o.pid), o, { foot: `<button class="btn ${o.price <= m.money ? "gold" : ""}" data-a="repick" data-p="${o.pid}" ${o.price <= m.money ? "" : "disabled"}>${o.price <= m.money ? "Levar" : "🔒 Sem dinheiro"}</button>` })).join("")}</div>
   <button class="btn" data-a="repick" data-p="">Não quero</button></div>`;
}
function resultStage(i) {
  const mk = S.mk, r = mk.res || { picks: {}, buys: [], cats: {}, subs: {} };
  return `<div class="card col"><h3>Mostrem os dedos!</h3>
    <div class="grid2">${S.managers.map((m, k) => { const pk = r.picks[k], b = r.buys.filter(x => x[0] === k), s = mk.sells[k].find(x => x.r === mk.round), sub = r.subs && r.subs[k] != null ? P(r.subs[k]) : null; return `<div class="mgr" style="--c:${m.color}"><div class="t"><span>${esc(m.name)}</span><span class="num" style="font-size:24px">${mk.blocked[k] != null ? "🚫" : (r.cats && r.cats[k] ? CATS[r.cats[k]] + " · " : "") + (pk == null || pk === -1 ? "—" : (optsFor(S, k)[pk] || {}).shelf || pk + 1)}</span></div>
      <div class="small">${s ? `Vendeu ${esc(P(s.pid).n)} (${money(s.price)}). ` : ""}${b.length ? b.map(x => `<b class="ok">Contratou ${esc(P(x[1]).n)} por ${money(x[2])}</b>`).join("<br>") : `<span class="muted">Ninguém contratado</span>`}${s && !b.length ? `<br><span class="muted">Entra o reserva: ${sub ? `${esc(sub.n)} (${sub.o})` : "ninguém"}</span>` : ""}</div></div>`; }).join("")}</div>
    <div class="row"><span class="muted small">Próxima rodada em</span>${dlEl(mk.deadline)}${isHost() ? `<button class="btn sm" data-a="skip">Pular</button>` : ""}</div></div>`;
}
// coringas: o que dá pra usar agora
function hideSecret() { return UI.streamer && !(UI.peek && Date.now() - UI.peek < 3000); }
function secretBox(t) { return `<div class="secret"><b>🎥 ${t}</b><span class="small muted">Escondido no modo streamer para o público não ver.</span><button class="btn sm" data-a="peek">👁 Mostrar só para mim por 3 s</button></div>`; }
function corPanel(i) {
  const mk = S.mk, m = S.managers[i]; const cs = m.cor.filter(c => !c.used); if (!cs.length) return "";
  if (hideSecret()) return secretBox("Sua coringa está escondida");
  const others = S.managers.map((x, k) => k).filter(k => k !== i);
  const btns = c => {
    const t = (k, label, cond) => others.filter(cond).map(o => `<button class="btn sm" data-a="card" data-k="${k}" data-t="${o}">${label} ${esc(S.managers[o].name)}</button>`).join("");
    switch (c.k) {
      case "bloq": return ["pos", "sell"].includes(mk.stage) ? t("bloq", "Bloquear", o => mk.blocked[o] == null && mk.sell[o] == null) : "";
      case "forcada": return mk.stage === "sell" ? t("forcada", "Forçar", o => mk.blocked[o] == null && mk.forced[o] == null && starterAt(S, o, mk.pos)) : "";
      case "espiao": return ["cat", "pick"].includes(mk.stage) && mk.spy[i] == null ? t("espiao", "Espionar", () => true) : "";
      case "posicao": return mk.stage === "pos" && mk.chooser !== i ? `<button class="btn sm" data-a="card" data-k="posicao">Tomar a vez</button>` : "";
      case "reroll": return mk.stage === "sell" && !mk.rerolled ? `<button class="btn sm" data-a="card" data-k="reroll">Trocar as opções</button>` : "";
      case "olheiro": return mk.stage === "pick" && mk.picks[i] == null && !mk.extra[i] && (mk.style !== "cat" || mk.cats[i]) ? `<button class="btn sm" data-a="card" data-k="olheiro">Chamar o olheiro</button>` : "";
      case "infl": return mk.stage === "auction" && mk.auc && mk.auc.lead !== i && !mk.auc.infl.includes(i) ? `<button class="btn sm" data-a="card" data-k="infl">+25 mi para quem ganhar</button>` : "";
      case "martelo": return mk.stage === "auction" && mk.auc && mk.auc.lead === i ? `<button class="btn sm gold" data-a="card" data-k="martelo">Bater o martelo</button>` : "";
      default: return "";
    }
  };
  return `<div class="card col" style="border-top:4px solid var(--violet)"><h3>Suas coringas <span class="muted small" style="text-transform:none;font-family:var(--body)">(secretas)</span></h3>${cs.map(c => `<div class="face cor"><b>${esc(COR[c.k].name)}</b><div class="small">${esc(COR[c.k].txt)}</div><div class="small muted">Quando: ${esc(COR[c.k].when)}</div><div class="row">${btns(c)}</div></div>`).join("")}</div>`;
}

/* ---------- fim do mercado ---------- */
function mktEndView() {
  const mk = S.mk;
  return banner("Fim do mercado", "Mercado fechado", "Como ficou cada time e se a diretoria ficou feliz.", dlEl(S.deadline), "var(--silver)") +
  `<div class="grid3">${S.managers.map((m, i) => { const x = xiStats(S, m.club), f = m.pres.filter(c => c.st === "fail").length; return clubCard(m, i, `
    <div class="row"><span class="pill">Média ${x.avg.toFixed(1)}</span><span class="pill">${mk.buys[i].length} ${plural(mk.buys[i].length, "contratação", "contratações")}</span><span class="pill">gastou ${money(mk.buys[i].reduce((s, b) => s + b.price, 0))}</span><span class="pill">sobrou ${money(m.money)}</span></div>
    ${pitch(m.club, mk.buys[i].map(b => b.pid))}
    ${m.pres.map(c => presFace(m, c)).join("")}
    ${f && !career(S) ? `<div class="warn small">Crise com a diretoria: −${m.pen} de força nesta temporada.</div>` : f ? `<div class="warn small">${f} ${plural(f, "missão não cumprida", "missões não cumpridas")}: roleta do azar no fim da temporada.</div>` : ""}`); }).join("")}</div>
  ${readyBar("Abrir o calendário da temporada")}`;
}
function myLeagues() { return [...new Set(S.managers.map(m => mLg(m)))]; }
function tableHTML(c, opt) {
  opt = opt || {}; const rows = opt.rows || sortTable(c.table); const n = rows.length, L = W.L[c.lg];
  const shown = opt.reveal != null ? opt.reveal : n;
  const zone = k => { if (!L) return ""; if (L.conf === "UEFA" && L.tier === 1) { const q = UEFA_Q.find(x => x[0] === L.country); if (q) { if (k < q[1]) return "z1"; if (k < q[1] + q[2]) return "z2"; if (k < q[1] + q[2] + q[3]) return "z3"; } } if (L.conf === "CONMEBOL") { const q = CONMEBOL_Q.find(x => x[0] === L.country); if (q) { if (k < q[1]) return "z1"; if (k < q[1] + q[2]) return "z3"; } } const pr = { GB1: 3, ES1: 3, IT1: 3, L1: 2, FR1: 2, BRA1: 4, GB2: 3, GB3: 4 }[c.lg]; if (pr && k >= n - pr) return "zr"; return ""; };
  return `<div class="scroll" style="max-height:${opt.h || 640}px"><table class="tbl lgt"><thead><tr><th>#</th><th>Clube</th><th class="n">P</th><th class="n">J</th><th class="n">V</th><th class="n">E</th><th class="n">D</th><th class="n">GP</th><th class="n">GC</th><th class="n">SG</th></tr></thead><tbody>
  ${rows.map((r, k) => { const m = S.managers.find(x => x.club === r[0]); const hid = k < n - shown; return `<tr class="${hid ? "hidden" : zone(k) + (m ? " hum" : "") + (k === n - shown ? " reveal-row" : "")}" ${m && !hid ? `style="--c:${m.color}"` : ""}><td class="num">${k + 1}</td><td>${hid ? "????????" : clubTag(r[0], { short: true })}</td><td class="n num pts">${hid ? "?" : pts(r)}</td><td class="n">${r[1]}</td><td class="n">${hid ? "" : r[2]}</td><td class="n">${hid ? "" : r[3]}</td><td class="n">${hid ? "" : r[4]}</td><td class="n">${hid ? "" : r[5]}</td><td class="n">${hid ? "" : r[6]}</td><td class="n">${hid ? "" : (r[5] - r[6] > 0 ? "+" : "") + (r[5] - r[6])}</td></tr>`; }).join("")}
  </tbody></table></div>`;
}
function revealCtl(key, n) { const v = UI.reveal[key] || 0; if (v >= n) return ""; return `<div class="row" style="margin:8px 0"><button class="btn gold" data-a="rev1" data-k="${key}" data-n="${n}">Revelar o próximo (de baixo pra cima)</button><button class="btn ghost" data-a="revall" data-k="${key}" data-n="${n}">Mostrar tudo</button></div>`; }
function halfView() {
  const se = season(), lgs = myLeagues();
  return banner(`${seasonLabel()} · intervalo`, "Metade da temporada", "A tabela até aqui, revelada de baixo pra cima, igual no vídeo.", dlEl(S.deadline), "var(--pitch)") +
  lgs.map(lg => { const c = se.comps[lg], key = "h" + se.n + lg, n = c.table.length, done = (UI.reveal[key] || 0) >= n; return `${done ? headlines(lg, true) : ""}<div class="card col" style="margin-top:12px"><div class="row"><h3 style="font-size:28px">${esc(c.name)}</h3><span class="pill">${c.rd} de ${c.nr} rodadas</span></div>${revealCtl(key, n)}${tableHTML(c, { rows: c.half, reveal: UI.reveal[key] || 0 })}</div>${done ? scorersBox(lg) : ""}`; }).join("") +
  `<div class="sec"><h2>Nas outras competições</h2></div>${humansStatus()}
  ${readyBar(S.settings.window && S.uni !== "semJanela" ? "Ir para a janela do meio do ano" : "Simular o resto da temporada")}`;
}
function humansStatus() {
  const se = season();
  return `<div class="grid3">${S.managers.map(m => { const R = se.reach[m.club] || {}; return `<div class="card col" style="border-top:4px solid ${m.color}"><div class="row">${crest(m.club)}<b>${esc(m.team)}</b></div>${Object.entries(R).filter(([k]) => !W.L[k]).map(([k, v]) => `<div class="small">${esc(compName(k))}: <b>${esc(v[0])}</b></div>`).join("") || `<div class="muted small">Só a liga.</div>`}
    ${(se.titles || []).filter(t => t.cid === m.club).map(t => `<span class="trophy">🏆 ${esc(t.name)}</span>`).join(" ")}</div>`; }).join("")}</div>`;
}
function windowView() {
  const w = S.win, i = myIdx(), m = me(); const pos = UI.winPos;
  const pool = w.pool.filter(o => !pos || o.pos === pos).sort((a, b) => P(b.pid).o - P(a.pid).o);
  const mine = i >= 0 ? w.buys[i] : [], done = i >= 0 && w.done[i];
  return banner("Meio da temporada", "Janela de transferências", `Até ${w.max} reforços, sem leilão: quem clicar primeiro leva. Sobras do mercado + adicionais, com o dinheiro que sobrou.`, dlEl(w.deadline), "var(--blue)") + `
  <div class="side"><div class="col">
  ${i >= 0 ? `<div class="card row"><b>Seus reforços: ${mine.length}/${w.max}</b>${mine.map(b => `<span class="pill">${esc(P(b.pid).n)} · ${money(b.price)}</span>`).join("")}<span class="spacer"></span>${done ? `<span class="ok">Pronto. Esperando os outros...</span>` : `<button class="btn gold" data-a="wdone">Terminei</button>`}</div>` : ""}
  ${done ? "" : `<div class="tabs">${["", "GOL", "ZAG", "LD", "LE", "VOL", "MC", "MEI", "PE", "PD", "ATA"].map(p => `<button class="${pos === p ? "on" : ""}" data-a="wpos" data-p="${p}">${p || "Todas"}</button>`).join("")}</div>
  <label class="chip" style="width:max-content"><input type="checkbox" id="wsell" ${UI.wsell ? "checked" : ""} data-a="wsell"> Vender o titular da posição (o dinheiro entra antes)</label>
  <div class="cards">${pool.map(o => { const p = P(o.pid); const st = i >= 0 ? starterAt(S, i, o.pos) : null, cur = st && P(st); const plus = UI.wsell && cur ? sellPrice(S, cur) : 0; const can = m && o.price <= m.money + plus; return fut(p, o, { label: o.tier === "adicional" ? "Adicional" : "Sobra do mercado", foot: `<div class="small muted">Seu titular: ${cur ? `${esc(cur.n)} (${cur.o})` : "—"}</div>${i >= 0 ? `<button class="btn ${can ? "gold" : ""}" data-a="wbuy" data-p="${o.pid}" ${can ? "" : "disabled"}>${can ? "Contratar" : "🔒 Sem dinheiro"}</button>` : ""}` }); }).join("") || `<p class="muted">Ninguém nessa posição.</p>`}</div>`}
  </div><div class="col">${mgrPanel()}${i >= 0 ? `<div class="card col"><h3>Seu time</h3>${pitch(m.club, mine.map(b => b.pid))}</div>` : ""}</div></div>`;
}
function endView() {
  const se = season(), lgs = myLeagues();
  return banner(`${seasonLabel()} · apito final`, "Fim da temporada", "Quem ganhou cada competição, os prêmios individuais e como ficou cada presidente.", dlEl(S.deadline), "var(--gold)") +
  `<div class="sec"><h2>Campeões da temporada</h2></div>${champsGrid(false)}` + awardsBox() + totyBox() +
  lgs.map(lg => { const c = se.comps[lg], key = "e" + se.n + lg, n = c.table.length, done = (UI.reveal[key] || 0) >= n; return `${done ? headlines(lg, false) : ""}<div class="card col" style="margin-top:12px"><h3 style="font-size:28px">${esc(c.name)} · classificação final</h3>${revealCtl(key, n)}${tableHTML(c, { reveal: UI.reveal[key] || 0 })}</div>${done ? scorersBox(lg) : ""}`; }).join("") +
  `<div class="sec"><h2>Títulos e missões</h2></div>
  <div class="grid3">${S.managers.map((m, i) => { const sp = m.sp || { det: [], p: 0 }; return clubCard(m, i, `
    <div class="row">${se.titles.filter(t => t.cid === m.club).map(t => `<span class="trophy">🏆 ${esc(t.name)}</span>`).join("") || `<span class="muted small">Sem títulos.</span>`}</div>
    ${Object.entries(se.reach[m.club] || {}).filter(([k]) => !W.L[k]).map(([k, v]) => `<div class="small">${esc(compName(k))}: <b>${esc(v[0])}</b></div>`).join("")}
    ${m.pres.map(c => presFace(m, c)).join("")}
    <div class="small">${sp.det.map(([t, v]) => `${esc(t)} <b class="${v >= 0 ? "ok" : "bad"}">${v >= 0 ? "+" : ""}${v}</b>`).join(" · ")}</div>
    <div class="row"><span class="muted small">Pontos da temporada</span><span class="big-n num" style="font-size:40px">${sp.p}</span></div>`); }).join("")}</div>
  <div class="sec"><h2>Todos os campeões pelo mundo</h2></div>${worldChamps()}
  <div class="row" style="margin-top:14px"><button class="btn" data-a="share">📲 Compartilhar a imagem da temporada</button></div>
  ${readyBar(career(S) && !(S.settings.seasons && se.n >= S.settings.seasons) ? "Ver o resumo e a roleta" : "Ver o resultado final")}`;
}
const ROL_SHORT = { m5: "−5%", livre: "UFA!", m10: "−10%", craque: "CRAQUE", m15: "−15%", forca: "−2 FORÇA", m20: "−20%", semjan: "S/ JANELA", torcida: "TORCIDA", m30: "−30%", base: "JOIA", dupla: "2× −5%" };
function worldChamps() {
  const se = season(); const list = Object.values(se.comps).filter(c => c.champ && !c.hide && (c.kind !== "league" || W.L[c.id].tier === 1));
  const order = { inter: 0, cont: 1, league: 2, super: 3, cup: 4 }; list.sort((a, b) => order[a.id === "inter" ? "inter" : a.kind] - order[b.id === "inter" ? "inter" : b.kind]);
  return `<div class="scroll" style="max-height:400px"><table class="tbl"><tbody>${list.map(c => `<tr><td>${esc(c.name)}${c.kind === "league" || c.kind === "cup" ? ` <span class="muted small">${esc(c.country || W.L[c.lg].country)}</span>` : ""}</td><td>${clubTag(c.champ)}</td></tr>`).join("")}</tbody></table></div>`;
}
function summaryView() {
  const fin = S.phase === "final", rk = S.managers.slice().sort((a, b) => b.pts - a.pts);
  const pod = [rk[1], rk[0], rk[2]].map((m, k) => m ? `<div class="p${[2, 1, 3][k]}" style="--c:${m.color}"><span class="big-n num">${[2, 1, 3][k]}º</span><div class="podav">${avHTML(m, "xl")}${crest(m.club, "lg")}</div><b style="font:900 24px var(--display);color:${m.color}">${esc(m.name)}</b><span class="small muted">${esc(m.team)}</span><span class="num" style="font-size:30px">${m.pts} pts</span>${m.titles.length ? `<span class="trophy">🏆 ${m.titles.length}</span>` : ""}</div>` : "<div></div>").join("");
  const roleta = !fin && S.managers.some(m => m.roleta && m.roleta.length);
  return banner(fin ? "Acabou!" : "Resumo", fin ? "Resultado final" : `Depois de ${S.hist.length} ${plural(S.hist.length, "temporada", "temporadas")}`, "Ranking da resenha: títulos, posição na liga, prêmios e missões da diretoria.", "", "var(--gold)") + `
  ${roleta ? `<div class="sec"><h2>Roleta do azar</h2><span class="muted small">Cada missão não cumprida gira a roleta. O castigo vale para a próxima temporada.</span></div><div class="grid3">${S.managers.filter(m => m.roleta && m.roleta.length).map(m => `<div class="card col roleta" style="border-top:4px solid ${m.color}"><div class="row">${crest(m.club)}<b>${esc(m.name)}</b><span class="muted small">${m.roleta.length} ${plural(m.roleta.length, "giro", "giros")}</span></div>${m.roleta.map((x, k) => roletaWheel(x, S.season.n + ":" + S.managers.indexOf(m) + ":" + k)).join("")}</div>`).join("")}</div>` : ""}
  ${retireBox()}
  <div class="podium">${pod}</div>
  ${rk.length > 3 ? `<div class="card col" style="margin-top:12px">${rk.slice(3).map((m, k) => `<div class="row" style="justify-content:space-between"><span class="row"><b class="num" style="font-size:22px">${k + 4}º</b>${crest(m.club)}<b style="color:${m.color}">${esc(m.name)}</b></span><b class="num" style="font-size:22px">${m.pts}</b></div>`).join("")}</div>` : ""}
  <p class="muted small">Pontos: liga 10, Champions 15, Libertadores 12, Intercontinental 10, outras continentais 6 a 8, copa nacional 5, supercopa 2 ou 3, posição na liga até 7, prêmio individual +1, missão cumprida +2 e não cumprida −2.</p>
  <div class="sec"><h2>Títulos</h2></div><div class="grid3">${S.managers.map(m => `<div class="card col" style="border-top:4px solid ${m.color}"><b>${esc(m.name)}</b>${m.titles.map(t => `<span class="trophy">🏆 ${esc(t.name)} ${t.y}/${String(t.y + 1).slice(2)}</span>`).join("") || `<span class="muted small">Nenhum ainda.</span>`}</div>`).join("")}</div>
  <div class="sec"><h2>Temporada a temporada</h2></div>
  <div class="scroll"><table class="tbl"><thead><tr><th>Temporada</th>${S.managers.map(m => `<th style="color:${m.color}">${esc(m.name)}</th>`).join("")}</tr></thead><tbody>${S.hist.map(h => `<tr><td>${h.year}/${String(h.year + 1).slice(2)}</td>${h.mg.map(x => `<td class="small">${x.pos ? `${x.pos}º ${esc(W.L[x.lg] ? W.L[x.lg].name : "")}` : ""}${x.titles.length ? `<br>🏆 ${x.titles.map(esc).join(", ")}` : ""}<br><span class="muted">${x.p} pts</span></td>`).join("")}</tr>`).join("")}</tbody></table></div>
  <div class="row" style="margin-top:14px"><button class="btn ${fin ? "gold big" : ""}" data-a="share">📲 Compartilhar o resultado (imagem para o WhatsApp)</button></div>
  ${fin ? `<div class="card col rematch" style="margin-top:14px"><div class="row"><h3 style="margin:0">Revanche?</h3><span class="spacer"></span><span class="muted small">${tok() ? "✓ Resultado contou no ranking" : "Entre com Discord para contar no ranking"}</span><button class="btn sm" data-a="rank">🏅 Ranking</button></div><div class="row">${S.managers.filter(m => !m.cpu).map(m => `<span class="tagw" style="--c:${m.color}">${S.rm && S.rm[m.pid] ? "✓" : "…"} ${esc(m.name)}</span>`).join("")}</div>
    <div class="row">${myIdx() >= 0 && !(S.rm && S.rm[MYPID]) ? `<button class="btn big" data-a="rematch">🔁 Quero revanche</button>` : ""}${isHost() ? `<button class="btn gold big" data-a="relobby">🔁 Começar a revanche (mesma sala e regras)</button>` : `<span class="muted small">O anfitrião começa a revanche.</span>`}</div></div>` : readyBar("Próxima temporada")}`;
}
/* ---------- escolha da liga ---------- */
const REG = [["UEFA", "Europa"], ["CONMEBOL", "América do Sul"], ["CONCACAF", "América do Norte"], ["AFC", "Ásia e Oceania"], ["", "Outras"]];
function bottomPanels() { return ""; }
function clubBtns(cid) { return `<div class="row" style="margin-bottom:10px">${S.managers.map(m => `<button class="btn sm ${cid === m.club ? "gold" : ""}" data-a="ficha" data-c="${m.club}">${crest(m.club)} ${esc(W.C[m.club].short)}</button>`).join("")}</div>`; }
function squadsTab() {
  const cid = UI.fichaClub || (me() ? me().club : S.managers[0].club), se = season(), st = se ? se.step || 0 : 0;
  const ps = roster(S, cid).map(P).filter(Boolean); const { xi } = bestXI(S, cid); const xs = new Set(xi);
  const order = { GOL: 0, LD: 1, ZAG: 2, LE: 3, VOL: 4, MC: 5, MEI: 6, PE: 7, PD: 8, ATA: 9 };
  ps.sort((a, b) => (xs.has(b.id) - xs.has(a.id)) || order[a.pos] - order[b.pos] || b.o - a.o);
  const goals = (se && se.goals) || {}, inj = (se && se.inj) || {}, sus = (se && se.sus) || {};
  return clubBtns(cid) + `<div class="scroll"><table class="tbl"><thead><tr><th></th><th>Jogador</th><th>Pos</th><th class="n">Over</th><th class="n">Pot</th><th class="n">Idade</th><th class="n">Valor</th><th class="n">Gols</th></tr></thead><tbody>
  ${ps.map(p => { const out = inj[p.id] && inj[p.id][0] > st; const bo = S.w.boost && S.w.boost[p.id]; return `<tr class="${out ? "outp" : ""}"><td>${out ? (inj[p.id][1] === "inj" ? "🚑" : "🟥") : xs.has(p.id) ? "⭐" : ""}</td><td><span class="row" style="gap:8px">${photo(p, "tph")}${flag(p.nat)}${esc(p.n)}${out ? ` <span class="bad small">fora até ${CAL[inj[p.id][0]] || "maio"}</span>` : ""}${sus[p.id] ? ` <span class="bad small">🟥 suspenso no próximo jogo</span>` : ""}${p.fc ? "" : ` <span class="muted small" title="Não está no EA FC: over estimado pelo valor">(est.)</span>`}</span></td><td><span class="posb">${p.pos}</span></td><td class="n o">${p.o}${bo ? ` <span class="ok small">▲${bo}</span>` : ""}</td><td class="n">${p.pot}</td><td class="n">${p.age}</td><td class="n">${money(p.v)}</td><td class="n">${goals[p.id] || ""}</td></tr>`; }).join("")}
  </tbody></table></div>`;
}
/* ---------- página inicial ---------- */
function tablesTab() {
  const se = season(); const lg = UI.lg || mLg(me() || S.managers[0]);
  const lgs = Object.values(W.L).sort((a, b) => (a.conf + a.country).localeCompare(b.conf + b.country) || a.tier - b.tier); const c = se.comps[lg];
  return `<label class="f" style="max-width:420px">Liga<select data-a="lgsel">${lgs.map(L => `<option value="${L.id}" ${L.id === lg ? "selected" : ""}>${esc(L.country)}: ${esc(L.name)}</option>`).join("")}</select></label>
  <div style="margin-top:10px">${c && c.table && c.table.some(r => r[1]) ? (S.phase === "half" || S.phase === "window") && c.half ? tableHTML(c, { rows: c.half }) : tableHTML(c) : `<p class="muted">A bola ainda não rolou nesta temporada.</p>`}</div>`;
}
function compsTab() {
  const se = season(); const ids = new Set();
  S.managers.forEach(m => Object.keys(se.reach[m.club] || {}).forEach(k => { if (!W.L[k]) ids.add(k); }));
  ["ucl", "lib", "uel", "inter"].forEach(k => { if (se.comps[k] && (se.comps[k].table || se.comps[k].groups || (se.comps[k].ko || []).length)) ids.add(k); });
  const list = [...ids].filter(k => se.comps[k]); const cur = UI.comp && list.includes(UI.comp) ? UI.comp : list[0];
  if (!cur) return `<p class="muted">As copas começam quando a temporada for simulada.</p>`;
  const c = se.comps[cur]; let v = "";
  if (c.champ) v += `<div class="flash" style="margin:8px 0">🏆 Campeão: ${clubTag(c.champ)}</div>`;
  if (c.table && c.kind === "cont") v += `<h3 style="margin:8px 0">Fase de liga</h3>` + tableHTML(c, { h: 440 });
  if (c.groups) v += `<div class="grid3">${c.groups.map((g, k) => `<div><h3 style="margin:8px 0">Grupo ${"ABCDEFGH"[k]}</h3>${tableHTML({ table: g }, { rows: g, h: 230 })}</div>`).join("")}</div>`;
  if (c.zones) v += `<div class="grid2">${c.zones.map(z => `<div><h3 style="margin:8px 0">Zona ${z.z}</h3>${tableHTML({ table: z.table }, { rows: z.table, h: 440 })}</div>`).join("")}</div>`;
  if (c.ko && c.ko.length) v += `<h3 style="margin:12px 0 8px">Mata-mata</h3><div class="ko">${c.ko.map(rd => `<div class="rd"><b>${esc(rd.n)}</b>${rd.ties.map(tieHTML).join("")}</div>`).join("")}</div>`;
  return `<div class="tabs">${list.map(k => `<button class="${k === cur ? "on" : ""}" data-a="comp" data-k="${k}">${esc(se.comps[k].name)}</button>`).join("")}</div>${v}`;
}
function tieHTML(t) {
  const sc = t.r.map(r => `${r.h === t.a ? r.gh + "-" + r.ga : r.ga + "-" + r.gh}`).join(" / "), last = t.r[t.r.length - 1];
  const ex = last.p ? `pên. ${last.h === t.a ? last.p[0] + "-" + last.p[1] : last.p[1] + "-" + last.p[0]}` : last.et ? "prorr." : "";
  return `<div class="tie2"><span class="t ${t.w === t.a ? "w" : "l"}">${clubTag(t.a, { short: true, noMgr: true })}</span><span class="sc num">${sc}${ex ? `<small>${ex}</small>` : ""}</span><span class="t r ${t.w === t.b ? "w" : "l"}">${clubTag(t.b, { short: true, noMgr: true })}</span></div>`;
}
function fixturesTab() {
  const se = season(); const cid = UI.fichaClub || (me() ? me().club : S.managers[0].club); const fx = (se.fx && se.fx[cid]) || [];
  return clubBtns(cid) + (fx.length ? `<div class="scroll"><table class="tbl"><tbody>${fx.map(r => { const home = r.h === cid, gf = home ? r.gh : r.ga, ga = home ? r.ga : r.gh, res = r.p ? ((home ? r.p[0] > r.p[1] : r.p[1] > r.p[0]) ? "V" : "D") : gf > ga ? "V" : gf < ga ? "D" : "E"; const sc = (home ? r.sh : r.sa) || []; return `<tr><td class="small muted">${esc(compName(r.c))}<br>${esc(r.r)}</td><td class="small">${home ? "casa" : "fora"}</td><td>${clubTag(home ? r.a : r.h, { short: true })}</td><td class="num" style="font-size:22px;color:${res === "V" ? "var(--pitch)" : res === "D" ? "var(--red)" : "var(--ink)"}">${gf}-${ga}${r.p ? `<span class="small"> (${home ? r.p[0] : r.p[1]}-${home ? r.p[1] : r.p[0]} pên.)</span>` : ""}</td><td class="small muted">${sc.map(id => P(id) ? esc(P(id).n.split(" ").slice(-1)[0]) : "").join(", ")}</td></tr>`; }).join("")}</tbody></table></div>` : `<p class="muted">Sem jogos ainda.</p>`);
}
function scorersTab() {
  const se = season(); const lg = UI.lg || mLg(me() || S.managers[0]); const top = (se.top && se.top[lg]) || [];
  return `<p class="muted small">Gols em todas as competições, por liga do clube do jogador.</p><label class="f" style="max-width:420px">Liga<select data-a="lgsel">${Object.values(W.L).map(L => `<option value="${L.id}" ${L.id === lg ? "selected" : ""}>${esc(L.country)}: ${esc(L.name)}</option>`).join("")}</select></label>
  <div class="scroll" style="margin-top:8px"><table class="tbl"><tbody>${top.map(([pid, g, c], k) => `<tr><td class="num">${k + 1}</td><td><span class="row" style="gap:8px">${P(pid) ? photo(P(pid), "crest") : ""}${esc(P(pid) ? P(pid).n : "?")}</span></td><td>${clubTag(c, { short: true })}</td><td class="n num" style="font-size:22px">${g}</td></tr>`).join("") || `<tr><td class="muted">Nenhum gol ainda.</td></tr>`}</tbody></table></div>`;
}
function logBox() { return `<div class="card col"><h3>Narração</h3><div class="log">${(S.log || []).slice().reverse().map(l => `<div class="${l.k}">${esc(l.t)}</div>`).join("")}</div></div>`; }
function chatBox() { return `<div class="card chat col"><h3>Resenha</h3><div class="msgs">${(S.chat || []).map(c => `<div><b style="color:${c.c}">${esc(c.n)}:</b> ${esc(c.txt)}</div>`).join("") || `<span class="muted small">Ninguém falou nada ainda.</span>`}</div><div class="row"><input type="text" id="chatin" maxlength="200" placeholder="Mensagem" style="flex:1"><button class="btn sm" data-a="chat">Enviar</button></div></div>`; }

/* ================= CLIQUES ================= */
document.addEventListener("click", e => {
  const el = e.target.closest("[data-a]"); if (!el || el.tagName === "SELECT") return;
  const a = el.dataset.a, d = el.dataset;
  const nm = $("#nm"); if (nm) { UI.name = nm.value.trim().slice(0, 16); store("rfc_name", UI.name); }
  switch (a) {
    case "home": if (!S) render(); break;
    case "create": if (!UI.name) { UI.err = "Coloque seu nome."; return render(); } UI.err = ""; NET.joined = true; srvConnect(newCode(), true); break;
    case "noinv": UI.invite = null; UI.err = ""; return render();
    case "join": { UI.invite = null; const c = ($("#code").value || "").trim().toUpperCase(); if (!UI.name) { UI.err = "Coloque seu nome."; return render(); } if (!/^[A-Z]{4}$/.test(c)) { UI.err = "O código tem 4 letras."; return render(); } UI.err = ""; NET.joined = false; srvConnect(c, false); break; }
    case "rejoin": NET.joined = false; srvConnect(d.k || store("rfc_last"), false); break;
    case "solo": store("rfc_local", null); S = null; startLocal(false); break;
    case "resume": startLocal(true); break;
    case "leave": if (UI.leaveAsk) { UI.leaveAsk = false; leaveRoom(); } else { UI.leaveAsk = true; render(); clearTimeout(UI.lt); UI.lt = setTimeout(() => { UI.leaveAsk = false; render(); }, 4000); } break;
    case "set": { const k = d.k; let v = d.v; if (["seasons", "timer"].includes(k)) v = +v; if (["window", "universal", "fast"].includes(k)) v = v === "1"; act({ t: "settings", v: { [k]: v } }); break; }
    case "addbot": act({ t: "addbot" }); break;
    case "kick": act({ t: "kick", mi: +d.i }); break;
    case "takebot": act({ t: "takebot", mi: +d.i, name: UI.name || "Presidente" }); break;
    case "start": act({ t: "start" }); break;
    case "club": act({ t: "club", cid: +d.c }); break;
    case "ready": act({ t: "ready" }); break;
    case "next": act({ t: "next" }); break;
    case "skip": act({ t: "skip" }); break;
    case "draw": act({ t: "draw", n: +d.n }); break;
    case "benchsel": UI.benchSel[d.p] = !UI.benchSel[d.p]; render(); break;
    case "benchok": act({ t: "bench", ids: Object.keys(UI.benchSel).filter(k => UI.benchSel[k]).map(Number) }); UI.benchSel = {}; break;
    case "pos": act({ t: "pos", pos: d.p }); break;
    case "sell": act({ t: "sell", v: d.v === "1", valor: d.valor === "1" }); break;
    case "cat": act({ t: "cat", cat: d.c || null }); break;
    case "pick": { const fl = Object.assign({}, UI.flags); act({ t: "pick", i: +d.i, fl }); UI.flags = {}; break; }
    case "bid": act({ t: "bid", amt: +d.v }); break;
    case "pass": act({ t: "pass" }); break;
    case "repick": act({ t: "repick", pid: d.p ? +d.p : null }); break;
    case "card": act({ t: "card", k: d.k, target: d.t != null ? +d.t : null }); break;
    case "wpos": UI.winPos = d.p; render(); break;
    case "wsell": UI.wsell = el.checked; render(); break;
    case "wbuy": act({ t: "wbuy", pid: +d.p, sell: !!UI.wsell }); break;
    case "wdone": act({ t: "wdone" }); break;
    case "tab": UI.tab = d.k; render(); break;
    case "comp": UI.comp = d.k; render(); break;
    case "ficha": UI.fichaClub = +d.c; render(); break;
    case "rev1": UI.reveal[d.k] = Math.min(+d.n, (UI.reveal[d.k] || 0) + 1); whoosh(); render(); if (UI.reveal[d.k] >= +d.n && /^[he]/.test(d.k)) confetti(); break;
    case "revall": UI.reveal[d.k] = +d.n; render(); break;
    case "chat": { const inp = $("#chatin"); const t = inp.value.trim(); if (t) { act({ t: "chat", txt: t }); inp.value = ""; } break; }
    case "relobby": act({ t: "relobby" }); break;
    case "rules": UI.rules = d.k || "how"; render(); break;
    case "rulesclose": if (e.target.closest("[data-stop]") && !e.target.closest("button[data-a=rulesclose]")) return; UI.rules = null; render(); break;
    case "simto": act({ t: "simto", to: +d.k }); break;
    case "tslot": case "tbench": tacClick(a, d); break;
    case "kickoff": act({ t: "kickoff", id: +d.k }); break;
    case "htsty": act({ t: "htsty", id: +d.k, st: d.s }); break;
    case "train": act({ t: "train", k: d.k }); break;
    case "renew": act({ t: "renew", pid: +d.k, v: d.v === "1" }); break;
    case "react": act({ t: "react", k: d.k }); break;
    case "theme": setTheme(d.k); break;
    case "logout": logout(); break;
    case "rank": UI.rank = true; UI.rankTab = "rank"; UI.rankD = undefined; UI.prof = false; loadRank(); render(); break;
    case "rankclose": if (e.target.closest("[data-stop]") && !e.target.closest("button[data-a=rankclose]")) return; UI.rank = false; render(); break;
    case "ranksort": UI.rankBy = d.k; render(); break;
    case "ranktab": UI.rankTab = d.k; render(); break;
    case "friends": UI.rank = true; UI.rankTab = "fr"; UI.rankD = undefined; UI.prof = false; UI.menu = false; loadRank(); render(); break;
    case "frshare": shareFriend(); break;
    case "fradd": { const v = ($("#frin") || {}).value || ""; if (v.trim()) loadRank({ op: "add", code: v.trim() }); break; }
    case "frdel": if (confirmFr(d.k)) loadRank({ op: "del", id: d.k }); break;
    case "pphotodc": loginPhoto(true); break;
    case "copywatch": copyWatch(); break;
    case "notif": askNotif(); break;
    case "rematch": act({ t: "rematch" }); break;
    case "tipok": { let sn = {}; try { sn = JSON.parse(store("rfc_tips") || "{}"); } catch (e) { } sn[d.k] = 1; store("rfc_tips", JSON.stringify(sn)); render(); break; }
    case "tipsoff": store("rfc_tips_off", "1"); render(); break;
    case "tipson": store("rfc_tips_off", null); store("rfc_tips", null); toast("Dicas ligadas de novo."); render(); break;
    case "view": UI.view = d.k; UI.more = false; render(); window.scrollTo(0, 0); break;
    case "more": UI.more = !UI.more; render(); break;
    case "moreclose": if (e.target.closest("[data-stop]") && !e.target.closest("button")) return; UI.more = false; render(); break;
    case "menu": UI.menu = !UI.menu; render(); break;
    case "menuclose": if (e.target.closest("[data-stop]") && !e.target.closest("button")) return; UI.menu = false; render(); break;
    case "simtab": UI.simTab = d.k; render(); break;
    case "streamer": UI.streamer = !UI.streamer; store("rfc_streamer", UI.streamer ? "1" : ""); document.documentElement.dataset.streamer = UI.streamer ? "1" : ""; toast(UI.streamer ? "Modo streamer ligado: código e segredos escondidos." : "Modo streamer desligado."); render(); break;
    case "copycode": copyLink(); break;
    case "qr": UI.qr = true; render(); setTimeout(drawQR, 30); break;
    case "qrclose": if (e.target.closest("[data-stop]") && !e.target.closest("button[data-a=qrclose]")) return; UI.qr = false; render(); break;
    case "acctnew": acctCreate(); break;
    case "acctsave": acctSave(false); break;
    case "acctcopy": try { navigator.clipboard.writeText(fmtKey(acctKey())); toast("Código da conta copiado. Guarde bem!"); } catch (e) { toast(fmtKey(acctKey())); } break;
    case "acctshow": UI.showKey = !UI.showKey; render(); break;
    case "acctload": { const v = ($("#acctin") || {}).value; acctLoad(v); break; }
    case "peek": UI.peek = Date.now(); render(); setTimeout(render, 3100); break;
    case "prof": UI.prof = true; render(); break;
    case "profclose": if (e.target.closest("[data-stop]") && !e.target.closest("button[data-a=profclose]")) return; UI.prof = false; render(); break;
    case "mnavold": if (d.k === "topo") { UI.mtab = false; window.scrollTo({ top: 0, behavior: "smooth" }); render(); } else { UI.mtab = true; UI.tab = d.k; render(); setTimeout(() => { const el = document.getElementById("abas"); if (el) el.scrollIntoView({ behavior: "smooth" }); }, 30); } break;
    case "rtog": UI.reactOpen = !UI.reactOpen; render(); break;
    case "pphoto": { const inp = document.getElementById("pfile"); if (inp) inp.click(); break; }
    case "pphotodel": { const p = prof(); delete p.photo; saveProf(p); sendProf(); render(); break; }
    case "pav": { const p = prof(); p.av = d.k; saveProf(p); sendProf(); render(); break; }
    case "tclear": UI.tsel = null; render(); break;
    case "tauto": act({ t: "tac", v: { xi: null } }); UI.tsel = null; break;
    case "tform": act({ t: "tac", v: { f: d.k } }); UI.tsel = null; break;
    case "tsty": act({ t: "tac", v: { st: d.k } }); break;
    case "mute": UI.mute = !UI.mute; render(); break;
    case "share": shareImage(); break;
    case "gotac": UI.view = "prancheta"; render(); window.scrollTo(0, 0); break;
    case "offer": act({ t: "offer", id: +d.k, v: d.v === "1" }); break;
    case "live": UI.live = UI.live || {}; UI.live[d.k] = Date.now(); UI.liveOn = Date.now(); roar(false); render(); break;
    case "liveend": UI.live[d.k] = 1; render(); break;
    case "lgopen": UI.lgOpen = !UI.lgOpen; render(); break;
    case "lgreg": UI.lgReg = d.k; render(); break;
    case "setlg": act({ t: "settings", v: { league: d.k } }); UI.lgOpen = false; break;
  }
});
document.addEventListener("change", e => {
  const el = e.target;
  if (el.dataset.set) act({ t: "settings", v: { [el.dataset.set]: el.value } });
  if (el.dataset.a === "lgsel") { UI.lg = el.value; render(); }
  if (el.dataset.a === "pfav") { const p = prof(); p.fav = el.value ? +el.value : null; saveProf(p); sendProf(); render(); }
  if (el.id === "pnm") { UI.name = el.value.trim().slice(0, 16); store("rfc_name", UI.name); acctSaveSoon(); if (S && me()) act({ t: "join", pid: MYPID, name: UI.name }); render(); }
  if (el.dataset.a === "tcap") act({ t: "tac", v: { cap: el.value ? +el.value : null } });
  if (el.dataset.flag) { UI.flags[el.dataset.flag] = el.checked; render(); }
});
document.addEventListener("change", e => { if (e.target.id === "pfile") pickPhoto(e.target.files && e.target.files[0]); });
document.addEventListener("input", e => { if (e.target.id === "lgq") { UI.lgQ = e.target.value; render(); } });
document.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.id === "chatin") { const t = e.target.value.trim(); if (t) { act({ t: "chat", txt: t }); e.target.value = ""; } } });
window.addEventListener("pagehide", () => srvSend({ t: "bye" }));

function titBadges(p, max) {
  const t = p && p.tt; if (!t) return "";
  const L = [["w", "Copa do Mundo", "wc"], ["u", "Champions", "ucl"], ["b", "Libertadores", ""], ["e", "Euro", ""], ["a", "Copa América", ""], ["l", "Liga", ""]].filter(x => t[x[0]]);
  return `<div class="tits">${L.slice(0, max || 4).map(([k, n, c]) => `<span class="tit ${c}" title="${t[k]}x ${n}">🏆 ${n}${t[k] > 1 ? " ×" + t[k] : ""}</span>`).join("")}</div>`;
}
function banner(kick, title, text, extra, bc) {
  return `<section class="banner" style="${bc ? `--bc:${bc}` : ""}"><div class="wm">${LOGO}</div><div class="kick">${kick}</div><h2>${title}</h2>${text ? `<p>${text}</p>` : ""}${extra ? `<div class="row">${extra}</div>` : ""}</section>`;
}
function clubCard(m, i, inner) {
  const [k1, k2] = (W.C[m.club] && W.C[m.club].col) || ["#334", "#ccd"];
  return `<div class="club-card" style="--k1:${k1};--k2:${k2 || k1}">${m.club ? `<img class="wmc" src="https://tmssl.akamaized.net/images/wappen/big/${m.club}.png" alt="" onerror="this.remove()">` : ""}
    <div class="row">${m.club ? crest(m.club, "lg") : ""}<div style="flex:1"><h3>${esc(m.team || m.name)}</h3><div class="small row" style="gap:6px">${avHTML(m, "sm")}<b style="color:${m.color}">${esc(m.name)}</b>${m.cpu ? `<span class="muted">· bot</span>` : ""}${m.fav ? crest(m.fav) : ""}</div></div>${avHTML(m, "lg")}</div>${inner}</div>`;
}
function sellQueue() {
  const mk = S.mk, n = S.managers.length, start = S.order.indexOf(mk.chooser);
  return `<div class="sellq">${Array.from({ length: n }, (_, k) => S.order[(start + k) % n]).map((i, k) => { const m = S.managers[i]; const st = mk.blocked[i] != null ? "🚫" : mk.sell[i] == null ? (mk.sellTurn === i ? "decidindo..." : "na fila") : mk.sell[i] ? "vende" : "fica"; return `<span class="${mk.sellTurn === i ? "now" : mk.sell[i] != null ? "v" : ""}" style="--c:${m.color}"><b>${k + 1}</b> ${esc(m.name)} · ${st}</span>`; }).join("<span>→</span>")}</div>`;
}
function headlines(lg, half) {
  const se = season(), c = se.comps[lg]; if (!c) return "";
  const t = half ? c.half : sortTable(c.table); if (!t || !t.length) return "";
  const N = []; const lead = t[0][0], hum = S.managers.filter(m => mLg(m) === lg);
  N.push(["Liderança", `${W.C[lead].short} ${half ? "lidera" : "é campeão"} com ${pts(t[0])} pontos`, `${t[0][2]} vitórias em ${t[0][1]} jogos.`]);
  hum.forEach(m => { const k = t.findIndex(r => r[0] === m.club); if (k < 0) return; const r = t[k]; const tone = k === 0 ? "Fenômeno" : k < 4 ? "Na briga" : k >= t.length - 3 ? "Crise" : "Meio de tabela"; N.push([tone, `${W.C[m.club].short} em ${k + 1}º lugar`, `${esc(m.name)}: ${pts(r)} pts, saldo ${r[5] - r[6]}.`]); });
  const best = t.slice().sort((a, b) => b[5] - a[5])[0]; N.push(["Ataque", `${W.C[best[0]].short} tem o melhor ataque`, `${best[5]} gols marcados.`]);
  return `<div class="news">${N.slice(0, 6).map(([k, h, s]) => `<div><i>${k}</i><b>${esc(h)}</b><span>${s}</span></div>`).join("")}</div>`;
}
function scorersBox(lg) {
  const top = ((season().top || {})[lg] || []).slice(0, 8); if (!top.length) return "";
  return `<div class="sec"><h3>Artilheiros</h3></div><div class="scorers">${top.map(([pid, g, c]) => { const p = P(pid); return p ? `<div class="scorer">${photo(p, "")}<div><div class="small" style="font-weight:700">${esc(p.n)}</div><div class="row" style="gap:6px">${crest(c)}<b>${g}</b></div></div></div>` : ""; }).join("")}</div>`;
}
function marksHTML(o, compact) {
  const i = myIdx(); if (i < 0 || !S.mk || !o || !["market", "window"].includes(S.phase)) return "";
  const mk = cardMarks(S, i, o); if (!mk.length) return "";
  return `<div class="cmarks">${mk.map(x => `<span class="cmark ${x.good ? "good" : "bad"}" title="${x.good ? "Ajuda a cumprir" : "Quebra"} sua carta presidencial">${x.good ? "✓" : "✗"} ${compact ? "" : x.good ? "Sua carta: " : "Quebra carta: "}${esc(x.t)}</span>`).join("")}</div>`;
}
function presStatus(m, c) {
  const i = S.managers.indexOf(m);
  if (c.st === "ok") return ["ok", "Cumprida"]; if (c.st === "fail") return ["fail", "Não cumprida"];
  if (c.uni) return ["", "Confere no fim do mercado"];
  const d = PRES[c.k]; if (!d) return ["", ""];
  if (d.t === "fim") return ["wait", "Confere no fim da temporada"];
  let ctx; try { ctx = cardCtx(S, i, c); } catch (e) { return ["wait", "Em andamento"]; }
  if (PF[c.k] && PNEED[c.k] > 1) { const n = ctx.buys.filter(b => { try { return PF[c.k](P(b.pid), Object.assign({}, ctx, { pos: b.slot }), b); } catch (e) { return false; } }).length; return [n >= PNEED[c.k] ? "good" : "wait", `${Math.min(n, PNEED[c.k])}/${PNEED[c.k]} no mercado`]; }
  let ok = false; try { ok = !!d.ok(ctx); } catch (e) { }
  if (d.live) return [ok ? "good" : "fail", ok ? "Valendo: não pode quebrar até o fim do mercado" : "Quebrada"];
  return [ok ? "good" : "wait", ok ? "Já está cumprindo" : "Ainda falta"];
}
function missionsPanel(i) {
  const m = S.managers[i]; if (!m || !m.pres.length) return "";
  const ok = m.pres.filter(c => presStatus(m, c)[0] === "good" || c.st === "ok").length;
  return `<details class="card missions" ${isMobile() ? "" : "open"}><summary><h3 style="display:inline">Suas missões</h3> <span class="pill">${ok}/${m.pres.length} no caminho</span></summary><div class="col" style="margin-top:10px">${m.pres.map(c => presFace(m, c)).join("")}<span class="muted small">Jogador com ✓ verde no mercado ajuda a cumprir</span></div></details>`;
}
function calStrip() {
  const se = season(), st = se.step || 0, h = isHost() && S.phase === "sim";
  return `<div class="calstrip">${CAL.map((mo, k) => `<button class="cal ${k < st ? "done" : k === st ? "next" : ""} ${CAL_STOP[k] ? "stop" : ""}" ${h && k >= st ? `data-a="simto" data-k="${k}"` : "disabled"}><b>${mo}</b><span>${esc(CAL_WHAT[k])}</span><i>${k < st ? "✓ jogado" : k === st ? "próximo" : CAL_STOP[k] ? "⏸ para aqui" : ""}</i></button>`).join("")}</div>`;
}
function lastRes(cid, n) {
  const fx = (season().fx || {})[cid] || []; return fx.slice(-n).map(r => { const home = r.h === cid, gf = home ? r.gh : r.ga, ga = home ? r.ga : r.gh; const res = r.p ? ((home ? r.p[0] > r.p[1] : r.p[1] > r.p[0]) ? "V" : "D") : gf > ga ? "V" : gf < ga ? "D" : "E"; return `<span class="res ${res}" title="${esc(compName(r.c))} · ${esc(r.r)}: ${esc(W.C[home ? r.a : r.h].short)}">${gf}-${ga}</span>`; }).join("");
}
function clubSeasonCard(m, i) {
  const se = season(), lg = mLg(m), c = se.comps[lg], t = c ? sortTable(c.table) : [], pos = t.findIndex(r => r[0] === m.club) + 1;
  const rows = compsOf(S, m.club).filter(x => x.kind !== "league").map(x => {
    const R = (se.reach[m.club] || {})[x.id]; const alive = contAlive(x, m.club);
    if (!compRevealed(x)) return `<div class="crow"><span class="small muted">${esc(x.name)}</span><span class="small">🎬 Revele os resultados abaixo</span></div>`;
    const nx = x.next && x.next.pairs.find(p => p.includes(m.club)); const opp = nx && (nx[0] === m.club ? nx[1] : nx[0]);
    let st = x.champ === m.club ? `<b class="ok">🏆 Campeão!</b>` : !alive ? `<span class="bad">Eliminado${R ? " · " + esc(R[0]) : ""}</span>` : opp ? `Próximo (${esc(x.next.n)}): ${clubTag(opp, { short: true, noMgr: true })}` : x.wait && x.wait.includes(m.club) ? "Top 8: direto nas oitavas" : (x.kind === "cont" && !x.drawn) ? "Espera o sorteio (setembro)" : R ? esc(R[0]) : "Na disputa";
    if (x.kind === "cont" && alive && !x.next && !x.champ && (x.table || x.groups || x.zones)) { const tb = x.table || (x.groups && x.groups.find(g => g.some(r => r[0] === m.club))) || (x.zones && (x.zones.find(z => z.teams.includes(m.club)) || {}).table); if (tb) { const k = tb.findIndex(r => r[0] === m.club) + 1; if (k) st = `${k}º na ${x.groups ? "chave" : "fase de liga"} · ${pts(tb[k - 1])} pts`; } }
    return `<div class="crow"><span class="small muted">${esc(x.name)}</span><span class="small">${st}</span></div>`;
  }).join("");
  return clubCard(m, i, `<div class="row" style="justify-content:space-between"><span><b class="num" style="font-size:34px">${pos || "–"}º</b> <span class="muted small">na ${esc(c ? c.name : "")}${c ? ` · ${pts(t[pos - 1] || [0, 0, 0, 0])} pts · ${c.rd || 0}/${c.nr || (c.teams.length - 1) * 2} rodadas` : ""}</span></span></div><div class="row" style="gap:4px">${lastRes(m.club, 6)}</div>${rows}`);
}
function compPanel(c) {
  const se = season(), st = se.step || 0, hum = t => S.managers.some(m => m.club === t);
  let v = "";
  const last = (c.ko || []).filter(rd => rd.m === st - 1 || (rd.m == null && st >= 9));
  last.forEach((rd, ri) => {
    const ties = rd.ties.filter(t => c.kind !== "cup" || hum(t.a) || hum(t.b) || rd.ties.length <= 8).slice().sort((a, b) => (hum(a.a) || hum(a.b)) - (hum(b.a) || hum(b.b))); // seus jogos por último
    v += `<div class="small muted" style="margin-top:6px">${esc(rd.n)} · resultados</div><div class="ko1">${revealList(`k${se.n}:${st}:${c.id}:${ri}`, ties.map(t => [tieHidden(t), tieHTML(t)]), "Revelar o próximo resultado")}</div>`;
  });
  const allRevealed = last.every((rd, ri) => { const n = rd.ties.filter(t => c.kind !== "cup" || hum(t.a) || hum(t.b) || rd.ties.length <= 8).length; return (UI.reveal[`k${se.n}:${st}:${c.id}:${ri}`] || 0) >= n; });
  if (c.champ && allRevealed) v += `<div class="champline">🏆 Campeão: ${clubTag(c.champ)}</div>`;
  else if (c.champ) v += `<div class="small muted">Revele os resultados para ver o campeão.</div>`;
  if (c.next && allRevealed) {
    const ps = c.next.pairs.filter(p => c.kind !== "cup" || c.next.pairs.length <= 8 || hum(p[0]) || hum(p[1]));
    const pair = p => `<div class="pair ${hum(p[0]) || hum(p[1]) ? "hum" : ""}">${clubTag(p[0], { short: true, noMgr: true })}<span>x</span>${clubTag(p[1], { short: true, noMgr: true })}</div>`;
    v += `<div class="drawbox"><div class="kick">🎲 Sorteio · ${esc(c.next.n)}${c.wait ? " (os 8 primeiros esperam nas oitavas)" : ""}</div><div class="pairs">${revealList(`d${se.n}:${st}:${c.id}`, ps.map(p => [`<div class="pair hid"><span class="ball">⚽</span><span>x</span><span class="ball">⚽</span></div>`, pair(p)]), "Tirar a próxima bolinha")}</div></div>`;
  }
  if (c.kind === "cont" && !c.next && !c.champ && (c.groups || c.zones || c.table) && st >= 2 && st <= 4) {
    if (st === 2 && c.groups && !c.md) v += `<div class="grid2">${c.groups.map((g, k) => `<div class="small"><b>Grupo ${"ABCDEFGH"[k]}:</b> ${g.map(r => esc(W.C[r[0]].short)).join(", ")}</div>`).join("")}</div>`;
    else if (c.groups) v += `<div class="grid2">${c.groups.map((g, k) => g.some(r => hum(r[0])) || c.id === "lib" && k < 2 ? `<div><div class="small muted">Grupo ${"ABCDEFGH"[k]}</div>${tableHTML({ table: g }, { rows: g, h: 220 })}</div>` : "").join("")}</div>`;
    else if (c.zones) v += c.zones.filter(z => z.teams.some(hum)).map(z => tableHTML({ table: z.table }, { rows: z.table, h: 260 })).join("");
    else v += tableHTML(c, { rows: c.table.filter((r, k) => k < 8 || hum(r[0])), h: 300 });
  }
  if (!v) return "";
  return `<div class="card col comp-${c.kind}"><div class="row"><h3>${esc(c.name)}</h3>${c.country ? `<span class="pill">${esc(c.country)}</span>` : ""}</div>${v}</div>`;
}
/* ---------- aba de cartas ---------- */
function champsGrid(full) {
  const se = season(), lgs = myLeagues(), countries = new Set(lgs.map(l => W.L[l].country)), BIG = ["GB1", "ES1", "IT1", "L1", "FR1", "BRA1", "ARG1", "PO1"];
  const list = Object.values(se.comps).filter(c => c.champ && !c.hide && (full ? (c.kind !== "league" || W.L[c.id].tier === 1) : (c.kind === "cont" || c.id === "inter" || ["usc", "rec"].includes(c.id) || lgs.includes(c.id) || ((c.kind === "cup" || c.kind === "super") && countries.has(c.country || (c.teams && W.C[c.teams[0]] && W.L[W.C[c.teams[0]].lg].country))) || BIG.includes(c.id))));
  const ord = c => c.id === "inter" ? 0 : c.kind === "cont" ? 1 : lgs.includes(c.id) || (c.kind === "cup" && countries.has(c.country)) ? 2 : c.kind === "super" ? 3 : c.kind === "league" ? 4 : 5;
  list.sort((a, b) => ord(a) - ord(b));
  if (!list.length) return `<p class="muted">Nenhum campeão ainda. Os primeiros saem em agosto (supercopas).</p>`;
  return `<div class="champs">${list.map(c => { const m = S.managers.find(x => x.club === c.champ); return `<div class="champ ${m ? "hum" : ""}" ${m ? `style="--c:${m.color}"` : ""}><span class="cupi">🏆</span><small>${esc(c.name)}${c.kind === "league" || c.kind === "cup" ? ` · ${esc(c.country || W.L[c.lg].country)}` : ""}</small>${crest(c.champ, "lg")}<b>${esc(W.C[c.champ].short)}</b>${m ? `<span class="tagw" style="--c:${m.color}">${esc(m.name)}</span>` : ""}</div>`; }).join("")}</div>`;
}
function awardsBox() {
  const A = season().awards || []; if (!A.length) return "";
  return `<div class="sec"><h2>Prêmios individuais</h2><span class="muted small">Jogador premiado no seu time vale +1 ponto.</span></div><div class="awards">${A.map(a => { const p = P(a.pid); if (!p) return ""; const m = S.managers.find(x => x.club === a.c); return `<div class="award ${m ? "hum" : ""}" ${m ? `style="--c:${m.color}"` : ""}>${photo(p, "aph")}<div><small>${esc(a.n)}</small><b>${esc(p.n)}</b><div class="row small" style="gap:6px">${crest(a.c)} ${esc(W.C[a.c] ? W.C[a.c].short : "")}</div><div class="small muted">${esc(a.v)}</div>${m ? `<span class="tagw" style="--c:${m.color}">${esc(m.name)} +1</span>` : ""}</div></div>`; }).join("")}</div>`;
}
function simView() {
  const se = season(), st = se.step || 0, lgs = myLeagues();
  const comps = []; const seen = new Set();
  S.managers.forEach(m => compsOf(S, m.club).forEach(c => { if (c.kind !== "league" && !seen.has(c.id)) { seen.add(c.id); comps.push(c); } }));
  ["ucl", "lib", "uel", "sula", "inter"].forEach(k => { if (se.comps[k] && !seen.has(k)) { seen.add(k); comps.push(se.comps[k]); } });
  Object.values(se.comps).filter(c => c.kind === "super" && !c.hide && !seen.has(c.id) && st === 1).forEach(c => comps.push(c));
  const panels = comps.map(compPanel).filter(Boolean);
  const fast = S.settings.fast, sub = UI.simTab || "mes";
  const pendReveal = panels.some(p => p.includes('data-a="rev1"'));
  const tabs = [["mes", "Mês"], ["copas", `Copas${pendReveal ? " •" : ""}`], ["tabela", "Tabela"], ["campeoes", "Campeões"]];
  let inner = "";
  if (sub === "mes") inner = offersBox() + liveMatches() + `<div class="sec"><h2>Seus clubes</h2></div><div class="grid3">${S.managers.map((m, i) => clubSeasonCard(m, i)).join("")}</div>` + medBox() + growthBox((se.growth || []).filter(g => g[4] === st - 1 && (myIdx() < 0 || g[3] === myIdx())), `Evolução em ${CAL[st - 1] || ""}`, "O over muda durante a temporada: quem joga e faz gol cresce mais e ganha potencial.");
  if (sub === "copas") inner = panels.length ? `<div class="grid2" style="margin-top:12px">${panels.join("")}</div>` : `<p class="muted" style="margin-top:14px">Nenhum sorteio ou jogo de copa neste mês.</p>`;
  if (sub === "tabela") inner = lgs.map(lg => { const c = se.comps[lg]; return c ? `<div class="sec"><h2>${esc(c.name)}</h2><span class="pill">${c.rd || 0} de ${c.nr || "?"} rodadas</span></div>${tableHTML(c, { h: 2000 })}` : ""; }).join("");
  if (sub === "campeoes") inner = `<div style="margin-top:12px">${champsGrid(false)}</div>`;
  return `<div class="simhead"><div><div class="kick">${seasonLabel()} · calendário</div><h2>${st === 0 ? "A temporada vai começar" : `${CAL[st - 1]} simulado`}</h2>${st < CAL.length ? `<p class="small muted">Próximo: <b>${CAL[st]}</b>, ${esc(CAL_WHAT[st].toLowerCase())}.${fast ? " Modo rápido." : ""}</p>` : ""}</div>${dlEl(S.deadline)}</div>` +
  calStrip() + readyBar(st < CAL.length ? (fast ? `Simular até ${st < 5 ? "dezembro" : "maio"}` : `Simular ${CAL[st]}`) : "Continuar") +
  `<div class="subtabs">${tabs.map(([k, t]) => `<button class="${sub === k ? "on" : ""}" data-a="simtab" data-k="${k}">${t}</button>`).join("")}</div>` + inner;
}
function roletaWheel(x, key) {
  const n = ROLETA.length, seg = 360 / n, R = 100, C = 110;
  UI.spun = UI.spun || {}; if (!UI.spun[key]) UI.spun[key] = Date.now();
  const el = Date.now() - UI.spun[key], rot = 360 * 6 - (x.i * seg + seg / 2);
  const pt = (a, r) => { const t = (a - 90) * Math.PI / 180; return [C + r * Math.cos(t), C + r * Math.sin(t)]; };
  const segs = ROLETA.map((r, k) => { const [x0, y0] = pt(k * seg, R), [x1, y1] = pt((k + 1) * seg, R); const mid = k * seg + seg / 2, [tx, ty] = pt(mid, R * 0.62); const col = r.k === "livre" ? "#19c37d" : r.f ? (k % 2 ? "#b3263a" : "#d8344b") : (k % 2 ? "#3b2a6b" : "#5a3fa0"); return `<path d="M${C} ${C} L${x0.toFixed(1)} ${y0.toFixed(1)} A${R} ${R} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)} Z" fill="${col}" stroke="#0b1220" stroke-width="1.5"/><text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" transform="rotate(${mid} ${tx.toFixed(1)} ${ty.toFixed(1)})" text-anchor="middle" dominant-baseline="middle" font-size="10.5" font-weight="800" fill="#fff">${esc(ROL_SHORT[r.k] || r.k)}</text>`; }).join("");
  return `<div class="wheelbox"><svg viewBox="0 0 220 220" class="wheel" style="--rot:${rot}deg;animation-delay:-${Math.min(el, 5000)}ms">${segs}<circle cx="${C}" cy="${C}" r="16" fill="#0b1220" stroke="#f7c948" stroke-width="3"/></svg><span class="pointer"></span>
    <div class="wres" style="animation-delay:${Math.max(0, 4300 - el)}ms"><b>${esc(x.t)}</b>${x.amt ? `<span class="num bad">−${money(x.amt)}</span>` : ""}</div></div>`;
}
function lgInfo(id) {
  lgInfo.c = lgInfo.c || {}; if (lgInfo.c[id]) return lgInfo.c[id];
  const cl = W.byLeague[id].map(c => [c, clubLevel(S, c)]).sort((a, b) => b[1] - a[1]);
  return (lgInfo.c[id] = { avg: cl.reduce((s, x) => s + x[1], 0) / Math.max(1, cl.length), top: cl.slice(0, 3).map(x => x[0]), n: cl.length });
}
function lgTile(L, on, dis) {
  const inf = lgInfo(L.id), stars = Math.max(1, Math.min(5, Math.round((inf.avg - 62) / 3.6)));
  return `<button class="lgtile ${on ? "on" : ""}" ${dis ? "disabled" : `data-a="setlg" data-k="${L.id}"`}><div class="row" style="gap:8px">${flag(L.country)}<span class="small muted">${esc(L.country)}${L.tier > 1 ? ` · ${L.tier}ª divisão` : ""}</span></div><b>${esc(L.name)}</b><div class="crests">${inf.top.map(c => crest(c)).join("")}</div><div class="row small" style="justify-content:space-between"><span>${inf.n} clubes</span><span class="lgstars">${"★".repeat(stars)}<i>${"★".repeat(5 - stars)}</i></span></div></button>`;
}
function leaguePicker(dis) {
  const reg = UI.lgReg != null ? UI.lgReg : "UEFA", q = (UI.lgQ || "").toLowerCase();
  const L = Object.values(W.L).filter(L => (reg === "*" || (reg === "" ? !REG.some(r => r[0] && r[0] === L.conf) : L.conf === reg)) && (!q || (L.name + " " + L.country).toLowerCase().includes(q))).sort((a, b) => a.tier - b.tier || lgInfo(b.id).avg - lgInfo(a.id).avg);
  const st = S.settings;
  return `<div class="lgpick"><div class="row"><div class="tabs" style="margin:0">${REG.map(([k, t]) => `<button class="${reg === k ? "on" : ""}" data-a="lgreg" data-k="${k}">${t}</button>`).join("")}<button class="${reg === "*" ? "on" : ""}" data-a="lgreg" data-k="*">Todas</button></div><input type="text" id="lgq" placeholder="Buscar liga ou país" value="${esc(UI.lgQ || "")}" style="max-width:220px"></div>
    <div class="lggrid"><button class="lgtile rnd ${!st.league ? "on" : ""}" ${dis ? "disabled" : `data-a="setlg" data-k=""`}><b>🎲 Sorteio</b><span class="small muted">Uma das grandes ligas, sorteada na hora de começar.</span></button>${L.map(x => lgTile(x, st.league === x.id, dis)).join("")}</div></div>`;
}
function compRevealed(c) {
  const se = season(), st = se.step || 0, hum = t => S.managers.some(m => m.club === t);
  return (c.ko || []).filter(rd => rd.m === st - 1 || (rd.m == null && st >= 9)).every((rd, ri) => (UI.reveal[`k${se.n}:${st}:${c.id}:${ri}`] || 0) >= rd.ties.filter(t => c.kind !== "cup" || hum(t.a) || hum(t.b) || rd.ties.length <= 8).length);
}
function contAlive(x, cid) {
  if (x.champ) return x.champ === cid;
  if (x.kind === "cup") return (x.alive || []).includes(cid);
  if (x.next) return x.next.pairs.some(p => p.includes(cid)) || (x.wait || []).includes(cid);
  if ((x.ko || []).length) return false;
  return true;
}
function revealList(key, items, label) {
  // items: [html escondido, html revelado]; revela um por um, igual a tabela
  const n = items.length, v = UI.reveal[key] || 0;
  return `${items.map(([h, r], k) => k < v ? r : h).join("")}${v < n ? `<div class="row" style="margin-top:6px"><button class="btn sm gold" data-a="rev1" data-k="${key}" data-n="${n}">${label}</button><button class="btn sm ghost" data-a="revall" data-k="${key}" data-n="${n}">Mostrar tudo</button></div>` : ""}`;
}
function tieHidden(t) { return `<div class="tie2 hid"><span class="t">${clubTag(t.a, { short: true, noMgr: true })}</span><span class="sc num">? - ?</span><span class="t r">${clubTag(t.b, { short: true, noMgr: true })}</span></div>`; }
function cardsTab() {
  const i = myIdx();
  const cor = (m, k) => { const mine = k === i; const used = m.cor.filter(c => c.used), hand = m.cor.filter(c => !c.used); return `${used.map(c => `<div class="mline"><span>🃏</span><span><b>${esc(COR[c.k].name)}</b> (já usada)</span></div>`).join("")}${hand.map(c => mine && !hideSecret() ? `<div class="mline cor"><span>🃏</span><span><b>${esc(COR[c.k].name)}</b> · ${esc(COR[c.k].txt)} <span class="muted">Quando: ${esc(COR[c.k].when)}</span></span></div>` : `<div class="mline"><span>🃏</span><span class="muted">Coringa secreta</span></div>`).join("")}`; };
  return `${S.uni ? `<div class="face uni" style="margin-bottom:12px"><b>Carta universal (vale para todos)</b><div>${esc(UNI[S.uni].txt)}</div></div>` : `<p class="muted small">Sem carta universal nesta temporada${S.phase === "budget" ? " (ela sai no draft)" : ""}.</p>`}
  <div class="grid3">${S.managers.map((m, k) => `<div class="card col" style="border-top:4px solid ${m.color}"><div class="row">${crest(m.club)}<b>${esc(m.team || m.name)}</b><span class="muted small">${esc(m.name)}</span></div>
    <div class="small muted">Missões da diretoria</div>${m.pres.map(c => presFace(m, c)).join("") || `<div class="muted small">Nenhuma ainda.</div>`}
    <div class="small muted">Financeiras</div>${m.fin.map(f => `<div class="mline"><span>💰</span><span>${esc(f.t)}</span><b class="${f.amt >= 0 ? "ok" : "bad"}">${f.amt >= 0 ? "+" : "−"}${money(Math.abs(f.amt))}</b></div>`).join("") || `<div class="muted small">Nenhuma ainda.</div>`}
    <div class="small muted">Coringa${k === i ? " (só você vê a sua)" : ""}</div>${cor(m, k) || `<div class="muted small">Nenhuma ainda.</div>`}</div>`).join("")}</div>
  <div class="row" style="margin-top:12px"><button class="btn sm" data-a="rules" data-k="cards">Ver todas as cartas do jogo</button></div>`;
}
function rulesBody() {
  const st = S ? S.settings : { mode: "career" };
  const R = (c, n, t, p) => `<div class="rstep" style="--c:${c}"><i>${n}</i><div><b>${t}</b>${p}</div></div>`;
  return `<div class="rules">
  ${R("var(--gold)", "1", "Sala e clube", `<p>Quem cria a sala escolhe a liga, o modo e as regras, e manda o <b>link da sala</b> para os amigos (quem abre entra direto). É um link só: se a sala estiver cheia (12 presidentes) ou a partida já tiver começado, quem chega entra como <b>espectador</b> e assiste ao vivo. Na sala cheia, quem chega pega o lugar de um bot, se tiver. Todos pegam um clube da mesma liga; os bots escolhem por último. O orçamento depende do tamanho do clube, com um sorteio em cima.</p><p><b>Modos:</b> Uma temporada (prateleiras ouro, prata e bronze) ou Carreira (veteranos, auge e promessas, várias temporadas). <b>Ritmo rápido:</b> mercado de 6 posições, cartas de uma vez e temporada em dois cliques (uns 20 minutos).</p>`)}
  ${R("var(--blue)", "2", "Draft de cartas", `<p>A ordem é sorteada e cada um vira cartas escolhendo um número. A carta embaixo do número só é sorteada na hora. <b>2 presidenciais</b> (missões da diretoria, todo mundo vê), <b>2 financeiras</b> (metade boas, metade ruins) e <b>1 coringa</b> por temporada (secreta). A <b>universal</b> vale para todos. Metade no começo e o resto no meio do mercado, com a ordem invertida. Ninguém repete carta da temporada anterior.</p>`)}
  ${R("var(--silver)", "3", "Mercado, uma posição por vez", `<p>Quem está na vez escolhe a posição. Em <b>sentido horário</b>, cada um decide <b>vender ou manter</b> o titular (dá para comprar sem vender). Depois todos escolhem um jogador em segredo. Tem <b>uma opção por presidente</b> em cada rodada, e as cartas viram uma por uma. Selo <b>verde</b> = ajuda na sua missão; <b>vermelho</b> = quebra. Todo jogador que cumpre uma missão aparece em algum momento.</p><p>Dois no mesmo jogador? <b>Leilão</b>. Vendeu e não contratou? Entra o reserva. Sem dinheiro, o botão fica bloqueado. Se o tempo acabar, o jogo decide por você.</p>`)}
  ${R("var(--pitch)", "4", "Temporada no calendário", `<p>O mundo inteiro é simulado mês a mês: ligas, copas nacionais, Champions, Libertadores e as outras. O jogo para nos <b>sorteios</b> e em cada fase do <b>mata-mata</b>, e vocês revelam os resultados um por um. Em dezembro tem a tabela da metade (revelada de baixo pra cima) e a <b>janela</b>: até 2 reforços, sem leilão, quem clicar primeiro leva.</p><p><b>Clássico ao vivo:</b> jogo de liga entre dois presidentes da sala é jogado na hora, com todo mundo assistindo. No intervalo, cada técnico escolhe o estilo do 2º tempo.</p>`)}
  ${R("var(--violet)", "5", "Prancheta e elenco", `<p>Na aba <b>Prancheta</b>: formação (4-3-3, 4-4-2, 4-2-3-1, 3-5-2, 5-3-2), estilo (pressão alta, contra-ataque, posse, retranca: um vence o outro como pedra-papel-tesoura), titulares (o time começa com os melhores; toque em dois jogadores para trocar), <b>capitão</b> (+1 de força) e <b>treino do mês</b> (finalização, defesa, físico ou jovens). Aparece o valor de cada jogador.</p><p>O <b>over muda durante a temporada</b> e o <b>potencial</b> sobe com minutos e gols. Lesões são raras; expulsão tira o jogador do próximo jogo. Clubes de fora mandam <b>propostas</b> pelos seus jogadores. Sobem <b>2 garotos da base</b> por temporada. Na carreira, veteranos de 33+ podem pedir para se aposentar: você renova pagando ou deixa ir.</p>`)}
  ${R("var(--bronze)", "6", "Pontos e castigos", `<p>Liga 10, Champions 15, Libertadores 12, Intercontinental 10, outras continentais 6 a 8, copa nacional 5, supercopa 2 ou 3, posição na liga até 7, <b>prêmio individual +1</b>, mais jogadores na <b>seleção do campeonato +1</b>, missão cumprida +2 e não cumprida −2. Missão não cumprida também pune: ${st.mode === "career" ? "na carreira gira a <b>roleta do azar</b> (multa, perder jogador, ficar sem janela...)" : "em uma temporada, <b>−2 de força</b> no time"}.</p>`)}
  ${R("var(--red)", "7", "Perfil, conta e sala", `<p>No <b>perfil</b> (botão redondo no topo): foto ou escudo, time do coração e histórico. <b>Entre com Discord ou Google</b> para usar a mesma conta em qualquer aparelho (a foto da conta vem junto, se você ainda não tiver uma). Em <b>👥 Amigos</b> você tem um código e um link de amizade: quem abre o link vira seu amigo dos dois lados. Com a conta, cada partida <b>online</b> jogada até o fim entra no <b>🏅 Ranking entre amigos</b>: vitórias (terminar em 1º), títulos, pontos e aproveitamento seus, dos amigos e de quem já jogou com você. Ligue os <b>avisos</b> para ser chamado quando for a sua vez. <b>Modo streamer</b> (🎥) esconde o código da sala e suas coisas secretas. Saiu da sala? Volte pela página inicial: um bot cuida do seu time e ninguém pode pegá-lo por 2 minutos. No fim, dá para pedir <b>revanche</b> e compartilhar a imagem do resultado.</p>`)}
  ${R("var(--gold)", "💡", "Dicas", `<p>Jogador com selo verde ajuda na missão. Guarde a coringa para a hora certa. Olhe o dinheiro dos rivais antes do leilão. No celular, use a barra de baixo; no computador, a barra do lado.</p>`)}
  </div>`;
}
function catalogBody() {
  const pres = Object.entries(PRES), L = S && S.lg ? W.L[S.lg] : null;
  const pt = (k, d) => { try { return d.txt(L, S || { managers: [] }, null); } catch (e) { return k; } };
  return `<div class="catalog">
  <h3>Presidenciais (${pres.length})</h3><div class="clist">${pres.map(([k, d]) => `<div class="cl pres"><span>${d.t === "fim" ? "Fim da temporada · só carreira" : d.m === "one" ? "Mercado · uma temporada" : d.m === "car" ? "Mercado · carreira" : "Mercado"}</span>${esc(pt(k, d))}</div>`).join("")}</div>
  <h3>Universais (${Object.keys(UNI).length})</h3><div class="clist">${Object.values(UNI).map(u => `<div class="cl uni">${esc(u.txt)}</div>`).join("")}</div>
  <h3>Coringas (${Object.keys(COR).length})</h3><div class="clist">${Object.values(COR).map(c => `<div class="cl cor"><b>${esc(c.name)}</b> ${esc(c.txt)}<span>Quando: ${esc(c.when)}</span></div>`).join("")}</div>
  <h3>Financeiras (${FIN_GOOD.length + FIN_BAD.length})</h3><p class="muted small">O valor muda com o tamanho dos orçamentos da sala (abaixo, para orçamentos de uns €300 mi).</p><div class="clist">${FIN_GOOD.map(([t, v]) => `<div class="cl fin">${esc(t)} <b class="ok">+€${v} mi</b></div>`).join("")}${FIN_BAD.map(([t, v]) => `<div class="cl fin neg">${esc(t)} <b class="bad">−€${-v} mi</b></div>`).join("")}</div></div>`;
}
function rulesModal() {
  if (!UI.rules) return "";
  return `<div class="modal" data-a="rulesclose"><div class="mbox" data-stop="1"><div class="row"><div class="tabs" style="margin:0"><button class="${UI.rules !== "cards" ? "on" : ""}" data-a="rules" data-k="how">Como funciona</button><button class="${UI.rules === "cards" ? "on" : ""}" data-a="rules" data-k="cards">Todas as cartas</button></div><span class="spacer"></span><button class="btn sm" data-a="rulesclose">Fechar</button></div>${UI.rules === "cards" ? catalogBody() : rulesBody()}</div></div>`;
}
function offersBox() {
  const se = season(), i = myIdx(); const os = (se.offers || []).filter(o => o.m === (se.step || 0) - 1 || !o.st);
  if (!os.length) return "";
  return `<div class="sec"><h2>Propostas</h2><span class="muted small">Clubes de fora querendo seus jogadores. Sem resposta até simular o próximo mês, a proposta é recusada.</span></div><div class="grid2">${os.map(o => { const p = P(o.pid), m = S.managers[o.mi], mine = o.mi === i; if (!p) return ""; return `<div class="offer ${o.st || "open"}" style="--c:${m.color}">${photo(p, "oph")}<div class="col" style="gap:6px"><div class="small muted">${crest(o.from)} <b>${esc(W.C[o.from].name)}</b> quer ${mine ? "o seu" : `o de ${esc(m.name)}:`}</div><div class="onm">${esc(p.n)} <span class="num">${p.o}</span></div><div class="small muted">${p.pos} · ${p.age} anos · vale ${money(p.v)}</div><div class="oamt num">${money(o.amt)}</div>
    ${o.st ? `<div class="ost ${o.st}">${o.st === "yes" ? "✓ Vendido" : "✗ Recusada"}</div>` : mine ? `<div class="row"><button class="btn gold" data-a="offer" data-k="${o.id}" data-v="1">Aceitar</button><button class="btn" data-a="offer" data-k="${o.id}" data-v="0">Recusar</button></div>` : `<div class="small muted">Esperando ${esc(m.name)} decidir...</div>`}</div></div>`; }).join("")}</div>`;
}
function medBox() {
  const se = season(), st = se.step || 0; const news = (se.news || []).filter(n => n.m === st - 1);
  const out = Object.entries(se.inj || {}).filter(([id, v]) => v[0] > st && S.managers.some(m => P(+id) && P(+id).c === m.club));
  if (!news.length && !out.length) return "";
  return `<div class="sec"><h2>Departamento médico e disciplina</h2></div><div class="medgrid">${news.map(n => { const p = P(n.pid), m = S.managers[n.mi]; return p && m ? `<div class="med ${n.k}" style="--c:${m.color}">${photo(p, "mph")}<div><b>${n.k === "inj" ? "🚑 Lesão" : "🟥 Expulsão"}</b><div class="small">${esc(n.t)}</div><span class="tagw" style="--c:${m.color}">${esc(m.team)}</span></div></div>` : ""; }).join("")}</div>
  ${out.length ? `<div class="small muted" style="margin-top:8px">Lesionados agora: ${out.map(([id, v]) => `${esc(P(+id).n)} (volta em ${CAL[v[0]] || "maio"})`).join(" · ")}</div>` : ""}`;
}
function growthBox(list, title, sub) {
  if (!list || !list.length) return "";
  return `<div class="sec"><h2>${title}</h2><span class="muted small">${sub}</span></div><div class="growth">${list.slice(0, 18).map(([id, a, b, mi]) => { const p = P(id), m = S.managers[mi]; return p ? `<div class="gro ${b > a ? "up" : "down"}" ${m ? `style="--c:${m.color}"` : ""}>${photo(p, "gph")}<div><b>${esc(p.n)}</b><div class="small muted">${p.age} anos · ${p.pos}${m ? ` · ${esc(m.team)}` : ""}</div></div><div class="gnum num"><s>${a}</s><span>${b > a ? "▲" : "▼"} ${b}</span></div></div>` : ""; }).join("")}</div>`;
}
/* ---------- clássico ao vivo ---------- */
function hashS(str) { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function liveEvents(r, key) {
  let seed = hashS(key); const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  const end = r.et ? 120 : 90, ev = [];
  const goals = (side, n, ids) => { for (let k = 0; k < n; k++) { const min = r.et && rnd() < 0.15 ? 91 + Math.floor(rnd() * 29) : 2 + Math.floor(rnd() * 88); ev.push({ min, side, k: "gol", pid: ids && ids[k] }); } };
  goals("h", r.gh, r.sh); goals("a", r.ga, r.sa);
  (r.red || []).forEach(([side, pid]) => ev.push({ min: 20 + Math.floor(rnd() * 68), side, k: "vermelho", pid }));
  const extra = 7 + Math.floor(rnd() * 5);
  for (let k = 0; k < extra; k++) ev.push({ min: 1 + Math.floor(rnd() * (end - 1)), side: rnd() < 0.5 ? "h" : "a", k: ["chance", "defesa", "trave", "amarelo", "chance", "escanteio"][Math.floor(rnd() * 6)] });
  ev.forEach((e, k) => { const L = NARR[e.k]; if (L) e.f = L[Math.floor(rnd() * L.length)]; });
  ev.sort((a, b) => a.min - b.min);
  if (r.p) ev.push({ min: end + 1, k: "pen", side: r.p[0] > r.p[1] ? "h" : "a" });
  return { ev, end };
}
function liveMatch(r, key) {
  UI.live = UI.live || {}; UI.liveG = UI.liveG || {};
  const H = W.C[r.h], A = W.C[r.a], mh = S.managers.find(m => m.club === r.h), ma = S.managers.find(m => m.club === r.a);
  const t0 = UI.live[key], { ev, end } = liveEvents(r, key), SPEED = 280;
  const min = t0 ? Math.min(end + 2, Math.floor((Date.now() - t0) / SPEED)) : 0, over = t0 && min > end;
  const seen = ev.filter(e => e.min <= min), gh = seen.filter(e => e.k === "gol" && e.side === "h").length, ga = seen.filter(e => e.k === "gol" && e.side === "a").length;
  const goalNow = t0 && t0 > 1 && (UI.liveG[key] || 0) < gh + ga; if (t0) { if (goalNow) roar(true); UI.liveG[key] = gh + ga; }
  const lastGoal = seen.filter(e => e.k === "gol").slice(-1)[0], flash = lastGoal && min - lastGoal.min <= 3 && !over;
  const nm = (side, e) => { const p = e.pid && P(e.pid); return p ? esc(p.n) : side === "h" ? esc(H.short) : esc(A.short); };
  const txt = e => e.k === "pen" ? `Pênaltis: ${r.p[0]} x ${r.p[1]}` : (e.f || "").replace("{p}", nm(e.side, e)).replace("{t}", e.side === "h" ? esc(H.short) : esc(A.short));
  const team = (c, m, side) => `<div class="lteam ${side}">${crest(c, "lg")}<b>${esc(W.C[c].short)}</b>${m ? `<span class="tagw" style="--c:${m.color}">${esc(m.name)}</span>` : ""}</div>`;
  if (!t0) return `<div class="live idle"><div class="lhead"><span class="lbadge">⚔ Clássico da resenha</span><span class="muted small">${esc(compName(r.c))} · ${esc(r.r)}</span></div><div class="lscore">${team(r.h, mh, "h")}<div class="lsc num">? <i>x</i> ?</div>${team(r.a, ma, "a")}</div><button class="btn gold big" data-a="live" data-k="${esc(key)}">▶ Assistir ao vivo</button></div>`;
  return `<div class="live ${over ? "over" : "on"} ${flash ? "goal" : ""}"><div class="lhead"><span class="lbadge ${over ? "" : "rec"}">${over ? "Fim de jogo" : "● Ao vivo"}</span><span class="muted small">${esc(compName(r.c))} · ${esc(r.r)}</span><span class="spacer"></span><button class="btn sm ghost" data-a="mute">${UI.mute ? "🔇 Torcida" : "🔊 Torcida"}</button>${over ? "" : `<button class="btn sm ghost" data-a="liveend" data-k="${esc(key)}">Pular para o fim</button>`}</div>
    ${flash ? `<div class="goalbanner">GOOOOL!</div>` : ""}
    <div class="lscore">${team(r.h, mh, "h")}<div class="lsc num">${gh} <i>x</i> ${ga}${over && r.p ? `<small>pên. ${r.p[0]} x ${r.p[1]}</small>` : ""}</div>${team(r.a, ma, "a")}</div>
    <div class="lclock"><div class="lbar"><i style="width:${Math.min(100, min / end * 100)}%"></i></div><b class="num">${over ? "FIM" : Math.min(min, end) + "'"}</b></div>
    <div class="lfeed">${seen.slice().reverse().map(e => `<div class="le ${e.k} ${e.side}"><b class="num">${e.min > end ? "" : e.min + "'"}</b><span>${txt(e)}</span><em>${e.side === "h" ? esc(H.short) : esc(A.short)}</em></div>`).join("") || `<div class="muted small">Rola a bola!</div>`}</div></div>`;
}
/* ---------- imagem para compartilhar ---------- */
async function shareImage() {
  const W2 = 1080, H2 = 1350, cv = document.createElement("canvas"); cv.width = W2; cv.height = H2; const g = cv.getContext("2d");
  const grd = g.createLinearGradient(0, 0, 0, H2); grd.addColorStop(0, "#10203c"); grd.addColorStop(1, "#060a12"); g.fillStyle = grd; g.fillRect(0, 0, W2, H2);
  g.fillStyle = "rgba(25,195,125,.08)"; for (let x = 0; x < W2; x += 120) g.fillRect(x, 900, 60, 450);
  try { const img = new Image(); img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(LOGO.replace("<svg ", '<svg width="240" height="240" ')); await img.decode(); g.drawImage(img, 70, 60, 120, 120); } catch (e) { }
  g.fillStyle = "#fff"; g.font = "900 64px Arial Black, Arial, sans-serif"; g.fillText("PRANCHETA", 210, 125); g.fillStyle = "#f7c948"; g.fillText("FC", 210 + g.measureText("PRANCHETA ").width, 125);
  const se = season(), fin = S.phase === "final" || !career(S);
  g.fillStyle = "#9fb0cc"; g.font = "700 30px Arial, sans-serif"; g.fillText(`${W.L[S.lg] ? W.L[S.lg].name : ""} · ${fin ? "resultado final" : "temporada " + seasonLabel()}`, 210, 170);
  const rk = S.managers.slice().sort((a, b) => b.pts - a.pts);
  let y = 250;
  rk.forEach((m, k) => {
    const h = k === 0 ? 210 : 140; g.fillStyle = k === 0 ? "rgba(247,201,72,.16)" : "rgba(255,255,255,.05)"; g.beginPath(); g.roundRect(60, y, W2 - 120, h - 16, 26); g.fill();
    g.fillStyle = m.color; g.fillRect(60, y, 12, h - 16);
    g.fillStyle = k === 0 ? "#f7c948" : "#fff"; g.font = `900 ${k === 0 ? 84 : 56}px Arial Black, Arial, sans-serif`; g.fillText(`${k + 1}º`, 100, y + (k === 0 ? 110 : 80));
    g.fillStyle = m.color; g.font = `900 ${k === 0 ? 54 : 40}px Arial, sans-serif`; g.fillText(m.name, 260, y + (k === 0 ? 80 : 62));
    g.fillStyle = "#cdd6e8"; g.font = "600 28px Arial, sans-serif"; g.fillText(m.team, 260, y + (k === 0 ? 122 : 100));
    const tt = (fin ? m.titles.map(t => t.name) : (se.titles || []).filter(t => t.cid === m.club).map(t => t.name));
    if (tt.length) { g.fillStyle = "#f7c948"; g.font = "700 24px Arial, sans-serif"; g.fillText("🏆 " + tt.slice(0, 3).join(" · ") + (tt.length > 3 ? ` +${tt.length - 3}` : ""), 260, y + (k === 0 ? 162 : 128)); }
    g.fillStyle = "#fff"; g.font = `900 ${k === 0 ? 64 : 46}px Arial Black, Arial, sans-serif`; g.textAlign = "right"; g.fillText(`${m.pts}`, W2 - 100, y + (k === 0 ? 100 : 72)); g.font = "700 22px Arial"; g.fillStyle = "#9fb0cc"; g.fillText("pontos", W2 - 100, y + (k === 0 ? 132 : 100)); g.textAlign = "left";
    y += h; if (y > H2 - 160) return;
  });
  // campeões e prêmios da temporada
  const lgs = myLeagues(), ch = Object.values(se.comps).filter(c => c.champ && (lgs.includes(c.id) || ["ucl", "lib", "inter"].includes(c.id) || (c.kind === "cup" && lgs.some(l => W.L[l].country === c.country))));
  const bo = (se.awards || []).find(a => a.n === "Bola de Ouro"); y = Math.max(y + 20, 900);
  g.fillStyle = "#f7c948"; g.font = "900 34px Arial Black, Arial, sans-serif"; g.fillText("CAMPEÕES DA TEMPORADA", 70, y); y += 50;
  g.font = "700 28px Arial, sans-serif";
  ch.slice(0, 5).forEach(c => { g.fillStyle = "#9fb0cc"; g.fillText(c.name, 70, y); g.fillStyle = "#fff"; g.textAlign = "right"; g.fillText(W.C[c.champ].short, W2 - 70, y); g.textAlign = "left"; y += 42; });
  if (bo && P(bo.pid)) { g.fillStyle = "#a98bff"; g.fillText("Bola de Ouro", 70, y); g.fillStyle = "#fff"; g.textAlign = "right"; g.fillText(P(bo.pid).n, W2 - 70, y); g.textAlign = "left"; }
  g.fillStyle = "#5d6b84"; g.font = "700 28px Arial, sans-serif"; g.textAlign = "center"; g.fillText("Joga com a gente: pranchetafc-jogo.vercel.app", W2 / 2, H2 - 60);
  const blob = await new Promise(r => cv.toBlob(r, "image/png")); const file = new File([blob], "prancheta-fc-resultado.png", { type: "image/png" });
  try { if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: "Prancheta FC" }); return; } } catch (e) { }
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "prancheta-fc-resultado.png"; document.body.appendChild(a); a.click(); a.remove(); toast("Imagem salva! Manda no grupo.");
}
function liveMatches() {
  const se = season(), st = se.step || 0, seen = new Set(), list = [];
  const pend = (se.pend || []).filter(p => p.m === st - 1 || p.st !== "done");
  S.managers.forEach(m => ((se.fx || {})[m.club] || []).forEach(r => { if (r.m !== st - 1 || r.live) return; const other = r.h === m.club ? r.a : r.h; if (!S.managers.some(x => x.club === other)) return; const k = `${se.n}:${r.c}:${r.r}:${r.h}:${r.a}`; if (seen.has(k)) return; seen.add(k); list.push([r, k]); }));
  if (!list.length && !pend.length) return "";
  return `<div class="sec"><h2>Clássicos do mês</h2><span class="muted small">Jogo entre presidentes da sala, ao vivo.</span></div><div class="grid2">${pend.map(livePend).join("")}${list.map(([r, k]) => liveMatch(r, k)).join("")}</div>`;
}
const FXY = {
  "433": [[50, 89], [85, 70], [63, 75], [37, 75], [15, 70], [50, 58], [72, 44], [28, 44], [17, 22], [83, 22], [50, 14]],
  "442": [[50, 89], [85, 70], [63, 75], [37, 75], [15, 70], [38, 50], [62, 50], [14, 38], [86, 38], [38, 16], [62, 16]],
  "4231": [[50, 89], [85, 70], [63, 75], [37, 75], [15, 70], [38, 58], [62, 58], [50, 38], [16, 30], [84, 30], [50, 13]],
  "352": [[50, 89], [28, 74], [50, 77], [72, 74], [88, 48], [12, 48], [50, 57], [30, 42], [70, 42], [38, 16], [62, 16]],
  "532": [[50, 89], [88, 62], [28, 74], [50, 77], [72, 74], [12, 62], [50, 55], [30, 42], [70, 42], [38, 16], [62, 16]]
};
const FNAME = { "433": "4-3-3", "442": "4-4-2", "4231": "4-2-3-1", "352": "3-5-2", "532": "5-3-2" };
const STY_TIP = { eq: "Sem bônus nem fraqueza.", pressao: "Faz mais gols, mas sofre mais. Bom contra posse de bola.", contra: "Sofre menos e mata no contra-ataque. Bom contra pressão alta.", posse: "Controla o jogo. Bom contra retranca.", retranca: "Fecha a casinha, mas ataca pouco. Bom contra contra-ataque." };
function tacView() {
  const i = myIdx(), m = me(); if (!m || !m.club) return `<p class="muted">Escolha um clube para montar a prancheta.</p>`;
  const t = m.tac || { f: "433", st: "eq", xi: null, cap: null }, { xi, bench, slots } = teamXI(S, m.club), XY = FXY[t.f] || FXY["433"];
  const se = season(), sus = (se && se.sus) || {}, sel = UI.tsel || {};
  const auto = bestXI(S, m.club), autoStr = (() => { let s = 0; auto.xi.forEach((id, k) => s += id ? fitOvr(P(id), POS11[k]) : 40); return s / 11; })();
  const pitchHTML = `<div class="pitchbox tac">${'<div class="lines"></div><div class="half"></div><div class="circ"></div><div class="box"></div><div class="box t"></div>'}${xi.map((id, k) => { const p = id && P(id), [x, y] = XY[k], fit = p ? fitOvr(p, slots[k]) : 0, off = p && p.pos !== slots[k]; return `<button class="pp slot ${sel.s === k ? "sel" : ""} ${off ? "off" : ""}" data-a="tslot" data-k="${k}" style="left:${x}%;top:${y}%">${p ? photo(p, "") : `<span class="silh">${SILH}</span>`}<span class="o">${p ? fit : "–"}</span><span class="n">${p ? esc(p.n.split(" ").slice(-1)[0]) : slots[k]}${t.cap === id && id ? " ©" : ""}</span>${p ? `<span class="vl">${money(p.v)}</span>` : ""}<span class="sp">${slots[k]}</span></button>`; }).join("")}</div>`;
  return `<div class="side tacwrap"><div class="col">
    <div class="card col"><div class="row"><h3>Prancheta</h3><span class="spacer"></span><span class="pill">Força ${teamStr(S, m.club).toFixed(1)}</span><span class="pill">melhor time automático ${autoStr.toFixed(1)}</span></div>
      <div class="small muted">Clique num jogador do campo e depois em outro (ou num reserva) para trocar. Vale a partir do próximo jogo simulado. Número laranja = fora da posição de origem (rende menos).</div>
      ${pitchHTML}
      <div class="row"><button class="btn sm" data-a="tauto">Voltar para o melhor time</button>${sel.s != null || sel.b ? `<button class="btn sm ghost" data-a="tclear">Cancelar seleção</button>` : ""}</div></div></div>
    <div class="col">
    <div class="card col"><h3>Formação</h3><div class="seg">${Object.keys(FORM).map(f => `<button class="${t.f === f ? "on" : ""}" data-a="tform" data-k="${f}">${FNAME[f]}</button>`).join("")}</div>
      <h3>Estilo de jogo</h3><div class="stys">${Object.entries(STY).map(([k, v]) => `<button class="sty ${t.st === k ? "on" : ""}" data-a="tsty" data-k="${k}"><b>${v[0]}</b><span>${STY_TIP[k]}</span></button>`).join("")}</div>
      <label class="f">Capitão (+1 de força com ele em campo)<select data-a="tcap"><option value="">Sem capitão</option>${xi.filter(Boolean).map(id => `<option value="${id}" ${t.cap === id ? "selected" : ""}>${esc(P(id).n)} (${P(id).o})</option>`).join("")}</select></label></div>
    ${trainBox()}
    <div class="card col"><h3>Reservas</h3><div class="benchl">${bench.map(id => { const p = P(id); return `<button class="bp ${sel.b === id ? "sel" : ""}" data-a="tbench" data-p="${id}">${photo(p, "bph")}<span><b>${esc(p.n)}</b><small>${p.pos} · ${p.age} anos · ${money(p.v)}${sus[id] ? " · 🟥 suspenso" : ""}</small></span><i class="num">${p.o}</i></button>`; }).join("")}</div></div></div></div>`;
}
function tacClick(a, d) {
  const m = me(); if (!m) return; const t = m.tac || { f: "433" }; const { xi } = teamXI(S, m.club); const cur = xi.slice(); const sel = UI.tsel || {};
  const send = x => { act({ t: "tac", v: { xi: x } }); UI.tsel = null; };
  if (a === "tslot") { const k = +d.k; if (sel.s != null && sel.s !== k) { [cur[k], cur[sel.s]] = [cur[sel.s], cur[k]]; return send(cur); } if (sel.b) { cur[k] = sel.b; return send(cur); } UI.tsel = { s: k }; return render(); }
  if (a === "tbench") { const p = +d.p; if (sel.s != null) { cur[sel.s] = p; return send(cur); } UI.tsel = { b: p }; return render(); }
}
function youthBox() {
  const list = []; S.managers.forEach((m, mi) => (m.newYouth || []).forEach(id => list.push([id, mi])));
  if (!list.length) return "";
  return `<div class="sec"><h2>Subiram da base</h2><span class="muted small">Dois garotos por temporada em cada clube. Alguns viram craque.</span></div><div class="growth">${list.map(([id, mi]) => { const p = P(id), m = S.managers[mi]; return p ? `<div class="gro up youth" style="--c:${m.color}">${photo(p, "gph")}<div><b>${esc(p.n)}</b><div class="small muted">${p.pos} · ${p.age} anos · ${esc(m.team)}</div></div><div class="gnum num"><span>${p.o}</span><s>pot ${p.pot}</s></div></div>` : ""; }).join("")}</div>`;
}
/* ---------- clássico: narração e torcida ---------- */
const NARR = {
  gol: ["GOOOOL! {p} balança a rede!", "Que golaço de {p}!", "É dele! {p} não perdoa!", "Bola no ângulo! {p}!", "Explode a torcida: gol de {p}!"],
  chance: ["Quase! O {t} assusta.", "Passou raspando a trave!", "Chutou por cima, o {t} desperdiça.", "Que chance perdida do {t}!"],
  defesa: ["Que defesa! O goleiro do {t} vai buscar.", "Milagre embaixo das traves!", "Espalmou para escanteio!"],
  trave: ["NA TRAVE! O {t} quase marca!", "Carimbou o poste!"],
  amarelo: ["Cartão amarelo para o {t}.", "Entrada dura, amarelo."],
  vermelho: ["VERMELHO! {p} está expulso!"],
  escanteio: ["Escanteio para o {t}.", "Bola na área do {t}... afastada!"]
};
function roar(big) {
  try {
    if (UI.mute) return; const A = UI.ac || (UI.ac = new (window.AudioContext || window.webkitAudioContext)()); const len = big ? 2.6 : 0.9;
    const buf = A.createBuffer(1, A.sampleRate * len, A.sampleRate), d = buf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1);
    const src = A.createBufferSource(); src.buffer = buf; const f = A.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = big ? 900 : 600; f.Q.value = 0.7;
    const g = A.createGain(); const t = A.currentTime; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(big ? 0.55 : 0.18, t + 0.25); g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    src.connect(f); f.connect(g); g.connect(A.destination); src.start();
  } catch (e) { }
}
function livePend(p) {
  UI.liveG = UI.liveG || {};
  const H = W.C[p.h], A = W.C[p.a], mh = S.managers.find(m => m.club === p.h), ma = S.managers.find(m => m.club === p.a), i = myIdx(), me_ = S.managers[i];
  const side = me_ ? (me_.club === p.h ? "h" : me_.club === p.a ? "a" : null) : null, T = now();
  let min = 0; if (p.st === "h1") min = Math.min(45, (T - p.t0) / LIVE_MS); else if (p.st === "ht") min = 45; else if (p.st === "h2") min = Math.min(90, 45 + (T - p.t2) / LIVE_MS); else if (p.st === "done") min = 91;
  min = Math.floor(min);
  // eventos: gols do 1º tempo entre 1' e 45', do 2º entre 46' e 90'
  let seed = hashS("p" + S.season.n + ":" + p.id); const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  const ev = [], h1 = p.h1 || [0, 0], res = p.res;
  const add = (side_, n, from, ids, off) => { for (let k = 0; k < n; k++) ev.push({ min: from + Math.floor(rnd() * 44), side: side_, k: "gol", pid: ids && ids[off + k] }); };
  if (p.h1) { add("h", h1[0], 1, p.sh, 0); add("a", h1[1], 1, p.sa, 0); }
  if (res) { add("h", res.gh - h1[0], 46, p.sh, h1[0]); add("a", res.ga - h1[1], 46, p.sa, h1[1]); }
  for (let k = 0; k < 10; k++) ev.push({ min: 1 + Math.floor(rnd() * 89), side: rnd() < 0.5 ? "h" : "a", k: ["chance", "defesa", "trave", "amarelo", "chance", "escanteio"][Math.floor(rnd() * 6)] });
  ev.forEach(e => { const L = NARR[e.k]; if (L) e.f = L[Math.floor(rnd() * L.length)]; });
  ev.sort((a, b) => a.min - b.min);
  const seen = ev.filter(e => e.min <= min && (e.k !== "gol" || (e.min <= 45 ? p.h1 : res))), gh = seen.filter(e => e.k === "gol" && e.side === "h").length, ga = seen.filter(e => e.k === "gol" && e.side === "a").length;
  if ((UI.liveG[p.id] || 0) < gh + ga && p.st !== "done") roar(true); UI.liveG[p.id] = gh + ga;
  const last = seen.filter(e => e.k === "gol").slice(-1)[0], flash = last && min - last.min <= 3 && p.st !== "done";
  const nm = e => { const q = e.pid && P(e.pid); return q ? esc(q.n) : e.side === "h" ? esc(H.short) : esc(A.short); };
  const txt = e => (e.f || "").replace("{p}", nm(e)).replace("{t}", e.side === "h" ? esc(H.short) : esc(A.short));
  const team = (c, m, sd) => `<div class="lteam ${sd}">${crest(c, "lg")}<b>${esc(W.C[c].short)}</b>${m ? `<span class="tagw" style="--c:${m.color}">${esc(m.name)}</span>` : ""}${p.sty[sd] && p.st !== "pre" ? `<small class="muted">${esc(STY[p.sty[sd]][0])}</small>` : ""}</div>`;
  const lbl = { pre: "⚔ Clássico da resenha", h1: "● 1º tempo", ht: "Intervalo", h2: "● 2º tempo", done: "Fim de jogo" }[p.st];
  let mid = "";
  if (p.st === "pre") mid = `<button class="btn gold big" data-a="kickoff" data-k="${p.id}">▶ Dar o pontapé inicial</button><div class="small muted" style="text-align:center">O jogo é de verdade: no intervalo cada técnico escolhe o estilo do 2º tempo. Todo mundo da sala assiste junto. Se ninguém começar, o resultado sai quando o próximo mês for simulado.</div>`;
  if (p.st === "ht") mid = `<div class="htbox"><b>Intervalo: ${h1[0]} x ${h1[1]}</b>${side ? `<div class="small">Como o seu time volta para o 2º tempo?</div><div class="stys">${Object.entries(STY).map(([k, v]) => `<button class="sty ${p.sty[side] === k ? "on" : ""}" data-a="htsty" data-k="${p.id}" data-s="${k}"><b>${v[0]}</b><span>${STY_TIP[k]}</span></button>`).join("")}</div>` : `<div class="small muted">Os técnicos estão escolhendo a estratégia do 2º tempo...</div>`}<div class="row small muted">Volta em ${dlEl(p.htDl)} s</div></div>`;
  return `<div class="live ${p.st === "done" ? "over" : p.st === "pre" ? "idle" : "on"} ${flash ? "goal" : ""}"><div class="lhead"><span class="lbadge ${["h1", "h2"].includes(p.st) ? "rec" : ""}">${lbl}</span><span class="muted small">${esc(compName(p.c))} · ${esc(p.r)}</span><span class="spacer"></span><button class="btn sm ghost" data-a="mute">${UI.mute ? "🔇" : "🔊"} Torcida</button></div>
    ${flash ? `<div class="goalbanner">GOOOOL!</div>` : ""}
    <div class="lscore">${team(p.h, mh, "h")}<div class="lsc num">${p.st === "pre" ? "? <i>x</i> ?" : `${gh} <i>x</i> ${ga}`}</div>${team(p.a, ma, "a")}</div>
    ${p.st !== "pre" ? `<div class="lclock"><div class="lbar"><i style="width:${Math.min(100, min / 90 * 100)}%"></i></div><b class="num">${p.st === "done" ? "FIM" : p.st === "ht" ? "INT" : min + "'"}</b></div>` : ""}
    ${mid}${p.st !== "pre" ? `<div class="lfeed">${seen.slice().reverse().map(e => `<div class="le ${e.k} ${e.side}"><b class="num">${e.min}'</b><span>${txt(e)}</span><em>${e.side === "h" ? esc(H.short) : esc(A.short)}</em></div>`).join("") || `<div class="muted small">Rola a bola!</div>`}</div>` : ""}</div>`;
}
function trainBox() {
  const m = me(); if (!m) return ""; const cur = m.train || "none";
  const tip = { none: "Treino normal.", atk: "Mais gols nas partidas.", def: "Sofre menos gols.", fis: "Um pouco melhor em tudo e metade das lesões.", jov: "Os garotos ganham potencial duas vezes mais rápido." };
  return `<div class="card col"><h3>Treino do mês</h3><div class="stys">${Object.entries(TRAIN).map(([k, v]) => `<button class="sty ${cur === k ? "on" : ""}" data-a="train" data-k="${k}"><b>${v[0]}</b><span>${tip[k]}</span></button>`).join("")}</div></div>`;
}
function retireBox() {
  const i = myIdx(); const L = S.managers.map((m, mi) => [m, mi]).filter(([m]) => m.retReq && m.retReq.length); if (!L.length) return "";
  return `<div class="sec"><h2>Pensando em parar</h2><span class="muted small">Veteranos de 33+ que querem se aposentar. Renove pagando a taxa (sai do orçamento da próxima temporada) ou deixe ir.</span></div><div class="growth">${L.map(([m, mi]) => m.retReq.map(r => { const p = P(r.pid); if (!p) return ""; return `<div class="gro ret" style="--c:${m.color}">${photo(p, "gph")}<div><b>${esc(p.n)}</b><div class="small muted">${p.age} anos · ${p.pos} · ${p.o} · ${esc(m.team)}</div>${mi === i && !r.st ? `<div class="row" style="margin-top:6px"><button class="btn sm gold" data-a="renew" data-k="${r.pid}" data-v="1">Renovar por ${money(r.cost)}</button><button class="btn sm" data-a="renew" data-k="${r.pid}" data-v="0">Deixar ir</button></div>` : `<div class="small ${r.st === "yes" ? "ok" : r.st === "no" ? "bad" : "muted"}">${r.st === "yes" ? `Renovou (${money(r.cost)})` : r.st === "no" ? "Vai se aposentar" : "Decidindo... (sem resposta, ele se aposenta)"}</div>`}</div></div>`; }).join("")).join("")}</div>`;
}
function totyBox() {
  const se = season(), T = se.toty || {}; const lgs = Object.keys(T); if (!lgs.length) return "";
  return lgs.map(lg => { const ids = T[lg], XY = FXY["433"]; return `<div class="sec"><h2>Seleção do campeonato · ${esc(se.comps[lg] ? se.comps[lg].name : lg)}</h2><span class="muted small">Quem tiver mais jogadores aqui ganha +1 ponto.</span></div><div class="totyw"><div class="pitchbox toty"><div class="lines"></div><div class="half"></div><div class="circ"></div><div class="box"></div><div class="box t"></div>${ids.map((id, k) => { const p = id && P(id); if (!p) return ""; const [x, y] = XY[k]; const m = S.managers.find(mm => mm.club === p.c); return `<div class="pp ${m ? "mine" : ""}" style="left:${x}%;top:${y}%;${m ? `--c:${m.color}` : ""}">${photo(p, "")}<span class="o">${p.o}</span><span class="n">${esc(p.n.split(" ").slice(-1)[0])}</span></div>`; }).join("")}</div>
    <div class="col">${S.managers.filter(m => leagueOf(S, m.club) === lg).map(m => `<div class="row"><span class="tagw" style="--c:${m.color}">${esc(m.name)}</span><b class="num" style="font-size:24px">${ids.filter(id => id && P(id) && P(id).c === m.club).length}</b><span class="muted small">jogadores</span></div>`).join("")}</div></div>`; }).join("");
}
/* ---------- reações rápidas ---------- */
const REACTS = ["🔥", "😂", "😱", "👏", "🤡", "😭", "Chora não!", "Golaço!", "Roubado!", "É campeão!"];
function reactBar() {
  if (!S || myIdx() < 0 || S.phase === "lobby") return "";
  return `<div class="reactbar ${UI.reactOpen ? "open" : ""}"><button class="rtog" data-a="rtog">${UI.reactOpen ? "✕" : "😀"}</button>${REACTS.map(r => `<button class="ri" data-a="react" data-k="${esc(r)}">${esc(r)}</button>`).join("")}</div>`;
}
/* ---------- foto do perfil ---------- */
function drawReacts() {
  let box = document.getElementById("reacts"); if (!box) { box = document.createElement("div"); box.id = "reacts"; document.body.appendChild(box); }
  const T = now(), L = S && S.reacts ? S.reacts.filter(r => T - r.t < 4200) : [];
  const key = L.map(r => r.i).join(","); if (box.dataset.k === key) return; box.dataset.k = key;
  box.innerHTML = L.map((r, k) => { const m = S.managers[r.mi]; return `<div class="rbub" style="--c:${m ? m.color : "#fff"};left:${12 + (r.i * 37) % 70}%"><b>${esc(r.k)}</b><small>${m ? esc(m.name) : ""}</small></div>`; }).join("");
}
/* ---------- camisas (avatar dos jogadores): padrões de clubes de verdade, sem escudo ---------- */
// [padrão, cor 1, cor 2, cor 3, clube] · v listras verticais, h horizontais, s faixa diagonal, c faixa central, b faixa no peito, m mangas, x metades, p lisa
const AVKITS = [
  ["h", "#c8102e", "#111111", "", "Flamengo"], ["p", "#ffffff", "#111111", "", "Corinthians"], ["p", "#006437", "#ffffff", "", "Palmeiras"], ["b", "#ffffff", "#e30613", "#111111", "São Paulo"],
  ["p", "#ffffff", "#111111", "", "Santos"], ["s", "#111111", "#ffffff", "", "Vasco"], ["v", "#8a1538", "#00613c", "#ffffff", "Fluminense"], ["v", "#111111", "#ffffff", "", "Botafogo"],
  ["v", "#0d80bf", "#111111", "#ffffff", "Grêmio"], ["p", "#e30613", "#ffffff", "", "Internacional"], ["v", "#ffffff", "#111111", "", "Atlético-MG"], ["p", "#0033a0", "#ffffff", "", "Cruzeiro"],
  ["b", "#ffffff", "#0055a4", "#e30613", "Bahia"], ["h", "#d0101b", "#0b3d91", "#ffffff", "Fortaleza"], ["h", "#d71920", "#111111", "", "Sport"], ["v", "#c8102e", "#111111", "", "Athletico-PR"],
  ["v", "#111111", "#ffffff", "", "Ceará"], ["h", "#cc1010", "#111111", "", "Vitória"],
  ["p", "#ffffff", "#e8c400", "", "Real Madrid"], ["v", "#a50044", "#004d98", "", "Barcelona"], ["p", "#6cabdd", "#ffffff", "", "Manchester City"], ["p", "#c8102e", "#ffffff", "", "Liverpool"],
  ["p", "#da291c", "#111111", "", "Manchester United"], ["m", "#ef0107", "#ffffff", "", "Arsenal"], ["p", "#034694", "#ffffff", "", "Chelsea"], ["p", "#dc052d", "#ffffff", "", "Bayern"],
  ["c", "#0a1d4a", "#d0101b", "#ffffff", "PSG"], ["v", "#ffffff", "#111111", "", "Juventus"], ["v", "#d0101b", "#111111", "", "Milan"], ["v", "#0a4aa6", "#111111", "", "Inter de Milão"],
  ["p", "#fde100", "#111111", "", "Borussia Dortmund"], ["v", "#d0101b", "#ffffff", "", "Atlético de Madrid"], ["p", "#e30613", "#ffffff", "", "Benfica"], ["v", "#1d4fa8", "#ffffff", "", "Porto"]
];
const AVKITS_BR = 18; // as 18 primeiras são do Brasil
function kitIdx(av, name) { const m = /^k(\d+)$/.exec(av || ""); if (m && AVKITS[+m[1]]) return +m[1]; let h = 0; for (const c of String(name || av || "?")) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h % AVKITS.length; }
function kitSVG(k, txt) {
  const [pat, c1, c2, c3x] = AVKITS[k] || AVKITS[0], c3 = c3x || c2, id = "kt" + (kitSVG.n = (kitSVG.n || 0) + 1);
  const SH = "M30 12 L42 8 Q50 16 58 8 L70 12 L92 26 L82 44 L72 38 L72 92 L28 92 L28 38 L18 44 L8 26 Z";
  let d = "";
  if (pat === "v") for (let i = 1; i < 9; i += 2) d += `<rect x="${i * 11.1}" y="0" width="11.1" height="100" fill="${c3x && i % 4 === 3 ? c3 : c2}"/>`;
  if (pat === "h") for (let i = 1; i < 8; i += 2) d += `<rect x="0" y="${8 + i * 11}" width="100" height="11" fill="${c3x && i % 4 === 3 ? c3 : c2}"/>`;
  if (pat === "s") d = `<path d="M18 20 L34 8 L86 92 L70 92 Z" fill="${c2}"/>`;
  if (pat === "c") d = `<rect x="40" y="0" width="20" height="100" fill="${c2}"/>${c3x ? `<rect x="37" y="0" width="3" height="100" fill="${c3}"/><rect x="60" y="0" width="3" height="100" fill="${c3}"/>` : ""}`;
  if (pat === "b") d = c3x ? `<rect x="0" y="38" width="100" height="7" fill="${c2}"/><rect x="0" y="45" width="100" height="4" fill="#ffffff"/><rect x="0" y="49" width="100" height="7" fill="${c3}"/>` : `<rect x="0" y="40" width="100" height="16" fill="${c2}"/>`;
  if (pat === "m") d = `<path d="M70 12 L92 26 L82 44 L72 38 Z M30 12 L8 26 L18 44 L28 38 Z" fill="${c2}"/>`;
  if (pat === "x") d = `<rect x="50" y="0" width="50" height="100" fill="${c2}"/>`;
  const light = pat === "p" && /^#(f|e|6c|fd)/i.test(c1);
  const t = txt ? `<text x="50" y="75" text-anchor="middle" font-family="Archivo, Inter, sans-serif" font-weight="900" font-size="32" fill="${light ? "#111" : "#fff"}" stroke="rgba(0,0,0,.5)" stroke-width="${light ? 0 : 1.2}">${String(txt).replace(/[<>&"]/g, "")}</text>` : "";
  return `<svg class="kit" viewBox="4 4 92 92" aria-hidden="true"><defs><clipPath id="${id}"><path d="${SH}"/></clipPath></defs><path d="${SH}" fill="${c1}"/><g clip-path="url(#${id})">${d}</g><path d="M44 8 Q50 16 56 8 L58 9 Q50 22 42 9Z" fill="${pat === "p" ? c2 : "#fff"}"/><path d="${SH}" fill="none" stroke="rgba(0,0,0,.4)" stroke-width="2.5"/>${t}</svg>`;
}
function kitIni(name) { const w = String(name || "?").trim().split(/\s+/); return ((w[0] || "?")[0] + (w.length > 1 ? w[w.length - 1][0] : "")).toUpperCase(); }
/* camisa de um jogador da sala (p = {av, name}) */
function AV(p) { return p ? kitSVG(kitIdx(p.av, p.name), kitIni(p.name)) : kitSVG(0, "?"); }
/* seletor de camisa da tela inicial: Brasil e Europa */
const KSHORT = { "Manchester City": "Man. City", "Manchester United": "Man. United", "Inter de Milão": "Inter", "Borussia Dortmund": "Dortmund", "Atlético de Madrid": "Atl. Madrid", "Internacional": "Inter-RS", "Athletico-PR": "Athletico" };
function kitPicker(cur, name) {
  const k = /^k\d+$/.test(cur || "") ? kitIdx(cur, name) : -1, ini = kitIni(name || "?");
  const b = i => `<button type="button" class="${i === k ? "on" : ""}" data-a="av" data-k="k${i}" title="${AVKITS[i][4]}" aria-label="Camisa do ${AVKITS[i][4]}">${kitSVG(i, ini)}<small>${KSHORT[AVKITS[i][4]] || AVKITS[i][4]}</small></button>`;
  const all = AVKITS.map((_, i) => i);
  return `<div class="kitg"><span class="kitl">🇧🇷 Brasil</span><div class="kits">${all.slice(0, AVKITS_BR).map(b).join("")}</div><span class="kitl">🇪🇺 Europa</span><div class="kits">${all.slice(AVKITS_BR).map(b).join("")}</div>${k >= 0 ? `<span class="kitsel">Você vai jogar com a camisa do <b>${AVKITS[k][4]}</b></span>` : ""}</div>`;
}

/* ---------- troca a tela sem derrubar o campo em que a pessoa está digitando ---------- */
function setApp(html, root) {
  root = root || document.getElementById("app");
  const ae = document.activeElement;
  const typing = ae && ae.id && root.contains(ae) && (ae.tagName === "TEXTAREA" || (ae.tagName === "INPUT" && /^(text|search|email|tel|url|password|)$/.test(ae.type || "")));
  if (!typing) { root.innerHTML = html; return; }
  const tmp = root.cloneNode(false); tmp.innerHTML = html;
  const nw = tmp.querySelector("#" + (window.CSS && CSS.escape ? CSS.escape(ae.id) : ae.id));
  if (!nw || nw.tagName !== ae.tagName) { root.innerHTML = html; return; }
  const sync = (o, n) => { for (const a of [...o.attributes]) if (!n.hasAttribute(a.name) && a.name !== "value") o.removeAttribute(a.name); for (const a of [...n.attributes]) if (a.name !== "value" && o.getAttribute(a.name) !== a.value) o.setAttribute(a.name, a.value); };
  const walk = (o, n) => {
    if (o === ae) { sync(o, n); return true; }
    const nk = [...n.childNodes], ki = nk.findIndex(c => c === nw || (c.contains && c.contains(nw)));
    const ok = [...o.childNodes].find(c => c === ae || (c.contains && c.contains(ae)));
    if (ki < 0 || !ok || ok.nodeName !== nk[ki].nodeName) return false;
    for (const c of [...o.childNodes]) if (c !== ok) o.removeChild(c);
    nk.forEach((c, i) => { if (i < ki) o.insertBefore(c, ok); else if (i > ki) o.appendChild(c); });
    if (o !== root) sync(o, n);
    return walk(ok, nk[ki]);
  };
  if (!walk(root, tmp)) root.innerHTML = html;
}

function prof() { try { return JSON.parse(store("rfc_prof") || "{}"); } catch (e) { return {}; } }
function saveProf(p) { store("rfc_prof", JSON.stringify(p)); acctSaveSoon(); }
function hist() { try { return JSON.parse(store("rfc_hist") || "[]"); } catch (e) { return []; } }
function avatarOf(m) { return m && m.ph ? `<img src="${m.ph}" alt="" style="width:100%;height:100%;border-radius:inherit;object-fit:cover">` : AV(m || { name: "?" }); }
function recordGame() {
  if (!S || S.phase !== "final" || myIdx() < 0) return; const H = hist(); if (H.some(h => h.uid === S.uid)) return;
  const m = me(), rk = S.managers.slice().sort((a, b) => b.pts - a.pts), pos = rk.indexOf(m) + 1;
  H.unshift({ uid: S.uid, d: Date.now(), lg: S.lg, club: m.club, pos, n: S.managers.length, pts: m.pts, titles: m.titles.map(t => t.name), mode: S.settings.mode, seasons: S.hist.length, online: NET.mode === "online" });
  store("rfc_hist", JSON.stringify(H.slice(0, 60))); acctSaveSoon();
}
function profileBody() {
  const p = prof(), H = hist(), wins = H.filter(h => h.pos === 1).length, tit = H.reduce((s, h) => s + h.titles.length, 0), pts = H.reduce((s, h) => s + h.pts, 0);
  const fav = p.fav && W.C[p.fav] ? p.fav : null;
  const clubs = Object.values(W.C).filter(c => W.L[c.lg] && W.L[c.lg].tier === 1).sort((a, b) => a.name.localeCompare(b.name));
  const best = {}; H.forEach(h => { best[h.club] = (best[h.club] || 0) + h.titles.length; }); const topClub = Object.entries(best).sort((a, b) => b[1] - a[1])[0];
  return `<div class="profile">
    <div class="phead"><div class="pav">${p.photo ? `<img src="${p.photo}" alt="">` : AV({ av: p.av, name: UI.name })}</div><div><div class="small muted">Presidente</div><b class="pname">${esc(UI.name || "Sem nome")}</b>${fav ? `<div class="row small" style="gap:6px">${crest(fav)} Torce para o ${esc(W.C[fav].name)}</div>` : ""}</div></div>
    <div class="pstats"><div><b class="num">${H.length}</b><span>partidas</span></div><div><b class="num">${wins}</b><span>vitórias</span></div><div><b class="num">${tit}</b><span>títulos</span></div><div><b class="num">${pts}</b><span>pontos</span></div><div><b class="num">${H.length ? Math.round(wins / H.length * 100) : 0}%</b><span>aproveitamento</span></div></div>
    ${topClub ? `<div class="small muted">Clube em que você mais ganhou: <b>${esc(W.C[topClub[0]] ? W.C[topClub[0]].name : "")}</b> (${topClub[1]} títulos)</div>` : ""}
    <label class="f">Nome<input type="text" id="pnm" maxlength="16" value="${esc(UI.name)}" placeholder="Seu nome"></label>
    <div class="f">Foto<div class="row" style="margin-top:6px"><button class="btn sm gold" data-a="pphoto">📷 ${p.photo ? "Trocar foto" : "Colocar uma foto"}</button>${store("rfc_login_pic") ? `<button class="btn sm" data-a="pphotodc">Usar a foto do ${store("rfc_via") === "google" ? "Google" : "Discord"}</button>` : ""}${p.photo ? `<button class="btn sm ghost" data-a="pphotodel">Tirar a foto</button>` : ""}<input type="file" id="pfile" accept="image/*" style="display:none"><span class="muted small">A foto aparece para os amigos nas salas. Sem foto, vale o escudo abaixo.</span></div></div>
    <div class="f">Camisa do presidente${kitPicker(p.av, UI.name).replace(/data-a="av"/g, 'data-a="pav"')}</div>
    <label class="f">Time do coração<select data-a="pfav"><option value="">Nenhum</option>${clubs.map(c => `<option value="${c.id}" ${fav === c.id ? "selected" : ""}>${esc(c.name)} (${esc(W.L[c.lg].country)})</option>`).join("")}</select></label>
    ${acctBox()}
    <div class="row"><button class="btn sm gold" data-a="rank">🏅 Ranking</button><button class="btn sm" data-a="friends">👥 Amigos</button>${notifBtn()}${store("rfc_tips_off") ? `<button class="btn sm" data-a="tipson">💡 Ligar as dicas de novo</button>` : ""}</div>
    <h3>Histórico</h3>${H.length ? `<div class="phist">${H.map(h => `<div class="ph ${h.pos === 1 ? "win" : ""}"><b class="num">${h.pos}º</b>${crest(h.club)}<div><div>${esc(W.C[h.club] ? W.C[h.club].name : "?")} <span class="muted small">· ${esc(W.L[h.lg] ? W.L[h.lg].name : "")} · ${h.mode === "career" ? `carreira (${h.seasons} temp.)` : "uma temporada"} · ${h.n} presidentes</span></div>${h.titles.length ? `<div class="small" style="color:var(--gold)">🏆 ${h.titles.map(esc).join(", ")}</div>` : ""}</div><span class="small muted">${new Date(h.d).toLocaleDateString("pt-BR")}</span><b class="num">${h.pts} pts</b></div>`).join("")}</div>` : `<p class="muted small">Termine uma partida para ela aparecer aqui.</p>`}
    <p class="muted small">O perfil fica salvo neste aparelho e aparece para os amigos nas salas.</p></div>`;
}
function profModal() {
  if (!UI.prof) return "";
  return `<div class="modal" data-a="profclose"><div class="mbox" data-stop="1"><div class="row"><h2 style="margin:0">Perfil</h2><span class="spacer"></span><button class="btn sm" data-a="profclose">Fechar</button></div>${profileBody()}</div></div>`;
}
function sendProf() { const p = prof(); if (S && me() && (me().av !== (p.av || "") || (me().fav || null) !== (p.fav || null) || (me().ph || null) !== (p.photo || null))) act({ t: "profile", av: p.av || "", fav: p.fav || null, ph: p.photo || null }); }
function phaseKey() { if (!S) return "home"; const se = S.season; return S.phase + (S.phase === "sim" && se ? ":" + se.n + ":" + (se.step || 0) : "") + (S.phase === "market" && S.mk && S.mk.stage === "auction" && S.mk.auc ? ":auc" + S.mk.auc.pid : "") + (S.phase === "draw" && S.draft ? ":" + S.draft.stage : ""); }
function vinheta() {
  const k = phaseKey(); if (UI.vk === undefined) { UI.vk = k; return; } if (k === UI.vk) return; const prev = UI.vk; UI.vk = k; if (!S || S.phase === "lobby") return;
  if (prev.split(":")[0] !== k.split(":")[0] && UI.view !== "jogo") { UI.view = "jogo"; setTimeout(render, 0); }
  const se = S.season, st = se ? se.step || 0 : 0;
  const T = { clubs: ["Escolha do clube", W.L[S.lg] ? W.L[S.lg].name : ""], budget: ["Orçamentos", se ? `Temporada ${seasonLabel()}` : ""], draw: ["Draft de cartas", S.draft && S.draft.stage === 2 ? "Meio do mercado" : "Começo do mercado"], market: ["Mercado aberto", "Uma posição por vez"], mktend: ["Mercado fechado", "Hora de ver os times"], half: ["Metade da temporada", "Tabela revelada de baixo pra cima"], window: ["Janela de transferências", "Quem clicar primeiro leva"], end: ["Fim da temporada", "Campeões e prêmios"], summary: ["Resumo", "Pontos da resenha"], final: ["Temos um campeão!", "Resultado final"] }[S.phase];
  let t = T;
  if (S.phase === "sim") t = st === 0 ? ["Começa a temporada", seasonLabel()] : [CAL[st - 1], CAL_WHAT[st - 1]];
  if (S.phase === "market" && prev.split(":")[0] === "market" && !k.includes(":auc")) return; // só na entrada do mercado
  if (k.includes(":auc")) t = ["Leilão!", P(S.mk.auc.pid) ? P(S.mk.auc.pid).n : ""];
  if (!t) return;
  const el = document.createElement("div"); el.className = "vin"; el.innerHTML = `<div class="vstripe"></div><div class="vtxt"><small>${esc(t[1] || "")}</small><b>${esc(t[0])}</b></div>`;
  document.body.appendChild(el); setTimeout(() => el.remove(), 1700);
}
function avHTML(m, size) {
  if (!m) return ""; const c = m.color || "#888";
  if (m.ph) return `<img class="avph ${size || ""}" style="--c:${c}" src="${m.ph}" alt="">`;
  return `<span class="avph ${size || ""} emo kitav" style="--c:${c}">${AV(m)}</span>`;
}
function flipStyle(k) {
  if (!S.mk) return ""; UI.flip = UI.flip || {}; const key = "fl" + (S.season ? S.season.n : 0) + ":" + S.mk.round + ":" + S.mk.pos + (S.mk.rerolled ? "r" : "");
  if (!UI.flip[key]) UI.flip[key] = Date.now(); const el = Date.now() - UI.flip[key]; if (el > 4000) return null;
  return `animation-delay:${k * 280 - el}ms`;
}
function whoosh() {
  try { if (UI.mute) return; const A = UI.ac || (UI.ac = new (window.AudioContext || window.webkitAudioContext)()); const len = 0.35, buf = A.createBuffer(1, A.sampleRate * len, A.sampleRate), d = buf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const src = A.createBufferSource(); src.buffer = buf; const f = A.createBiquadFilter(); f.type = "bandpass"; f.Q.value = 2; const t = A.currentTime; f.frequency.setValueAtTime(400, t); f.frequency.exponentialRampToValueAtTime(3000, t + len);
    const g = A.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.25, t + 0.05); g.gain.exponentialRampToValueAtTime(0.0001, t + len); src.connect(f); f.connect(g); g.connect(A.destination); src.start(); } catch (e) { }
}
function confetti() {
  const box = document.createElement("div"); box.className = "confetti"; const cols = ["#f7c948", "#19c37d", "#3fa9f5", "#ff2bd6", "#00e5ff", "#ffffff"];
  box.innerHTML = Array.from({ length: 90 }, (_, k) => `<i style="left:${Math.random() * 100}%;background:${cols[k % cols.length]};animation-delay:${Math.random() * 0.6}s;animation-duration:${2.2 + Math.random() * 1.6}s;transform:rotate(${Math.random() * 360}deg)"></i>`).join("");
  document.body.appendChild(box); setTimeout(() => box.remove(), 4500); roar(true);
}
/* ---------- barra de baixo no celular ---------- */
function mobileNav() { return S && S.phase !== "lobby" && season() && isMobile() ? navBar() : ""; }
/* ---------- calendário em sub-abas (menos rolagem) ---------- */
function photoURL(img) { const cv = document.createElement("canvas"), N = 112; cv.width = cv.height = N; const g = cv.getContext("2d"); const s = Math.min(img.width, img.height); g.drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, N, N);
  let q = 0.8, url = cv.toDataURL("image/jpeg", q); while (url.length > 13000 && q > 0.3) { q -= 0.1; url = cv.toDataURL("image/jpeg", q); } return url; }
function setPhoto(url, msg) { const p = prof(); p.photo = url; saveProf(p); sendProf(); render(); if (msg) toast(msg); }
function pickPhoto(file) {
  if (!file) return; const rd = new FileReader();
  rd.onload = () => { const img = new Image(); img.onload = () => setPhoto(photoURL(img), "Foto atualizada!"); img.src = rd.result; };
  rd.readAsDataURL(file);
}
function loginPhoto(force) { const pic = store("rfc_login_pic"); if (!pic) { if (force) toast("Sua conta do Discord não tem foto."); return; } if (!force && prof().photo) return;
  const img = new Image(); img.crossOrigin = "anonymous"; img.onload = () => { try { setPhoto(photoURL(img), force ? "Foto do Discord colocada!" : ""); } catch (e) { if (force) toast("Não deu para pegar a foto agora."); } }; img.onerror = () => { if (force) toast("Não deu para pegar a foto agora."); }; img.src = pic; }
const NAV = [["jogo", "🏟️", "Jogo"], ["prancheta", "📋", "Prancheta"], ["time", "👥", "Elencos"], ["cartas", "🃏", "Cartas"], ["tab", "📊", "Tabelas"], ["comp", "🏆", "Copas"], ["jogos", "📅", "Jogos"], ["art", "⚽", "Artilharia"], ["chat", "💬", "Chat"]];
const isMobile = () => window.innerWidth <= 760;
function needsMe() {
  const i = myIdx(); if (i < 0 || !S) return false; const mk = S.mk;
  if (S.phase === "clubs") return !me().club;
  if (S.phase === "draw") return S.draft && S.draft.turn === i;
  if (S.phase === "market" && mk) { if (mk.blocked && mk.blocked[i] != null) return false; if (mk.stage === "pos") return mk.chooser === i; if (mk.stage === "sell") return mk.sellTurn === i; if (mk.stage === "cat") return mk.cats[i] === undefined; if (mk.stage === "pick") return mk.picks[i] == null && (mk.style !== "cat" || !!mk.cats[i]); if (mk.stage === "auction") return mk.auc && mk.auc.who.includes(i) && !mk.auc.out[i] && mk.auc.lead !== i; if (mk.stage === "bench") return !mk.benchDone[i]; if (mk.stage === "repick") return mk.rp && mk.rp.who.includes(i) && mk.rp.picks[i] === undefined; }
  if (S.phase === "window") return S.win && !S.win.done[i];
  if (S.phase === "sim") { const se = season(); if ((se.offers || []).some(o => o.mi === i && !o.st)) return true; if ((se.pend || []).some(p => p.st === "ht" && (me().club === p.h || me().club === p.a) && !p.sty[me().club === p.h ? "h" : "a"])) return true; }
  if (["budget", "mktend", "half", "end", "summary", "sim"].includes(S.phase)) return !S.ready[i];
  return false;
}
function unreadChat() { const n = (S.chat || []).length; return UI.view === "chat" ? (UI.chatSeen = n, 0) : Math.max(0, n - (UI.chatSeen || 0)); }
function navBar() {
  const v = UI.view || "jogo", nm = needsMe(), uc = unreadChat();
  const btn = ([k, ic, t]) => `<button class="nv ${v === k ? "on" : ""}" data-a="view" data-k="${k}"><span class="ic">${ic}</span><span class="lb">${t}</span>${k === "jogo" && nm && v !== "jogo" ? `<i class="badge pulse">!</i>` : ""}${k === "chat" && uc ? `<i class="badge">${uc}</i>` : ""}</button>`;
  if (isMobile()) {
    const main = ["jogo", "prancheta", "time", "tab"], more = NAV.filter(n => !main.includes(n[0]));
    return `<nav class="mnav2">${NAV.filter(n => main.includes(n[0])).map(btn).join("")}<button class="nv ${more.some(n => n[0] === v) ? "on" : ""}" data-a="more"><span class="ic">☰</span><span class="lb">Mais</span>${uc ? `<i class="badge">${uc}</i>` : ""}</button></nav>
      ${UI.more ? `<div class="sheet" data-a="moreclose"><div class="sheetbox" data-stop="1">${more.map(btn).join("")}</div></div>` : ""}`;
  }
  return `<nav class="snav">${NAV.map(btn).join("")}</nav>`;
}
function chatView() { return `<div class="grid2">${chatBox()}${logBox()}</div>`; }
function roomLink(code) { return "https://pranchetafc-jogo.vercel.app/?sala=" + code; }
function qrModal() { return `<div class="modal" data-a="qrclose"><div class="mbox qrbox" data-stop="1"><div class="row"><h2 style="margin:0">Aponte a câmera</h2><span class="spacer"></span><button class="btn sm" data-a="qrclose">Fechar</button></div><div id="qrc" class="qrc"><span class="muted">Gerando…</span></div><b class="qrcode num">${UI.streamer ? "••••" : esc(S.code)}</b><span class="muted small">Quem escanear entra direto na sala.</span></div></div>`; }
function drawQR() {
  const go = () => { const el = document.getElementById("qrc"); if (!el || !window.qrcode || !S) return; const q = qrcode(0, "M"); q.addData(roomLink(S.code)); q.make(); el.innerHTML = q.createSvgTag({ cellSize: 8, margin: 2, scalable: true }); };
  if (window.qrcode) return go();
  if (!drawQR.l) { drawQR.l = 1; const sc = document.createElement("script"); sc.src = "https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js"; sc.onload = go; document.head.appendChild(sc); }
}
async function copyLink() {
  const link = roomLink(S.code);
  try { if (navigator.share && isMobile()) { await navigator.share({ title: "Prancheta FC", text: "Bora jogar Prancheta FC! Entra na minha sala:", url: link }); return; } } catch (e) { }
  try { await navigator.clipboard.writeText(link); toast("Link da sala copiado! Manda no grupo."); } catch (e) { toast(UI.streamer ? "Não deu para copiar. Tente de novo." : link); }
}
/* ---------- conta na nuvem: perfil, histórico e identidade em qualquer aparelho ---------- */
function acctKey() { return store("rfc_acct") || ""; }
function fmtKey(k) { return k ? k.match(/.{1,4}/g).join("-") : ""; }
function newKey() { const A = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789", r = new Uint8Array(16); crypto.getRandomValues(r); return Array.from(r, x => A[x % A.length]).join(""); }
function acctData() { return { v: 1, pid: MYPID, name: UI.name, prof: prof(), hist: hist(), rooms: rooms(), theme: UI.theme }; }
async function acctSave(silent) {
  if (!window.CG_SERVER) return; const t = tok(), k = acctKey(); if (!t && !k) return;
  try {
    const r = t ? await fetch(srvBase() + "/user", { method: "POST", headers: { "content-type": "text/plain" }, body: JSON.stringify({ t, d: acctData() }) }) : await fetch(srvBase() + "/acct/" + k, { method: "POST", headers: { "content-type": "text/plain" }, body: JSON.stringify(acctData()) });
    const j = await r.json(); if (j.ok) { store("rfc_acct_t", String(j.t)); if (!silent) toast("Perfil salvo na nuvem!"); if (UI.prof) render(); } else if (j.err === "login") { store("rfc_tok", null); if (!silent) toast("Sua sessão expirou: entre de novo."); } else if (!silent) toast("Não deu para salvar agora.");
  } catch (e) { if (!silent) toast("Sem conexão: tente de novo."); }
}
function acctSaveSoon() { clearTimeout(UI.accT); UI.accT = setTimeout(() => acctSave(true), 1500); }
async function acctLoad(code) {
  const k = String(code || "").toUpperCase().replace(/[^A-Z0-9]/g, ""); if (k.length !== 16) { toast("O código tem 16 letras e números."); return; }
  try {
    const r = await fetch(String(window.CG_SERVER).replace(/\/+$/, "") + "/acct/" + k); const j = await r.json();
    if (!j.ok || !j.d) { toast("Código não encontrado."); return; }
    const d = j.d; store("rfc_acct", k); store("rfc_acct_t", String(d.t || Date.now()));
    if (d.pid) store("rfc_pid", d.pid); if (d.name) store("rfc_name", d.name);
    store("rfc_prof", JSON.stringify(d.prof || {})); store("rfc_hist", JSON.stringify(d.hist || [])); store("rfc_rooms", JSON.stringify(d.rooms || [])); if (d.theme) store("rfc_theme", d.theme);
    toast("Conta carregada! Abrindo..."); setTimeout(() => location.reload(), 700);
  } catch (e) { toast("Sem conexão: tente de novo."); }
}
async function acctCreate() { store("rfc_acct", newKey()); await acctSave(false); render(); }
function acctBox() {
  if (!window.CG_SERVER) return "";
  const t = tok(), via = store("rfc_via"), cfg = UI.authCfg; if (cfg === undefined) authCfg();
  const ts = +store("rfc_acct_t") || 0, VIA = { discord: "Discord", google: "Google" };
  if (t) return `<div class="acct on"><h3>☁️ Conectado ${via ? `com ${VIA[via] || via}` : ""}${store("rfc_login_name") ? ` · ${esc(store("rfc_login_name"))}` : ""}</h3><p class="small muted">Seu perfil, histórico e salas ficam salvos na sua conta. Em outro aparelho, é só entrar com a mesma conta.</p>
    <div class="row small muted">${ts ? `Salvo: ${new Date(ts).toLocaleString("pt-BR")}` : ""}<span class="spacer"></span><button class="btn sm" data-a="acctsave">Salvar agora</button><button class="btn sm ghost" data-a="logout">Sair da conta</button></div></div>`;
  const btns = cfg ? `${cfg.discord ? `<a class="btn login dc" href="${srvBase()}/auth/discord">Entrar com Discord</a>` : ""}${cfg.google ? `<a class="btn login gg" href="https://pranchetafc-jogo.vercel.app/auth/google">Entrar com Google</a>` : ""}` : `<span class="muted small">Carregando...</span>`;
  const k = acctKey();
  return `<div class="acct"><h3>Entrar para salvar o perfil</h3><p class="small muted">Com a conta, seu perfil, histórico e salas vão junto para qualquer celular ou computador. Só usamos seu nome e foto. <a href="https://pranchetafc-jogo.vercel.app/privacidade.html" target="_blank" rel="noopener">Privacidade</a></p>
    <div class="row">${btns}${cfg && !cfg.discord && !cfg.google ? `<span class="muted small">Login ainda sendo configurado. Use o código abaixo por enquanto.</span>` : ""}</div>
    <details class="small"${k ? " open" : ""}><summary class="muted">Ou usar um código secreto (sem login)</summary><div class="col" style="margin-top:8px;gap:8px">
    ${k ? `<div class="keyrow"><code>${!UI.streamer || UI.showKey ? fmtKey(k) : "••••-••••-••••-••••"}</code><button class="btn sm" data-a="acctcopy">Copiar</button>${UI.streamer ? `<button class="btn sm ghost" data-a="acctshow">${UI.showKey ? "Esconder" : "Mostrar"}</button>` : ""}<button class="btn sm" data-a="acctsave">Salvar agora</button></div>` : `<button class="btn sm" data-a="acctnew">Criar código e salvar</button>`}
    <div class="row"><input type="text" id="acctin" maxlength="19" placeholder="Já tenho um código: XXXX-XXXX-XXXX-XXXX" style="flex:1;text-transform:uppercase"><button class="btn sm" data-a="acctload">Entrar</button></div></div></details></div>`;
}
/* ---------- link para o público (só assistir) ---------- */
function srvBase() { return String(window.CG_SERVER || "").replace(/\/+$/, ""); }
function tok() { return store("rfc_tok") || ""; }
async function authCfg() { if (UI.authCfg !== undefined) return UI.authCfg; UI.authCfg = null; try { UI.authCfg = await (await fetch(srvBase() + "/auth/config")).json(); } catch (e) { UI.authCfg = { discord: false, google: false }; } render(); return UI.authCfg; }
function applyAcct(d) {
  if (d.name) store("rfc_name", d.name); store("rfc_prof", JSON.stringify(d.prof || {})); store("rfc_hist", JSON.stringify(d.hist || [])); store("rfc_rooms", JSON.stringify(d.rooms || [])); if (d.theme) store("rfc_theme", d.theme);
  const changed = d.pid && d.pid !== MYPID; if (d.pid) store("rfc_pid", d.pid); return changed;
}
async function loginDone(t, via, name, pic) {
  store("rfc_tok", t); store("rfc_via", via || ""); if (name) store("rfc_login_name", name); store("rfc_login_pic", pic || null);
  try {
    const j = await (await fetch(srvBase() + "/user?t=" + encodeURIComponent(t))).json();
    if (j.who && j.who.pic) store("rfc_login_pic", j.who.pic);
    if (j.ok && j.d && j.d.pid) { toast("Bem-vindo de volta!"); if (applyAcct(j.d)) { setTimeout(() => location.reload(), 600); return; } UI.name = store("rfc_name") || UI.name; loginPhoto(); render(); }
    else { // primeira vez: esta conta passa a guardar o perfil deste aparelho
      if (!UI.name && name) { UI.name = name.slice(0, 16); store("rfc_name", UI.name); }
      await acctSave(true); loginPhoto(); toast("Conta criada! Seu perfil agora fica salvo."); render();
    }
  } catch (e) { toast("Entrou, mas não deu para baixar o perfil agora."); }
}
function logout() { store("rfc_tok", null); store("rfc_via", null); store("rfc_login_name", null); store("rfc_login_pic", null); toast("Você saiu da conta. O perfil continua neste aparelho."); render(); }
function watchLink(code) { return "https://pranchetafc-jogo.vercel.app/?assistir=" + code; }
async function copyWatch() { try { await navigator.clipboard.writeText(watchLink(S.code)); toast("Link para o público copiado! Quem abrir só assiste."); } catch (e) { toast(watchLink(S.code)); } }
function isOn(i) { const m = S.managers[i]; if (!m || m.cpu) return null; if (NET.mode === "local") return true; return S.on ? S.on[i] === "1" : null; }
function onDot(i) { const o = isOn(i); return o == null ? "" : `<span class="ondot ${o ? "on" : ""}" title="${o ? "Online" : "Desconectado"}"></span>`; }
/* ---------- avisos quando for a sua vez ---------- */
function turnText() { const mk = S.mk; if (S.phase === "market" && mk) return { pos: "Escolha a posição da rodada", sell: "Vende ou mantém o titular?", cat: "Escolha a categoria", pick: "Escolha o seu jogador", auction: "Leilão! Dê o seu lance", bench: "Decida os reservas", repick: "Segunda chance no mercado" }[mk.stage] || "É a sua vez"; return { clubs: "Escolha o seu clube", draw: "Sua vez de tirar a carta", window: "Janela aberta: contrate reforços", sim: "A temporada espera por você" }[S.phase] || "Todos esperando você ficar pronto"; }
function beep() { try { if (UI.mute) return; const A = UI.ac || (UI.ac = new (window.AudioContext || window.webkitAudioContext)()); const o = A.createOscillator(), g = A.createGain(), t = A.currentTime; o.frequency.setValueAtTime(880, t); o.frequency.setValueAtTime(1320, t + 0.12); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.2, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.35); o.connect(g); g.connect(A.destination); o.start(); o.stop(t + 0.4); } catch (e) { } }
function turnWatch() {
  if (!S || NET.mode !== "online") { document.title = "Prancheta FC"; return; }
  const nm = needsMe(); if (nm && !UI.lastNm) {
    const txt = turnText();
    if (document.hidden && store("rfc_notif") && window.Notification && Notification.permission === "granted") { try { new Notification("Prancheta FC: sua vez!", { body: txt, tag: "vez", renotify: true }); } catch (e) { } }
    if (document.hidden || UI.view !== "jogo") beep(); try { navigator.vibrate && navigator.vibrate([120, 60, 120]); } catch (e) { }
  }
  UI.lastNm = nm; document.title = nm && document.hidden ? (Date.now() % 2000 < 1000 ? "⚡ Sua vez!" : "Prancheta FC") : "Prancheta FC";
}
async function askNotif() {
  if (!window.Notification) { toast("Este navegador não mostra avisos. O jogo vai vibrar e apitar quando for a sua vez."); store("rfc_notif", "1"); render(); return; }
  try { const p = await Notification.requestPermission(); if (p === "granted") { store("rfc_notif", "1"); toast("Pronto! Você recebe um aviso quando for a sua vez."); } else toast("Avisos bloqueados no navegador. Dá para liberar nas configurações do site."); } catch (e) { toast("Não deu para ativar os avisos aqui."); }
  render();
}
function notifBtn() { const on = store("rfc_notif") && (!window.Notification || Notification.permission === "granted"); return `<button class="btn sm ${on ? "" : "gold"}" data-a="notif">${on ? "🔔 Avisos ligados" : "🔔 Avisar quando for a minha vez"}</button>`; }
/* ---------- dicas da primeira partida ---------- */
const TIPS = {
  clubs: "Escolha o seu clube. Clube maior = orçamento maior, mas o time já é forte e tem menos para melhorar.",
  budget: "Este é o dinheiro de cada um para o mercado. Quando todos estiverem prontos, começa o draft das cartas.",
  draw: "Na sua vez, escolha um número: embaixo dele tem uma carta. Presidenciais são missões; financeiras mexem no dinheiro; a coringa é secreta e você usa na hora certa.",
  "market:pos": "Quem está na vez escolhe a posição da rodada. Todo mundo disputa jogadores dessa posição.",
  "market:sell": "Na sua vez, decida: vender o titular (o dinheiro entra na hora) ou manter. Dá para comprar mesmo sem vender.",
  "market:cat": "Carreira: escolha em segredo se vai atrás de veteranos, jogadores no auge ou promessas.",
  "market:pick": "Escolha um jogador em segredo. Se outro presidente escolher o mesmo, vira leilão. Selo verde = ajuda na sua missão.",
  "market:auction": "Leilão! Dê lances até alguém desistir. Quem perde pode ter uma segunda chance com as sobras.",
  mktend: "Mercado fechado: veja como ficou cada time e quais missões foram cumpridas.",
  sim: "A temporada anda mês a mês. Revele os resultados das copas e assista aos clássicos ao vivo. Na Prancheta você muda formação, estilo, titulares e treino.",
  half: "Metade da temporada: a tabela é revelada de baixo pra cima. Depois abre a janela de transferências.",
  window: "Janela: até 2 reforços, sem leilão. Quem clicar primeiro leva.",
  end: "Fim da temporada: campeões, prêmios individuais, seleção do campeonato e pontos de cada presidente.",
  summary: "Resumo da temporada. Missão não cumprida gira a roleta do azar."
};
function tipBox() {
  if (!S || myIdx() < 0 || store("rfc_tips_off")) return ""; const k = S.phase === "market" && S.mk ? "market:" + (S.mk.stage === "pick" && S.mk.style === "cat" ? "pick" : S.mk.stage) : S.phase;
  const t = TIPS[k]; if (!t) return ""; let seen = {}; try { seen = JSON.parse(store("rfc_tips") || "{}"); } catch (e) { } if (seen[k]) return "";
  return `<div class="tip"><span>💡</span><div><b>Dica</b><div class="small">${esc(t)}</div></div><div class="col" style="gap:4px"><button class="btn sm gold" data-a="tipok" data-k="${k}">Entendi</button><button class="btn sm ghost" data-a="tipsoff">Não mostrar mais</button></div></div>`;
}
/* ---------- vestiário com quem está online, link e link do público ---------- */
function lobbyPeople() {
  const h = isHost();
  return `<div class="card col"><div class="row"><h3>Presidentes</h3><span class="muted small">${S.managers.filter((m, i) => isOn(i)).length} online</span><span class="spacer"></span>${h ? `<button class="btn sm" data-a="addbot">+ Bot</button>` : ""}</div>
      <div class="grid2">${S.managers.map((m, i) => `<div class="mgr ${m.pid === MYPID ? "me" : ""}" style="--c:${m.color}"><div class="t"><span class="row" style="gap:10px"><span class="avatar" style="--c:${m.color}">${avatarOf(m)}</span><span>${onDot(i)} ${esc(m.name)}${m.fav ? ` ${crest(m.fav)}` : ""}${m.cpu ? ` <span class="pill">bot</span>` : ""}${m.pid === S.hostPid ? ` <span class="pill you">anfitrião</span>` : ""}</span></span>${h && m.pid !== S.hostPid ? `<button class="btn sm ghost" data-a="kick" data-i="${i}">Tirar</button>` : ""}</div></div>`).join("")}</div>
      ${S.managers.some((m, i) => isOn(i) === false) ? `<div class="small muted">Bolinha cinza = desconectado. Se não voltar, um bot joga no lugar dele.</div>` : S.managers.filter(m => !m.cpu).length > 1 ? `<div class="small ok">✓ Todo mundo online.</div>` : ""}
      <div class="row">${notifBtn()}</div>
      ${h ? `<button class="btn gold big" data-a="start">Começar</button>` : `<p class="muted" style="margin:0">Esperando o anfitrião começar...</p>`}</div>`;
}
/* ---------- ranking entre amigos ---------- */
async function loadRank(op) {
  if (!tok()) { UI.rankD = null; render(); return; }
  const p = prof(), body = Object.assign({ t: tok(), name: UI.name || store("rfc_login_name") || "", ph: p.photo || "", av: p.av || "" }, op || {});
  try { const r = await fetch(srvBase() + "/rank", { method: "POST", headers: { "content-type": "text/plain" }, body: JSON.stringify(body) }); const j = await r.json(); UI.rankD = j.ok ? j : { err: j.err || "x" }; if (j.ok && body.op === "add") store("rfc_amigo", null);
    if (j.ok && j.msg) toast(j.msg === "nf" ? "Código não encontrado. Confere com seu amigo." : j.msg === "self" ? "Esse é o seu próprio código 😄" : `Agora vocês são amigos${j.msg.slice(3) ? ": " + j.msg.slice(3) : ""}!`);
  } catch (e) { UI.rankD = { err: "rede" }; }
  render();
}
function friendLink(c) { return "https://pranchetafc-jogo.vercel.app/?amigo=" + c; }
async function shareFriend() { const D = UI.rankD; if (!D || !D.code) return; const l = friendLink(D.code);
  try { if (navigator.share && isMobile()) { await navigator.share({ title: "Prancheta FC", text: "Me adiciona como amigo no Prancheta FC:", url: l }); return; } } catch (e) { }
  try { await navigator.clipboard.writeText(l); toast("Link de amizade copiado! Manda pro seu amigo."); } catch (e) { toast(l); } }
function rankAv(u) { return `<span class="rav">${u.ph ? `<img src="${u.ph}" alt="">` : AV(u)}</span>`; }
function rankModal() {
  if (!UI.rank) return "";
  const D = UI.rankD, tab = UI.rankTab || "rank", by = UI.rankBy || "w", SORT = [["w", "Vitórias"], ["tit", "Títulos"], ["pts", "Pontos"], ["ap", "Aproveitamento"]];
  let body;
  if (!tok()) body = `<p>O ranking e a lista de amigos usam a sua conta. Entre com Discord ou Google e jogue online com os amigos.</p>${acctBox()}`;
  else if (D === undefined) body = `<p class="muted">Carregando...</p>`;
  else if (!D || D.err) body = `<p class="muted">Não deu para carregar agora. ${D && D.err === "login" ? "Saia e entre de novo na conta." : "Tente de novo daqui a pouco."}</p>`;
  else {
    const all = D.list.map(u => Object.assign({ ap: u.g ? Math.round(u.w / u.g * 100) : 0 }, u)), others = all.filter(u => u.id !== D.me);
    const tabs = `<div class="tabs" style="margin:0"><button class="${tab === "rank" ? "on" : ""}" data-a="ranktab" data-k="rank">🏅 Ranking</button><button class="${tab === "fr" ? "on" : ""}" data-a="ranktab" data-k="fr">👥 Amigos (${others.length})</button></div>`;
    if (tab === "fr") {
      body = tabs + `<div class="frcode"><div><div class="small muted">Seu código de amigo</div><b class="num">${UI.streamer ? "••••••" : esc(D.code || "")}</b></div><span class="spacer"></span><button class="btn sm gold" data-a="frshare">🔗 ${isMobile() ? "Enviar link de amizade" : "Copiar link de amizade"}</button></div>
        <div class="row"><input type="text" id="frin" maxlength="7" placeholder="Código do amigo (ex.: K7P2QX)" style="flex:1;text-transform:uppercase"><button class="btn sm" data-a="fradd">Adicionar</button></div>
        <p class="muted small" style="margin:0">Quem abre o seu link (ou digita o código) vira seu amigo, dos dois lados. Quem jogou uma partida online com você também aparece aqui.</p>
        ${others.length ? `<div class="rank">${others.sort((a, b) => (b.fr - a.fr) || (b.with - a.with) || a.name.localeCompare(b.name)).map(u => `<div class="rk fr">${rankAv(u)}<div class="rn"><b>${esc(u.name)}</b><span class="muted small">${u.fr ? "Amigo" : "Jogou com você"}${u.with ? ` · ${u.with} partida${u.with === 1 ? "" : "s"} juntos` : ""} · ${u.w} vitória${u.w === 1 ? "" : "s"}, ${u.tit} título${u.tit === 1 ? "" : "s"}</span></div><button class="btn sm ghost" data-a="frdel" data-k="${esc(u.id)}" title="Tirar da lista">✕</button></div>`).join("")}</div>` : `<div class="empty small muted">Nenhum amigo ainda. Mande o seu link de amizade no grupo!</div>`}`;
    } else {
      const L = all.sort((a, b) => (b[by] - a[by]) || (b.w - a.w) || (b.tit - a.tit) || (b.pts - a.pts));
      body = tabs + (L.length < 2 ? `<p class="muted small">Ainda não tem amigos no ranking. Adicione pelo código na aba <b>Amigos</b>, ou jogue uma partida online até o fim com amigos logados.</p>` : "")
        + `<div class="tabs" style="margin:0">${SORT.map(([k, t]) => `<button class="${by === k ? "on" : ""}" data-a="ranksort" data-k="${k}">${t}</button>`).join("")}</div>
      <div class="rank">${L.map((u, k) => `<div class="rk ${u.id === D.me ? "me" : ""} ${k < 3 && u.g ? "p" + (k + 1) : ""}"><b class="num rp">${k < 3 && u.g ? ["🥇", "🥈", "🥉"][k] : k + 1 + "º"}</b>${rankAv(u)}<div class="rn"><b>${esc(u.name || "?")}${u.id === D.me ? ` <span class="pill">você</span>` : ""}</b><span class="muted small">${u.g} partida${u.g === 1 ? "" : "s"}${u.with ? ` · ${u.with} com você` : ""}${u.pod ? ` · ${u.pod} pódio${u.pod === 1 ? "" : "s"}` : ""}</span></div>
        <div class="rs"><span class="${by === "w" ? "on" : ""}"><b class="num">${u.w}</b>vit.</span><span class="${by === "tit" ? "on" : ""}"><b class="num">${u.tit}</b>títulos</span><span class="${by === "pts" ? "on" : ""}"><b class="num">${u.pts}</b>pts</span><span class="${by === "ap" ? "on" : ""}"><b class="num">${u.ap}%</b>aprov.</span></div></div>`).join("")}</div>
      <p class="muted small">Contam as partidas online jogadas até o fim com a conta conectada. Vitória = terminar em 1º.</p>`;
    }
  }
  return `<div class="modal" data-a="rankclose"><div class="mbox" data-stop="1"><div class="row"><h2 style="margin:0">${tab === "fr" ? "👥 Amigos" : "🏅 Ranking entre amigos"}</h2><span class="spacer"></span><button class="btn sm" data-a="rankclose">Fechar</button></div><div class="col" style="margin-top:12px">${body}</div></div></div>`;
}

function confirmFr(id) { const D = UI.rankD, u = D && D.list.find(x => x.id === id); return window.confirm(`Tirar ${u ? u.name : "este amigo"} da sua lista?`); }
render();
(() => { // volta do login (Discord/Google) e link do público
  try { const h = new URLSearchParams(location.hash.slice(1)); if (h.get("login")) { history.replaceState(null, "", location.pathname + location.search); loginDone(h.get("login"), h.get("via"), h.get("n"), h.get("pic")); } else if (h.get("loginerro")) { history.replaceState(null, "", location.pathname + location.search); setTimeout(() => toast("Não deu para entrar (" + h.get("loginerro") + "). Tente de novo."), 400); } } catch (e) { }
  try { const w = new URLSearchParams(location.search).get("assistir"); if (w && /^[A-Za-z]{4}$/.test(w) && window.CG_SERVER) { history.replaceState(null, "", location.pathname); NET.spect = true; NET.joined = true; srvConnect(w.toUpperCase(), false); } } catch (e) { }
})();
(() => { // link de amizade: ?amigo=CODIGO
  let a = null; try { a = new URLSearchParams(location.search).get("amigo"); } catch (e) { }
  if (a && /^[A-Za-z0-9]{6}$/.test(a)) { try { history.replaceState(null, "", location.pathname); } catch (e) { } store("rfc_amigo", a.toUpperCase()); }
  const c = store("rfc_amigo"); if (!c || !window.CG_SERVER) return;
  UI.rank = true; UI.rankTab = "fr"; UI.rankD = undefined;
  if (tok()) loadRank({ op: "add", code: c }); else { render(); setTimeout(() => toast("Entre com a sua conta para virar amigo de quem te mandou o link."), 300); }
})();
(() => { // convite: ?sala=ABCD
  if (NET.spect) return;
  let q = null; try { q = new URLSearchParams(location.search).get("sala"); } catch (e) { }
  if (q && /^[A-Za-z]{4}$/.test(q) && window.CG_SERVER) {
    q = q.toUpperCase(); try { history.replaceState(null, "", location.pathname); } catch (e) { }
    if (UI.name) { NET.joined = false; srvConnect(q, false); } else { UI.invite = q; render(); setTimeout(() => { const c = $("#code"); if (c) c.value = q; const n = $("#nm"); if (n) n.focus(); }, 50); }
  } else if (store("rfc_last") && window.CG_SERVER && UI.name) { NET.joined = false; srvConnect(store("rfc_last"), false); }
})();
if (acctKey()) setTimeout(() => acctSave(true), 4000);
// logado sem foto: busca a foto da conta (Discord) e coloca no perfil
if (tok() && window.CG_SERVER) setTimeout(async () => { try { if (prof().photo) return; if (!store("rfc_login_pic")) { const j = await (await fetch(srvBase() + "/user?t=" + encodeURIComponent(tok()))).json(); if (j.who && j.who.pic) store("rfc_login_pic", j.who.pic); } loginPhoto(); } catch (e) { } }, 1500);
// celular: ao voltar para o app depois de trocar de tela, reconecta na hora
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible" && NET.mode === "online" && NET.code && (!NET.ws || NET.ws.readyState > 1)) { NET.ws = null; srvConnect(NET.code, false); } });

setInterval(() => {
  const livePend = S && S.phase === "sim" && S.season && (S.season.pend || []).some(p => ["h1", "h2"].includes(p.st));
  if ((UI.liveOn && Date.now() - UI.liveOn < 45000 && S && S.phase === "sim") || livePend) render();
  if (S) drawReacts();
  turnWatch();
}, 500);
/* ---------- temas ---------- */
function setTheme(t) { UI.theme = t; store("rfc_theme", t); document.documentElement.dataset.theme = t; render(); }
document.documentElement.dataset.theme = UI.theme = store("rfc_theme") || "neon";
UI.streamer = !!store("rfc_streamer"); document.documentElement.dataset.streamer = UI.streamer ? "1" : "";

window.addEventListener("resize", () => { clearTimeout(UI.rz); UI.rz = setTimeout(render, 200); });

document.addEventListener("keydown", e => { if (e.key === "Enter" && e.target && e.target.id === "nm" && !S) { e.preventDefault(); const b = document.querySelector(UI.invite ? '[data-a="join"]' : '[data-a="create"]'); if (b) b.click(); } });
document.addEventListener("input", e => { if (e.target && e.target.id === "nm") document.querySelectorAll(".kits text").forEach(x => { x.textContent = kitIni(e.target.value || "?"); }); });
