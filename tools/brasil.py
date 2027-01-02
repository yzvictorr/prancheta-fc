"""Põe as divisões do Brasil de 2027 em data/world.json: Séries A, B, C, D e a Divisão de Acesso. Pode rodar quantas vezes quiser.
Uso: python -X utf8 tools/brasil.py     (rode sempre depois do build_data.py e do posicoes.py)
Os elencos ficam em data/brasil.json. Quem não está no EA FC tem a força estimada pelo valor de mercado, pela idade e pela divisão.
"antes" guarda a divisão dos clubes e o clube dos jogadores na versão de dezembro de 2026: é o que mantém as carreiras salvas como estavam.
"""
import json, os
D = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'data')
ler = lambda n: json.load(open(os.path.join(D, n), encoding='utf-8'))
w, x = ler('world.json'), ler('brasil.json')
br = {c[0] for c in w['clubs'] if c[2].startswith('BRA')} | {c[0] for c in x['clubs']}
i = min(k for k, l in enumerate(w['leagues']) if l[0].startswith('BRA'))
w['leagues'] = [l for l in w['leagues'] if not l[0].startswith('BRA')]
w['leagues'][i:i] = x['leagues']
w['clubs'] = [c for c in w['clubs'] if c[0] not in br] + x['clubs']
mov, tem = dict(x['mov']), {p[0] for p in x['players']}
quem = {p[0]: p for p in w['players'] + x['antes']['saiu']}
fora = [p for p in w['players'] if p[2] not in br and p[0] not in tem and p[0] not in mov]
vai = []
for pid, c in mov.items():
    p = list(quem[pid]); p[2] = c; vai.append(p)
w['players'] = fora + vai + x['players']
w['uf'], w['antes'] = x['uf'], x['antes']
json.dump(w, open(os.path.join(D, 'world.json'), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print(len(x['clubs']), 'clubes e', len(x['players']), 'jogadores no Brasil; total', len(w['clubs']), 'e', len(w['players']))
