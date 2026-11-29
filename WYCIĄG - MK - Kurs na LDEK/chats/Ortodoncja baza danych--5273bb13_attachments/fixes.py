"""Poprawki po porównaniu ze ślepą recenzją — nadpisuje pozycje w w?_out.jsonl."""
import json, glob

FIX = {}

FIX['CEM-ORT1-213'] = {
 'key': 'c',
 'blocks': {"version": 3, "questionType": "single_best_answer",
  "takeaway": "Rezerwa boczna: ok. 1,5 mm na stronę w szczęce i ok. 2,5 mm na stronę w żuchwie — dolna jest większa.",
  "correctReason": "Rezerwa boczna to nadmiar szerokości kła i trzonowców mlecznych nad ich następcami. W żuchwie drugi trzonowiec mleczny jest wyraźnie szerszy od drugiego przedtrzonowca, dlatego rezerwa dolna (ok. **2,5 mm** na stronę) przewyższa górną (ok. **1,5 mm**).\n\nPo wypadnięciu drugiego trzonowca mlecznego pierwszy trzonowiec stały szybko przesuwa się doprzednio i zajmuje ten nadmiar.",
  "distractors": {
   "a": "Odwraca proporcję: w szczęce rezerwa jest mniejsza niż w żuchwie, a 2 mm zawyża wartość górną.",
   "b": "Przypisuje szczęce większą wartość niż żuchwie, a to dolne zęby mleczne mają większy nadmiar szerokości.",
   "d": "Większa rezerwa w szczęce niż w żuchwie odwraca zależność wynikającą z szerokości dolnych trzonowców mlecznych.",
   "e": "Kierunek jest trafny (żuchwa większa), ale 2 mm na stronę zaniża rezerwę w żuchwie."},
  "pivot": {"option": "e", "criterion": "żuchwa ok. 2,5 mm, szczęka ok. 1,5 mm na stronę"},
  "trap": "Szlifowanie mezjalnych ścian drugich trzonowców mlecznych pozwala oddać rezerwę kłom i przedtrzonowcom, zanim zajmie ją pierwszy trzonowiec stały."},
 'evidence': [{"file": "9. Rozne_metody_leczenia", "quote": "Górne zęby trzonowe mleczne szersze są od stałych następców o około 1 mm, dolne zęby trzonowe mleczne szersze są od dolnych zębów przedtrzonowych o około 1,5 mm."}],
 'notes': ["temat: ORT-01 → ORT-08 (rozdz. 9.2, wolna przestrzeń).",
           "wiedza-ogólna: wartości rezerwy bocznej 1,5 mm (szczęka) i 2,5 mm (żuchwa) na stronę — Proffit; książka podaje tylko różnice szerokości trzonowców mlecznych.",
           "rozstrzygnięcie: klucz zmieniony z e na c po ślepej recenzji (Proffit: Mx 1,5 mm, Md 2,5 mm na kwadrant)."]}

FIX['CEM-ORT1-055'] = {
 'key': 'b',
 'blocks': {"version": 3, "questionType": "statement_set",
  "takeaway": "W ortodoncji stosuje się trzy gipsy: modelowy (typ 2), odlewowy (typ 3) i syntetyczny (typ 4); wyciskowego nie.",
  "statements": [
   {"id": "s1", "number": 1, "label": "gips wyciskowy (typ 1)", "text": "gips wyciskowy - typu 1", "isTrue": False,
    "rationale": "Wyciski w ortodoncji pobiera się masami alginatowymi lub silikonowymi; gips wyciskowy nie służy do modeli ani podstaw.",
    "correction": "Gipsu wyciskowego w ortodoncji się nie stosuje."},
   {"id": "s2", "number": 2, "label": "gips modelowy (typ 2)", "text": "gips modelowy - typu 2", "isTrue": True,
    "rationale": "Gips modelowy służy do osadzania modeli w artykulatorze i wykonywania podstaw modeli."},
   {"id": "s3", "number": 3, "label": "gips odlewowy (typ 3)", "text": "gips odlewowy - typu 3", "isTrue": True,
    "rationale": "Gips odlewowy, w tym jego odmiana ortodontyczna, jest podstawowym materiałem modeli diagnostycznych."},
   {"id": "s4", "number": 4, "label": "gips odlewowy wzmocniony (typ 4)", "text": "gips odlewowy o zwiększonej wytrzymałości i małej ekspansji - typu 4", "isTrue": False,
    "rationale": "Typ 4 reprezentuje w ortodoncji gips syntetyczny; odlewowy o zwiększonej wytrzymałości i małej ekspansji to gips protetyczny do modeli roboczych.",
    "correction": "Z gipsów typu 4 w ortodoncji stosuje się gips syntetyczny."},
   {"id": "s5", "number": 5, "label": "gips syntetyczny (typ 4)", "text": "gips syntetyczny - typu 4", "isTrue": True,
    "rationale": "Gips syntetyczny daje twarde, dokładne i odporne na ścieranie modele, gdy potrzebna jest większa trwałość."}],
  "optionStatements": {"a": ["s1", "s2", "s3", "s4"], "b": ["s2", "s3", "s5"], "c": ["s2", "s3", "s4"], "d": ["s1", "s3"], "e": ["s1", "s2", "s3", "s4", "s5"]},
  "pivot": {"statement": "s4", "criterion": "typ 4 w ortodoncji to gips syntetyczny, nie protetyczny odlewowy"},
  "trap": "Gips do modeli ortodontycznych ocenia się po trwałości i odporności na ścieranie; gips wyciskowy zawsze odpada, bo nie jest materiałem modelowym."},
 'evidence': [{"file": "4. Badanie_kliniczne_PART_2", "quote": "Modele gipsowe powinny być uprzednio odpowiednio opracowane. Podstawy modelu górnego oraz dolnego powinny być równoległe do płaszczyzny poziomej."}],
 'notes': ["wiedza-ogólna: rodzaje gipsów stosowanych w ortodoncji (modelowy, odlewowy, syntetyczny) — materiałoznawstwo; książka nie omawia typów gipsu.",
           "rozstrzygnięcie: klucz zmieniony z c na b po ślepej recenzji — spójność z CEM-ORT1-126 (modelowy, odlewowy, syntetyczny).",
           "spór-klucza: [siła: średnia] stw. 4 opisuje typ 4 wg ISO, więc pełny zestaw 2, 3, 4 i 5 byłby obronny, ale go nie ma; klucz wg zestawu gipsów ortodontycznych."]}

FIX['CEM-ORT1-126'] = {
 'key': 'e',
 'blocks': {"version": 3, "questionType": "single_best_answer",
  "takeaway": "Gipsy ortodontyczne to modelowy (podstawy, artykulator), odlewowy (modele diagnostyczne) i syntetyczny (modele trwałe).",
  "correctReason": "W pracowni ortodontycznej gips **modelowy** służy do podstaw i osadzania modeli, **odlewowy** z odmianą ortodontyczną do modeli diagnostycznych, a syntetyczny do modeli twardych i odpornych na ścieranie.\n\nGips wyciskowy odpada, bo wyciski pobiera się masami alginatowymi lub silikonowymi.",
  "distractors": {
   "a": "Zawiera gips wyciskowy, który nie służy do modeli, i nieistniejący typ odlewowy o zmniejszonej wytrzymałości.",
   "b": "Gips wyciskowy nie należy do gipsów ortodontycznych, a zestaw pomija gips odlewowy, z którego wykonuje się modele.",
   "c": "Klasyfikacja nie zna gipsu odlewowego o zmniejszonej wytrzymałości i dużej ekspansji; zestaw pomija też gips syntetyczny.",
   "d": "Gips wyciskowy nie jest materiałem modelowym, a zestaw pomija gips modelowy potrzebny do podstaw."},
  "pivot": {"option": "c", "criterion": "brak typu odlewowego o zmniejszonej wytrzymałości; brak gipsu syntetycznego"},
  "trap": "Opis typu gipsu warto sprawdzić z klasyfikacją: wzmocnione gipsy odlewowe mają zawsze zwiększoną, a nie zmniejszoną wytrzymałość."},
 'evidence': [{"file": "4. Badanie_kliniczne_PART_2", "quote": "Modele gipsowe powinny być uprzednio odpowiednio opracowane. Podstawy modelu górnego oraz dolnego powinny być równoległe do płaszczyzny poziomej."}],
 'notes': ["wiedza-ogólna: rodzaje gipsów stosowanych w ortodoncji — materiałoznawstwo; książka ich nie omawia.",
           "rozstrzygnięcie: klucz zmieniony z c na e po ślepej recenzji — opcja c zawiera typ gipsu, którego nie ma w klasyfikacji."]}

ADD_EVIDENCE = {
 'CEM-ORT1-109': {"file": "9. Rozne_metody_leczenia", "quote": "Wskaźnik Popovicha opiera się na pomiarze szerokości czterech zębów siecznych dolnych."},
}

for f in glob.glob('/home/claude/orto/work/w?_out.jsonl'):
    rows = [json.loads(l) for l in open(f) if l.strip()]
    changed = False
    for r in rows:
        if r['code'] in FIX:
            r.update(FIX[r['code']]); changed = True
        if r['code'] in ADD_EVIDENCE:
            if ADD_EVIDENCE[r['code']] not in r['evidence']:
                r['evidence'].append(ADD_EVIDENCE[r['code']]); changed = True
    if changed:
        with open(f, 'w') as fh:
            for r in rows:
                fh.write(json.dumps(r, ensure_ascii=False) + '\n')
        print('poprawiono', f)
