# Pytania z anatomii – reorganizacja

## Human

Przeaudytuj pytania z anatomii i ich działy i poorganizuj je sensowniej w innej działy. zaoraj jakieś fantomowe katalogi jak zaliczenie koncowe xD

## Assistant

Biorę się za to: najpierw sprawdzę konwencje bazy i strukturę działów anatomii w Supabase, potem zrobię audyt i przeorganizuję.

_[Claude used mcp__memory__memory_read]_

_[Claude used ToolSearch]_

_[Claude used mcp__Supabase__list_projects]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__claude-code-remote__list_repos]_

_[Claude used mcp__claude-code-remote__add_repo]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

**Claude created `classify.py`**

```python
import json, re, sys, collections

a = json.load(open('all.json'))

# ordered rules: (regex over "label || text", topic)
R = [
 # --- anatomia ogólna
 (r'płaszczyzn|osie i płaszcz|osie ciała|rodzaje stawów|połączenia kości|budowa mięśnia|podział kości|kostnienie|mięśnie ramienia — typy|ruchy w stawach|schemat naczyniowy kończyn', 'ANA-OGL'),
 # --- neuro: drogi / rdzeń
 (r'^droga |^drogi (czuc|pira|rdzen|ruch|wst)|czucie głębokie|droga korowo|droga wzrok|droga słuch|układ pozapiramid|sznury tylne|^rdzeń kręgowy|jądra rdzenia|opony rdzenia|drogi rdzenia', 'ANA-RDZ'),
 # --- neuro: autonomic & spinal nerves
 (r'splot (szyjny|ramienny|lędźwiowy|krzyżowy|sercowy|trzewny|przełykowy|podbrzuszny)|sploty przełykowe|pętla szyjna|nerw (mięśniowo|łokciowy|pośrodkowy|promieniowy|przeponowy|płciowo|zasłonowy|strzałkowy|piszczelowy|udowy|sromowy|grzbietowy łopatki|potyliczny)|nerwy (międzyżebrowe|podeszwowe|pośladkowe|rdzeniowe|kończyny|dłoniowe)|układ przywspółczulny|układ współczulny|układ autonomiczny|pień współczulny|gałęzie łączące|budowa splotów|objaw trendelenburga|unerwienie (segmentowe|stawów|mięśni klatki|mięśnia brzuchatego|mięśnia płaszczkowatego|przedramienia|czuciowe ręki)|porażenia nerwów kończyny|punkt nerwowy szyi', 'ANA-OBW'),
 # --- cranial nerves
 (r'nerw (bloczkowy|błędny|dodatkowy|językowo|językowy|krtaniowy|oczny|odwodzący|okoruchowy|podjęzykowy|przedsionkowo|szczękowy|trójdzielny|twarzowy|węchowy|wzrokowy)|nerwy gałkoruchowe|nerwy błędne|nerwy czaszkowe|nerwów czaszkowych|zwoje przywspółczulne|zwój |splot bębenkowy|jądra nerwu|jądro ruchowe nerwu|jądra przywspółczulne|jądro pasma|jądro edingera|porażenie nerwu okoruch|unerwienie (gruczołu łzowego|przełyku|jamy nosowej)|mięsień dwubrzuścowy — unerw|unerwienie mięśni nadgnyk|mięśnie ucha środkowego|pień mózgu — nerwy', 'ANA-NER'),
 # --- brain
 (r'śródmózgowie|most$|^most|móżdż|rdzeń przedłużony|międzymózgowie|podwzgórze|nadwzgórze|wzgórze|wzgórek dolny|kresomózg|płaty kresom|kora |ośrodki korowe|jądra podst|jądra podkor|jądro ogoniaste|torebka wewn|torebki istoty|istota biała|włókien istoty białej|układ limbiczny|hipokamp|ciało migdał|sklepienie \(fornix|przegroda przezroczysta|komor[ay] (boczn|trzeci|czwart|mózg)|komory boczne|układ komorowy|dół równoległoboczny|opony (mózg|i przestrz)|sierp mózgu|embriologia oun|rozwój mózgowia|tyłomózgowie|komórki nerwowe|blaszka pokrywy|podział mózgowia|zatoki żylne mózgu|żyły mózgu', 'ANA-OUN'),
 # --- vessels head/neck/brain
 (r'koło (willisa|tętnicze)|tętnica podstawna|tętnice mózgu|unaczynienie mózg|zatoki (opony|żylne opony)|tętnica (szyjna|szczękowa|twarzowa|językowa|kręgowa|krtaniowa|tarczowa|podobojczykowa)|tętnice jamy nosowej|pień tarczowo|żyła (szyjna|twarzowa)|żyły (szyi|twarzy|głębokie twarzy)|kąt żylny|odpływ żylny głowy|krtań — unaczynienie|pęczek naczyniowo', 'ANA-NAC'),
 # --- neck
 (r'trójkąt|trójkąty szyi|mięśnie pochyłe|powięzie szyi|granice szyi|przestrzeń (przygardł|okołogardł|zażuchw)|przestrzenie szyi|tarczyca|przytarczyce|krtań|mięśnie krtani|chrząstki (i stawy )?krtani|gardło|pierścień chłonny|mięśnie i unerwienie szyi|mięśnie nadgnykowe|okolica ucha', 'ANA-SZY'),
 # --- oral
 (r'ślinian|język|czucie smaku|unerwienie zębów|zatoka szczękowa a zęby|podniebienie twarde', 'ANA-JAM'),
 # --- muscles of head
 (r'mięsień (skrzydłowy|żwacz)|mięśnie (żucia|żwaczowe|mimiczne)|staw skroniowo|powięzie głowy|okolice twarzy|dół (podskroniowy|skroniowy|zażuchwowy)|ściana gardła i policzka|mięsień dwubrzuścowy', 'ANA-MIE'),
 # --- skull & senses
 (r'czaszk|kość (klinowa|skroniowa|łzowa)|piramida kości|szwy|stok|siodło|doły czaszki|dół (środkowy czaszki|skrzydłowo)|otw(ór|ory) (okrągły|owalny|szyjny|podstawy)|szczelina oczodoł|oczodół|kanał wzrokowy|gałka oczna|drogi łzowe|ucho|jama bębenkowa|kosteczki|trąbka|jama nosowa|przewody nosowe|komórki sitowe|zatoki przynosowe|chrząstki nosa|podniebienie kostne|kości mózgoczaszki|rodzaje kości czaszki', 'ANA-CZA'),
 # --- heart / mediastinum
 (r'serc|przedsion|komora prawa|przegroda między|zastawk|osierdzie|szkielet serca|układ (bodźco|przewodzący)|węzeł przedsionkowo|tętnice wieńcowe|krążenie (płodowe|krwi serca)|pozostałości (krążenia|naczyń) płod|śródpiersie|żyła nieparzysta|układ żyły nieparzystej|aorta piersiowa|przewód piersiowy|żyły główne|tętnica piersiowa wewn|żyły klatki|warstwy ściany serca|ściana serca|rzuty serca|osłuchiwanie|położenie serca|gałęzie aorty$|aorta$|aorta i jej gałęzie|nerwy błędne w śródpiersiu|żyły serca|budowa serca', 'ANA-SER'),
 # --- respiratory
 (r'płuc|opłucn|oskrzel|tchawica|korzeń płuca|wnęka płuca|segment|więzadło płucne|mechanika oddychania|tętnice płucne|zachyłki opłucnej', 'ANA-ODD'),
 # --- urogenital
 (r'nerk|moczow|cewka|pęcherz moczowy|trójkąt pęcherza|nadnercz|macica|więzadła macicy|aparat więzadłowy macicy|jajnik|jajowód|narząd rodny|narządy płciowe|moszna|najądrze|nasieniowód|powrózek|prącie|wzgórek nasienny|gruczoły płciowe|krocze|przepona moczowo|żyła jądrowa|żyły jądrowe|żyły gonadowe|żyła nerkowa|tętnica biodrowa wewn|układ moczowy|osłonki nerki|torebki nerki', 'ANA-MPL'),
 # --- digestive & peritoneum
 (r'przełyk|żołąd|dwunastnic|jelit|okrężnica|wyrostek robacz|odbytnic|wątrob|drogi żółciowe|pęcherzyk żółciowy|trzustk|śledzion|otrzewn|torba sieciowa|otwór sieciowy|sieć mniejsza|krezka|aorta brzuszna|gałęzie aorty brzusznej|pień trzewny|żyła wrotna|krążenie wrotne|układ wrotny|głowa meduzy|zespolenia wrotno|krążenie oboczne|unaczynienie (dwunastnicy|jelita|trzustki|wątroby|żołądka|żylne trzewi)|żyła główna dolna|położenie narządów względem|stosunek do otrzewnej|jama brzuszna|rozwór przełykowy|okolice brzucha|punkty topograficzne brzucha', 'ANA-TRZ'),
 # --- trunk walls
 (r'przepona|kanał pachwinowy|pochewka|tłocznia|mięsień piramidowy|powłoki brzucha|ściana brzucha|unaczynienie powłok|kręgosłup|kręg |krzywizny|połączenia kręgosłupa|żebra|mostek|klatka piersiowa|otwór górny klatki|przestrzeń międzyżebrowa|mięśnie międzyżebrowe|mięśnie grzbietu|sutek|chłonka sutka|węzły chłonne$|mięsień piersiowy większy', 'ANA-TUL'),
 # --- lower limb (+pelvis)
 (r'miednic|spojenie łonowe|kolec biodrowy|panewka|otwór kulszowy|otwór zasłonowy|staw (biodrowy|kolanowy|skokowy|choparta)|stawy stopy|kości (stopy|stępu)|kość (piszczelowa|udowa)|mięsień (dwugłowy uda|krawiecki|pośladkowy|naprężacz)|mięśnie (obręczy biodrowej|okolicy biodra|przywodzące|tylne uda|uda|podudzia)|gęsia stopka|trójkąt udowy|kanał (udowy|przywodzicieli|kostki)|okolica kostki|dół podkolanowy|tętnica (podkolanowa|udowa)|żyła (odpiszczelowa|odstrzałkowa)|żyły (kończyny dolnej|powierzchowne kończyny dolnej)|naczynia kończyny dolnej|wymiary miednicy', 'ANA-KDO'),
 # --- upper limb
 (r'łopatk|bark|staw (ramienny|łokciowy|nadgarstkowy|promieniowo|mostkowo)|stawy (przedramienia|ręki)|ruchy przedramienia|kości (nadgarstka|ręki|przedramienia)|kościec ręki|szkielet kończyny górnej|kość ramienna|podział kończyny górnej|mięsień (trójgłowy|naramienny|kruczo|dwugłowy ramienia)|mięśnie (przedramienia|ręki|obręczy barkowej|kolcowo|stożka)|stożek rotatorów|zginacze przedramienia|przedramię|jama pachowa|dół (pachowy|łokciowy)|kanał nadgarstka|rozcięgno dłoniowe|łuk|tętnic[ae] (ręki|ramienna|pachowa)|żyła (odłokciowa|odpromieniowa)|żyły powierzchowne (kończyny górnej|ramienia)|naczynia kończyny górnej|węzły chłonne pachowe', 'ANA-KGO'),
]
RC = [(re.compile(p), t) for p, t in R]

# explicit overrides by id (label ambiguous or misleading)
OVR = {
 'ana-kon-149': 'ANA-KGO',  # "Żyły powierzchowne kończyn uchodzą" — ogólne; zostaw przy kończynie górnej
}

def classify(q):
    if q['id'] in OVR: return OVR[q['id']], 'ovr'
    lab = (q['st'] or '').lower().strip()
    for rc, t in RC:
        if rc.search(lab): return t, 'lab'
    txt = q['x'].lower()
    for rc, t in RC:
        if rc.search(txt): return t, 'txt'
    return None, 'none'

out = []
for q in a:
    t, how = classify(q)
    q2 = dict(q); q2['new'] = t; q2['how'] = how
    out.append(q2)
json.dump(out, open('classified.json', 'w'), ensure_ascii=False)
c = collections.Counter(q['new'] for q in out)
print(c)
print('none:', [ (q['id'], q['st'], q['x'][:60]) for q in out if q['new'] is None])

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__apply_migration]_

_[Claude used mcp__Supabase__execute_sql]_

Backup gotowy. Teraz nowe działy i nazwy.

_[Claude used mcp__Supabase__execute_sql]_

Teraz przenoszę 848 pytań do nowych działów.

_[Claude used Read]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

Wszystko się zgadza z planem, „Zaliczenie końcowe” jest puste. Teraz etykiety (wywalam fantomowy temat „2026”, ujednolicam podtematy).

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

Historia odpowiedzi przepięta (0 rekordów do poprawy). Teraz właściwe „zaoranie” fantomów.

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Projects]_

_[Claude used TaskUpdate]_

Gotowe, fantomy zaorane. Anatomia ma teraz **17 działów merytorycznych** zamiast 11 działów i dwóch śmieciowych folderów. Aktywnych pytań jest dalej **1451**, czyli nic nie zginęło.

## Co było nie tak
- **„Zaliczenie końcowe” (305 pytań)** to był worek z całym zaliczeniem: serce, nerki, opony, staw łokciowy, wszystko razem. Rozdzieliłem te pytania po treści do właściwych działów.
- **Folder „2026”** wcale nie był osobnym działem. Robił go tag `theme_label="2026"` przyklejony do ~150 pytań z egzaminu 2026. Usunąłem ten tag w całej anatomii. Rok egzaminu jest dalej zapisany w polu źródła, więc ta informacja nie przepadła.
- **„Trzewia” (354 pytania)** mieszały serce, płuca, jelita i układ moczowo-płciowy, więc podzieliłem je na 4 działy.
- **Mniejsze pomyłki w przypisaniu:**
  - mięśnie krtani siedziały w „Mięśniach żucia”;
  - tarczyca i trójkąty szyi siedziały w „Naczyniach”;
  - zatoki opony twardej siedziały w OUN, a drogi nerwowe mieszały się z mózgowiem.

## Nowa struktura (liczba aktywnych pytań)

| | Dział | Pytania |
|---|---|---|
| 1 | Anatomia ogólna *(nowy)* | 15 |
| 2 | Kończyna górna | 105 |
| 3 | Kończyna dolna i miednica *(nowy)* | 103 |
| 4 | Grzbiet, klatka piersiowa i ściany brzucha | 69 |
| 5 | Serce, śródpiersie i duże naczynia *(nowy)* | 126 |
| 6 | Układ oddechowy: tchawica, płuca, opłucna *(nowy)* | 61 |
| 7 | Układ pokarmowy i otrzewna | 129 |
| 8 | Układ moczowo-płciowy, nadnercza i krocze *(nowy)* | 122 |
| 9 | Czaszka, oczodół, ucho i jama nosowa | 100 |
| 10 | Twarz: mięśnie, staw skroniowo-żuchwowy, doły | 24 |
| 11 | Jama ustna, język i ślinianki | 34 |
| 12 | Szyja: topografia, krtań, gardło, tarczyca *(nowy)* | 76 |
| 13 | Naczynia głowy, szyi i mózgowia | 70 |
| 14 | Nerwy czaszkowe i zwoje głowy | 133 |
| 15 | Mózgowie, komory i opony | 115 |
| 16 | Rdzeń kręgowy i drogi nerwowe *(nowy)* | 51 |
| 17 | Nerwy rdzeniowe, sploty i układ autonomiczny | 118 |

Kolejność idzie jak w podręczniku: anatomia ogólna, kończyny, tułów, trzewia, głowa i szyja, na końcu neuroanatomia.

## Sprzątanie przy okazji
- **Podtematy:** z 787 wariantów zrobiło się 624. Zniknęły duplikaty typu „nerw twarzowy” / „Nerw twarzowy (VII)”, wszystkie zaczynają się wielką literą.
- **Historia odpowiedzi studentów** (~230 tys. zdarzeń) jest przypisana do nowych działów, więc statystyki działów od razu mają dane.
- **Drzewo pojęć:** każde pytanie i pojęcie wisi pod właściwym działem, nowe działy dostały swoje węzły główne. Sprawdziłem na końcu: zero sierot, zero złych powiązań.
- **ID pytań się nie zmieniły.** Pytanie `ana-zal-123` leży teraz po prostu w „Sercu”.

## Co warto wiedzieć
- **Stracone stany przy fantomowych działach:**
  - zagregowany stan opanowania dla „Zaliczenia końcowego” (~124 osoby);
  - cache postępu dla dwóch usuniętych działów.

  To dane liczone z odpowiedzi, nie same odpowiedzi.
- **Wskaźnik opanowania w 7 nowych działach** pojawi się, kiedy aplikacja przeliczy postęp. Zakładam, że robi to po kolejnej sesji studenta, ale nie widziałem kodu, więc warto to sprawdzić w aplikacji.
- **„2026” mogło być lubiane:** studenci odpalili ten folder ok. 1150 razy przed wrześniowym egzaminem. Jeśli chcesz filtr „pytania z egzaminu X”, lepiej zrobić go porządnie na polu źródła niż jako sztuczny dział.
- **Ten sam fantom „2026” siedzi jeszcze w histologii, farmakologii i biofizyce** (plus „2025” w biofizyce). Tam nic nie ruszałem.
- **Kopia stanu sprzed zmian** leży w tabeli `anatomia_reorg_backup_20261117`, więc wszystko da się cofnąć.

Chciałem zapisać w projekcie ściągę z kodami działów do przyszłych importów, ale projekt jest pełny i zapis został odrzucony. Jeśli zwolnisz trochę miejsca albo wskażesz stary dokument do usunięcia, dopiszę ją.

Ogarnąć te same fantomy w pozostałych trzech przedmiotach?

[attachment: classify.py]

## Human

tak. tam też wysprzataj. ale struktury tematycznej tam juz nie ruszamy XD

## Assistant

Biorę się za resztę: znajdę wszystkie „rocznikowe” foldery w innych przedmiotach, zdejmę tagi i usunę puste działy-widma. Działów merytorycznych nie ruszam.

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

Wszystko puste i bezpieczne do usunięcia. Robię kopię i sprzątam.

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

Posprzątane. Fantomowe foldery rocznikowe zniknęły ze wszystkich przedmiotów, a działy merytoryczne zostały takie, jakie były.

**Usunięte foldery:**
- **Biofizyka:** „2025” (70 pytań) i „2026” (69 pytań)
- **Farmakologia:** „2026” (200 pytań)
- **Histologia:** „2026” (118 pytań)
- **Choroby zakaźne (stoma):** „2026” (41 pytań)

Wszystkie pytania z tych folderów są dalej aktywne i siedzą w swoich działach. Zdjąłem z nich tylko tag z rokiem, który robił z nich osobny folder. Rok egzaminu jest dalej zapisany w źródle każdego pytania, więc ta informacja nie przepadła.

Puste działy-widma i ich puste pojęcia-korzenie są usunięte. Około 2200 starych sesji studentów, które były do nich przypięte, zostało w historii, tylko już bez przypisanego działu. Kopia stanu sprzed zmian leży w tej samej tabeli backupu co przy anatomii, więc wszystko da się cofnąć.

**Przy okazji wyłapałem rzeczy, których celowo nie ruszałem, bo to już struktura:**
- **Działy-worki w stylu „Zaliczenia końcowego” z anatomii:**
  - „Zaliczenie końcowe” w Profesjonalizmie i humanizmie (109 pytań)
  - „Zaliczenie całościowe” w Mikrobiologii JU (245 pytań)
  - „Zaliczenie ćwiczeń” w Fizjologii (333 pytania)
- **„Kolokwium Zbiorcze I” w Mikrobiologii JU** ma 0 pytań, więc to pusty dział widoczny w aplikacji.

Jeśli kiedyś zechcesz, rozbiję je tak jak anatomię.
