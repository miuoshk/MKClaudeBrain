"""Generator SQL poprawek z listy DO-DECYZJI (pytania zenit_farm_olsz_2026/1).
Każda zmiana = jeden UPDATE z warunkiem na batch_label + blok DO sprawdzający 1 wiersz.
Bez DELETE/DROP/TRUNCATE. Walidację kontraktu robi CHECK explanation_blocks_valid w bazie."""
import sys

def q(s):  # dollar-quote
    assert '$t$' not in s
    return f"$t${s}$t$"

def jb(path, value):
    return f"jsonb_set(%s, '{{{path}}}', to_jsonb({q(value)}::text))"

def append_reason(text):
    # dopisuje zdanie na końcu correctReason
    return f"jsonb_set(%s, '{{correctReason}}', to_jsonb((%s->>'correctReason') || {q(text)}))"

def stmt_set(sid, field, value):
    return (f"jsonb_set(%s, '{{statements}}', (select jsonb_agg(case when s->>'id'={q(sid)} "
            f"then s || jsonb_build_object({q(field)}, {q(value)}) else s end order by o) "
            f"from jsonb_array_elements(%s->'statements') with ordinality t(s,o)))")

def replace_blocks(old, new):
    return f"replace(%s::text, {q(old)}, {q(new)})::jsonb"

def chain(ops):
    expr = "explanation_blocks"
    for op in ops:
        n = op.count('%s')
        expr = op % tuple([expr] * n)
    return expr

def opt(letter, text):
    return (f"(select jsonb_agg(case when o->>'id'={q(letter)} then jsonb_build_object('id', o->>'id', 'text', {q(text)}) "
            f"else o end order by n) from jsonb_array_elements(options) with ordinality t(o,n))")

U = []  # (id, set-clauses list, opis)

def upd(qid, opis, blocks_ops=None, text_repl=None, options=None):
    sets = []
    if text_repl:
        old, new = text_repl
        sets.append(f"text = replace(text, {q(old)}, {q(new)})")
    if options:
        expr = "options"
        for letter, t in options:
            expr = opt(letter, t).replace("jsonb_array_elements(options)", f"jsonb_array_elements({expr})")
        sets.append(f"options = {expr}")
    if blocks_ops:
        sets.append(f"explanation_blocks = {chain(blocks_ops)}")
    guard = ""
    if text_repl:
        guard = f" and position({q(text_repl[0])} in text) > 0"
    U.append((qid, sets, opis, guard))

# --- W01a-007
upd('FARM-01-118', 'antagonista niekompetycyjny: dopisek o czystym antagonizmie (Emax bez zmiany EC50)',
    [append_reason(' Czysty antagonizm niekompetycyjny obniża Emax bez zmiany EC₅₀; przesunięcie krzywych w prawo widać, gdy tkanka ma rezerwę receptorową.')])
# --- W01b-026
upd('FARM-01-169', 'GFR noworodka: powierzchnia odniesienia 1,73 m²',
    [replace_blocks('1,76 m²', '1,73 m²')], options=[('a', '7–20 ml/min/1,73 m² powierzchni ciała')])
# --- W01c-005
upd('FARM-01-179', 'opcja C: karbamazepina sparowana z wadą jednoznacznie z nią niezwiązaną; PIVOT, Zasada, Pułapka, Wyjaśnienie',
    [jb('pivot', '') if False else f"jsonb_set(%s, '{{pivot}}', jsonb_build_object('option','a','criterion',{q('hipoplazję kości nosa wywołuje warfaryna, a talidomid fokomelię')}))",
     jb('takeaway', 'Lit → anomalia Ebsteina; warfaryna → hipoplazja kości nosa; talidomid → fokomelia; fenytoina → zespół hydantoinowy.'),
     jb('trap', 'Znany teratogen nie pasuje do każdej wady: talidomid kojarzy się z uszkodzeniem płodu, ale jego znakiem są ubytki kończyn, a nie zmiany kostne twarzy.'),
     jb('distractors,c', 'Karbamazepina w I trymestrze zwiększa ryzyko defektów cewy nerwowej; przedwczesne zamknięcie przewodu tętniczego wywołują NLPZ podawane w III trymestrze.'),
     jb('correctReason', 'Węglan litu stosowany w I trymestrze wiąże się z **anomalią Ebsteina**. Talidomid ma inny znak rozpoznawczy, **fokomelię**, a hipoplazję kości nosa i chondrodysplazję wywołuje warfaryna w I trymestrze.\n\nPozostałe pary mylą skutki: karbamazepina zwiększa ryzyko defektów cewy nerwowej, przedwczesne zamknięcie przewodu tętniczego wywołują NLPZ, wady nerek – inhibitory ACE, maskulinizację – androgeny.')],
    options=[('c', 'karbamazepina – przedwczesne zamknięcie przewodu tętniczego')])
# --- W01c-016
upd('FARM-01-190', 'efekt uboczny vs działanie niepożądane: dopisek, że część źródeł je utożsamia',
    [append_reason(' W części źródeł oba pojęcia traktuje się jako synonimy; rozróżnienie ma znaczenie, gdy pytanie wprost je przeciwstawia.')])
# --- W01c-017
upd('FARM-01-191', 'kodeina w laktacji: przeciwwskazanie (EMA/PRAC 2013)',
    [append_reason(' Z tego powodu kodeina jest przeciwwskazana u kobiet karmiących piersią.')])
# --- W01c-024
upd('FARM-01-198', 'zd. 2: usunięty człon czasowy (omeprazol – CYP2C19)',
    [stmt_set('s2', 'text', 'Omeprazol może hamować metabolizm fenytoiny przez CYP2C19.'),
     stmt_set('s2', 'rationale', 'Omeprazol hamuje CYP2C19, który współuczestniczy w metabolizmie fenytoiny, więc może zwiększać jej stężenie we krwi.')],
    text_repl=('2) Omeprazol hamuje metabolizm fenytoiny, a efekt ten może się utrzymywać kilka dni po jego odstawieniu.',
               '2) Omeprazol może hamować metabolizm fenytoiny przez CYP2C19.'))
# --- W02-015
upd('FARM-02-089', 'montelukast: ostrzeżenie FDA 2020 (zaburzenia neuropsychiatryczne)',
    [append_reason(' Przepisując montelukast, uprzedza się o możliwych zaburzeniach neuropsychiatrycznych (ostrzeżenie FDA z 2020 r.).')])
# --- W03a-011
upd('FARM-03-133', 'gabapentynoidy: mechanizm przez podjednostkę α2δ',
    [stmt_set('s1', 'rationale', 'Gabapentyna i pregabalina wiążą podjednostkę α₂δ kanałów wapniowych bramkowanych napięciem, zmniejszają uwalnianie przekaźników pobudzających i ośrodkową sensytyzację; nie działają przez receptory opioidowe.'),
     stmt_set('s1', 'correction', 'Gabapentyna i pregabalina działają przez podjednostkę α₂δ kanałów wapniowych, bez udziału receptorów opioidowych.')])
# --- W03b-006
upd('FARM-03-149', 'napad dny: kanakinumab zarejestrowany w UE, anakinra poza rejestracją',
    [append_reason(' W tym wskazaniu w UE zarejestrowano kanakinumab, a anakinrę stosuje się poza rejestracją.')])
# --- W05-005
upd('FARM-05-123', 'ZŻG w ciąży: standardem LMWH',
    [append_reason(' W praktyce lekami z wyboru w ciąży są heparyny drobnocząsteczkowe; spośród wymienionych bezpieczna jest tylko heparyna niefrakcjonowana.')])
# --- W05-029
upd('FARM-05-147', 'po streptokinazie lek fibrynoswoisty',
    [append_reason(' Po każdym wcześniejszym podaniu streptokinazy wybiera się lek fibrynoswoisty: alteplazę, reteplazę albo tenekteplazę.')])
# --- W07-020
upd('FARM-07-108', 'zatrucie digoksyną: Fab w Zasadzie',
    [jb('takeaway', 'Zatrucie glikozydami z groźną arytmią → przede wszystkim fragmenty Fab; z leków antyarytmicznych fenytoina, nie chinidyna, która nasila działanie glikozydów.')])
# --- W07-033
upd('FARM-07-121', 'dopamina: rozłączne przedziały dawek, piąta opcja z innej osi; klucz E bez zmian',
    [f"jsonb_set(%s, '{{pivot}}', jsonb_build_object('option','c','criterion',{q('5–10 μg/kg m.c./min to przewaga β₁; α₁ przeważa dopiero powyżej 10')}))",
     jb('distractors,a', 'W dawce 0,5–2 μg/kg m.c./min dopamina pobudza głównie receptory dopaminergiczne D₁ w naczyniach nerkowych i trzewnych, a nie α₁.'),
     jb('distractors,b', 'W dawce 2–5 μg/kg m.c./min nadal przeważają receptory dopaminergiczne i zaczyna się pobudzenie β₁ serca, bez skurczu naczyń.'),
     jb('distractors,c', 'W dawce 5–10 μg/kg m.c./min przeważa pobudzenie receptorów β₁ w sercu i działanie inotropowe, a nie naczynioskurczowe.'),
     jb('distractors,d', 'Dopaminy nie podaje się w bolusie: działa kilka minut, więc stosuje się ją we wlewie ciągłym, a efekt zależy od jego szybkości.'),
     jb('correctReason', 'Działanie dopaminy zależy od szybkości wlewu: **powyżej 10 μg/kg m.c./min** przeważa pobudzenie receptorów α₁ i uogólniony skurcz naczyń. W przedziale 5–10 μg/kg m.c./min dominuje pobudzenie receptorów β₁ w sercu, czyli działanie **inotropowe**, a nie naczynioskurczowe.\n\nNajmniejsze dawki pobudzają głównie receptory dopaminergiczne w nerkach i trzewiach. Granice przedziałów są umowne i u poszczególnych chorych się przesuwają.')],
    options=[('a', '0,5–2 μg/kg m.c./min'), ('b', '2–5 μg/kg m.c./min'), ('c', '5–10 μg/kg m.c./min'),
             ('d', 'w dawce nasycającej podanej szybko w bolusie dożylnym przed rozpoczęciem wlewu')])
# --- W10-007
upd('FARM-09-083', 'lidokaina: rozdzielone dawki maksymalne bez i z adrenaliną',
    [replace_blocks('(dla lidokainy bez środka obkurczającego ok. 300 mg, 4,5 mg/kg mc.)',
                    '(bez środka obkurczającego ok. 300 mg, 4,5 mg/kg mc.; z adrenaliną ok. 500 mg, 7 mg/kg mc.)')])
# --- W12-001
upd('FARM-11-018', 'zd. 4: zamiast paradoksu z podręcznika zdanie zgodne z aktualną wiedzą (wartość P, klucz E bez zmian)',
    [stmt_set('s4', 'text', 'Po dużej dawce witaminy K₁ ponowne uzyskanie terapeutycznego INR po wznowieniu antagonisty witaminy K może trwać wiele dni.'),
     stmt_set('s4', 'label', 'duża dawka K₁ → wielodniowa oporność na VKA'),
     stmt_set('s4', 'rationale', 'Duża dawka witaminy K₁ odbudowuje jej zapasy w wątrobie i na wiele dni znosi działanie warfaryny lub acenokumarolu; dlatego przy odwracaniu antykoagulacji podaje się możliwie małą skuteczną dawkę.')],
    text_repl=('4) Megadawki witaminy K₁ mogą przedłużać czas protrombinowy i nasilać działanie doustnych antykoagulantów.',
               '4) Po dużej dawce witaminy K₁ ponowne uzyskanie terapeutycznego INR po wznowieniu antagonisty witaminy K może trwać wiele dni.'))
# --- L02b-002
upd('FARM-13-253', 'metronidazol + warfaryna: gdy możliwe, antybiotyk bez interakcji',
    [append_reason(' Gdy to możliwe, wybiera się jednak antybiotyk bez tej interakcji.')])
# --- L02c-007
upd('FARM-13-285', 'opcja B: 48–72 godzin',
    [jb('distractors,b', 'Trafne: poprawa kliniczna po skutecznym antybiotyku następuje zwykle w ciągu 48–72 godzin; jej brak skłania do weryfikacji leczenia.')],
    options=[('b', 'poprawa kliniczna po wdrożeniu skutecznego antybiotyku powinna zwykle nastąpić w ciągu 48–72 godzin')])
# --- L02c-026
upd('FARM-13-304', 'zd. 3: oporność B. fragilis >30% w Europie',
    [stmt_set('s3', 'rationale', 'Linkozamidy działają bakteriostatycznie na bakterie beztlenowe, np. *Bacteroides*, i na tlenowe bakterie Gram-dodatnie. Oporność *B. fragilis* na klindamycynę przekracza jednak w Europie 30%.')])
# --- L03e-013
upd('FARM-14-242', 'malaria w ciąży: trzon zakłada brak możliwości leczenia skojarzonego z pochodną artemizyniny; dopisek WHO',
    [append_reason(' Lekiem z wyboru w ciąży, także w I trymestrze, jest dziś leczenie skojarzone z pochodną artemizyniny; chininę z klindamycyną stosuje się, gdy nie można go zastosować.')],
    text_repl=('siarczan chininy. Aby', 'siarczan chininy, bo leczenia skojarzonego z pochodną artemizyniny nie można u niej zastosować. Aby'))
# --- L04b-024
upd('FARM-15-138', 'PAMORA: rejestracja w zaparciu wywołanym przez opioidy',
    [replace_blocks('obwodowi antagoniści μ, np. metylnaltrekson, znoszą zaparcia.',
                    'obwodowi antagoniści μ, np. metylnaltrekson, znoszą zaparcia i są rejestrowani w zaparciu wywołanym przez opioidy.')])
# --- L05a-006
upd('FARM-16-060', 'osilodrostat: nie uczyć „lek na aldosteron” – stosowany w zespole Cushinga (CYP11B1)',
    [jb('distractors,c', 'Eplerenon nie hamuje syntezy aldosteronu, tylko blokuje jego receptor mineralokortykoidowy w nerce i sercu.'),
     jb('distractors,d', '17,20-liazę hamuje ketokonazol; osilodrostat hamuje 11β-hydroksylazę i syntazę aldosteronu, a w zespole Cushinga stosuje się go, by obniżyć kortyzol.')])
# --- L06-019
upd('FARM-17-108', 'zd. 4: częstsze są zakażenia grzybicze narządów płciowych',
    [stmt_set('s4', 'rationale', 'Glukoza w moczu sprzyja zakażeniom dróg moczowych; częstszym działaniem niepożądanym są jednak zakażenia grzybicze narządów płciowych.')])


def build(final):
    out = ["BEGIN;"]
    for qid, sets, opis, guard in U:
        out.append(f"-- {qid}: {opis}")
        out.append(f"DO $ufo_do$ DECLARE n int; BEGIN\n  UPDATE public.questions SET {', '.join(sets)}\n"
                   f"  WHERE id = {q(qid)} AND batch_label = 'zenit_farm_olsz_2026/1'{guard};\n"
                   f"  GET DIAGNOSTICS n = ROW_COUNT;\n  IF n <> 1 THEN RAISE EXCEPTION 'UPDATE {qid}: % wierszy', n; END IF;\nEND $ufo_do$;")
    if final:
        out.append("COMMIT;")
    else:
        ids = ",".join(f"'{u[0]}'" for u in U)
        out.append(f"SELECT id, length(explanation) len, left(explanation, 120) e FROM public.questions WHERE id IN ({ids}) ORDER BY id;")
        out.append("ROLLBACK;")
    s = "\n".join(out)
    for bad in ("DELETE", "DROP", "TRUNCATE"):
        assert bad not in s.upper().replace("DELETE_", ""), bad
    return s

open('/home/claude/farma/decyzje/decyzje_dry.sql', 'w').write(build(False))
open('/home/claude/farma/decyzje/decyzje.sql', 'w').write(build(True))
print(len(U), 'pytań')
