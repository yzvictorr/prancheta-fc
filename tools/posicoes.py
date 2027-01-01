"""Põe as posições secundárias (EA FC, do SoFIFA) em data/world.json, sem mexer no resto.
Uso: python -X utf8 tools/posicoes.py caminho/posicoes.json     ({"id do sofifa": "MC VOL MEI", ...})
Usa data/match.json (id do jogo -> id do sofifa). Quem não está no EA FC fica sem secundária.
"""
import json, os, sys, collections
D = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'data')
# o EA FC chama as pontas de meia aberta (ME, MD) e o segundo atacante de SA
NOME = {'ME': 'PE', 'MD': 'PD', 'SA': 'ATA', 'GL': 'GOL', 'ADE': 'LE', 'ADD': 'LD'}
VALE = {'GOL', 'LD', 'ZAG', 'LE', 'VOL', 'MC', 'MEI', 'PE', 'PD', 'ATA'}

# se a posição do jogo não está na lista do EA FC, só vale quando alguma é vizinha: do contrário é outra pessoa com o mesmo nome
PERTO = {'VOL': 'MC', 'MC': 'VOL MEI', 'MEI': 'MC PE PD', 'PE': 'PD MEI ATA', 'PD': 'PE MEI ATA', 'ATA': 'PE PD', 'LD': 'LE', 'LE': 'LD'}


def secundarias(pos, texto):
    out, fc = [], [NOME.get(x, x) for x in texto.split()]
    if pos not in fc and not set(fc) & set(PERTO.get(pos, '').split()):
        return ''
    for x in texto.split():
        x = NOME.get(x, x)
        assert x in VALE, x
        if x != pos and x not in out and x != 'GOL' and pos != 'GOL':
            out.append(x)
    return ' '.join(out)


if __name__ == '__main__':
    fc = json.load(open(sys.argv[1], encoding='utf-8'))
    liga = json.load(open(os.path.join(D, 'match.json'), encoding='utf-8'))
    w = json.load(open(os.path.join(D, 'world.json'), encoding='utf-8'))
    w['cols'] = w['cols'][:14] + ['pos2']
    n, por = 0, collections.Counter()
    for r in w['players']:
        del r[14:]
        s = secundarias(r[3], fc.get(str(liga.get(str(r[0]))), ''))
        if s:
            r.append(s); n += 1; por[len(s.split())] += 1
    json.dump(w, open(os.path.join(D, 'world.json'), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    print(len(w['players']), 'jogadores,', n, 'com posição secundária', dict(por))
