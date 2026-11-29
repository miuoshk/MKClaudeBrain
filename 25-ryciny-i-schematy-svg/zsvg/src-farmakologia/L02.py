"""Ryciny do notatki L02 (antybiotyki). Uruchom: python3 /home/claude/w/src/L02.py"""
import sys, shutil
sys.path.insert(0, '/home/claude/w/tools')
from zsvg_v1_carlito import D as _D


class D(_D):
    def drug(self, x, y, label, w=None, leki=None, h=24):
        # data-leki = dokładnie nazwy z pigułki (lista ';')
        return super().drug(x, y, label, w, leki=';'.join(t.strip() for t in label.split(',')), h=h)

OUT = '/home/claude/w/notatki/L02'
SCH = '/home/claude/w/schematy'


def rrect(x, y, w, h, r=12):
    """Ścieżka prostokąta z zaokrąglonymi rogami (nie <rect> – kształt tła, np. podjednostka rybosomu)."""
    return (f'M{x + r} {y} H{x + w - r} A{r} {r} 0 0 1 {x + w} {y + r} V{y + h - r} '
            f'A{r} {r} 0 0 1 {x + w - r} {y + h} H{x + r} A{r} {r} 0 0 1 {x} {y + h - r} '
            f'V{y + r} A{r} {r} 0 0 1 {x + r} {y} Z')


# ------------------------------------------------------------------ 1. ściana komórkowa
def sciana():
    d = D(800, 712, 'Synteza ściany komórkowej bakterii i punkty uchwytu leków',
          'W cytoplazmie MurA przekształca UDP-GlcNAc i fosfoenolopirogronian w kwas UDP-N-acetylomuraminowy '
          '(hamuje go fosfomycyna), a racemaza alaninowa i ligaza D-Ala-D-Ala dostarczają końcówkę D-Ala-D-Ala '
          '(hamuje je cykloseryna). Cegiełka na nośniku baktoprenolu (lipid II) przechodzi przez błonę; bacytracyna '
          'blokuje defosforylację baktoprenolu, więc nośnik nie wraca po następną cegiełkę. Na zewnątrz wankomycyna '
          'i teikoplanina wiążą D-Ala-D-Ala i nie pozwalają wbudować cegiełki, a β-laktamy blokują transpeptydację '
          'przez PBP; β-laktamaza rozkłada β-laktamy, a klawulanian, sulbaktam, tazobaktam i awibaktam ją hamują. '
          'Daptomycyna uszkadza błonę Gram-dodatnich, polimyksyny działają na błony Gram-ujemnych jak detergent.')
    d.zone(14, 10, 772, 326, 'CYTOPLAZMA')
    d.zone(14, 410, 772, 290, 'ŚCIANA KOMÓRKOWA')
    d.membrane(14, 392, 786, 392)
    d.text(660, 386, 'BŁONA', 'tz')

    # oś główna
    d.box(40, 44, 250, 36, ['UDP-GlcNAc + PEP'])
    d.arrow(165, 80, 165, 148)
    d.lines(173, 100, ['MurA (transferaza', 'fosfoenolopirogronianowa)'])
    d.drug(400, 118, 'fosfomycyna')
    d.block(400, 130, 168, 130)
    d.text(400, 158, 'analog PEP')
    d.box(40, 150, 250, 44, ['UDP-MurNAc', 'kwas UDP-N-acetylomuraminowy'])
    d.arrow(165, 194, 165, 276, 'dołączanie peptydu', lx=173, ly=240)
    d.box(40, 278, 250, 44, ['UDP-MurNAc-pentapeptyd', '… – D-Ala-D-Ala'])

    # gałąź D-alaniny
    d.box(560, 150, 120, 32, ['L-Ala'])
    d.arrow(620, 182, 620, 214, 'racemaza alaninowa', lx=628, ly=202)
    d.box(560, 216, 120, 32, ['D-Ala'])
    d.arrow(620, 248, 620, 276, 'ligaza D-Ala-D-Ala', lx=628, ly=266)
    d.box(560, 278, 120, 32, ['D-Ala-D-Ala'])
    d.arrow(560, 294, 292, 294)
    d.drug(420, 218, 'cykloseryna')
    d.block(0, 0, 0, 0, path='M511 230 L540 230 L540 198 L617 198')
    d.block(0, 0, 0, 0, path='M511 230 L540 230 L540 262 L617 262')
    d.text(420, 258, 'analog D-alaniny')

    # błona: lipid II i cykl baktoprenolu
    d.arrow(165, 322, 165, 354)
    d.box(40, 356, 250, 44, ['lipid II', 'cegiełka na baktoprenolu (C55)'])
    d.arrow(290, 378, 318, 378)
    d.box(320, 360, 116, 36, ['baktoprenol-PP'])
    d.arrow(436, 378, 534, 378, 'defosforylacja')
    d.box(536, 360, 110, 36, ['baktoprenol-P'])
    d.path('M591 360 L591 344 L230 344 L230 354')
    d.text(420, 339, 'powrót nośnika')
    d.drug(440, 404, 'bacytracyna')
    d.block(483, 404, 483, 381)

    # ściana
    d.arrow(165, 400, 165, 486)
    d.lines(173, 432, ['przeniesienie przez błonę,', 'wbudowanie cegiełki'])
    d.drug(330, 454, 'wankomycyna, teikoplanina')
    d.block(330, 466, 168, 466)
    d.text(330, 494, 'wiążą D-Ala-D-Ala (glikopeptydy)')
    d.box(40, 488, 250, 44, ['transglikozylacja', 'wydłużanie łańcucha glikanowego'], 'en')
    d.arrow(165, 532, 165, 566)
    d.box(40, 568, 250, 44, ['transpeptydacja – PBP', 'zszywanie mostków peptydowych'], 'en')
    d.drug(330, 578, 'β-laktamy')
    d.block(330, 590, 292, 590)
    d.box(480, 568, 160, 44, ['β-laktamaza', 'hydroliza pierścienia'], 'en')
    d.inhib(478, 590, 411, 590, '(−)', lx=436, ly=583)
    d.drug(430, 640, 'klawulanian, sulbaktam, tazobaktam, awibaktam',
           leki='kwas klawulanowy;sulbaktam;tazobaktam;awibaktam')
    d.block(560, 640, 560, 614)
    d.text(580, 682, 'inhibitory β-laktamaz', anchor='middle')
    d.arrow(165, 612, 165, 646)
    d.box(40, 648, 250, 36, ['usieciowany peptydoglikan'], 'pr')

    # leki błonowe
    d.drug(660, 424, 'daptomycyna')
    d.block(702, 424, 702, 396)
    d.text(652, 440, 'błona G(+): wypływ K⁺', anchor='end')
    d.drug(660, 470, 'polimyksyny', leki='polimyksyna B;kolistyna')
    d.block(0, 0, 0, 0, path='M751 482 L772 482 L772 396')
    d.text(652, 486, 'błony G(−): detergent', anchor='end')
    d.write(OUT, 'szlak_sciana_bakterii.svg')


# ------------------------------------------------------------------ 2. rybosom
def rybosom():
    d = D(800, 500, 'Rybosom bakteryjny 70S i leki hamujące syntezę białek',
          'Rybosom 70S składa się z podjednostki 50S (23S rRNA, centrum peptydylotransferazy, tunel wyjścia '
          'peptydu) i 30S (16S rRNA, odczyt mRNA); miejsca A, P i E leżą na styku obu podjednostek. Na 50S działają makrolidy, ketolidy, '
          'klindamycyna i streptograminy (tunel wyjścia, elongacja), chloramfenikol (peptydylotransferaza) i '
          'linezolid (tworzenie kompleksu inicjującego 70S). Na 30S działają aminoglikozydy (błędny odczyt mRNA, '
          'bójczo) i tetracykliny z tygecykliną (wiążą 30S i blokują przyłączenie aminoacylo-tRNA w miejscu A). Kwas fusydowy '
          'hamuje czynnik elongacyjny G, a mupirocyna syntetazę izoleucylo-tRNA; przy każdym leku zaznaczono, '
          'czy działa bójczo, czy statycznie.')
    d.raw(f'<path class="en" d="{rrect(250, 262, 300, 106)}"/>')
    d.raw(f'<path class="en" d="{rrect(230, 150, 340, 112)}"/>')
    d.text(246, 174, '50S', 'tb')
    d.text(246, 190, '23S rRNA')
    d.text(266, 318, '30S', 'tb')
    d.text(296, 318, '16S rRNA')
    d.box(432, 162, 130, 38, ['PTC', 'peptydylotransferaza'], 'en')
    # miejsca E/P/A leżą na styku podjednostek (odczyt kodonu w miejscu A należy do 30S)
    d.box(262, 240, 88, 44, ['E', 'wyjście tRNA'])
    d.box(358, 240, 92, 44, ['P', 'peptydylo-tRNA'])
    d.box(458, 240, 98, 44, ['A', 'aminoacylo-tRNA'])
    d.path('M404 240 L404 36', arrow=False, cls='cur')
    d.text(396, 140, 'peptyd w tunelu wyjścia', anchor='end')
    d.path('M210 350 L590 350', arrow=False, cls='cur')
    d.text(204, 354, '5′', anchor='end')
    d.text(596, 354, '3′ mRNA')

    # 50S
    d.drug(24, 40, 'makrolidy, ketolidy, klindamycyna',
           leki='makrolidy;ketolidy;telitromycyna;klindamycyna;erytromycyna;klarytromycyna;azytromycyna')
    d.block(254, 52, 401, 52)
    d.text(262, 46, 'statycznie')
    d.drug(24, 84, 'streptograminy', leki='streptograminy;chinuprystyna;dalfoprystyna')
    d.block(134, 96, 401, 96)
    d.text(142, 90, 'razem bójczo')
    d.drug(430, 40, 'chloramfenikol')
    d.block(500, 64, 500, 160)
    d.text(548, 56, 'statycznie')
    d.drug(24, 226, 'linezolid')
    d.block(103, 238, 228, 238)
    d.text(24, 266, 'inicjacja 70S · statycznie')

    # 30S
    d.drug(24, 300, 'aminoglikozydy', leki='aminoglikozydy;gentamycyna;amikacyna;streptomycyna')
    d.block(134, 312, 248, 312)
    d.text(24, 340, 'błędny odczyt mRNA · bójczo')
    d.drug(570, 292, 'tetracykliny, tygecyklina', leki='tetracykliny;doksycyklina;tygecyklina')
    d.block(590, 292, 590, 265)
    d.text(570, 332, '30S, miejsce A · statycznie')

    # aminoacylo-tRNA, syntetaza
    d.drug(608, 40, 'mupirocyna')
    d.text(701, 56, 'statycznie')
    d.block(650, 64, 650, 108)
    d.box(600, 110, 180, 44, ['syntetaza', 'izoleucylo-tRNA'], 'en')
    d.arrow(690, 154, 690, 244)
    d.box(610, 246, 170, 32, ['aminoacylo-tRNA'])
    d.arrow(610, 262, 558, 262)

    # EF-G
    d.box(600, 384, 170, 44, ['EF-G', 'translokacja tRNA'], 'en')
    d.path('M600 406 L500 406 L500 370')
    d.drug(600, 452, 'kwas fusydowy')
    d.block(650, 452, 650, 430)
    d.text(712, 468, 'statycznie')
    d.write(OUT, 'szlak_rybosom.svg')


# ------------------------------------------------------------------ 3. foliany i DNA
def foliany():
    d = D(800, 450, 'Synteza folianów i DNA bakterii: punkty uchwytu leków',
          'Z PABA i pterydyny syntaza dihydropteroinianowa (DHPS, często nazywana syntazą dihydrofolianu) '
          'prowadzi do kwasu dihydrofoliowego, który reduktaza dihydrofolianu zamienia w kwas tetrahydrofoliowy, '
          'potrzebny do syntezy puryn i tymidylanu dla DNA. Sulfonamidy hamują syntazę, trimetoprym reduktazę '
          '(kotrymoksazol łączy oba). Fluorochinolony hamują gyrazę i topoizomerazę IV, ryfampicyna polimerazę RNA '
          'zależną od DNA, a metronidazol i nitrofurany to proleki, które nitroreduktaza bakterii redukuje do '
          'wolnych rodników uszkadzających DNA.')
    d.zone(14, 10, 358, 430, 'SYNTEZA FOLIANÓW')
    d.zone(384, 10, 402, 430, 'DNA I RNA BAKTERII')
    d.box(40, 44, 210, 34, ['PABA + pterydyna'])
    d.arrow(145, 78, 145, 100)
    d.box(40, 102, 210, 44, ['syntaza dihydropteroinianowa', 'DHPS („syntaza dihydrofolianu”)'], 'en')
    d.drug(274, 112, 'sulfonamidy', leki='sulfonamidy;sulfametoksazol')
    d.block(274, 124, 252, 124)
    d.text(274, 153, 'antagoniści PABA')
    d.arrow(145, 146, 145, 168)
    d.box(40, 170, 210, 34, ['kwas dihydrofoliowy (DHF)'])
    d.arrow(145, 204, 145, 226)
    d.box(40, 228, 210, 34, ['reduktaza DHF (DHFR)'], 'en')
    d.drug(274, 233, 'trimetoprym')
    d.block(274, 245, 252, 245)
    d.arrow(145, 262, 145, 284)
    d.box(40, 286, 210, 34, ['kwas tetrahydrofoliowy (THF)'], 'pr')
    d.arrow(145, 320, 145, 342)
    d.box(40, 344, 210, 34, ['puryny, tymidylan'], 'pr')
    d.path('M250 361 L378 361 L378 204 L433 204')
    d.lines(24, 406, ['kotrymoksazol = sulfametoksazol + trimetoprym (5:1)',
                      'człowiek nie ma syntazy – pobiera gotowe foliany'])

    d.drug(452, 40, 'fluorochinolony', leki='fluorochinolony;cyprofloksacyna;lewofloksacyna;moksyfloksacyna')
    d.block(510, 64, 510, 82)
    d.box(400, 84, 220, 44, ['gyraza, topoizomeraza IV', 'rozluźnianie superskrętów DNA'], 'en')
    d.arrow(510, 128, 510, 182, 'replikacja', lx=518, ly=159)
    d.box(435, 184, 150, 40, ['DNA bakterii'])
    d.arrow(510, 224, 510, 266, 'transkrypcja', lx=518, ly=249)
    d.box(400, 268, 220, 44, ['polimeraza RNA', 'zależna od DNA (podjednostka β)'], 'en')
    d.drug(400, 340, 'ryfampicyna')
    d.block(445, 340, 445, 314)
    d.arrow(560, 312, 560, 340)
    d.box(510, 342, 100, 32, ['RNA'], 'pr')

    # proleki: ciemna strzałka = lek jest substratem redukcji (nie aktywuje enzymu)
    d.drug(636, 36, 'metronidazol')
    d.drug(636, 70, 'nitrofurany', leki='nitrofurany;furazydyna;nifuroksazyd;nitrofurantoina')
    d.path('M734 48 L766 48 L766 118')
    d.arrow(681, 94, 681, 118)
    d.box(636, 120, 140, 44, ['redukcja grupy NO₂', 'nitroreduktaza bakterii'], 'en')
    d.arrow(706, 164, 706, 186)
    d.box(636, 188, 140, 40, ['wolne rodniki', 'pękanie DNA'], 'pr')
    d.arrow(636, 208, 587, 208)
    d.lines(636, 250, ['proleki: aktywne', 'dopiero po redukcji'])
    d.write(OUT, 'rycina_kwas_foliowy_dna.svg')


# ------------------------------------------------------------------ 4. oporność
def opornosc():
    H = 544
    d = D(800, H, 'Mechanizmy oporności bakterii na leki',
          'Każdy wiersz pokazuje drogę leku od zewnątrz przez ścianę lub błonę zewnętrzną, przestrzeń '
          'peryplazmatyczną i błonę komórkową do cytoplazmy oraz miejsce, w którym bakteria go zatrzymuje: '
          'β-laktamaza rozkłada β-laktamy, utrata poryny OprD nie wpuszcza karbapenemów, pompa wyrzuca '
          'tetracykliny, enzymy modyfikują aminoglikozydy, zmieniony cel (PBP2a w MRSA, D-Ala-D-mleczan w VRE, '
          'metylacja 23S rRNA w fenotypie MLSB, mutacja gyrazy) nie wiąże leku, a nadprodukcja PABA znosi '
          'działanie sulfonamidów.')
    d.zone(202, 40, 138, H - 50, 'PERYPLAZMA')
    d.zone(352, 40, 236, H - 50, 'CYTOPLAZMA')
    d.membrane(196, 40, 196, H - 10)
    d.membrane(346, 40, 346, H - 10)
    d.text(196, 30, 'ściana / błona zewn.', anchor='middle')
    d.text(346, 30, 'błona', anchor='middle')
    d.text(16, 60, 'LEK', 'tz')
    d.text(600, 60, 'MECHANIZM OPORNOŚCI', 'tz')

    def row(i, lek, leki, target, kind, tx, tw, mech, ex):
        c = 90 + 52 * i
        x, y, w, h = d.drug(16, c - 12, lek, leki=leki)
        d.box(tx, c - 20, tw, 40, target, kind)
        d.arrow(x + w, c, tx - 2, c)
        d.text(600, c - 3, mech, 'tb')
        d.text(600, c + 13, ex)

    P, C = (210, 124), (364, 216)
    row(0, 'β-laktamy', 'β-laktamy', ['β-laktamaza', 'hydroliza leku'], 'en', *P,
        'enzym niszczący lek', 'penicylinazy, ESBL, NDM-1')
    row(1, 'karbapenemy', 'karbapenemy;imipenem;meropenem', ['brak', 'poryny OprD'], 'bx', 150, 92,
        'brak wejścia leku', 'utrata poryny (P. aeruginosa)')
    # pompa
    c = 90 + 52 * 2
    d.drug(16, c - 20, 'tetracykliny', leki='tetracykliny')
    d.path(f'M114 {c - 8} L440 {c - 8} L440 {c + 12} L384 {c + 12}')
    d.box(310, c + 2, 72, 20, ['pompa'], 'en')
    d.arrow(308, c + 12, 150, c + 12)
    d.text(229, c + 7, 'wyrzucenie', anchor='middle')
    d.text(600, c - 3, 'pompa wyrzucająca (efflux)', 'tb')
    d.text(600, c + 13, 'tetracykliny, fluorochinolony')
    row(3, 'aminoglikozydy', 'aminoglikozydy;amikacyna;gentamycyna',
        ['enzymy modyfikujące', 'acetylacja, adenylacja, fosforylacja'], 'en', *C,
        'enzym modyfikujący lek', 'najrzadziej wobec amikacyny')
    row(4, 'β-laktamy', 'β-laktamy', ['PBP2a', 'nie wiąże β-laktamu'], 'en', *P, 'zmiana celu', 'MRSA')
    row(5, 'wankomycyna', 'wankomycyna;teikoplanina', ['D-Ala-D-mleczan', 'zamiast D-Ala-D-Ala'], 'bx', *P,
        'zmiana celu', 'VRE, VRSA')
    row(6, 'makrolidy, klindamycyna', 'makrolidy;klindamycyna;linkozamidy;streptograminy',
        ['metylacja 23S rRNA', 'metylaza erm (50S)'], 'en', *C,
        'zmiana celu – fenotyp MLSB', 'oporność krzyżowa M, L, SB')
    row(7, 'fluorochinolony', 'fluorochinolony', ['zmutowana gyraza', 'mutacja chromosomowa'], 'en', *C,
        'zmiana celu', 'mutacja gyrazy')
    row(8, 'sulfonamidy', 'sulfonamidy', ['syntaza dihydropteroinianowa', '↑ PABA, zmieniona syntaza'], 'en', *C,
        'zmiana metabolizmu', 'nadprodukcja PABA')
    d.write(OUT, 'rycina_opornosc.svg')


if __name__ == '__main__':
    sciana(); rybosom(); foliany(); opornosc()
    for f in ('szlak_sciana_bakterii.svg', 'szlak_rybosom.svg'):
        shutil.copy(f'{OUT}/{f}', f'{SCH}/{f}')
        print('skopiowano do', SCH, f)
