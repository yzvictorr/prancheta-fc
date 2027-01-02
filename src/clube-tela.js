/* ================= CLUBE NOVO: telas ================= */
/* ---------- nome, cores e escudo do clube criado no lugar do clube de origem (só enquanto a sala está aberta) ---------- */
const NCO = {}; // clubes de verdade guardados
function ncSync() {
  // rascunho aberto e não salvo só vale na carreira em que foi aberto: senão os cliques da criação iam para o clube antigo
  if ((UI.ncPx || UI.ncUni) && (!S || S.phase === "lobby" || S.phase === "clubs" || [UI.ncPx, UI.ncUni].some(u => u && u.uid !== S.uid))) UI.ncPx = UI.ncUni = null;
  const nc = (S && S.nc) || {}; for (const c in NCO) if (!nc[c]) { W.C[c] = NCO[c]; delete NCO[c]; }
  for (const c in nc) { if (!NCO[c]) NCO[c] = W.C[c]; if (W.C[c].name !== nc[c].n || W.C[c] === NCO[c]) W.C[c] = Object.assign({}, NCO[c], { name: nc[c].n, short: nc[c].n, col: nc[c].col }); }
  // clube guardado neste aparelho vai sozinho para o vestiário
  if (S && S.phase === "lobby" && novo(S) && me() && !me().nv && ncSync.k !== S.uid + S.settings.novo && ncSalvo()) { ncSync.k = S.uid + S.settings.novo; const d = ncSalvo(); setTimeout(() => ncManda(d), 50); }
}
const NCM = new Map(); // desenhos prontos: o mesmo escudo aparece dezenas de vezes na tela
function ncDes(tipo, v, tam, o) { const k = tipo + tam + JSON.stringify([v, o]); let s = NCM.get(k); if (!s) { s = tipo === "e" ? CLB.crestSVG(v, tam) : tipo === "f" ? CLB.kitFull(v, tam, 10, o) : CLB.kitSVG(v, tam, o && o.num != null ? o.num : 10, o && o.crest || o, o && o.x); if (NCM.size > 400) NCM.clear(); NCM.set(k, s); } return s; }
function ncEscudo(v, size) { const g = size === "lg" || size === "xl"; return `<span class="crest nc ${size || ""}">${ncDes("e", g ? v : Object.assign({}, v, { stars: 0 }), size === "xl" ? 120 : g ? 64 : 34)}</span>`; }
function ncImg(cid, size) { const v = S && S.nc && S.nc[cid] && ncVisual(S, cid); return v ? ncEscudo(v.crest, size) : ""; }
const ncKits = (v, tam) => `<span class="nckits">${ncDes("k", v.kit, tam, v.crest)}${ncDes("k", v.kit2, tam, v.crest)}</span>`;
const ncSrc = v => "data:image/svg+xml;charset=utf-8," + encodeURIComponent(CLB.crestSVG(v, 200).replace("<svg ", '<svg xmlns="http://www.w3.org/2000/svg" '));

/* ---------- estúdio: criar o clube (antes de começar) ou só o uniforme (a cada temporada) ---------- */
function ncSalvo() { try { const d = JSON.parse(store("rfc_clube")); return d && d.team && d.crest && d.kit ? d : null; } catch (e) { return null; } }
function ncRascunho() {
  if (UI.nd) return UI.nd; let d = ncSalvo(); if (!d) { const n = NC_NOMES[Math.floor(Math.random() * NC_NOMES.length)]; d = Object.assign({ team: n, es: "", lg: "" }, CLB_D.sorteia(Math.random, n)); }
  if (!d.kit3 || !d.kitg) Object.assign(d, ncExtras(d, d.crest, d.kit, d.kit2)); d.x = ncX(d.x); // clube guardado antes dos uniformes extras
  return (UI.nd = d);
}
function ncGrava() { if (UI.nd) { store("rfc_clube", JSON.stringify(UI.nd)); acctSaveSoon(); } }
function ncManda(d, ok) { return act({ t: "criar", n: d.team, es: d.es, lg: d.lg, crest: d.crest, kit: d.kit, kit2: d.kit2, kit3: d.kit3, kitg: d.kitg, x: d.x, ok: ok ? 1 : 0 }); }
const ncAviso = salva => mudou => { ncEst.h = null; if (mudou && salva) ncGrava(); render(); };
const ncAv1 = ncAviso(true), ncAv2 = ncAviso(false);
// a tela do estúdio é pesada: só redesenha quando alguém mexe nela
function ncEst(d, soKit) { if (!ncEst.h || ncEst.d !== d || ncEst.s !== !!soKit) { ncEst.h = CLB.abre(d, soKit ? ncAv2 : ncAv1, soKit); ncEst.d = d; ncEst.s = !!soKit; } return ncEst.h; }
function ncCampos(d) {
  const V = multi(S);
  return `<div class="card ncform"><label class="f" for="nd-n">Nome do clube<input type="text" id="nd-n" maxlength="22" value="${esc(d.team)}"></label><label class="f" for="nd-es">Nome do estádio<input type="text" id="nd-es" maxlength="26" value="${esc(d.es || "")}" placeholder="Estádio ${esc(d.team)}"></label>
    ${V ? `<label class="f" for="nd-lg">Liga<select id="nd-lg">${ligasMulti(S).map(l => `<option value="${l}" ${d.lg === l ? "selected" : ""}>${esc(W.L[l].name)} (${esc(W.L[l].country)})</option>`).join("")}</select></label>` : ""}
    <div class="ncform-b"><button class="btn sm" data-a="ncsort">Sortear outro clube</button>${store("rfc_tok") ? `<button class="btn sm" data-a="nckings">Trazer meu time do Kings</button>` : ""}</div></div>`;
}
// estádio e identidade: a mesma tela na criação e, durante a carreira, na aba Clube
const NC_ABAS = [["est", "Escudo e uniformes"], ["cam", "Estádio"], ["ide", "Identidade"]];
function ncPainelX(d, aba, nv) {
  const x = d.x, chips = (f, L) => `<div class="cchips">${Object.entries(L).map(([k, n]) => `<button class="${x[f] === k ? "on" : ""}" aria-pressed="${x[f] === k}" data-a="ncx" data-f="${f}" data-v="${k}">${n}</button>`).join("")}</div>`;
  const cor = (f, n, def) => `<div class="ccor ${x[f] ? "" : "off"}"><label for="nx-${f}"><input id="nx-${f}" type="color" value="${x[f] || def}"><span>${n}${x[f] ? "" : "<i>cor do clube</i>"}</span></label>${x[f] ? `<button data-a="ncx" data-f="${f}" data-v="" title="Voltar para a cor do clube" aria-label="Voltar para a cor do clube: ${n}">✕</button>` : ""}</div>`;
  if (aba === "cam") { const c = { n: d.team, up: { est: nv }, col: [d.crest.c1, d.crest.c2], x, crest: d.crest };
    return `<div class="est ncx"><div class="ncxe">${ncEstadio(c)}<p class="cnote">${nv > 2 ? "Assim ele fica no nível Arena. O clube começa no campo da vila e cresce com as obras." : "É o estádio como está hoje. As obras liberam arquibancadas e cobertura."}</p></div>
    <div class="cpanel"><section class="cblk"><h4>Corte do gramado</h4>${chips("gr", NC_GR)}</section><section class="cblk"><h4>Mosaico da torcida</h4>${chips("mos", NC_MOS)}</section><section class="cblk"><h4>Hora dos jogos</h4>${chips("hora", NC_HORA)}</section><section class="cblk"><h4>Cores</h4><div class="ccores">${cor("cad", "Cadeiras", d.crest.c2)}${cor("cob", "Cobertura", d.crest.c1)}</div></section></div></div>`; }
  const campo = (f, n, max, ph, dica) => `<label class="f" for="nx-${f}">${n}<input id="nx-${f}" type="text" maxlength="${max}" value="${esc(x[f] || "")}" placeholder="${esc(ph)}">${dica ? `<small>${dica}</small>` : ""}</label>`;
  return `<div class="ncide"><div class="crow">${campo("ap", "Apelido do time", 24, "ex.: O Trovão")}${campo("torc", "Nome da torcida", 24, "ex.: Fúria Azul")}</div>${campo("grito", "Grito da torcida (até 42 letras)", 42, "ex.: Raio não cai, raio ataca!", "Aparece na narração quando o time faz gol num clássico ao vivo.")}
    <section class="cblk"><h4>Mascote</h4><div class="cgrid"><button class="cth ${x.masc ? "" : "on"}" data-a="ncx" data-f="masc" data-v=""><svg viewBox="0 0 10 10" width="54" height="54"></svg><span>Nenhum</span></button>${CLB.simbolos(d.crest).map(([k, n, svg]) => `<button class="cth ${x.masc === k ? "on" : ""}" aria-pressed="${x.masc === k}" data-a="ncx" data-f="masc" data-v="${k}">${svg}<span>${esc(n)}</span></button>`).join("")}</div></section></div>`;
}
function ncEditor(d) { const ab = UI.ncAba || "est"; return `<div class="nctabs" role="tablist">${NC_ABAS.map(([k, n]) => `<button role="tab" aria-selected="${ab === k}" class="${ab === k ? "on" : ""}" data-a="ncaba" data-k="${k}">${n}</button>`).join("")}</div><div class="card">${ab === "est" ? ncEst(d) : ncPainelX(d, ab, 3)}</div>`; }
function ncCriar() { // fase de criação: o estúdio de cada um e quem já terminou
  const m = me(), d = m ? ncRascunho() : null, pronto = m && m.nvOk;
  return banner("Clube novo", pronto ? "Clube pronto" : "Crie o seu clube", pronto ? "Os pacotes de jogadores abrem assim que todos terminarem." : "Escudo, uniformes, nome e estádio. Quando terminar, confirme.", dlEl(S.deadline, 1), "var(--gold)") +
    `<div class="nclista">${S.managers.map((x, i) => `<span style="--c:${x.color}">${x.nv ? ncEscudo(x.nv.crest) : `<i class="ncv"></i>`}<span><b>${esc(x.nv ? x.nv.n : x.name)}</b><small>${isBot(S, i) ? "Bot, clube sorteado" : x.nvOk ? `${esc(x.name)}, pronto` : `${esc(x.name)}, criando`}</small></span></span>`).join("")}</div>` +
    (!m ? "" : pronto ? `<div class="card ncpronto">${ncEscudo(m.nv.crest, "xl")}${ncDes("f", m.nv.kit, 110, m.nv.crest)}${ncDes("f", m.nv.kit2, 110, m.nv.crest)}<div><h3>${esc(m.nv.n)}</h3><p class="muted">${esc(m.nv.es || "Estádio " + m.nv.n)}</p><button class="btn" data-a="ncvolta">Mexer de novo</button></div></div>`
      : `${ncCampos(d)}${ncEditor(d)}<div class="ncbar"><b>${esc(d.team)}</b><button class="btn gold big" data-a="ncok">Clube pronto</button></div>`);
}
function ncLobby() { // cartão "seu clube" no vestiário
  const m = me(); if (!m) return ""; const d = ncSalvo();
  if (UI.ncEd) return `<div class="ncmod"><div class="sec"><h2>Seu clube</h2><span class="spacer"></span></div>${ncCampos(ncRascunho())}${ncEditor(ncRascunho())}<div class="ncbar"><b>${esc(ncRascunho().team)}</b><button class="btn gold big" data-a="ncfecha">Salvar clube</button></div></div>`;
  return `<div class="card nclob">${d ? `${ncEscudo(d.crest, "xl")}${ncKits(d, 84)}<div><h3>${esc(d.team)}</h3><p class="muted small">Já está no vestiário. Você ainda pode mudar até a partida começar.</p><button class="btn" data-a="nced">Editar clube</button></div>` : `<div><h3>Seu clube ainda não existe</h3><p class="muted small">Crie agora com calma. Quem começar sem clube tem alguns minutos para criar depois.</p><button class="btn gold" data-a="nced">Criar meu clube</button></div>`}</div>`;
}

/* ---------- montagem do elenco em 5 pacotes: abre, marca quem fica, o resto é descartado ---------- */
const PK_COR = { craque: "c-ouro", joia: "prom", velha: "vet" };
function pkUI() { const x = S.pk.m[myIdx()], k = [S.uid, x.k, x.tk === x.k ? 1 : 0].join(); if (!UI.pk || UI.pk.key !== k) UI.pk = { key: k, sel: [], ab: x.tk === x.k, t: x.tk === x.k ? Date.now() : 0 }; return UI.pk; } // pacote trocado já vem aberto
function pkEnv(k, cid, cls, dentro) { const c = S.nc[cid]; return `<span class="pkenv ${PK[k].k} ${cls || ""}">${c ? ncEscudo(c.crest, "lg") : ""}<b>${PK[k].n}</b>${dentro || ""}</span>`; }
// melhor time com quem já está no clube, no 4-3-3, e o banco
function pkOnze(ps) {
  const sl = FORM["433"], xi = new Array(11).fill(null), us = new Set(), L = [];
  sl.forEach((s, i) => ps.forEach(p => L.push([fitOvr(p, s) + (p.pos === s ? .5 : 0), i, p]))); L.sort((a, b) => b[0] - a[0]).forEach(([v, i, p]) => { if (!xi[i] && !us.has(p.id) && v > p.o - 6) { xi[i] = p; us.add(p.id); } });
  return { xi, sl, banco: ps.filter(p => !us.has(p.id)).sort((a, b) => b.o - a.o) };
}
function pkCampo(ps, novos) {
  const { xi, sl, banco } = pkOnze(ps), XY = FXY["433"], nv = new Set(novos || []);
  return `<div class="pitchbox pkcampo"><div class="lines"></div><div class="half"></div><div class="circ"></div><div class="box"></div><div class="box t"></div>${xi.map((p, i) => `<div class="pp ${p ? (nv.has(p.id) ? "new" : "") : "empty"}" style="left:${XY[i][0]}%;top:${XY[i][1]}%">${p ? photo(p, "") : `<span class="pkv">${sl[i]}</span>`}${p ? `<span class="o">${fitOvr(p, sl[i])}</span><span class="n">${esc(p.n.split(" ").slice(-1)[0])}</span>` : ""}</div>`).join("")}</div>
    ${banco.length ? `<div class="pkbanco">${banco.map(p => `<span class="${nv.has(p.id) ? "nv" : ""}"><i>${p.pos}</i>${esc(p.n.split(" ").slice(-1)[0])}<b class="num">${p.o}</b></span>`).join("")}</div>` : ""}`;
}
function pkGente() {
  return `<div class="pkgente">${S.managers.map((m, i) => { const x = S.pk.m[i]; return `<span style="--c:${m.color}">${crest(m.club)}<span><b>${esc(m.team)}</b><small>${esc(m.name)}${x.fim ? ", elenco pronto" : `, pacote ${x.k + 1} de ${PK.length}`}</small></span></span>`; }).join("")}</div>`;
}
function pkView() {
  const i = myIdx(), m = me(), x = m && S.pk.m[i];
  if (!x) return banner("Clube novo", "Abrindo os pacotes", "Cada presidente escolhe quem fica no elenco.", dlEl(S.deadline, 1), "var(--gold)") + pkGente();
  const el = x.el.map(P);
  if (x.fim) return banner("Clube novo", "Elenco montado", "O orçamento aparece assim que todos terminarem.", dlEl(S.deadline, 1), "var(--gold)") + `<div class="pkfim"><div>${pkCampo(el)}</div><div><h3 class="nch">Quem ainda está escolhendo</h3>${pkGente()}</div></div>`;
  const u = pkUI(), d = PK[x.k], total = PK.reduce((s, q) => s + q.q, 0), sel = u.sel.filter(id => x.c.includes(id)), erro = pkErro(S, x, sel), cheio = sel.length === d.q, saindo = u.sai ? "sai" : "", dando = Date.now() - u.t < 1100;
  const trilha = `<ol class="pktrilha">${PK.map((q, k) => `<li class="${k < x.k ? "foi" : k === x.k ? "agora" : ""}">${pkEnv(k, m.club, "mini" + (k < x.k ? " aberto" : ""))}<small>${k < x.k ? "Aberto" : `Ficam ${q.q}`}</small></li>`).join("")}</ol>`;
  const topo = `<div class="pktopo"><div><h2>Monte o seu elenco</h2><p class="muted">${esc(d.n)}: ${esc(d.t)}</p></div>${dlEl(S.deadline, 1)}</div>`;
  const f = pkFalta(el.concat(sel.map(P))), falta = pkSoma(f) ? `Para fechar o time: <b>${pkLista(f)}</b>.` : "O time já fecha. O resto é escolha sua.";
  const lado = `<aside class="pklado"><div class="pkcab"><b>Seu elenco</b><span class="num">${el.length + sel.length}<i> de ${total}</i></span></div>${pkCampo(el.concat(sel.map(P)), sel)}
    <p class="pkfalta">${falta}</p></aside>`;
  if (!u.ab) return `${topo}${trilha}<div class="pkmesa"><div class="pkfechado"><button data-a="pkabre" aria-label="Abrir o pacote ${esc(d.n)}">${pkEnv(x.k, m.club, "grande", `<em>${d.c.length} cartas</em>`)}</button><p>Aparecem ${d.c.length} cartas e ficam <b>${d.q}</b>. As outras voltam para o mercado.</p><button class="btn gold big" data-a="pkabre">Abrir pacote</button></div>${lado}</div>`;
  const cartas = x.c.map((id, n) => {
    const p = P(id), on = sel.includes(id), fora = !on && cheio;
    return `<button class="pkc ${on ? "on" : ""} ${fora ? "fora" : ""} ${dando ? "da" : ""} ${saindo}" style="--n:${n}" data-a="pkm" data-id="${id}" aria-pressed="${on}" aria-label="${esc(p.n)}, ${p.pos}, ${p.o}">${fut(p, null, { label: d.um, cls: PK_COR[d.k] || "" })}<span class="pkse">${on ? "Fica" : fora ? "Descartado" : "Ficar com ele"}</span></button>`;
  }).join("");
  return `${topo}${trilha}<p class="pkfalta cel">${falta}</p><div class="pkmesa"><div><div class="pkcartas">${cartas}</div></div>${lado}</div>
    <div class="ncbar pkbar"><div><b class="num">${sel.length} de ${d.q}</b><span class="${cheio && erro ? "bad" : ""}">${erro ? esc(erro) : `${x.c.length - d.q} ${x.c.length - d.q === 1 ? "carta volta" : "cartas voltam"} para o mercado.`}</span></div>${x.tr ? `<button class="btn ghost" data-a="pktroca" title="Descarta o pacote inteiro e abre outro igual. Só uma vez.">${UI.pkSure === x.k + 1 ? "Descartar tudo?" : "Trocar<span> o pacote</span> (1)"}</button>` : ""}<button class="btn gold big" data-a="pkok" ${erro || u.sai ? "disabled" : ""}>Confirmar</button></div>`;
}
// na tela do orçamento: o time que saiu dos pacotes
function ncElenco() {
  const m = me(), c = m && ncDe(S, m); if (!c || !c.el) return ""; const ps = c.el.map(P).filter(Boolean);
  return `<div class="sec"><h2>Seu elenco</h2><span class="muted small">Os ${ps.length} que você escolheu. No mercado dá para trocar os titulares.</span></div><div class="pkres">${pkCampo(ps)}</div>`;
}
// a marca na carta: logo e nome; quando o logo já é o nome escrito, só ele
const NC_LETRA = { russo: "'Russo One',sans-serif", sans: "Archivo,Arial,sans-serif", display: "var(--display)" };
function ncMarcaNome(o) { const q = marcaDe(o.b); return q && q.s ? `<span class="ncmkw">${marcaSvg(o.b, q.w ? 96 : 58)}${q.w ? "" : `<b class="ncmk${q.r ? " real" : ""}" style="--m:${q.a};${q.r ? `font-family:${NC_LETRA[q.l] || "var(--display)"};${q.i ? "font-style:italic" : ""}` : ""}">${esc(o.b)}</b>`}</span>` : `<span class="ncmkw"><b class="ncmk real" style="--m:${q ? q.a : "#fff"};font-family:${NC_LETRA[q && q.l] || "var(--display)"};${q && q.i ? "font-style:italic" : ""}">${esc(o.b)}</b></span>`; }
function ncMarcaCard(o, k, cls, extra) {
  return `<div class="ncof t${o.t} ${cls || ""}"><small>${NC_PORTE[o.t]}</small>${ncMarcaNome(o)}<span class="num ncpay">${money(o.pay)}</span><small>por temporada, ${o.left && o.left !== o.anos ? `faltam ${o.left} de ${o.anos}` : `${o.anos} ${plural(o.anos, "temporada", "temporadas")}`}</small><span class="ncmeta">${esc(ncMetaTxt(o.g))}<b>+${money(o.bon)}</b></span>${extra || ""}</div>`;
}
function ncContratos() {
  const m = me(), c = m && ncDe(S, m); if (!c) return ""; const ks = Object.keys(NC_TIPO).filter(k => c.deal[k] || c.abriu[k]); if (!ks.length) return ""; const v = ncVisual(S, m.club);
  return `<div class="sec"><h2>Contratos da camisa</h2><span class="muted small">Vire uma carta de cada. A marca entra no uniforme na hora.</span></div><div class="ncdeal"><div class="card nccam">${ncDes("f", v.kit, 190, v.crest)}</div><div class="col">${ks.map(k => {
    const a = c.abriu[k], x = c.ct[k];
    return `<div class="card col"><h3>${NC_TIPO[k]}</h3>${c.deal[k] ? `<div class="deck ncdk">${Array.from({ length: NC_CARTAS }, (_, i) => `<button class="fd fin" data-a="ncvira" data-k="${k}" data-i="${i}" aria-label="Virar a carta ${i + 1}">${i + 1}</button>`).join("")}</div>`
      : `<div class="ncres">${ncMarcaCard(x, k, "eu", c.trocou || S.ready[myIdx()] ? "" : `<button class="btn sm" data-a="nctroca" data-k="${k}">Recusar e virar outra</button>`)}<div class="ncout"><small>As outras cartas eram</small>${a.of.filter((_, i) => i !== a.i).map(o => `<span class="t${o.t}">${marcaSvg(o.b, 22) || `<em style="background:${(marcaDe(o.b) || {}).a || "#fff"}"></em>`}<b>${esc(o.b)}</b><i class="num">${money(o.pay)}</i></span>`).join("")}</div></div>`}</div>`;
  }).join("")}${c.trocou ? "" : `<p class="muted small" style="margin:0">Você pode recusar uma oferta por temporada. A segunda carta vale, mesmo se for pior.</p>`}</div></div>`;
}
function ncUniBox() {
  const m = me(), c = m && ncDe(S, m); if (!c || S.season.n < 2) return "";
  if (!ncPodeUni(S, c)) return c.ku === S.season.n ? `<div class="flash">Uniforme da temporada lançado: ${money(c.loja)} em camisas vendidas.</div>` : "";
  if (UI.ncUni && UI.ncUni.n === S.season.n) return `<div class="sec"><h2>Uniforme novo</h2></div><div class="card">${ncEst(UI.ncUni.d, true)}</div><div class="ncbar"><b>Só dá para lançar um por temporada</b><button class="btn ghost" data-a="ncunix">Cancelar</button><button class="btn gold" data-a="ncunok">Lançar</button></div>`;
  return `<div class="card ncuni">${ncKits(ncVisual(S, m.club), 90)}<div><h3>Trocar o uniforme desta temporada?</h3><p class="muted small">Camisa nova vende: quanto maior a fama do clube, mais dinheiro entra. O uniforme antigo vai para o museu.</p><button class="btn" data-a="ncuni">Desenhar uniforme novo</button></div></div>`;
}
function ncComecoBox() {
  const m = me(), c = m && ncDe(S, m); if (!c) return ""; const p = c.achado && P(c.achado);
  return ncElenco() + (p ? `<div class="sec"><h2>Achado dos olheiros</h2></div><div class="growth"><div class="gro up youth" style="--c:${m.color}">${photo(p, "gph")}<div><b>${esc(p.n)}</b><div class="small muted">${p.pos} · ${p.age} anos · chegou de graça</div></div><div class="gnum num"><span>${p.o}</span><s>pot ${p.pot}</s></div></div></div>` : "") + ncContratos() + ncUniBox() + ncObras(m, c, true);
}

/* ---------- aba Clube ---------- */
const NC_ICO = { est: "estadio", base: "broto", ct: "chuteira", def: "escudo", mei: "alvo", ata: "bola", med: "lesao", olh: "olho", mkt: "microfone" };
// corte do gramado em perspectiva: u vai de 0 a 1 na largura, v de 0 a 1 no fundo para a frente
function ncGrama(t) {
  const P = (u, v) => { const y = 178 + v * 92, e = 80 * (1 - v); return `${(e + u * (640 - 2 * e)).toFixed(1)} ${y.toFixed(1)}`; }, q = (a, b, c, d) => `<path d="M${P(...a)} L${P(...b)} L${P(...c)} L${P(...d)} Z"/>`, V = [0, .16, .36, .64, 1];
  if (t === "listras") return [0, 2, 4, 6].map(i => q([i / 8, 0], [(i + 1) / 8, 0], [(i + 1) / 8, 1], [i / 8, 1])).join("");
  if (t === "xadrez") return [0, 1, 2, 3].map(r => Array.from({ length: 10 }, (_, i) => (i + r) % 2 ? "" : q([i / 10, V[r]], [(i + 1) / 10, V[r]], [(i + 1) / 10, V[r + 1]], [i / 10, V[r + 1]])).join("")).join("");
  if (t === "diagonal") return [0, 1, 2, 3, 4].map(i => q([i / 5 + .06, 0], [Math.min(1, i / 5 + .16), 0], [Math.max(0, i / 5 + .02), 1], [Math.max(0, i / 5 - .08), 1])).join("");
  if (t === "aneis") return [280, 200, 125].map(r => `<ellipse cx="320" cy="219" rx="${r}" ry="${r * .17}" fill="none" stroke="#fff" stroke-width="${r * .11}"/>`).join("");
  return "";
}
// mosaico no meio da arquibancada
function ncMosaico(c, x, l, a, b) {
  if (x.mos === "nenhum") return ""; const y = [0, 146, 122, 136, 112][l], h = [0, 32, 56, 42, 66][l], w = h * 2.6, X = 320 - w / 2, cl = `<clipPath id="ncm${l}"><rect x="${X}" y="${y}" width="${w}" height="${h}"/></clipPath>`, tx = CLB.contra(a, b);
  if (x.mos === "papel") return Array.from({ length: 70 }, (_, i) => `<rect x="${(i * 97) % 560 + 40}" y="${(i * 53) % 96 + 78}" width="4" height="6" fill="${[a, b, "#fff"][i % 3]}" transform="rotate(${i * 37} ${(i * 97) % 560 + 40} ${(i * 53) % 96 + 78})"/>`).join("");
  const fundo = `<rect x="${X}" y="${y}" width="${w}" height="${h}" fill="${a}"/>`;
  return `<g opacity=".96"><defs>${cl}</defs><g clip-path="url(#ncm${l})">${fundo}${x.mos === "listras" ? [0, 2, 4, 6, 8].map(i => `<rect x="${X + i * w / 9}" y="${y}" width="${w / 9}" height="${h}" fill="${b}"/>`).join("") : x.mos === "sigla" ? CLB.fitTxt(c.crest && c.crest.txt || CLB_D.siglaDe(c.n), 320, y + h / 2, w * .8, h * .95, "anton", tx) : CLB.crestSVG(Object.assign({}, c.crest, { stars: 0 }), 40).replace(/width="[\d.]+" height="[\d.]+"/, `x="${X}" y="${y + 2}" width="${w}" height="${h - 4}"`)}</g></g>`;
}
// o estádio cresce no desenho a cada nível
function ncEstadio(c) {
  const l = c.up.est, x = c.x || ncX(), a = x.cob || c.col[0], b = x.cad || c.col[1], ca = c.col[0], cb = c.col[1], id = "nce" + l + a.slice(1) + b.slice(1) + x.hora + x.mos, gente = (p, d) => `<path d="${p}" fill="${l > 2 ? "#39404f" : "#4a5162"}"/><path d="${p}" fill="url(#${id}p)" opacity="${d}"/>`, luz = (x, h, f) => `<g><path d="M${x} ${150 - h} V160" stroke="#9aa3b5" stroke-width="3"/><rect x="${x - 15}" y="${142 - h}" width="30" height="13" rx="2" fill="#dfe6f2"/><path d="M${x - 13} ${155 - h} L${x - 13 + f * 90} 250 H${x + 13 + f * 150} L${x + 13} ${155 - h} Z" fill="#fff" opacity=".07"/>${[0, 1, 2, 3].map(i => `<circle cx="${x - 10 + i * 6.6}" cy="${148.5 - h}" r="2.4" fill="#fffbe0"/>`).join("")}</g>`;
  const arv = (x, y, r) => `<g><path d="M${x} ${y} v${r * 1.3}" stroke="#4d3a26" stroke-width="${r * .28}"/><circle cx="${x}" cy="${y - r * .3}" r="${r}" fill="#1f4a35"/><circle cx="${x - r * .35}" cy="${y - r * .6}" r="${r * .55}" fill="#2b6146"/></g>`;
  return `<svg class="ncest" viewBox="0 0 640 270" preserveAspectRatio="xMidYMax slice" role="img" aria-label="${esc(NC_DEP.est.nv[l])}"><defs><linearGradient id="${id}c" x1="0" y1="0" x2="0" y2="1">${{ noite: `<stop offset="0" stop-color="#0d1630"/><stop offset=".7" stop-color="#33446e"/><stop offset="1" stop-color="#8a6a72"/>`, tarde: `<stop offset="0" stop-color="#4a3b78"/><stop offset=".45" stop-color="#e0705a"/><stop offset=".75" stop-color="#ffc27a"/>`, dia: `<stop offset="0" stop-color="#3f8fdc"/><stop offset=".7" stop-color="#bfe3f7"/>` }[x.hora]}</linearGradient><pattern id="${id}p" width="13" height="10" patternUnits="userSpaceOnUse">${[[2, 2, ca], [6.4, 3, "#e9c9a6"], [10.8, 2, b], [4.2, 7, b], [8.6, 7.4, ca], [12.6, 7, "#c99a72"]].map(([x, y, f]) => `<circle cx="${x}" cy="${y}" r="1.75" fill="${f}"/>`).join("")}</pattern><linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2c7a45"/><stop offset="1" stop-color="#3fa45d"/></linearGradient></defs>
  <rect width="640" height="270" fill="url(#${id}c)"/>${l < 3 ? `<path d="M0 142 L70 112 L150 138 L235 98 L330 136 L430 104 L520 138 L640 110 V180 H0 Z" fill="${{ noite: "#1b2745", tarde: "#6b4a6e", dia: "#5f9a86" }[x.hora]}"/>` : ""}${l < 2 ? [[24, 150, 17], [62, 156, 13], [590, 150, 18], [548, 157, 12], [618, 160, 13]].map(x => arv(...x)).join("") : ""}
  ${l >= 4 ? `<path d="M0 118 Q320 26 640 118 V92 Q320 -4 640 92 Q320 -4 0 92 Z" fill="#dfe6f2"/><path d="M0 92 Q320 -4 640 92 L640 84 Q320 -14 0 84 Z" fill="${a}"/>${gente("M0 118 Q320 26 640 118 V146 Q320 62 0 146 Z", 1)}<path d="M0 146 Q320 62 640 146 V152 Q320 70 0 152 Z" fill="${b}"/>${gente("M0 152 Q320 70 640 152 V196 L560 178 H80 L0 196 Z", 1)}` : l === 3 ? `<path d="M52 96 H588 L604 82 H36 Z" fill="#cfd6e4"/><path d="M36 82 H604 V77 H36 Z" fill="${a}"/>${[90, 200, 320, 440, 550].map(x => `<path d="M${x} 96 V122" stroke="#aab3c5" stroke-width="3"/>`).join("")}${gente("M64 100 H576 V130 H64 Z", 1)}<rect x="64" y="130" width="512" height="6" fill="${b}"/>${gente("M64 136 H576 L560 178 H80 Z", 1)}${gente("M0 128 L64 122 L80 178 L0 200 Z", .95)}${gente("M640 128 L576 122 L560 178 L640 200 Z", .95)}`
    : l === 2 ? `${gente("M110 122 H530 L548 178 H92 Z", 1)}<path d="M110 122 H530 V117 H110 Z" fill="${a}"/>${gente("M0 158 L74 140 L82 178 L0 200 Z", .9)}${gente("M640 158 L566 140 L558 178 L640 200 Z", .9)}` : l === 1 ? `${gente("M190 146 H450 L460 178 H180 Z", 1)}<path d="M190 146 H450 V141 H190 Z" fill="${a}"/>` : `<path d="M90 160 H550" stroke="#8c97ad" stroke-width="2"/>${Array.from({ length: 24 }, (_, i) => `<path d="M${90 + i * 20} 154 V178" stroke="#8c97ad" stroke-width="2"/>`).join("")}${Array.from({ length: 13 }, (_, i) => { const x = 118 + i * 34 + (i * 37 % 11); return `<g><circle cx="${x}" cy="158" r="4.4" fill="${i % 3 ? "#e9c9a6" : "#a9744c"}"/><path d="M${x - 6} 178 V169 Q${x} 160 ${x + 6} 169 V178 Z" fill="${i % 2 ? ca : cb}"/></g>`; }).join("")}`}
  ${l ? ncMosaico(c, x, l, ca, cb) : ""}
  <path d="M80 178 H560 L640 ${l < 2 ? 270 : 262} V270 H0 V${l < 2 ? 270 : 262} Z" fill="url(#${id}g)"/><g fill="#fff" opacity="${l ? .09 : .04}">${ncGrama(x.gr)}</g>${l ? "" : `<ellipse cx="320" cy="222" rx="70" ry="14" fill="#8a6b42" opacity=".5"/><ellipse cx="150" cy="240" rx="46" ry="9" fill="#8a6b42" opacity=".4"/>`}
  <g fill="none" stroke="#f3f7f2" stroke-width="2.4" opacity=".88"><path d="M112 186 H528 L596 262 H44 Z"/><path d="M320 186 V262"/><ellipse cx="320" cy="219" rx="52" ry="15"/><path d="M97 203 H158 L136 240 H64"/><path d="M543 203 H482 L504 240 H576"/></g>
  <g stroke="#fff" stroke-width="3" fill="none"><path d="M88 212 V188 L76 204 V228"/><path d="M552 212 V188 L564 204 V228"/></g>
  ${l >= 2 && x.hora !== "dia" ? luz(48, 78, 1) + luz(592, 78, -1) : ""}${l >= 3 ? `<g><rect x="${l > 3 ? 262 : 268}" y="${l > 3 ? 72 : 101}" width="${l > 3 ? 116 : 104}" height="30" rx="3" fill="#0a0f1c" stroke="#cfd6e4" stroke-width="2"/><text x="320" y="${l > 3 ? 92 : 121}" text-anchor="middle" font-family="Big Shoulders Display,Arial Narrow,sans-serif" font-weight="900" font-size="${c.n.length > 14 ? 11.5 : 16}" fill="#ffe89a">${esc(c.n.toUpperCase())}</text></g>` : ""}</svg>`;
}
function ncObras(m, c, curto) {
  const i = S.managers.indexOf(m), eu = i === myIdx(), pode = eu && NC_OBRA_PH.includes(S.phase), resta = NC_OBRAS - (c.ob || 0);
  return `<div class="sec"><h2>Melhorias do clube</h2><span class="muted small">${eu ? (pode ? (resta ? `${resta === 1 ? "Mais uma obra" : `${resta} obras`} nesta temporada. Em caixa: ${money(m.money)}.` : "As obras desta temporada já acabaram.") : "As obras param durante as cartas, o mercado e a janela.") : ""}</span></div>
  <div class="obras">${[["No campo", ["ct", "def", "mei", "ata"]], ["Gente nova e saúde", ["base", "olh", "med"]], ["Dinheiro", ["est", "mkt"]]].map(([g, ks]) => `<h3 class="obg">${g}</h3>${ks.map(k => { const D = NC_DEP[k], l = c.up[k], v = ncCusto(S, c, k), max = l >= NC_MAXN, da = pode && resta && m.money >= v;
    return `<div class="obra"><div class="obn">${ico(NC_ICO[k])}<b>${D.n}</b></div><ol class="obt" aria-label="${D.n}: nível ${l} de ${NC_MAXN}">${D.nv.map((t, j) => `<li class="${j < l ? "foi" : j === l ? "aqui" : j === l + 1 ? "prox" : ""}" ${j === l ? 'aria-current="step"' : ""}>${t}</li>`).join("")}</ol><p class="obe">${D.fx(l)}${max ? "" : `<span>Depois: ${D.fx(l + 1).replace(/^./, x => x.toLowerCase())}</span>`}</p>${max ? `<span class="obmax">Obra completa</span>` : eu ? `<button class="btn ${da ? "gold" : ""}" data-a="ncobra" data-k="${k}" ${da ? "" : "disabled"}>${m.money < v && pode && resta ? `<small>Faltam</small>${money(r05(v - m.money))}` : `<small>Construir</small>${money(v)}`}</button>` : ""}</div>`; }).join("")}`).join("")}</div>`;
}
function ncFama(c) { const T = [[80, "Potência mundial"], [60, "Grande do continente"], [40, "Conhecido no país"], [20, "Sensação da região"], [0, "Time de bairro"]].find(x => c.fama >= x[0])[1]; return `<div class="ncfama"><div class="row" style="justify-content:space-between"><b>Fama: ${T}</b><span class="num">${c.fama}${c.famaD ? `<small class="${c.famaD > 0 ? "ok" : "bad"}"> ${c.famaD > 0 ? "+" : "−"}${Math.abs(c.famaD)}</small>` : ""}</span></div><div class="gauge"><i style="width:${c.fama}%"></i></div></div>`; }
function clubeTab() {
  const i0 = UI.ncSel != null && S.managers[UI.ncSel] ? UI.ncSel : Math.max(0, myIdx()), m = S.managers[i0], c = ncDe(S, m); if (!c) return ""; const v = ncVisual(S, m.club), e = ncEstrelas(m), ref = ecoRef(S), cts = Object.keys(NC_TIPO).filter(k => c.ct[k]);
  return `<div class="nclista sel" role="group" aria-label="Clubes da sala">${S.managers.map((x, i) => `<button data-a="ncsel" data-k="${i}" class="${i === i0 ? "on" : ""}" aria-pressed="${i === i0}" style="--c:${x.color}">${crest(x.club)}<span><b>${esc(x.team)}</b><small>${esc(x.name)}</small></span></button>`).join("")}</div>
  <section class="nchero" style="--a:${c.col[0]};--b:${c.col[1]}">${ncEscudo(v.crest, "xl")}<div class="nchd"><h2>${esc(c.n)}</h2>${c.x && (c.x.ap || c.x.torc || c.x.grito) ? `<p class="ncap">${[c.x.ap, c.x.torc && `Torcida ${c.x.torc}`, c.x.grito && `“${c.x.grito}”`].filter(Boolean).map(esc).join(" · ")}</p>` : ""}<p>${e.ouro || e.prata ? [e.ouro ? `${e.ouro} ${plural(e.ouro, "estrela dourada", "estrelas douradas")}` : "", e.prata ? `${e.prata} ${plural(e.prata, "prateada", "prateadas")}` : ""].filter(Boolean).join(" e ") : "Ainda sem estrelas. Dourada para liga, continental e mundial, prateada para copa nacional e supercopa."}</p>${ncFama(c)}</div><div class="nckf">${[v.kit, v.kit2, v.kit3, v.kitg].map((k, i) => `<figure>${ncDes("f", k, i < 2 ? 100 : 78, v.crest)}<figcaption>${["Principal", "Reserva", "Terceiro", "Goleiro"][i]}</figcaption></figure>`).join("")}</div></section>
  <div class="card ncesb">${ncEstadio(c)}<div class="ncesl"><span><b>${esc(c.ct.n ? "Arena " + c.ct.n.b : c.es)}</b><small>${NC_DEP.est.nv[c.up.est]}</small></span><span><b class="num">${NC_CAP[c.up.est].toLocaleString("pt-BR")}</b><small>lugares</small></span><span><b class="num">${money(ncRenda(S, c, ref))}</b><small>de bilheteria na virada</small></span></div></div>
  ${ncPerso(m, c)}
  ${ncSetores(m, c)}
  ${ncObras(m, c)}
  <div class="sec"><h2>Contratos</h2></div>${cts.length ? `<div class="ncofs">${cts.map(k => `<div><h3 class="nch">${NC_TIPO[k]}</h3>${ncMarcaCard(c.ct[k], k, "", c.meta && c.meta[k] != null ? `<b class="${c.meta[k] ? "ok" : "bad"}">${c.meta[k] ? "Meta cumprida" : "Meta não cumprida"}</b>` : "")}</div>`).join("")}</div>` : `<p class="muted">Nenhum contrato ainda. As cartas aparecem no começo da temporada.</p>`}
  <div class="sec"><h2>Museu de camisas</h2></div>${c.hist.length ? `<div class="ncmus">${c.hist.slice().reverse().map(h => `<figure>${ncDes("k", Object.assign(CLB_D.validKit(h.k), h.k), 120, v.crest)}<figcaption><b>${anoT(h.y)}</b><small>${h.pos}º na liga</small>${h.tit.map(t => `<small class="nctit">${esc(t)}</small>`).join("")}</figcaption></figure>`).join("")}</div>` : `<p class="muted">No fim de cada temporada, a camisa que o time usou vem para cá.</p>`}`;
}
// força de cada setor: média dos titulares e quanto as estruturas somam
function ncSetores(m, c) {
  const { xi, slots } = teamXI(S, m.club), G = [["Goleiro e defesa", ["GOL", "ZAG", "LD", "LE"], c.up.def || 0, "gols sofridos", "−"], ["Meio-campo", ["VOL", "MC", "MEI"], c.up.mei || 0, "", ""], ["Ataque", ["PE", "PD", "ATA"], c.up.ata || 0, "gols feitos", "+"]];
  return `<div class="sec"><h2>Setores do time</h2><span class="muted small">Média dos titulares e a ajuda das estruturas.</span></div><div class="ncsets">${G.map(([n, ps, nv, t, s]) => { const L = xi.filter((id, i) => id && ps.includes(slots[i])).map(P).filter(Boolean), md = L.length ? Math.round(L.reduce((q, p) => q + p.o, 0) / L.length) : 0; return `<div><b class="num">${md}</b><span><b>${n}</b><small>${nv ? (t ? `${s}${ncPct(nv)}% de ${t}` : `+${ncPct(nv / 2)}% de gols feitos e −${ncPct(nv / 2)}% de sofridos`) : "Sem ajuda das estruturas ainda"}</small></span><div class="gauge"><i style="width:${clamp((md - 50) * 2.2, 4, 100)}%"></i></div></div>`; }).join("")}</div>`;
}
// mudar estádio e identidade no meio da carreira: é só aparência, então não custa nada
function ncPerso(m, c) {
  if (S.managers.indexOf(m) !== myIdx()) return ""; const u = UI.ncPx;
  if (!u) return `<div class="ncpb"><button class="btn" data-a="ncpx" data-k="cam">Personalizar o estádio</button><button class="btn" data-a="ncpx" data-k="ide">Apelido, torcida e mascote</button></div>`;
  return `<div class="card ncpx">${ncPainelX(u.d, u.k, c.up.est)}</div><div class="ncbar"><b>${u.k === "cam" ? "Estádio" : "Identidade"}</b><button class="btn ghost" data-a="ncpxx">Cancelar</button><button class="btn gold" data-a="ncpxok">Salvar</button></div>`;
}
// fim da temporada: estrela nova, fama e metas dos contratos
function ncFimBox() {
  const m = me(), c = m && ncDe(S, m); if (!c || !c.meta) return ""; const t = season().titles.filter(x => x.cid === m.club), v = ncVisual(S, m.club), ks = Object.keys(c.meta).filter(k => c.ct[k]);
  return `<section class="nchero ncfim" style="--a:${c.col[0]};--b:${c.col[1]}">${ncEscudo(v.crest, "xl")}<div class="nchd"><h2>${t.length ? (t.length === 1 ? "Estrela nova no escudo" : `${t.length} estrelas novas no escudo`) : esc(c.n)}</h2>${t.length ? `<p>${t.map(x => esc(x.name)).join(", ")}</p>` : ""}${ncFama(c)}${ks.map(k => `<div class="ncmt"><span>${esc(c.ct[k].b)}: ${esc(ncMetaTxt(c.ct[k].g))}</span><b class="${c.meta[k] ? "ok" : "bad"}">${c.meta[k] ? "+" + money(c.ct[k].bon) : "Não cumprida"}</b></div>`).join("")}</div></section>`;
}

/* ---------- cliques e campos ---------- */
document.addEventListener("click", async ev => {
  const b = ev.target.closest && ev.target.closest("[data-a]"); if (!b) return; const a = b.dataset.a, d = b.dataset, c = S && me() && ncDe(S, me());
  if (CLB.clica(a, b)) return;
  if (a === "nced") { UI.ncEd = true; render(); window.scrollTo(0, 0); }
  else if (a === "ncfecha") { UI.ncEd = false; ncGrava(); ncManda(UI.nd); render(); window.scrollTo(0, 0); }
  else if (a === "ncok") { ncGrava(); ncManda(UI.nd, true); window.scrollTo(0, 0); }
  else if (a === "ncaba") { UI.ncAba = d.k; render(); }
  else if (a === "ncx") { const D = UI.ncPx ? UI.ncPx.d : UI.nd; if (!D) return; D.x = ncX(Object.assign({}, D.x, { [d.f]: d.v })); if (!UI.ncPx) ncGrava(); render(); }
  else if (a === "ncpx" && c) { UI.ncPx = { uid: S.uid, k: d.k, d: { team: c.n, crest: c.crest, x: ncX(c.x) } }; render(); }
  else if (a === "ncpxx") { UI.ncPx = null; render(); }
  else if (a === "ncpxok" && UI.ncPx) { const x = UI.ncPx.d.x, s = ncSalvo(); UI.ncPx = null; act({ t: "visual", x }); if (s && s.team === me().nv?.n) { s.x = x; store("rfc_clube", JSON.stringify(s)); acctSaveSoon(); } render(); toast("Salvo."); }
  else if (a === "ncvolta") { const m = me(); ncManda(Object.assign({ team: m.nv.n }, m.nv), false); }
  else if (a === "ncsort") { const n = NC_NOMES[Math.floor(Math.random() * NC_NOMES.length)]; UI.nd = Object.assign({ team: n, es: "", lg: (UI.nd || {}).lg || "" }, CLB_D.sorteia(Math.random, n)); ncAv1(true); }
  else if (a === "nckings") { b.disabled = true; let j = null; try { j = await ctPede("perfil", { t: store("rfc_tok"), k: "kings" }); } catch (e) { } const p = j && j.ok && j.d; if (!p || !p.crest || !p.kit) { b.disabled = false; return toast(j && j.ok ? "Você ainda não tem time salvo no Kings com esta conta." : "Não deu para buscar agora. Tente de novo."); } const L = CLB_D; UI.nd = { team: L.limpaTxt(p.team, 22).trim() || "Meu Time", es: (UI.nd || {}).es || "", lg: (UI.nd || {}).lg || "", crest: L.validCrest(p.crest), kit: L.validKit(p.kit), kit2: L.validKit(p.kit2 || L.awayKit(p.kit)) }; ncAv1(true); toast("Time do Kings trazido. Agora é só ajustar."); }
  else if (a === "pkabre" && S.pk) { const u = pkUI(); u.ab = true; u.t = Date.now(); render(); window.scrollTo(0, 0); setTimeout(() => { if (S && S.phase === "packs") render(); }, 1150); if (PK[S.pk.m[myIdx()].k].k === "craque") confetti(); }
  else if (a === "pkm" && S.pk) {
    const u = pkUI(), x = S.pk.m[myIdx()], id = +d.id, q = PK[x.k].q; if (u.sai) return; u.t = 0;
    if (u.sel.includes(id)) u.sel = u.sel.filter(y => y !== id);
    else { if (u.sel.length >= q) return toast(`Já são ${q}. Toque em quem fica para liberar a vaga.`); u.sel = u.sel.concat(id); }
    render();
  }
  else if (a === "pktroca" && S.pk) { const x = S.pk.m[myIdx()]; if (!UI.pkSure || UI.pkSure !== x.k + 1) { UI.pkSure = x.k + 1; setTimeout(() => { if (UI.pkSure) { UI.pkSure = 0; if (S && S.phase === "packs") render(); } }, 4000); return render(); } UI.pkSure = 0; act({ t: "pacote", op: "troca", k: x.k }); window.scrollTo(0, 0); }
  else if (a === "pkok" && S.pk) {
    const u = pkUI(), x = S.pk.m[myIdx()], k = x.k, ids = u.sel.slice(); if (u.sai || pkErro(S, x, ids)) return; u.sai = 1; render();
    setTimeout(() => { act({ t: "pacote", k, ids }); window.scrollTo(0, 0); setTimeout(() => { if (u.sai) { u.sai = 0; if (S && S.phase === "packs" && S.pk.m[myIdx()].k === k) render(); } }, 4000); }, matchMedia("(prefers-reduced-motion:reduce)").matches ? 0 : 480);
  }
  else if (a === "ncvira") act({ t: "patro", k: d.k, i: +d.i });
  else if (a === "nctroca") act({ t: "patrotroca", k: d.k });
  else if (a === "ncobra") act({ t: "obra", k: d.k });
  else if (a === "ncsel") { UI.ncSel = +d.k; render(); }
  else if (a === "ncuni" && c) { UI.ncUni = { uid: S.uid, n: S.season.n, d: { team: c.n, crest: c.crest, kit: Object.assign({}, c.kit), kit2: Object.assign({}, c.kit2), kit3: Object.assign({}, c.kit3), kitg: Object.assign({}, c.kitg) } }; render(); }
  else if (a === "ncunix") { UI.ncUni = null; render(); }
  else if (a === "ncunok" && c) { const u = UI.ncUni.d; if (JSON.stringify(u.kit) === JSON.stringify(c.kit)) return toast("O uniforme principal ainda está igual ao da temporada passada."); UI.ncUni = null; act({ t: "uniforme", kit: u.kit, kit2: u.kit2, kit3: u.kit3, kitg: u.kitg }); }
});
document.addEventListener("change", ev => {
  const el = ev.target; if (CLB.mudou(el)) return;
  if (/^nx-/.test(el.id)) { const D = UI.ncPx ? UI.ncPx.d : UI.nd; if (!D) return; D.x = ncX(Object.assign({}, D.x, { [el.id.slice(3)]: el.value })); if (!UI.ncPx) ncGrava(); render(); return; }
  const d = UI.nd; if (!d) return;
  if (el.id === "nd-n") { const n = CLB_D.limpaTxt(el.value, 22).trim(); if (n.length < 2) { el.value = d.team; return toast("O nome precisa de pelo menos 2 letras."); } Object.assign(d, CLB.renomeia(d, d.team, n), { team: n }); ncAv1(true); }
  if (el.id === "nd-es") { d.es = CLB_D.limpaTxt(el.value, 26).trim(); ncAv1(true); }
  if (el.id === "nd-lg") { d.lg = el.value; ncAv1(true); }
});
