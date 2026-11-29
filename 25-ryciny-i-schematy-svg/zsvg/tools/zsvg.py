"""zsvg v2 — biblioteka schematów SVG Kurs na LDEK (marka 1.0: Hanken Grotesk, butelka/zieleń/kość).
Układ i konwencje jak ryciny W02 farmakologii; kolory = gramatyka kursu (KursLDEW_zrodla/INSTRUKCJA.md §8, kit_v2 theme.mjs KIND),
ta sama, którą aplikacja rysuje bloki ::schemat: bx = stan/struktura, en = proces (enzym, receptor, przemiana),
pr = skutek/objaw, drug() = lek/czynnik, po = postępowanie/decyzja (butelka, tekst krem), zone = strefa.
v1 (Carlito, stare kolory) = zsvg_v1_carlito.py.

Kolory WYŁĄCZNIE przez klasy CSS z var(--d-*, fallback) -> plik przełącza się z motywem aplikacji.
Współrzędne podajesz ręcznie (siatka ~8 px). Szerokość tekstu szacuje tw(); QA mierzy prawdziwe bboxy.

Użycie:
    from zsvg import D
    d = D(780, 430, 'Tytuł (dostępność)', 'Opis pełnym zdaniem: co, skąd, dokąd, gdzie działają leki.')
    d.zone(14, 10, 330, 410, 'KOMÓRKA ŚRÓDBŁONKA')
    d.box(104, 126, 150, 34, ['↑ Ca²⁺ – kalmodulina'])            # bx = struktura/substrat (biały)
    d.box(74, 194, 210, 54, ['eNOS', 'opis'], 'en')               # en = proces: enzym/receptor/kanał/przemiana (szron)
    d.box(129, 278, 100, 34, ['NO'], 'pr')                        # pr = skutek/objaw (ciepłe pole)
    d.box(300, 340, 180, 34, ['leczenie kanałowe'], 'po')        # po = postępowanie/decyzja (butelka)
    d.arrow(179, 160, 179, 192)                                   # strzałka (grot na końcu)
    d.arrow(179, 248, 179, 276, 'L-arginina', lx=187, ly=266)     # z etykietą
    d.drug(370, 150, 'syldenafil (PDE5-i)', leki='syldenafil')    # pigułka leku; leki = ';'-lista nazw do atlasu
    d.block(424, 174, 424, 192)                                   # czerwona linia zakończona poprzeczką = HAMOWANIE
    d.stim(648, 340, 648, 320)                                    # czerwona linia z grotem = lek POBUDZA
    d.write('W03', 'rycina_cox.svg')

Zasady: grot ciemny = przemiana/przepływ/skutek; czerwona poprzeczka = lek hamuje/blokuje;
czerwony grot = lek pobudza/aktywuje; linia przerywana (dashed=True) = sprzężenie zwrotne albo droga opcjonalna; ujemne z etykietą '(−)'.
"""
import html, os, re

STYLE = """<style>
.bx{fill:var(--d-box,#FFFFFF);stroke:var(--d-box-line,#CFDBD1);stroke-width:1.4}
.en{fill:var(--d-enz,#E4ECE5);stroke:var(--d-enz-line,#5E7F6A);stroke-width:1.2}
.pr{fill:var(--d-prod,#F6F1E1);stroke:var(--d-prod-line,#C9B37F);stroke-width:1.2}
.po{fill:var(--d-post,#173A2A);stroke:var(--d-post,#173A2A);stroke-width:1.2}
.dr{fill:var(--d-drug,#F3D9D2);stroke:var(--d-drug-line,#8F2F22);stroke-width:1.2}
.zone{fill:var(--d-zone,#F1ECDD);stroke:none}
.zl{fill:none;stroke:var(--d-ink-2,#4A6E52);stroke-width:1;stroke-dasharray:3 3}
.t{fill:var(--d-ink,#173A2A);font:13px 'Hanken Grotesk',Arial,sans-serif}
.tb{fill:var(--d-ink,#173A2A);font:600 13px 'Hanken Grotesk',Arial,sans-serif}
.ts{fill:var(--d-ink-2,#4A6E52);font:11.5px 'Hanken Grotesk',Arial,sans-serif}
.td{fill:var(--d-drug-line,#8F2F22);font:600 12px 'Hanken Grotesk',Arial,sans-serif}
.tz{fill:var(--d-ink-2,#4A6E52);font:600 12px 'Hanken Grotesk',Arial,sans-serif;letter-spacing:.06em}
.tbo{fill:var(--d-post-ink,#EFE4C6);font:600 13px 'Hanken Grotesk',Arial,sans-serif}
.tso{fill:var(--d-post-ink,#EFE4C6);font:11.5px 'Hanken Grotesk',Arial,sans-serif}
.ln{stroke:var(--d-line,#173A2A);stroke-width:1.3;fill:none}
.lb{stroke:var(--d-drug-line,#8F2F22);stroke-width:1.6;fill:none}
.ld{stroke:var(--d-line,#173A2A);stroke-width:1.2;fill:none;stroke-dasharray:4 3}
.lbd{stroke:var(--d-drug-line,#8F2F22);stroke-width:1.4;fill:none;stroke-dasharray:4 3}
.mem{fill:none;stroke:var(--d-prod-line,#C9B37F);stroke-width:5;stroke-opacity:.45}
.cur{fill:none;stroke:var(--d-enz-line,#5E7F6A);stroke-width:2.2}
.ax{stroke:var(--d-ink-2,#4A6E52);stroke-width:1;fill:none}
</style>
<defs>
<marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--d-line,#173A2A)"/></marker>
<marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--d-drug-line,#8F2F22)"/></marker>
<marker id="tb" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="9" markerHeight="9" orient="auto"><path d="M5,0 L5,10" style="stroke:var(--d-drug-line,#8F2F22);stroke-width:2.4"/></marker>
</defs>"""

# szacunkowa szerokość znaku (Hanken Grotesk, z zapasem ok. 15% na Arial/Helvetica) dla klas
CW = {'t': 7.1, 'tb': 7.3, 'ts': 6.3, 'td': 6.8, 'tz': 7.4, 'tbo': 7.3, 'tso': 6.3}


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
            if kind == 'po':
                cls += 'o'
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
        """Sprzężenie zwrotne / droga opcjonalna (nie lek): przerywana ciemna linia z grotem; ujemne sprzężenie i hamowanie fizjologiczne z etykietą '(−)'."""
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
