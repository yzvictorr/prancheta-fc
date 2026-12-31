/* GERADO por tools/traz_estudio.py a partir do Kings. Não edite aqui. */
const CLB_D = (() => {
let AL = Math.random; const pick = L => L[Math.floor(AL() * L.length)];
const CREST_SHAPES = ["escudo", "redondo", "hexagono", "diamante", "flamula", "brasao", "oval", "quadrado", "classico", "angular", "coroado", "losango", "pentagono", "octogono", "gota", "arco", "seta", "medieval", "estrela", "triangulo", "coracao", "retro", "ingles", "bandeira", "pontudo", "selo", "capsula"];
const CREST_PATS = ["liso", "listras", "diagonal", "metade", "faixa", "xadrez", "horizontais", "cruz", "chevron", "quartos", "aro", "diagonal2", "triangulo", "pontos", "ondas", "raios", "losangos", "faixav", "xis", "moldura", "metadeh", "canto", "zigzag", "tracos", "estrelas", "grade", "meialua", "faixas2", "finas", "diagonalinv", "topo", "base", "terco"];
const CREST_ICONS = ["coroa", "raio", "estrela", "bola", "chama", "olho", "leao", "foguete", "trofeu", "ancora", "espadas", "coracao", "lua", "sol", "montanha", "onda", "gema", "asas", "caveira", "touro", "trevo", "flor", "arvore", "castelo", "torre", "martelo", "tridente", "flecha", "alvo", "chave", "cometa", "planeta", "ouros", "paus", "naipe", "infinito", "passaro", "peixe", "folha", "pena", "viking", "dado", "gol", "campo", "medalha", "cruz", "floco", "nota", "lobo", "aguia", "cobra", "raio2", "piramide", "letra", "nenhum"];
CREST_ICONS.push("tigre", "pantera", "leaorei", "urso", "gorila", "javali", "raposa", "coruja", "tubarao", "dragao", "rei", "samurai");
const CREST_LAYS = ["livre", "anel", "topo", "vertical", "mono", "mascote", "faixa", "diag", "letreiro", "combo"]; // composição do escudo
const CREST_COMBOS = ["frente", "atras", "cima", "baixo", "lado", "entre", "quartos", "partido"]; // sigla e símbolo juntos
// itens extras do escudo e da camisa: s símbolo, t texto, d desenho
function limpaEx(L, pats) {
  if (!Array.isArray(L)) return [];
  const num = (v, a, b, d) => { v = Math.round(+v); return Number.isFinite(v) ? Math.max(a, Math.min(b, v)) : d; };
  return L.slice(0, 5).map(e => {
    if (!e || !["s", "t", "d"].includes(e.t)) return null;
    const v = e.t === "s" ? (CREST_ICONS.includes(e.v) && !["letra", "nenhum"].includes(e.v) ? e.v : null) : e.t === "d" ? (pats.includes(e.v) && e.v !== "liso" ? e.v : null) : limpaTxt(e.v, 12).toUpperCase();
    return v == null ? null : { t: e.t, v, x: num(e.x, 0, 100, 50), y: num(e.y, 0, 120, 50), z: num(e.z, 8, 110, 30), r: num(e.r, -180, 180, 0), c: /^#[0-9a-fA-F]{6}$/.test(e.c) ? e.c : null, o: !!e.o, b: !!e.b };
  }).filter(Boolean);
}
const CREST_MONOS = ["entrelacado", "empilhado", "lado", "escada", "central"];
const CREST_ACABS = ["liso", "brilho", "relevo", "metal"];
const CREST_ORNS = ["nenhum", "louros", "coroa", "asas"];
const CREST_MEDS = ["nenhum", "circulo", "anel", "losango", "escudo", "hexagono"];
const CREST_TPOS = ["baixo", "cima", "faixa"];
const CREST_BW = ["normal", "fina", "grossa", "dupla", "nenhuma"];
const CREST_FONTS = ["display", "serif", "sans", "script", "anton", "college", "gotica", "militar", "bungee", "russo", "romana", "veloz"];
const limpaTxt = (v, n) => String(v || "").replace(/[<>&"'\\`]/g, "").replace(/\s+/g, " ").slice(0, n);
const CREST_ISZ = ["m", "p", "g", "xg"];
const CREST_GR = ["nenhum", "vertical", "horizontal", "diagonal", "radial"];
const TOR_STYLES = ["mosaico", "listras", "xadrez", "bandeiras", "sinalizadores", "ondas"];
// combinações de cores que funcionam juntas: [principal, secundária, destaque]
const CLUB_PALS = [["#111318", "#f5c542", "#ffffff"], ["#0b1f4d", "#ffffff", "#e0263c"], ["#c8102e", "#ffffff", "#111318"], ["#0f5132", "#ffffff", "#f5c542"], ["#4b1f8a", "#c9a6ff", "#ffffff"], ["#ff5a1f", "#111318", "#ffffff"], ["#0a7d8c", "#06222b", "#ffd166"], ["#7a0019", "#f0c674", "#ffffff"], ["#ff2e88", "#14101f", "#ffffff"], ["#1660d6", "#0a1a3a", "#7fe0ff"], ["#f4f4f4", "#111318", "#c8102e"], ["#2b2f36", "#b6ff3c", "#ffffff"], ["#9ad7ff", "#0b2a5b", "#ffffff"], ["#e9b10b", "#0a3d2a", "#ffffff"], ["#5a3218", "#f0d9a8", "#111318"], ["#00a86b", "#0b0d12", "#ffffff"]];
// identidades prontas: escudo + camisa que combinam; as cores vêm da paleta (p1 principal, p2 secundária, p3 destaque)
const CLUB_IDS = [
  { n: "Clássico redondo", c: { lay: "anel", shape: "redondo", icon: "bola", fnt: "display", sub: "FUTEBOL CLUBE" }, k: { pat: "listras", gl: "polo" } },
  { n: "Mascote feroz", c: { lay: "mascote", shape: "angular", icon: "lobo", fnt: "veloz", sub: "ESPORTS" }, k: { pat: "garras", ton: true, gl: "v" } },
  { n: "Sigla entrelaçada", c: { lay: "mono", shape: "classico", mono: "entrelacado", fnt: "romana", orn: "louros" }, k: { pat: "liso", gl: "polo", om: "fita" } },
  { n: "Nome na vertical", c: { lay: "vertical", shape: "flamula", fnt: "anton" }, k: { pat: "centro", nv: "centro", np: "peito", gl: "redonda" } },
  { n: "Nome no topo", c: { lay: "topo", shape: "retro", icon: "estrela", pat: "listras", fnt: "anton", ano: "2026" }, k: { pat: "listrasgrossas", gl: "redonda" } },
  { n: "Faixa diagonal", c: { lay: "diag", shape: "escudo", icon: "coroa", fnt: "display" }, k: { pat: "faixa", gl: "v" } },
  { n: "Letreiro e-sports", c: { lay: "letreiro", shape: "escudo", icon: "raio", fnt: "veloz", sub: "GAMING" }, k: { pat: "estilhaco", ton: true, gl: "redonda", om: "sigla" } },
  { n: "Rei da quadra", c: { lay: "faixa", shape: "ingles", icon: "rei", fnt: "college", orn: "coroa" }, k: { pat: "ombros", gl: "polo" } },
  { n: "Pantera moderna", c: { lay: "mascote", shape: "hexagono", icon: "pantera", fnt: "russo" }, k: { pat: "topografico", ton: true, gl: "redonda", la: "lisa" } },
  { n: "Touro no anel", c: { lay: "anel", shape: "redondo", icon: "touro", fnt: "college", sub: "DESDE 2026" }, k: { pat: "peito", gl: "redonda" } },
  { n: "Dragão neon", c: { lay: "mascote", shape: "losango", icon: "dragao", fnt: "militar" }, k: { pat: "escamas", ton: true, gl: "v", om: "fita" } },
  { n: "Gótico", c: { lay: "mono", shape: "medieval", mono: "central", fnt: "gotica" }, k: { pat: "finas", gl: "polo" } },
  { n: "Águia imperial", c: { lay: "topo", shape: "pontudo", icon: "aguia", fnt: "romana", orn: "asas" }, k: { pat: "chevron", gl: "v" } },
  { n: "Caveira", c: { lay: "faixa", shape: "octogono", icon: "caveira", fnt: "militar" }, k: { pat: "pinceladas", ton: true, gl: "redonda" } },
  { n: "Samurai", c: { lay: "anel", shape: "redondo", icon: "samurai", fnt: "russo" }, k: { pat: "ondasjp", ton: true, gl: "mandarim" } },
  { n: "Tubarão", c: { lay: "letreiro", shape: "escudo", icon: "tubarao", fnt: "bungee" }, k: { pat: "ondas", ton: true, gl: "redonda" } },
  { n: "Metade a metade", c: { lay: "mono", shape: "ingles", mono: "lado", pat: "metade", fnt: "anton" }, k: { pat: "metade", gl: "polo" } },
  { n: "Letras empilhadas", c: { lay: "mono", shape: "capsula", mono: "empilhado", fnt: "college" }, k: { pat: "laterais", nv: "esq", gl: "redonda" } }
];
const claraCor = c => { const n = parseInt(String(c || "#888888").slice(1), 16) || 0; return ((n >> 16 & 255) * .299 + (n >> 8 & 255) * .587 + (n & 255) * .114) / 255; };
const longeCor = (a, b) => { const x = parseInt(a.slice(1), 16), y = parseInt(b.slice(1), 16); return Math.abs((x >> 16 & 255) - (y >> 16 & 255)) + Math.abs((x >> 8 & 255) - (y >> 8 & 255)) + Math.abs((x & 255) - (y & 255)); };
const lerCor = (f, L) => L.slice().sort((a, b) => Math.abs(claraCor(b) - claraCor(f)) - Math.abs(claraCor(a) - claraCor(f)))[0]; // a cor da lista que mais se lê sobre f
function palCrest(p) { const [a, b, d] = p, base = a, det = b; return { c1: base, c2: det, c3: det, c4: null, tc: lerCor(base, [b, d]), ic: lerCor(base, [b, d]), i2: d, ey: null, mf: base, ko: claraCor(base) < .5 ? "#ffffff" : "#111318", gr: "nenhum", g2: null, t1: null, t2: null }; }
function palKit(p) { const [a, b, d] = p; return { c1: a, c2: b, c3: null, pat2: "liso", num: lerCor(a, [b, d, "#ffffff", "#111318"]), nc: null, gc: b, cm: null, pu: true, pc: b, gr: "nenhum", g2: null, sh: a, sh2: b, mi: a, mi2: b }; }
function palKit2(p) { const [a, b, d] = p, cl = claraCor(a) > .55 ? (claraCor(b) < .35 ? b : "#15171c") : "#f4f4f4", det = longeCor(a, cl) > 160 ? a : b; return Object.assign(palKit([cl, det, d]), { gc: det, pc: det }); }
function makeId(I, pal, team) { // monta escudo e uniformes completos a partir de uma identidade e uma paleta
  const nome = limpaTxt(team, 18).toUpperCase(), base = { stars: 0, spos: "fora", icon: "nenhum", pat: "liso", bw: "normal", isz: "m", med: "nenhum", hn: false, tpos: "baixo", ac: "relevo", mono: "entrelacado", orn: "nenhum", sub: "", ano: "" };
  return { crest: validCrest(Object.assign(base, palCrest(pal), I.c, { nome, txt: siglaDe(team) })), kit: validKit(Object.assign({ ton: false, nvt: nome }, palKit(pal), I.k)), kit2: validKit(Object.assign({ ton: true, nvt: nome }, palKit2(pal), { gl: I.k.gl, pat: I.k.pat, nv: I.k.nv, np: I.k.np, om: I.k.om, la: I.k.la })) };
}
function siglaDe(t) { const s = initials(t); return s.length > 1 ? s : String(t || "FC").replace(/[^A-Za-z0-9À-ú]/g, "").slice(0, 3).toUpperCase() || "FC"; }
// o time mudou de nome: acompanha no escudo e nas camisas o que ainda era o nome antigo
function renomeia(m, de, para) {
  const up = x => limpaTxt(x, 18).toUpperCase().trim(), o = {}, c = m.crest;
  if (c) { o.crest = Object.assign({}, c); if (c.nome && up(c.nome) === up(de)) o.crest.nome = up(para); if (c.txt && c.txt === siglaDe(de)) o.crest.txt = siglaDe(para); }
  ["kit", "kit2"].forEach(k => { if (m[k] && m[k].nvt && up(m[k].nvt) === up(de)) o[k] = Object.assign({}, m[k], { nvt: up(para) }); });
  return o;
}
function randCrest(color, team) { return randClub(color, team).crest; }
function randClub(color, team) { const P = color ? CLUB_PALS.slice().sort((x, y) => longeCor(x[0], color) - longeCor(y[0], color)).slice(0, 2) : CLUB_PALS; const q = pick(P); return makeId(pick(CLUB_IDS), color ? [color].concat([q[1], q[2]].map(c => longeCor(c, color) < 120 ? (claraCor(color) > .5 ? "#111318" : "#ffffff") : c)) : q, team); }
function initials(t) { return String(t || "FC").replace(/\b(FC|EC|SC|Clube|Club|de|da|do|dos|das)\b/gi, "").trim().split(/\s+/).filter(Boolean).map(w => w[0]).join("").slice(0, 3).toUpperCase() || "FC"; }
function validCrest(c) {
  if (!c || typeof c !== "object") return null;
  const hex = v => /^#[0-9a-fA-F]{6}$/.test(v) ? v : null;
  const o = { shape: CREST_SHAPES.includes(c.shape) ? c.shape : "escudo", c1: hex(c.c1) || "#f5c542", c2: hex(c.c2) || "#111111", pat: CREST_PATS.includes(c.pat) ? c.pat : "liso", icon: CREST_ICONS.includes(c.icon) ? c.icon : "coroa", txt: String(c.txt || "").replace(/[^A-Za-z0-9À-ú]/g, "").slice(0, 3).toUpperCase(), c3: hex(c.c3) || "#ffffff", tc: hex(c.tc) || null, stars: Math.max(0, Math.min(7, c.stars | 0)), sc: hex(c.sc) || null, spos: c.spos === "dentro" ? "dentro" : "fora", ic: hex(c.ic) || null,
    c4: hex(c.c4) || null, pat2: CREST_PATS.includes(c.pat2) ? c.pat2 : "liso", med: CREST_MEDS.includes(c.med) ? c.med : "nenhum", mf: hex(c.mf) || null, hn: !!c.hn, isz: CREST_ISZ.includes(c.isz) ? c.isz : "m",
    tpos: CREST_TPOS.includes(c.tpos) ? c.tpos : "baixo", fnt: CREST_FONTS.includes(c.fnt) ? c.fnt : "display", bw: CREST_BW.includes(c.bw) ? c.bw : "normal", ano: String(c.ano || "").replace(/[^0-9]/g, "").slice(0, 4),
    sa: c.sa === "auto" ? "auto" : "manual", sac: ["todos", "split", "cup"].includes(c.sac) ? c.sac : "todos", scup: Math.max(0, Math.min(7, c.scup | 0)), nch: !!c.nch,
    gr: CREST_GR.includes(c.gr) ? c.gr : "nenhum", g2: hex(c.g2) || null, masc: CREST_ICONS.includes(c.masc) && c.masc !== "letra" ? c.masc : "nenhum", mc: hex(c.mc) || null,
    tor: TOR_STYLES.includes(c.tor) ? c.tor : "mosaico", t1: hex(c.t1) || null, t2: hex(c.t2) || null, fx: String(c.fx || "").replace(/[<>&"']/g, "").slice(0, 28),
    lay: CREST_LAYS.includes(c.lay) ? c.lay : "livre", nome: limpaTxt(c.nome, 18).toUpperCase(), sub: limpaTxt(c.sub, 20).toUpperCase(), vt: TXT_V.includes(c.vt) ? c.vt : "auto", mono: CREST_MONOS.includes(c.mono) ? c.mono : c.lay == null ? "lado" : "entrelacado", cb: CREST_COMBOS.includes(c.cb) ? c.cb : "frente", icon2: CREST_ICONS.includes(c.icon2) && c.icon2 !== "letra" ? c.icon2 : "nenhum", cn: !!c.cn, ex: limpaEx(c.ex, CREST_PATS), ac: CREST_ACABS.includes(c.ac) ? c.ac : "liso", orn: CREST_ORNS.includes(c.orn) ? c.orn : "nenhum", ko: hex(c.ko) || null, ey: hex(c.ey) || null, i2: hex(c.i2) || null };
  return o;
}
const KIT_PATS = ["liso", "listras", "horizontais", "faixa", "metade", "xadrez", "gola", "centro", "ombros", "v", "finas", "degrade", "laterais", "peito", "bicolor", "chevron", "quadros", "mangas", "pontos", "zigzag", "ondas", "faixadupla", "xis", "faixabaixo", "colete", "listrasgrossas", "horizfinas", "estrela", "diagonalinv", "metadeh", "quadriculado", "camuflado", "tracos", "cruz", "grade"];
KIT_PATS.push("garras", "estilhaco", "topografico", "escamas", "pinceladas", "ondasjp", "triangulos", "meiotom", "chamas", "raio", "losangos", "circulos", "pixel", "teia");
const KIT_GOLAS = ["padrao", "redonda", "v", "polo", "mandarim", "cruzada"];
const TXT_V = ["auto", "pe", "deitado"]; // nome na vertical: letras em pé ou texto girado
const KIT_NV = ["nenhum", "esq", "dir", "centro"], KIT_WM = ["nenhum", "sigla", "simbolo", "ambos"], KIT_OM = ["nenhum", "fita", "dupla", "sigla", "estrelas"], KIT_LA = ["nenhum", "lisa", "dupla", "nome"], KIT_NP = ["centro", "peito", "nenhum"], KIT_FO = ["nenhum", "seta", "onda", "orbe", "tri"], KIT_SPS = ["texto", "placa", "contorno", "inclinado"];
const KIT_FONTS = ["display", "serif", "sans", "anton", "college", "gotica", "militar", "bungee", "russo", "romana", "veloz"];
function randKit(color) { return { c1: color || "#f5c542", c2: pick(["#111111", "#ffffff", "#0b0d12", "#f5c542"]), pat: pick(KIT_PATS), num: "#ffffff" }; }
function awayKit(k) { const dark = !k || /^#(0|1|2)/.test(k.c1); return { c1: dark ? "#f2f2f2" : "#15171c", c2: (k && k.c1) || "#f5c542", pat: "gola", num: dark ? "#111111" : "#ffffff" }; }
const um = (L, v) => L.includes(v) ? v : L[0];
function validKit(k) {
  if (!k || typeof k !== "object") return null;
  const hex = v => /^#[0-9a-fA-F]{6}$/.test(v) ? v : null;
  return { c1: hex(k.c1) || "#f5c542", c2: hex(k.c2) || "#111111", pat: KIT_PATS.includes(k.pat) ? k.pat : "liso", num: hex(k.num) || "#ffffff", c3: hex(k.c3) || null,
    pat2: KIT_PATS.includes(k.pat2) ? k.pat2 : "liso", gc: hex(k.gc) || null, pu: !!k.pu, pc: hex(k.pc) || null, gl: KIT_GOLAS.includes(k.gl) ? k.gl : "padrao", cm: hex(k.cm) || null, nc: hex(k.nc) || null, nf: KIT_FONTS.includes(k.nf) ? k.nf : "display", sp: limpaTxt(k.sp, 16),
    gr: CREST_GR.includes(k.gr) ? k.gr : "nenhum", g2: hex(k.g2) || null, bd: !!k.bd, ex: limpaEx(k.ex, KIT_PATS), nb: !!k.nb, ton: !!k.ton, nvt: limpaTxt(k.nvt, 18).toUpperCase(), sp2: limpaTxt(k.sp2, 12), spc: hex(k.spc) || null,
    nv: um(KIT_NV, k.nv), vt: um(TXT_V, k.vt), wm: um(KIT_WM, k.wm), om: um(KIT_OM, k.om), la: um(KIT_LA, k.la), np: um(KIT_NP, k.np), fo: um(KIT_FO, k.fo), sps: um(KIT_SPS, k.sps), sh: hex(k.sh) || null, sh2: hex(k.sh2) || null, mi: hex(k.mi) || null, mi2: hex(k.mi2) || null };
}

KIT_PATS.push("solraios", "calcada", "azulejo", "constelacao", "folhas", "circuito", "montanha", "tripla", "quebrada", "asas");
KIT_GOLAS.push("cordao");
CLUB_PALS.push(["#0d3b2e", "#e8c468", "#f7f1e1"], ["#1c1c3c", "#ff7a59", "#ffe5d4"], ["#d9f500", "#101418", "#ffffff"], ["#b22222", "#1d2b64", "#ffffff"], ["#26c6da", "#ffffff", "#0b2a3a"], ["#3d0c11", "#d80032", "#f9dec9"], ["#f7b2d9", "#1a1a2e", "#ffffff"], ["#005f3c", "#c8102e", "#ffffff"], ["#e8dcc4", "#7b2d26", "#1f1a17"], ["#5b2a86", "#f5c542", "#ffffff"]);
CLUB_IDS.push(
  { n: "Calçadão", c: { lay: "anel", shape: "redondo", icon: "onda", fnt: "display", sub: "BEIRA-MAR" }, k: { pat: "calcada", ton: true, gl: "redonda" } },
  { n: "Constelação", c: { lay: "topo", shape: "ingles", icon: "estrela", fnt: "russo" }, k: { pat: "constelacao", ton: true, gl: "v" } },
  { n: "Sol nascente", c: { lay: "mascote", shape: "redondo", icon: "sol", fnt: "bungee" }, k: { pat: "solraios", ton: true, gl: "mandarim" } },
  { n: "Mata fechada", c: { lay: "faixa", shape: "brasao", icon: "arvore", fnt: "romana" }, k: { pat: "folhas", ton: true, gl: "polo" } },
  { n: "Retrô de cordão", c: { lay: "mono", shape: "classico", mono: "entrelacado", fnt: "serif", ano: "1926" }, k: { pat: "tripla", gl: "cordao" } },
  { n: "Azulejo", c: { lay: "topo", shape: "quadrado", icon: "castelo", fnt: "romana" }, k: { pat: "azulejo", ton: true, gl: "polo" } }
);
function sorteia(r, nome) { const a = AL; AL = r; try { return randClub(null, nome); } finally { AL = a; } }
return { CLUB_IDS, CLUB_PALS, CREST_ACABS, CREST_BW, CREST_COMBOS, CREST_FONTS, CREST_GR, CREST_ICONS, CREST_ISZ, CREST_LAYS, CREST_MEDS, CREST_MONOS, CREST_ORNS, CREST_PATS, CREST_SHAPES, CREST_TPOS, KIT_FO, KIT_FONTS, KIT_GOLAS, KIT_LA, KIT_NP, KIT_NV, KIT_OM, KIT_PATS, KIT_SPS, KIT_WM, TOR_STYLES, TXT_V, awayKit, claraCor, initials, lerCor, limpaEx, limpaTxt, longeCor, makeId, palCrest, palKit, palKit2, randClub, randCrest, randKit, renomeia, siglaDe, um, validCrest, validKit, sorteia };
})();
if (typeof module !== "undefined") module.exports = CLB_D;
