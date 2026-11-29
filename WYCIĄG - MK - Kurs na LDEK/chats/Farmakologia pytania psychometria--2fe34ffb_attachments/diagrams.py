"""Own schematic diagrams for the W02 note. Colours are CSS variables with light-theme fallbacks,
so the same SVG recolours inside the themed HTML and still looks right as a standalone <img>."""
import html

STYLE = """
<style>
.bx{fill:var(--d-box,#FFFFFF);stroke:var(--d-line,#15314B);stroke-width:1.2}
.en{fill:var(--d-enz,#E3F4F2);stroke:var(--d-enz-line,#2E8C85);stroke-width:1.2}
.pr{fill:var(--d-prod,#FBF1DC);stroke:var(--d-prod-line,#B8892A);stroke-width:1.2}
.dr{fill:var(--d-drug,#F6E3DE);stroke:var(--d-drug-line,#B85042);stroke-width:1.2}
.zone{fill:var(--d-zone,#EFEBE2);stroke:none}
.t{fill:var(--d-ink,#1C2A37);font:13px Carlito,Calibri,'Segoe UI',sans-serif}
.tb{fill:var(--d-ink,#1C2A37);font:600 13px Carlito,Calibri,'Segoe UI',sans-serif}
.ts{fill:var(--d-ink-2,#4A5A68);font:11.5px Carlito,Calibri,'Segoe UI',sans-serif}
.td{fill:var(--d-drug-line,#B85042);font:600 12px Carlito,Calibri,'Segoe UI',sans-serif}
.tz{fill:var(--d-ink-2,#4A5A68);font:600 12px Carlito,Calibri,'Segoe UI',sans-serif;letter-spacing:.06em}
.ln{stroke:var(--d-line,#15314B);stroke-width:1.3;fill:none}
.lb{stroke:var(--d-drug-line,#B85042);stroke-width:1.6;fill:none}
.ld{stroke:var(--d-line,#15314B);stroke-width:1.2;fill:none;stroke-dasharray:4 3}
</style>
<defs>
<marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--d-line,#15314B)"/></marker>
<marker id="tb" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="9" markerHeight="9" orient="auto"><path d="M5,0 L5,10" style="stroke:var(--d-drug-line,#B85042);stroke-width:2.4"/></marker>
</defs>
"""


class D:
    def __init__(self, w, h, title, desc):
        self.w, self.h = w, h
        self.parts = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" role="img" aria-labelledby="t d" '
                      f'style="max-width:100%;height:auto">',
                      f'<title id="t">{html.escape(title)}</title><desc id="d">{html.escape(desc)}</desc>', STYLE]

    def zone(self, x, y, w, h, label):
        self.parts.append(f'<rect class="zone" x="{x}" y="{y}" width="{w}" height="{h}" rx="10"/>')
        self.parts.append(f'<text class="tz" x="{x+12}" y="{y+20}">{html.escape(label.upper())}</text>')

    def box(self, x, y, w, h, lines, kind='bx'):
        self.parts.append(f'<rect class="{kind}" x="{x}" y="{y}" width="{w}" height="{h}" rx="7"/>')
        n = len(lines)
        for i, ln in enumerate(lines):
            cls = 'tb' if i == 0 else 'ts'
            ty = y + h / 2 + (i - (n - 1) / 2) * 15 + 4.5
            self.parts.append(f'<text class="{cls}" x="{x+w/2}" y="{ty:.1f}" text-anchor="middle">{html.escape(ln)}</text>')
        return (x, y, w, h)

    def drug(self, x, y, text, w=None):
        w = w or (len(text) * 6.6 + 22)
        self.parts.append(f'<rect class="dr" x="{x}" y="{y}" width="{w:.0f}" height="24" rx="12"/>')
        self.parts.append(f'<text class="td" x="{x+w/2:.1f}" y="{y+16}" text-anchor="middle">{html.escape(text)}</text>')
        return (x, y, w, 24)

    def arrow(self, x1, y1, x2, y2, label=None, lx=None, ly=None, anchor='start', dashed=False):
        cls = 'ld' if dashed else 'ln'
        self.parts.append(f'<line class="{cls}" x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" marker-end="url(#ah)"/>')
        if label:
            lx = lx if lx is not None else (x1 + x2) / 2 + 6
            ly = ly if ly is not None else (y1 + y2) / 2 + 4
            self.parts.append(f'<text class="ts" x="{lx}" y="{ly}" text-anchor="{anchor}">{html.escape(label)}</text>')

    def path(self, d, dashed=False):
        cls = 'ld' if dashed else 'ln'
        self.parts.append(f'<path class="{cls}" d="{d}" marker-end="url(#ah)"/>')

    def block(self, x1, y1, x2, y2):
        self.parts.append(f'<line class="lb" x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" marker-end="url(#tb)"/>')

    def text(self, x, y, s, cls='ts', anchor='start'):
        self.parts.append(f'<text class="{cls}" x="{x}" y="{y}" text-anchor="{anchor}">{html.escape(s)}</text>')

    def svg(self):
        return '\n'.join(self.parts + ['</svg>'])


def eikozanoidy():
    d = D(780, 560, 'Kaskada kwasu arachidonowego i punkty działania leków',
          'Fosfolipidy błon przez fosfolipazę A2 dają kwas arachidonowy i lizo-PAF. Kwas arachidonowy przechodzi szlakiem COX do prostanoidów, '
          'szlakiem 5-LOX do leukotrienów i lipoksyn, szlakiem cytochromu P450 do EET i HETE, a nieenzymatycznie do izoprostanów. '
          'Glikokortykosteroidy hamują PLA2, NLPZ i ASA hamują COX, zyleuton hamuje 5-LOX, montelukast blokuje receptor CysLT1, rupatadyna blokuje receptor PAF.')
    d.box(250, 14, 280, 40, ['Fosfolipidy błon komórkowych'])
    d.drug(560, 40, 'glikokortykosteroidy', 150)
    d.text(560, 34, 'przez lipokortynę', 'ts')
    d.block(560, 52, 400, 74)
    d.arrow(390, 54, 390, 96, 'fosfolipaza A₂ (PLA₂)', lx=398, ly=80)
    # PAF branch
    d.arrow(250, 34, 120, 34)
    d.box(14, 14, 104, 40, ['lizo-PAF', 'acetylotransferaza'], 'en')
    d.arrow(66, 54, 66, 86)
    d.box(14, 88, 104, 34, ['PAF'], 'pr')
    d.drug(14, 132, 'rupatadyna, apafant', 150)
    d.text(14, 172, 'blokada receptora PAF', 'ts')
    d.box(290, 98, 200, 38, ['Kwas arachidonowy (20 C)'])
    # four branches
    xs = [(96, 'COX-1 / COX-2', 'syntaza PGH'), (312, '5-LOX + FLAP', ''), (520, 'cytochrom P450', 'epoksygenazy'), (690, 'wolne rodniki', 'bez enzymu')]
    for cx, a, b in xs:
        d.path(f'M390,136 L390,160 L{cx},160 L{cx},186')
        lines = [a] + ([b] if b else [])
        d.box(cx - 78 if cx < 690 else cx - 72, 188, 156 if cx < 690 else 144, 40, lines, 'en')
    d.drug(18, 236, 'NLPZ, ASA (nieodwracalnie)', 172)
    d.block(104, 248, 104, 230)
    d.drug(236, 236, 'zyleuton', 76)
    d.block(300, 248, 300, 230)
    # COX products
    d.arrow(96, 228, 96, 288)
    d.box(30, 290, 132, 34, ['PGG₂ → PGH₂'], 'bx')
    prods = [('TXA₂', 'płytki: agregacja'), ('PGI₂', 'śródbłonek: antyagregacja'), ('PGE₂', 'gorączka, żołądek, nerki'), ('PGF₂α', 'skurcz macicy'), ('PGD₂', 'mastocyty, sen')]
    y = 340
    for i, (a, b) in enumerate(prods):
        yy = y + i * 42
        d.path(f'M96,324 L96,{yy+17} L120,{yy+17}' if i else f'M96,324 L96,{yy+17} L120,{yy+17}')
        d.box(122, yy, 112, 34, [a, b], 'pr')
    # LOX products
    d.arrow(312, 228, 312, 288)
    d.box(262, 290, 100, 34, ['LTA₄'], 'bx')
    d.path('M312,324 L312,350 L292,350 L292,368')
    d.box(250, 370, 84, 40, ['LTB₄', 'chemotaksja'], 'pr')
    d.path('M312,350 L380,350 L380,368')
    d.box(344, 370, 150, 52, ['LTC₄ → LTD₄ → LTE₄', 'cysteinylowe (SRS-A)', 'skurcz oskrzeli'], 'pr')
    d.drug(344, 432, 'montelukast (CysLT₁)', 150)
    d.block(419, 444, 419, 424)
    d.path('M362,307 L410,307 L410,288 L420,288', dashed=True)
    d.box(422, 270, 96, 38, ['lipoksyny', 'przeciwzapalne'], 'pr')
    d.text(424, 322, '12-LOX z LTA₄', 'ts')
    # CYP and isoprostanes
    d.arrow(520, 228, 520, 470)
    d.box(456, 472, 128, 48, ['EET, DHET, HETE', 'nerki, EDHF'], 'pr')
    d.arrow(690, 228, 690, 288)
    d.box(624, 290, 136, 52, ['izoprostany', 'skurcz naczyń', 'NLPZ nie działają'], 'pr')
    return d.svg()


def raa():
    d = D(780, 470, 'Oś renina–angiotensyna–aldosteron i punkty jej blokowania',
          'Angiotensynogen pod wpływem reniny daje angiotensynę I, ACE przekształca ją w angiotensynę II, która przez receptor AT1 kurczy naczynia i zwiększa wydzielanie aldosteronu. '
          'ACE rozkłada też bradykininę, a neprylizyna rozkłada peptydy natriuretyczne i bradykininę. Punkty blokowania: beta-blokery, aliskiren, inhibitory ACE, sartany, antagoniści aldosteronu, sakubitryl.')
    d.zone(14, 10, 370, 450, 'Główna oś')
    d.zone(400, 10, 366, 450, 'Gałęzie boczne')
    d.box(40, 44, 210, 38, ['Angiotensynogen (wątroba)'])
    d.arrow(145, 82, 145, 128, 'renina (aparat przykłębuszkowy)', lx=153, ly=104)
    d.text(153, 120, 'bodźce: ↓RR, ↓Na⁺, β₁', 'ts')
    d.drug(270, 60, '1 β-blokery', 92)
    d.block(270, 72, 252, 80)
    d.drug(270, 96, '2 aliskiren', 92)
    d.block(270, 108, 152, 108)
    d.box(40, 130, 210, 36, ['Angiotensyna I (10 aa)'])
    d.arrow(145, 166, 145, 212, 'ACE (= kininaza II)', lx=153, ly=192)
    d.drug(270, 176, '3 inhibitory ACE', 104)
    d.block(270, 188, 152, 188)
    d.box(40, 214, 210, 36, ['Angiotensyna II (8 aa)'])
    d.arrow(145, 250, 145, 290)
    d.box(40, 292, 210, 36, ['receptor AT₁ (Gq)'], 'en')
    d.drug(270, 298, '4 sartany', 72)
    d.block(270, 310, 252, 310)
    d.arrow(100, 328, 100, 366)
    d.box(30, 368, 140, 50, ['skurcz naczyń', 'remodeling, zapalenie'], 'pr')
    d.arrow(200, 328, 200, 366)
    d.box(178, 368, 150, 50, ['aldosteron', '→ Na⁺ i woda, ↓K⁺'], 'pr')
    d.drug(196, 428, '5 spironolakton, eplerenon', 168)
    d.block(253, 428, 253, 420)
    # side branches
    d.box(420, 44, 160, 36, ['Bradykinina'])
    d.arrow(580, 62, 640, 62)
    d.box(642, 44, 108, 36, ['nieaktywne'], 'bx')
    d.text(590, 56, 'ACE', 'ts')
    d.text(420, 100, 'ACEI hamuje ten rozkład → ↑ bradykininy:', 'ts')
    d.text(420, 116, 'kaszel, obrzęk naczynioruchowy, ↑NO (plejotropia)', 'ts')
    d.box(420, 150, 160, 36, ['ANP, BNP, CNP'])
    d.arrow(580, 168, 640, 168, 'NEP', lx=594, ly=162)
    d.box(642, 150, 108, 36, ['nieaktywne'], 'bx')
    d.drug(600, 196, '6 sakubitryl', 96)
    d.block(616, 196, 612, 172)
    d.text(420, 240, 'ARNI = sakubitryl + walsartan: hamowany', 'ts')
    d.text(420, 256, 'tylko jeden z dwóch enzymów rozkładających', 'ts')
    d.text(420, 272, 'bradykininę → mniej obrzęku niż ACEI + NEP-i', 'ts')
    d.box(420, 306, 160, 36, ['Angiotensyna I'])
    d.arrow(580, 324, 640, 324, 'ACE2', lx=592, ly=318)
    d.box(642, 300, 108, 48, ['AT-(1-7)', 'receptor Mas', 'działa przeciwnie'], 'pr')
    d.text(420, 378, 'ACEI zwiększa AT-(1-7) ok. 10×.', 'ts')
    d.text(420, 394, 'Przez ACE2 do komórek wnika SARS-CoV-2.', 'ts')
    d.arrow(250, 232, 420, 324, dashed=True)
    return d.svg()


def no():
    d = D(780, 430, 'Szlak tlenku azotu od śródbłonka do mięśnia gładkiego i miejsca działania leków',
          'W śródbłonku bodźce zwiększają wapń, kalmodulina aktywuje eNOS, która z L-argininy wytwarza NO. NO dyfunduje do miocytu i aktywuje rozpuszczalną cyklazę guanylową, '
          'rośnie cGMP, kinaza białkowa G powoduje rozkurcz. PDE5 rozkłada cGMP. Azotany, molsydomina i nitroprusydek dostarczają NO, riocyguat stymuluje cyklazę, syldenafil hamuje PDE5.')
    d.zone(14, 10, 330, 410, 'Komórka śródbłonka')
    d.zone(436, 10, 330, 410, 'Komórka mięśnia gładkiego')
    d.box(34, 40, 290, 52, ['bradykinina (B₂), ACh (M₃), histamina (H₁),', 'ADP, 5-HT, trombina, subst. P, shear stress'], 'bx')
    d.arrow(179, 92, 179, 124)
    d.box(104, 126, 150, 34, ['↑ Ca²⁺ – kalmodulina'], 'bx')
    d.arrow(179, 160, 179, 192)
    d.box(84, 194, 190, 40, ['eNOS (NOS-3)', 'hamuje: kaweolina 1, ADMA'], 'en')
    d.text(34, 256, 'statyny uwalniają eNOS od kaweoliny', 'ts')
    d.arrow(179, 234, 179, 276, 'L-arginina + O₂', lx=187, ly=262)
    d.box(129, 278, 100, 34, ['NO'], 'pr')
    d.path('M229,295 L470,295')
    d.text(300, 287, 'dyfuzja', 'ts')
    d.box(472, 274, 274, 44, ['sGC (hem z Fe²⁺)', 'rozpuszczalna cyklaza guanylowa'], 'en')
    d.arrow(609, 274, 609, 232, 'GTP → cGMP', lx=617, ly=256)
    d.box(534, 192, 150, 38, ['cGMP'], 'pr')
    d.arrow(609, 192, 609, 152)
    d.box(500, 112, 218, 38, ['kinaza białkowa G (PKG)'], 'en')
    d.arrow(609, 112, 609, 80)
    d.box(500, 40, 218, 38, ['↓Ca²⁺, defosforylacja MLC', 'ROZKURCZ'], 'pr')
    d.arrow(534, 211, 470, 211)
    d.box(380, 194, 88, 34, ['PDE5', '→ 5′-GMP'], 'en')
    d.drug(370, 150, 'syldenafil (PDE5-i)', 128)
    d.block(424, 174, 424, 192)
    d.drug(560, 340, 'riocyguat (stymulator sGC)', 176)
    d.arrow(648, 340, 648, 320)
    d.drug(256, 340, 'azotany (pośrednio)', 140)
    d.drug(256, 372, 'molsydomina, nitroprusydek', 176)
    d.text(256, 410, 'bezpośredni donory NO', 'ts')
    d.path('M420,352 L470,352 L470,310 L472,310')
    return d.svg()


if __name__ == '__main__':
    import sys
    out = sys.argv[1]
    for name, fn in [('rycina_eikozanoidy', eikozanoidy), ('rycina_raa', raa), ('rycina_no', no)]:
        open(f'{out}/{name}.svg', 'w').write(fn())
    print('ok')
