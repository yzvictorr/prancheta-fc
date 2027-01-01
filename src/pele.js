window.PELE_BASE="dark";
// pele: o visual novo do jogo. Vale no modo em que ela foi desenhada (PELE_BASE); no outro modo de luz fica o visual antigo.
(function () {
  const H = document.documentElement, B = window.PELE_BASE;
  const liga = () => H.classList.toggle("nova", !B || H.classList.contains("light") === (B === "light"));
  liga(); new MutationObserver(() => { const a = H.classList.contains("nova"), b = !B || H.classList.contains("light") === (B === "light"); if (a !== b) liga(); }).observe(H, { attributes: true, attributeFilter: ["class"] });
  let oc = 0; const pinta = () => { oc = 0; if (H.classList.contains("nova") && window.PINTA_NOVO) try { PINTA_NOVO(document); } catch (e) { console.error("pele", e); } };
  new MutationObserver(() => { if (!oc) { oc = 1; (document.hidden ? setTimeout : requestAnimationFrame)(pinta, 16); } }).observe(document.body, { childList: true, subtree: true }); pinta();
})();
