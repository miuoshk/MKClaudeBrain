"""Ryciny do notatki W01b (zmienność odpowiedzi, farmakogenetyka, interakcje).
Uruchom: python3 /home/claude/w/src/W01b.py"""
import sys
sys.path.insert(0, '/home/claude/w/tools')
from zsvg_v1_carlito import D, esc, tw

OUT = '/home/claude/w/notatki/W01b'


def mbox(d, x, y, w, h, bold, small=(), kind='bx'):
    """Pudełko: linie pogrubione (tb), potem mniejsze (ts), wyśrodkowane."""
    d.raw(f'<rect class="{kind}" x="{x}" y="{y}" width="{w}" height="{h}" rx="7"/>')
    lines = [(s, 'tb', 17) for s in bold] + [(s, 'ts', 15) for s in small]
    cy = y + (h - sum(l[2] for l in lines)) / 2
    for s, cls, lh in lines:
        d.raw(f'<text class="{cls}" x="{x + w / 2:.1f}" y="{cy + lh - 4.5:.1f}" text-anchor="middle">{esc(s)}</text>')
        cy += lh


def pw(label):
    return round(tw(label, 'td') + 22)


# ---------------------------------------------------------------- interakcje na CYP i P-gp
def interakcje_cyp():
    d = D(820, 636, 'Interakcje farmakokinetyczne na CYP3A4, CYP2C9 i glikoproteinie P',
          'Lek będący substratem CYP3A4 (simwastatyna, lowastatyna, atorwastatyna, midazolam, cyklosporyna, takrolimus, karbamazepina, '
          'hormonalna antykoncepcja) jest rozkładany do nieaktywnych metabolitów. Inhibitory (klarytromycyna, erytromycyna, ketokonazol, '
          'itrakonazol, rytonawir, sok grejpfrutowy) hamują enzym w ciągu godzin–dni, więc stężenie substratu rośnie i pojawia się toksyczność. '
          'Induktory (ryfampicyna, karbamazepina, fenytoina, fenobarbital, dziurawiec) zwiększają ilość enzymu w ciągu 7–10 dni, więc stężenie '
          'substratu spada i lek przestaje działać. Flukonazol, metronidazol i amiodaron hamują CYP2C9 i nasilają działanie S-warfaryny. '
          'Glikoproteina P wyrzuca digoksynę i dabigatran z enterocytu z powrotem do światła jelita; makrolidy ją hamują (↑ stężenia), dziurawiec indukuje (↓ stężenia).')
    # --- górna część: CYP3A4
    d.zone(14, 10, 290, 394, 'INHIBITORY CYP3A4')
    d.zone(316, 10, 192, 394, 'WĄTROBA, JELITO')
    d.zone(520, 10, 286, 394, 'INDUKTORY CYP3A4')
    d.lines(26, 50, ['działają od razu (godziny–dni)', 'i szybko mijają'])
    d.lines(532, 50, ['narastają 7–10 dni (ryfampicyna ok. 3 dni),', 'ustępują 2–3 tygodnie po odstawieniu'])
    mbox(d, 326, 40, 172, 104, ['lek – substrat CYP3A4'],
         ['simwastatyna, lowastatyna,', 'atorwastatyna, midazolam,', 'cyklosporyna, takrolimus,', 'karbamazepina,', 'antykoncepcja hormonalna'])
    d.arrow(412, 144, 412, 176)
    mbox(d, 352, 178, 120, 128, ['CYP3A4'], ['wątroba,', 'ściana jelita'], 'en')
    d.arrow(412, 306, 412, 336)
    mbox(d, 336, 338, 152, 40, ['metabolity'], ['→ wydalanie'])
    inh = [('klarytromycyna, erytromycyna', 'klarytromycyna;erytromycyna'),
           ('ketokonazol, itrakonazol', 'ketokonazol;itrakonazol'),
           ('rytonawir', 'rytonawir'),
           ('sok grejpfrutowy', 'sok grejpfrutowy')]
    for i, (lab, leki) in enumerate(inh):
        cy = 194 + 28 * i
        d.drug(290 - pw(lab), cy - 12, lab, leki=leki)
        d.block(290, cy, 349, cy)
    ind = [('ryfampicyna', 'ryfampicyna'),
           ('karbamazepina, fenytoina', 'karbamazepina;fenytoina'),
           ('fenobarbital', 'fenobarbital'),
           ('dziurawiec', 'dziurawiec')]
    for i, (lab, leki) in enumerate(ind):
        cy = 194 + 28 * i
        d.drug(534, cy - 12, lab, leki=leki)
        d.stim(534, cy, 475, cy)
    mbox(d, 26, 306, 264, 88, ['↑ stężenia substratu → toksyczność'],
         ['simwastatyna → rabdomioliza', 'midazolam → przedłużona sedacja', 'karbamazepina → zatrucie'], 'pr')
    mbox(d, 532, 306, 262, 88, ['↓ stężenia substratu → nieskuteczność'],
         ['antykoncepcja hormonalna', 'warfaryna, cyklosporyna', 'glikokortykosteroidy'], 'pr')

    # --- dolna część: CYP2C9 i P-gp
    d.zone(14, 420, 390, 206, 'CYP2C9')
    d.zone(418, 420, 388, 206, 'GLIKOPROTEINA P (P-gp)')
    mbox(d, 26, 518, 150, 46, ['S-warfaryna'], ['zahamowanie: ↑ INR'])
    d.arrow(176, 541, 210, 541)
    mbox(d, 212, 521, 90, 40, ['CYP2C9'], [], 'en')
    d.arrow(302, 541, 326, 541)
    mbox(d, 328, 521, 70, 40, ['metabolit'], [], 'bx')
    lab = 'flukonazol, metronidazol, amiodaron'
    d.drug(257 - pw(lab) / 2, 462, lab, leki='flukonazol;metronidazol;amiodaron')
    d.block(257, 486, 257, 519)
    d.text(26, 592, 'skutek: silniejsze działanie przeciwkrzepliwe, krwawienie')
    mbox(d, 430, 508, 166, 66, ['digoksyna, dabigatran'], ['hamowanie P-gp: ↑ stężenia', 'indukcja P-gp: ↓ stężenia'])
    d.arrow(596, 541, 624, 541)
    mbox(d, 626, 521, 70, 40, ['P-gp'], [], 'en')
    d.arrow(696, 541, 720, 541)
    mbox(d, 722, 518, 74, 46, ['wyrzut'], ['do jelita'])
    lab = 'klarytromycyna, erytromycyna'
    d.drug(661 - pw(lab) / 2, 462, lab, leki='klarytromycyna;erytromycyna')
    d.block(661, 486, 661, 519)
    d.drug(661 - pw('dziurawiec') / 2, 588, 'dziurawiec', leki='dziurawiec')
    d.stim(661, 588, 661, 563)
    d.write(OUT, 'rycina_interakcje_cyp.svg')


# ---------------------------------------------------------------- rodzaje interakcji
def rodzaje():
    d = D(820, 604, 'Rodzaje interakcji leków z przykładami',
          'Interakcja farmaceutyczna zachodzi poza organizmem, np. aminoglikozyd unieczynniany przez penicylinę w jednej butelce. '
          'Farmakokinetyczna zmienia stężenie leku przy jego celu na etapie wchłaniania (tetracykliny z wapniem lub żelazem), dystrybucji '
          '(sulfonamidy wypierają warfarynę z albuminy), metabolizmu (ryfampicyna przyspiesza rozkład warfaryny) albo wydalania '
          '(probenecyd hamuje sekrecję penicylin). Farmakodynamiczna nie zmienia stężenia, tylko efekt: antagonizm (propranolol i salbutamol), '
          'synergizm addycyjny, hiperaddycyjny (sulfametoksazol z trimetoprimem) i infraaddycyjny. Mieszana łączy oba mechanizmy '
          '(fenylbutazon i warfaryna).')
    CX, CW = 206, 182          # kategorie
    SX, SW = 430, 372          # podtypy
    bus1, bus2 = 190, 410
    cats = []

    def cat(y, h, bold, small):
        mbox(d, CX, y, CW, h, bold, small)
        cats.append(y + h / 2)

    def subs(y0, items):
        ys = []
        y = y0
        for bold, small, h in items:
            mbox(d, SX, y, SW, h, bold, small)
            ys.append(y + h / 2)
            y += h + 6
        return ys

    # farmaceutyczna
    cat(20, 62, ['farmaceutyczna'], ['poza organizmem:', 'strzykawka, kroplówka'])
    mbox(d, SX, 28, SW, 46, ['aminoglikozyd + penicylina w jednej butelce'], ['β-laktam unieczynnia aminoglikozyd'], 'pr')
    d.arrow(CX + CW, 51, SX - 2, 51)
    # farmakokinetyczna
    fk = subs(106, [(['wchłanianie'], ['tetracykliny + preparaty wapnia lub żelaza → chelat'], 44),
                    (['dystrybucja'], ['sulfonamidy przejściowo wypierają warfarynę z albuminy'], 44),
                    (['metabolizm'], ['ryfampicyna (induktor) przyspiesza rozkład warfaryny'], 44),
                    (['wydalanie'], ['probenecyd hamuje sekrecję kanalikową penicylin'], 44)])
    cat(106 + (fk[-1] + 22 - 106) / 2 - 40, 80, ['farmakokinetyczna'], ['zmienia stężenie', 'leku A przy celu', '(wchłanianie → wydalanie)'])
    # farmakodynamiczna
    fd = subs(312, [(['antagonizm (1 + 1 = 0)'], ['propranolol znosi rozkurcz oskrzeli po salbutamolu',
                                                  'rodzaje: kompetycyjny, czynnościowy, chemiczny'], 60),
                    (['synergizm addycyjny (1 + 1 = 2)'], ['dwa leki hipotensyjne z różnych grup'], 44),
                    (['synergizm hiperaddycyjny (1 + 1 = 3)'], ['sulfametoksazol + trimetoprim; etanol + benzodiazepiny'], 44),
                    (['synergizm infraaddycyjny (1 + 1 = 1,5)'], ['efekt większy niż jednego leku, mniejszy niż suma'], 44)])
    fd_top, fd_bot = 312, fd[-1] + 22
    cat((fd_top + fd_bot) / 2 - 40, 80, ['farmakodynamiczna'], ['stężenie bez zmian,', 'zmienia się efekt', '(receptor, narząd)'])
    # mieszana
    my = fd_bot + 18
    cat(my, 52, ['mieszana'], ['oba mechanizmy naraz'])
    mbox(d, SX, my + 3, SW, 46, ['fenylbutazon + warfaryna'], ['wypiera ją z białek i hamuje jej metabolizm'], 'pr')
    d.arrow(CX + CW, my + 26, SX - 2, my + 26)
    # szyny kategorie -> podtypy
    for ys, cy in [(fk, cats[1]), (fd, cats[2])]:
        d.line(CX + CW, cy, bus2, cy)
        d.line(bus2, ys[0], bus2, ys[-1])
        for y in ys:
            d.arrow(bus2, y, SX - 2, y)
    # korzeń
    ry = (cats[0] + cats[-1]) / 2
    mbox(d, 20, ry - 34, 150, 68, ['interakcja leków'], ['lek B zmienia', 'działanie leku A'])
    d.line(170, ry, bus1, ry)
    d.line(bus1, cats[0], bus1, cats[-1])
    for cy in cats:
        d.arrow(bus1, cy, CX - 2, cy)
    d.lines(20, ry + 64, ['Czy zmienia się stężenie', 'leku A przy jego celu?', 'tak → farmakokinetyczna', 'nie → farmakodynamiczna'])
    d.write(OUT, 'rycina_rodzaje_interakcji.svg')


# ---------------------------------------------------------------- farmakogenetyka
def farmakogenetyka():
    d = D(820, 548, 'Fenotypy metabolizerów: lek aktywny a prolek',
          'Metoprolol jest lekiem aktywnym unieczynnianym przez CYP2D6; silne inhibitory CYP2D6 (paroksetyna, chinidyna) dają efekt jak u wolnego '
          'metabolizera. Kodeina (CYP2D6 → morfina) i klopidogrel (CYP2C19 → aktywny metabolit) są prolekami. U wolnego metabolizera lek aktywny '
          'się kumuluje i daje działania niepożądane, a prolek słabo się aktywuje i nie działa. U ultraszybkiego metabolizera (duplikacje genu) '
          'standardowa dawka leku aktywnego jest nieskuteczna, a z proleku powstaje za dużo metabolitu, np. morfiny z kodeiny.')
    d.zone(14, 10, 390, 244, 'LEK AKTYWNY')
    d.zone(418, 10, 388, 244, 'PROLEK')
    # lek aktywny
    mbox(d, 40, 44, 150, 36, ['metoprolol'])
    d.arrow(115, 80, 115, 110)
    mbox(d, 40, 112, 150, 36, ['CYP2D6'], [], 'en')
    d.arrow(115, 148, 115, 178)
    mbox(d, 30, 180, 170, 40, ['nieaktywny metabolit'])
    lab = 'paroksetyna, chinidyna'
    d.drug(226, 118, lab, leki='paroksetyna;chinidyna')
    d.block(226, 130, 193, 130)
    d.lines(226, 160, ['silne inhibitory CYP2D6:', 'efekt jak u wolnego', 'metabolizera'])
    d.lines(226, 212, ['znany odmienny genotyp:', 'bisoprolol zamiast metoprololu'])
    # proleki
    for x0, sub, enz, prod, prod2 in [(440, 'kodeina', 'CYP2D6', 'morfina', 'działa przeciwbólowo'),
                                      (626, 'klopidogrel', 'CYP2C19', 'aktywny metabolit', 'blokuje P2Y₁₂')]:
        cx = x0 + 80
        mbox(d, x0 + 5, 44, 150, 36, [sub])
        d.arrow(cx, 80, cx, 110)
        mbox(d, x0 + 5, 112, 150, 36, [enz], [], 'en')
        d.arrow(cx, 148, cx, 178)
        mbox(d, x0, 180, 160, 46, [prod], [prod2], 'pr')
    # macierz fenotypów
    d.zone(14, 268, 792, 272, 'FENOTYP METABOLIZERA → SKUTEK')
    C1, C2, C3 = (26, 220), (262, 260), (538, 256)
    d.text(C2[0] + C2[1] / 2, 304, 'lek aktywny (metoprolol)', 'tb', 'middle')
    d.text(C3[0] + C3[1] / 2, 304, 'prolek (kodeina, klopidogrel)', 'tb', 'middle')
    rows = [
        (['wolny metabolizer'], ['allele o upośledzonej funkcji'],
         (['kumulacja leku'], ['działania niepożądane', 'po standardowej dawce'], 'pr'),
         (['słaba aktywacja → brak działania'], ['klopidogrel: zakrzepica w stencie'], 'pr')),
        (['prawidłowy metabolizer'], ['dwie prawidłowe kopie genu'],
         (['działanie typowe'], [], 'bx'),
         (['działanie typowe'], [], 'bx')),
        (['ultraszybki metabolizer'], ['duplikacje genu (wiele kopii)'],
         (['szybki rozkład'], ['standardowa dawka nieskuteczna'], 'pr'),
         (['dużo metabolitu → zatrucie'], ['kodeina: dużo morfiny,', 'depresja oddechowa'], 'pr')),
    ]
    y = 318
    for b, s, a1, a2 in rows:
        h = 64
        mbox(d, C1[0], y, C1[1], h, b, s)
        mbox(d, C2[0], y, C2[1], h, a1[0], a1[1], a1[2])
        mbox(d, C3[0], y, C3[1], h, a2[0], a2[1], a2[2])
        y += h + 8
    d.write(OUT, 'rycina_farmakogenetyka.svg')


if __name__ == '__main__':
    interakcje_cyp()
    rodzaje()
    farmakogenetyka()
