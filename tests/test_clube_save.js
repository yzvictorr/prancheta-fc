// a mesma conferência do test_save, numa carreira com clubes criados: o clube, as obras e os contratos voltam iguais
const fs = require('fs'), path = require('path');
let t = fs.readFileSync(path.join(__dirname, 'test_save.js'), 'utf8');
const troca = (a, b) => { if (t.split(a).length !== 2) { console.error('ERRO: o test_save mudou, ajuste aqui: ' + a); process.exit(1); } t = t.replace(a, () => b); };
troca("pick: 'random', fast: true", "novo: true, fast: true");
troca("m.pres])]);", "m.pres]), S.nc]);");
troca("let S = room.S; ok(", "let S = room.S; ok(S.nc && S.managers.every(m => S.nc[m.club] && S.nc[m.club].crest), 'sem os clubes criados'); ok(");
new Function('require', '__dirname', 'process', t)(require, __dirname, process);
