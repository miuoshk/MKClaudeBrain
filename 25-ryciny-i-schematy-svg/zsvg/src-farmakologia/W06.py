"""Ryciny do notatki W06 (diuretyki, CCB, nadciśnienie). Uruchom: python3 /home/claude/w/src/W06.py"""
import sys, shutil, os
sys.path.insert(0, '/home/claude/w/tools')
from zsvg_v1_carlito import D, esc

OUT = '/home/claude/w/notatki/W06'
SCHEMATY = '/home/claude/w/schematy'


def mbox(d, x, y, w, h, bold, small=(), kind='bx'):
    """Pudełko z kilkoma pogrubionymi liniami (tb) i kilkoma mniejszymi (ts), wyśrodkowane."""
    d.raw(f'<rect class="{kind}" x="{x}" y="{y}" width="{w}" height="{h}" rx="7"/>')
    lines = [(s, 'tb', 17) for s in bold] + [(s, 'ts', 15) for s in small]
    total = sum(l[2] for l in lines)
    cy = y + (h - total) / 2
    for s, cls, lh in lines:
        d.raw(f'<text class="{cls}" x="{x + w / 2:.1f}" y="{cy + lh - 4.5:.1f}" text-anchor="middle">{esc(s)}</text>')
        cy += lh


# ---------------------------------------------------------------- SZLAK: nefron
def nefron():
    d = D(820, 706, 'Nefron: gdzie wchłania się sód i gdzie działają diuretyki',
          'Mocz płynie od kłębuszka przez kanalik proksymalny (ok. 65% Na⁺, anhydraza węglanowa), ramię zstępujące, '
          'grubą część ramienia wstępującego pętli Henlego (25–35% Na⁺, NKCC2), kanalik dystalny (do 10% Na⁺, NCC) '
          'do kanalika zbiorczego (ok. 3% Na⁺, ENaC pod kontrolą receptora mineralokortykoidowego; woda przez receptor V₂ i akwaporynę 2). '
          'Acetazolamid hamuje anhydrazę węglanową, mannitol osmotycznie zatrzymuje wodę, diuretyki pętlowe blokują NKCC2, '
          'tiazydy NCC, amiloryd i triamteren ENaC, spironolakton, eplerenon i finerenon receptor mineralokortykoidowy, tolwaptan receptor V₂. '
          'W kanaliku zbiorczym Na⁺ wymienia się na K⁺, dlatego diuretyki działające wcześniej powodują utratę potasu.')
    # strefy
    d.zone(8, 8, 216, 690, 'NEFRON (MOCZ PŁYNIE W DÓŁ)')
    d.zone(250, 8, 208, 690, 'TRANSPORTER / RECEPTOR')
    d.zone(466, 8, 346, 690, 'LEKI')
    AX, AW = 20, 192            # kolumna odcinków
    CX, CW_ = 262, 184          # kolumna transporterów
    PX = 490                    # lewy brzeg pigułek
    ac = AX + AW / 2            # środek kolumny odcinków

    # 1 kłębuszek
    mbox(d, AX, 40, AW, 46, ['Kłębuszek'], ['przesączanie → mocz pierwotny'])
    d.arrow(ac, 86, ac, 104)
    # 2 kanalik proksymalny
    mbox(d, AX, 106, AW, 52, ['Kanalik proksymalny'], ['ok. 65% Na⁺'])
    mbox(d, CX, 106, CW_, 40, ['anhydraza węglanowa'], ['odzysk HCO₃⁻ razem z Na⁺'], 'en')
    d.arrow(AX + AW, 126, CX - 2, 126, 'Na⁺')
    d.drug(PX, 114, 'acetazolamid', leki='acetazolamid')
    d.block(PX, 126, CX + CW_ + 2, 126)
    d.text(PX + 108, 130, 'słaby, samowygasza się')
    # woda: proksymalny + zstępujące
    d.path(f'M{AX + AW},148 L238,148 L238,200', arrow=False)
    d.arrow(ac, 158, ac, 176)
    # 3 ramię zstępujące
    mbox(d, AX, 178, AW, 44, ['Ramię zstępujące'], ['pętli Henlego'])
    mbox(d, CX, 180, CW_, 40, ['wchłanianie wody'], ['za osmolalnością (osmoza)'])
    d.arrow(AX + AW, 200, CX - 2, 200)
    d.text(238, 216, 'H₂O', anchor='middle')
    d.drug(PX, 188, 'mannitol', leki='mannitol')
    d.block(PX, 200, CX + CW_ + 2, 200)
    d.lines(PX + 82, 197, ['ładunek osmotyczny trzyma wodę', 'w świetle (głównie k. proksymalny)'])
    d.arrow(ac, 222, ac, 240)
    # 4 TAL
    mbox(d, AX, 242, AW, 62, ['Gruba część ramienia', 'wstępującego pętli Henlego'], ['25–35% Na⁺'])
    mbox(d, CX, 253, CW_, 40, ['NKCC2'], ['symport Na⁺–K⁺–2Cl⁻'], 'en')
    d.arrow(AX + AW, 273, CX - 2, 273, 'Na⁺')
    d.drug(PX, 261, 'furosemid, torazemid, bumetanid', leki='furosemid;torazemid;bumetanid')
    d.block(PX, 273, CX + CW_ + 2, 273)
    d.text(PX + 4, 302, 'najsilniejsze; Ca²⁺ i Mg²⁺ uciekają z moczem')
    d.arrow(ac, 304, ac, 322)
    # 5 kanalik dystalny
    mbox(d, AX, 324, AW, 46, ['Kanalik dystalny'], ['do 10% Na⁺'])
    mbox(d, CX, 327, CW_, 40, ['NCC'], ['symport Na⁺–Cl⁻'], 'en')
    d.arrow(AX + AW, 347, CX - 2, 347, 'Na⁺')
    d.drug(PX, 335, 'hydrochlorotiazyd, indapamid, chlortalidon', leki='hydrochlorotiazyd;indapamid;chlortalidon')
    d.block(PX, 347, CX + CW_ + 2, 347)
    d.text(PX + 4, 376, 'umiarkowane; Ca²⁺ zostaje w organizmie')
    d.arrow(ac, 370, ac, 400)
    # 6 kanalik zbiorczy
    # ENaC nie przewodzi K⁺/H⁺: wchodzący Na⁺ napędza ich wydzielanie (ROMK, pompa H⁺) – stąd podtytuł
    mbox(d, AX, 402, AW, 206, ['Kanalik zbiorczy'], ['ok. 3% Na⁺', 'Na⁺ wymieniany na K⁺', 'woda pod kontrolą wazopresyny'])
    mbox(d, CX, 402, CW_, 60, ['ENaC'], ['kanał Na⁺ w błonie szczytowej', 'napędza wydzielanie K⁺, H⁺'], 'en')
    d.arrow(AX + AW, 418, CX - 2, 418, 'Na⁺', lx=237, ly=413, anchor='middle')
    d.arrow(CX, 446, AX + AW + 2, 446, 'K⁺, H⁺', lx=237, ly=441, anchor='middle')
    mbox(d, CX, 486, CW_, 62, ['receptor', 'mineralokortykoidowy'], ['aldosteron → ↑ ENaC i ATP-azy'], 'en')
    d.arrow(CX + CW_ / 2, 486, CX + CW_ / 2, 464)
    mbox(d, CX, 566, CW_, 42, ['receptor V₂'], ['→ akwaporyna 2 (woda)'], 'en')
    d.arrow(AX + AW, 587, CX - 2, 587, 'H₂O')
    d.drug(PX, 420, 'amiloryd, triamteren', leki='amiloryd;triamteren')
    d.block(PX, 432, CX + CW_ + 2, 432)
    d.drug(PX, 505, 'spironolakton, eplerenon, finerenon', leki='spironolakton;eplerenon;finerenon')
    d.block(PX, 517, CX + CW_ + 2, 517)
    d.text(PX + 4, 464, 'oszczędzają K⁺; słabe, łączone z innymi')
    d.drug(PX, 575, 'tolwaptan (waptany)', leki='tolwaptan')
    d.block(PX, 587, CX + CW_ + 2, 587)
    d.text(PX + 4, 616, 'akwareza: wydala samą wodę')
    # utrata potasu
    d.arrow(ac, 608, ac, 630)
    mbox(d, AX, 632, AW, 56, ['Utrata K⁺ z moczem'], ['więcej Na⁺ z pętli i k. dystalnego', '→ więcej K⁺ i H⁺ w moczu'], 'pr')
    d.lines(PX + 4, 656, ['Leki działające przed kanalikiem zbiorczym', '(pętlowe, tiazydy) → hipokaliemia.',
                          'Blokada ENaC lub receptora MR → hiperkaliemia.'])
    return d.write(OUT, 'szlak_nefron.svg')


# ---------------------------------------------------------------- CCB
def ccb():
    d = D(800, 420, 'Blokery kanałów wapniowych typu L: naczynie kontra serce',
          'Dihydropirydyny (amlodypina, nifedypina) blokują kanał wapniowy typu L głównie w miocytach tętniczek: '
          'rozkurcz, spadek oporu i ciśnienia, a w skutkach odruchowa tachykardia oraz obrzęki kostek. '
          'Werapamil i diltiazem blokują ten sam kanał głównie w sercu: zwalniają węzeł zatokowy i przewodzenie AV '
          'oraz zmniejszają kurczliwość; typowe działania niepożądane to bradykardia, blok AV i zaparcie. '
          'Z β-blokerem łączy się tylko dihydropirydynę.')
    d.zone(8, 8, 388, 318, 'NACZYNIE: MIOCYT TĘTNICZKI')
    d.zone(404, 8, 388, 318, 'SERCE: WĘZŁY SA, AV I KARDIOMIOCYT')
    # naczynie
    p = d.drug(106, 38, 'DHP: amlodypina, nifedypina', leki='amlodypina;nifedypina')
    d.block(202, 62, 202, 82)
    mbox(d, 82, 84, 240, 44, ['kanał Ca²⁺ typu L'], ['przewaga działania na naczynia'], 'en')
    d.arrow(202, 128, 202, 156, 'mniej Ca²⁺–kalmoduliny')
    mbox(d, 62, 158, 280, 44, ['rozkurcz tętniczek'], ['↓ oporu obwodowego → ↓ ciśnienia'], 'pr')
    d.arrow(108, 202, 108, 230)
    d.arrow(296, 202, 296, 230)
    mbox(d, 20, 232, 176, 62, ['odruchowa tachykardia'], ['baroreceptory → katecholaminy', '(krótko działająca nifedypina)'], 'pr')
    mbox(d, 208, 232, 176, 62, ['obrzęki kostek'], ['tętniczki szersze, żyły nie', '→ ↑ ciśnienia włośniczkowego'], 'pr')
    d.text(202, 314, 'też: zaczerwienienie twarzy, ból głowy', anchor='middle')
    # serce
    d.drug(524, 38, 'werapamil, diltiazem', leki='werapamil;diltiazem')
    d.block(598, 62, 598, 82)
    mbox(d, 478, 84, 240, 44, ['kanał Ca²⁺ typu L'], ['przewaga działania na serce'], 'en')
    d.arrow(504, 128, 504, 166, 'mniej Ca²⁺', lx=512, ly=150)
    d.arrow(692, 128, 692, 166)
    mbox(d, 416, 168, 176, 62, ['węzeł SA i AV'], ['↓ HR, wolniejsze przewodzenie', '→ bradykardia, blok AV'], 'pr')
    mbox(d, 604, 168, 176, 62, ['kardiomiocyt'], ['↓ kurczliwości', '(inotropia ujemna)'], 'pr')
    d.lines(420, 258, ['Słabszy rozkurcz naczyń (wystarcza, by rozszerzyć',
                       'tętnice wieńcowe). Poza sercem: zaparcie,',
                       'zwłaszcza po werapamilu.'])
    # połączenie z β-blokerem
    d.zone(8, 334, 784, 78, 'POŁĄCZENIE Z β-BLOKEREM')
    d.lines(20, 374, ['DHP + β-bloker: dobra para, β-bloker gasi odruchową tachykardię.',
                      'Werapamil lub diltiazem + β-bloker: nie łączyć, sumuje się bradykardia, blok AV i ↓ kurczliwości.'],
            cls='t', lh=19)
    return d.write(OUT, 'rycina_ccb.svg')


# ---------------------------------------------------------------- nadciśnienie płucne
def plucne():
    d = D(800, 480, 'Nadciśnienie płucne: trzy szlaki leczenia celowanego',
          'W tętniczym nadciśnieniu płucnym brakuje NO i prostacykliny, a jest za dużo endoteliny. '
          'Szlak NO: rozpuszczalna cyklaza guanylowa wytwarza cGMP, który rozkurcza naczynia; riocyguat pobudza cyklazę, '
          'syldenafil i tadalafil hamują rozkładający cGMP enzym PDE5. Szlak prostacykliny: receptor IP podnosi cAMP; '
          'pobudzają go prostanoidy (epoprostenol, iloprost, treprostynil) i seleksypag. Szlak endoteliny: receptory ETA i ETB '
          'powodują skurcz i przerost naczyń; blokują je bozentan, ambryzentan i macytentan.')
    Y = [8, 164, 320]
    d.zone(8, Y[0], 784, 148, 'SZLAK NO (ZA MAŁO)')
    d.zone(8, Y[1], 784, 148, 'SZLAK PROSTACYKLINY (ZA MAŁO)')
    d.zone(8, Y[2], 784, 152, 'SZLAK ENDOTELINY (ZA DUŻO)')
    # NO
    m = Y[0] + 112           # oś główna
    mbox(d, 24, m - 20, 120, 40, ['NO'], ['ze śródbłonka'])
    d.arrow(144, m, 174, m)
    mbox(d, 176, m - 20, 150, 40, ['sGC'], ['cyklaza guanylowa'], 'en')
    d.arrow(326, m, 356, m, 'GTP')
    mbox(d, 358, m - 20, 92, 40, ['cGMP'], [], 'pr')
    d.arrow(450, m, 480, m)
    mbox(d, 482, m - 20, 190, 40, ['rozkurcz naczyń'], ['płucnych'], 'pr')
    d.drug(212, m - 76, 'riocyguat', leki='riocyguat')
    d.stim(251, m - 52, 251, m - 22)
    mbox(d, 358, m - 98, 92, 40, ['PDE5'], ['→ 5′-GMP'], 'en')
    d.arrow(404, m - 20, 404, m - 56)
    d.drug(472, m - 90, 'syldenafil, tadalafil', leki='syldenafil;tadalafil')
    d.block(472, m - 78, 452, m - 78)
    # prostacyklina
    m = Y[1] + 112
    mbox(d, 24, m - 20, 120, 40, ['prostacyklina'], ['PGI₂'])
    d.arrow(144, m, 174, m)
    mbox(d, 176, m - 20, 150, 40, ['receptor IP'], ['Gs → cyklaza adenylanowa'], 'en')
    d.arrow(326, m, 356, m)
    mbox(d, 358, m - 20, 92, 40, ['cAMP'], [], 'pr')
    d.arrow(450, m, 480, m)
    mbox(d, 482, m - 20, 190, 40, ['rozkurcz naczyń'], ['płucnych'], 'pr')
    d.drug(176, m - 82, 'epoprostenol, iloprost, treprostynil', leki='epoprostenol;iloprost;treprostynil')
    d.stim(230, m - 58, 230, m - 22)
    d.drug(450, m - 62, 'seleksypag', leki='seleksypag')
    d.stim(450, m - 50, 300, m - 50, path=f'M450,{m - 50} L300,{m - 50} L300,{m - 22}')
    d.text(450 - 4 + 98, m - 46, 'agonista IP')
    d.text(176 + 254, m - 66, 'prostanoidy')
    # endotelina
    m = Y[2] + 112
    mbox(d, 24, m - 20, 120, 40, ['endotelina-1'], ['ze śródbłonka'])
    d.arrow(144, m, 174, m)
    mbox(d, 176, m - 20, 150, 40, ['receptory ETA, ETB'], ['mięsień gładki naczyń'], 'en')
    d.arrow(326, m, 356, m)
    mbox(d, 358, m - 20, 220, 40, ['skurcz i przerost'], ['naczyń płucnych'], 'pr')
    d.drug(176, m - 70, 'bozentan, ambryzentan, macytentan', leki='bozentan;ambryzentan;macytentan')
    d.block(251, m - 46, 251, m - 22)
    d.lines(600, m - 8, ['DN: hepatotoksyczność,', 'teratogenność'])
    return d.write(OUT, 'rycina_nadcisnienie_plucne.svg')


# ---------------------------------------------------------------- prostata i pęcherz
def prostata():
    d = D(800, 626, 'Przerost prostaty i nadreaktywny pęcherz: punkty uchwytu leków',
          'W prostacie testosteron przechodzi przez 5α-reduktazę w DHT, który powiększa gruczoł; hamują ją finasteryd '
          '(izoforma 2) i dutasteryd (izoformy 1 i 2). Noradrenalina przez receptor α₁A kurczy mięśnie gładkie prostaty '
          'i szyi pęcherza, a przez α₁B naczynia; tamsulozyna i sylodosyna blokują głównie α₁A, doksazosyna wszystkie podtypy α₁, '
          'stąd spadki ciśnienia. W pęcherzu acetylocholina przez receptor M₃ kurczy wypieracz (blokują go oksybutynina, '
          'solifenacyna, tolterodyna), a noradrenalina przez β₃ go rozkurcza (pobudzają mirabegron i wibegron).')
    d.zone(8, 8, 784, 370, 'PROSTATA: ŁAGODNY PRZEROST (BPH)')
    d.zone(8, 386, 784, 232, 'PĘCHERZ: NADREAKTYWNOŚĆ WYPIERACZA')
    LX, LW = 24, 150        # ligand
    EX, EW = 214, 170       # receptor / enzym
    FX = 424                # efekt
    # 5α-reduktaza
    m = 62
    mbox(d, LX, m - 20, LW, 40, ['testosteron'])
    d.arrow(LX + LW, m, EX - 2, m)
    mbox(d, EX, m - 20, EW, 40, ['5α-reduktaza'], ['izoformy 1 i 2'], 'en')
    d.arrow(EX + EW, m, FX - 2, m)
    mbox(d, FX, m - 20, 70, 40, ['DHT'], [], 'pr')
    d.arrow(FX + 70, m, FX + 98, m)
    mbox(d, FX + 100, m - 24, 252, 48, ['rozrost prostaty'], ['część statyczna; leki działają po miesiącach'], 'pr')
    d.drug(132, m + 44, 'finasteryd (izoforma 2)', leki='finasteryd')
    d.block(260, m + 44, 260, m + 22)
    d.drug(310, m + 44, 'dutasteryd (izoformy 1 i 2)', leki='dutasteryd')
    d.block(350, m + 44, 350, m + 22)
    # α1A / α1B
    a, b = 240, 338
    mbox(d, LX, a - 20, LW, b - a + 40, ['noradrenalina'], ['układ współczulny'])
    d.arrow(LX + LW, a, EX - 2, a)
    d.arrow(LX + LW, b, EX - 2, b)
    mbox(d, EX, a - 20, EW, 40, ['receptor α₁A'], ['prostata, szyja pęcherza'], 'en')
    mbox(d, EX, b - 20, EW, 40, ['receptor α₁B'], ['naczynia'], 'en')
    d.arrow(EX + EW, a, FX - 2, a)
    d.arrow(EX + EW, b, FX - 2, b)
    mbox(d, FX, a - 24, 352, 48, ['skurcz mięśni gładkich prostaty'], ['część dynamiczna; α₁-adrenolityk działa w kilka dni'], 'pr')
    mbox(d, FX, b - 20, 352, 40, ['skurcz naczyń'], ['blokada → spadki ciśnienia (ortostatyczne)'], 'pr')
    d.drug(EX + 4, a - 78, 'tamsulozyna, sylodosyna (α₁A)', leki='tamsulozyna;sylodosyna')
    d.block(EX + EW / 2, a - 54, EX + EW / 2, a - 22)
    d.text(EX + 212, a - 62, 'DN: zaburzenia ejakulacji')
    d.drug(EX + 4, (a + b) / 2 - 12, 'doksazosyna (wszystkie α₁)', leki='doksazosyna')
    d.block(EX + 60, (a + b) / 2 - 12, EX + 60, a + 22)
    d.block(EX + 60, (a + b) / 2 + 12, EX + 60, b - 22)
    # pęcherz: M3 i β3
    c, e = 438, 546
    mbox(d, LX, c - 20, LW, 40, ['acetylocholina'], ['przywspółczulny'])
    d.arrow(LX + LW, c, EX - 2, c)
    mbox(d, EX, c - 20, EW, 40, ['receptor M₃'], ['mięsień wypieracza'], 'en')
    d.arrow(EX + EW, c, FX - 2, c)
    mbox(d, FX, c - 20, 352, 40, ['skurcz wypieracza'], ['opróżnianie pęcherza (mikcja)'], 'pr')
    d.drug(EX - 40, c + 34, 'oksybutynina, solifenacyna, tolterodyna', leki='oksybutynina;solifenacyna;tolterodyna')
    d.block(EX + EW / 2, c + 34, EX + EW / 2, c + 22)
    d.text(EX + 244, c + 50, 'DN: suchość w jamie ustnej, zaparcia')
    mbox(d, LX, e - 20, LW, 40, ['noradrenalina'], ['współczulny'])
    d.arrow(LX + LW, e, EX - 2, e)
    mbox(d, EX, e - 20, EW, 40, ['receptor β₃'], ['↑ cAMP'], 'en')
    d.arrow(EX + EW, e, FX - 2, e)
    mbox(d, FX, e - 20, 352, 40, ['rozkurcz wypieracza'], ['gromadzenie moczu, mniej parć'], 'pr')
    d.drug(EX + 12, e + 34, 'mirabegron, wibegron', leki='mirabegron;wibegron')
    d.stim(EX + EW / 2, e + 34, EX + EW / 2, e + 22)
    return d.write(OUT, 'rycina_prostata_pecherz.svg')


if __name__ == '__main__':
    plucne()
    prostata()
    p = nefron()
    shutil.copy(p, SCHEMATY)
    ccb()
    shutil.copy(os.path.join(SCHEMATY, 'szlak_raa.svg'), OUT)   # wspólna rycina RAA (W02)
