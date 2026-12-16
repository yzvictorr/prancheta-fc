"""Monta data/world.json a partir de:
  - tm.json      (elencos, posições, idades e valores do Transfermarkt)
  - sofifa.json  (overall e potencial do EA FC 27, do SoFIFA)
Cruza os dois por nome + idade + nacionalidade + clube. Quem não está no FC ganha over estimado
pelo valor de mercado, idade e liga (regressão feita com os jogadores que casaram).
Uso: python3 tools/build_data.py caminho/tm.json caminho/sofifa.json
"""
import json, sys, re, math, unicodedata, difflib, collections, os, random
from datetime import date

TODAY = date(2026, 12, 15)
D = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# ---------- ligas: país, confederação, divisão, nome da copa ----------
LEAGUES = {
 "GB1": ("Inglaterra", "UEFA", 1, "FA Cup", "Premier League"), "GB2": ("Inglaterra", "UEFA", 2, "FA Cup", "Championship"),
 "GB3": ("Inglaterra", "UEFA", 3, "FA Cup", "League One"), "GB4": ("Inglaterra", "UEFA", 4, "FA Cup", "League Two"),
 "ES1": ("Espanha", "UEFA", 1, "Copa del Rey", "LaLiga"), "ES2": ("Espanha", "UEFA", 2, "Copa del Rey", "LaLiga 2"),
 "L1": ("Alemanha", "UEFA", 1, "DFB-Pokal", "Bundesliga"), "L2": ("Alemanha", "UEFA", 2, "DFB-Pokal", "2. Bundesliga"),
 "IT1": ("Itália", "UEFA", 1, "Coppa Italia", "Serie A"), "IT2": ("Itália", "UEFA", 2, "Coppa Italia", "Serie B"),
 "FR1": ("França", "UEFA", 1, "Coupe de France", "Ligue 1"), "FR2": ("França", "UEFA", 2, "Coupe de France", "Ligue 2"),
 "NL1": ("Holanda", "UEFA", 1, "KNVB Beker", "Eredivisie"), "PO1": ("Portugal", "UEFA", 1, "Taça de Portugal", "Liga Portugal"),
 "TR1": ("Turquia", "UEFA", 1, "Copa da Turquia", "Süper Lig"), "BE1": ("Bélgica", "UEFA", 1, "Copa da Bélgica", "Pro League"),
 "GR1": ("Grécia", "UEFA", 1, "Copa da Grécia", "Super League Grécia"), "UKR1": ("Ucrânia", "UEFA", 1, "Copa da Ucrânia", "Premier Liga"),
 "TS1": ("Rep. Tcheca", "UEFA", 1, "Copa Tcheca", "Chance Liga"), "DK1": ("Dinamarca", "UEFA", 1, "Copa da Dinamarca", "Superliga"),
 "SC1": ("Escócia", "UEFA", 1, "Scottish Cup", "Premiership"), "A1": ("Áustria", "UEFA", 1, "Copa da Áustria", "Bundesliga Áustria"),
 "PL1": ("Polônia", "UEFA", 1, "Copa da Polônia", "Ekstraklasa"), "NO1": ("Noruega", "UEFA", 1, "Copa da Noruega", "Eliteserien"),
 "C1": ("Suíça", "UEFA", 1, "Copa da Suíça", "Super League Suíça"), "SE1": ("Suécia", "UEFA", 1, "Copa da Suécia", "Allsvenskan"),
 "SER1": ("Sérvia", "UEFA", 1, "Copa da Sérvia", "Super Liga Sérvia"), "RO1": ("Romênia", "UEFA", 1, "Copa da Romênia", "SuperLiga Romênia"),
 "KR1": ("Croácia", "UEFA", 1, "Copa da Croácia", "HNL"), "BU1": ("Bulgária", "UEFA", 1, "Copa da Bulgária", "Parva Liga"),
 "ISR1": ("Israel", "UEFA", 1, "Copa de Israel", "Ligat ha'Al"), "ZYP1": ("Chipre", "UEFA", 1, "Copa de Chipre", "Liga de Chipre"),
 "UNG1": ("Hungria", "UEFA", 1, "Copa da Hungria", "NB I"), "SLO1": ("Eslováquia", "UEFA", 1, "Copa da Eslováquia", "Niké Liga"),
 "IR1": ("Irlanda", "UEFA", 1, "FAI Cup", "Premier Division"),
 "BRA1": ("Brasil", "CONMEBOL", 1, "Copa do Brasil", "Brasileirão Série A"), "BRA2": ("Brasil", "CONMEBOL", 2, "Copa do Brasil", "Brasileirão Série B"),
 "ARG1": ("Argentina", "CONMEBOL", 1, "Copa Argentina", "Liga Profesional"), "COL1": ("Colômbia", "CONMEBOL", 1, "Copa Colômbia", "Liga BetPlay"),
 "EC1N": ("Equador", "CONMEBOL", 1, "Copa Equador", "LigaPro"), "CLPD": ("Chile", "CONMEBOL", 1, "Copa Chile", "Primera División Chile"),
 "URU1": ("Uruguai", "CONMEBOL", 1, "Copa AUF", "Liga AUF"), "PR1A": ("Paraguai", "CONMEBOL", 1, "Copa Paraguai", "Primera División Paraguai"),
 "TDeA": ("Peru", "CONMEBOL", 1, "Copa Bicentenário", "Liga 1 Peru"), "BO1A": ("Bolívia", "CONMEBOL", 1, "Copa Bolívia", "División Profesional"),
 "VZ1A": ("Venezuela", "CONMEBOL", 1, "Copa Venezuela", "Liga FUTVE"),
 "MLS1": ("Estados Unidos", "CONCACAF", 1, "U.S. Open Cup", "MLS"), "MEX1": ("México", "CONCACAF", 1, "Copa México", "Liga MX"),
 "SA1": ("Arábia Saudita", "AFC", 1, "King's Cup", "Saudi Pro League"), "UAE1": ("Emirados Árabes", "AFC", 1, "Copa do Presidente", "UAE Pro League"),
 "QSL": ("Catar", "AFC", 1, "Emir Cup", "Qatar Stars League"), "JAP1": ("Japão", "AFC", 1, "Copa do Imperador", "J1 League"),
 "CSL": ("China", "AFC", 1, "Copa da China", "Super League China"), "RSK1": ("Coreia do Sul", "AFC", 1, "Copa da Coreia", "K League 1"),
 "AUS1": ("Austrália", "AFC", 1, "Australia Cup", "A-League"), "IND1": ("Índia", "AFC", 1, "Super Cup Índia", "Indian Super League"),
}

POS_TM = {"Goleiro": "GOL", "Zagueiro": "ZAG", "Lateral Esq.": "LE", "Lateral Dir.": "LD", "Volante": "VOL",
          "Meia Central": "MC", "Meia Ofensivo": "MEI", "Meia Esquerda": "PE", "Meia Direita": "PD",
          "Ponta Esquerda": "PE", "Ponta Direita": "PD", "Ponta-Esquerda": "PE", "Ponta-Direita": "PD", "Defensores": "ZAG", "Seg. Atacante": "ATA", "Centroavante": "ATA",
          "Atacante": "ATA", "Meio-Campo": "MC", "Defensor": "ZAG", "Defesa": "ZAG"}
POS_SF = {"GL": "GOL", "ZAG": "ZAG", "LD": "LD", "LE": "LE", "ADD": "LD", "ADE": "LE", "VOL": "VOL", "MC": "MC",
          "MEI": "MEI", "MD": "PD", "ME": "PE", "PD": "PD", "PE": "PE", "SA": "ATA", "ATA": "ATA"}


def norm(s):
    s = unicodedata.normalize("NFKD", s or "")
    s = "".join(c for c in s if not unicodedata.combining(c)).lower()
    s = s.replace("ø", "o").replace("ł", "l").replace("ß", "ss").replace("æ", "ae").replace("đ", "d").replace("ı", "i")
    return re.sub(r"[^a-z0-9 ]", " ", s)


PART = {"de", "da", "do", "dos", "das", "van", "von", "der", "den", "di", "la", "le", "el", "al", "jr", "junior", "filho", "neto", "e", "y", "dos", "ben", "bin"}


def toks(s):
    return [t for t in norm(s).split() if len(t) >= 2 and t not in PART]


def age_of(dob):
    try:
        d, m, y = map(int, dob.split("/"))
        b = date(y, m, d)
        return TODAY.year - b.year - ((TODAY.month, TODAY.day) < (b.month, b.day))
    except Exception:
        return None


def titles_of(L):
    """Títulos do Transfermarkt -> {w: Copa do Mundo, u: Champions, m: Mundial de Clubes, b: Libertadores, e: Euro, a: Copa América, x: Liga Europa, l: ligas nacionais}"""
    out = {}
    BAD = re.compile(r"Sub|Juven|Segunda|2nd|3rd|second|tier|U1|U2|Mundo Sub|Paulista|Gaúcho|Mineiro|Carioca|Nordeste|Proximus|Superettan|Liga de Juvenis|Primeira Liga do Brasil|2\.|Regionalliga|Drittliga|Zweitliga|Youth|Primavera", re.I)
    for n, t in L:
        k = None
        if t == "Campeão do Mundo": k = "w"
        elif re.search(r"Champions League winner|Liga dos Campeões", t) and "AFC" not in t: k = "u"
        elif "Copa do Mundo de Clubes" in t: k = "m"
        elif "Copa Libertadores" in t and "U20" not in t: k = "b"
        elif t == "Campeão da Europa": k = "e"
        elif "Copa América" in t: k = "a"
        elif t == "Vencedor da Liga Europa": k = "x"
        elif (t.startswith("Campeão") or t.endswith(" Champion")) and not BAD.search(t) and not re.search(r"Mundo|Europa|Copa|Africano|América|Asiático", t): k = "l"
        if k: out[k] = out.get(k, 0) + n
    return out

def main(tm_path, sf_path, foto_path=None, tit_path=None):
    fotos = json.load(open(foto_path)) if foto_path else {}
    tits = json.load(open(tit_path)) if tit_path else {}
    tm = json.load(open(tm_path, encoding="utf-8"))
    sf = json.load(open(sf_path, encoding="utf-8"))
    sf = [r for r in sf if isinstance(r[6], int)]
    S = {r[0]: r for r in sf}
    # índice por token de nome
    idx = collections.defaultdict(set)
    stoks = {}
    for r in sf:
        ts = set(toks(r[1])) | set(toks(r[2]))
        stoks[r[0]] = ts
        for t in ts:
            idx[t].add(r[0])

    players = []  # (pid, clubid, name, pos, age, nat, val, foot, num)
    for cid, c in tm["clubs"].items():
        for p in c.get("p", []):
            pid, name, pos, dob, nat, h, foot, val, num = p
            players.append(dict(id=pid, c=int(cid), n=name, pos=POS_TM.get(pos, "MC"), tpos=pos, age=age_of(dob), dob=dob,
                                nat=nat, v=val, f=foot, h=h, num=num))

    def score(p, r):
        pt = toks(p["n"])
        if not pt:
            return 0
        st = stoks[r[0]]
        hit = sum(1 for t in pt if t in st)
        if hit == 0:
            return 0
        sc = hit / len(pt)
        if p["age"] is not None and abs(p["age"] - r[5]) <= 1:
            sc += 0.6
        elif p["age"] is not None:
            sc -= 1
        nats = [norm(x).strip() for x in p["nat"].split("/")]
        if norm(r[3]).strip() in nats:
            sc += 0.3
        return sc

    match = {}
    used = set()
    # passe 1: nome inteiro do TM contido no nome do FC + idade
    for p in players:
        pt = toks(p["n"])
        if not pt:
            continue
        cands = set()
        for t in pt:
            cands |= idx.get(t, set())
        best, bs, second = None, 0, 0
        for sid in cands:
            s = score(p, S[sid])
            if s > bs:
                best, bs, second = sid, s, bs
            elif s > second:
                second = s
        if best and bs >= 1.85 and bs - second >= 0.3:
            match[p["id"]] = best
    # mapa time do FC -> clube do TM por maioria
    votes = collections.defaultdict(collections.Counter)
    for p in players:
        if p["id"] in match:
            votes[S[match[p["id"]]][11]][p["c"]] += 1
    team_map = {}
    for team, cnt in votes.items():
        cid, n = cnt.most_common(1)[0]
        if n >= 3 and n >= 0.5 * sum(cnt.values()):
            team_map[team] = cid
    by_team = collections.defaultdict(list)
    for r in sf:
        if r[11] in team_map:
            by_team[team_map[r[11]]].append(r)
    # passe 1b: descarta casamentos de clube errado quando o FC tem o jogador em outro time mapeado e sem bater o nome direito
    # passe 2: dentro do mesmo clube, idade + posição + parecença do nome
    taken = collections.Counter(match.values())
    for p in players:
        if p["id"] in match:
            continue
        best, bs = None, 0
        for r in by_team.get(p["c"], []):
            if taken[r[0]]:
                continue
            if p["age"] is not None and abs(p["age"] - r[5]) > 1:
                continue
            a = norm(p["n"]).strip()
            s = max(difflib.SequenceMatcher(None, a, norm(r[1]).strip()).ratio(), difflib.SequenceMatcher(None, a, norm(r[2]).strip()).ratio())
            if set(toks(p["n"])) & stoks[r[0]]:
                s += 0.35
            if POS_SF.get(r[8]) == p["pos"]:
                s += 0.1
            if s > bs:
                best, bs = r[0], s
        if best and bs >= 0.62:
            match[p["id"]] = best
            taken[best] += 1
    # um jogador do FC só pode casar com um do TM: fica o de maior pontuação
    inv = collections.defaultdict(list)
    for pid, sid in match.items():
        inv[sid].append(pid)
    P = {p["id"]: p for p in players}
    for sid, pids in inv.items():
        if len(pids) > 1:
            pids.sort(key=lambda x: -score(P[x], S[sid]))
            for x in pids[1:]:
                del match[x]

    # ---------- over estimado para quem não está no FC ----------
    # regressão: ovr ~ a + b*ln(valor) + c*idade + d*idade^2 + efeito da liga
    lg_of = {int(cid): c["lg"] for cid, c in tm["clubs"].items()}
    rows = []
    for p in players:
        if p["id"] in match and p["v"] > 0 and p["age"]:
            r = S[match[p["id"]]]
            rows.append((math.log(p["v"]), p["age"], lg_of[p["c"]], r[6]))
    # mínimos quadrados simples (sem numpy): resolve por gradiente com poucas variáveis
    lgs = sorted(set(lg_of.values()))
    li = {l: i for i, l in enumerate(lgs)}
    import itertools
    nf = 4 + len(lgs)

    def feats(lv, age, lg):
        f = [1.0, lv - 14, (age - 26) / 5, ((age - 26) / 5) ** 2] + [0.0] * len(lgs)
        f[4 + li[lg]] = 1.0
        return f
    # equações normais
    A = [[0.0] * nf for _ in range(nf)]
    bvec = [0.0] * nf
    for lv, age, lg, y in rows:
        f = feats(lv, age, lg)
        for i in range(nf):
            if f[i] == 0:
                continue
            bvec[i] += f[i] * y
            for j in range(nf):
                A[i][j] += f[i] * f[j]
    for i in range(nf):
        A[i][i] += 1.0  # ridge leve (liga sem jogadores casados fica perto da média)
    # Gauss
    M = [row[:] + [bvec[i]] for i, row in enumerate(A)]
    for i in range(nf):
        piv = max(range(i, nf), key=lambda r: abs(M[r][i]))
        M[i], M[piv] = M[piv], M[i]
        for r in range(nf):
            if r != i and M[i][i]:
                k = M[r][i] / M[i][i]
                for c in range(i, nf + 1):
                    M[r][c] -= k * M[i][c]
    coef = [M[i][nf] / M[i][i] for i in range(nf)]
    err = [abs(sum(a * b for a, b in zip(coef, feats(lv, age, lg))) - y) for lv, age, lg, y in rows]
    print("regressão: erro médio", round(sum(err) / len(err), 2), "em", len(rows), "jogadores")

    rnd = random.Random(7)
    out_players = []
    for p in players:
        if p["id"] in match:
            r = S[match[p["id"]]]
            o, pot = r[6], r[7]
            sfpos = POS_SF.get(r[8])
            src = 1
        else:
            v = max(p["v"], 25000)
            age = p["age"] or 25
            o = sum(a * b for a, b in zip(coef, feats(math.log(v), age, lg_of[p["c"]])))
            if lg_of[p["c"]] in ("BRA2",):
                o -= 2.5
            o = int(round(max(45, min(86, o))))
            # potencial estilo FIFA: quanto mais novo, maior a margem; valor alto para a idade = mais potencial
            GAP = {16: (14, 20), 17: (12, 18), 18: (10, 16), 19: (8, 14), 20: (7, 12), 21: (5, 10), 22: (4, 8), 23: (2, 6), 24: (1, 4), 25: (0, 3), 26: (0, 2)}
            lo, hi = GAP.get(max(16, age), (0, 0))
            exp_v = max(0.05, 0.9 * math.exp((o - 70) * 0.16)) * (1.25 if age <= 21 else 1.15 if age <= 24 else 1) * 1e6
            hype = max(-2, min(3, math.log(v / exp_v) * 1.2)) if age <= 24 else 0
            pot = o + max(0, int(round(rnd.uniform(lo, hi) + hype)))
            sfpos = None
            src = 0
        pos = p["pos"]
        # no TM "Seg. Atacante" vira ATA, "Meia Esquerda/Direita" vira ponta: fica como o TM diz
        if (p["age"] or 25) >= 30:
            pot = min(pot, o + 1)
        out_players.append([p["id"], p["n"], p["c"], pos, p["age"] or 25, p["nat"].split("/")[0], o, max(o, pot), p["v"], src,
                            (p["f"] or "d"), p["dob"], int(fotos.get(str(p["id"]), 0)), titles_of(tits.get(str(p["id"]), []))])
    # ---------- clubes ----------
    clubs = []
    for cid, c in tm["clubs"].items():
        if not c.get("p"):
            continue
        clubs.append([int(cid), (c.get("nm") or c["n"]).strip(), c["lg"], [x.upper() for x in (c.get("col") or [])][:2]])
    leagues = []
    for code, (country, conf, tier, cup, nm) in LEAGUES.items():
        if code in tm["leagues"]:
            leagues.append([code, nm, country, conf, tier, cup])
    world = {"v": "2026-12-15", "leagues": leagues, "clubs": clubs,
             "cols": ["id", "nome", "clube", "pos", "idade", "nac", "ovr", "pot", "valor", "fc", "pe", "nasc", "foto", "titulos"],
             "players": out_players}
    os.makedirs(os.path.join(D, "data"), exist_ok=True)
    json.dump(world, open(os.path.join(D, "data", "world.json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    n = len(players)
    print("jogadores:", n, "casados com o FC:", len(match), f"({100 * len(match) / n:.1f}%)", "clubes:", len(clubs), "ligas:", len(leagues))
    # casados por liga
    per = collections.defaultdict(lambda: [0, 0])
    for p in players:
        per[lg_of[p["c"]]][1] += 1
        if p["id"] in match:
            per[lg_of[p["c"]]][0] += 1
    print(" ".join(f"{k}:{a * 100 // b}%" for k, (a, b) in sorted(per.items())))
    json.dump({str(k): v for k, v in match.items()}, open(os.path.join(D, "data", "match.json"), "w"))


if __name__ == "__main__":
    main(*sys.argv[1:5])
