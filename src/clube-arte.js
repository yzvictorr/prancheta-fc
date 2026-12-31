/* GERADO por tools/traz_estudio.py a partir do Kings. Não edite aqui. */
const CLB = (() => {
const { CLUB_IDS, CLUB_PALS, CREST_ACABS, CREST_BW, CREST_COMBOS, CREST_FONTS, CREST_GR, CREST_ICONS, CREST_ISZ, CREST_LAYS, CREST_MEDS, CREST_MONOS, CREST_ORNS, CREST_PATS, CREST_SHAPES, CREST_TPOS, KIT_FO, KIT_FONTS, KIT_GOLAS, KIT_LA, KIT_NP, KIT_NV, KIT_OM, KIT_PATS, KIT_SPS, KIT_WM, TOR_STYLES, TXT_V, awayKit, claraCor, initials, lerCor, limpaEx, limpaTxt, longeCor, makeId, palCrest, palKit, palKit2, randClub, randCrest, randKit, renomeia, siglaDe, um, validCrest, validKit } = CLB_D;
function starPts(cx, cy, R, r, n) { const a = []; for (let i = 0; i < n * 2; i++) { const g = -Math.PI / 2 + i * Math.PI / n, q = i % 2 ? r : R; a.push((cx + Math.cos(g) * q).toFixed(1) + "," + (cy + Math.sin(g) * q).toFixed(1)); } return a.join(" "); }
const FONT_FAM = { display: "Big Shoulders Display, Arial Narrow, sans-serif", serif: "Georgia, 'Times New Roman', serif", sans: "Arial Black, Arial, sans-serif", script: "'Brush Script MT', 'Segoe Script', cursive" };
const CREST_SHAPE_D = {
  escudo: `<path d="M50 4 L94 16 V58 C94 88 72 106 50 116 C28 106 6 88 6 58 V16 Z"/>`,
  redondo: `<circle cx="50" cy="60" r="46"/>`,
  hexagono: `<polygon points="50,6 94,32 94,88 50,114 6,88 6,32"/>`,
  diamante: `<polygon points="50,4 96,60 50,116 4,60"/>`,
  flamula: `<path d="M8 8 H92 V70 L50 116 L8 70 Z"/>`,
  brasao: `<path d="M10 6 H36 L50 14 L64 6 H90 V60 C90 90 70 106 50 116 C30 106 10 90 10 60 Z"/>`,
  oval: `<ellipse cx="50" cy="60" rx="40" ry="54"/>`,
  quadrado: `<rect x="8" y="10" width="84" height="100" rx="14"/>`,
  classico: `<path d="M8 8 Q50 18 92 8 V62 C92 90 70 106 50 116 C30 106 8 90 8 62 Z"/>`,
  angular: `<polygon points="10,6 90,6 96,40 82,92 50,116 18,92 4,40"/>`,
  coroado: `<path d="M8 22 L22 8 L36 20 L50 4 L64 20 L78 8 L92 22 V62 C92 90 70 106 50 116 C30 106 8 90 8 62 Z"/>`,
  losango: `<path d="M50 6 C60 6 92 48 92 60 C92 72 60 114 50 114 C40 114 8 72 8 60 C8 48 40 6 50 6 Z"/>`,
  pentagono: `<polygon points="50,4 96,40 80,114 20,114 4,40"/>`,
  octogono: `<polygon points="32,6 68,6 94,32 94,88 68,114 32,114 6,88 6,32"/>`,
  gota: `<path d="M50 4 C70 30 92 52 92 76 C92 100 72 116 50 116 C28 116 8 100 8 76 C8 52 30 30 50 4 Z"/>`,
  arco: `<path d="M8 50 C8 24 28 6 50 6 C72 6 92 24 92 50 V112 H8 Z"/>`,
  seta: `<path d="M6 6 H94 V44 L50 116 L6 44 Z"/>`,
  medieval: `<path d="M50 4 C64 14 80 16 94 14 V60 C94 88 72 106 50 116 C28 106 6 88 6 60 V14 C20 16 36 14 50 4 Z"/>`,
  estrela: `<polygon points="${starPts(50, 64, 58, 28, 5)}"/>`,
  triangulo: `<polygon points="4,8 96,8 50,116"/>`,
  coracao: `<path d="M50 114 C20 92 4 70 4 44 C4 22 20 8 36 8 C44 8 48 12 50 18 C52 12 56 8 64 8 C80 8 96 22 96 44 C96 70 80 92 50 114 Z"/>`,
  retro: `<polygon points="18,6 82,6 94,18 94,80 50,116 6,80 6,18"/>`,
  ingles: `<path d="M6 6 H94 V64 C94 92 74 112 50 112 C26 112 6 92 6 64 Z"/>`,
  bandeira: `<path d="M6 6 H94 V114 L50 92 L6 114 Z"/>`,
  pontudo: `<path d="M6 12 L50 4 L94 12 V50 C94 80 74 100 50 116 C26 100 6 80 6 50 Z"/>`,
  selo: `<polygon points="${Array.from({ length: 48 }, (_, i) => { const g = i * Math.PI / 24, q = i % 2 ? 42 : 47; return (50 + Math.cos(g) * q).toFixed(1) + "," + (60 + Math.sin(g) * q).toFixed(1); }).join(" ")}"/>`,
  capsula: `<rect x="14" y="4" width="72" height="112" rx="36"/>`
};
const CREST_PAT_D = (() => {
  const zz = (y, h) => { const t = [], b = []; for (let i = 0; i <= 8; i++) { const x = i * 12.5, d = i % 2 ? -9 : 0; t.push(x + "," + (y + d)); b.unshift(x + "," + (y + d + h)); } return `<polygon points="${t.concat(b).join(" ")}"/>`; };
  return {
    liso: "",
    listras: [10, 30, 50, 70, 90].map(x => `<rect x="${x - 5}" y="0" width="10" height="120"/>`).join(""),
    diagonal: `<polygon points="0,30 30,0 100,70 100,100 70,120"/>`,
    metade: `<rect x="50" y="0" width="50" height="120"/>`,
    faixa: `<rect x="0" y="46" width="100" height="26"/>`,
    xadrez: Array.from({ length: 30 }, (_, k) => { const x = k % 5, y = Math.floor(k / 5); return (x + y) % 2 ? `<rect x="${x * 20}" y="${y * 20}" width="20" height="20"/>` : ""; }).join(""),
    horizontais: [14, 38, 62, 86, 110].map(y => `<rect x="0" y="${y - 6}" width="100" height="12"/>`).join(""),
    cruz: `<rect x="40" y="0" width="20" height="120"/><rect x="0" y="40" width="100" height="20"/>`,
    chevron: `<polygon points="0,30 50,70 100,30 100,52 50,92 0,52"/>`,
    quartos: `<rect x="50" y="0" width="50" height="60"/><rect x="0" y="60" width="50" height="60"/>`,
    aro: `<circle cx="50" cy="60" r="34" fill="none" stroke="currentColor" stroke-width="8"/>`,
    diagonal2: `<polygon points="0,10 10,0 100,90 100,100 90,110 0,20"/><polygon points="0,50 10,40 100,130 100,140 90,150 0,60" transform="translate(0 -12)"/>`,
    triangulo: `<polygon points="0,120 50,40 100,120"/>`,
    pontos: Array.from({ length: 64 }, (_, k) => { const r = Math.floor(k / 8), c = k % 8; return `<circle cx="${c * 15 + (r % 2 ? 7.5 : 0) - 2}" cy="${r * 15 + 6}" r="3.6"/>`; }).join(""),
    ondas: [18, 48, 78, 108].map(y => `<path d="M0 ${y} C17 ${y - 9} 33 ${y - 9} 50 ${y} S83 ${y + 9} 100 ${y} V${y + 11} C83 ${y + 20} 67 ${y + 20} 50 ${y + 11} S17 ${y + 2} 0 ${y + 11} Z"/>`).join(""),
    raios: Array.from({ length: 12 }, (_, k) => { const a1 = k * 30 * Math.PI / 180, a2 = (k * 30 + 15) * Math.PI / 180; return `<polygon points="50,60 ${(50 + Math.cos(a1) * 130).toFixed(1)},${(60 + Math.sin(a1) * 130).toFixed(1)} ${(50 + Math.cos(a2) * 130).toFixed(1)},${(60 + Math.sin(a2) * 130).toFixed(1)}"/>`; }).join(""),
    losangos: Array.from({ length: 20 }, (_, k) => { const r = Math.floor(k / 4), c = k % 4; return (r + c) % 2 ? "" : `<polygon points="${c * 25 + 12.5},${r * 30} ${c * 25 + 25},${r * 30 + 15} ${c * 25 + 12.5},${r * 30 + 30} ${c * 25},${r * 30 + 15}"/>`; }).join(""),
    faixav: `<rect x="36" y="0" width="28" height="120"/>`,
    xis: `<polygon points="0,0 14,0 100,106 100,120 86,120 0,14"/><polygon points="100,0 100,14 14,120 0,120 0,106 86,0"/>`,
    moldura: "MOLDURA",
    metadeh: `<rect x="0" y="60" width="100" height="60"/>`,
    canto: `<polygon points="0,0 62,0 0,62"/>`,
    zigzag: zz(56, 16),
    tracos: Array.from({ length: 16 }, (_, k) => { const x = -120 + k * 14; return `<polygon points="${x},0 ${x + 5},0 ${x + 125},120 ${x + 120},120"/>`; }).join(""),
    estrelas: [[20, 22], [78, 28], [30, 94], [74, 90], [50, 12], [14, 62], [86, 62], [50, 106]].map(([x, y]) => `<polygon points="${starPts(x, y, 6, 2.6, 5)}"/>`).join(""),
    grade: [14, 28, 42, 56, 70, 84].map(x => `<rect x="${x - 1}" y="0" width="2" height="120"/>`).join("") + [15, 30, 45, 60, 75, 90, 105].map(y => `<rect x="0" y="${y - 1}" width="100" height="2"/>`).join(""),
    meialua: `<circle cx="50" cy="124" r="50"/>`,
    faixas2: `<rect x="0" y="36" width="100" height="11"/><rect x="0" y="72" width="100" height="11"/>`,
    finas: [6, 16, 26, 36, 46, 56, 66, 76, 86, 96].map(x => `<rect x="${x - 1.5}" y="0" width="3" height="120"/>`).join(""),
    diagonalinv: `<polygon points="100,30 70,0 0,70 0,100 30,120"/>`,
    topo: `<rect x="0" y="0" width="100" height="36"/>`,
    base: `<rect x="0" y="84" width="100" height="36"/>`,
    terco: `<rect x="66" y="0" width="34" height="120"/>`
  };
})();
function crestIcons(c1) {
  return {
    coroa: `<path d="M34 64 L36 48 L43 55 L50 44 L57 55 L64 48 L66 64 Z"/><rect x="34" y="65" width="32" height="4" rx="1"/>`,
    raio: `<polygon points="54,40 40,62 50,62 46,80 60,56 50,56"/>`,
    estrela: `<polygon points="50,40 55,54 70,54 58,63 62,77 50,68 38,77 42,63 30,54 45,54"/>`,
    bola: `<circle cx="50" cy="60" r="18.5" fill="none" stroke-width="2.6"/><polygon points="50.0,52.8 56.8,57.8 54.2,65.8 45.8,65.8 43.2,57.8" stroke-width=".6"/><path d="M50.0,53.5 L50.0,47.0" stroke-width="2.4"/><polygon points="50.0,47.4 44.5,45.0 50.0,41.5 55.5,45.0" stroke-width=".6"/><path d="M56.2,58.0 L62.4,56.0" stroke-width="2.4"/><polygon points="62.0,56.1 62.6,50.1 67.6,54.3 66.0,60.6" stroke-width=".6"/><path d="M53.8,65.3 L57.6,70.5" stroke-width="2.4"/><polygon points="57.4,70.2 63.3,68.9 60.9,75.0 54.4,75.4" stroke-width=".6"/><path d="M46.2,65.3 L42.4,70.5" stroke-width="2.4"/><polygon points="42.6,70.2 45.6,75.4 39.1,75.0 36.7,68.9" stroke-width=".6"/><path d="M43.8,58.0 L37.6,56.0" stroke-width="2.4"/><polygon points="38.0,56.1 34.0,60.6 32.4,54.3 37.4,50.1" stroke-width=".6"/>`,
    chama: `<path d="M50 40 C58 50 66 56 62 68 C60 75 54 80 50 80 C44 80 38 74 38 66 C38 58 44 56 46 48 C48 54 50 56 52 56 C54 52 52 46 50 40 Z"/>`,
    olho: `<path d="M30 60 C40 46 60 46 70 60 C60 74 40 74 30 60 Z" fill="none" stroke-width="3"/><circle cx="50" cy="60" r="7"/>`,
    leao: `<circle cx="50" cy="66" r="9"/><circle cx="38" cy="54" r="5"/><circle cx="46" cy="47" r="5"/><circle cx="55" cy="47" r="5"/><circle cx="63" cy="54" r="5"/>`,
    foguete: `<path d="M50 38 C58 46 60 58 58 70 H42 C40 58 42 46 50 38 Z"/><polygon points="42,66 34,76 42,74"/><polygon points="58,66 66,76 58,74"/><circle cx="50" cy="54" r="4" fill="${c1}" stroke="none"/>`,
    trofeu: `<path d="M40 44 H60 V56 C60 64 55 68 50 68 C45 68 40 64 40 56 Z"/><path d="M40 47 H34 C34 55 38 58 41 58" fill="none" stroke-width="3"/><path d="M60 47 H66 C66 55 62 58 59 58" fill="none" stroke-width="3"/><rect x="47" y="67" width="6" height="7"/><rect x="41" y="74" width="18" height="4" rx="1"/>`,
    ancora: `<circle cx="50" cy="44" r="4" fill="none" stroke-width="3"/><rect x="48" y="47" width="4" height="30"/><rect x="40" y="53" width="20" height="3"/><path d="M36 64 C38 76 62 76 64 64" fill="none" stroke-width="4"/>`,
    espadas: `<path d="M38 42 L62 76 M62 42 L38 76" stroke-width="5" fill="none"/><path d="M34 70 L44 80 M66 70 L56 80" stroke-width="4" fill="none"/>`,
    coracao: `<path d="M50 78 C40 70 32 62 32 54 C32 47 37 43 42 43 C46 43 49 46 50 49 C51 46 54 43 58 43 C63 43 68 47 68 54 C68 62 60 70 50 78 Z"/>`,
    lua: `<path d="M56 42 C44 44 38 54 40 64 C42 74 52 80 62 76 C52 74 46 66 47 58 C48 50 52 45 56 42 Z"/>`,
    sol: `<circle cx="50" cy="60" r="8"/>${Array.from({ length: 8 }, (_, k) => `<rect x="48.5" y="40" width="3" height="8" rx="1.5" transform="rotate(${k * 45} 50 60)"/>`).join("")}`,
    montanha: `<polygon points="32,74 44,52 50,61 57,48 70,74"/><polygon points="54,53 57,48 60,53" fill="${c1}" stroke="none"/>`,
    onda: `<path d="M32 58 C38 50 44 50 50 58 C56 66 62 66 68 58" fill="none" stroke-width="4"/><path d="M32 68 C38 60 44 60 50 68 C56 76 62 76 68 68" fill="none" stroke-width="4"/>`,
    gema: `<polygon points="40,48 60,48 68,58 50,78 32,58"/><polyline points="32,58 68,58" fill="none" stroke="${c1}" stroke-width="2"/>`,
    asas: `<path d="M50 62 C42 52 34 48 28 50 C32 54 34 58 38 60 C34 60 31 62 30 64 C36 66 44 66 50 62 Z"/><path d="M50 62 C58 52 66 48 72 50 C68 54 66 58 62 60 C66 60 69 62 70 64 C64 66 56 66 50 62 Z"/>`,
    caveira: `<path d="M50 42 C40 42 34 49 34 57 C34 63 37 66 40 68 V74 H60 V68 C63 66 66 63 66 57 C66 49 60 42 50 42 Z"/><circle cx="44" cy="58" r="4" fill="${c1}" stroke="none"/><circle cx="56" cy="58" r="4" fill="${c1}" stroke="none"/>`,
    touro: `<path d="M40 52 C40 64 44 74 50 74 C56 74 60 64 60 52 Z"/><path d="M40 54 C34 52 30 46 30 40 C34 46 38 48 42 48" fill="none" stroke-width="3"/><path d="M60 54 C66 52 70 46 70 40 C66 46 62 48 58 48" fill="none" stroke-width="3"/>`,
    trevo: `<circle cx="50" cy="50" r="8"/><circle cx="41" cy="62" r="8"/><circle cx="59" cy="62" r="8"/><rect x="48.5" y="62" width="3" height="18" rx="1"/>`,
    flor: `${Array.from({ length: 5 }, (_, k) => { const g = (-90 + k * 72) * Math.PI / 180; return `<circle cx="${(50 + Math.cos(g) * 10).toFixed(1)}" cy="${(60 + Math.sin(g) * 10).toFixed(1)}" r="7.5"/>`; }).join("")}<circle cx="50" cy="60" r="5" fill="${c1}" stroke="none"/>`,
    arvore: `<polygon points="50,38 64,56 56,56 68,70 32,70 44,56 36,56"/><rect x="46" y="70" width="8" height="10"/>`,
    castelo: `<path d="M32 80 V44 H37 V49 H42 V44 H47 V49 H53 V44 H58 V49 H63 V44 H68 V80 H56 V68 C56 63 44 63 44 68 V80 Z"/>`,
    torre: `<path d="M42 80 V46 H39 V38 H44 V42 H48 V38 H52 V42 H56 V38 H61 V46 H58 V80 Z"/><rect x="47" y="52" width="6" height="9" rx="3" fill="${c1}" stroke="none"/>`,
    martelo: `<rect x="34" y="42" width="32" height="12" rx="2"/><rect x="47" y="54" width="6" height="26" rx="2"/>`,
    tridente: `<rect x="48.5" y="46" width="3" height="34"/><path d="M38 42 V52 C38 59 62 59 62 52 V42" fill="none" stroke-width="3"/><polygon points="50,34 46.5,44 53.5,44"/><polygon points="38,36 35,44 41,44"/><polygon points="62,36 59,44 65,44"/>`,
    flecha: `<polygon points="50,38 65,55 55,55 55,80 45,80 45,55 35,55"/>`,
    alvo: `<circle cx="50" cy="60" r="18" fill="none" stroke-width="3.5"/><circle cx="50" cy="60" r="10" fill="none" stroke-width="3.5"/><circle cx="50" cy="60" r="3.5"/>`,
    chave: `<circle cx="50" cy="46" r="7" fill="none" stroke-width="4"/><rect x="48" y="52" width="4" height="28"/><rect x="52" y="70" width="7" height="3.5"/><rect x="52" y="76" width="5" height="3.5"/>`,
    cometa: `<circle cx="58" cy="52" r="8"/><path d="M52 57 L30 80 L44 62 L30 70 L50 51 Z"/>`,
    planeta: `<circle cx="50" cy="60" r="11"/><ellipse cx="50" cy="60" rx="22" ry="7" fill="none" stroke-width="3" transform="rotate(-20 50 60)"/>`,
    ouros: `<polygon points="50,38 66,60 50,82 34,60"/>`,
    paus: `<circle cx="50" cy="48" r="8"/><circle cx="40" cy="62" r="8"/><circle cx="60" cy="62" r="8"/><polygon points="50,58 44,80 56,80"/>`,
    naipe: `<path d="M50 38 C58 50 68 54 68 64 C68 71 61 74 55 70 L58 80 H42 L45 70 C39 74 32 71 32 64 C32 54 42 50 50 38 Z"/>`,
    infinito: `<path d="M50 60 C44 50 32 50 32 60 C32 70 44 70 50 60 C56 50 68 50 68 60 C68 70 56 70 50 60 Z" fill="none" stroke-width="4"/>`,
    passaro: `<path d="M28 52 C38 48 44 52 50 60 C56 52 62 48 72 52 C62 54 56 58 52 68 H48 C44 58 38 54 28 52 Z"/>`,
    peixe: `<ellipse cx="46" cy="60" rx="14" ry="9"/><polygon points="58,60 70,49 70,71"/><circle cx="40" cy="58" r="2" fill="${c1}" stroke="none"/>`,
    folha: `<path d="M34 78 C34 54 48 40 68 40 C68 64 56 78 34 78 Z"/><path d="M37 75 L60 48" fill="none" stroke="${c1}" stroke-width="2"/>`,
    pena: `<path d="M66 38 C46 42 34 58 38 78 L42 74 C44 62 52 50 66 38 Z"/><path d="M38 78 L34 82" fill="none" stroke-width="2.5"/>`,
    viking: `<path d="M36 64 C36 52 42 46 50 46 C58 46 64 52 64 64 Z"/><rect x="34" y="64" width="32" height="5" rx="2"/><path d="M37 56 C30 52 28 44 30 38 C33 46 36 48 40 50 Z"/><path d="M63 56 C70 52 72 44 70 38 C67 46 64 48 60 50 Z"/>`,
    dado: `<rect x="34" y="44" width="32" height="32" rx="6"/>${[[42, 52], [58, 52], [50, 60], [42, 68], [58, 68]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="${c1}" stroke="none"/>`).join("")}`,
    gol: `<path d="M30 78 V46 H70 V78" fill="none" stroke-width="4"/>${[38, 46, 54, 62].map(x => `<line x1="${x}" y1="46" x2="${x}" y2="78" stroke-width="1.2"/>`).join("")}${[54, 62, 70].map(y => `<line x1="30" y1="${y}" x2="70" y2="${y}" stroke-width="1.2"/>`).join("")}`,
    campo: `<rect x="30" y="42" width="40" height="36" rx="2" fill="none" stroke-width="3"/><line x1="30" y1="60" x2="70" y2="60" stroke-width="2.5"/><circle cx="50" cy="60" r="7" fill="none" stroke-width="2.5"/>`,
    medalha: `<polygon points="41,38 47,38 51,48 49,52 45,52"/><polygon points="59,38 53,38 49,48 51,52 55,52"/><circle cx="50" cy="65" r="13"/><polygon points="${starPts(50, 65, 7, 3, 5)}" fill="${c1}" stroke="none"/>`,
    cruz: `<polygon points="43,40 57,40 54,54 68,51 68,65 54,62 57,80 43,80 46,62 32,65 32,51 46,54"/>`,
    floco: `${[0, 60, 120].map(r => `<rect x="48.3" y="40" width="3.4" height="40" rx="1.5" transform="rotate(${r} 50 60)"/>`).join("")}<circle cx="50" cy="60" r="5"/>`,
    nota: `<ellipse cx="44" cy="74" rx="7" ry="5" transform="rotate(-20 44 74)"/><rect x="49" y="40" width="3.5" height="34"/><path d="M52.5 40 C60 44 64 48 62 57 C60 51 56 49 52.5 49 Z"/>`,
    lobo: `<polygon points="34,40 44,52 56,52 66,40 64,62 50,80 36,62"/><polygon points="42,62 47,57 47,64" fill="${c1}" stroke="none"/><polygon points="58,62 53,57 53,64" fill="${c1}" stroke="none"/>`,
    aguia: `<path d="M50 58 C40 46 28 42 22 44 C28 48 30 52 34 54 C28 54 26 58 26 60 C32 60 36 60 40 62 C36 64 34 66 34 68 C40 68 46 66 50 64 Z"/><path d="M50 58 C40 46 28 42 22 44 C28 48 30 52 34 54 C28 54 26 58 26 60 C32 60 36 60 40 62 C36 64 34 66 34 68 C40 68 46 66 50 64 Z" transform="translate(100 0) scale(-1 1)"/><circle cx="50" cy="50" r="5.5"/><polygon points="45,62 55,62 50,78"/>`,
    cobra: `<path d="M60 42 C44 40 38 50 48 56 C58 62 56 74 40 76" fill="none" stroke-width="5" stroke-linecap="round"/><circle cx="62" cy="42" r="5.5"/>`,
    raio2: `<polygon points="46,40 34,60 42,60 38,80 50,56 42,56"/><polygon points="62,40 50,60 58,60 54,80 66,56 58,56"/>`,
    piramide: `<polygon points="50,40 72,78 28,78"/><polyline points="50,40 56,78" fill="none" stroke="${c1}" stroke-width="2"/>`,
    letra: "LETRA",
    nenhum: ""
  };
}
const CREST_ISZ_V = { p: 0.8, m: 1, g: 1.3, xg: 1.6 };
function gradDef(id, type, a, b) {
  if (!type || type === "nenhum" || !b) return "";
  if (type === "radial") return `<radialGradient id="${id}" cx="50%" cy="45%" r="65%"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`;
  const v = { vertical: 'x1="0" y1="0" x2="0" y2="1"', horizontal: 'x1="0" y1="0" x2="1" y2="0"', diagonal: 'x1="0" y1="0" x2="1" y2="1"' }[type];
  return `<linearGradient id="${id}" ${v}><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
}
function ribbonSVG(ry, w, fill, label, color, fam, fs) {
  const x1 = 50 - w, x2 = 50 + w;
  return `<g stroke="rgba(0,0,0,.4)" stroke-width="1" stroke-linejoin="round"><polygon points="${x1 - 9},${ry + 4} ${x1 + 2},${ry + 4} ${x1 + 2},${ry + 16} ${x1 - 9},${ry + 16} ${x1 - 5},${ry + 10}" fill="${fill}"/><polygon points="${x2 + 9},${ry + 4} ${x2 - 2},${ry + 4} ${x2 - 2},${ry + 16} ${x2 + 9},${ry + 16} ${x2 + 5},${ry + 10}" fill="${fill}"/><polygon points="${x1 + 2},${ry + 12} ${x1 + 6},${ry + 16} ${x1 + 2},${ry + 16}" fill="rgba(0,0,0,.45)"/><polygon points="${x2 - 2},${ry + 12} ${x2 - 6},${ry + 16} ${x2 - 2},${ry + 16}" fill="rgba(0,0,0,.45)"/><rect x="${x1 + 2}" y="${ry}" width="${2 * w - 4}" height="12" rx="1" fill="${fill}"/></g><text x="50" y="${ry + 9.6}" text-anchor="middle" font-family="${fam}" font-weight="900" font-size="${fs || 10.5}" letter-spacing=".6" fill="${color}">${esc(label)}</text>`;
}
const KIT_PAT_D = {
  liso: "", listras: [34, 46, 58, 70].map(x => `<rect x="${x - 4}" y="0" width="8" height="100"/>`).join(""),
  horizontais: [24, 44, 64, 84].map(y => `<rect x="0" y="${y - 5}" width="100" height="10"/>`).join(""),
  faixa: `<polygon points="20,10 36,10 84,92 68,92"/>`, metade: `<rect x="50" y="0" width="50" height="100"/>`,
  xadrez: Array.from({ length: 50 }, (_, q) => { const x = q % 10, y = Math.floor(q / 10); return (x + y) % 2 ? `<rect x="${x * 10}" y="${y * 20}" width="10" height="20"/>` : ""; }).join(""),
  gola: `<path d="M40 4 C45 14 55 14 60 4 L58 12 C54 18 46 18 42 12 Z"/><rect x="0" y="86" width="100" height="6"/><rect x="8" y="22" width="12" height="4" transform="rotate(30 14 24)"/><rect x="80" y="22" width="12" height="4" transform="rotate(-30 86 24)"/>`,
  centro: `<rect x="42" y="0" width="16" height="100"/>`,
  ombros: `<rect x="0" y="0" width="100" height="22"/>`,
  v: `<polygon points="20,20 50,52 80,20 80,32 50,64 20,32"/>`,
  finas: [30, 38, 46, 54, 62, 70].map(x => `<rect x="${x - 1.2}" y="0" width="2.4" height="100"/>`).join(""),
  degrade: Array.from({ length: 10 }, (_, q) => `<rect x="0" y="${40 + q * 6}" width="100" height="6.2" opacity="${(q + 1) / 10}"/>`).join(""),
  laterais: `<rect x="28" y="0" width="9" height="100"/><rect x="63" y="0" width="9" height="100"/>`,
  peito: `<rect x="0" y="34" width="100" height="16"/>`,
  bicolor: `<polygon points="100,0 100,100 0,100"/>`,
  chevron: `<polygon points="20,26 50,46 80,26 80,38 50,58 20,38"/><polygon points="20,46 50,66 80,46 80,54 50,74 20,54"/>`,
  quadros: Array.from({ length: 12 }, (_, q) => { const x = q % 4, y = Math.floor(q / 4); return (x + y) % 2 ? `<rect x="${x * 25}" y="${y * 33}" width="25" height="33"/>` : ""; }).join(""),
  mangas: `<polygon points="0,0 30,8 30,40 0,40"/><polygon points="100,0 70,8 70,40 100,40"/>`,
  pontos: Array.from({ length: 100 }, (_, q) => { const r = Math.floor(q / 10), c = q % 10; return `<circle cx="${c * 10 + (r % 2 ? 5 : 0)}" cy="${r * 10 + 4}" r="2.4"/>`; }).join(""),
  zigzag: (() => { const t = [], b = []; for (let i = 0; i <= 10; i++) { const x = i * 10, d = i % 2 ? -7 : 0; t.push(x + "," + (44 + d)); b.unshift(x + "," + (56 + d)); } return `<polygon points="${t.concat(b).join(" ")}"/>`; })(),
  ondas: [26, 50, 74].map(y => `<path d="M0 ${y} C17 ${y - 7} 33 ${y - 7} 50 ${y} S83 ${y + 7} 100 ${y} V${y + 8} C83 ${y + 15} 67 ${y + 15} 50 ${y + 8} S17 ${y + 1} 0 ${y + 8} Z"/>`).join(""),
  faixadupla: `<polygon points="16,10 28,10 76,92 64,92"/><polygon points="34,10 46,10 94,92 82,92"/>`,
  xis: `<polygon points="20,10 34,10 84,92 70,92"/><polygon points="80,10 66,10 16,92 30,92"/>`,
  faixabaixo: `<rect x="0" y="70" width="100" height="22"/>`,
  colete: `<rect x="0" y="30" width="37" height="70"/><rect x="63" y="30" width="37" height="70"/>`,
  listrasgrossas: `<rect x="28" y="0" width="15" height="100"/><rect x="57" y="0" width="15" height="100"/>`,
  horizfinas: Array.from({ length: 12 }, (_, q) => `<rect x="0" y="${q * 8 + 3}" width="100" height="2.2"/>`).join(""),
  estrela: `<polygon points="${starPts(60, 24, 7.5, 3.2, 5)}"/>`,
  diagonalinv: `<polygon points="80,10 64,10 16,92 32,92"/>`,
  metadeh: `<rect x="0" y="52" width="100" height="48"/>`,
  quadriculado: Array.from({ length: 289 }, (_, q) => { const x = q % 17, y = Math.floor(q / 17); return (x + y) % 2 ? `<rect x="${x * 6}" y="${y * 6}" width="6" height="6"/>` : ""; }).join(""),
  camuflado: [[34, 24, 10, 6, 20], [60, 40, 12, 7, -30], [40, 62, 11, 6, 40], [66, 78, 10, 6, 10], [30, 84, 8, 5, -20], [54, 16, 8, 5, 60], [72, 58, 7, 5, 0]].map(([x, y, a, b, r]) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" transform="rotate(${r} ${x} ${y})"/>`).join(""),
  tracos: Array.from({ length: 14 }, (_, q) => { const x = -100 + q * 14; return `<polygon points="${x},0 ${x + 4},0 ${x + 104},100 ${x + 100},100"/>`; }).join(""),
  cruz: `<rect x="44" y="0" width="12" height="100"/><rect x="0" y="34" width="100" height="12"/>`,
  grade: [36, 50, 64].map(x => `<rect x="${x - 0.9}" y="0" width="1.8" height="100"/>`).join("") + [30, 50, 70].map(y => `<rect x="0" y="${y - 0.9}" width="100" height="1.8"/>`).join("")
};
/* ===== mascotes desenhados em meia face (o outro lado é espelhado) =====
   cada peça é [papel, pontos]; x vai de 0 (centro) para a direita, y de 0 a 100.
   papéis: B base · S sombra · L luz · D escuro · E olho/destaque · W marfim (dentes, chifres) · 2 segunda cor
   "o" são as peças que formam a silhueta (recebem o contorno grosso) */
const MASC_ART = {
  lobo: { o: ["0,20 8,16 14,20 31,0 35,20 37,34 47,48 38,51 42,62 32,65 26,76 14,89 0,98"], p: [
    ["S", "28,9 31,22 23,25"], ["S", "37,34 47,48 38,51 42,62 32,65 26,76 14,89 8,92 15,78 25,62 29,46"], ["L", "0,24 6,22 11,38 5,54 0,56"], ["L", "14,24 26,30 12,40 9,28"],
    ["D", "5,44 27,33 30,41 22,50 12,53"], ["E", "11,49 25,41 21,48 13,51"], ["L", "0,56 7,58 16,72 10,84 0,88"], ["D", "0,63 9,62 6,71 0,75"], ["D", "0,80 9,76 14,78 6,87 0,89"], ["W", "8,77 12,77 9,83"]] },
  raposa: { o: ["0,26 10,20 32,0 38,18 36,36 44,50 32,66 18,82 0,99"], p: [
    ["D", "31,3 37,17 34,24 25,12"], ["W", "44,50 32,66 18,82 0,99 0,90 10,72 20,58 32,52"], ["S", "24,24 36,36 44,50 32,52 28,40"], ["L", "0,30 7,26 10,42 5,56 0,58"], ["D", "7,46 27,38 26,46 14,53"], ["E", "13,48 24,43 21,48 15,51"], ["D", "0,82 8,80 6,88 0,93"]] },
  pantera: { o: ["0,17 12,14 22,3 35,5 40,20 41,42 37,58 28,74 16,88 0,95"], p: [
    ["S", "24,9 34,11 35,24 25,19"], ["S", "41,42 37,58 28,74 16,88 0,95 0,90 14,82 25,66 31,48 36,30"], ["L", "0,22 5,21 9,36 4,50 0,51"], ["L", "14,20 24,26 12,34 9,24"],
    ["D", "5,42 29,31 32,38 22,47 11,49"], ["E", "10,45 27,37 21,44 13,47"], ["L", "0,51 8,50 20,58 19,68 8,64 0,66"], ["D", "0,53 9,53 6,60 0,62"], ["D", "0,66 8,65 18,69 17,80 8,88 0,89"], ["W", "9,66 15,68 11,79"], ["W", "7,87 11,84 8,77"], ["E", "0,76 5,77 6,84 0,87"]] },
  tigre: { o: ["0,15 12,13 22,2 35,4 40,20 46,38 40,48 44,60 32,72 18,88 0,96"], p: [
    ["D", "24,8 34,10 35,22 25,18"], ["W", "30,46 40,48 44,60 32,72 18,88 0,96 0,86 14,76 24,60"], ["L", "0,34 6,34 8,50 0,52"], ["D", "0,14 4,14 3,28 0,31"], ["D", "7,14 13,14 8,26"], ["D", "15,20 30,20 16,26"], ["D", "41,28 45,38 30,34"], ["D", "44,50 31,48 41,55"], ["D", "40,65 27,62 34,70"],
    ["D", "6,42 28,32 30,40 21,48 11,49"], ["E", "11,45 26,37 20,44 13,47"], ["W", "0,54 9,53 19,60 18,69 8,66 0,67"], ["S", "0,52 9,51 6,60 0,63"], ["D", "0,67 8,66 17,70 15,82 7,89 0,90"], ["W", "8,67 14,69 10,79"], ["W", "6,88 10,85 7,79"]] },
  leao: { o: ["0,0 9,7 18,1 23,10 35,7 35,19 47,21 42,32 50,42 42,48 47,60 38,64 39,77 28,77 25,89 14,87 0,100"], p: [
    ["S", "0,0 9,7 18,1 23,10 35,7 35,19 47,21 42,32 50,42 42,48 47,60 38,64 39,77 28,77 25,89 14,87 0,100"], ["2", "0,8 8,14 17,9 21,18 32,16 32,26 40,29 36,38 41,46 34,52 37,62 30,66 28,76 18,78 0,92"], ["B", "0,20 11,22 19,17 27,22 28,36 27,52 22,66 12,76 0,82"], ["L", "0,24 5,24 8,40 5,54 0,55"],
    ["D", "5,42 25,33 26,41 18,48 10,48"], ["E", "10,45 23,38 17,44 12,46"], ["L", "0,54 8,53 17,61 14,70 7,67 0,68"], ["D", "0,54 9,53 5,61 0,63"], ["D", "0,68 7,67 14,70 11,79 0,83"], ["W", "7,68 12,70 9,77"], ["S", "28,36 27,52 22,66 12,76 0,82 0,90 14,82 26,68 32,52"]] },
  urso: { o: ["0,14 14,12 20,3 32,1 41,9 40,22 42,40 40,60 30,78 16,90 0,95"], p: [
    ["S", "24,8 32,6 36,13 33,21 26,17"], ["S", "42,40 40,60 30,78 16,90 0,95 0,90 12,84 24,72 32,54 34,36"], ["L", "0,20 8,20 10,34 0,38"], ["D", "7,42 26,36 28,43 20,49 11,49"], ["E", "13,44 23,41 19,46 14,47"], ["L", "0,48 9,49 19,58 18,72 8,76 0,76"], ["D", "0,52 10,52 8,61 0,65"], ["D", "0,70 14,68 17,73 12,84 0,87"], ["W", "8,70 13,70 10,78"], ["W", "3,86 8,84 5,79"]] },
  gorila: { o: ["0,2 14,4 26,14 34,28 44,36 42,52 38,62 36,80 22,94 0,99"], p: [
    ["S", "34,28 44,36 42,52 38,62 36,80 22,94 0,99 0,93 18,86 28,70 30,46"], ["L", "0,8 8,10 14,24 0,28"], ["2", "0,34 14,30 28,36 28,50 24,62 26,76 14,87 0,90"], ["D", "0,34 14,30 29,35 27,44 14,46 5,42 0,42"], ["E", "9,42 21,39 19,45 11,46"], ["S", "0,46 6,48 12,58 8,62 0,60"], ["D", "3,56 9,55 8,60 4,60"], ["D", "0,69 16,67 21,73 14,81 0,83"], ["W", "0,70 6,70 6,74 0,74"], ["W", "9,69 14,69 11,78"]] },
  touro: { o: ["0,20 12,18 22,24 34,20 42,10 42,0 50,12 49,26 40,36 30,38 28,54 22,72 20,86 10,95 0,96"], p: [
    ["W", "24,25 34,20 42,10 42,0 50,12 49,26 40,36 29,37"], ["S", "40,36 49,26 50,12 47,24 38,31 28,33 29,37"], ["S", "30,40 28,54 22,72 20,86 10,95 0,96 0,90 10,84 14,70 22,54 24,40"], ["L", "0,24 7,23 10,38 5,56 0,58"], ["D", "7,46 24,40 23,48 13,54"], ["E", "11,48 21,44 18,49 13,51"], ["L", "0,66 10,66 17,76 14,88 6,92 0,92"], ["D", "5,74 13,73 11,81 6,81"], ["E", "0,83 7,84 8,92 4,97 0,98 0,94 3,93 4,88 0,88"]] },
  javali: { o: ["0,8 6,0 11,10 19,5 23,15 37,8 40,24 36,36 41,50 34,62 26,78 14,90 0,94"], p: [
    ["S", "28,14 36,13 36,24 30,24"], ["S", "0,8 6,0 11,10 19,5 23,15 14,18 0,16"], ["S", "36,36 41,50 34,62 26,78 14,90 0,94 0,89 12,82 22,66 28,48"], ["L", "0,20 8,22 9,38 0,46"], ["D", "7,42 27,34 27,42 16,49"], ["E", "12,44 24,38 20,44 14,46"], ["L", "0,58 13,58 17,68 12,77 0,78"], ["D", "4,64 11,63 10,72 5,72"], ["D", "0,80 12,78 20,72 18,82 8,89 0,90"], ["W", "14,80 20,78 30,56 32,68 26,80 18,87"]] },
  aguia: { o: ["0,8 10,8 22,16 30,30 32,44 24,58 27,70 20,68 20,82 13,78 10,92 0,98"], p: [
    ["W", "0,8 10,8 22,16 30,30 32,44 24,58 27,70 20,68 20,82 13,78 10,92 0,98 0,60 8,48 8,24 0,20"], ["S", "32,44 24,58 27,70 20,68 20,82 13,78 10,92 0,98 0,90 8,80 12,68 18,56 26,42"], ["D", "3,32 26,24 29,32 18,41 7,43"], ["E", "9,38 23,30 18,37 11,40"], ["2", "0,38 7,42 12,52 10,64 5,74 0,82"], ["S", "0,58 10,56 9,66 5,74 0,82"], ["D", "3,50 8,52 6,55 3,54"], ["B", "0,8 6,8 5,26 0,30"]] },
  coruja: { o: ["0,20 14,16 34,0 36,20 42,38 42,58 34,78 18,92 0,98"], p: [
    ["S", "42,38 42,58 34,78 18,92 0,98 0,88 16,80 30,64 34,46"], ["L", "0,24 12,20 32,6 28,20 10,30 0,44"], ["2", "3,40 12,30 28,30 34,42 30,56 18,62 6,56"], ["D", "10,38 18,34 26,38 27,48 19,54 10,49"], ["E", "13,40 18,37 23,40 24,47 18,51 13,47"], ["D", "17,41 20,41 20,47 17,47"], ["W", "0,48 6,56 4,66 0,74"], ["L", "0,78 6,74 6,82 0,88"], ["L", "10,72 17,67 16,76 10,81"]] },
  tubarao: { o: ["0,0 10,16 22,30 40,44 34,50 34,66 26,82 14,92 0,96"], p: [
    ["S", "22,30 40,44 34,50 34,66 26,82 14,92 0,96 0,92 14,84 26,68 28,48"], ["L", "0,4 5,16 6,34 0,40"], ["D", "10,34 25,38 22,43 12,41"], ["E", "13,36 22,39 19,41 14,40"], ["W", "0,44 14,46 26,56 27,66 18,84 0,92"], ["D", "0,52 12,53 21,60 21,69 13,81 0,86"], ["W", "0,52 5,52 2,61"], ["W", "5,52 11,53 8,62"], ["W", "11,53 17,57 13,64"], ["W", "17,57 21,61 17,66"], ["W", "0,86 5,84 2,76"], ["W", "5,84 11,82 8,74"], ["W", "11,82 16,76 11,71"], ["S", "31,56 33,57 31,66 29,66"]] },
  dragao: { o: ["0,12 6,16 10,6 16,16 30,8 44,0 42,16 34,28 46,34 36,44 42,56 32,60 28,74 18,84 12,96 0,100"], p: [
    ["W", "18,18 30,9 44,0 42,16 32,28 24,28"], ["S", "46,34 36,44 42,56 32,60 28,74 18,84 12,96 0,100 0,92 10,82 20,66 28,48 30,34"], ["L", "0,16 5,20 8,34 4,48 0,50"], ["D", "4,42 26,32 30,38 20,47 9,48"], ["E", "9,44 25,36 19,43 12,45"], ["L", "0,54 8,54 18,62 16,70 0,68"], ["D", "5,58 11,60 8,63"], ["D", "0,70 14,72 20,68 18,82 8,92 0,93"], ["W", "4,71 9,72 6,80"], ["W", "12,72 17,71 14,82"], ["W", "2,92 7,90 4,83"]] },
  cobra: { o: ["0,0 12,3 26,14 38,32 40,48 32,64 20,74 18,88 24,100 0,100"], p: [
    ["S", "26,14 38,32 40,48 32,64 20,74 18,88 24,100 10,100 10,76 22,62 28,46 24,28"], ["2", "26,28 32,40 30,52 24,58 24,44"], ["B", "0,8 12,12 20,26 20,42 12,56 0,62"], ["L", "0,10 6,12 8,28 0,34"], ["D", "4,30 18,24 19,32 9,37"], ["E", "8,32 16,28 14,32 10,34"], ["D", "0,42 9,42 14,40 11,54 0,60"], ["W", "5,43 9,43 7,55"], ["E", "0,50 2,50 3,66 8,74 5,74 0,68"], ["2", "0,78 10,76 10,81 0,83"], ["2", "0,88 11,86 13,92 0,94"]] },
  caveira: { o: ["0,2 16,4 30,14 38,30 37,48 30,58 30,68 24,72 23,90 12,95 0,96"], p: [
    ["W", "0,2 16,4 30,14 38,30 37,48 30,58 30,68 24,72 23,90 12,95 0,96"], ["S", "38,30 37,48 30,58 30,68 24,72 23,90 12,95 14,82 20,66 28,52 32,32"], ["D", "5,42 14,36 28,36 30,48 22,58 10,55"], ["E", "13,44 21,42 22,48 15,50"], ["D", "0,54 3,54 7,65 2,68 0,65"], ["D", "0,74 22,72 20,76 0,79"], ["D", "3,71 5,71 5,93 3,93"], ["D", "9,71 11,71 11,92 9,92"], ["D", "15,71 17,71 16,90 15,90"], ["D", "10,8 13,9 9,18 14,24 11,32 8,24 4,17"]] },
  rei: { o: ["0,4 5,14 9,20 21,8 24,24 38,14 34,40 36,60 30,78 16,90 0,100"], p: [
    ["2", "0,4 5,14 9,20 21,8 24,24 38,14 34,38 0,38"], ["D", "0,32 34,32 34,35 0,35"], ["E", "0,20 4,25 0,30"], ["E", "17,24 21,28 17,31 13,28"], ["W", "0,38 32,38 31,54 0,60"], ["S", "24,38 34,38 34,56 26,54"], ["D", "6,42 26,40 25,45 8,47"], ["E", "12,46 21,45 19,49 13,50"], ["S", "0,46 3,46 6,58 0,59"], ["B", "0,60 10,57 16,62 24,52 34,50 36,60 30,78 16,90 0,100"], ["D", "0,67 10,66 7,71 0,72"], ["L", "3,76 7,75 4,90 1,93"], ["L", "14,72 19,68 15,84 11,86"], ["S", "34,50 36,60 30,78 16,90 24,72"]] },
  viking: { o: ["0,8 16,12 27,24 38,18 40,2 50,16 48,32 38,42 34,44 35,62 28,80 14,92 0,100"], p: [
    ["W", "27,24 38,18 40,2 50,16 48,32 38,42 31,40"], ["S", "48,32 38,42 31,40 32,36 42,29 47,18 50,16"], ["2", "0,8 16,12 27,24 32,42 0,42"], ["S", "16,12 27,24 32,42 22,42 20,26"], ["L", "0,8 5,9 5,42 0,42"], ["W", "0,42 30,42 28,56 0,60"], ["2", "0,42 5,42 4,56 0,59"], ["D", "8,44 27,43 26,48 10,50"], ["E", "13,47 22,46 20,50 14,51"], ["B", "0,64 8,58 16,62 28,52 35,46 35,62 28,80 14,92 0,100"], ["D", "0,68 9,67 6,72 0,73"], ["L", "8,76 13,72 9,90 4,93"], ["S", "35,46 35,62 28,80 14,92 22,74 29,58"]] },
  samurai: { o: ["0,12 4,14 20,0 14,18 26,24 34,34 48,40 44,56 34,60 32,78 18,92 0,98"], p: [
    ["2", "4,14 20,0 14,18 6,24 0,22 0,12"], ["B", "0,22 6,24 14,18 26,24 34,34 0,38"], ["S", "0,36 34,33 48,40 44,56 34,60 33,44 0,42"], ["D", "0,42 32,43 31,58 0,60"], ["E", "7,47 26,45 22,52 10,53"], ["2", "0,56 6,58 14,60 31,58 32,78 18,92 0,98"], ["S", "31,58 32,78 18,92 0,98 0,92 14,84 24,70"], ["D", "0,72 14,70 20,74 12,82 0,83"], ["W", "7,72 12,71 9,80"], ["L", "14,62 26,62 24,67 16,66"], ["L", "0,24 5,26 5,34 0,35"]] }
};
const mxHex = c => { const n = parseInt(String(c || "#888888").slice(1), 16) || 0; return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
function mix(a, b, t) { const x = mxHex(a), y = mxHex(b); return "#" + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, "0")).join(""); }
function lum(c) { const [r, g, b] = mxHex(c); return (r * .299 + g * .587 + b * .114) / 255; }
function mascArt(k, o) { // o: {c, c2, eye, line, out} -> grupo em 100x100, centro x=50
  const A = MASC_ART[k]; if (!A) return "";
  const base = o.c, dk = lum(base) < .16, D = o.line || "#0b0d12";
  const C = { B: base, S: dk ? mix(base, "#000000", .45) : mix(base, "#000000", .34), L: mix(base, "#ffffff", dk ? .22 : .32), D, E: o.eye || "#ffd23f", W: "#f4efe2", 2: o.c2 || mix(base, "#000000", .5) };
  const half = A.p.map(([r, p]) => `<polygon points="${p}" fill="${C[r]}" stroke="${C[r]}" stroke-width=".5"/>`).join(""), sil = A.o.map(p => `<polygon points="${p}"/>`).join("");
  const dup = h => `<g transform="translate(50 0)">${h}<g transform="scale(-1 1)">${h}</g></g>`;
  return (o.out ? `<g fill="${o.out}" stroke="${o.out}" stroke-width="${o.ow || 11}" stroke-linejoin="round">${dup(sil)}</g>` : "") + `<g fill="${D}" stroke="${D}" stroke-width="5" stroke-linejoin="round">${dup(sil)}</g>` + `<g fill="${base}">${dup(sil)}</g>` + dup(half);
}
/* ===== símbolos com facetas, sombra e luz (mesmo acabamento dos mascotes) =====
   o: silhueta · p: peças [papel, desenho, espessura]; com espessura a peça é um traço.
   m: metade espelhada (x=0 é o centro). papel "#" = contorno escuro para separar peças sobrepostas.
   papéis de cor iguais aos de mascotes.js */
const SIMB_ART = (() => {
  const P = s => "M" + s.replace(/ /g, "L") + "Z", n1 = v => +v.toFixed(1);
  const C = (x, y, r) => `M${n1(x - r)} ${n1(y)}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
  const O = (x, y, a, b, g) => { const t = g * Math.PI / 180, u = n1(a * Math.cos(t)), v = n1(a * Math.sin(t)); return `M${n1(x - u)} ${n1(y - v)}a${a} ${b} ${g} 1 0 ${2 * u} ${2 * v}a${a} ${b} ${g} 1 0 ${-2 * u} ${-2 * v}Z`; };
  const R = (d, g) => { const t = g * Math.PI / 180, c = Math.cos(t), s = Math.sin(t); return d.replace(/(-?[\d.]+)[ ,](-?[\d.]+)/g, (_, x, y) => `${n1(50 + (x - 50) * c - (y - 50) * s)} ${n1(50 + (x - 50) * s + (y - 50) * c)}`); };
  const pt = (r, g, y) => `${n1(50 + r * Math.cos(g * Math.PI / 180))},${n1((y || 50) + r * Math.sin(g * Math.PI / 180))}`, N = (n, f) => Array.from({ length: n }, (_, i) => f(i));
  const turn = (n, g0, L) => N(n, i => L.map(([r, d, w]) => [r, R(d, g0 + i * 360 / n), w])).flat();
  const star = (y, a, b) => ({ o: P(N(10, i => pt(i % 2 ? b : a, -90 + i * 36, y)).join(" ")), p: N(5, i => [["L", P(`50,${y} ${pt(a, -90 + i * 72, y)} ${pt(b, -126 + i * 72, y)}`)], ["S", P(`50,${y} ${pt(a, -90 + i * 72, y)} ${pt(b, -54 + i * 72, y)}`)]]).flat() });
  const sword = g => { const q = s => R(P(s), g), all = ["50,-10 57,4 57,62 50,66 43,62 43,4", "32,60 68,60 72,66 66,70 34,70 28,66", "46,69 54,69 54,87 46,87", "50,83 58,91 50,99 42,91"].map(q); return { o: all, p: [...all.map(d => ["#", d]), ["W", all[0]], ["S", q("50,-10 57,4 57,62 50,66")], ["2", all[1]], ["D", all[2]], ["L", q("46,73 54,76 54,79 46,76")], ["E", all[3]]] }; };
  const st = star(53, 50, 21), s1 = sword(-42), s2 = sword(42);
  const petal = "M50 46C32 32 34 8 50 1C66 8 68 32 50 46Z", folhaT = "M50 49C36 38 25 28 30 14C34 4 46 5 50 15C54 5 66 4 70 14C75 28 64 38 50 49Z";
  const ray = "50,0 58,24 42,24", ray2 = "50,9 57,24 43,24", H = s => R(P(s.replace(/(-?[\d.]+),(-?[\d.]+)/g, (_, x, y) => `${n1(47 + (x - 50) * .86)},${n1(52 + (y - 50) * .86)}`)), 34), K = d => R(d, 40);
  return {
    coroa: { m: 1, o: [P("0,14 11,44 26,20 32,48 47,28 39,70 40,90 0,90"), C(0, 11, 7), C(27, 17, 5.5), C(46, 25, 4.5)], p: [["L", P("0,14 6,30 5,70 0,70")], ["S", P("11,44 14,39 17,70 11,70")], ["S", P("26,20 32,48 47,28 39,70 28,70")], ["L", P("26,20 22,50 22,70 18,70 19,31")], ["2", P("0,70 39,70 40,90 0,90")], ["D", P("0,69 39,69 39,72 0,72")], ["D", P("0,87 40,87 40,90 0,90")], ["E", P("0,73 6,79.5 0,86")], ["E", C(20, 79.5, 4)], ["W", C(32, 79.5, 2.4)], ["E", C(0, 11, 7)], ["E", C(27, 17, 5.5)], ["E", C(46, 25, 4.5)], ["W", C(-2, 9, 2)]] },
    raio: { o: [P("60,0 14,56 42,56 28,100 88,36 57,36 80,0")], p: [["L", P("60,0 14,56 28,56 70,0")], ["S", P("88,36 28,100 38,68 66,44")], ["S", P("57,36 80,0 72,0 47,40 88,36")], ["W", P("60,4 24,50 30,50 66,4")]] },
    estrela: { o: [st.o], p: st.p },
    bola: { o: [C(50, 50, 48)], p: [["S", "M92 26A48 48 0 0 1 26 92C56 92 84 70 92 26Z"], ["L", O(32, 26, 15, 8, -40)], ...N(5, i => ["D", `M${pt(16, -90 + i * 72)}L${pt(33, -90 + i * 72)}M${pt(33, -90 + i * 72)}L${pt(39, -90 + i * 72 + 26)}M${pt(33, -90 + i * 72)}L${pt(39, -90 + i * 72 - 26)}`, 3]), ["D", P(N(5, i => pt(18, -90 + i * 72)).join(" "))], ...N(5, i => ["D", P([pt(34, -90 + i * 72), pt(39, -90 + i * 72 + 17), pt(48, -90 + i * 72 + 15), pt(48, -90 + i * 72 - 15), pt(39, -90 + i * 72 - 17)].join(" "))]), ["S", P("50,34 60,41 50,45 40,41")]] },
    chama: { o: ["M54 0C60 18 88 36 86 66C85 88 68 100 50 100C30 100 13 87 14 65C15 48 27 42 29 22C39 29 42 37 42 45C51 35 58 18 54 0Z"], p: [["S", "M54 0C60 18 88 36 86 66C85 88 68 100 50 100C74 90 80 60 62 38C58 30 58 16 54 0Z"], ["L", "M29 22C27 42 15 48 14 65C14 74 17 82 22 88C18 68 32 58 34 44C34 34 32 28 29 22Z"], ["E", "M54 38C58 54 73 58 71 77C70 90 61 97 50 97C38 97 29 89 30 77C31 66 40 62 42 52C48 54 53 48 54 38Z"], ["W", "M52 64C54 72 61 76 60 85C59 92 55 95 50 95C44 95 40 91 41 84C42 77 48 75 52 64Z"]] },
    olho: { o: ["M0 52C22 14 78 14 100 52C78 88 22 88 0 52Z"], p: [["S", "M0 52C22 14 78 14 100 52C78 28 22 28 0 52Z"], ["W", "M9 53C28 30 72 30 91 53C72 76 28 76 9 53Z"], ["D", C(50, 52, 23)], ["2", C(50, 52, 20)], ["E", C(50, 52, 15)], ["D", C(50, 52, 9)], ["W", C(43, 44, 5)], ["L", "M16 72C36 86 64 86 84 72C66 80 34 80 16 72Z"]] },
    leao: { m: 1, o: ["M0 50C14 50 18 60 27 68C38 78 32 96 18 95C10 94 7 91 0 91Z", O(13, 28, 10, 16, 8), O(36, 45, 9, 14, 24), P("9,16 15,0 20,17"), P("34,33 46,20 45,37")], p: [["W", P("9,16 15,0 20,17")], ["W", P("34,33 46,20 45,37")], ["#", O(13, 28, 8, 14, 8)], ["#", O(36, 45, 7, 12, 24)], ["B", O(13, 28, 10, 16, 8)], ["B", O(36, 45, 9, 14, 24)], ["S", O(16, 31, 6, 11, 8)], ["S", O(38, 48, 5, 9, 24)], ["L", O(10, 24, 4, 8, 8)], ["L", O(33, 41, 3.4, 7, 24)], ["S", "M27 68C38 78 32 96 18 95C10 94 7 91 0 91V84C14 84 24 82 27 68Z"], ["L", "M0 54C9 54 13 62 19 68C12 68 6 64 0 64Z"]] },
    foguete: { m: 1, o: ["M0 0C15 12 21 30 21 48L18 74H0Z", P("20,44 40,68 38,90 17,74"), "M0 74H13C14 86 6 92 0 100Z"], p: [["E", "M0 74H13C14 86 6 92 0 100Z"], ["W", "M0 74H7C7 82 3 86 0 91Z"], ["2", P("20,44 40,68 38,90 17,74")], ["#", "M0 2C13 12 19 30 19 48L16 72H0Z"], ["B", "M0 0C15 12 21 30 21 48L18 74H0Z"], ["S", "M0 0C15 12 21 30 21 48L18 74H9C15 50 13 22 0 0Z"], ["2", "M0 0C8 6 13 13 16 22H0Z"], ["D", P("0,22 16,22 17,25 0,25")], ["D", C(0, 42, 11)], ["E", C(0, 42, 7.5)], ["W", C(-2.5, 39, 2.5)], ["D", P("0,65 19,65 18.6,68 0,68")]] },
    trofeu: { m: 1, o: ["M0 4H30C30 34 22 54 7 60V72H18V80H26V96H0Z", ["M29 14H43C43 32 34 42 22 45", 7]], p: [["2", "M29 14H43C43 32 34 42 22 45", 6], ["#", "M0 6H28C28 34 20 52 7 58H0Z"], ["B", "M0 4H30C30 34 22 54 7 60V72H18V80H0Z"], ["S", "M18 4H30C30 34 22 54 7 60V72H18V80H4V58C14 48 18 28 18 4Z"], ["L", P("0,4 30,4 29.6,11 0,11")], ["2", P("0,80 26,80 26,96 0,96")], ["D", P("0,78 20,78 20,81 0,81")], ["E", P("0,18 3.6,27 13,27.5 5.8,33.6 8,43 0,37.6")]] },
    ancora: { m: 1, o: [["M0 4A9 9 0 0 1 0 22", 7], P("0,22 7,22 7,90 0,90"), P("0,29 25,29 25,40 0,40"), "M0 100C24 98 40 84 42 66L50 72L41 46L24 62L32 65C30 77 18 84 0 85Z"], p: [["2", "M0 4A9 9 0 0 1 0 22", 6], ["2", P("0,29 25,29 25,40 0,40")], ["D", P("7,29 9,29 9,40 7,40")], ["S", "M0 100C24 98 40 84 42 66L50 72L41 46C40 76 24 92 0 93Z"], ["L", P("0,24 3.4,24 3.4,84 0,84")], ["E", C(25, 34.5, 5)]] },
    espadas: { o: [...s1.o, ...s2.o], p: [...s1.p, ...s2.p] },
    coracao: { m: 1, o: ["M0 22C6 8 18 3 29 6C43 10 51 23 47 40C42 62 18 80 0 97Z"], p: [["S", "M47 40C42 62 18 80 0 97V80C18 66 36 54 47 40Z"], ["S", "M29 6C43 10 51 23 47 40C44 48 38 55 31 60C40 40 40 20 29 6Z"], ["L", "M4 26C9 14 18 10 26 13C16 17 9 25 7 38Z"], ["2", P("0,38 9,48 0,62")]] },
    lua: { o: ["M62 2C32 5 8 25 8 53C8 80 31 99 58 98C74 97 86 90 93 80C64 86 40 68 40 42C40 25 49 11 62 2Z", P(N(10, i => { const g = (-90 + i * 36) * Math.PI / 180, r = i % 2 ? 7 : 17; return n1(75 + r * Math.cos(g)) + "," + n1(36 + r * Math.sin(g)); }).join(" "))], p: [["S", "M8 53C8 80 31 99 58 98C74 97 86 90 93 80C62 96 22 88 8 53Z"], ["L", "M62 2C38 10 24 26 24 48C28 26 42 12 62 2Z"], ["S", C(24, 60, 5)], ["S", C(42, 78, 4)], ["S", C(29, 40, 3)], ["E", P(N(10, i => { const g = (-90 + i * 36) * Math.PI / 180, r = i % 2 ? 7 : 17; return n1(75 + r * Math.cos(g)) + "," + n1(36 + r * Math.sin(g)); }).join(" "))]] },
    sol: { o: [...N(8, i => R(P(ray), i * 45)), ...N(8, i => R(P(ray2), 22.5 + i * 45)), C(50, 50, 27)], p: [...turn(8, 22.5, [["2", P(ray2)]]), ...turn(8, 0, [["L", P("50,0 50,24 42,24")], ["S", P("50,0 58,24 50,24")]]), ["#", C(50, 50, 24)], ["B", C(50, 50, 26)], ["S", "M72 36A26 26 0 1 1 28 64C46 72 66 60 72 36Z"], ["E", C(50, 50, 15)], ["W", O(44, 43, 6, 3.4, -40)]] },
    montanha: { o: [P("0,92 40,8 62,52 74,34 100,92")], p: [["2", P("50,92 74,34 100,92")], ["S", P("74,34 100,92 80,92 76,60")], ["W", P("74,34 83,54 77,50 73,56 69,48 66,53")], ["#", P("4,91 40,12 76,91")], ["B", P("2,92 40,8 78,92")], ["S", P("40,8 78,92 48,92 52,66 42,48")], ["L", P("40,8 22,48 30,54 16,92 2,92")], ["W", P("40,8 54,39 47,35 42,46 35,36 26,40")], ["D", P("0,90 100,90 100,93 0,93")]] },
    onda: { o: ["M0 92C0 44 28 8 62 10C88 12 102 34 92 56C88 44 78 38 68 44C56 52 66 72 100 72V92Z"], p: [["S", "M34 92C26 60 40 34 68 32C80 32 88 40 92 56C88 44 78 38 68 44C56 52 66 72 100 72V92Z"], ["L", "M8 92C8 56 26 28 52 22C34 38 24 62 28 92Z"], ["W", "M44 14C74 4 106 28 92 56C89 47 83 41 76 41C80 36 72 30 66 32C68 24 58 20 50 24C52 18 50 16 44 14Z"], ["W", "M56 78C70 86 84 82 100 80V84C84 88 70 90 56 78Z"]] },
    gema: { m: 1, o: [P("0,10 28,10 49,38 0,97")], p: [["L", P("0,10 16,10 0,38")], ["B", P("16,10 28,10 22,38 0,38")], ["S", P("28,10 49,38 22,38")], ["W", P("0,14 9,14 0,30")], ["2", P("0,38 22,38 0,97")], ["S", P("22,38 49,38 0,97")], ["L", P("0,38 11,38 0,80")], ["D", P("0,37 49,37 47.6,39.6 0,39.6")]] },
    asas: { m: 1, o: ["M4 34C20 32 36 20 50 6C52 26 46 40 38 47C43 47 46 46 49 44C45 58 36 64 28 66C33 68 36 67 40 66C33 80 16 86 4 82Z", P("0,18 13,30 10,66 0,92")], p: [["S", "M38 47C30 52 18 54 10 53L10 57C24 60 40 58 49 44C46 46 43 47 38 47Z"], ["S", "M28 66C22 69 14 69 8 67V71C20 76 34 74 40 66C36 67 33 68 28 66Z"], ["L", "M10 38C24 36 38 26 48 14C44 30 28 42 10 44Z"], ["#", P("0,20 12,31 9,65 0,90")], ["2", P("0,18 13,30 10,66 0,92")], ["E", P("0,32 6,46 0,66")]] },
    trevo: { o: [["M50 50C53 70 60 86 76 95", 8], ...N(4, i => R(folhaT, 45 + i * 90))], p: [["2", "M50 50C53 70 60 86 76 95", 7], ...turn(4, 45, [["#", folhaT], ["B", folhaT], ["S", "M50 49C64 38 75 28 70 14C66 4 54 5 50 15Z"], ["L", "M46 36C37 29 32 23 35 15C38 11 44 13 45 20Z"], ["D", "M50 46L50 24", 2]])] },
    flor: { o: N(6, i => R(petal, i * 60)), p: [...turn(6, 0, [["#", petal], ["B", petal], ["S", "M50 46C68 32 66 8 50 1Z"], ["L", "M47 34C41 26 41 16 47 9Z"]]), ["#", C(50, 50, 12)], ["E", C(50, 50, 13)], ["W", O(46, 46, 4.5, 3, -40)]] },
    arvore: { m: 1, o: [P("0,0 19,26 12,26 30,51 19,51 42,82 0,82"), P("0,82 9,82 11,99 0,99")], p: [["2", P("0,82 9,82 11,99 0,99")], ["D", P("0,81 9,81 9,86 0,86")], ["S", P("0,0 19,26 12,26 5,22")], ["S", P("12,26 30,51 19,51 0,40 0,32")], ["S", P("19,51 42,82 0,82 0,74 24,72")], ["L", P("0,6 5,20 0,26")], ["L", P("0,40 9,46 0,58")], ["E", C(16, 60, 3.4)], ["E", C(8, 34, 3)], ["E", C(24, 75, 3.4)]] },
    castelo: { m: 1, o: [P("0,34 6,34 6,42 13,42 13,34 21,34 21,8 28,8 28,16 34,16 34,8 41,8 41,16 48,16 48,96 0,96")], p: [["S", P("40,20 48,16 48,96 40,96")], ["L", P("21,22 26,22 26,96 21,96")], ["S", P("0,46 21,46 21,52 0,52")], ["D", P("21,22 48,22 48,25 21,25")], ["E", "M31 48V40C31 35 38 35 38 40V48Z"], ["D", "M0 96V60C9 60 14 67 14 76V96Z"], ["2", "M0 96V65C6 65 10 70 10 77V96Z"], ["D", "M4 66L4 96M0 76L10 76M0 86L10 86", 1.8], ["S", P("28,62 37,62 37,67 28,67")], ["S", P("30,78 39,78 39,83 30,83")]] },
    torre: { m: 1, o: [P("0,4 8,4 8,14 16,14 16,4 33,4 31,28 21,36 24,72 35,80 37,97 0,97")], p: [["S", P("24,4 33,4 31,28 21,36 24,72 35,80 37,97 22,97 14,74 12,34 24,26")], ["L", P("0,20 7,20 5,72 0,72")], ["D", P("0,27 31,27 29,31 0,31")], ["2", P("0,31 27,31 21,36 0,36")], ["D", P("0,71 24,71 27,75 0,75")], ["2", P("0,80 35,80 36,86 0,86")], ["E", "M0 60V46C5 46 6 50 6 54V60Z"]] },
    martelo: { o: [H("42,40 58,40 58,104 42,104"), H("18,-2 78,-2 90,10 90,30 78,42 18,42 8,30 8,10")], p: [["2", H("42,40 58,40 58,104 42,104")], ["D", H("42,54 58,60 58,66 42,60")], ["D", H("42,72 58,78 58,84 42,78")], ["E", H("41,94 59,94 59,104 41,104")], ["#", H("20,0 76,0 88,11 88,29 76,40 20,40 10,29 10,11")], ["B", H("18,-2 78,-2 90,10 90,30 78,42 18,42 8,30 8,10")], ["L", H("18,-2 78,-2 90,10 8,10")], ["S", H("8,30 90,30 78,42 18,42")], ["2", H("22,-2 30,-2 30,42 22,42")], ["2", H("68,-2 76,-2 76,42 68,42")], ["E", H("49,8 58,20 49,32 40,20")]] },
    tridente: { m: 1, o: [P("0,0 10,20 5,20 5,99 0,99"), "M0 42H12C20 42 22 36 22 30V24H16L28 4L40 24H33V34C33 48 24 55 12 55H0Z"], p: [["S", "M28 4L40 24H33V34C33 48 24 55 12 55H0V49C18 49 28 46 28 30Z"], ["L", P("0,3 4,16 0,40")], ["2", P("0,56 5,56 5,99 0,99")], ["#", P("0,58 7,58 7,64 0,64")], ["E", P("0,56 9,56 9,66 0,66")], ["D", P("0,74 5,74 5,77 0,77")], ["D", P("0,84 5,84 5,87 0,87")]] },
    flecha: { m: 1, o: [P("0,2 46,48 23,48 23,97 0,83")], p: [["S", P("0,2 46,48 23,48 23,97 13,91 13,36 0,24")], ["L", P("0,24 6,30 6,80 0,77")], ["2", P("0,83 23,97 23,86 0,72")]] },
    alvo: { o: [C(50, 50, 48), P("84,4 98,18 88,26 74,24 74,12")], p: [["S", "M84 16A48 48 0 0 1 16 84C54 86 82 56 84 16Z"], ["W", C(50, 50, 37)], ["B", C(50, 50, 27)], ["W", C(50, 50, 17)], ["B", C(50, 50, 9)], ["#", "M52 48L86 14", 3], ["2", "M52 48L86 14", 5], ["#", P("84,6 96,18 87,25 75,23 75,13")], ["E", P("84,4 98,18 88,26 74,24 74,12")], ["S", P("98,18 88,26 74,24 86,14")]] },
    chave: { o: [K(C(50, 18, 22).replace(/a.*/, "") + "C28 -11 72 -11 72 18C72 47 28 47 28 18Z"), K(P("44,38 56,38 56,104 44,104")), K(P("56,72 76,72 76,81 68,81 68,87 76,87 76,98 56,98"))], p: [["2", K(P("56,72 76,72 76,81 68,81 68,87 76,87 76,98 56,98"))], ["S", K(P("50,38 56,38 56,104 50,104"))], ["L", K(P("44,42 47,42 47,102 44,102"))], ["S", K("M72 18C72 47 28 47 28 18C36 36 62 36 72 18Z")], ["D", K("M39 18C39 4 61 4 61 18C61 32 39 32 39 18Z")], ["E", K(P("50,9 58,18 50,27 42,18"))], ["#", K(P("43,43 57,43 57,46 43,46"))], ["2", K(P("41,41 59,41 59,48 41,48"))]] },
    cometa: { o: ["M46 22L0 98L82 58Z", C(68, 34, 28)], p: [["2", "M46 22L0 98L82 58Z"], ["E", "M54 32L14 84L74 58Z"], ["W", "M58 42L32 70L68 56Z"], ["#", C(68, 34, 25)], ["B", C(68, 34, 28)], ["S", "M92 20A28 28 0 0 1 50 55C72 56 88 42 92 20Z"], ["L", O(58, 22, 10, 6, -40)], ["S", C(66, 38, 5)], ["S", C(80, 26, 4)], ["S", C(56, 40, 3)]] },
    planeta: { o: [C(50, 50, 30), O(50, 50, 52, 17, -20)], p: [["D", O(50, 50, 50, 15, -20)], ["2", O(50, 50, 52, 17, -20) + O(50, 50, 38, 8.5, -20)], ["#", "M21.8 60.3A30 30 0 0 1 78.2 39.7Z"], ["B", "M21.8 60.3A30 30 0 0 1 78.2 39.7Z"], ["L", "M24 42C32 24 54 18 68 27C52 28 36 34 24 42Z"], ["B", "M28 70A30 30 0 0 0 79 55C64 66 46 72 28 70Z"], ["S", "M34 75A30 30 0 0 0 79 55C68 68 52 75 34 75Z"], ["E", "M4 62C22 72 72 54 95 36C74 60 26 80 4 62Z"]] },
    ouros: { m: 1, o: [P("0,0 40,50 0,100")], p: [["L", P("0,0 40,50 20,50 0,24")], ["S", P("40,50 0,100 0,76 20,50")], ["2", P("0,36 11,50 0,64")]] },
    paus: { m: 1, o: [C(0, 24, 22), C(26, 56, 21), "M0 44H10C6 72 12 90 22 97H0Z"], p: [["S", "M46 48A21 21 0 1 1 10 70C28 76 42 66 46 48Z"], ["S", "M22 22A22 22 0 0 1 10 43C17 38 20 32 22 22Z"], ["L", O(-8, 14, 7, 4.5, -40)], ["L", O(24, 43, 8, 4.5, -10)], ["S", "M4 74C6 86 12 93 22 97H0V74Z"], ["2", P("0,42 8,53 0,64")]] },
    naipe: { m: 1, o: ["M0 0C8 22 46 34 46 61C46 80 24 88 9 74C10 85 15 92 24 98H0Z"], p: [["S", "M24 33C36 42 46 50 46 61C46 80 24 88 9 74C10 85 15 92 24 98H0V88C4 80 5 72 6 66C22 76 38 62 24 33Z"], ["L", "M0 8C4 22 16 32 26 40C14 38 5 34 0 30Z"], ["2", P("0,40 8,51 0,62")]] },
    infinito: { o: [["M50 50C38 26 8 26 8 50C8 74 38 74 50 50C62 26 92 26 92 50C92 74 62 74 50 50", 15]], p: [["B", "M50 50C38 26 8 26 8 50C8 74 38 74 50 50C62 26 92 26 92 50C92 74 62 74 50 50", 14], ["S", "M50 53C38 77 8 77 8 53M50 53C62 77 92 77 92 53", 6], ["#", "M37 66C44 62 56 38 63 34", 14], ["B", "M33 68C44 63 56 37 67 32", 14], ["L", "M36 63C44 57 54 38 64 30M12 42C16 32 26 30 34 35", 3.4], ["E", C(92, 50, 4)], ["E", C(8, 50, 4)]] },
    passaro: { m: 1, o: ["M0 6C7 6 11 12 11 20C28 20 42 12 50 0C54 24 44 46 20 54L13 60L21 92L9 86L0 98Z"], p: [["S", "M50 0C54 24 44 46 20 54L13 60L21 92L9 86L0 98V80L7 56C28 44 44 26 50 0Z"], ["D", "M20 48C32 42 41 32 46 20M15 38C27 35 37 27 43 17", 2.4], ["L", "M11 22C26 24 40 16 47 6C42 20 28 30 10 30Z"], ["2", "M0 30C7 34 9 44 7 54L0 70Z"], ["W", "M0 8C5 8 8 12 8 18C8 24 4 27 0 28Z"], ["D", C(4.6, 16, 1.9)], ["E", P("0,17 4,21 0,31")]] },
    peixe: { o: ["M2 52C18 24 50 18 72 44L98 20C91 42 91 60 98 82L72 58C50 86 18 80 2 52Z", "M30 29C40 10 56 8 64 12C58 18 58 26 60 34Z"], p: [["2", "M30 29C40 10 56 8 64 12C58 18 58 26 60 34Z"], ["#", "M4 52C20 26 50 22 72 47Z"], ["B", "M2 52C18 24 50 18 72 44L98 20C91 42 91 60 98 82L72 58C50 86 18 80 2 52Z"], ["2", P("72,44 98,20 92,50 98,82 72,58")], ["S", "M2 52C18 80 50 86 72 58L72 51C50 70 22 68 2 52Z"], ["L", "M12 44C26 28 46 28 60 38C44 34 28 36 12 44Z"], ["D", "M32 36C38 46 38 58 32 68", 2.6], ["S", "M44 40C49 47 49 55 44 62M55 42C59 48 59 54 55 60", 2.6], ["W", C(19, 47, 5.5)], ["D", C(18, 47, 2.8)]] },
    folha: { o: ["M6 96C2 40 38 4 96 4C98 62 64 98 16 86L10 98Z"], p: [["L", "M12 84C10 42 42 12 96 4Z"], ["S", "M12 88L96 4C98 62 64 98 16 86Z"], ["B", "M24 76L88 12C86 54 58 82 24 76Z"], ["D", "M8 96L84 16M34 68L32 44M50 51L50 30M34 68L58 70M50 51L72 52", 3]] },
    pena: { o: ["M94 0C54 6 24 34 20 72L6 96L13 100L28 79C44 80 54 74 60 66L51 65C64 60 74 49 78 38L69 40C84 28 94 14 94 0Z"], p: [["L", "M94 0C54 6 24 34 20 72L28 70Z"], ["S", "M94 0L28 74C44 78 54 74 60 66L51 65C64 60 74 49 78 38L69 40C84 28 94 14 94 0Z"], ["2", "M20 72C21 62 24 53 28 45L36 62L28 74Z"], ["D", "M32 44L40 56M46 28L54 42", 2.6], ["W", "M9 97C28 62 54 32 86 8", 3]] },
    dado: { o: [P("50,2 94,25 94,74 50,99 6,74 6,25")], p: [["L", P("50,2 94,25 50,48 6,25")], ["B", P("6,25 50,48 50,99 6,74")], ["S", P("94,25 94,74 50,99 50,48")], ["D", O(50, 25, 9, 5, 0)], ["D", O(18, 45, 4, 6, -20)], ["D", O(28, 61, 4, 6, -20)], ["D", O(38, 78, 4, 6, -20)], ["W", O(63, 57, 4, 6, 20)], ["W", O(82, 47, 4, 6, 20)], ["W", O(63, 80, 4, 6, 20)], ["W", O(82, 70, 4, 6, 20)]] },
    gol: { o: [["M8 92L8 14L92 14L92 92", 9], C(50, 74, 21)], p: [["S", "M22 16L22 80M36 16L36 80M50 16L50 80M64 16L64 80M78 16L78 80M10 30L90 30M10 44L90 44M10 58L90 58M10 72L90 72", 2.4], ["#", "M8 92L8 14L92 14L92 92", 9], ["B", "M8 92L8 14L92 14L92 92", 9], ["L", "M6 92L6 12L92 12", 3], ["#", C(50, 74, 19)], ["W", C(50, 74, 21)], ["D", P(N(5, i => pt(8.5, -90 + i * 72, 74)).join(" "))], ...N(5, i => ["D", `M${pt(8, -90 + i * 72, 74)}L${pt(20, -90 + i * 72, 74)}`, 2.4]), ...N(5, i => ["D", P([pt(15.5, -90 + i * 72, 74), pt(20.5, -90 + i * 72 + 17, 74), pt(20.5, -90 + i * 72 - 17, 74)].join(" "))])] },
    campo: { o: [P("22,12 78,12 100,88 0,88")], p: [["S", P("22,12 33,12 20,88 0,88")], ["S", P("44,12 56,12 60,88 40,88")], ["S", P("67,12 78,12 100,88 80,88")], ["W", "M25 17L75 17L93 83L7 83ZM17 46L83 46M36 17L34 27L66 27L64 17M29 83L32 67L68 67L71 83", 2.8], ["W", O(50, 46, 13, 7, 0) + O(50, 46, 10.4, 4.8, 0)], ["E", C(50, 46, 3)]] },
    medalha: { m: 1, o: [P("5,0 27,0 17,42 0,38"), C(0, 67, 32)], p: [["2", P("5,0 27,0 17,42 0,38")], ["W", P("12,0 19,0 11,42 5,40")], ["#", C(0, 67, 29)], ["B", C(0, 67, 32)], ["S", "M30 56A32 32 0 0 1 0 99V90C18 88 26 74 30 56Z"], ["D", C(0, 67, 24)], ["2", C(0, 67, 22)], ["E", P("0,48 5,61 18.5,61.5 8,70 11.5,83 0,75.5")], ["L", P("0,48 5,61 0,67")]] },
    cruz: { m: 1, o: [P("0,0 19,0 9,41 50,31 50,69 9,59 19,100 0,100")], p: [["L", P("0,6 9,6 0,46")], ["S", P("19,0 9,41 50,31 50,42 0,50 0,40")], ["S", P("50,69 9,59 19,100 0,100 0,88 9,88 0,56 44,62")], ["#", C(0, 50, 9)], ["E", C(0, 50, 11)], ["W", C(-3, 46, 3)]] },
    floco: { o: N(6, i => [R("M50 50L50 5M50 22L37 9M50 22L63 9M50 37L38 27M50 37L62 27", i * 60), 7]), p: [...turn(6, 0, [["B", "M50 50L50 5M50 22L37 9M50 22L63 9M50 37L38 27M50 37L62 27", 7], ["L", "M50 46L50 6M50 21L38 9M50 36L39 27", 2.6]]), ["#", P(N(6, i => pt(11, i * 60)).join(" "))], ["2", P(N(6, i => pt(13, i * 60)).join(" "))], ["E", P(N(6, i => pt(7, i * 60)).join(" "))]] },
    nota: { o: [O(21, 82, 18, 13, -20), O(73, 72, 18, 13, -20), P("30,12 92,0 92,72 83,72 83,28 39,37 39,82 30,82")], p: [["S", P("83,28 92,26 92,72 83,72")], ["S", P("35,38 39,37 39,82 35,82")], ["L", P("30,12 92,0 92,8 30,20")], ["2", P("39,24 83,15 83,28 39,37")], ["S", O(24, 86, 13, 7, -20)], ["S", O(76, 76, 13, 7, -20)], ["L", O(16, 77, 8, 4, -20)], ["L", O(68, 67, 8, 4, -20)]] },
    raio2: { m: 1, o: [P("7,8 34,0 27,34 47,30 11,100 17,54 3,58")], p: [["L", P("7,8 17,5 12,55 3,58")], ["S", P("34,0 27,34 47,30 11,100 15,70 33,41 20,44")], ["W", P("9,11 13,10 9,50 6,51")]] },
    piramide: { o: [P("50,4 98,82 60,96 2,82")], p: [["L", P("50,4 2,82 60,96")], ["B", P("50,4 9,72 59,84 60,96 2,82")], ["S", P("50,4 98,82 60,96")], ["D", "M35 28L55 32L69 34M22 50L57 58L83 56M11 68L58 78L90 70", 2.4], ["E", P("50,4 35,28 54.5,32")], ["2", P("50,4 54.5,32 65,28")]] }
  };
})();
function simbArt(k, o) { // mesmo quadro 100x100 dos mascotes
  const A = SIMB_ART[k], base = o.c, dk = lum(base) < .16, D = o.line || "#0b0d12";
  const C = { B: base, S: mix(base, "#000000", dk ? .45 : .3), L: mix(base, "#ffffff", dk ? .28 : .42), D, E: o.eye, W: "#f7f3e8", 2: o.c2 };
  const pc = ([r, d, w]) => r === "#" ? `<path d="${d}" fill="${w ? "none" : D}" stroke="${D}" stroke-width="${(w || 0) + 5}"/>` : w ? `<path d="${d}" fill="none" stroke="${C[r]}" stroke-width="${w}"/>` : `<path d="${d}" fill="${C[r]}" stroke="${C[r]}" stroke-width=".4"/>`;
  const sil = (cor, e) => A.o.map(q => Array.isArray(q) ? `<path d="${q[0]}" fill="none" stroke="${cor}" stroke-width="${q[1] + e}"/>` : `<path d="${q}" fill="${cor}" stroke="${cor}" stroke-width="${e}"/>`).join("");
  const dup = h => A.m ? `<g transform="translate(50 0)">${h}<g transform="scale(-1 1)">${h}</g></g>` : h;
  return `<g stroke-linejoin="round" stroke-linecap="round" fill-rule="evenodd">${o.out ? dup(sil(o.out, o.ow || 11)) : ""}${dup(sil(D, 5))}${dup(sil(base, .4))}${dup(A.p.map(pc).join(""))}</g>`;
}
/* ===== identidade do clube: escudos e uniformes (desenho em SVG) ===== */
let CREST_N = 0;
Object.assign(FONT_FAM, { anton: "Anton, Impact, sans-serif", college: "Graduate, Rockwell, serif", gotica: "UnifrakturCook, 'Old English Text MT', serif", militar: "'Black Ops One', Impact, sans-serif", bungee: "Bungee, 'Arial Black', sans-serif", russo: "'Russo One', 'Arial Black', sans-serif", romana: "Cinzel, Georgia, serif", veloz: "'Racing Sans One', Impact, sans-serif" });
const FONT_W = { display: .47, serif: .68, sans: .78, script: .5, anton: .47, college: .74, gotica: .52, militar: .68, bungee: .74, russo: .66, romana: .78, veloz: .54 }; // largura média de uma letra maiúscula
const FONT_IT = { veloz: 1 };
const MASC_OF = { leaorei: "leao" }; // no editor antigo "leao" era a garra
const mascKey = k => k === "leao" ? null : MASC_ART[MASC_OF[k] || k] ? MASC_OF[k] || k : null;
const contra = (f, a, b) => Math.abs(lum(a) - lum(f)) >= .28 ? a : b || (lum(f) > .5 ? "#111318" : "#ffffff"); // garante leitura do texto sobre o fundo
// texto que sempre cabe: diminui a fonte até a largura e trava o comprimento
function fitTxt(s, x, y, w, h, fnt, fill, ex) {
  s = String(s || ""); if (!s) return ""; const k = FONT_W[fnt] || .6; let fs = Math.min(h, w / (Math.max(1, s.length) * k)); const tw = Math.min(w, s.length * k * fs);
  return `<text x="${x}" y="${(y + fs * .36).toFixed(1)}" text-anchor="middle" font-family="${FONT_FAM[fnt] || FONT_FAM.display}" font-weight="${{ display: 900, sans: 900, romana: 900, gotica: 700, serif: 700, script: 700 }[fnt] || 400}" font-size="${fs.toFixed(1)}" ${s.length > 1 ? `textLength="${tw.toFixed(1)}" lengthAdjust="spacingAndGlyphs"` : ""} fill="${fill}" ${ex || ""}>${esc(s)}</text>`;
}
// nome na vertical: poucas letras ficam em pé, uma embaixo da outra; nome comprido vira texto girado
function vertTxt(s, x, y0, y1, w, fnt, fill, modo, lim, ex) {
  const n = String(s || "").trim(), L = Array.from(n.replace(/\s/g, "")); if (!L.length) return "";
  if (modo === "deitado" || modo !== "pe" && L.length > lim) return `<g transform="translate(${x} ${(y0 + y1) / 2}) rotate(-90)">${fitTxt(n, 0, 0, y1 - y0, w * 1.18, fnt, fill, ex)}</g>`;
  const h = Math.min((y1 - y0) / L.length, w * 1.15), top = (y0 + y1) / 2 - h * L.length / 2, fs = h * 1.18, sx = Math.min(1.9, Math.max(.6, w / (fs * (FONT_W[fnt] || .6))));
  return L.map((ch, i) => `<g transform="translate(${x} ${(top + h * (i + .5)).toFixed(1)}) scale(${sx.toFixed(2)} 1)"><text y="${(fs * .355).toFixed(1)}" text-anchor="middle" font-family="${FONT_FAM[fnt] || FONT_FAM.display}" font-weight="${fnt === "display" || fnt === "sans" ? 900 : 700}" font-size="${fs.toFixed(1)}" fill="${fill}" ${ex || ""}>${esc(ch)}</text></g>`).join("");
}
function arcTxt(id, s, r, top, fnt, h, fill, span) { // texto em arco no centro (50,60)
  s = String(s || ""); if (!s) return ""; const arc = Math.PI * r * Math.min(168, span || (top ? 205 : 140)) / 180, k = (FONT_W[fnt] || .6) + .1, fs = Math.min(h, arc / (s.length * k)), rr = top ? r - fs * .34 : r + fs * .34;
  return `<path id="${id}" d="${top ? `M${50 - rr} 60 A${rr} ${rr} 0 0 1 ${50 + rr} 60` : `M${50 - rr} 60 A${rr} ${rr} 0 0 0 ${50 + rr} 60`}" fill="none"/><text font-family="${FONT_FAM[fnt] || FONT_FAM.display}" font-weight="${fnt === "display" || fnt === "sans" ? 900 : 700}" font-size="${fs.toFixed(1)}" letter-spacing="${(fs * .1).toFixed(2)}" fill="${fill}" text-anchor="middle"><textPath href="#${id}" startOffset="50%">${esc(s)}</textPath></text>`;
}
// desenha o símbolo (mascote novo ou ícone simples) num quadrado de lado s centrado em (x,y)
function simbSVG(c, x, y, s, bg, o) {
  o = o || {}; const k = c.icon, m = mascKey(k), col = o.col || c.ic || c.c2 || "#111";
  if (!k || k === "nenhum") return "";
  if (m) return `<g transform="translate(${x - s / 2} ${y - s / 2}) scale(${s / 100})">${mascArt(m, { c: col, c2: c.i2 || c.c4 || mix(col, "#ffffff", .6), eye: c.ey || (lum(col) > .75 ? "#c8102e" : "#ffd23f"), line: lum(col) < .12 ? "#000000" : mix(col, "#000000", .86), out: o.out, ow: o.ow })}</g>`;
  if (SIMB_ART[k]) { const c2 = [c.i2, c.c4, mix(col, lum(col) > .5 ? "#000000" : "#ffffff", .5)].find(x => x && longeCor(x, col) > 110) || "#8a8f9c", ey = c.ey || [lum(col) > .5 ? "#c8102e" : "#ffd23f", "#ffffff", "#111318"].find(x => longeCor(x, c2) > 140 && longeCor(x, col) > 140) || "#ffffff"; return `<g transform="translate(${x - s / 2} ${y - s / 2}) scale(${s / 100})">${simbArt(k, { c: col, c2, eye: ey, line: lum(col) < .12 ? "#000000" : mix(col, "#000000", .86), out: o.out, ow: o.ow })}</g>`; }
  if (k === "letra") return monoSVG(c, x, y, s * .9, bg, col);
  const ic = crestIcons(bg)[k] || ""; const z = s / 46;
  return (o.out ? `<g transform="translate(${x} ${y}) scale(${z}) translate(-50 -60)" fill="${o.out}" stroke="${o.out}" stroke-width="7" stroke-linejoin="round">${ic.replace(/ (fill|stroke|stroke-width)="[^"]*"/g, "")}</g>` : "") + `<g transform="translate(${x} ${y}) scale(${z}) translate(-50 -60)" fill="${col}" stroke="${col}">${ic}</g>`;
}
// siglas como as dos clubes de verdade
function monoSVG(c, x, y, s, bg, col) {
  const L = (c.txt || "K").split(""), f = c.fnt || "display", n = L.length, st = c.mono || "entrelacado", id = "mo" + (CREST_N++), col2 = c.i2 && Math.abs(lum(c.i2) - lum(bg)) > .25 ? c.i2 : col;
  const lt = (ch, cx, cy, h, w, cr, hw) => { const fam = `font-family="${FONT_FAM[f] || FONT_FAM.display}" font-weight="${{ display: 900, sans: 900, romana: 900 }[f] || 700}" font-size="${h}" text-anchor="middle"`; const t = `x="0" y="${(h * .355).toFixed(1)}"`, sx = Math.min(1.7, w / (h * (FONT_W[f] || .6))); return `<g transform="translate(${cx} ${cy}) scale(${sx.toFixed(3)} 1)"><text ${t} ${fam} fill="${cr}" stroke="${bg}" stroke-width="${(hw == null ? s * .1 : hw).toFixed(1)}" stroke-linejoin="round" paint-order="stroke">${esc(ch)}</text></g>`; };
  if (n === 1) return lt(L[0], x, y, s * 1.25, s * .8, col);
  if (st === "lado") { const w = s * 1.12 / n; return L.map((ch, i) => lt(ch, x + (i - (n - 1) / 2) * w * .93, y, s * 1.12, w * 1.02, i % 2 ? col2 : col, s * .05)).join(""); }
  if (st === "empilhado") { const h = s * 1.35 / n; return L.map((ch, i) => lt(ch, x, y + (i - (n - 1) / 2) * h, h * 1.28, s * .62, i % 2 ? col2 : col, s * .04)).join(""); }
  if (st === "escada") { const d = s * .34; return L.map((ch, i) => lt(ch, x + (i - (n - 1) / 2) * d, y + (i - (n - 1) / 2) * d * .8, s * .82, s * .5, i % 2 ? col2 : col)).join(""); }
  if (st === "central") { const m = n > 2 ? 1 : 0, side = L.filter((_, i) => i !== m); return side.map((ch, i) => lt(ch, x + (side.length > 1 ? (i ? 1 : -1) : 1) * s * .36, y + s * .1, s * .72, s * .42, col2)).join("") + lt(L[m], n > 2 ? x : x - s * .1, y - s * .03, s * 1.3, s * .62, col); }
  // entrelaçado: as letras se cruzam, uma passa por cima em cima e por baixo embaixo
  const P = n === 2 ? [[-.15, -.1, 1.12, .74], [.15, .1, 1.12, .74]] : [[-.27, .02, .95, .6], [0, -.06, 1.28, .56], [.27, .02, .95, .6]];
  const g = L.map((ch, i) => lt(ch, x + P[i][0] * s, y + P[i][1] * s, P[i][2] * s, P[i][3] * s, i % 2 ? col2 : col));
  return `<defs><clipPath id="${id}"><rect x="${x - s}" y="${y + s * .06}" width="${s * 2}" height="${s}"/></clipPath></defs>` + (n === 2 ? g[0] + g[1] : g[0] + g[2] + g[1]) + `<g clip-path="url(#${id})">${n === 2 ? g[0] : g[0] + g[2]}</g>`;
}
const LAUREL = (() => { let h = ""; for (let i = 0; i < 9; i++) { const a = (96 + i * 17) * Math.PI / 180, x = 50 + Math.cos(a) * 56, y = 62 + Math.sin(a) * 56, d = 96 + i * 17; h += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="7" ry="2.7" transform="rotate(${d + 62} ${x.toFixed(1)} ${y.toFixed(1)})"/><ellipse cx="${(x + Math.cos(a) * -5).toFixed(1)}" cy="${(y + Math.sin(a) * -5).toFixed(1)}" rx="5.4" ry="2.2" transform="rotate(${d + 118} ${(x + Math.cos(a) * -5).toFixed(1)} ${(y + Math.sin(a) * -5).toFixed(1)})"/>`; } return h; })();
const ASA = `<path d="M-2 34 C-14 28 -26 14 -28 -4 C-22 4 -14 8 -6 10 Z"/><path d="M-2 48 C-14 46 -26 34 -31 18 C-22 26 -14 29 -5 30 Z"/><path d="M0 62 C-12 62 -23 54 -28 40 C-19 46 -12 48 -3 48 Z"/><path d="M4 76 C-7 78 -16 72 -22 61 C-13 65 -7 65 0 64 Z"/>`;
const CROWN_TOP = `<path d="M30 2 L26 -17 L38 -8 L50 -22 L62 -8 L74 -17 L70 2 Z"/><circle cx="26" cy="-18" r="2.6"/><circle cx="50" cy="-23" r="3"/><circle cx="74" cy="-18" r="2.6"/>`;
const SHAPE_LOW = { diamante: 88, triangulo: 88, seta: 88, estrela: 92, coracao: 86, gota: 98, losango: 90, hexagono: 94, angular: 96, flamula: 92, bandeira: 80, pontudo: 88 }; // até onde cabe texto embaixo
// itens que a pessoa somou ao escudo ou à camisa
function exSVG(c, L, bg, fnt, small) {
  return (L || []).filter(e => e.t !== "d" && !(small && (e.t === "t" || e.z < 26))).map(e => {
    const col = e.c || contra(bg, c.i2 || c.ic || c.c2 || c.num || "#ffffff"), out = e.o ? (lum(col) > .5 ? "#111318" : "#ffffff") : null;
    const h = e.t === "s" ? simbSVG(Object.assign({}, c, { icon: e.v, ic: col, i2: c.i2 || c.c2 }), e.x, e.y, e.z, bg, { out }) : fitTxt(e.v, e.x, e.y, 96, e.z * .7, fnt, col, out ? `stroke="${out}" stroke-width="${(1.5 + e.z * .05).toFixed(1)}" stroke-linejoin="round" paint-order="stroke"` : "");
    return e.r ? `<g transform="rotate(${e.r} ${e.x} ${e.y})">${h}</g>` : h;
  }).join("");
}
function crestSVG(c, size) {
  c = c || {}; if (c.lay == null && !c.mono) c = Object.assign({}, c, { mono: "lado" }); const id = "cr" + (CREST_N++), small = size < 34, mid = size < 64, lay = c.lay || "livre", fnt = c.fnt || "display";
  let shape = CREST_SHAPE_D[c.shape] ? c.shape : "escudo"; if (lay === "anel" && !["redondo", "selo", "octogono", "hexagono", "escudo", "quadrado"].includes(shape)) shape = "redondo";
  const sh = CREST_SHAPE_D[shape], c1 = c.c1 || "#f5c542", c2 = c.c2 || "#111318", c3 = c.c3 || c2, CH = c.__ch;
  const nome = c.nome || c.txt || "", tc = contra(c1, c.tc || c2), icc = c.ic || c2, ko = c.ko || null, bwv = { normal: 5, fina: 2.6, grossa: 9, dupla: 5, nenhuma: 0 }[c.bw] != null ? { normal: 5, fina: 2.6, grossa: 9, dupla: 5, nenhuma: 0 }[c.bw] : 5;
  const isz = CREST_ISZ_V[c.isz] || 1, grd = c.gr && c.gr !== "nenhum", low = SHAPE_LOW[shape] || 100;
  const pat = k => { const d = CREST_PAT_D[k] || ""; return d === "MOLDURA" ? `<g fill="none" stroke="currentColor" stroke-width="22">${sh}</g>` : d; };
  const desenho = `<g fill="${c2}" color="${c2}">${pat(c.pat)}</g>${c.c4 && c.pat2 && c.pat2 !== "liso" ? `<g fill="${c.c4}" color="${c.c4}">${pat(c.pat2)}</g>` : ""}`;
  const exD = (c.ex || []).filter(e => e.t === "d").map(e => { const q = e.c || c.i2 || c3; return `<g fill="${q}" color="${q}">${pat(e.v)}</g>`; }).join(""), exB = exSVG(c, (c.ex || []).filter(e => e.b), c1, fnt, small), exF = exSVG(c, (c.ex || []).filter(e => !e.b), c1, fnt, small);
  const haloBg = c.pat && c.pat !== "liso" ? c1 : null, hal = c.hn || small ? null : haloBg; // só precisa de contorno se houver desenho atrás
  const plate = (y, h, w, fill, label, col, sk) => `<g ${sk ? `transform="translate(50 ${y}) skewX(-10) translate(-50 ${-y})"` : ""}><rect x="${50 - w / 2 - 2}" y="${y - h / 2 - 2}" width="${w + 4}" height="${h + 4}" rx="2.5" fill="${lum(fill) < .5 ? "#ffffff" : "#0b0d12"}"/><rect x="${50 - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="1.5" fill="${fill}"/>${fitTxt(label, 50, y, w - 6, h * .92, fnt, col)}</g>`;
  const ribbon = (y, h, w, fill, label, col) => { const e = 9, a = 50 - w / 2, b = 50 + w / 2, dk = mix(fill, "#000000", .4); return `<g stroke="${mix(fill, "#000000", .72)}" stroke-width="1" stroke-linejoin="round"><polygon points="${a - e},${y - h / 2 + 4} ${a + 6},${y - h / 2 + 4} ${a + 6},${y + h / 2 + 4} ${a - e},${y + h / 2 + 4} ${a - e + 5},${y + 4}" fill="${dk}"/><polygon points="${b + e},${y - h / 2 + 4} ${b - 6},${y - h / 2 + 4} ${b - 6},${y + h / 2 + 4} ${b + e},${y + h / 2 + 4} ${b + e - 5},${y + 4}" fill="${dk}"/><path d="M${a} ${y - h / 2} Q50 ${y - h / 2 + 3} ${b} ${y - h / 2} V${y + h / 2} Q50 ${y + h / 2 + 3} ${a} ${y + h / 2} Z" fill="${fill}"/></g>${fitTxt(label, 50, y + 1.6, w - 7, h * .9, fnt, col)}`; };
  let inn = "", over = "", bare = false; // inn: dentro do recorte · over: por cima da borda
  const S0 = (lay === "livre" || lay === "topo" || lay === "faixa" || lay === "diag" ? desenho : c.pat && c.pat !== "liso" ? `<g opacity="${lay !== "mono" ? .55 : ["metade", "quartos", "metadeh", "terco", "canto", "bicolor", "moldura", "aro"].includes(c.pat) ? 1 : .22}">${desenho}</g>` : "") + exD + exB;
  if (lay === "anel") {
    const R = shape === "redondo" ? 46 : shape === "selo" ? 43 : shape === "escudo" ? 38 : 41, cy = shape === "escudo" ? 0 : 0, ri = small ? R - 9 : R - 15, rt = (R + ri) / 2 - .4, bandC = c2, tCol = contra(bandC, c.tc && c.tc !== c2 ? c.tc : c1), h = R - ri - 3.5;
    inn = `<rect width="100" height="120" fill="${shape === "redondo" ? bandC : c1}"/><circle cx="50" cy="60" r="${R}" fill="${bandC}"/><clipPath id="${id}i"><circle cx="50" cy="60" r="${ri}"/></clipPath><g clip-path="url(#${id}i)"><rect width="100" height="120" fill="${grd ? `url(#${id}g)` : c1}"/>${S0}</g><circle cx="50" cy="60" r="${ri}" fill="none" stroke="${tCol}" stroke-width="${small ? 2 : 1.6}"/>`;
    const temS = c.icon && c.icon !== "nenhum", s = ri * 2 * .74 * isz;
    inn += temS ? simbSVG(c, 50, 60, mascKey(c.icon) ? s * 1.08 : s * .92, c1, { col: contra(c1, icc), out: hal }) : monoSVG(c, 50, 60, ri * 1.25 * isz, c1, contra(c1, icc));
    if (!small) { inn += arcTxt(id + "t", nome, rt, true, fnt, h, tCol, c.sub || c.ano ? 200 : 250) + arcTxt(id + "b", c.sub || (c.ano ? "DESDE " + c.ano : ""), rt, false, fnt, h * .82, tCol, 112);
      if (c.sub || c.ano) inn += [-1, 1].map(q => `<polygon transform="translate(${50 + q * rt * Math.cos(.36)} ${60 + rt * Math.sin(.36)}) scale(.13)" points="0,-20 6,-6 21,-6 9,3 13,18 0,9 -13,18 -9,3 -21,-6 -6,-6" fill="${tCol}"/>`).join(""); }
    if (c.icon === "nenhum" && c.txt && small) inn += "";
  } else if (lay === "topo") {
    const hh = 27, bc = c2, t = contra(bc, c.tc && c.tc !== c2 ? c.tc : c1), top = shape === "coroado" || shape === "diamante" || shape === "triangulo" ? 24 : 8;
    inn = `<rect width="100" height="120" fill="${grd ? `url(#${id}g)` : c1}"/>${S0}<rect y="0" width="100" height="${top + hh}" fill="${bc}"/><rect y="${top + hh}" width="100" height="2.4" fill="${t}"/>` + (small ? "" : fitTxt(nome, 50, top + hh / 2 + 2, 74, 19, fnt, t));
    const y0 = top + hh + 3, y1 = low - (c.ano && !mid ? 9 : 0), cy = (y0 + y1) / 2 + 1, s = Math.min(y1 - y0 + 8, Math.min(62, y1 - y0 + 6) * isz * .95);
    inn += c.icon && c.icon !== "nenhum" ? simbSVG(c, 50, cy, s, c1, { col: contra(c1, icc), out: hal }) : monoSVG(c, 50, cy, s * .8, c1, contra(c1, icc));
    if (c.ano && !mid) inn += fitTxt(c.ano, 50, low - 1, 26, 8.5, fnt, tc, hal ? `stroke="${c1}" stroke-width="2.4" paint-order="stroke"` : "");
  } else if (lay === "vertical") {
    const w = 34, y0 = 13, y1 = low - 1, t = contra(c1, c.tc || c2);
    inn = `<rect width="100" height="120" fill="${c2}"/>${S0}<rect x="${50 - w / 2 - 5}" width="${w + 10}" height="120" fill="${t}"/><rect x="${50 - w / 2 - 3}" width="${w + 6}" height="120" fill="${c1}"/>` + vertTxt(small ? c.txt || nome.slice(0, 3) : nome, 50, y0, y1, w - 5, fnt, t, c.vt, 6);
    if (c.icon && c.icon !== "nenhum" && !small) inn += [18, 82].map(x => simbSVG(c, x, 34, 17, c2, { col: contra(c2, c1) })).join("");
  } else if (lay === "combo") {
    const y0 = 11, y1 = c.cn && !small ? 69 : low - 7, H = y1 - y0, cy = (y0 + y1) / 2, K = contra(c1, icc), K2 = contra(c2, c1), cb = c.cb || "frente", temS = c.icon && c.icon !== "nenhum" && c.icon !== "letra", cs = temS ? c : Object.assign({}, c, { icon: "estrela" }), T = c.txt || "FC";
    const sy = (x, y, s, o, q) => simbSVG(q || cs, x, y, s * Math.min(1.25, isz), c1, Object.assign({ col: K, out: hal }, o)), mo = (x, y, s, st, bg, col) => monoSVG(Object.assign({}, c, { txt: T, mono: st || c.mono }), x, y, s, bg || c1, col || K), c22 = Object.assign({}, c, { icon: c.icon2 });
    const qy = c.cn && !small ? 41 : 56, q1 = qy === 41 ? 25 : 33, q2 = qy === 41 ? 56 : 73, qz = qy === 41 ? .84 : 1, dois = c.icon2 && c.icon2 !== "nenhum";
    inn = `<rect width="100" height="120" fill="${grd ? `url(#${id}g)` : c1}"/>${cb === "partido" ? `<rect x="50" width="50" height="120" fill="${c2}"/>` : cb === "quartos" ? `<path d="M50 0H100V${qy}H50ZM0 ${qy}H50V120H0Z" fill="${c2}"/>` : ""}${S0}`;
    if (cb === "frente") inn += sy(50, cy - H * .08, H * .86) + mo(50, cy + H * .32, H * .44, "lado", c1, contra(c1, c.i2 && longeCor(c.i2, K) > 110 ? c.i2 : K));
    if (cb === "atras") inn += mo(50, cy, H * .84, null, c1, mix(c1, K, .5)) + sy(50, cy + 2, H * .6, { out: c1 });
    if (cb === "cima") inn += sy(50, y0 + H * .31, H * .6) + mo(50, y1 - H * .16, H * .32, "lado");
    if (cb === "baixo") inn += mo(50, y0 + H * .2, H * .32, "lado") + sy(50, y1 - H * .31, H * .56);
    if (cb === "lado") inn += sy(30, cy, 36) + `<rect x="49.2" y="${cy - 21}" width="1.8" height="42" fill="${K}"/>` + mo(69, cy, 31, T.length > 2 ? "empilhado" : null);
    if (cb === "entre") { const L = Array.from(T), a = L[0], b = L[L.length - 1]; inn += monoSVG(Object.assign({}, c, { txt: a }), 21, cy, 26, c1, K) + monoSVG(Object.assign({}, c, { txt: b }), 79, cy, 26, c1, K) + sy(50, cy, 33); }
    if (cb === "quartos") inn += `<path d="M50 0V120M0 ${qy}H100" stroke="${c3}" stroke-width="2.4"/>` + sy(30, q1, 32 * qz) + mo(70, q1, 27 * qz, "lado", c2, K2) + mo(qy === 41 ? 30 : 34, q2, 25 * qz, "lado", c2, K2) + sy(qy === 41 ? 70 : 66, q2, 29 * qz, null, dois ? c22 : cs);
    if (cb === "partido") inn += `<path d="M50 0V120" stroke="${c3}" stroke-width="2.4"/>` + sy(28.5, cy, 36) + (dois ? simbSVG(c22, 71.5, cy, 36, c2, { col: K2 }) : mo(71, cy, 30, T.length > 2 ? "empilhado" : null, c2, K2));
    if (c.cn && !small) over = ribbon(80, 16, 84, cb === "partido" || cb === "quartos" ? c3 : c2, nome, contra(cb === "partido" || cb === "quartos" ? c3 : c2, c1));
  } else if (lay === "mono") {
    inn = `<rect width="100" height="120" fill="${grd ? `url(#${id}g)` : c1}"/>${S0}` + monoSVG(c, 50, (c.sub || c.ano) && !mid ? 53 : 58, (c.txt || "").length > 2 ? 52 * isz : 56 * isz, c1, contra(c1, icc));
    if ((c.sub || c.ano) && !mid) inn += fitTxt(c.sub || c.ano, 50, low - 8, 40, 8, fnt, tc, hal ? `stroke="${c1}" stroke-width="2.4" paint-order="stroke"` : "");
  } else if (lay === "mascote") {
    inn = `<rect width="100" height="120" fill="${grd ? `url(#${id}g)` : c1}"/>${S0}<g opacity=".22" fill="${c2}">${CREST_PAT_D.raios}</g>`;
    const out = ko || "#ffffff";
    over = (c.icon && c.icon !== "nenhum" ? simbSVG(c, 50, small ? 58 : 48, (small ? 86 : 76) * Math.min(1.15, isz), c1, { out }) : monoSVG(c, 50, 48, 56, c1, contra(c1, icc))) + (small ? "" : plate(c.sub && !mid ? 92 : 95, 18, 88, c2, nome, contra(c2, c.tc && c.tc !== c2 ? c.tc : c1), true) + (c.sub && !mid ? plate(108, 8.5, 46, c1, c.sub, contra(c1, c2), true) : ""));
  } else if (lay === "faixa") {
    inn = `<rect width="100" height="120" fill="${grd ? `url(#${id}g)` : c1}"/>${S0}`;
    inn += simbSVG(c, 50, small ? 58 : 42, (small ? 66 : 54) * isz, c1, { col: contra(c1, icc), out: hal }) || monoSVG(c, 50, 42, 40 * isz, c1, contra(c1, icc));
    if (!small) { over = ribbon(79, 17, 84, c2 === c1 ? c3 : c2, nome, contra(c2, c.tc && c.tc !== c2 ? c.tc : c1)); if ((c.sub || c.ano) && !mid) inn += fitTxt(c.sub || c.ano, 50, Math.min(101, low + 2), 32, 8, fnt, tc); }
  } else if (lay === "diag") {
    const t = contra(c2, c.tc && c.tc !== c2 ? c.tc : c1);
    inn = `<rect width="100" height="120" fill="${grd ? `url(#${id}g)` : c1}"/>${S0}<g transform="rotate(-38 50 58)"><rect x="-30" y="44" width="160" height="28" fill="${t}"/><rect x="-30" y="46" width="160" height="24" fill="${c2}"/>${small ? "" : fitTxt(nome, 50, 58, 88, 18, fnt, t)}</g>`;
    if (c.icon && c.icon !== "nenhum") inn += simbSVG(c, 30, 30, 32 * Math.min(1.2, isz), c1, { col: contra(c1, icc) });
    if (c.txt) inn += fitTxt(c.txt, 66, 87, 27, 17, fnt, tc);
  } else if (lay === "letreiro") {
    bare = true; const out = ko || "#ffffff", t = contra("#0b0d12", c1), hs = c.icon && c.icon !== "nenhum";
    const wm = (s, y, h, w, f) => `<g transform="translate(50 ${y}) skewX(-8) rotate(-3) translate(-50 ${-y})">` + [[out, 9], ["#0b0d12", 5]].map(([k, q]) => fitTxt(s, 50, y, w, h, fnt, k, `stroke="${k}" stroke-width="${q}" stroke-linejoin="round"`)).join("") + fitTxt(s, 50, y, w, h, fnt, f) + `</g>`;
    over = small ? (hs ? simbSVG(c, 50, 58, 92, c1, { out, col: c1 }) : wm(c.txt || nome.slice(0, 3), 60, 60, 80, t)) : (hs ? simbSVG(c, 50, 40, 70 * Math.min(1.12, isz), "#0b0d12", { out, col: c1 }) : "") + wm(nome, hs ? 86 : 60, hs ? 30 : 42, 86, t) + (c.sub && !mid ? plate(109, 9, 48, c2, c.sub, contra(c2, c1), true) : "");
  } else { // livre: o editor detalhado de antes, com acabamento novo
    const tp = c.tpos || "baixo", ly = Math.min(101, low + 1), has = c.txt && c.icon !== "letra";
    inn = `<rect width="100" height="120" fill="${grd ? `url(#${id}g)` : c1}"/>${S0}`;
    const R = 22 * isz, mf = c.mf || c1, M = { circulo: `<circle cx="50" cy="58" r="${R}" fill="${mf}" stroke="${c3}" stroke-width="2.6"/>`, anel: `<circle cx="50" cy="58" r="${R}" fill="none" stroke="${c3}" stroke-width="2.6"/>`, losango: `<polygon points="50,${58 - R * 1.2} ${50 + R * 1.2},58 50,${58 + R * 1.2} ${50 - R * 1.2},58" fill="${mf}" stroke="${c3}" stroke-width="2.6"/>`, escudo: `<g transform="translate(${50 - R} ${58 - R * 1.15}) scale(${R / 50})" fill="${mf}" stroke="${c3}" stroke-width="${2.6 * 50 / R}">${CREST_SHAPE_D.escudo}</g>`, hexagono: `<g transform="translate(${50 - R} ${58 - R * 1.2}) scale(${R / 50})" fill="${mf}" stroke="${c3}" stroke-width="${2.6 * 50 / R}">${CREST_SHAPE_D.hexagono}</g>` }[c.med] || "";
    inn += M + simbSVG(c, 50, M ? 58 : tp === "cima" && has ? 69 : has ? (low < 93 ? 45 : 47) : 60, M ? 32 * isz : has && !small ? Math.min(low < 93 ? 46 : 52, 46 * isz) : (c.icon === "letra" ? 48 : 58) * isz, M && c.med !== "anel" ? mf : c1, { out: M ? null : hal });
    if (has && !small) { if (tp === "faixa") over += ribbon(ly - 9, 15, c.txt.length > 2 ? 62 : 52, c.c4 || c3, c.txt, contra(c.c4 || c3, c.tc || c1)); else inn += fitTxt(c.txt, 50, tp === "cima" ? 27 : ly - 5, 40, 18, fnt, tc, `stroke="${c1}" stroke-width="5" stroke-linejoin="round" paint-order="stroke"`); }
    if (c.ano && !mid) inn += fitTxt(c.ano, 50, tp === "baixo" ? 16 : ly + 4, 24, 7.5, fnt, tc, `stroke="${c1}" stroke-width="2" paint-order="stroke"`);
  }
  if (bare || lay === "mascote") over += exF; else inn += exF;
  if (bare) over = exB + over;
  // borda com contorno externo, linha interna e acabamento
  const sc = k => `transform="translate(50 60) scale(${k}) translate(-50 -60)"`;
  const line = (w, col, k) => `<g fill="none" stroke="${col}" stroke-width="${w}" stroke-linejoin="round" ${k ? sc(k) : ""}>${sh}</g>`;
  const ac = small ? "liso" : c.ac || "liso";
  const fin = { liso: "", brilho: `<path d="M-5 -5 H105 V38 C70 62 30 34 -5 66 Z" fill="#fff" opacity=".16"/>`, relevo: `<rect width="100" height="120" fill="url(#${id}r)"/>`, metal: `<rect width="100" height="120" fill="url(#${id}m)"/>` }[ac] || "";
  const bcol = CH ? `url(#${id}gold)` : ac === "metal" ? `url(#${id}b)` : c3, bw = CH ? Math.max(bwv, 6) : bwv;
  const body = bare ? "" : (bw ? (small ? "" : line(bw * 2 + 3, ko && lay !== "mascote" ? ko : mix(c3, "#000000", .75))) + line(bw * 2, bcol) : "") + `<g clip-path="url(#${id})">${inn}${fin}</g>` + (bw && !small ? line(1.1, mix(c1, "#000000", .55)) : "") + (c.bw === "dupla" ? line(1.8, c3, .9) : "");
  let ribs = ""; if (CH) ribs = ribbonSVG((SHAPE_LOW[shape] || 101) - 9, 34, `url(#${id}gold)`, "CAMPEÃO", "#2b1d00", "Arial Black, Arial, sans-serif", 8.5) + (small ? "" : `<text x="50" y="117" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-size="6.5" letter-spacing=".5" fill="#f5c542" stroke="#2b1d00" stroke-width="1.6" paint-order="stroke">${CH.comp === "Split" ? "SPLIT" : "KINGS CUP"}${CH.n > 1 ? " · " + CH.n + "x" : ""}</text>`);
  const ns = Math.max(0, Math.min(7, c.stars | 0)), out = ns && c.spos !== "dentro", stc = c.sc || "#f5c542", orn = small ? "nenhum" : c.orn || "nenhum", cor = orn === "coroa";
  const stars = ns ? Array.from({ length: ns }, (_, k) => { const q = k - (ns - 1) / 2, cx = 50 + q * (out ? 13 : 10), cy = out ? (cor ? -36 : -13) + Math.abs(q) * 1.1 : lay === "topo" ? 41 : 17, silver = c.sa === "auto" && k >= ns - (c.scup | 0); return `<polygon transform="translate(${cx} ${cy}) scale(${out ? .28 : .2})" points="0,-20 6,-6 21,-6 9,3 13,18 0,9 -13,18 -9,3 -21,-6 -6,-6" fill="${silver ? "#d9dde3" : stc}" stroke="${out ? "rgba(0,0,0,.55)" : c1}" stroke-width="4" stroke-linejoin="round"/>`; }).join("") : "";
  const oc = `fill="${stc}" stroke="rgba(0,0,0,.45)" stroke-width="1"`, ornG = orn === "louros" ? `<g ${oc}>${LAUREL}<g transform="translate(100 0) scale(-1 1)">${LAUREL}</g></g>` : orn === "asas" ? `<g fill="${c2 === "#111318" ? stc : c2}" stroke="${ko || "#ffffff"}" stroke-width="1.6" stroke-linejoin="round"><g transform="translate(6 18)">${ASA}</g><g transform="translate(94 18) scale(-1 1)">${ASA}</g></g>` : cor ? `<g ${oc} transform="translate(0 4)">${CROWN_TOP}</g>` : "";
  const px = orn === "louros" ? 15 : orn === "asas" ? 26 : small ? 4 : 7, py = small ? 4 : 7, pt = (out ? 21 : 0) + (cor ? 24 : 0) + py, vw = 100 + px * 2, vh = 120 + pt + py + (orn === "louros" ? 3 : 0), hgt = size * 1.2 * (1 + (out ? .17 : 0) + (cor ? .19 : 0));
  return `<svg class="crsvg" viewBox="${-px} ${-pt} ${vw} ${vh}" width="${size}" height="${hgt.toFixed(1)}" aria-hidden="true"><defs><clipPath id="${id}">${sh}</clipPath>${gradDef(id + "g", c.gr, c1, c.g2 || c2)}${ac === "relevo" ? `<linearGradient id="${id}r" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".24"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></linearGradient>` : ""}${ac === "metal" ? `<linearGradient id="${id}m" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".34"/><stop offset=".3" stop-color="#000" stop-opacity=".12"/><stop offset=".5" stop-color="#fff" stop-opacity=".26"/><stop offset="1" stop-color="#000" stop-opacity=".32"/></linearGradient><linearGradient id="${id}b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${mix(c3, "#ffffff", .7)}"/><stop offset=".35" stop-color="${c3}"/><stop offset=".55" stop-color="${mix(c3, "#ffffff", .5)}"/><stop offset="1" stop-color="${mix(c3, "#000000", .4)}"/></linearGradient>` : ""}${CH ? `<linearGradient id="${id}gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3b0"/><stop offset=".45" stop-color="#f5c542"/><stop offset="1" stop-color="#a8720c"/></linearGradient>` : ""}</defs>${ornG}${body}${over}${stars}${ribs}</svg>`;
}

/* ---------- uniformes ---------- */
const SEED = (() => { let s = 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
Object.assign(KIT_PAT_D, {
  garras: [[14, 0], [27, 4], [40, 0], [53, 5]].map(([x, d]) => `<path d="M${x + 24} ${2 + d} C${x + 20} 30 ${x + 12} 60 ${x - 6} ${96 - d} C${x + 6} 64 ${x + 13} 32 ${x + 17} ${8 + d} Z"/>`).join(""),
  estilhaco: Array.from({ length: 34 }, () => { const x = SEED() * 100, y = SEED() * 100, a = 6 + SEED() * 14; return `<polygon opacity="${(.35 + SEED() * .65).toFixed(2)}" points="${x.toFixed(0)},${y.toFixed(0)} ${(x + a).toFixed(0)},${(y - a * SEED()).toFixed(0)} ${(x + a * SEED()).toFixed(0)},${(y + a).toFixed(0)}"/>`; }).join(""),
  topografico: `<g fill="none" stroke="currentColor" stroke-width="1.1">${[[34, 30], [68, 72]].map(([x, y], j) => [6, 11, 17, 24, 32, 41, 51].map((r, i) => `<path d="M${x - r} ${y} C${x - r * 1.1} ${y - r * .9} ${x - r * .2} ${y - r * 1.2} ${x + r * .5} ${y - r * .8} S${x + r * 1.2} ${y + r * .5} ${x + r * .4} ${y + r * .8} S${x - r * .9} ${y + r * .9} ${x - r} ${y} Z"/>`).join("")).join("")}</g>`,
  escamas: `<g fill="none" stroke="currentColor" stroke-width="1.3">${Array.from({ length: 120 }, (_, q) => { const r = Math.floor(q / 10), x = q % 10 * 11 + (r % 2 ? 5.5 : 0) - 3, y = r * 8.4; return `<path d="M${x - 5.5} ${y} A5.5 5.8 0 0 0 ${x + 5.5} ${y}"/>`; }).join("")}</g>`,
  pinceladas: [[8, 26, 9], [2, 44, 6], [14, 58, 10], [0, 76, 7]].map(([x, y, h]) => `<path d="M${x} ${y + 8} L${x + 12} ${y + 2} L${x + 40} ${y - 3} L${x + 74} ${y - 10} L${x + 92} ${y - 11} L${x + 84} ${y - 7} L${x + 96} ${y - 5} L${x + 78} ${y - 2 + h * .3} L${x + 88} ${y + h * .4} L${x + 44} ${y + h} L${x + 18} ${y + h + 5} L${x + 24} ${y + h + 1} L${x + 4} ${y + h + 6} Z"/>`).join(""),
  ondasjp: `<g fill="none" stroke="currentColor" stroke-width="1">${Array.from({ length: 63 }, (_, q) => { const r = Math.floor(q / 7), x = q % 7 * 17 + (r % 2 ? 8.5 : 0), y = r * 12 + 8; return [8.5, 5.8, 3].map(a => `<path d="M${x - a} ${y} A${a} ${a} 0 0 1 ${x + a} ${y}"/>`).join(""); }).join("")}</g>`,
  triangulos: Array.from({ length: 80 }, (_, q) => { const r = Math.floor(q / 10), x = q % 10 * 11, y = r * 12, o = [1, .55, .25, .8, .4][(q * 7 + r * 3) % 5]; return `<polygon opacity="${o}" points="${r % 2 ? `${x},${y} ${x + 11},${y} ${x + 5.5},${y + 12}` : `${x},${y + 12} ${x + 11},${y + 12} ${x + 5.5},${y}`}"/>`; }).join(""),
  meiotom: Array.from({ length: 180 }, (_, q) => { const r = Math.floor(q / 15), x = q % 15 * 7 + (r % 2 ? 3.5 : 0), y = 14 + r * 7.2; return `<circle cx="${x}" cy="${y.toFixed(1)}" r="${(.3 + r * .32).toFixed(2)}"/>`; }).join(""),
  chamas: `<path d="M0 100 V66 C6 74 10 68 9 56 C18 64 18 76 24 72 C32 66 24 52 32 40 C36 54 44 60 42 70 C50 66 48 54 54 46 C58 58 64 62 62 72 C70 68 66 56 74 44 C76 58 84 64 82 72 C90 70 90 62 92 56 C94 64 98 66 100 64 V100 Z"/>`,
  raio: `<polygon points="64,2 28,54 48,54 34,98 76,42 54,42 72,2"/>`,
  losangos: Array.from({ length: 54 }, (_, q) => { const r = Math.floor(q / 6), x = q % 6 * 18 + (r % 2 ? 9 : 0) + 3, y = r * 12; return `<polygon points="${x},${y - 10} ${x + 7},${y} ${x},${y + 10} ${x - 7},${y}"/>`; }).join(""),
  circulos: `<g fill="none" stroke="currentColor" stroke-width="2.2">${[8, 17, 26, 35, 44, 53, 62].map(r => `<circle cx="50" cy="52" r="${r}"/>`).join("")}</g>`,
  pixel: Array.from({ length: 120 }, (_, q) => { const x = q % 12 * 8.6, y = Math.floor(q / 12) * 9; return SEED() < .22 + y / 170 ? `<rect x="${x.toFixed(1)}" y="${y}" width="8.8" height="9.2" opacity="${(.4 + SEED() * .6).toFixed(2)}"/>` : ""; }).join(""),
  teia: `<g fill="none" stroke="currentColor" stroke-width="1.1">${Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return `<path d="M50 40 L${(50 + Math.cos(a) * 90).toFixed(0)} ${(40 + Math.sin(a) * 90).toFixed(0)}"/>`; }).join("")}${[10, 21, 33, 46, 60].map(r => `<polygon points="${Array.from({ length: 24 }, (_, i) => { const a = i * Math.PI / 12, q = i % 2 ? r * .86 : r; return (50 + Math.cos(a) * q).toFixed(1) + "," + (40 + Math.sin(a) * q).toFixed(1); }).join(" ")}"/>`).join("")}</g>`
});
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
const KBODY = "M36 6 L25 10 C18 12.5 14.5 16 12.5 22 L3 41 L16.5 48 L23.5 36.5 C24.5 54 24 76 22 95 C40 98.5 60 98.5 78 95 C76 76 75.5 54 76.5 36.5 L83.5 48 L97 41 L87.5 22 C85.5 16 82 12.5 75 10 L64 6 C60 12.5 40 12.5 36 6 Z";
const KSLV = ["M25 10 C18 12.5 14.5 16 12.5 22 L3 41 L16.5 48 L23.5 36.5 C23.3 27 24 17 27.5 9 Z", "M75 10 C82 12.5 85.5 16 87.5 22 L97 41 L83.5 48 L76.5 36.5 C76.7 27 76 17 72.5 9 Z"];
const FORN = { seta: `<path d="M0 0 L6 3.4 L12 0 V2.6 L6 6 L0 2.6 Z"/>`, onda: `<path d="M0 3.4 C3 -1 6 -1 12 1 C8 1 6 6.4 0 3.4 Z"/>`, orbe: `<circle cx="6" cy="3" r="3"/><path d="M0 3 H12" stroke="currentColor" stroke-width=".9"/>`, tri: `<path d="M0 6 L3 0 L6 6 Z M6 6 L9 0 L12 6 Z"/>` };
function kitLayers(k, id) { // corpo da camisa em 100x100 (também vira a textura das bolinhas no campo)
  const c1 = k.c1 || "#f5c542", c2 = k.c2 || "#111318", c3 = k.c3 || null, grd = k.gr && k.gr !== "nenhum", tom = k.ton ? (Math.abs(lum(c1) - lum(c2)) > .3 ? mix(c1, c2, .24) : mix(c1, c2, .5)) : c2;
  const wide = 'transform="translate(50 0) scale(1.17 1.03) translate(-50 0)"', soMangas = k.pat === "mangas" ? `<g fill="${c2}"><path d="${KSLV[0]}"/><path d="${KSLV[1]}"/></g>` : "";
  const p1 = soMangas || (k.pat === "gola" ? "" : `<g ${wide} fill="${tom}" color="${tom}">${KIT_PAT_D[k.pat] || ""}</g>`), p2 = c3 && k.pat2 && k.pat2 !== "liso" ? `<g ${wide} fill="${c3}" color="${c3}">${KIT_PAT_D[k.pat2] || ""}</g>` : "";
  return { defs: grd ? gradDef(id + "g", k.gr, c1, k.g2 || c2) : "", layers: `<rect width="100" height="100" fill="${grd ? `url(#${id}g)` : c1}"/>${p1}${p2}${(k.ex || []).filter(e => e.t === "d").map(e => { const q = e.c || c3 || c2; return `<g ${wide} fill="${q}" color="${q}">${KIT_PAT_D[e.v] || ""}</g>`; }).join("")}${k.cm ? `<g fill="${k.cm}"><path d="${KSLV[0]}"/><path d="${KSLV[1]}"/></g>` : ""}` };
}
function kitSVG(k, size, num, crest, o) {
  k = k || {}; o = o || {}; const id = "kt" + (CREST_N++), L = kitLayers(k, id), c1 = k.c1 || "#f5c542", c2 = k.c2 || "#111318", back = !!o.back, big = size >= 90, tiny = size < 50, base = k.gr && k.gr !== "nenhum" ? mix(c1, k.g2 || c2, .5) : c1;
  const gc = k.gc || c2, pc = k.pu ? k.pc || k.c3 || c2 : k.pat === "gola" ? c2 : null, nf = k.nf || "display", nc = k.pat === "centro" && !k.ton && !back ? contra(c2, k.num || "#ffffff", c1) : k.num || "#ffffff", sig = crest && crest.txt || (k.nvt || "").slice(0, 3), dkg = mix(gc, "#000000", .35);
  // texto sobre desenho contrastado ganha contorno para continuar legível
  const cheio = !k.ton && k.pat && !["liso", "gola", "mangas", "ombros"].includes(k.pat) || k.c3 && k.pat2 && k.pat2 !== "liso";
  const otl = (cr, w) => cheio && (Math.abs(lum(cr) - lum(c2)) < .3 || Math.abs(lum(cr) - lum(base)) < .3) ? `stroke="${lum(cr) > .5 ? mix(lum(c1) < lum(c2) ? c1 : c2, "#000000", .35) : "#ffffff"}" stroke-width="${w || 1.8}" stroke-linejoin="round" paint-order="stroke"` : "";
  // gola
  const inner = back ? "" : `<path d="M36 6 C40 12.5 60 12.5 64 6 C58 3.6 42 3.6 36 6 Z" fill="${mix(c1, "#000000", .55)}"/>`;
  const GO = back ? `<path d="M35.5 6.2 C42 10 58 10 64.5 6.2 L62.5 4.6 C56 7 44 7 37.5 4.6 Z" fill="${gc}"/>` : {
    redonda: `<path d="M34.4 6.6 C39.5 15.6 60.5 15.6 65.6 6.6 L62.6 5.4 C58 12 42 12 37.4 5.4 Z" fill="${gc}"/>`,
    v: `<path d="M34.6 6.4 L50 23.5 L65.4 6.4 L62.4 5.2 L50 18.6 L37.6 5.2 Z" fill="${gc}"/><path d="M37.6 5.2 L50 18.6 L62.4 5.2 C58 3.4 42 3.4 37.6 5.2 Z" fill="${mix(c1, "#000000", .55)}"/>`,
    cruzada: `<path d="M37.6 5.2 L52 20 L62.4 5.2 C58 3.4 42 3.4 37.6 5.2 Z" fill="${mix(c1, "#000000", .55)}"/><path d="M65.6 6.6 L52 24 L46 18.6 L62.4 5.2 Z" fill="${dkg}"/><path d="M34.4 6.6 L53 24.6 L56 20 L37.6 5.2 Z" fill="${gc}"/>`,
    cordao: `<path d="M36 4.6 L50 14.4 L43.4 22.6 L32.4 9.6 Z" fill="${gc}"/><path d="M64 4.6 L50 14.4 L56.6 22.6 L67.6 9.6 Z" fill="${gc}"/><path d="M50 14 V29" stroke="${mix(c1, "#000000", .5)}" stroke-width="3"/><path d="M47.5 17 L52.5 20 M52.5 17 L47.5 20 M47.5 21.5 L52.5 24.5 M52.5 21.5 L47.5 24.5 M47.5 26 L45.5 33 M52.5 26 L54.5 33" stroke="${contra(c1, gc)}" stroke-width="1" fill="none"/>`,
    polo: `<path d="M48.4 14 h3.2 v15 h-3.2z" fill="${gc}"/><path d="M36 4.6 L50 14.4 L43.4 22.6 L32.4 9.6 Z" fill="${gc}"/><path d="M64 4.6 L50 14.4 L56.6 22.6 L67.6 9.6 Z" fill="${gc}"/><path d="M36 4.6 L50 14.4 L64 4.6" fill="none" stroke="${dkg}" stroke-width=".9"/><circle cx="50" cy="19" r=".9" fill="${c1}"/><circle cx="50" cy="25" r=".9" fill="${c1}"/>`,
    mandarim: `<path d="M35 7 C40 14.6 47 15 49.2 14.6 L49.2 9.4 C44 9 41 7.6 37.6 3.2 Z" fill="${gc}"/><path d="M65 7 C60 14.6 53 15 50.8 14.6 L50.8 9.4 C56 9 59 7.6 62.4 3.2 Z" fill="${gc}"/><path d="M50 14 V24" stroke="${gc}" stroke-width="1.6"/>` }[k.gl] || (k.gc || k.pat === "gola" ? `<path d="M35.2 6.4 C40 14.2 60 14.2 64.8 6.4 L63 5.6 C58.5 12.4 41.5 12.4 37 5.6 Z" fill="${gc}"/>` : "");
  const trim = pc ? `<g fill="${pc}"><path d="M3 41 L16.5 48 L18.6 44.6 L4.9 37.2 Z"/><path d="M97 41 L83.5 48 L81.4 44.6 L95.1 37.2 Z"/><path d="M22 95 C40 98.5 60 98.5 78 95 L77.7 91.6 C60 95 40 95 22.3 91.6 Z"/></g>` : "";
  const d2 = c2;
  const om = { fita: `<g fill="none" stroke="${d2}" stroke-width="3.6"><path d="M31 8 C22 12 16 18 6.5 37.5"/><path d="M69 8 C78 12 84 18 93.5 37.5"/></g>`, dupla: `<g fill="none" stroke="${d2}" stroke-width="1.7"><path d="M31 7.6 C21.5 11.4 15 18 5.4 37.6"/><path d="M32.4 10.6 C24 14 18.6 20 9 39.6"/><path d="M69 7.6 C78.5 11.4 85 18 94.6 37.6"/><path d="M67.6 10.6 C76 14 81.4 20 91 39.6"/></g>`,
    sigla: tiny ? "" : [[17, 25, -58], [83, 25, 58]].map(([x, y, r]) => `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-14" y="-3.6" width="28" height="7.2" fill="${d2}"/>${fitTxt([sig, sig, sig].join(" · "), 0, 0, 26, 5.4, nf, contra(d2, c1))}</g>`).join(""), estrelas: [0, 1, 2].map(i => [1, -1].map(q => `<polygon points="${starPts(50 + q * (27 + i * 6.4), 15 + i * 7.6, 2.8, 1.2, 5)}" fill="${d2}"/>`).join("")).join("") }[k.om] || "";
  const la = { lisa: `<g fill="${d2}"><path d="M23.5 36.5 C24.5 54 24 76 22 95 L27.6 95.8 C29.4 76 29 54 25.4 38 Z"/><path d="M76.5 36.5 C75.5 54 76 76 78 95 L72.4 95.8 C70.6 76 71 54 74.6 38 Z"/></g>`, dupla: `<g fill="none" stroke="${d2}" stroke-width="1.5"><path d="M25.4 40 C27 60 26.6 78 25 95"/><path d="M28.4 44 C29.8 60 29.4 78 28 95"/><path d="M74.6 40 C73 60 73.4 78 75 95"/><path d="M71.6 44 C70.2 60 70.6 78 72 95"/></g>`, nome: tiny ? "" : [[26.6, -90], [73.4, 90]].map(([x, r]) => `<g transform="translate(${x} 68) rotate(${r})"><rect x="-28" y="-3" width="56" height="6" fill="${d2}"/>${fitTxt(k.nvt || sig, 0, 0, 46, 5, nf, contra(d2, c1))}</g>`).join("") }[k.la] || "";
  // marca d'água gigante e nome na vertical
  const wmC = lum(base) > .5 ? "#000000" : "#ffffff";
  const wmT = () => `<g opacity=".13">${fitTxt(sig, 50, 60, 66, 62, crest.fnt || nf, wmC)}</g>`, wmS = () => { const m = mascKey(crest.icon), sb = SIMB_ART[crest.icon], tint = lum(base) > .5 ? "#000000" : "#ffffff"; return sb ? `<g transform="translate(22 34) scale(.58)" opacity=".16">${simbArt(crest.icon, { c: tint, line: base, eye: base, c2: tint })}</g>` : m ? `<g transform="translate(22 34) scale(.58)" opacity=".2">${mascArt(m, { c: lum(base) > .5 ? "#000000" : "#ffffff", line: base, eye: base, c2: base })}</g>` : `<g transform="translate(50 62) scale(1.35) translate(-50 -60)" fill="${wmC}" stroke="${wmC}" opacity=".13">${(crestIcons(base)[crest.icon] || "").replace("LETRA", "")}</g>`; }, wm = tiny || !crest ? "" : k.wm === "sigla" ? wmT() : k.wm === "simbolo" ? wmS() : k.wm === "ambos" ? wmT() + wmS() : "";
  const nvT = Array.from((k.nvt || "").replace(/\s/g, "")), nvx = (k.la && k.la !== "nenhum" ? { esq: 33, dir: 67, centro: 50 } : { esq: 30.5, dir: 69.5, centro: 50 })[k.nv], nvC = k.nv === "centro" && k.pat === "centro" && !k.ton ? contra(c2, c1) : contra(base, k.num || c2);
  const nv = nvx && nvT.length && !back && size >= 40 ? vertTxt(k.nvt, nvx, k.nv === "centro" ? (k.sp ? 51 : 27) : k.sp ? 51 : 38, 90, k.nv === "centro" ? 14 : 6.4, nf, nvC, k.vt, 8, k.nv === "centro" ? "" : otl(nvC)) : "";
  const exk = b => back || size < 40 ? "" : `<g clip-path="url(#${id})">${exSVG(k, (k.ex || []).filter(e => !!e.b === !!b), base, nf, size < 60)}</g>`;
  // volume do tecido
  const vol = `<linearGradient id="${id}s"><stop offset="0" stop-color="#000" stop-opacity=".34"/><stop offset=".2" stop-color="#000" stop-opacity=".02"/><stop offset=".38" stop-color="#fff" stop-opacity=".1"/><stop offset=".62" stop-color="#fff" stop-opacity=".02"/><stop offset=".82" stop-color="#000" stop-opacity=".05"/><stop offset="1" stop-color="#000" stop-opacity=".38"/></linearGradient>`;
  const fold = tiny ? "" : `<g fill="none" stroke="#000" stroke-linecap="round" opacity=".17"><path d="M24 40 C30 46 34 48 41 49" stroke-width="1.6"/><path d="M76 40 C70 46 66 48 59 49" stroke-width="1.6"/><path d="M24 90 C32 84 38 82 46 83" stroke-width="1.4"/><path d="M75 82 C68 78 64 77 57 79" stroke-width="1.3"/><path d="M13 27 C15 32 16 37 15.5 44" stroke-width="1.2"/><path d="M87 27 C85 32 84 37 84.5 44" stroke-width="1.2"/></g><g fill="none" stroke="#fff" stroke-linecap="round" opacity=".13"><path d="M25 43 C31 49 35 51 42 52" stroke-width="1.2"/><path d="M75 43 C69 49 65 51 58 52" stroke-width="1.2"/></g>`;
  const seam = `<g fill="none" stroke="#000" stroke-opacity=".28" stroke-width=".9"><path d="M27.5 9 C24 17 23.3 27 23.5 36.5"/><path d="M72.5 9 C76 17 76.7 27 76.5 36.5"/></g>`;
  // aplicações: escudo, marca, patrocínio, números
  const cr = !back && crest && !k.nb && size >= 34 ? (() => { const w = big ? 12.5 : 14, s = crestSVG(Object.assign({}, crest, { stars: size >= 90 ? crest.stars : 0, __ch: null }), 40), vb = (s.match(/viewBox="([^"]+)"/) || [])[1].split(" ").map(Number), h = w * vb[3] / vb[2]; return s.replace(/width="[\d.]+" height="[\d.]+"/, `x="${65.5 - w / 2}" y="${27 - h / 2}" width="${w}" height="${h.toFixed(1)}"`); })() : "";
  const fm = k.fn && typeof marcaDe === "function" && marcaDe(k.fn), fC = contra(base, nc), fo = !back && k.fn && size >= 60 ? fm && fm.r ? `<g transform="translate(26 17.4) scale(.58)">${marcaG(k.fn, fC, base)}</g>` : `${fm && fm.s ? `<g transform="translate(29.6 17.4) scale(.28)">${marcaG(k.fn, fC, base)}</g>` : ""}<g${fm && fm.i ? ` transform="translate(33 26.5) skewX(-12) translate(-33 -26.5)"` : ""}>${fitTxt(k.fn, 33, 26.5, 15, fm && fm.s ? 4.6 : 5.6, fm && fm.l || "sans", fC, otl(fC, 1))}</g>` : !back && FORN[k.fo] && size >= 60 ? `<g transform="translate(29.5 24) scale(.82)" fill="${contra(base, nc)}" color="${contra(base, nc)}">${FORN[k.fo]}</g>` : "";
  const spC = k.spc || contra(base, nc), spT = String(k.sp || "").toUpperCase(), spy = 43;
  const spw = Math.min(42, 8 + spT.length * 4.6);
  const lgS = size >= 60 && typeof marcaTem === "function" && marcaTem(spT), sp = !spT || back || size < 50 ? "" : lgS ? `<g transform="translate(42.7 27) scale(.61)">${marcaG(spT, spC, contra(spC, base))}</g>${k.sps === "placa" ? `<rect x="${50 - spw / 2}" y="42" width="${spw}" height="8.6" rx="1.2" fill="${spC}"/>` : ""}<g${k.sps === "inclinado" ? ` transform="translate(50 46.4) skewX(-12) translate(-50 -46.4)"` : ""}>${fitTxt(spT, 50, 46.4, k.sps === "placa" ? spw - 4 : 42, k.sps === "placa" ? 7.4 : 8.8, k.sps === "inclinado" ? "russo" : "sans", k.sps === "placa" ? contra(spC, base) : spC, k.sps === "placa" ? "" : otl(spC))}</g>` : k.sps === "placa" ? `<rect x="${50 - spw / 2}" y="${spy - 5}" width="${spw}" height="10" rx="1.4" fill="${spC}"/>${fitTxt(spT, 50, spy, spw - 5, 8.4, "sans", contra(spC, base))}` : k.sps === "contorno" ? `<rect x="${50 - spw / 2}" y="${spy - 5}" width="${spw}" height="10" rx="5" fill="none" stroke="${spC}" stroke-width="1.1"/>${fitTxt(spT, 50, spy, spw - 7, 7.6, "sans", spC, otl(spC))}` : k.sps === "inclinado" ? `<g transform="translate(50 ${spy}) skewX(-14) translate(-50 ${-spy})">${fitTxt(spT, 50, spy, 42, 11, "russo", spC, otl(spC))}</g>` : fitTxt(spT, 50, spy, 42, 10.5, "sans", spC, otl(spC));
  const nst = !k.nc && otl(nc, 4) || `stroke="${k.nc || (Math.abs(lum(nc) - lum(base)) < .25 ? contra(nc, "#000000") : "none")}" stroke-width="${k.nc ? 2.4 : 1.6}" stroke-linejoin="round" paint-order="stroke"`, N = num === "" ? "" : String(num || 10);
  const nome = back ? fitTxt(String(o.nome || "").toUpperCase(), 50, 22, 38, 8, nf, nc, nst) + fitTxt(N, 50, 52, 38, 50, nf, nc, nst) + (k.sp2 && size >= 60 ? fitTxt(k.sp2.toUpperCase(), 50, 84, 30, 6.4, "sans", spC) : "")
    : !N || k.np === "nenhum" ? "" : k.np === "peito" && size >= 50 ? fitTxt(N, 36, k.fo && k.fo !== "nenhum" ? 33 : 28, 12, 11, nf, nc, nst) : fitTxt(N, nv && k.nv === "esq" ? 54 : nv && k.nv === "dir" ? 46 : 50, spT && size >= 50 ? 70 : nv && k.nv === "centro" ? 200 : 62, 32, spT && size >= 50 ? 26 : 34, nf, nc, nst);
  const ch = k.__ch && size >= 34 ? `<g transform="translate(88 31) rotate(28)"><circle r="4.6" fill="#f5c542" stroke="#7a5300" stroke-width="1"/><polygon points="${starPts(0, .3, 3, 1.3, 5)}" fill="#7a5300"/></g>` : "";
  return `<svg class="kitsvg" viewBox="0 0 100 100" width="${size}" height="${size}" aria-hidden="true"><defs><clipPath id="${id}"><path d="${KBODY}"/></clipPath>${L.defs}${vol}</defs>${inner}<g clip-path="url(#${id})">${L.layers}${wm}${exk(1)}${la}${om}${trim}<rect width="100" height="100" fill="url(#${id}s)"/>${fold}${seam}</g><path d="${KBODY}" fill="none" stroke="rgba(0,0,0,.6)" stroke-width="1.3" stroke-linejoin="round"/>${GO}${fo}${cr}${ch}${sp}${nv}${nome}${exk(0)}</svg>`;
}
// uniforme completo: camisa, calção e meião
function kitFull(k, w, num, crest, o) {
  k = k || {}; const c1 = k.c1 || "#f5c542", sh = k.sh || c1, s2 = k.sh2 || k.c2 || "#111318", mi = k.mi || c1, m2 = k.mi2 || k.c2 || "#111318", id = "kf" + (CREST_N++), nc = contra(sh, k.num || s2);
  const cam = kitSVG(k, 200, num, crest, o).replace(/width="200" height="200"/, 'x="0" y="0" width="100" height="100"');
  const SH = "M24 90 C40 93 60 93 76 90 L83 128 C73 132 62 132 53 130 L50 108 L47 130 C38 132 27 132 17 128 Z", ME = x => `M${x - 6.5} 140 C${x - 3} 141.4 ${x + 3} 141.4 ${x + 6.5} 140 L${x + 5.4} 168 C${x + 5} 174 ${x - 5} 174 ${x - 5.4} 168 Z`;
  return `<svg class="kitfull" viewBox="0 0 100 176" width="${w}" height="${Math.round(w * 1.76)}" aria-hidden="true"><defs><linearGradient id="${id}"><stop offset="0" stop-color="#000" stop-opacity=".34"/><stop offset=".3" stop-color="#fff" stop-opacity=".08"/><stop offset=".5" stop-color="#000" stop-opacity=".22"/><stop offset=".7" stop-color="#fff" stop-opacity=".06"/><stop offset="1" stop-color="#000" stop-opacity=".36"/></linearGradient><clipPath id="${id}c"><path d="${SH}"/></clipPath></defs>
  <g clip-path="url(#${id}c)"><rect y="86" width="100" height="50" fill="${sh}"/><path d="M24 90 L17 128 L22.5 130 L28.5 90 Z M76 90 L83 128 L77.5 130 L71.5 90 Z" fill="${s2}"/><rect y="86" width="100" height="50" fill="url(#${id})"/></g><path d="${SH}" fill="none" stroke="rgba(0,0,0,.6)" stroke-width="1.2" stroke-linejoin="round"/>${o && o.back ? "" : fitTxt(String(num || 10), 32, 120, 11, 11, k.nf || "display", nc)}
  ${[33, 67].map((x, i) => `<clipPath id="${id}m${i}"><path d="${ME(x)}"/></clipPath><g clip-path="url(#${id}m${i})"><rect x="${x - 8}" y="138" width="16" height="38" fill="${mi}"/><rect x="${x - 8}" y="143" width="16" height="2.6" fill="${m2}"/><rect x="${x - 8}" y="147.4" width="16" height="2.6" fill="${m2}"/><rect x="${x - 7}" y="138" width="14" height="38" fill="url(#${id})"/></g><path d="${ME(x)}" fill="none" stroke="rgba(0,0,0,.6)" stroke-width="1.2"/>`).join("")}${cam}</svg>`;
}
const CREST_LBL = {
  shape: ["Escudo", "Redondo", "Hexágono", "Diamante", "Flâmula", "Brasão", "Oval", "Quadrado", "Clássico", "Angular", "Coroado", "Losango arredondado", "Pentágono", "Octógono", "Gota", "Arco", "Seta", "Medieval", "Estrela", "Triângulo", "Coração", "Retrô", "Inglês", "Bandeira", "Pontudo", "Selo", "Cápsula"],
  pat: ["Liso", "Listras", "Diagonal", "Metade", "Faixa", "Xadrez", "Listras horizontais", "Cruz", "Chevron", "Quartos", "Aro", "Diagonal dupla", "Triângulo", "Bolinhas", "Ondas", "Raios de sol", "Losangos", "Faixa vertical", "Xis", "Moldura interna", "Metade horizontal", "Canto", "Zigue-zague", "Traços finos", "Estrelas", "Grade", "Meia-lua", "Faixas duplas", "Listras finas", "Diagonal invertida", "Topo", "Base", "Terço lateral"],
  icon: ["Coroa", "Raio", "Estrela", "Bola", "Chama", "Olho", "Garra", "Foguete", "Troféu", "Âncora", "Espadas", "Coração", "Lua", "Sol", "Montanha", "Onda", "Gema", "Asas", "Caveira", "Touro", "Trevo", "Flor", "Árvore", "Castelo", "Torre", "Martelo", "Tridente", "Flecha", "Alvo", "Chave", "Cometa", "Planeta", "Ouros", "Paus", "Espada (naipe)", "Infinito", "Pássaro", "Peixe", "Folha", "Pena", "Capacete viking", "Dado", "Gol", "Campo", "Medalha", "Cruz", "Floco de neve", "Nota musical", "Lobo", "Águia", "Cobra", "Raio duplo", "Pirâmide", "Monograma (a sigla no centro)", "Nenhum"],
  med: ["Nenhum (só o símbolo)", "Círculo", "Anel", "Losango", "Mini escudo", "Hexágono"],
  isz: ["Médio", "Pequeno", "Grande", "Gigante"],
  tpos: ["Embaixo", "Em cima", "Numa faixa"],
  fnt: ["Condensada", "Clássica (serifa)", "Pesada", "Manuscrita"],
  bw: ["Normal", "Fina", "Grossa", "Dupla", "Sem borda"],
  gr: ["Sem gradiente", "De cima para baixo", "De lado", "Diagonal", "Do centro para fora"],
  tor: ["Mosaico com o escudo", "Listras", "Xadrez", "Ola (onda)", "Bandeiras", "Sinalizadores"]
};
const KIT_NAMES = ["Lisa", "Listras verticais", "Listras horizontais", "Faixa diagonal", "Metade", "Xadrez", "Gola e punhos", "Faixa central", "Ombros", "V no peito", "Listras finas", "Degradê", "Faixas laterais", "Faixa no peito", "Bicolor diagonal", "Chevron duplo", "Quadros grandes", "Mangas", "Bolinhas", "Zigue-zague", "Ondas", "Faixa diagonal dupla", "Xis", "Barra inferior", "Colete", "Listras grossas", "Listras horizontais finas", "Estrela no peito", "Faixa diagonal invertida", "Metade horizontal", "Quadriculado fino", "Camuflado", "Traços finos", "Cruz", "Grade"];
const KIT_GOLA_LBL = ["Padrão", "Redonda", "Gola V", "Polo"], KIT_FONT_LBL = ["Condensada", "Clássica (serifa)", "Pesada"];
/* ===== estúdio do clube: identidade completa (escudo, uniformes, cores e torcida) ===== */
CREST_LBL.icon.push("Tigre", "Pantera", "Leão", "Urso", "Gorila", "Javali", "Raposa", "Coruja", "Tubarão", "Dragão", "Rei", "Samurai");
CREST_LBL.fnt.push("Impacto", "Universitária", "Gótica", "Militar", "Bloco", "Tecnológica", "Imperial", "Velocidade");
KIT_NAMES.push("Garras", "Estilhaços", "Curvas de nível", "Escamas", "Pinceladas", "Ondas japonesas", "Triângulos", "Meio-tom", "Chamas", "Raio", "Losangos", "Círculos", "Pixels", "Teia");
KIT_GOLA_LBL.push("Mandarim", "Cruzada"); KIT_FONT_LBL.push(...CREST_LBL.fnt.slice(4));
const LAY_LBL = { anel: "Nome no anel", mascote: "Mascote com placa", topo: "Nome no topo", vertical: "Nome na vertical", mono: "Só a sigla", faixa: "Nome na fita", diag: "Faixa diagonal", letreiro: "Letreiro sem escudo", livre: "Símbolo e sigla", combo: "Sigla com símbolo" };
const COMBO_LBL = { frente: "Sigla na frente", atras: "Sigla ao fundo", cima: "Símbolo em cima", baixo: "Símbolo embaixo", lado: "Lado a lado", entre: "Símbolo entre as letras", quartos: "Quatro partes", partido: "Meio a meio" };
const MONO_LBL = ["Entrelaçada", "Empilhada", "Lado a lado", "Em escada", "Letra central"];
const SUBTABS = {
  comb: [["sig", "Sigla com símbolo"], ["des", "Desenhos"], ["esc", "Itens no escudo"], ["cam", "Itens na camisa"]],
  escudo: [["comp", "Composição"], ["forma", "Formato"], ["simb", "Símbolo"], ["sigla", "Sigla"], ["texto", "Textos e letra"], ["fundo", "Desenho do fundo"], ["acab", "Borda e acabamento"], ["estre", "Enfeites"]],
  camisa: [["modelo", "Modelo"], ["gola", "Gola e mangas"], ["det", "Detalhes"], ["nome", "Nome na vertical"], ["num", "Número"], ["calcao", "Calção e meião"]]
};
const clubPal = m => { const c = m.crest || {}, k = m.kit || {}; return [c.c1 || "#f5c542", c.c2 || "#111318", c.i2 || k.num || "#ffffff"]; };
function clubNow(m) { return { crest: Object.assign({}, m.crest), kit: Object.assign({}, m.kit), kit2: Object.assign({}, m.kit2 || awayKit(m.kit)) }; }
// guarda o visual anterior para o botão Desfazer
function clubUndo() { const s = JSON.stringify(["crest", "kit", "kit2", "kit3", "kitg"].map(f => D[f])); UI.undo = UI.undo || []; if (UI.undo[UI.undo.length - 1] !== s) UI.undo.push(s); if (UI.undo.length > 30) UI.undo.shift(); }
function clubUndoKings(mi) { const m = mgrOf(mi), s = JSON.stringify(clubNow(m)); UI.undo = (UI.undo || []).filter(x => x.mi === mi); if (!UI.undo.length || UI.undo[UI.undo.length - 1].s !== s) UI.undo.push({ mi, s }); if (UI.undo.length > 30) UI.undo.shift(); }
// itens extras (aba Combinar)
const exAlvo = (m, w) => w === "crest" ? m.crest || {} : (UI.kitTab === 2 ? m.kit2 || awayKit(m.kit) : m.kit) || {};
function exPut(mi, w, L) { clubUndo(mi); (w === "crest" ? setCrest : setKit)(mi, { ex: L }); }
function clubEx(a, b) {
  if (!/^(combo|exadd|exdel|exsel|exset|exmove)$/.test(a)) return false;
  const mi = +b.dataset.mi, w = b.dataset.w, m = mgrOf(mi);
  if (a === "combo") { const c = m.crest || {}; clubUndo(mi); setCrest(mi, { lay: "combo", cb: b.dataset.v, nome: c.nome || limpaTxt(m.team, 18).toUpperCase(), txt: c.txt || siglaDe(m.team), icon: !c.icon || c.icon === "nenhum" || c.icon === "letra" ? "estrela" : c.icon }); return true; }
  const L = (exAlvo(m, w).ex || []).map(e => Object.assign({}, e)), i = Math.min(UI.exi || 0, Math.max(0, L.length - 1));
  if (a === "exsel") { UI.exi = +b.dataset.k; render(true); return true; }
  if (a === "exadd") {
    if (L.length >= 5) { toast("O limite é de 5 itens. Apague um para somar outro."); return true; }
    const t = b.dataset.t, cam = w === "kit"; UI.exi = L.length;
    L.push({ t, v: t === "s" ? "estrela" : t === "t" ? (m.crest && m.crest.txt || siglaDe(m.team)) : "diagonalinv", x: cam && t === "s" ? 38 : 50, y: cam ? (t === "s" ? 33 : 91) : t === "s" ? 24 : 88, z: cam ? 14 : t === "s" ? 24 : 26, r: 0, c: null, o: t !== "d", b: false });
  }
  if (a === "exdel") { L.splice(i, 1); UI.exi = Math.max(0, i - 1); }
  if (a === "exmove") { const j = i + +b.dataset.k; if (j < 0 || j >= L.length) return true; [L[i], L[j]] = [L[j], L[i]]; UI.exi = j; }
  if (a === "exset" && L[i]) { const f = b.dataset.f; let v = b.dataset.v; L[i][f] = f === "o" || f === "b" ? v === "1" : f === "c" ? v || null : f === "v" ? v : +v; }
  exPut(mi, w, L); return true;
}
function setClub(mi, x) { clubUndo(mi); useLook(mi, x); }
function clubTexts(m, q) { // troca o desenho sem perder o que a pessoa escreveu e conquistou
  const c = m.crest || {}, k = m.kit || {};
  ["stars", "spos", "sa", "sac", "scup", "sc", "nch", "tor", "fx", "masc", "mc", "ano"].forEach(f => { if (c[f] != null && c[f] !== "") q.crest[f] = c[f]; });
  if (c.nome) q.crest.nome = c.nome; if (c.txt) q.crest.txt = c.txt; if (c.sub) q.crest.sub = c.sub;
  ["kit", "kit2"].forEach(f => { ["sp", "sp2", "sps", "fo"].forEach(g => { if (k[g]) q[f][g] = k[g]; }); if (k.nvt) q[f].nvt = k.nvt; });
  return q;
}
function applyPal(m, p) { const n = clubNow(m); Object.assign(n.crest, palCrest(p)); ["kit", "kit2"].forEach((f, i) => { const had = n[f].cm; Object.assign(n[f], (i ? palKit2 : palKit)(p)); if (had) n[f].cm = n[f].c2; }); return n; }
function clubClick(a, b) { // botões do estúdio; devolve true quando tratou o clique
  const mi = +b.dataset.mi, f = b.dataset.f; let v = b.dataset.v; if (!/^(cset|kset|clubid|clubpal|clubrot|clubrand|clubundo|clubback)$/.test(a)) return false;
  if (a === "clubback") { UI.kback = !UI.kback; render(true); return true; }
  if (a === "clubundo") { const u = UI.undo && UI.undo.pop(); if (u) useLook(u.mi, JSON.parse(u.s)); return true; }
  const m = mgrOf(mi);
  if (a === "clubid") { setClub(mi, clubTexts(m, makeId(CLUB_IDS[+b.dataset.k], clubPal(m), m.team))); return true; }
  if (a === "clubpal") { setClub(mi, applyPal(m, CLUB_PALS[+b.dataset.k])); return true; }
  if (a === "clubrot") { const p = clubPal(m); setClub(mi, applyPal(m, +b.dataset.k ? [p[1], p[0], p[2]] : [p[2], p[0], p[1]])); return true; }
  if (a === "clubrand") { setClub(mi, clubTexts(m, randClub(null, m.team))); return true; }
  if (b.dataset.t === "b") v = v === "1"; else if (b.dataset.t === "n") v = +v; else if (v === "") v = null;
  clubUndo(mi); const patch = { [f]: v };
  if (a === "cset") {
    const c = m.crest || {};
    if (f === "lay" && !c.nome) patch.nome = limpaTxt(m.team, 18).toUpperCase();
    if (f === "lay" && !c.txt) patch.txt = siglaDe(m.team);
    if (f === "lay" && v === "mascote" && !mascKey(c.icon)) patch.icon = "lobo";
    if (f === "pat2" && v !== "liso" && !c.c4) patch.c4 = c.i2 && c.i2 !== c.c2 && c.i2 !== c.c1 ? c.i2 : "#ffffff";
    if (f === "mono" && (c.lay || "livre") === "livre") patch.icon = "letra";
    setCrest(mi, patch); return true;
  }
  const k = (UI.kitTab === 2 ? m.kit2 || awayKit(m.kit) : m.kit) || {};
  if (f === "pat2" && v !== "liso" && !k.c3) patch.c3 = "#ffffff";
  if (f === "nv" && v !== "nenhum" && !k.nvt) patch.nvt = limpaTxt(m.team, 18).toUpperCase();
  if (f === "nv" && v === "centro" && (k.np || "centro") === "centro") patch.np = "peito";
  setKit(mi, patch); return true;
}
// campos de texto e cor
function clubChange(el) {
  const mi = +el.dataset.mi, id = el.id, f = id.slice(2), v = el.value, m = mgrOf(mi);
  if (id.startsWith("p-")) { const p = clubPal(m); p[+f] = v; setClub(mi, applyPal(m, p)); return; }
  if (id.startsWith("x-")) { const w = el.dataset.w, L = (exAlvo(m, w).ex || []).map(e => Object.assign({}, e)), e = L[Math.min(UI.exi || 0, L.length - 1)]; if (!e) return; e[f] = f === "v" ? limpaTxt(v, 12).toUpperCase().trim() || e.v : f === "c" ? v : Math.round(+v); return exPut(mi, w, L); }
  clubUndo(mi);
  if (id.startsWith("c-")) {
    const c = m.crest || {}, val = f === "stars" ? +v : f === "nch" ? v === "1" : f === "fx" ? limpaTxt(v, 28) : f === "nome" ? limpaTxt(v, 18).toUpperCase().trim() : f === "sub" ? limpaTxt(v, 20).toUpperCase().trim() : f === "txt" ? v.toUpperCase().replace(/[^A-Z0-9À-Ú]/g, "").slice(0, 3) : f === "ano" ? v.replace(/[^0-9]/g, "").slice(0, 4) : v, patch = { [f]: val };
    if (f === "g2" && (!c.gr || c.gr === "nenhum")) patch.gr = "vertical";
    return setCrest(mi, patch);
  }
  const k = (UI.kitTab === 2 ? m.kit2 || awayKit(m.kit) : m.kit) || {}, patch = { [f]: f === "sp" ? limpaTxt(v, 16).trim() : f === "sp2" ? limpaTxt(v, 12).trim() : f === "nvt" ? limpaTxt(v, 18).toUpperCase().trim() : v };
  if (f === "pc") patch.pu = true;
  if (f === "g2" && (!k.gr || k.gr === "nenhum")) patch.gr = "vertical";
  if (f === "nvt" && v && (!k.nv || k.nv === "nenhum")) patch.nv = "esq";
  setKit(mi, patch);
}
function crestEditor(force) {
  const mis = force != null ? [force] : editableMis(); if (!mis.length) return "";
  if (force == null && (UI.crestMi == null || !mis.includes(UI.crestMi))) UI.crestMi = mis[0];
  const mi = force != null ? force : UI.crestMi, m = mgrOf(mi), c = m.crest || {}, w2 = UI.kitTab === 2;
  const k1 = m.kit || {}, k2 = m.kit2 || awayKit(m.kit), k = w2 ? k2 : k1, tab = SO_KIT ? "camisa" : UI.etab || "ident", sub = (UI.esub || {})[tab] || (SUBTABS[tab] || [["", ""]])[0][0], lay = c.lay || "livre", nome = c.nome || limpaTxt(m.team, 18).toUpperCase();
  const pal = clubPal(m), at = (o, p) => Object.assign({}, o, p);
  // peças da tela
  const thumb = (a, f, v, on, svg, label, t) => `<button class="cth ${on ? "on" : ""}" data-a="${a}" data-f="${f}" data-v="${v == null ? "" : v}" ${t ? `data-t="${t}"` : ""} data-mi="${mi}" aria-pressed="${!!on}" title="${esc(label)}">${svg}<span>${esc(label)}</span></button>`;
  const cT = (f, v, label, p, s) => thumb("cset", f, v, (c[f] == null || c[f] === "" ? { lay: "livre", ac: "liso", orn: "nenhum", bw: "normal", mono: "entrelacado", fnt: "display", pat: "liso", isz: "m", med: "nenhum", gr: "nenhum", vt: "auto", tpos: "baixo" }[f] : c[f]) === v, crestSVG(at(c, Object.assign({ stars: 0 }, p || { [f]: v })), s || 58), label);
  const kT = (f, v, label, p, s) => thumb("kset", f, v, (k[f] == null || k[f] === "" ? { gl: "padrao", wm: "nenhum", nf: "display", pat2: "liso", gr: "nenhum", np: "centro", sps: "texto", vt: "auto" }[f] || "nenhum" : k[f]) === v, kitSVG(at(k, p || { [f]: v }), s || 74, 10, c), label);
  const grid = (h, big) => `<div class="cgrid ${big ? "big" : ""}">${h}</div>`;
  const chips = (a, o, f, L, t, def) => `<div class="cchips">${L.map(([v, n]) => `<button class="${(o[f] == null ? def : o[f]) === v ? "on" : ""}" data-a="${a}" data-f="${f}" data-v="${v === true ? 1 : v === false ? 0 : v}" ${t ? `data-t="${t}"` : ""} data-mi="${mi}">${n}</button>`).join("")}</div>`;
  const cor = (px, o, f, label, def, opc) => `<div class="ccor ${opc && !o[f] ? "off" : ""}"><label for="${px}-${f}"><input id="${px}-${f}" type="color" data-mi="${mi}" value="${o[f] || def}"><span>${label}${opc && !o[f] ? "<i>automática</i>" : ""}</span></label>${opc && o[f] ? `<button data-a="${px === "c" ? "cset" : "kset"}" data-f="${f}" data-v="" data-mi="${mi}" title="Voltar para a cor automática" aria-label="Voltar para a cor automática: ${label}">✕</button>` : ""}</div>`;
  const cc = (f, l, d, o) => cor("c", c, f, l, d, o), kc = (f, l, d, o) => cor("k", k, f, l, d, o);
  const txt = (id, label, val, max, ph, ex) => `<label class="f" for="${id}">${label}<input id="${id}" type="text" maxlength="${max}" data-mi="${mi}" value="${esc(val || "")}" placeholder="${esc(ph || "")}" ${ex || ""}></label>`;
  const H = (t, h, d) => `<section class="cblk"><h4>${t}</h4>${d ? `<p>${d}</p>` : ""}${h}</section>`, cores = h => `<div class="ccores">${h}</div>`, row = h => `<div class="crow">${h}</div>`;
  const novos = CREST_ICONS.map((x, i) => [x, CREST_LBL.icon[i]]).filter(([x]) => mascKey(x)), simples = CREST_ICONS.map((x, i) => [x, CREST_LBL.icon[i]]).filter(([x]) => !mascKey(x) && x !== "letra" && x !== "nenhum");
  const sIcon = (x, n) => thumb("cset", "icon", x, c.icon === x, `<svg viewBox="0 0 100 100" width="54" height="54">${simbSVG(at(c, { icon: x, ic: c.ic || c.c2 }), 50, 50, 86, "#161a24", { out: "#ffffff" })}</svg>`, n);
  let P = "";
  if (tab === "ident") {
    P = H("Identidades prontas", grid(CLUB_IDS.map((I, i) => { const q = clubTexts(m, makeId(I, pal, m.team)); q.crest.stars = 0; return `<button class="cid" data-a="clubid" data-k="${i}" data-mi="${mi}">${crestSVG(q.crest, 62)}${kitSVG(q.kit, 82, 10, q.crest)}<span>${esc(I.n)}</span></button>`; }).join(""), true), "Escudo e uniformes completos, já com o nome e as cores do seu clube. Escolha um e mude o que quiser nas outras abas.");
  } else if (tab === "cores") {
    P = H("Cores do clube", `<div class="ccores">${["Principal", "Secundária", "Destaque"].map((n, i) => `<div class="ccor"><label for="p-${i}"><input id="p-${i}" type="color" data-mi="${mi}" value="${pal[i]}"><span>${n}</span></label></div>`).join("")}</div>` + row(`<button class="btn sm" data-a="clubrot" data-k="1" data-mi="${mi}">Inverter as duas primeiras</button><button class="btn sm ghost" data-a="clubrot" data-k="0" data-mi="${mi}">Girar as três</button>`), "Mudar aqui pinta o escudo, os dois uniformes, o calção e o meião de uma vez.")
      + H("Combinações prontas", `<div class="cpals">${CLUB_PALS.map((p, i) => `<button data-a="clubpal" data-k="${i}" data-mi="${mi}" class="${p.every((x, j) => x === pal[j]) ? "on" : ""}" aria-label="Combinação ${i + 1}">${p.map(x => `<i style="background:${x}"></i>`).join("")}</button>`).join("")}</div>`)
      + H("Ajuste fino do escudo", cores(cc("c1", "Fundo", "#f5c542") + cc("c2", "Desenho e faixas", "#111318") + cc("c3", "Borda", c.c2 || "#ffffff") + cc("ko", "Contorno de fora", "#ffffff", 1) + cc("ic", "Símbolo ou sigla", c.c2 || "#111318", 1) + cc("i2", "Segunda cor do símbolo", "#ffffff", 1) + cc("ey", "Olhos do mascote", "#ffd23f", 1) + cc("tc", "Textos", c.c2 || "#ffffff", 1)));
  } else if (tab === "escudo") {
    if (sub === "comp") P = H("Composição do escudo", grid(Object.keys(LAY_LBL).map(l => l === "combo" ? thumb("combo", "cb", c.cb || "frente", lay === l, crestSVG(at(c, { lay: l, nome, txt: c.txt || siglaDe(m.team), stars: 0 }), 84), LAY_LBL[l]) : cT("lay", l, LAY_LBL[l], { lay: l, nome, txt: c.txt || siglaDe(m.team), icon: l === "mascote" && !mascKey(c.icon) ? "lobo" : c.icon }, 84)).join(""), true), "É o que mais muda a cara do clube: onde ficam o nome, a sigla e o símbolo.");
    if (sub === "forma") P = (lay === "letreiro" ? `<p class="cnote">No letreiro o escudo não tem moldura. Escolha outra composição para usar um formato.</p>` : lay === "anel" ? `<p class="cnote">O nome no anel pede formatos arredondados.</p>` : "") + H("Formato", grid(CREST_SHAPES.map((s, i) => [s, i]).filter(([s]) => lay !== "anel" || ["redondo", "selo", "octogono", "hexagono", "escudo", "quadrado"].includes(s)).map(([s, i]) => cT("shape", s, CREST_LBL.shape[i])).join("")));
    if (sub === "simb") P = H("Mascotes", grid(novos.map(x => sIcon(x[0], x[1])).join(""))) + H("Símbolos", grid(sIcon("nenhum", "Nenhum") + simples.map(x => sIcon(x[0], x[1])).join("")))
      + H("Ajustes", cores(cc("ic", "Cor", c.c2 || "#111318", 1) + cc("i2", "Segunda cor", "#ffffff", 1) + cc("ey", "Olhos", "#ffd23f", 1)) + chips("cset", c, "isz", [["p", "Pequeno"], ["m", "Médio"], ["g", "Grande"], ["xg", "Gigante"]], "", "m"))
      + (lay === "livre" ? H("Fundo do símbolo", grid(CREST_MEDS.map((x, i) => cT("med", x, ["Nenhum", "Círculo", "Anel", "Losango", "Mini escudo", "Hexágono"][i])).join("")) + cores(cc("mf", "Cor do fundo do símbolo", c.c1 || "#f5c542", 1))) : "");
    if (sub === "sigla") P = H("Letras", row(txt("c-txt", "Sigla (até 3 letras)", c.txt, 3, siglaDe(m.team), 'style="text-transform:uppercase"')), "A sigla aparece no centro do escudo, na manga e nas versões pequenas.")
      + H("Como as letras se juntam", grid(CREST_MONOS.map((x, i) => thumb("cset", "mono", x, (c.mono || "entrelacado") === x, crestSVG(at(c, { lay: "mono", mono: x, txt: c.txt || siglaDe(m.team), stars: 0, orn: "nenhum" }), 80), MONO_LBL[i])).join(""), true)) + (lay !== "mono" ? `<p class="cnote">Para a sigla ser o centro do escudo: ${lay === "livre" ? "ao escolher um estilo ela já troca o símbolo." : "use a composição Só a sigla, ou deixe o símbolo em Nenhum."}</p>` : "")
      + H("Letra", grid(CREST_FONTS.map((x, i) => thumb("cset", "fnt", x, (c.fnt || "display") === x, crestSVG(at(c, { lay: "mono", fnt: x, txt: c.txt || siglaDe(m.team), stars: 0, orn: "nenhum", sub: "", ano: "" }), 58), CREST_LBL.fnt[i])).join("")));
    if (sub === "texto") P = H("O que está escrito", row(txt("c-nome", "Nome no escudo (até 18)", c.nome, 18, nome) + txt("c-sub", "Linha de apoio (até 20)", c.sub, 20, "ex.: FUTEBOL CLUBE") + txt("c-ano", "Ano de fundação", c.ano, 4, "2026", 'inputmode="numeric"')), lay === "livre" ? "Nesta composição só a sigla e o ano aparecem. Escolha outra em Composição para mostrar o nome." : "")
      + (lay === "vertical" ? H("Letras na vertical", chips("cset", c, "vt", [["auto", "Automático"], ["pe", "Em pé, uma sob a outra"], ["deitado", "Texto girado"]], "", "auto")) : "") + (lay === "livre" ? H("Posição da sigla", chips("cset", c, "tpos", [["baixo", "Embaixo"], ["cima", "Em cima"], ["faixa", "Numa fita"]], "", "baixo")) : "")
      + H("Letra", grid(CREST_FONTS.map((x, i) => thumb("cset", "fnt", x, (c.fnt || "display") === x, `<svg viewBox="0 0 120 60" width="96" height="48">${fitTxt(nome, 60, 30, 112, 30, x, "#f2f4f8")}</svg>`, CREST_LBL.fnt[i])).join(""), true)) + H("Cor", cores(cc("tc", "Textos", c.c2 || "#ffffff", 1)));
    if (sub === "fundo") P = H("Desenho do fundo", grid(CREST_PATS.map((x, i) => cT("pat", x, CREST_LBL.pat[i])).join(""))) + H("Cores e degradê", cores(cc("c1", "Fundo", "#f5c542") + cc("c2", "Desenho", "#111318") + cc("g2", "Fim do degradê", c.c2 || "#111318")) + chips("cset", c, "gr", CREST_GR.map((x, i) => [x, CREST_LBL.gr[i]]), "", "nenhum"));
    if (sub === "acab") P = H("Borda", grid(CREST_BW.map((x, i) => cT("bw", x, CREST_LBL.bw[i], null, 70)).join(""))) + H("Acabamento", grid(CREST_ACABS.map((x, i) => cT("ac", x, ["Chapado", "Brilho", "Relevo", "Metal"][i], null, 84)).join(""), true)) + H("Cores", cores(cc("c3", "Borda", c.c2 || "#ffffff") + cc("ko", "Contorno de fora", "#ffffff", 1)));
    if (sub === "estre") P = H("Enfeites", grid(CREST_ORNS.map((x, i) => cT("orn", x, ["Nenhum", "Louros", "Coroa", "Asas"][i], null, 78)).join(""), true)) + `<p class="cnote">As estrelas aparecem sozinhas quando o clube ganha títulos na carreira.</p>`;
  } else if (tab === "camisa") {
    if (sub === "modelo") P = H("Intensidade do desenho", chips("kset", k, "ton", [[false, "Contraste forte"], [true, "Tom sobre tom"]], "b", false), "Tom sobre tom deixa o desenho discreto, como nas camisas de jogo atuais.") + H("Modelo", grid(KIT_PATS.map((x, i) => kT("pat", x, KIT_NAMES[i])).join("")))
      + H("Cores", cores(kc("c1", "Camisa", "#f5c542") + kc("c2", "Detalhe", "#111318") + kc("g2", "Fim do degradê", k.c2 || "#111318")) + chips("kset", k, "gr", CREST_GR.map((x, i) => [x, CREST_LBL.gr[i]]), "", "nenhum"))
      + (UI.kmais ? H("Segundo desenho por cima", grid(KIT_PATS.map((x, i) => kT("pat2", x, i ? KIT_NAMES[i] : "Nenhum", { pat2: x, c3: k.c3 || "#ffffff" })).join("")) + cores(kc("c3", "Cor do segundo desenho", "#ffffff", 1))) : row(`<button class="btn sm ghost" data-a="kmais">Adicionar um segundo desenho por cima</button>`));
    if (sub === "gola") P = H("Gola", grid(KIT_GOLAS.map((x, i) => kT("gl", x, KIT_GOLA_LBL[i], null, 92)).join(""), true)) + H("Ombros e mangas", grid(KIT_OM.map((x, i) => kT("om", x, ["Lisos", "Fita larga", "Duas fitas", "Fita com a sigla", "Estrelas"][i], null, 92)).join(""), true)) + H("Punhos e barra", chips("kset", k, "pu", [[true, "Com acabamento"], [false, "Sem"]], "b", false)) + H("Cores", cores(kc("gc", "Gola", k.c2 || "#ffffff", 1) + kc("cm", "Mangas", k.c2 || "#ffffff", 1) + kc("pc", "Punhos e barra", k.c2 || "#ffffff", 1)));
    if (sub === "det") P = H("Laterais", grid(KIT_LA.map((x, i) => kT("la", x, ["Sem faixa", "Faixa cheia", "Faixa dupla", "Nome do clube"][i], null, 92)).join(""), true)) + H("Marca-d'água no tecido", grid(KIT_WM.map((x, i) => kT("wm", x, ["Nenhuma", "Sigla gigante", "Símbolo gigante", "Sigla e símbolo"][i], null, 92)).join(""), true)) + H("Escudo no peito", chips("kset", k, "nb", [[false, "Com escudo"], [true, "Sem escudo"]], "b", false));
    if (sub === "nome") P = H("Onde fica o nome", grid(KIT_NV.map((x, i) => kT("nv", x, ["Sem nome", "Lado esquerdo", "Lado direito", "No centro"][i], { nv: x, nvt: k.nvt || nome, np: x === "centro" ? "peito" : k.np }, 96)).join(""), true), "Combina com a faixa central e com camisas lisas.") + H("Texto", row(txt("k-nvt", "Nome na camisa (até 18)", k.nvt, 18, nome)) + chips("kset", k, "vt", [["auto", "Automático"], ["pe", "Letras em pé"], ["deitado", "Texto girado"]], "", "auto"));
    if (sub === "num") P = H("Número da frente", chips("kset", k, "np", [["centro", "Grande no centro"], ["peito", "Pequeno no peito"], ["nenhum", "Só nas costas"]], "", "centro")) + H("Letra do número", grid(KIT_FONTS.map((x, i) => thumb("kset", "nf", x, (k.nf || "display") === x, `<svg viewBox="0 0 100 70" width="84" height="59">${fitTxt("10", 50, 35, 70, 58, x, k.num || "#ffffff", `stroke="${k.nc || "none"}" stroke-width="3" paint-order="stroke"`)}</svg>`, KIT_FONT_LBL[i])).join(""))) + H("Cores", cores(kc("num", "Número", "#ffffff") + kc("nc", "Contorno do número", "#000000", 1)));
    if (sub === "patro") P = H("Patrocínio", row(txt("k-sp", "Principal, no peito (até 16)", k.sp, 16, "ex.: KINGS PAY") + txt("k-sp2", "Nas costas (até 12)", k.sp2, 12, "ex.: RESENHA")) + grid(KIT_SPS.map((x, i) => kT("sps", x, ["Só o texto", "Placa", "Contorno", "Inclinado"][i], { sps: x, sp: k.sp || "KINGS PAY" }, 92)).join(""), true) + cores(kc("spc", "Cor do patrocínio", k.num || "#ffffff", 1))) + H("Marca do uniforme", grid(KIT_FO.map((x, i) => kT("fo", x, ["Nenhuma", "Asa", "Onda", "Orbe", "Pico"][i], null, 92)).join(""), true), "Marcas inventadas, no lado oposto ao escudo.");
    if (sub === "calcao") P = H("Calção e meião", cores(kc("sh", "Calção", k.c1 || "#f5c542", 1) + kc("sh2", "Lateral do calção", k.c2 || "#111318", 1) + kc("mi", "Meião", k.c1 || "#f5c542", 1) + kc("mi2", "Listras do meião", k.c2 || "#111318", 1)));
  } else if (tab === "comb") {
    const pares = (f, sel) => `<div class="cgrid">${thumb("cset", f, "nenhum", !sel || sel === "nenhum", `<svg viewBox="0 0 10 10" width="54" height="54"></svg>`, "Nenhum")}${novos.concat(simples).map(([x, n]) => thumb("cset", f, x, sel === x, `<svg viewBox="0 0 100 100" width="54" height="54">${simbSVG(at(c, { icon: x, ic: c.ic || c.c2 }), 50, 50, 86, "#161a24", { out: "#ffffff" })}</svg>`, n)).join("")}</div>`;
    if (sub === "sig") P = H("Como juntar a sigla e o símbolo", grid(CREST_COMBOS.map(x => thumb("combo", "cb", x, lay === "combo" && c.cb === x, crestSVG(at(c, { lay: "combo", cb: x, nome, txt: c.txt || siglaDe(m.team), stars: 0, orn: "nenhum" }), 84), COMBO_LBL[x])).join(""), true))
      + H("Peças", row(txt("c-txt", "Sigla (até 3 letras)", c.txt, 3, siglaDe(m.team), 'style="text-transform:uppercase"')) + (lay === "combo" ? chips("cset", c, "cn", [[false, "Sem o nome"], [true, "Com o nome numa fita"]], "b", false) : "") + cores(cc("ic", "Símbolo e sigla", c.c2 || "#111318", 1) + cc("i2", "Segunda cor", "#ffffff", 1)) + chips("cset", c, "isz", [["p", "Símbolo pequeno"], ["m", "Médio"], ["g", "Grande"]], "", "m"), "O tipo de letra e o estilo da sigla ficam em Escudo, na parte Sigla.")
      + H("Símbolo principal", pares("icon", c.icon)) + (lay === "combo" && (c.cb === "quartos" || c.cb === "partido") ? H("Segundo símbolo", pares("icon2", c.icon2), c.cb === "partido" ? "Sem um segundo símbolo, a sigla ocupa a outra metade." : "Sem um segundo símbolo, o principal aparece duas vezes.") : "");
    if (sub === "des") P = H("Escudo: segundo desenho por cima", grid(CREST_PATS.map((x, i) => cT("pat2", x, i ? CREST_LBL.pat[i] : "Nenhum", { pat2: x, c4: c.c4 || c.i2 || "#ffffff" })).join("")) + cores(cc("c1", "Fundo", "#f5c542") + cc("c2", "Primeiro desenho", "#111318") + cc("c4", "Segundo desenho", "#ffffff", 1)), "O primeiro desenho é o que está em Escudo, na parte Desenho do fundo.")
      + H(`Uniforme ${w2 ? "reserva" : "principal"}: segundo desenho por cima`, grid(KIT_PATS.map((x, i) => kT("pat2", x, i ? KIT_NAMES[i] : "Nenhum", { pat2: x, c3: k.c3 || "#ffffff" })).join("")) + cores(kc("c1", "Camisa", "#f5c542") + kc("c2", "Primeiro desenho", "#111318") + kc("c3", "Segundo desenho", "#ffffff", 1)));
    if (sub === "esc" || sub === "cam") {
      const w = sub === "esc" ? "crest" : "kit", o = w === "crest" ? c : k, L = o.ex || [], i = Math.min(UI.exi || 0, Math.max(0, L.length - 1)), e = L[i], pats = w === "crest" ? CREST_PATS : KIT_PATS, pn = w === "crest" ? CREST_LBL.pat : KIT_NAMES;
      const nm = x => x.t === "s" ? CREST_LBL.icon[CREST_ICONS.indexOf(x.v)] : x.t === "t" ? "Texto " + x.v : pn[pats.indexOf(x.v)], bt = (a, k2, n, off, ex) => `<button class="btn sm ghost" data-a="${a}" data-w="${w}" data-mi="${mi}" ${k2 != null ? `data-k="${k2}"` : ""} ${ex || ""} ${off ? "disabled" : ""}>${n}</button>`;
      const sl = (f, n, a, b, u) => `<label class="cslide" for="x-${f}"><span>${n}<b>${e[f]}${u || ""}</b></span><input id="x-${f}" type="range" min="${a}" max="${b}" value="${e[f]}" data-w="${w}" data-mi="${mi}"></label>`;
      const sw = (f, L2) => `<div class="cchips">${L2.map(([v, n]) => `<button class="${!!e[f] === v ? "on" : ""}" data-a="exset" data-w="${w}" data-f="${f}" data-v="${v ? 1 : 0}" data-mi="${mi}">${n}</button>`).join("")}</div>`;
      const et = (v, svg, n) => `<button class="cth ${e.v === v ? "on" : ""}" data-a="exset" data-w="${w}" data-f="v" data-v="${v}" data-mi="${mi}" title="${esc(n)}">${svg}<span>${esc(n)}</span></button>`;
      P = H(w === "crest" ? "Somar itens ao escudo" : `Somar itens ao uniforme ${w2 ? "reserva" : "principal"}`, `<div class="cchips">${[["s", "+ Símbolo"], ["t", "+ Sigla ou texto"], ["d", "+ Desenho"]].map(([t, n]) => `<button data-a="exadd" data-w="${w}" data-t="${t}" data-mi="${mi}" ${L.length >= 5 ? "disabled" : ""}>${n}</button>`).join("")}</div>` + (L.length ? `<div class="cchips cits">${L.map((x, j) => `<button class="${j === i ? "on" : ""}" data-a="exsel" data-k="${j}" data-w="${w}" data-mi="${mi}">${j + 1}. ${esc(nm(x))}</button>`).join("")}</div>` : ""), "Até 5 itens, cada um com posição, tamanho, giro e cor. O último da lista fica por cima." + (w === "kit" ? " Aparecem na frente da camisa." : ""));
      if (e) P += H("Item " + (i + 1), (e.t === "d" ? "" : `<div class="cslides">${sl("x", "Para os lados", 0, 100)}${sl("y", "Altura", 0, w === "crest" ? 120 : 100)}${sl("z", "Tamanho", 8, 110)}${sl("r", "Giro", -180, 180, "°")}</div>`)
        + (e.t === "t" ? row(`<label class="f" for="x-v">Texto (até 12)<input id="x-v" type="text" maxlength="12" value="${esc(e.v)}" data-w="${w}" data-mi="${mi}"></label>`) : "")
        + cores(`<div class="ccor ${e.c ? "" : "off"}"><label for="x-c"><input id="x-c" type="color" data-w="${w}" data-mi="${mi}" value="${e.c || o.i2 || o.c2 || "#ffffff"}"><span>Cor do item${e.c ? "" : "<i>automática</i>"}</span></label>${e.c ? `<button data-a="exset" data-w="${w}" data-f="c" data-v="" data-mi="${mi}" aria-label="Voltar para a cor automática">✕</button>` : ""}</div>`)
        + (e.t === "d" ? "" : sw("o", [[true, "Com contorno"], [false, "Sem contorno"]]) + sw("b", [[false, "Na frente"], [true, "Atrás do principal"]]))
        + `<div class="cchips">${bt("exmove", -1, "Descer uma camada", i === 0)}${bt("exmove", 1, "Subir uma camada", i === L.length - 1)}${bt("exdel", null, "Apagar item")}</div>`)
        + (e.t === "s" ? H("Símbolo do item", grid(novos.concat(simples).map(([x, n]) => et(x, `<svg viewBox="0 0 100 100" width="54" height="54">${simbSVG(at(c, { icon: x, ic: e.c || c.ic || c.c2 }), 50, 50, 86, "#161a24", { out: "#ffffff" })}</svg>`, n)).join(""))) : e.t === "d" ? H("Desenho do item", grid(pats.slice(1).map((x, j) => et(x, w === "crest" ? crestSVG(at(c, { ex: L.map((y, q) => q === i ? at(y, { v: x }) : y), stars: 0 }), 58) : kitSVG(at(k, { ex: L.map((y, q) => q === i ? at(y, { v: x }) : y) }), 74, 10, c), pn[j + 1])).join(""))) : "");
    }
  }
  const back = !!UI.kback, qual = T3 || (w2 ? "kit2" : "kit"), QN = { kit: "principal", kit2: "reserva", kit3: "terceiro", kitg: "de goleiro" }, tabs = SO_KIT ? [["camisa", "Uniformes"]] : [["ident", "Identidades"], ["cores", "Cores"], ["escudo", "Escudo"], ["camisa", "Uniformes"], ["comb", "Combinar"]];
  return `<div class="est" style="--k1:${c.c1 || "#f5c542"};--k2:${c.c2 || "#111318"}">
    <div class="cstage"><div class="cbig"><div class="cs-crest">${crestSVG(c, 150)}</div><div class="cs-kit">${kitFull(k, 132, 10, c, back ? { back: true, nome: "Craque" } : null)}</div></div>
      <div class="cs-name"><b>${esc(m.team || "Meu clube")}</b><span>uniforme ${QN[qual]}, ${back ? "costas" : "frente"}</span></div>
      <div class="cs-btns"><div class="cchips">${[["kit", 1, "Principal"], ["kit2", 2, "Reserva"], ["kit3", 3, "Terceiro"], ["kitg", 4, "Goleiro"]].map(([q, v, n]) => `<button class="${qual === q ? "on" : ""}" aria-pressed="${qual === q}" data-a="kittab" data-v="${v}">${n}</button>`).join("")}</div><div class="cchips"><button data-a="clubback">${back ? "Frente" : "Costas"}</button>${SO_KIT ? "" : `<button data-a="clubrand" data-mi="0">Sortear</button>`}<button data-a="clubundo" ${UI.undo && UI.undo.length ? "" : "disabled"}>Desfazer</button></div></div></div>
    <div class="cpanel">${SO_KIT ? "" : `<div class="ctabs" role="tablist">${tabs.map(([t, n]) => `<button role="tab" aria-selected="${tab === t}" class="${tab === t ? "on" : ""}" data-a="edtab" data-k="${t}">${n}</button>`).join("")}</div>`}
      ${SUBTABS[tab] ? `<div class="csubs">${SUBTABS[tab].map(([t, n]) => `<button class="${sub === t ? "on" : ""}" data-a="edsub" data-g="${tab}" data-k="${t}">${n}</button>`).join("")}</div>` : ""}
      ${tab === "camisa" ? `<p class="cnote">Editando o uniforme <b>${QN[qual]}</b>. Troque nos botões embaixo do desenho. O patrocinador e o fornecedor entram sozinhos quando você fechar os contratos.</p>` : ""}
      ${P}</div></div>`;
}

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
