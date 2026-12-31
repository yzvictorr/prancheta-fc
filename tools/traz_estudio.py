"""Traz do Kings (pasta ../kings-leilao) o desenho de escudos e uniformes e o estúdio do clube.
Gera src/clube-dados.js (listas e limpeza, usado também no servidor) e src/clube-arte.js (desenho e editor, só no site).
Só precisa rodar de novo se o estúdio do Kings mudar.   Uso: python -X utf8 tools/traz_estudio.py
"""
import os, re
D = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); K = os.path.join(D, '..', 'kings-leilao', 'src')
le = lambda f: open(os.path.join(K, f), encoding='utf-8').read().replace('\r\n', '\n')
def entre(s, a, b):
    i = s.index(a); return s[i:s.index(b, i)]
def troca(s, a, b):
    assert s.count(a) == 1, (s.count(a), a[:70]); return s.replace(a, b)
eng, app, edi, clu = le('engine.js'), le('app.js'), le('editor.js'), le('clube.js')
dados = entre(eng, 'const CREST_SHAPES =', 'const CREST_PRESETS =') + entre(eng, '// combinações de cores que funcionam', 'function mkMgr(') + entre(eng, 'const KIT_PATS =', '// quem está fora da sala')
# mais opções que só o Prancheta tem: estampas, gola, combinações de cores e identidades
dados += '''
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
'''
nomes = sorted(set(re.findall(r'^(?:const|function) (\w+)', dados, re.M)) | {'KIT_WM', 'KIT_OM', 'KIT_LA', 'KIT_NP', 'KIT_FO', 'KIT_SPS'})
G = '/* GERADO por tools/traz_estudio.py a partir do Kings. Não edite aqui. */\n'
open(os.path.join(D, 'src', 'clube-dados.js'), 'w', encoding='utf-8', newline='\n').write(G + 'const CLB_D = (() => {\nlet AL = Math.random; const pick = L => L[Math.floor(AL() * L.length)];\n' + dados
    + 'function sorteia(r, nome) { const a = AL; AL = r; try { return randClub(null, nome); } finally { AL = a; } }\nreturn { ' + ', '.join(nomes) + ', sorteia };\n})();\nif (typeof module !== "undefined") module.exports = CLB_D;\n')
arte = entre(app, 'function starPts(', '/*@CLUBE@*/')
arte = arte[:arte.index('// escudo/uniforme de um time da sala')] + arte[arte.index('const KIT_PAT_D = {'):]
# marca do fornecedor escrita no peito
clu = troca(clu, 'const fo = !back && FORN[k.fo]', 'const fo = !back && k.fn && size >= 60 ? fitTxt(k.fn, 33, 25.5, 15, 5.6, "sans", contra(base, nc), otl(contra(base, nc), 1)) : !back && FORN[k.fo]')
clu = troca(clu, '<svg class="crest" ', '<svg class="crsvg" ')  # aqui .crest é o tamanho dos escudos do jogo
# o arco tem meia volta: nome comprido não pode passar disso, senão perde letra nas pontas
clu = troca(clu, '(span || (top ? 205 : 140))', 'Math.min(168, span || (top ? 205 : 140))')
# patrocinador e fornecedor com o logo desenhado (marcas.js) em cima do nome
clu = troca(clu, 'const sp = !spT || back || size < 50 ? "" :', '''const lgS = size >= 60 && typeof marcaTem === "function" && marcaTem(spT), sp = !spT || back || size < 50 ? "" : lgS ? `<g transform="translate(42.7 27) scale(.61)">${marcaG(spT, spC, contra(spC, base))}</g>${k.sps === "placa" ? `<rect x="${50 - spw / 2}" y="42" width="${spw}" height="8.6" rx="1.2" fill="${spC}"/>` : ""}<g${k.sps === "inclinado" ? ` transform="translate(50 46.4) skewX(-12) translate(-50 -46.4)"` : ""}>${fitTxt(spT, 50, 46.4, k.sps === "placa" ? spw - 4 : 42, k.sps === "placa" ? 7.4 : 8.8, k.sps === "inclinado" ? "russo" : "sans", k.sps === "placa" ? contra(spC, base) : spC, k.sps === "placa" ? "" : otl(spC))}</g>` :''')
i = clu.index('const fo = !back && k.fn'); j = clu.index(' : !back && FORN[k.fo]', i)
clu = clu[:i] + '''const fm = k.fn && typeof marcaDe === "function" && marcaDe(k.fn), fC = contra(base, nc), fo = !back && k.fn && size >= 60 ? fm && fm.r ? `<g transform="translate(26 17.4) scale(.58)">${marcaG(k.fn, fC, base)}</g>` : `${fm && fm.s ? `<g transform="translate(29.6 17.4) scale(.28)">${marcaG(k.fn, fC, base)}</g>` : ""}<g${fm && fm.i ? ` transform="translate(33 26.5) skewX(-12) translate(-33 -26.5)"` : ""}>${fitTxt(k.fn, 33, 26.5, 15, fm && fm.s ? 4.6 : 5.6, fm && fm.l || "sans", fC, otl(fC, 1))}</g>`''' + clu[j:]
clu = troca(clu, '\nconst KBODY = ', '''
Object.assign(KIT_PAT_D, {
  solraios: Array.from({ length: 13 }, (_, q) => { const a = Math.PI + q * Math.PI / 12, b = a + .13, f = r => [50 + Math.cos(r) * 130, 92 + Math.sin(r) * 130].map(v => v.toFixed(0)).join(","); return `<polygon points="50,92 ${f(a)} ${f(b)}"/>`; }).join("") + `<circle cx="50" cy="92" r="15"/>`,
  calcada: [10, 32, 54, 76, 98].map(y => `<path d="M0 ${y} C10 ${y - 15} 18 ${y - 15} 26 ${y - 3} S44 ${y + 9} 52 ${y - 3} S70 ${y - 15} 78 ${y - 3} S94 ${y + 9} 100 ${y - 3} V${y + 6} C92 ${y + 17} 84 ${y + 15} 77 ${y + 6} S60 ${y - 5} 52 ${y + 6} S34 ${y + 17} 26 ${y + 6} S8 ${y - 3} 0 ${y + 9} Z"/>`).join(""),
  azulejo: Array.from({ length: 36 }, (_, q) => { const x = q % 6 * 17, y = Math.floor(q / 6) * 17; return `<path d="M${x + 8.5} ${y + 1} Q${x + 9.5} ${y + 7.5} ${x + 16} ${y + 8.5} Q${x + 9.5} ${y + 9.5} ${x + 8.5} ${y + 16} Q${x + 7.5} ${y + 9.5} ${x + 1} ${y + 8.5} Q${x + 7.5} ${y + 7.5} ${x + 8.5} ${y + 1} Z"/><circle cx="${x}" cy="${y}" r="2.6"/>`; }).join(""),
  constelacao: `<g fill="none" stroke="currentColor" stroke-width=".7"><path d="M24 22 L40 34 L36 54 L56 62 L72 48 L64 28 L40 34 M56 62 L60 82 L38 88 M72 48 L88 58"/></g>` + [[24, 22, 3], [40, 34, 4.5], [36, 54, 3], [56, 62, 5], [72, 48, 3.5], [64, 28, 3], [60, 82, 4], [38, 88, 3], [88, 58, 3], [28, 72, 2], [78, 78, 2], [50, 18, 2]].map(([x, y, r]) => `<polygon points="${starPts(x, y, r, r * .38, 4)}"/>`).join(""),
  folhas: [[24, 34, -34], [52, 26, 20], [76, 44, 38], [36, 62, 14], [64, 74, -28], [30, 90, 40], [88, 88, 0]].map(([x, y, r]) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0 -15 C8 -8 8 8 0 15 C-8 8 -8 -8 0 -15 Z" opacity=".55"/><path d="M0 -15 V18 M0 -6 L5 -10 M0 -6 L-5 -10 M0 1 L6 -4 M0 1 L-6 -4 M0 8 L5 3 M0 8 L-5 3" stroke="currentColor" stroke-width="1" fill="none"/></g>`).join(""),
  circuito: `<g fill="none" stroke="currentColor" stroke-width="1.5"><path d="M26 0 V26 L38 38 V62 L28 72 V100 M42 0 V22 L50 30 V100 M74 0 V30 L62 42 V68 L72 78 V100 M88 20 V52 L80 60 V100 M12 30 V60 L20 68 V100"/></g>` + [[38, 50], [62, 55], [50, 40], [28, 84], [72, 90], [80, 72], [26, 14], [74, 16]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.8"/>`).join(""),
  montanha: `<path opacity=".5" d="M0 72 L18 54 L32 68 L52 42 L70 66 L84 52 L100 70 V100 H0 Z"/><path d="M0 88 L22 68 L38 82 L58 62 L76 84 L90 72 L100 82 V100 H0 Z"/>`,
  tripla: `<rect x="0" y="32" width="100" height="5"/><rect x="0" y="40" width="100" height="9"/><rect x="0" y="52" width="100" height="5"/>`,
  quebrada: [30, 45, 60, 75].map((x, i) => `<path d="M${x - 5} 0 H${x + 3} V${26 + i % 2 * 12} L${x + 7} ${32 + i % 2 * 12} V${64 - i % 2 * 9} L${x + 3} ${70 - i % 2 * 9} V100 H${x - 5} V${74 - i % 2 * 9} L${x - 1} ${67 - i % 2 * 9} V${35 + i % 2 * 12} L${x - 5} ${29 + i % 2 * 12} Z"/>`).join(""),
  asas: [1, -1].map(q => `<g transform="translate(50 0) scale(${q} 1)">${[0, 1, 2, 3, 4].map(i => `<path d="M4 ${40 + i * 7} C14 ${36 + i * 6} ${30 - i * 3} ${28 + i * 5} ${34 - i * 5} ${20 + i * 9} C${34 - i * 5} ${36 + i * 7} 20 ${44 + i * 6} 4 ${45.5 + i * 7} Z"/>`).join("")}</g>`).join("")
});
const KBODY = ''')
clu = troca(clu, '    polo: `<path d="M48.4 14', '    cordao: `<path d="M36 4.6 L50 14.4 L43.4 22.6 L32.4 9.6 Z" fill="${gc}"/><path d="M64 4.6 L50 14.4 L56.6 22.6 L67.6 9.6 Z" fill="${gc}"/><path d="M50 14 V29" stroke="${mix(c1, "#000000", .5)}" stroke-width="3"/><path d="M47.5 17 L52.5 20 M52.5 17 L47.5 20 M47.5 21.5 L52.5 24.5 M52.5 21.5 L47.5 24.5 M47.5 26 L45.5 33 M52.5 26 L54.5 33" stroke="${contra(c1, gc)}" stroke-width="1" fill="none"/>`,\n    polo: `<path d="M48.4 14')
edi = troca(edi, 'function clubUndo(mi) {', 'function clubUndo() { const s = JSON.stringify(["crest", "kit", "kit2", "kit3", "kitg"].map(f => D[f])); UI.undo = UI.undo || []; if (UI.undo[UI.undo.length - 1] !== s) UI.undo.push(s); if (UI.undo.length > 30) UI.undo.shift(); }\nfunction clubUndoKings(mi) {')
lbl = entre(app, 'const CREST_LBL = {', 'const PAL = [')
edi = troca(edi, ', ["patro", "Patrocínio e marca"]', ''); edi = troca(edi, '["estre", "Estrelas e enfeites"]', '["estre", "Enfeites"]')
i = edi.index('\n      + H("Estrelas", chips('); j = edi.index('\n  } else if (tab === "camisa")', i)
edi = edi[:i] + ' + `<p class="cnote">As estrelas aparecem sozinhas quando o clube ganha títulos na carreira.</p>`;' + edi[j:]
i = edi.index('  } else if (tab === "torcida") {'); j = edi.index('  const back = !!UI.kback', i); edi = edi[:i] + '  }\n' + edi[j:]
i = edi.index('  const back = !!UI.kback'); edi = edi[:i] + '''  const back = !!UI.kback, qual = T3 || (w2 ? "kit2" : "kit"), QN = { kit: "principal", kit2: "reserva", kit3: "terceiro", kitg: "de goleiro" }, tabs = SO_KIT ? [["camisa", "Uniformes"]] : [["ident", "Identidades"], ["cores", "Cores"], ["escudo", "Escudo"], ["camisa", "Uniformes"], ["comb", "Combinar"]];
  return `<div class="est" style="--k1:${c.c1 || "#f5c542"};--k2:${c.c2 || "#111318"}">
    <div class="cstage"><div class="cbig"><div class="cs-crest">${crestSVG(c, 150)}</div><div class="cs-kit">${kitFull(k, 132, 10, c, back ? { back: true, nome: "Craque" } : null)}</div></div>
      <div class="cs-name"><b>${esc(m.team || "Meu clube")}</b><span>uniforme ${QN[qual]}, ${back ? "costas" : "frente"}</span></div>
      <div class="cs-btns"><div class="cchips">${[["kit", 1, "Principal"], ["kit2", 2, "Reserva"], ["kit3", 3, "Terceiro"], ["kitg", 4, "Goleiro"]].map(([q, v, n]) => `<button class="${qual === q ? "on" : ""}" aria-pressed="${qual === q}" data-a="kittab" data-v="${v}">${n}</button>`).join("")}</div><div class="cchips"><button data-a="clubback">${back ? "Frente" : "Costas"}</button>${SO_KIT ? "" : `<button data-a="clubrand" data-mi="0">Sortear</button>`}<button data-a="clubundo" ${UI.undo && UI.undo.length ? "" : "disabled"}>Desfazer</button></div></div></div>
    <div class="cpanel">${SO_KIT ? "" : `<div class="ctabs" role="tablist">${tabs.map(([t, n]) => `<button role="tab" aria-selected="${tab === t}" class="${tab === t ? "on" : ""}" data-a="edtab" data-k="${t}">${n}</button>`).join("")}</div>`}
      ${SUBTABS[tab] ? `<div class="csubs">${SUBTABS[tab].map(([t, n]) => `<button class="${sub === t ? "on" : ""}" data-a="edsub" data-g="${tab}" data-k="${t}">${n}</button>`).join("")}</div>` : ""}
      ${tab === "camisa" ? `<p class="cnote">Editando o uniforme <b>${QN[qual]}</b>. Troque nos botões embaixo do desenho. O patrocinador e o fornecedor entram sozinhos quando você fechar os contratos.</p>` : ""}
      ${P}</div></div>`;
}
'''
edi = troca(edi, 'tab = UI.etab || "ident"', 'tab = SO_KIT ? "camisa" : UI.etab || "ident"')
casca = '''
KIT_NAMES.push("Sol nascente", "Calçadão", "Azulejo", "Constelação", "Folhagem", "Circuito", "Serra", "Faixa tripla", "Listras quebradas", "Asas");
KIT_GOLA_LBL.push("Cordão");
/* ---------- o estúdio aqui edita um rascunho (D) e avisa a tela quando muda ---------- */
const UI = {}; let D = null, AV = () => { }, SO_KIT = false, T3 = null; const mgrOf = () => T3 ? Object.assign({}, D, { kit: D[T3] || D.kit2 }) : D, editableMis = () => [0], render = () => AV(false);
function setCrest(mi, p) { D.crest = validCrest(Object.assign({}, D.crest, p)); AV(true); }
function setKit(mi, p) { const f = T3 || (UI.kitTab === 2 ? "kit2" : "kit"); D[f] = validKit(Object.assign({}, D[f] || D.kit2, p)); AV(true); }
function useLook(mi, x) { D.crest = validCrest(x.crest); D.kit = validKit(x.kit); D.kit2 = validKit(x.kit2 || awayKit(x.kit)); if (typeof ncExtras === "function") Object.assign(D, ncExtras(null, D.crest, D.kit, D.kit2)); T3 = null; AV(true); }
function clica(a, b) {
  if (!D) return false;
  if (a === "edtab") { UI.etab = b.dataset.k; render(); return true; }
  if (a === "edsub") { UI.esub = Object.assign({}, UI.esub, { [b.dataset.g]: b.dataset.k }); render(); return true; }
  if (a === "kittab") { const v = +b.dataset.v; T3 = v === 3 ? "kit3" : v === 4 ? "kitg" : null; UI.kitTab = v === 2 ? 2 : 1; render(); return true; }
  if (a === "kmais") { UI.kmais = true; render(); return true; }
  if (a === "clubundo") { const u = UI.undo && UI.undo.pop(); if (u) { JSON.parse(u).forEach((v, i) => { D[["crest", "kit", "kit2", "kit3", "kitg"][i]] = v; }); AV(true); } return true; }
  if (/^club(id|pal|rot|rand)$/.test(a)) T3 = null; // mexem no clube inteiro: voltam para o uniforme principal
  return clubClick(a, b) || clubEx(a, b);
}
function mudou(el) { if (!D || el.dataset.mi == null || !/^[ckpx]-/.test(el.id || "")) return false; if (el.id.startsWith("p-")) T3 = null; clubChange(el); return true; }
function abre(d, av, soKit) { if (D !== d) { UI.undo = []; T3 = null; } D = d; AV = av; SO_KIT = !!soKit; return crestEditor(0); }
const simbolos = c => CREST_ICONS.map((x, i) => [x, CREST_LBL.icon[i]]).filter(([x]) => x !== "letra" && x !== "nenhum").sort((p, q) => (mascKey(q[0]) ? 1 : 0) - (mascKey(p[0]) ? 1 : 0)).map(([x, n]) => [x, n, `<svg viewBox="0 0 100 100" width="54" height="54">${simbSVG(Object.assign({}, c, { icon: x, ic: c.ic || c.c2 }), 50, 50, 86, "#161a24", { out: "#ffffff" })}</svg>`]);
return { simbolos, crestSVG, kitSVG, kitFull, fitTxt, starPts, contra, mix, lum, clica, mudou, abre, renomeia };
})();
'''
open(os.path.join(D, 'src', 'clube-arte.js'), 'w', encoding='utf-8', newline='\n').write(G + 'const CLB = (() => {\nconst { ' + ', '.join(nomes) + ' } = CLB_D;\n' + arte + le('mascotes.js') + le('simbolos.js') + clu + lbl + edi + casca)
css = le('style.css').split('\n'); i = next(n for n, l in enumerate(css) if l.startswith('.cstage{position:sticky')); j = next(n for n, l in enumerate(css) if l.startswith('.cits button'))
print('css', i + 1, j + 1); print(*[l[:230] for l in css[i-6:i]], sep='\n')
print('ok: src/clube-dados.js e src/clube-arte.js')
