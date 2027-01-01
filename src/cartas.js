/* ===== as quatro cartas do draft, cada uma como um objeto do dia a dia do clube =====
   Manchete (uni): o jornal que vale para a sala toda. Missão (pres): o envelope lacrado da diretoria. Extrato (fin): o papel que sai do caixa. Carta na manga (cor): a secreta, escondida no paletó.
   Os códigos uni, pres, fin e cor continuam os mesmos por causa das carreiras salvas. */
const CARTA = (() => {
  const T = "#1b130b", z = `stroke="${T}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"`;
  const num = (x, y, t, c, s) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="'Archivo Black','Arial Black',Arial,sans-serif" font-weight="900" font-size="${s || 24}" fill="${c}">${t}</text>`;
  const LACRE = (x, y, r, t) => `<path d="M${x} ${y - r}c${r * .5}-${r * .2} ${r} ${r * .2} ${r * .95} ${r * .75}c${r * .3} ${r * .5}-${r * .1} ${r}-${r * .6} ${r * 1.05}c-${r * .4} ${r * .4}-${r * .9} ${r * .2}-${r * 1.1} 0c-${r * .6} ${r * .1}-${r * .9}-${r * .5}-${r * .8}-${r}c0-${r * .5} ${r * .4}-${r * .9} ${r * 1.55}-${r * .8}Z" fill="#b3202e" ${z}/><circle cx="${x}" cy="${y}" r="${r * .66}" fill="#c93443" stroke="#7d121d" stroke-width="2"/>${num(x, y + r * .3, t, "#fff3e0", r * .85)}`;
  // o objeto fechado, com o número para escolher
  const F = {
    pres: n => `<path d="M4 26H116V100H4Z" fill="#f4e6c3" ${z}/><path d="M4 100L50 60M116 100L70 60" ${z}/><path d="M4 26H116L64 70C61 73 59 73 56 70Z" fill="#fbf1d6" ${z}/>${LACRE(60, 66, 20, n)}`,
    uni: n => `<g transform="rotate(-14 60 62)"><path d="M6 44H104C114 44 114 84 104 84H6Z" fill="#f3eee0" ${z}/><ellipse cx="105" cy="64" rx="8" ry="20" fill="#ddd5c0" ${z}/><path d="M105 52c5 4 5 20 0 24M104 58c2 3 2 9 0 12" fill="none" stroke="${T}" stroke-width="1.800"/><path d="M14 53H34M14 60H34M14 67H34M14 74H30M74 53H92M74 60H92M74 67H92M74 74H88" stroke="#8b8371" stroke-width="2.500"/><path d="M42 42H66V86H42Z" fill="#1f5fa8" ${z}/>${num(54, 73, n, "#fff", 24)}</g>`,
    fin: n => `<path d="M10 20H110V40H10Z" fill="#2c3a33" ${z}/><path d="M20 30H100" stroke="#0b120e" stroke-width="5" stroke-linecap="round"/><path d="M26 30H94V104L87 98L80 104L73 98L66 104L60 98L54 104L47 98L40 104L33 98L26 104Z" fill="#fbfaf2" ${z}/><path d="M34 42H70M34 50H60" stroke="#9aa39c" stroke-width="2.500"/><path d="M34 88H86" stroke="#9aa39c" stroke-width="2.500" stroke-dasharray="4 3"/>${num(60, 80, n, "#14804a", 26)}`,
    cor: n => `<g transform="rotate(8 66 46)"><path d="M44 8H90V70H44Z" fill="#fff" ${z}/><path d="M50 14H84V64H50Z" fill="#5a3fa0" stroke="#3a2670" stroke-width="2"/>${num(67, 42, n, "#ffe29a", 24)}</g><path d="M26 66C44 58 84 58 100 68L96 84C78 76 46 76 30 84Z" fill="#fff" ${z}/><circle cx="90" cy="75" r="3.500" fill="#e6b93c" stroke="${T}" stroke-width="1.500"/><path d="M28 80C46 72 80 72 98 80L118 118H6Z" fill="#26313d" ${z}/><path d="M76 92L84 116M86 90L97 114" stroke="#3d4c5b" stroke-width="2.500"/><circle cx="72" cy="88" r="2.500" fill="#e6b93c"/><circle cx="76" cy="98" r="2.500" fill="#e6b93c"/>`
  };
  const fechada = (k, n) => `<svg class="obj o-${k}" viewBox="0 0 120 122" aria-hidden="true">${F[k](n)}</svg>`;
  const val = a => (a >= 0 ? "+" : "−") + money(Math.abs(a));
  // o que está escrito em cada uma: [título, texto, rodapé]
  function texto(k, i, c) {
    const m = S.managers[i];
    return k === "uni" ? [uniTxt(S, c), "Vale para todo mundo nesta temporada"] : k === "pres" ? [presTxt(m, c), "Assinado: a diretoria"] : k === "fin" ? [c.t, val(c.amt)] : [COR[c.k].name, COR[c.k].txt, "Quando usar: " + COR[c.k].when];
  }
  // a cena grande: só para quem tirou a carta (a manchete aparece para todos)
  function cena(k, i, c) {
    fecha(); const X = texto(k, i, c), seg = k === "cor" && hideSecret(), d = document.createElement("div"); d.className = "abre a-" + k; d.setAttribute("role", "status");
    d.innerHTML = `<div class="palco3">${{
      pres: () => `<div class="env"><i class="fundo"></i><div class="carta3"><small>Missão da diretoria</small><p>${esc(X[0])}</p><span class="pz">${presPrazo(S.managers[i], c).vale}</span><em>${X[1]}</em></div><i class="bolso"></i><i class="aba"></i><svg class="lacre" viewBox="0 0 60 60" aria-hidden="true">${LACRE(28, 29, 22, "FC")}</svg></div>`,
      uni: () => `<div class="jornal"><header><span>Edição extra</span><b>O Prancheta</b><span>${S.season && S.season.n ? "Temporada " + S.season.n : "Hoje"}</span></header><h2>${esc(X[0])}</h2><div class="cols"><i></i><i></i><i></i></div><footer>${X[1]}</footer></div>`,
      fin: () => `<div class="caixa3"><i class="boca"></i><div class="rolo"><div class="papel"><small>Extrato do clube</small><p>${esc(X[0])}</p><b class="${c.amt >= 0 ? "ok" : "bad"}">${X[1]}</b><span class="tot">Saldo agora <strong>${money(S.managers[i].money)}</strong></span><span class="carimbo ${c.amt >= 0 ? "ok" : "bad"}">${c.amt >= 0 ? "Entrou" : "Saiu"}</span></div></div></div>`,
      cor: () => `<div class="manga"><div class="gira"><div class="verso">${LOGO}</div><div class="cara"><small>Carta na manga</small>${seg ? `<h2>Escondida</h2><p>O modo streamer está ligado. Veja por 3 segundos em Suas cartas.</p>` : `<h2>${esc(X[0])}</h2><p>${esc(X[1])}</p><em>${esc(X[2])}</em>`}</div></div><svg class="punho" viewBox="0 0 300 150" aria-hidden="true"><path d="M40 34C90 10 210 10 260 34L252 66C200 46 100 46 48 66Z" fill="#fff" ${z}/><circle cx="226" cy="45" r="7" fill="#e6b93c" ${z}/><path d="M36 60C96 34 204 34 264 60L300 150H0Z" fill="#26313d" ${z}/><path d="M196 74L214 150M226 70L252 150" stroke="#3d4c5b" stroke-width="4"/><circle cx="182" cy="66" r="5" fill="#e6b93c"/><circle cx="190" cy="88" r="5" fill="#e6b93c"/></svg></div>` }[k]()}</div><span class="toque">Toque para continuar</span>`;
    d.onclick = fecha; document.body.append(d); cena.t = setTimeout(fecha, 6500);
  }
  function fecha() { clearTimeout(cena.t); document.querySelectorAll(".abre").forEach(e => e.remove()); }
  document.addEventListener("keydown", e => { if (e.key === "Escape" || e.key === "Enter") fecha(); });
  // compara com a última vez que olhou a sala e mostra só o que acabou de sair
  function olha() {
    if (!S || !S.managers || S.settings.mode === "draft") { olha.a = null; return; }
    const A = { id: S.uid || S.code, uni: S.uni || "", m: S.managers.map(m => [(m.pres || []).filter(c => !c.uni).length, (m.fin || []).length, (m.cor || []).length]) }, B = olha.a; olha.a = A;
    if (!B || B.id !== A.id || B.m.length !== A.m.length) { UI.ult = null; return; }
    if (S.phase !== "draw" && S.phase !== "market") return;
    const eu = myIdx(); let meu = null;
    if (A.uni && A.uni !== B.uni) { UI.ult = null; meu = ["uni", 0, S.uni]; }
    else S.managers.forEach((m, i) => ["pres", "fin", "cor"].forEach((k, j) => { if (A.m[i][j] !== B.m[i][j] + 1) return; const L = k === "pres" ? m.pres.filter(c => !c.uni) : m[k], c = L[L.length - 1]; UI.ult = { k, i, t: Date.now() }; if (i === eu) meu = [k, i, c]; }));
    if (meu) cena(...meu);
  }
  // a última carta que outra pessoa abriu, no meio da mesa
  function ultima() {
    const u = UI.ult; if (!u || S.phase !== "draw") return ""; const m = S.managers[u.i]; if (!m) return ""; const L = u.k === "pres" ? m.pres.filter(c => !c.uni) : m[u.k], c = L[L.length - 1]; if (!c) return "";
    const X = u.k === "cor" ? ["Guardou uma carta na manga", "Ninguém mais sabe qual é"] : texto(u.k, u.i, c), d = Date.now() - u.t;
    return `<div class="ultc ${d < 900 ? "novo" : ""}" style="--c:${m.color};${d < 900 ? `animation-delay:-${d}ms` : ""}">${fechada(u.k, "")}<div><small>${esc(m.name)} abriu</small><b>${esc(X[0])}</b><span class="${u.k === "fin" ? c.amt >= 0 ? "ok" : "bad" : ""}">${u.k === "pres" ? presPrazo(m, c).vale : esc(X[1])}</span></div></div>`;
  }
  return { fechada, olha, ultima, cena, fecha };
})();
