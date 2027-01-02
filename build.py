"""Gera o jogo a partir de src/ e data/:
  docs/index.html     -> site (GitHub Pages / Vercel). Os dados vão em docs/world.js (fica em cache no navegador)
  server/worker.js    -> servidor das salas (Cloudflare Workers + Durable Objects)
  dist/reconstroi-fc.html -> arquivo único (abre direto no navegador, modo solo)
Uso: python3 build.py
"""
import json, os
D = os.path.dirname(os.path.abspath(__file__))
from temhas import troca
src = lambda f: open(os.path.join(D, 'src', f), encoding='utf-8').read()
def veste(h):  # visual novo (src/pele.css e src/pele.js) por cima do estilo de base
    cedo = '<script>{const h=document.documentElement;h.classList.toggle("nova",!h.classList.contains("light"))}</script>'
    h = h.replace('</head>', cedo + '<style id="pele">' + src('pele.css') + '</style></head>', 1)
    i = h.rindex('</body>')
    return h[:i] + '<script>' + src('pele.js') + '</script>' + h[i:]
world = open(os.path.join(D, 'data', 'world.json'), encoding='utf-8').read()
json.loads(world)
dados = src('clube-dados.js').replace('if (typeof module !== "undefined")', 'if (false)')
eng = dados + src('engine.js').replace('if (typeof module !== "undefined")', 'if (false)').replace('typeof CLB_D !== "undefined" ? CLB_D : require("./clube-dados.js")', 'CLB_D')
assert 'require("./' not in eng  # a Cloudflare recusa o servidor que pede arquivo de fora
head = src('head.html')
LOGO_SVG = open(os.path.join(D, 'src', 'logo.svg'), encoding='utf-8').read().strip()
BOOT = '<div class="boot"><div>' + LOGO_SVG + '<b>PRANCHETA <i>FC</i></b><div class="bar"><i></i></div><small>Carregando 941 clubes e 27 mil jogadores...</small></div></div>'
top = f'''<style>{src('style.css')}</style></head><body>
<div id="app">{BOOT}</div><div id="toast" class="toast" role="status"></div>
'''
body = f'''<script>
{eng}
{src('tacas.js')}
const NOVIDADES = {src('novidades.json').strip()};
{src('guia-texto.js')}
{src('guia.js')}
{src('conta.js')}
{src('espera.js')}
{src('marcas.js')}
{src('clube-arte.js')}
{src('clube-tela.js')}
{src('livre-tela.js')}
{src('cartas.js')}
{src('app.js')}
{src('momento.js')}
{src('volta.js')}
</script></body></html>'''
for d in ('docs', 'dist', 'server'):
    os.makedirs(os.path.join(D, d), exist_ok=True)
open(os.path.join(D, 'docs', 'world.js'), 'w', encoding='utf-8').write('window.WORLD=' + world + ';\n')
site = head + top + '<script>try{document.documentElement.dataset.theme=document.documentElement.classList.contains("light")?"claro":"escuro"}catch(e){}</script><script src="config.js"></script>\n<script src="world.js"></script>\n' + body
open(os.path.join(D, 'docs', 'index.html'), 'w', encoding='utf-8').write(troca(veste(site)))
if not os.path.exists(os.path.join(D, 'docs', 'config.js')):
    open(os.path.join(D, 'docs', 'config.js'), 'w', encoding='utf-8').write('// endereço do servidor das salas (Cloudflare). Vazio = só o modo solo.\nwindow.CG_SERVER = "";\n')
open(os.path.join(D, 'dist', 'reconstroi-fc.html'), 'w', encoding='utf-8').write(troca(veste(head + top + '<script>window.WORLD=' + world + ';</script>\n' + body)))
open(os.path.join(D, 'server', 'worker.js'), 'w', encoding='utf-8').write(
    '// GERADO pelo build.py a partir de src/ e data/. Não edite aqui.\n'
    'const WORLD = ' + world + ';\n' + eng + '\n' + src('contas.js') + '\n' + src('server.js'))
open(os.path.join(D, 'docs', 'novidades.json'), 'w', encoding='utf-8').write(src('novidades.json'))  # a Central da Resenha lê este arquivo
print('ok: docs/index.html, docs/world.js, dist/reconstroi-fc.html, server/worker.js')
