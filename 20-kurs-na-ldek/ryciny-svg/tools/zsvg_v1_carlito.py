"""zsvg — biblioteka rycin ZENIT (styl jak ryciny W02: rycina_raa/no/eikozanoidy).

Kolory WYŁĄCZNIE przez klasy CSS z var(--d-*, fallback) -> plik przełącza się z motywem aplikacji.
Współrzędne podajesz ręcznie (siatka ~8 px). Szerokość tekstu szacuje tw(); QA mierzy prawdziwe bboxy.

Użycie:
    from zsvg import D
    d = D(780, 430, 'Tytuł (dostępność)', 'Opis pełnym zdaniem: co, skąd, dokąd, gdzie działają leki.')
    d.zone(14, 10, 330, 410, 'KOMÓRKA ŚRÓDBŁONKA')
    d.box(104, 126, 150, 34, ['↑ Ca²⁺ – kalmodulina'])            # bx = struktura/substrat (biały)
    d.box(74, 194, 210, 54, ['eNOS', 'opis'], 'en')               # en = enzym/receptor/kanał/transporter (zielony)
    d.box(129, 278, 100, 34, ['NO'], 'pr')                        # pr = produkt/efekt (złoty)
    d.arrow(179, 160, 179, 192)                                   # strzałka (grot na końcu)
    d.arrow(179, 248, 179, 276, 'L-arginina', lx=187, ly=266)     # z etykietą
    d.drug(370, 150, 'syldenafil (PDE5-i)', leki='syldenafil')    # pigułka leku; leki = ';'-lista nazw do atlasu
    d.block(424, 174, 424, 192)                                   # czerwona linia zakończona poprzeczką = HAMOWANIE
    d.stim(648, 340, 648, 320)                                    # czerwona linia z grotem = lek POBUDZA
    d.write('W03', 'rycina_cox.svg')

Zasady: grot ciemny = przemiana/przepływ/skutek; czerwona poprzeczka = lek hamuje/blokuje;
czerwony grot = lek pobudza/aktywuje; linia przerywana (dashed=True) = hamowanie fizjologiczne/sprzężenie zwrotne.
"""
import html, os, re

STYLE = """<style>
.bx{fill:var(--d-box,#FFFFFF);stroke:var(--d-line,#15314B);stroke-width:1.2}
.en{fill:var(--d-enz,#E3F4F2);stroke:var(--d-enz-line,#2E8C85);stroke-width:1.2}
.pr{fill:var(--d-prod,#FBF1DC);stroke:var(--d-prod-line,#B8892A);stroke-width:1.2}
.dr{fill:var(--d-drug,#F6E3DE);stroke:var(--d-drug-line,#B85042);stroke-width:1.2}
.zone{fill:var(--d-zone,#EFEBE2);stroke:none}
.zl{fill:none;stroke:var(--d-ink-2,#4A5A68);stroke-width:1;stroke-dasharray:3 3}
.t{fill:var(--d-ink,#1C2A37);font:13px Carlito,Calibri,'Segoe UI',sans-serif}
.tb{fill:var(--d-ink,#1C2A37);font:600 13px Carlito,Calibri,'Segoe UI',sans-serif}
.ts{fill:var(--d-ink-2,#4A5A68);font:11.5px Carlito,Calibri,'Segoe UI',sans-serif}
.td{fill:var(--d-drug-line,#B85042);font:600 12px Carlito,Calibri,'Segoe UI',sans-serif}
.tz{fill:var(--d-ink-2,#4A5A68);font:600 12px Carlito,Calibri,'Segoe UI',sans-serif;letter-spacing:.06em}
.ln{stroke:var(--d-line,#15314B);stroke-width:1.3;fill:none}
.lb{stroke:var(--d-drug-line,#B85042);stroke-width:1.6;fill:none}
.ld{stroke:var(--d-line,#15314B);stroke-width:1.2;fill:none;stroke-dasharray:4 3}
.lbd{stroke:var(--d-drug-line,#B85042);stroke-width:1.4;fill:none;stroke-dasharray:4 3}
.mem{fill:none;stroke:var(--d-prod-line,#B8892A);stroke-width:5;stroke-opacity:.45}
.cur{fill:none;stroke:var(--d-enz-line,#2E8C85);stroke-width:2.2}
.ax{stroke:var(--d-ink-2,#4A5A68);stroke-width:1;fill:none}
</style>
<defs>
<marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--d-line,#15314B)"/></marker>
<marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--d-drug-line,#B85042)"/></marker>
<marker id="tb" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="9" markerHeight="9" orient="auto"><path d="M5,0 L5,10" style="stroke:var(--d-drug-line,#B85042);stroke-width:2.4"/></marker>
</defs>"""

# szacunkowa szerokość znaku (Carlito) dla klas
CW = {'t': 6.4, 'tb': 6.8, 'ts': 5.7, 'td': 6.3, 'tz': 6.9}


def tw(s, cls='t'):
    """Szacowana szerokość tekstu w px (do doboru szerokości pudełek)."""
    return len(s) * CW.get(cls, 6.4)


def esc(s):
    return html.escape(s, quote=False)


class D:
    def __init__(self, w, h, title, desc):
        self.w, self.h, self.title, self.desc = w, h, title, desc
        self.parts = []

    # ---- tło / strefy
    def zone(self, x, y, w, h, label=None, dashed=False):
        self.parts.append(f'<rect class="{"zl" if dashed else "zone"}" x="{x}" y="{y}" width="{w}" height="{h}" rx="10"/>')
        if label:
            self.parts.append(f'<text class="tz" x="{x + 12}" y="{y + 20}">{esc(label)}</text>')

    # ---- pudełka
    def box(self, x, y, w, h, lines, kind='bx', bold_first=True, align='middle', rx=7):
        """lines: lista linii; pierwsza pogrubiona (tb), kolejne mniejsze (ts)."""
        self.parts.append(f'<rect class="{kind}" x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}"/>')
        n = len(lines)
        lh = [17 if (i == 0 and bold_first) else 15 for i in range(n)]
        total = sum(lh)
        cy = y + (h - total) / 2
        tx = x + w / 2 if align == 'middle' else x + 10
        for i, ln in enumerate(lines):
            cls = 'tb' if (i == 0 and bold_first) else 'ts'
            base = cy + lh[i] - 4.5
            self.parts.append(f'<text class="{cls}" x="{tx:.1f}" y="{base:.1f}" text-anchor="{"middle" if align == "middle" else "start"}">{esc(ln)}</text>')
            cy += lh[i]
        return (x, y, w, h)

    def drug(self, x, y, label, w=None, leki=None, h=24):
        """Pigułka leku. x,y = lewy górny róg. Szerokość domyślnie dopasowana do tekstu."""
        if w is None:
            w = round(tw(label, 'td') + 22)
        data = f' data-leki="{esc(leki if leki else label)}"'
        self.parts.append(f'<g class="lek"{data}><rect class="dr" x="{x}" y="{y}" width="{w}" height="{h}" rx="{h / 2}"/>'
                          f'<text class="td" x="{x + w / 2:.1f}" y="{y + h / 2 + 4.3:.1f}" text-anchor="middle">{esc(label)}</text></g>')
        return (x, y, w, h)

    # ---- tekst
    def text(self, x, y, s, cls='ts', anchor='start'):
        self.parts.append(f'<text class="{cls}" x="{x}" y="{y}" text-anchor="{anchor}">{esc(s)}</text>')

    def lines(self, x, y, arr, cls='ts', anchor='start', lh=15):
        for i, s in enumerate(arr):
            self.text(x, y + i * lh, s, cls, anchor)

    # ---- linie
    def arrow(self, x1, y1, x2, y2, label=None, lx=None, ly=None, anchor='start', dashed=False, both=False):
        cls = 'ld' if dashed else 'ln'
        st = ' marker-start="url(#ah)"' if both else ''
        self.parts.append(f'<line class="{cls}" x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}"{st} marker-end="url(#ah)"/>')
        if label:
            if lx is None:
                if abs(y2 - y1) < abs(x2 - x1):   # pozioma: etykieta nad linią, wyśrodkowana
                    lx, ly, anchor = (x1 + x2) / 2, min(y1, y2) - 7, 'middle'
                else:                              # pionowa: etykieta na prawo od linii
                    lx, ly = max(x1, x2) + 8, (y1 + y2) / 2 + 4
            self.text(lx, ly, label, 'ts', anchor)

    def path(self, d_, arrow=True, cls='ln'):
        m = ' marker-end="url(#ah)"' if arrow else ''
        if arrow and cls in ('lb', 'lbd'):
            m = ' marker-end="url(#ar)"'
        self.parts.append(f'<path class="{cls}" d="{d_}"{m}/>')

    def line(self, x1, y1, x2, y2, cls='ln'):
        self.parts.append(f'<line class="{cls}" x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}"/>')

    def block(self, x1, y1, x2, y2, path=None):
        """Lek HAMUJE: czerwona linia z poprzeczką na końcu (x2,y2 = miejsce blokady)."""
        if path:
            self.parts.append(f'<path class="lb" d="{path}" marker-end="url(#tb)"/>')
        else:
            self.parts.append(f'<line class="lb" x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" marker-end="url(#tb)"/>')

    def stim(self, x1, y1, x2, y2, path=None):
        """Lek POBUDZA / AKTYWUJE: czerwona linia z czerwonym grotem."""
        if path:
            self.parts.append(f'<path class="lb" d="{path}" marker-end="url(#ar)"/>')
        else:
            self.parts.append(f'<line class="lb" x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" marker-end="url(#ar)"/>')

    def inhib(self, x1, y1, x2, y2, label=None, lx=None, ly=None):
        """Hamowanie FIZJOLOGICZNE (nie lek): przerywana ciemna linia z grotem; dopisz etykietę '(−)'."""
        self.parts.append(f'<line class="ld" x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" marker-end="url(#ah)"/>')
        if label:
            self.text(lx if lx is not None else (x1 + x2) / 2 + 6, ly if ly is not None else (y1 + y2) / 2, label)

    def membrane(self, x1, y1, x2, y2):
        """Gruba półprzezroczysta linia = błona komórkowa."""
        self.parts.append(f'<line class="mem" x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}"/>')

    def raw(self, s):
        self.parts.append(s)

    # ---- wyjście
    def svg(self):
        return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {self.w} {self.h}" role="img" aria-labelledby="t d" '
                f'style="max-width:100%;height:auto">\n<title id="t">{esc(self.title)}</title><desc id="d">{esc(self.desc)}</desc>\n'
                + STYLE + '\n' + '\n'.join(self.parts) + '\n</svg>\n')

    def write(self, folder, name):
        os.makedirs(folder, exist_ok=True)
        p = os.path.join(folder, name)
        s = self.svg()
        assert '#' not in re.sub(r'var\(--d-[a-z0-9-]+,#[0-9A-Fa-f]{6}\)|url\(#\w+\)|id="\w+"', '', s.split('</defs>', 1)[1]), \
            'kolor zapisany na sztywno poza var(--d-*)'
        open(p, 'w', encoding='utf-8').write(s)
        print('zapisano', p)
        return p
