"""Gera o jogo a partir de src/ e data/:
  docs/index.html     -> site (GitHub Pages / Vercel). Os dados vão em docs/world.js (fica em cache no navegador)
  server/worker.js    -> servidor das salas (Cloudflare Workers + Durable Objects)
  dist/reconstroi-fc.html -> arquivo único (abre direto no navegador, modo solo)
Uso: python3 build.py
"""
import json, os
D = os.path.dirname(os.path.abspath(__file__))
src = lambda f: open(os.path.join(D, 'src', f), encoding='utf-8').read()
world = open(os.path.join(D, 'data', 'world.json'), encoding='utf-8').read()
json.loads(world)
eng = src('engine.js').replace('if (typeof module !== "undefined")', 'if (false)')
head = src('head.html')
body = f'''<style>{src('style.css')}</style></head><body>
<div id="app"></div><div id="toast" class="toast" role="status"></div>
<script>
{eng}
{src('app.js')}
</script></body></html>'''
for d in ('docs', 'dist', 'server'):
    os.makedirs(os.path.join(D, d), exist_ok=True)
open(os.path.join(D, 'docs', 'world.js'), 'w', encoding='utf-8').write('window.WORLD=' + world + ';\n')
site = head + '<script src="config.js"></script>\n<script src="world.js"></script>\n' + body
open(os.path.join(D, 'docs', 'index.html'), 'w', encoding='utf-8').write(site)
if not os.path.exists(os.path.join(D, 'docs', 'config.js')):
    open(os.path.join(D, 'docs', 'config.js'), 'w', encoding='utf-8').write('// endereço do servidor das salas (Cloudflare). Vazio = só o modo solo.\nwindow.CG_SERVER = "";\n')
open(os.path.join(D, 'dist', 'reconstroi-fc.html'), 'w', encoding='utf-8').write(head + '<script>window.WORLD=' + world + ';</script>\n' + body)
open(os.path.join(D, 'server', 'worker.js'), 'w', encoding='utf-8').write(
    '// GERADO pelo build.py a partir de src/ e data/. Não edite aqui.\n'
    'const WORLD = ' + world + ';\n' + eng + '\n' + src('server.js'))
print('ok: docs/index.html, docs/world.js, dist/reconstroi-fc.html, server/worker.js')
