"""Ryciny do notatki W04 (leki autonomicznego układu nerwowego).
Uruchom: python3 /home/claude/w/src/W04.py  -> pliki SVG w /home/claude/w/notatki/W04/ (+ szlaki w /home/claude/w/schematy/)
"""
import sys, shutil, os
sys.path.insert(0, '/home/claude/w/tools')
from zsvg_v1_carlito import D, tw

OUT = '/home/claude/w/notatki/W04'
SCH = '/home/claude/w/schematy'


def pill_w(label):
    return round(tw(label, 'td') + 22)


# ---------------------------------------------------------------- 1. synapsa noradrenergiczna
def szlak_adrenergiczny():
    d = D(800, 630, 'Synapsa noradrenergiczna i punkty działania leków',
          'Tyrozyna przechodzi w DOPA (hydroksylaza tyrozyny) i dopaminę (dekarboksylaza DOPA, hamowana przez karbidopę); '
          'dopamina wchodzi przez VMAT do pęcherzyka (blokuje go rezerpina), gdzie β-hydroksylaza dopaminy tworzy noradrenalinę. '
          'Noradrenalina uwalniana do szczeliny (hamuje to guanetydyna, wypierają ją efedryna i amfetamina) pobudza postsynaptyczne α₁, β₁, β₂ '
          '(blokowane przez prazosynę i doksazosynę, metoprolol i atenolol, propranolol) oraz presynaptyczny autoreceptor α₂, który hamuje uwalnianie (pobudza go klonidyna; metyldopa działa na α₂ w OUN, poza tym schematem). '
          'Z synapsy znika przez wychwyt I – NET (blokują kokaina i TLPD) i rozkład przez MAO (inhibitory MAO) oraz COMT (entakapon) do VMA.')
    # strefy i błony
    d.zone(14, 10, 772, 260, 'ZAKOŃCZENIE NORADRENERGICZNE')
    d.zone(14, 440, 772, 180)
    d.zone(330, 112, 280, 118, dashed=True)          # pęcherzyk
    d.membrane(14, 270, 786, 270)
    d.membrane(14, 440, 786, 440)
    d.text(598, 224, 'PĘCHERZYK', 'tz', 'end')
    d.text(24, 300, 'SZCZELINA SYNAPTYCZNA', 'tz')
    d.text(774, 612, 'KOMÓRKA EFEKTOROWA', 'tz', 'end')

    # synteza
    d.box(20, 40, 76, 30, ['tyrozyna'])
    d.arrow(96, 55, 226, 55, 'hydroksylaza tyrozyny')
    d.box(226, 40, 60, 30, ['DOPA'])
    d.arrow(286, 55, 400, 55, 'dekarboksylaza DOPA')
    d.drug(304, 72, 'karbidopa')
    d.block(343, 72, 343, 56)
    d.box(400, 40, 100, 30, ['dopamina'])
    d.arrow(450, 70, 450, 96)
    d.box(416, 96, 68, 28, ['VMAT'], 'en')
    d.drug(520, 70, 'rezerpina')
    d.block(0, 0, 0, 0, path='M560,94 L560,106 L484,106')
    d.arrow(450, 124, 450, 140)
    d.box(400, 140, 100, 24, ['dopamina'])
    d.arrow(450, 164, 450, 192)
    d.text(442, 176, 'β-hydroksylaza', 'ts', 'end')
    d.text(442, 189, 'dopaminy', 'ts', 'end')
    d.box(400, 192, 100, 26, ['noradrenalina'], 'pr')
    d.drug(630, 193, 'efedryna, amfetamina', leki='efedryna;amfetamina')
    d.stim(630, 205, 500, 205)

    # uwalnianie
    d.arrow(450, 218, 450, 300)
    d.text(460, 266, 'uwalnianie (Ca²⁺)')
    d.drug(290, 238, 'guanetydyna')
    d.block(381, 250, 449, 250)

    # cytoplazma: wychwyt, MAO
    d.box(150, 253, 120, 34, ['NET', 'wychwyt I'], 'en')
    d.arrow(230, 253, 230, 184)
    d.box(200, 160, 60, 24, ['NA'])
    d.arrow(200, 172, 140, 172)
    d.arrow(260, 172, 330, 172)
    d.box(30, 152, 110, 40, ['MAO', 'mitochondrium'], 'en')
    d.drug(30, 208, 'inhibitory MAO', w=110)
    d.block(85, 208, 85, 192)

    # szczelina
    d.box(380, 300, 100, 26, ['noradrenalina'], 'pr')
    d.path('M380,313 L240,313 L240,287')
    d.drug(120, 306, 'kokaina, TLPD', leki='kokaina;trójpierścieniowe leki przeciwdepresyjne')
    d.block(180, 306, 180, 287)
    # presynaptyczny α2
    d.box(566, 253, 140, 34, ['α₂ (Gi)', 'autoreceptor'], 'en')
    d.path('M480,313 L600,313 L600,287')
    d.drug(641, 306, 'klonidyna')
    d.stim(680, 306, 680, 287)
    d.path('M620,253 L620,244 L452,244', cls='ld')
    d.text(628, 249, '(−)')

    # do receptorów postsynaptycznych
    d.arrow(440, 326, 440, 428)
    d.path('M440,350 L60,350 L60,428')
    d.path('M440,350 L720,350 L720,428')
    d.drug(80, 372, 'prazosyna, doksazosyna', leki='prazosyna;doksazosyna')
    d.block(120, 396, 120, 428)
    d.drug(270, 372, 'metoprolol, atenolol', leki='metoprolol;atenolol')
    d.block(412, 396, 412, 428)
    d.drug(500, 372, 'propranolol')
    d.block(515, 396, 515, 428)
    d.block(0, 0, 0, 0, path='M575,396 L575,412 L640,412 L640,428')

    d.box(30, 428, 120, 42, ['α₁', 'Gq → IP₃, Ca²⁺'], 'en')
    d.box(400, 428, 120, 42, ['β₁', 'Gs → ↑cAMP'], 'en')
    d.box(620, 428, 120, 42, ['β₂', 'Gs → ↑cAMP'], 'en')
    d.arrow(90, 470, 90, 490)
    d.arrow(460, 470, 460, 490)
    d.arrow(680, 470, 680, 490)
    d.box(24, 490, 170, 36, ['skurcz mięśni gładkich', 'naczynia: ↑ oporu, ↑ RR'], 'pr')
    d.box(380, 490, 160, 36, ['↑ HR, ↑ siły skurczu', 'nerka: ↑ reniny'], 'pr')
    d.box(590, 490, 180, 36, ['rozkurcz oskrzeli', 'i naczyń mięśni szkieletowych'], 'pr')

    # COMT
    d.drug(300, 530, 'entakapon')
    d.block(340, 554, 340, 570)
    d.box(120, 570, 140, 34, ['NA, adrenalina', 'poza neuronem'])
    d.arrow(260, 587, 290, 587)
    d.box(290, 570, 110, 34, ['COMT', 'cytozol'], 'en')
    d.arrow(400, 587, 460, 587)
    d.box(460, 570, 170, 34, ['VMA → mocz', 'metabolit końcowy (też po MAO)'], 'pr')
    return d.write(OUT, 'szlak_synapsa_adrenergiczna.svg')


# ---------------------------------------------------------------- 2. synapsa cholinergiczna
def szlak_cholinergiczny():
    d = D(800, 606, 'Synapsa cholinergiczna i punkty działania leków',
          'Acetylotransferaza cholinowa tworzy acetylocholinę z choliny i acetylo-CoA; VAChT wprowadza ją do pęcherzyka, z którego uwalnia się zależnie od Ca²⁺ '
          '(blokuje to toksyna botulinowa), a presynaptyczny autoreceptor M₂ hamuje uwalnianie. W szczelinie acetylocholinoesteraza rozkłada acetylocholinę do choliny i octanu, '
          'a cholina wraca do zakończenia przez wychwyt choliny. AChE hamują neostygmina, fizostygmina, donepezyl i nieodwracalnie związki fosforoorganiczne; '
          'pralidoksym i obidoksym ją reaktywują. Na receptorach M działają agoniści (pilokarpina, karbachol, betanechol) i antagoniści (atropina, hioscyna, ipratropium); '
          'receptory nikotynowe Nn i Nm to kanały jonowe.')
    d.zone(14, 10, 772, 260, 'ZAKOŃCZENIE CHOLINERGICZNE')
    d.zone(14, 480, 772, 116, 'KOMÓRKA POSTSYNAPTYCZNA')
    d.zone(300, 112, 240, 86, dashed=True)
    d.membrane(14, 270, 786, 270)
    d.membrane(14, 480, 786, 480)
    d.text(528, 190, 'PĘCHERZYK', 'tz', 'end')
    d.text(774, 336, 'SZCZELINA SYNAPTYCZNA', 'tz', 'end')

    # synteza i magazynowanie
    d.box(24, 40, 170, 30, ['cholina + acetylo-CoA'])
    d.arrow(194, 55, 365, 55, 'acetylotransferaza cholinowa')
    d.box(365, 40, 70, 30, ['ACh'])
    d.arrow(400, 70, 400, 96)
    d.box(360, 96, 80, 28, ['VAChT'], 'en')
    d.arrow(400, 124, 400, 146)
    d.box(360, 146, 80, 26, ['ACh'], 'pr')

    # uwalnianie
    d.arrow(400, 172, 400, 296)
    d.text(410, 266, 'uwalnianie (Ca²⁺)')
    d.drug(240, 238, 'toksyna botulinowa')
    d.block(375, 250, 399, 250)
    d.box(570, 253, 130, 34, ['M₂ (Gi)', 'autoreceptor'], 'en')
    d.path('M440,309 L600,309 L600,287')
    d.path('M620,253 L620,244 L402,244', cls='ld')
    d.text(628, 249, '(−)')

    # rozkład i wychwyt choliny
    d.box(360, 296, 80, 26, ['ACh'], 'pr')
    d.arrow(360, 309, 310, 309)
    d.box(170, 290, 140, 38, ['AChE', 'acetylocholinoesteraza'], 'en')
    d.arrow(170, 309, 134, 309)
    d.box(24, 296, 110, 26, ['cholina + octan'])
    d.arrow(80, 296, 80, 287)
    d.box(30, 253, 120, 34, ['CHT', 'wychwyt choliny'], 'en')
    d.arrow(90, 253, 90, 70)

    d.drug(24, 346, 'neostygmina, fizostygmina, donepezyl', leki='neostygmina;fizostygmina;donepezyl')
    d.block(240, 346, 240, 328)
    d.drug(24, 380, 'związki fosforoorganiczne')
    d.block(0, 0, 0, 0, path='M204,392 L285,392 L285,328')
    d.drug(24, 414, 'pralidoksym, obidoksym', leki='pralidoksym;obidoksym')
    d.stim(0, 0, 0, 0, path='M185,426 L300,426 L300,328')

    # receptory postsynaptyczne
    d.arrow(400, 322, 400, 466)
    d.path('M400,350 L760,350 L760,466')
    d.drug(420, 370, 'pilokarpina, karbachol, betanechol', leki='pilokarpina;karbachol;betanechol')
    d.stim(460, 394, 460, 466)
    d.drug(500, 404, 'atropina, hioscyna, ipratropium', leki='atropina;hioscyna;ipratropium')
    d.block(540, 428, 540, 466)
    d.box(300, 466, 280, 56, ['M₁, M₂, M₃', 'M₁, M₃: Gq → IP₃, ↑Ca²⁺', 'M₂: Gi → ↓cAMP'], 'en')
    d.box(620, 466, 160, 56, ['Nn, Nm', 'kanał jonowy (Na⁺)', 'zwoje (Nn), płytka (Nm)'], 'en')
    d.arrow(365, 522, 365, 548)
    d.arrow(525, 522, 525, 548)
    d.arrow(700, 522, 700, 548)
    d.box(270, 548, 190, 36, ['M₃: skurcz mięśni gładkich', '↑ wydzielania gruczołów'], 'pr')
    d.box(470, 548, 110, 36, ['M₂: ↓ HR', 'serce'], 'pr')
    d.box(620, 548, 160, 36, ['depolaryzacja', 'impuls w zwoju, skurcz'], 'pr')
    return d.write(OUT, 'szlak_synapsa_cholinergiczna.svg')


# ---------------------------------------------------------------- 3. mapa receptorów adrenergicznych
def rycina_receptory():
    d = D(800, 520, 'Receptory adrenergiczne: białko G, efekty i leki',
          'Pięć receptorów adrenergicznych z białkiem G i efektem pobudzenia. Agoniści: fenylefryna i midodryna (α₁), klonidyna, metyldopa i brymonidyna (α₂), '
          'dobutamina (β₁), salbutamol i formoterol (β₂), mirabegron (β₃). Antagoniści: prazosyna i doksazosyna (α₁), fentolamina (α₁ i α₂), '
          'metoprolol i atenolol (β₁), propranolol (β₁ i β₂).')
    d.zone(14, 36, 772, 194, 'RECEPTORY α')
    d.zone(14, 240, 772, 270, 'RECEPTORY β')
    d.text(120, 24, 'AGONIŚCI', 'tz', 'middle')
    d.text(330, 24, 'RECEPTOR · BIAŁKO G', 'tz', 'middle')
    d.text(625, 24, 'EFEKT POBUDZENIA', 'tz', 'middle')
    rows = [
        (66, ['α₁', 'Gq → IP₃, DAG → ↑Ca²⁺'],
         ['skurcz mięśni gładkich', 'naczynia: ↑ oporu i RR; źrenica: rozszerzenie', 'szyja pęcherza i prostata (α₁A)'],
         [('fenylefryna, midodryna', 'fenylefryna;midodryna')]),
        (166, ['α₂', 'Gi → ↓cAMP'],
         ['↓ uwalniania noradrenaliny', 'presynaptycznie; w OUN: ↓ RR', 'oko: ↓ cieczy wodnistej; agregacja płytek'],
         [('klonidyna, metyldopa', 'klonidyna;metyldopa'), ('brymonidyna', 'brymonidyna')]),
        (270, ['β₁', 'Gs → ↑cAMP'],
         ['serce: ↑ HR i siły skurczu', 'chrono- i inotropowo dodatnio', 'nerka: ↑ uwalniania reniny'],
         [('dobutamina', 'dobutamina')]),
        (370, ['β₂', 'Gs → ↑cAMP → PKA'],
         ['rozkurcz mięśni gładkich', 'oskrzela, naczynia mięśni, macica', 'wątroba: glikogenoliza'],
         [('salbutamol, formoterol', 'salbutamol;formoterol')]),
        (450, ['β₃', 'Gs → ↑cAMP'],
         ['lipoliza', 'rozkurcz wypieracza pęcherza', 'śródbłonek: NO (nebiwolol)'],
         [('mirabegron', 'mirabegron')]),
    ]
    for t, rec, eff, ag in rows:
        d.box(230, t, 200, 44, rec, 'en')
        d.arrow(430, t + 22, 470, t + 22)
        d.box(470, t - 2, 310, 48, eff, 'pr')
        if len(ag) == 1:
            lab, lk = ag[0]
            w = pill_w(lab)
            d.drug(200 - w, t + 10, lab, leki=lk)
            d.stim(200, t + 22, 230, t + 22)
        else:
            for k, (lab, lk) in enumerate(ag):
                w = pill_w(lab)
                y = t - 3 + k * 26
                d.drug(200 - w, y, lab, leki=lk)
                d.stim(200, y + 12, 230, y + 12)
    # antagoniści
    d.drug(230, 122, 'prazosyna, doksazosyna', leki='prazosyna;doksazosyna')
    d.block(300, 122, 300, 110)
    d.drug(400, 122, 'fentolamina')
    d.block(415, 122, 415, 110)
    d.block(415, 146, 415, 166)
    d.drug(230, 326, 'metoprolol, atenolol', leki='metoprolol;atenolol')
    d.block(300, 326, 300, 314)
    d.drug(400, 326, 'propranolol')
    d.block(415, 326, 415, 314)
    d.block(415, 350, 415, 370)
    return d.write(OUT, 'rycina_receptory_adrenergiczne.svg')


# ---------------------------------------------------------------- 4. aminy katecholowe
def rycina_aminy():
    d = D(800, 290, 'Aminy katecholowe: receptory, krążenie, zastosowanie',
          'Adrenalina pobudza α i β w równym stopniu: przyspiesza serce i podnosi ciśnienie skurczowe, a przez β₂ w naczyniach mięśni obniża rozkurczowe. '
          'Noradrenalina działa głównie na α₁: silnie zwiększa opór i ciśnienie, co odruchowo zwalnia serce. Izoprenalina pobudza tylko β: rozszerza naczynia i silnie przyspiesza serce. '
          'Dobutamina pobudza β₁ i zwiększa kurczliwość. Dopamina wraz z dawką pobudza kolejno receptory dopaminowe, β₁ i α₁.')
    cols = [
        ('adrenalina', ['α = β', 'α₁, α₂, β₁, β₂'],
         ['↑ HR i rzutu serca', '↑ RR skurczowego (β₁)', '↓ RR rozkurczowego', '(β₂ w naczyniach mięśni)'],
         ['anafilaksja (i.m.)', 'reanimacja; z lekami', 'miejscowo znieczulającymi']),
        ('noradrenalina', ['głównie α', 'α₁ (+ β₁)'],
         ['↑↑↑ opór obwodowy', '↑↑↑ RR (też rozkurczowe)', 'baroreceptory → nerw X', '→ odruchowo ↓ HR'],
         ['wstrząs septyczny', 'lek z wyboru w hipotensji']),
        ('izoprenalina', ['tylko β', 'β₁ + β₂'],
         ['↓↓↓ opór (β₂)', '↓↓ RR średnie', '↑↑ HR (β₁ + odruch)'],
         ['dawniej bloki serca', 'dziś bardzo rzadko']),
        ('dobutamina', ['β₁', 'selektywny agonista'],
         ['↑ kurczliwości', 'inotropowo dodatnio', '↑ rzutu serca'],
         ['wstrząs kardiogenny', 'próba dobutaminowa']),
        ('dopamina', ['D₁ → β₁ → α₁', 'zależnie od dawki'],
         ['dawka (μg/kg mc./min)', '0,5–5: D₁ (nerki, diureza)', '5–10: β₁ (serce)', '> 10: α₁ (naczynia)'],
         ['ostra niewydolność', 'serca, wstrząs']),
    ]
    for i, (lek, rec, eff, use) in enumerate(cols):
        x0 = 16 + i * 156
        cx = x0 + 74
        w = pill_w(lek)
        d.drug(round(cx - w / 2), 20, lek, w=w)
        d.stim(cx, 44, cx, 70)
        d.box(x0, 70, 148, 40, rec, 'en')
        d.arrow(cx, 110, cx, 130)
        d.box(x0, 130, 148, 70, eff, 'pr')
        d.arrow(cx, 200, cx, 220)
        d.box(x0, 220, 148, 56, use)
    return d.write(OUT, 'rycina_aminy_katecholowe.svg')


if __name__ == '__main__':
    a = szlak_adrenergiczny()
    c = szlak_cholinergiczny()
    rycina_receptory()
    rycina_aminy()
    os.makedirs(SCH, exist_ok=True)
    for p in (a, c):
        shutil.copy(p, SCH)
        print('skopiowano do', SCH, os.path.basename(p))
