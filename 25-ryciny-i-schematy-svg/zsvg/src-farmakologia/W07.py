"""Ryciny do notatki W07 (niewydolność serca, dławica, arytmie, lipidy).
Uruchom: python3 /home/claude/w/src/W07.py"""
import sys, os, re, shutil
sys.path.insert(0, '/home/claude/w/tools')
from zsvg_v1_carlito import D, esc, tw

OUT = '/home/claude/w/notatki/W07'
SCHEMATY = '/home/claude/w/schematy'


# ---------------------------------------------------------------- pomocnicze
def rich(s):
    """'I_{Na}' -> I z indeksem dolnym (tspan). Reszta tekstu escapowana."""
    out, reset = '', False
    for p in re.split(r'(_\{[^}]*\})', s):
        if not p:
            continue
        if p.startswith('_{'):
            out += f'<tspan dy="3" style="font-size:11.5px">{esc(p[2:-1])}</tspan>'
            reset = True
        else:
            out += f'<tspan dy="-3">{esc(p)}</tspan>' if reset else esc(p)
            reset = False
    return out


def mbox(d, x, y, w, h, bold, small=(), kind='bx'):
    """Pudełko: linie pogrubione (tb), potem mniejsze (ts); obsługuje indeksy _{..}."""
    d.raw(f'<rect class="{kind}" x="{x}" y="{y}" width="{w}" height="{h}" rx="7"/>')
    lines = [(s, 'tb', 17) for s in bold] + [(s, 'ts', 15) for s in small]
    cy = y + (h - sum(l[2] for l in lines)) / 2
    for s, cls, lh in lines:
        d.raw(f'<text class="{cls}" x="{x + w / 2:.1f}" y="{cy + lh - 4.5:.1f}" text-anchor="middle">{rich(s)}</text>')
        cy += lh


def drug2(d, x, y, lines, leki, w=None):
    """Pigułka dwuwierszowa."""
    if w is None:
        w = round(max(tw(s, 'td') for s in lines) + 22)
    h = 16 * len(lines) + 8
    t = ''.join(f'<text class="td" x="{x + w / 2:.1f}" y="{y + 16 + 16 * i:.1f}" text-anchor="middle">{esc(s)}</text>'
                for i, s in enumerate(lines))
    d.raw(f'<g class="lek" data-leki="{esc(leki)}"><rect class="dr" x="{x}" y="{y}" width="{w}" height="{h}" rx="12"/>{t}</g>')
    return (x, y, w, h)


def rtext(d, x, y, s, cls='tb', anchor='middle'):
    d.raw(f'<text class="{cls}" x="{x}" y="{y}" text-anchor="{anchor}">{rich(s)}</text>')


def pw(label):
    return round(tw(label, 'td') + 22)


# ---------------------------------------------------------------- SZLAK: potencjał czynnościowy
def potencjal():
    d = D(820, 708, 'Potencjał czynnościowy serca i punkty uchwytu leków przeciwarytmicznych',
          'Górny panel: potencjał czynnościowy kardiomiocytu roboczego komory. Faza 0 to szybki dokomórkowy prąd sodowy I_Na '
          '(blokują go leki klasy Ia: chinidyna, prokainamid, dyzopiramid; Ib: lidokaina, meksyletyna, fenytoina; Ic: propafenon, flekainid), '
          'faza 1 to krótki odkomórkowy prąd potasowy I_to, faza 2 (plateau) to dokomórkowy prąd wapniowy przez kanały typu L, '
          'faza 3 to odkomórkowy prąd potasowy I_K, który blokują leki klasy III (amiodaron, sotalol, dronedaron), faza 4 to potencjał spoczynkowy. '
          'Dolny panel: komórka węzła zatokowego i przedsionkowo-komorowego. W fazie 4 prąd I_f i kanały wapniowe typu T powoli depolaryzują komórkę '
          '(iwabradyna blokuje I_f), fazę 0 tworzy prąd wapniowy przez kanały typu L (werapamil i diltiazem, klasa IV), fazę 3 prąd potasowy. '
          'Receptor β₁ zwiększa cAMP i oba prądy rozrusznikowe (β-blokery klasy II: propranolol, esmolol, metoprolol); '
          'digoksyna pośrednio pobudza nerw błędny, którego acetylocholina działa na receptor M₂, a adenozyna działa bezpośrednio '
          'na receptor A₁; oba receptory zmniejszają cAMP i otwierają kanały potasowe. Leki klasy Ia blokują też kanały potasowe.')

    # ============ PANEL A: kardiomiocyt
    d.zone(14, 10, 792, 334, 'KARDIOMIOCYT ROBOCZY KOMORY')
    # osie
    d.line(56, 44, 56, 284, 'ax')
    d.line(56, 284, 352, 284, 'ax')
    d.text(50, 50, 'mV', 'ts', 'end')
    d.line(52, 108.5, 56, 108.5, 'ax'); d.text(48, 112.5, '0', 'ts', 'end')
    d.line(52, 266, 56, 266, 'ax'); d.text(48, 270, '−90', 'ts', 'end')
    d.text(352, 300, 'czas', 'ts', 'end')
    # krzywa: y(V) = 56 + (30 - V) * 1.75
    d.path('M60,266 L104,266 L110,65 L124,100 C170,104 218,108 248,118 C276,128 290,244 326,266 L350,266',
           arrow=False, cls='cur')
    for x, y, s in [(98, 170, '0'), (122, 84, '1'), (190, 98, '2'), (300, 190, '3'), (80, 258, '4'), (338, 258, '4')]:
        d.text(x, y, s, 'tb', 'middle')

    # kanały (kolumna) i leki
    CX, CW = 380, 124
    PX = 532
    mbox(d, CX, 44, CW, 86, ['faza 0 · I_{Na}'], ['szybki Na⁺', 'do komórki'], 'en')
    for i, (lab, leki) in enumerate([('Ia chinidyna, prokainamid, dyzopiramid', 'chinidyna;prokainamid;dyzopiramid'),
                                     ('Ib lidokaina, meksyletyna, fenytoina', 'lidokaina;meksyletyna;fenytoina'),
                                     ('Ic propafenon, flekainid', 'propafenon;flekainid')]):
        y = 47 + 28 * i
        d.drug(PX, y, lab, leki=leki)
        d.block(PX, y + 12, CX + CW + 2, y + 12)

    mbox(d, CX, 142, CW, 40, ['faza 1 · I_{to}'], ['K⁺ z komórki'], 'en')
    d.text(PX, 166, 'Ia blokuje też K⁺ → dłuższy potencjał')
    mbox(d, CX, 194, CW, 40, ['faza 2 · I_{Ca-L}'], ['Ca²⁺ do komórki'], 'en')
    d.lines(PX, 210, ['klasa IV działa głównie', 'w węzłach (panel niżej)'])
    mbox(d, CX, 246, CW, 40, ['faza 3 · I_{K}'], ['K⁺ z komórki'], 'en')
    d.drug(PX, 254, 'III amiodaron, sotalol, dronedaron', leki='amiodaron;sotalol;dronedaron')
    d.block(PX, 266, CX + CW + 2, 266)
    d.text(PX, 294, 'amiodaron blokuje też Na⁺, β i Ca²⁺')
    mbox(d, CX, 298, CW, 36, ['faza 4 · I_{K1}'], [], 'en')
    d.text(PX, 320, 'potencjał spoczynkowy ok. −90 mV')

    # ============ PANEL B: węzeł
    P = 356
    d.zone(14, P, 792, 344, 'KOMÓRKA WĘZŁA ZATOKOWEGO I AV')
    G = P + 40                  # wykres węzła przesunięty w dół (wyśrodkowany w panelu)
    d.line(56, G + 44, 56, G + 248, 'ax')
    d.line(56, G + 248, 300, G + 248, 'ax')
    d.text(50, G + 50, 'mV', 'ts', 'end')
    # y(V) = P+56 + (20 - V) * 2
    d.line(52, G + 96, 56, G + 96, 'ax'); d.text(48, G + 100, '0', 'ts', 'end')
    d.line(52, G + 216, 56, G + 216, 'ax'); d.text(48, G + 220, '−60', 'ts', 'end')
    d.line(56, G + 176, 296, G + 176, 'zl')
    d.text(300, G + 180, 'próg ok. −40 mV')
    d.text(300, G + 264, 'czas', 'ts', 'end')
    d.path(f'M60,{G+216} C92,{G+210} 116,{G+196} 130,{G+176} C136,{G+144} 142,{G+90} 152,{G+78} '
           f'C160,{G+72} 170,{G+84} 178,{G+114} C186,{G+144} 192,{G+204} 206,{G+216} '
           f'C236,{G+210} 258,{G+196} 272,{G+176} C276,{G+156} 280,{G+134} 284,{G+114}', arrow=False, cls='cur')
    for x, y, s in [(100, G + 230, '4'), (124, G + 132, '0'), (196, G + 150, '3'), (240, G + 230, '4')]:
        d.text(x, y, s, 'tb', 'middle')

    # modulatory
    # digoksyna działa pośrednio (↑ napięcia n. błędnego → ACh → M₂), adenozyna bezpośrednio na A₁
    d.drug(330, P + 88, 'II propranolol, esmolol, metoprolol', leki='propranolol;esmolol;metoprolol')
    mbox(d, 352, P + 140, 136, 40, ['β₁'], ['noradrenalina'], 'en')
    d.block(420, P + 112, 420, P + 138)
    mbox(d, 520, P + 140, 88, 40, ['cAMP'], [], 'pr')
    d.arrow(488, P + 160, 518, P + 160)
    d.drug(636, P + 40, 'digoksyna', leki='digoksyna')
    mbox(d, 626, P + 82, 98, 32, ['n. błędny'], [], 'bx')
    d.stim(675, P + 64, 675, P + 80)
    d.arrow(675, P + 114, 675, P + 135, 'ACh', lx=683, ly=P + 129)
    d.drug(722, P + 40, 'adenozyna', leki='adenozyna')
    d.stim(761, P + 64, 761, P + 135)
    d.raw(f'<rect class="en" x="636" y="{P + 137}" width="164" height="46" rx="7"/>')
    rtext(d, 675, P + 155, 'M₂')
    rtext(d, 761, P + 155, 'A₁')
    rtext(d, 718, P + 174, '↓ cAMP, otwierają kanały K⁺', 'ts')
    d.inhib(636, P + 160, 610, P + 160)
    d.text(623, P + 153, '(−)', 'ts', 'middle')
    # cAMP -> kanały
    d.path(f'M540,{P+180} L540,{P+206} L415,{P+206} L415,{P+230}')
    d.path(f'M588,{P+180} L588,{P+230}')
    rtext(d, 596, P + 210, '↑ I_{f}, ↑ Ca²⁺ typu L', 'ts', 'start')
    # kanały węzła
    mbox(d, 330, P + 232, 170, 46, ['faza 4 · I_{f}, Ca²⁺ typu T'], ['powolna depolaryzacja'], 'en')
    mbox(d, 524, P + 232, 128, 46, ['faza 0 · I_{Ca-L}'], ['Ca²⁺ do komórki'], 'en')
    mbox(d, 668, P + 232, 132, 46, ['faza 3 · I_{K}'], ['K⁺ z komórki'], 'en')
    d.drug(373, P + 302, 'iwabradyna', leki='iwabradyna')
    d.block(415, P + 302, 415, P + 280)
    d.drug(505, P + 302, 'IV werapamil, diltiazem', leki='werapamil;diltiazem')
    d.block(588, P + 302, 588, P + 280)
    p = d.write(OUT, 'szlak_potencjal_serca.svg')
    shutil.copy(p, SCHEMATY)


# ---------------------------------------------------------------- SZLAK: lipidy
def lipidy():
    d = D(820, 650, 'Metabolizm cholesterolu i punkty działania leków hipolipemizujących',
          'W hepatocycie cholesterol powstaje z cytrynianu: liaza cytrynianowa zależna od ATP daje acetylo-CoA (hamuje ją kwas bempedoiczny), '
          'z niego HMG-CoA, a reduktaza HMG-CoA przekształca HMG-CoA w mewalonian (hamują ją statyny). Mało cholesterolu w komórce zwiększa liczbę '
          'receptorów LDL, które wyłapują LDL z krwi. PCSK9 kieruje receptor LDL do lizosomu; ewolokumab i alirokumab wiążą PCSK9, inklisiran hamuje '
          'jego syntezę. Wątroba wydziela VLDL (składa je MTP, hamowane przez lomitapid; kwasy ω-3 zmniejszają wydzielanie), a lipaza lipoproteinowa, '
          'aktywowana przez fibraty (PPAR-α), przekształca VLDL w LDL. W jelicie ezetymib blokuje NPC1L1, czyli wchłanianie cholesterolu, '
          'a żywice wiążą kwasy żółciowe i przerywają ich krążenie jelitowo-wątrobowe.')
    d.zone(14, 10, 318, 476, 'KREW')
    d.zone(346, 10, 460, 476, 'HEPATOCYT')
    d.zone(14, 500, 792, 142, 'JELITO')

    # --- synteza (kolumna w hepatocycie)
    CX0, CW = 540, 120
    cx = CX0 + CW / 2
    mbox(d, CX0, 40, CW, 34, ['cytrynian'])
    d.arrow(cx, 74, cx, 104)
    d.lines(cx - 10, 86, ['liaza cytrynianowa', 'zależna od ATP'], 'ts', 'end')
    mbox(d, CX0, 106, CW, 34, ['acetylo-CoA'])
    d.arrow(cx, 140, cx, 170)
    mbox(d, CX0, 172, CW, 34, ['HMG-CoA'])
    d.arrow(cx, 206, cx, 236)
    d.text(cx - 10, 225, 'reduktaza HMG-CoA', 'ts', 'end')
    mbox(d, CX0, 238, CW, 34, ['mewalonian'])
    d.arrow(cx, 272, cx, 302)
    mbox(d, CX0, 304, CW, 40, ['cholesterol'], ['w hepatocycie'], 'pr')
    # leki syntezy
    d.drug(672, 77, 'kwas bempedoiczny', leki='kwas bempedoiczny')
    d.block(672, 89, cx + 3, 89)
    d.drug(700, 209, 'statyny', leki='statyny')
    d.block(700, 221, cx + 3, 221)

    # --- receptor LDL, lizosom, PCSK9
    mbox(d, 358, 304, 112, 40, ['receptor LDL'], ['(LDLR)'], 'en')
    d.inhib(CX0, 324, 472, 324)
    d.text(506, 342, '(−)', 'ts', 'middle')
    mbox(d, 170, 304, 130, 40, ['LDL'], ['w osoczu'])
    d.arrow(300, 324, 356, 324, 'wychwyt')
    mbox(d, 358, 386, 112, 40, ['lizosom'], ['rozkład LDLR'])
    d.arrow(414, 344, 414, 384)
    mbox(d, 236, 388, 64, 36, ['PCSK9'], [], 'en')
    d.arrow(300, 406, 356, 406)
    d.text(328, 399, 'z LDLR', 'ts', 'middle')
    ex_ = drug2(d, 70, 386, ['ewolokumab,', 'alirokumab'], 'ewolokumab;alirokumab')
    d.block(ex_[0] + ex_[2], 406, 234, 406)
    mbox(d, 500, 386, 124, 36, ['mRNA PCSK9'])
    d.path('M562,422 L562,454 L268,454 L268,426')
    d.text(415, 448, 'translacja i wydzielanie', 'ts', 'middle')
    d.drug(606, 428, 'inklisiran', leki='inklisiran')
    d.block(606, 440, 565, 440)

    # --- VLDL
    mbox(d, 358, 238, 112, 34, ['MTP'], [], 'en')
    d.path('M560,304 L560,290 L500,290 L500,255 L472,255')
    d.text(508, 280, '+ TG')
    mbox(d, 170, 238, 130, 34, ['VLDL'])
    d.arrow(358, 255, 302, 255)
    d.drug(388, 196, 'lomitapid', leki='lomitapid')
    d.block(414, 220, 414, 236)
    d.drug(166, 196, 'kwasy ω-3 (EPA, DHA)', leki='kwasy ω-3;EPA;DHA')
    d.block(316, 220, 316, 252)
    d.arrow(235, 272, 235, 302)
    d.text(243, 292, 'LPL')
    d.drug(30, 276, 'fenofibrat, gemfibrozyl', leki='fenofibrat;gemfibrozyl')
    d.stim(197, 288, 232, 288)
    d.text(36, 316, 'fibraty: PPAR-α → ↑ LPL')
    d.text(36, 331, '(lipaza lipoproteinowa)')

    # --- kwasy żółciowe
    mbox(d, 684, 304, 116, 40, ['kwasy żółciowe'], [], 'bx')
    d.arrow(660, 324, 682, 324)
    # jelito
    mbox(d, 640, 576, 160, 40, ['kwasy żółciowe'], ['w świetle jelita'])
    d.arrow(782, 344, 782, 574)
    d.text(776, 470, 'żółć', 'ts', 'end')
    d.arrow(712, 576, 712, 346)
    d.text(704, 476, 'wchłanianie zwrotne', 'ts', 'end')
    zy = drug2(d, 446, 520, ['cholestyramina, kolestypol,', 'kolesewelam (żywice)'], 'cholestyramina;kolestypol;kolesewelam')
    d.block(zy[0] + zy[2], 540, 709, 540)

    mbox(d, 30, 576, 200, 40, ['cholesterol'], ['pokarmowy i żółciowy'])
    mbox(d, 270, 576, 100, 40, ['NPC1L1'], ['enterocyt'], 'en')
    d.arrow(230, 596, 268, 596)
    mbox(d, 410, 576, 160, 40, ['chylomikrony'], ['→ wątroba'])
    d.arrow(370, 596, 408, 596)
    d.drug(282, 530, 'ezetymib', leki='ezetymib')
    d.block(320, 554, 320, 574)
    p = d.write(OUT, 'szlak_lipidy.svg')
    shutil.copy(p, SCHEMATY)


# ---------------------------------------------------------------- niewydolność serca
def niewydolnosc():
    d = D(820, 520, 'Błędne koło neurohormonalne w niewydolności serca i cztery filary leczenia',
          'Słaba pompa obniża pojemność minutową i ciśnienie, co włącza układ współczulny (katecholaminy, receptor β₁) i układ RAA '
          '(angiotensyna II przez receptor AT₁ i aldosteron przez receptor mineralokortykoidowy). Skutki: tachykardia i większe zużycie tlenu, '
          'skurcz naczyń, retencja sodu i wody, a w końcu przebudowa serca, która jeszcze bardziej osłabia pompę. '
          'Koło przecinają: inhibitory ACE, walsartan w ARNI, β-blokery (metoprolol, bisoprolol, karwedylol, nebiwolol), '
          'spironolakton i eplerenon, flozyny (działają wielotorowo, natriureza to tylko część ich działania) oraz diuretyk pętlowy; sakubitryl hamuje neprylizynę i podnosi stężenie ANP i BNP.')
    A, B, C = 50, 306, 562          # lewe krawędzie kolumn (pudełka 140, środek +70)
    BW, EW = 140, 170
    mbox(d, 50, 30, 690, 46, ['słaba pompa: ↓ pojemności minutowej i ciśnienia'], ['baroreceptory i nerka włączają alarm'])
    d.arrow(A + 70, 76, A + 70, 120)
    d.arrow(B + 70, 76, B + 70, 120)
    d.text(B + 62, 102, 'renina, ACE', 'ts', 'end')
    d.drug(B + 92, 87, 'inhibitory ACE', leki='inhibitory ACE')
    d.block(B + 92, 99, B + 73, 99)
    mbox(d, A, 122, BW, 40, ['↑ katecholamin'], ['układ współczulny'])
    mbox(d, B, 122, BW, 40, ['angiotensyna II'])
    mbox(d, C, 122, BW, 40, ['aldosteron'])
    d.arrow(B + BW, 142, C - 2, 142)
    for col, lab in [(A, 'β₁'), (B, 'AT₁'), (C, 'receptor MR')]:
        d.arrow(col + 70, 162, col + 70, 224)
        d.text(col + 62, 197, lab, 'ts', 'end')
    drug2(d, A + 90, 175, ['metoprolol, bisoprolol,', 'karwedylol, nebiwolol'], 'metoprolol;bisoprolol;karwedylol;nebiwolol')
    d.block(A + 90, 193, A + 73, 193)
    drug2(d, B + 90, 175, ['walsartan (ARNI)', 'lub inny sartan'], 'walsartan;sartany')
    d.block(B + 90, 193, B + 73, 193)
    drug2(d, C + 90, 175, ['spironolakton,', 'eplerenon'], 'spironolakton;eplerenon')
    d.block(C + 90, 193, C + 73, 193)
    ex = lambda col: col + 70 - EW / 2
    mbox(d, ex(A), 226, EW, 46, ['tachykardia'], ['↑ zużycia O₂, arytmie'], 'pr')
    mbox(d, ex(B), 226, EW, 46, ['skurcz naczyń'], ['↑ obciążenia następczego'], 'pr')
    mbox(d, ex(C), 226, EW, 46, ['retencja Na⁺ i wody'], ['↑ obciążenia wstępnego'], 'pr')
    d.drug(ex(C) + 6, 300, 'furosemid', leki='furosemid')
    d.block(ex(C) + 45.5, 300, ex(C) + 45.5, 274)
    d.drug(ex(C) + 98, 300, 'flozyny', leki='dapagliflozyna;empagliflozyna')
    d.block(ex(C) + 131, 300, ex(C) + 131, 274)
    d.lines(ex(C) + 6, 342, ['furosemid: diuretyk pętlowy', 'flozyny (dapagliflozyna, empagliflozyna):',
                             'inhibitory SGLT2, działanie wielotorowe'])
    d.arrow(A + 70, 272, A + 70, 318)
    d.arrow(B + 70, 272, B + 70, 318)
    d.path(f'M{ex(C)},249 L530,249 L530,342 L502,342')
    mbox(d, ex(A), 320, 500 - ex(A), 44, ['przebudowa (remodeling): włóknienie, przerost'],
         ['AT II i aldosteron to czynniki wzrostu → pompa słabnie jeszcze bardziej'], 'pr')
    d.path(f'M{ex(A)},342 L22,342 L22,53 L48,53')
    d.zone(36, 386, 590, 122, 'PRZECIWWAGA: PEPTYDY NATRIURETYCZNE')
    mbox(d, 50, 420, 250, 44, ['ANP, BNP'], ['rozkurcz naczyń, natriureza, ↓ reniny'], 'pr')
    d.arrow(300, 442, 440, 442, 'neprylizyna (NEP)')
    mbox(d, 442, 422, 160, 40, ['nieaktywne'])
    d.drug(324, 470, 'sakubitryl (ARNI)', leki='sakubitryl')
    d.block(370, 470, 370, 445)
    d.write(OUT, 'rycina_niewydolnosc_serca.svg')


# ---------------------------------------------------------------- digoksyna
def digoksyna():
    d = D(820, 506, 'Mechanizm działania digoksyny',
          'Digoksyna blokuje Na⁺/K⁺-ATPazę w błonie kardiomiocytu, więc w komórce rośnie stężenie sodu. Słabszy gradient sodu spowalnia '
          'wymiennik Na⁺/Ca²⁺, który wyrzuca mniej wapnia; więcej Ca²⁺ trafia do siateczki i przy pobudzeniu uwalnia się go więcej, '
          'co wzmacnia skurcz (działanie inotropowe dodatnie), a nadmiar wapnia zwiększa pobudliwość i sprzyja arytmiom. '
          'Hipokaliemia nasila wiązanie digoksyny z pompą, bo potas konkuruje z nią o to samo miejsce. Przez pobudzenie nerwu błędnego '
          'digoksyna zwalnia rytm zatokowy i przewodzenie w węźle AV. Fragmenty Fab wiążą digoksynę w zatruciu.')
    d.text(26, 30, 'PRZESTRZEŃ ZEWNĄTRZKOMÓRKOWA', 'tz')
    d.zone(14, 140, 520, 356, 'KARDIOMIOCYT')
    d.membrane(20, 145, 528, 145)
    mbox(d, 120, 122, 170, 46, ['Na⁺/K⁺-ATPaza'], ['3 Na⁺ na zewnątrz, 2 K⁺ do środka'], 'en')
    mbox(d, 330, 122, 190, 46, ['wymiennik Na⁺/Ca²⁺'], ['Ca²⁺ na zewnątrz za Na⁺'], 'en')
    d.drug(166, 60, 'digoksyna', leki='digoksyna')
    d.block(205, 84, 205, 120)
    drug2(d, 30, 52, ['fragmenty', 'Fab'], 'fragmenty Fab przeciw digoksynie', w=82)
    d.block(112, 72, 164, 72)
    mbox(d, 316, 54, 124, 38, ['hipokaliemia'])
    d.arrow(316, 73, 247, 73, 'nasila')
    d.lines(450, 69, ['diuretyki pętlowe,', 'tiazydy'])
    # łańcuch w komórce
    d.arrow(205, 168, 205, 204, 'Na⁺ nie wychodzi')
    mbox(d, 130, 206, 150, 40, ['↑ Na⁺ w komórce'])
    d.path('M280,226 L430,226 L430,170')
    d.text(355, 219, 'słabszy gradient Na⁺', 'ts', 'middle')
    d.arrow(480, 168, 480, 280, 'mniej Ca²⁺', lx=488, ly=220)
    d.text(488, 235, 'wychodzi')
    mbox(d, 360, 282, 150, 40, ['↑ Ca²⁺ w komórce'])
    d.arrow(435, 322, 435, 356)
    mbox(d, 330, 358, 190, 40, ['siateczka sarkoplazmatyczna'], ['magazynuje i uwalnia więcej Ca²⁺'])
    d.arrow(425, 398, 425, 428)
    mbox(d, 330, 430, 190, 46, ['silniejszy skurcz'], ['inotropia dodatnia'], 'pr')
    d.path('M360,302 L160,302 L160,356')
    mbox(d, 40, 358, 240, 46, ['↑ pobudliwości'], ['batmotropia dodatnia: arytmie, bigeminia'], 'pr')
    # węzły
    d.zone(550, 140, 256, 356, 'WĘZŁY SA I AV')
    d.drug(640, 60, 'digoksyna', leki='digoksyna')
    d.stim(679.5, 84, 679.5, 180)
    mbox(d, 590, 182, 180, 40, ['nerw błędny'], ['↑ acetylocholiny'])
    d.arrow(680, 222, 680, 254)
    mbox(d, 610, 256, 140, 34, ['receptor M₂'], [], 'en')
    d.arrow(680, 290, 680, 322)
    mbox(d, 566, 324, 228, 62, ['chronotropia ujemna'], ['wolniejszy rytm zatokowy', 'dromotropia ujemna: ↓ przewodzenia AV'], 'pr')
    d.lines(570, 414, ['zastosowanie: zwolnienie komór', 'w migotaniu przedsionków;', 'przeciwwskazanie: WPW, bloki AV'])
    d.write(OUT, 'rycina_digoksyna.svg')


# ---------------------------------------------------------------- dławica
def dlawica():
    d = D(820, 560, 'Bilans tlenu w mięśniu sercowym i leki przeciwdławicowe',
          'Niedokrwienie powstaje, gdy zapotrzebowanie serca na tlen przewyższa jego dostarczanie. Zapotrzebowanie zmniejszają: '
          'iwabradyna, β-blokery, werapamil i diltiazem (wolniejszy rytm), β-blokery, werapamil i diltiazem (słabszy skurcz), '
          'azotany i molsydomina (mniejsze obciążenie wstępne), trymetazydyna i ranolazyna (hamowanie β-oksydacji kwasów tłuszczowych) '
          'oraz ranolazyna (hamowanie późnego prądu sodowego). Dostarczanie zwiększają azotany, nikorandyl i blokery kanału wapniowego, '
          'które rozszerzają tętnice wieńcowe i znoszą ich skurcz; wolniejszy rytm wydłuża rozkurcz, w którym napełniają się tętnice wieńcowe.')
    mbox(d, 230, 18, 360, 46, ['niedokrwienie'], ['gdy zapotrzebowanie na O₂ > dostarczanie O₂'], 'pr')
    d.zone(14, 82, 388, 470, 'ZAPOTRZEBOWANIE NA O₂')
    d.zone(418, 82, 388, 470, 'DOSTARCZANIE O₂')
    # nagłówki
    L0, LW = 214, 166
    R0, RW = 440, 166
    mbox(d, L0, 118, LW, 34, ['zużycie O₂'])
    mbox(d, R0, 118, RW, 34, ['przepływ wieńcowy'])
    d.arrow(L0 + 83, 118, L0 + 83, 66)
    d.arrow(R0 + 140, 118, R0 + 140, 66)
    # lewe determinanty
    rows = [
        (172, 86, ['częstość rytmu'], ['węzeł zatokowy'], 'bx',
         [('iwabradyna', 'iwabradyna'), ('β-blokery', 'β-blokery'), ('werapamil, diltiazem', 'werapamil;diltiazem')]),
        (274, 58, ['siła skurczu'], [], 'bx',
         [('β-blokery', 'β-blokery'), ('werapamil, diltiazem', 'werapamil;diltiazem')]),
        (348, 40, ['obciążenie wstępne'], ['napięcie ściany komory'], 'bx',
         [('azotany, molsydomina', 'nitrogliceryna;monoazotan izosorbidu;molsydomina')]),
        (404, 58, ['β-oksydacja kw. tłuszcz.'], ['tiolaza 3-ketoacylo-CoA'], 'en',
         [('trymetazydyna', 'trymetazydyna'), ('ranolazyna', 'ranolazyna')]),
        (478, 44, ['późny prąd Na⁺'], ['→ przeładowanie Ca²⁺'], 'en',
         [('ranolazyna', 'ranolazyna')]),
    ]
    busL = 392
    for y, h, b, s, k, pills in rows:
        mbox(d, L0, y, LW, h, b, s, k)
        cy = y + h / 2
        d.line(L0 + LW, cy, busL, cy)
        n = len(pills)
        top = cy - (n * 24 + (n - 1) * 5) / 2
        for i, (lab, leki) in enumerate(pills):
            w = pw(lab)
            py = top + i * 29
            d.drug(186 - w, py, lab, leki=leki)
            d.block(186, py + 12, L0 - 2, py + 12)
    d.path(f'M{busL},{478 + 22} L{busL},135 L{L0 + LW + 2},135')
    # prawe determinanty
    busR = 428
    mbox(d, R0, 172, RW, 86, ['średnica tętnic'], ['duże tętnice nasierdziowe'])
    for i, (lab, leki) in enumerate([('azotany', 'nitrogliceryna;monoazotan izosorbidu'),
                                     ('nikorandyl', 'nikorandyl'),
                                     ('blokery kanału wapniowego', 'blokery kanału wapniowego')]):
        py = 174 + i * 29
        d.drug(R0 + RW + 22, py, lab, leki=leki)
        d.stim(R0 + RW + 22, py + 12, R0 + RW + 2, py + 12)
    d.text(R0 + RW + 22, 274, 'nikorandyl: K-ATP + grupa azotanowa')
    mbox(d, R0, 296, RW, 50, ['skurcz tętnicy'], ['dławica naczynioskurczowa'])
    d.inhib(R0 + 83, 296, R0 + 83, 260)
    d.text(R0 + 91, 284, '(−)')
    for i, (lab, leki) in enumerate([('blokery kanału wapniowego', 'blokery kanału wapniowego'),
                                     ('azotany', 'nitrogliceryna;monoazotan izosorbidu')]):
        py = 296 + i * 28
        d.drug(R0 + RW + 22, py, lab, leki=leki)
        d.block(R0 + RW + 22, py + 12, R0 + RW + 2, py + 12)
    mbox(d, R0, 376, RW, 62, ['czas rozkurczu'], ['tętnice lewej komory', 'napełniają się w rozkurczu'])
    d.lines(R0 + RW + 22, 398, ['wolniejszy rytm', '(β-bloker, iwabradyna)', '= dłuższy rozkurcz'])
    d.line(R0, 215, busR, 215)
    d.line(R0, 407, busR, 407)
    d.path(f'M{busR},407 L{busR},135 L{R0 - 2},135')
    d.write(OUT, 'rycina_dlawica.svg')


if __name__ == '__main__':
    potencjal()
    lipidy()
    niewydolnosc()
    digoksyna()
    dlawica()
