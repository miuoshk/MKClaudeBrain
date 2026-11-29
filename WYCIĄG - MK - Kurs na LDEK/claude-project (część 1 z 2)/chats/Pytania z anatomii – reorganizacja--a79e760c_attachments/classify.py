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
