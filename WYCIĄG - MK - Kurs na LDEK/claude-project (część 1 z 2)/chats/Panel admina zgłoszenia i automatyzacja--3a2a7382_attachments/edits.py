# Lista poprawek z audytu biochemii. scope: 'e' = explanation + explanation_blocks, 'b' = tylko blocks
E = []
def add(i, old, new, scope='e'):
    E.append((i, old, new, scope))

# BCH-08
add('bchl-1108', 'CO₂ odłącza się w drugim, samoistnym etapie.', 'CO₂ odłącza ten sam enzym w drugim etapie (wymaga Mg²⁺/Mn²⁺).')
add('bchl-1108', 'a dopiero potem szczawiobursztynian **samoistnie traci CO₂**', 'a dopiero potem związany z enzymem szczawiobursztynian **traci CO₂**')

# BCH-13
add('bchl-0818', 'Pierwotne niedobory są wrodzone i ujawniają się w okresie niemowlęcym, zwłaszcza u wcześniaków.',
    'Niedobór karnityny rozpoznaje się najczęściej u noworodków, zwłaszcza u wcześniaków, które syntetyzują jej za mało albo tracą ją przez nerki.')
add('bchl-1247', 'CPT-II w macierzy oddaje acyl z karnityny na CoA; to etap po wejściu, a hamowana jest CPT-I.',
    'CPT-II w wewnętrznej błonie mitochondrialnej oddaje acyl z karnityny na CoA macierzy; to etap po wejściu, a hamowana jest CPT-I.')
add('bchl-1247', 'CPT-II działa w macierzy po translokacji; regulowana malonylo-CoA jest CPT-I',
    'CPT-II działa w błonie wewnętrznej po translokacji; regulowana malonylo-CoA jest CPT-I', 'b')
add('bchl-1413', 'Szlaki są swoim odwróceniem: synteza zużywa NADPH do redukcji, a β-oksydacja wytwarza FADH₂ i NADH.',
    'Kolejność typów reakcji jest odwrotna, ale to odrębne szlaki: synteza biegnie w cytozolu i zużywa NADPH do redukcji, a β-oksydacja biegnie w mitochondrium i wytwarza FADH₂ i NADH.')
for q in ('bch-13-008', 'bch-13-014', 'bch-13-036'):
    add(q, 'więc defekt tiolazy albo liazy HMG-CoA upośledza jej rozkład.',
        'więc defekt liazy HMG-CoA upośledza jej rozkład; niedobór mitochondrialnej tiolazy utrudnia rozkład izoleucyny i ketolizę.')
add('bchl-0156', 'Punktem kontroli jest **CPT-I** na zewnętrznej powierzchni wewnętrznej błony mitochondrialnej, a nie CPT-II po stronie macierzy.',
    'Punktem kontroli jest **CPT-I** w zewnętrznej błonie mitochondrialnej, a nie CPT-II po stronie macierzy.')

# BCH-06
add('bchl-0381', 'pobudza przemianę cholekalcyferolu w **kalcytriol**', 'pobudza nerkową 1α-hydroksylację kalcydiolu do **kalcytriolu**')
add('bchl-0098', '(tu 26 mmol/l, powyżej normy 21–25)', '(tu 26 mmol/l, przy górnej granicy normy)')
add('bchl-0146', '4′-fosfopantoteina wiąże', '4′-fosfopanteteina wiąże')
add('bchl-0527', 'Ta sama zdolność redukcyjna utrzymuje Fe²⁺ w hydroksylazach prolilowej i lizylowej oraz w β-hydroksylazie dopaminowej. Dlatego w szkorbucie pojawia się niedokrwistość mikrocytarna.',
    'Ta sama zdolność redukcyjna utrzymuje Fe²⁺ w hydroksylazach prolilowej i lizylowej, a miedź w postaci zredukowanej (Cu⁺) w β-hydroksylazie dopaminowej. Brak askorbinianu upośledza wchłanianie żelaza, dlatego w szkorbucie pojawia się niedokrwistość mikrocytarna.')
add('bchl-0638', 'drugi regulatora wydzielającego żelazo z komórek.', 'drugi niedoboru hepcydyny, regulatora hamującego wyrzut żelaza z komórek.')
add('bchl-1549', '(135–155 mmol/l)', '(135–145 mmol/l)')

# BCH-09
add('bch-09-008', 'bo mięśnie nie mają enzymów tego szlaku.',
    'bo mięśnie nie prowadzą tego szlaku do końca: brakuje im glukozo-6-fosfatazy, a karboksylazę pirogronianową wykorzystują tylko do anaplerozy.')
add('bch-09-008', 'mięśnie nie mają enzymów glukoneogenezy.', 'mięśnie nie prowadzą glukoneogenezy (brak glukozo-6-fosfatazy).')
add('bchl-0714', 'Fruktozo-2,6-bisfosforan hamuje fruktozo-1,6-bisfosfatazę, więc przy jego dużym stężeniu glukoneogeneza zwalnia.',
    'Fruktozo-2,6-bisfosforan jest substratem fruktozo-2,6-bisfosfatazy (domeny fosfatazowej PFK-2), która rozkłada go do fruktozo-6-fosforanu; sam hamuje natomiast fruktozo-1,6-bisfosfatazę glukoneogenezy.')
add('bchl-0714', 'Fruktozo-2,6-bisfosforan jest inhibitorem fruktozo-1,6-bisfosfatazy.',
    'Fruktozo-2,6-bisfosforan jest substratem, a nie aktywatorem fruktozo-2,6-bisfosfatazy.')
add('bchl-1056', 'a w późnym okresie głodzenia jej glukoneogeneza daje około połowy krążącej glukozy.',
    'a w przedłużonym głodzeniu staje się głównym narządem glukoneogenezy i wytwarza około 40% glukozy.')

# BCH-07
add('bchl-1545', 'Miedź przechodzi między Cu²⁺ i Cu⁺; Cu⁺ rozkłada H₂O₂ do rodnika hydroksylowego, a Cu²⁺ redukuje anionorodnik ponadtlenkowy.',
    'Miedź przechodzi między Cu²⁺ i Cu⁺; anionorodnik ponadtlenkowy redukuje Cu²⁺ do Cu⁺, a Cu⁺ rozkłada H₂O₂ do rodnika hydroksylowego.')
add('bchl-1293', 'Glutation jest koenzymem enzymów antyoksydacyjnych: peroksydazy i reduktazy glutationowej.',
    'Glutation jest koenzymem (kosubstratem) peroksydazy glutationowej, która zużywa dwie cząsteczki G-SH do redukcji H₂O₂; reduktaza glutationowa tylko odtwarza G-SH z G-S-S-G kosztem NADPH.')
add('bchl-1220', '**Ceruloplazmina**, która utlenia Fe²⁺ do Fe³⁺, pełni rolę antyoksydantu w obronie nieenzymatycznej.',
    '**Ceruloplazmina**, białko osocza o aktywności ferroksydazy, utlenia Fe²⁺ do Fe³⁺ i w ten sposób ogranicza powstawanie rodnika hydroksylowego w reakcji Fentona.')
add('bchl-0544', 'a H⁺ wraca do macierzy jedynie przez syntazę ATP albo białka rozprzęgające.',
    'a H⁺ wraca do macierzy tylko przez wyspecjalizowane białka: kanał F₀ syntazy ATP, białka rozprzęgające i symporter Pᵢ/H⁺.')
add('bch-07-021', 'Pierścień chinonowy z długim łańcuchem izoprenoidowym upodabnia CoQ do witaminy K (filochinon, menachinon) i E.',
    'Pierścień chinonowy upodabnia CoQ do witaminy K (filochinon, menachinon), a długi łańcuch izoprenoidowy także do witaminy E (tokoferolu z pierścieniem chromanolowym).')

# BCH-21
add('bchl-0395', 'Inkretyny działają przez trzustkę, a nie przez podwzgórze: nasilają wydzielanie insuliny po posiłku, ale nie są głównymi sygnałami sytości.',
    'GLP-1 działa też anoreksjogennie (na tym opiera się liraglutyd), ale podstawową rolą inkretyn jest nasilanie wydzielania insuliny po posiłku zależnie od glukozy, dlatego w tym podziale należą do regulatorów metabolizmu glukozy, a nie do sygnałów sytości.')
add('bchl-0395', 'GLP-1 i GIP regulują metabolizm glukozy, a nie sytość', 'GLP-1 i GIP należą przede wszystkim do regulatorów metabolizmu glukozy', 'b')

# BCH-10/19/20/22
add('bchl-1292', 'przez zasadę Schiffa do trwałej ketoiminy.', 'przez zasadę Schiffa do trwałej ketoaminy (produktu Amadoriego).')
add('bchl-0981', 'PAF, plazmalogen cholinowy, aktywuje płytki krwi', 'PAF, eterowy glicerofosfolipid z resztą alkilową przy C1 i acetylem przy C2, aktywuje płytki krwi')
add('bchl-0487', 'Antygeny A, B i H to glikosfingolipidy błony erytrocytu, a ich łańcuch cukrowy tworzą',
    'Antygeny A, B i H to glikosfingolipidy i glikoproteiny błony erytrocytu, a ich łańcuch cukrowy tworzą')

# BCH-17
add('bchl-0901', 'Rybozo-5-fosforan jest podłożem, na którym buduje się pierścień, ale nie dostarcza jego atomów; to ogólnik bez konkretnych aminokwasów.',
    'Aminokwasy trafione, ale węgiel C6 pochodzi z CO₂, a nie z CO, a jednostki jednowęglowe wnosi N¹⁰-formylo-THF, a nie pochodna metylowa.')
add('bchl-0901', 'Alanina nie dostarcza atomów puryny, ryboza nie wchodzi do pierścienia, a jednostki jednowęglowe daje N¹⁰-formylo-THF, nie CO.',
    'Rybozo-5-fosforan jest podłożem, na którym buduje się pierścień, ale nie dostarcza jego atomów; zestaw nie wskazuje też konkretnych aminokwasów.')
add('bchl-0901', 'Aminokwasy trafione, ale węgiel pochodzi z CO₂, a nie z CO, a formylowy, a nie metylowy THF.',
    'Alanina nie dostarcza atomów puryny, ryboza nie wchodzi do pierścienia, węgiel C6 pochodzi z CO₂, a nie z CO, a jednostki jednowęglowe daje N¹⁰-formylo-THF, nie pochodna metylowa.')
add('bch-17-018', 'Zakres 3–5 mg/dl jest zaniżony; górna granica normy leży wyżej i zależy od płci.',
    'Zakres 3–5 mg/dl nie odpowiada wartości referencyjnej kwasu moczowego; górna granica normy zależy od płci.')
add('bch-17-018', ' Wartość referencyjna nie wynosi 3–5 mg/dl; górna granica normy jest wyższa i zależy od płci.', '')
add('bch-17-018', 'Wartość referencyjna nie wynosi 3–5 mg/dl; górna granica normy jest wyższa i zależy od płci.', 'Wartość referencyjna kwasu moczowego nie wynosi 3–5 mg/dl.', 'b')
add('bchl-0199', '6-merkaptopuryna to analog puryny hamujący syntezę nukleotydów purynowych na innych etapach, nie dehydrogenazę IMP.',
    '6-Merkaptopuryna działa dopiero po przekształceniu w tionukleotyd (tio-IMP), który hamuje kilka enzymów szlaku purynowego naraz; swoistym, odwracalnym inhibitorem dehydrogenazy IMP jest kwas mykofenolowy.')
add('bchl-0199', 'dehydrogenazę IMP hamuje kwas mykofenolowy, nie 6-merkaptopuryna', 'swoistym, odwracalnym inhibitorem dehydrogenazy IMP jest kwas mykofenolowy', 'b')
add('bchl-0050', 'blokuje replikację DNA i była stosowana w chemioterapii przeciwnowotworowej.', 'blokuje replikację DNA i jest stosowana w chemioterapii przeciwnowotworowej, zwłaszcza białaczek.')
add('bchl-0902', 'stosowano go w chemioterapii przeciwnowotworowej, a nie jako lek immunosupresyjny.', 'stosuje się go w chemioterapii przeciwnowotworowej, a nie jako lek immunosupresyjny.')

# BCH-05
add('bch-05-083', 'tu malonian obok trafnego allopurynolu.',
    'tu malonian, a i sam allopurynol hamuje kompetycyjnie (niekompetycyjnie działa dopiero jego metabolit, oksypurynol).')
add('bchl-0904', 'Fosfataza i kinaza kreatynowa trafione, ale aldolaza wiąże się z fruktozą, amylaza z trzustką, a zawał nie z amylazą.',
    'Trafiona tylko fosfataza zasadowa; aldolaza wiąże się z nietolerancją fruktozy, amylaza z trzustką, kinaza kreatynowa z zawałem, a LDH z nowotworami.')
add('bchl-0904', 'Amylaza trafiona, ale aldolaza nie rośnie w nadczynności przytarczyc, a kinaza kreatynowa wskazuje zawał, nie zapalenie trzustki.',
    'Żadna para nie jest trafna: amylaza wskazuje zapalenie trzustki, a nie zawał, aldolaza nie rośnie w nadczynności przytarczyc, a kinaza kreatynowa wskazuje zawał, nie zapalenie trzustki.')
add('bchl-0756', 'Zawał rozpoznaje się, gdy CK-MB przekracza 6% całkowitej aktywności CK, więc potrzebna jest wartość całkowita.',
    'Tylko w mięśniu sercowym CK-MB stanowi ponad 5% całkowitej aktywności CK, więc o sercowym pochodzeniu wzrostu świadczy udział CK-MB w całkowitej CK.')
add('bchl-0756', 'Wzrost CK-MB poniżej 6% całkowitej CK wskazuje raczej na mięśnie szkieletowe niż serce; liczy się proporcja, a nie sama wartość.',
    'Wzrost CK-MB przy jej małym udziale w całkowitej CK wskazuje raczej na mięśnie szkieletowe niż serce; liczy się proporcja, a nie sama wartość.')

# BCH-03
add('bchl-1374', 'Białka fibrylarne (kolagen, elastyna, keratyny) budują tkankę łączną i nie rozpuszczają się ani w wodzie, ani w roztworach soli.',
    'Białka fibrylarne (kolagen i elastyna w tkance łącznej, keratyny w naskórku i jego wytworach) pełnią funkcje strukturalne i nie rozpuszczają się ani w wodzie, ani w roztworach soli.')
add('bchl-1374', 'Kolagen, elastyna i keratyny to białka fibrylarne pełniące w tkance łącznej funkcję strukturalną.',
    'Kolagen i elastyna to białka fibrylarne pełniące w tkance łącznej funkcję strukturalną; keratyny budują naskórek, włosy i paznokcie.')
add('bchl-1374', 'W keratynie przeważa cysteina tworząca mostki disiarczkowe', 'Keratyna jest bogata w cysteinę tworzącą mostki disiarczkowe')
add('bchl-1489', 'każda immunoglobulina ma dwa fragmenty Fab wiążące antygen', 'cząsteczka IgG ma dwa fragmenty Fab wiążące antygen')

# BCH-01/04
add('bchl-0248', 'Trafne: fizjologiczne pH krwi i płynów ustrojowych wynosi około 7,4.', 'Trafne: fizjologiczne pH krwi wynosi około 7,4 (7,35–7,45).')
add('bchl-0110', '**pot (ok. 5–6)**', '**pot (ok. 5–5,5)**')
add('bchl-0293', 'szkielet deoksyrybozo-fosforanowy', 'szkielet cukrowo-fosforanowy')
add('bchl-0731', 'rRNA powstają z pojedynczego prekursora pre-rRNA, który rozcinają rybonukleazy.',
    'rRNA powstają z długiego prekursora pre-rRNA, który rozcinają rybonukleazy; u eukariontów z jednego pre-rRNA powstają 28S, 18S i 5,8S, a 5S rRNA syntetyzuje osobno polimeraza RNA III.')

# BCH-18
add('bchl-1210', 'przyspiesza rozpad mRNA i transport enzymu do mitochondrium.', 'przyspiesza rozpad mRNA i ogranicza transport enzymu do mitochondrium.')
add('bch-18-025', 'Zdanie I odwraca rolę hemu: niski poziom **hemu** pobudza syntezę ALAS1, a ołów hamuje dehydratazę ALA, nie syntazę ALA.',
    'Zdanie I odwraca rolę hemu: niski poziom **hemu** pobudza syntezę ALAS1; glukoza i ołów rzeczywiście hamują syntezę hemu (ołów blokuje dehydratazę ALA i ferrochelatazę).')
add('bchl-0984', 'Upośledzony wychwyt i sprzęganie bilirubiny z łagodną hiperbilirubinemią niesprzężoną → zespół Gilberta; ciężka → Crigler-Najjar typu I.',
    'Łagodna hiperbilirubinemia niesprzężona z upośledzonym wychwytem i sprzęganiem bilirubiny → zespół Gilberta; brak aktywności UGT i ciężki przebieg → Crigler-Najjar typu I.')
add('bchl-0984', 'Upośledzenie wychwytu i sprzęgania bilirubiny przez hepatocyty występuje w zespołach **Gilberta** i Criglera-Najjara, ale tylko pierwszy daje **nieznacznie** podwyższone stężenie bilirubiny.',
    'Obniżona aktywność UDP-glukuronozylotransferazy bilirubinowej występuje w zespołach **Gilberta** i Criglera-Najjara, ale tylko pierwszy, w którym bywa upośledzony także wychwyt bilirubiny, daje **nieznacznie** podwyższone stężenie bilirubiny.')
add('bchl-0984', 'Wychwyt i sprzęganie też są zaburzone, ale typ I ma najcięższy przebieg, a nie nieznacznie podwyższoną bilirubinę.',
    'Sprzęganie też jest zaburzone, ale typ I ma najcięższy przebieg, a nie nieznacznie podwyższoną bilirubinę.')
add('bchl-0624', 'jest nieodwracalnie hamowana przez ołów.', 'jest hamowana przez ołów.')
add('bchl-0408', 'Kusi reduktaza retinolowa, ale przemianę retinalu w retinol katalizuje dehydrogenaza zależna od **NAD⁺/NADH**.',
    'Reduktaza retinolowa należy do przemian witaminy A; klasycznym enzymem, dla którego NADPH jest obowiązkowym kosubstratem, jest tu **oksygenaza hemowa**.')
add('bchl-0408', 'Retinal pozostaje w równowadze z retinolem dzięki dehydrogenazie zależnej od NAD⁺/NADH, a nie od NADPH.',
    'Retinal i retinol przechodzą w siebie wzajemnie w reakcjach redoks witaminy A; pytanie wskazuje enzym rozpadu hemu, który bezwzględnie wymaga NADPH i O₂.')
add('bchl-0408', 'retinal i retinol przekształca dehydrogenaza zależna od NAD⁺/NADH', 'NADPH i O₂ są obowiązkowymi kosubstratami oksygenazy hemowej', 'b')

# BCH-16
add('bch-16-076', '; nerka i mózg tworzą niewielkie ilości mocznika, bez znaczenia detoksykacyjnego.',
    '; inne tkanki, np. nerka, mogą z cytruliny wytworzyć argininę, ale mocznika nie syntetyzują.')
add('bch-16-076', 'Niewielkie ilości mocznika powstające w nerce i mózgu nie obalają zdania o pełnym cyklu, bo nie ma tam kompletu jego enzymów.',
    'Nerka ma część enzymów cyklu i tworzy argininę z cytruliny, ale bez arginazy I nie zamyka cyklu, więc zdanie o wątrobie pozostaje prawdziwe.')
add('bch-16-076', '; nerka i mózg tworzą tylko niewielkie ilości mocznika z argininy, bez znaczenia detoksykacyjnego.',
    '; nerka tworzy z cytruliny argininę, ale mocznika nie syntetyzuje.')
add('bch-16-076', 'pełny cykl tylko w wątrobie; poza nią mocznik w niewielkich ilościach', 'pełny cykl i synteza mocznika tylko w wątrobie', 'b')
add('bch-16-093', 'Pierwszy etap rozpadu pierścieniowego aminokwasu katalizuje oksydaza współdziałająca z NAD⁺;',
    'Pierwszy etap rozpadu proliny katalizuje flawoproteinowa oksydaza (dehydrogenaza) prolinowa z FAD;')
add('bchl-0038', 'jej defekt to najczęstsza przyczyna albinizmu oczno-skórnego.', 'jej brak daje najcięższą postać, albinizm oczno-skórny typu 1.')
add('bchl-0915', 'jej szkielet daje tryptofan.', 'jej szkielet daje acetoacetylo-CoA.')
add('bchl-1177', 'Urobilinogen pochodzi z bilirubiny i barwi mocz na czerwonopomarańczowo.',
    'Urobilinogen pochodzi z bilirubiny i jest bezbarwny; mocz barwi na żółto produkt jego utlenienia, urobilina.')
add('bchl-0556', 'grupa formylowa służy do syntezy puryn i tyminy.', 'N¹⁰-formylo-THF dostarcza węgli do puryn, a N⁵,N¹⁰-metyleno-THF grupy metylowej tyminy.')
add('bchl-0493', 'a transaminacja GABA daje semialdehyd bursztynowy, nie glutaminian.',
    'a w transaminacji GABA jego szkielet przechodzi w semialdehyd bursztynowy; glutaminian powstaje wtedy z α-ketoglutaranu, akceptora grupy aminowej.')
add('bchl-0493', 'GABA ulega transaminacji, ale jej produktem jest semialdehyd bursztynowy; glutaminian to prekursor GABA, przekształcany przez dekarboksylację.',
    'GABA ulega transaminacji, ale jego szkielet przechodzi w semialdehyd bursztynowy, a nie w glutaminian; glutaminian to prekursor GABA, przekształcany przez dekarboksylację.')
add('bchl-0493', 'transaminacja GABA daje semialdehyd bursztynowy, nie glutaminian', 'szkielet GABA w transaminacji daje semialdehyd bursztynowy, nie glutaminian', 'b')
add('bchl-0777', '; do cytozolu trafia tylko substrat.', '; z cytozolu pochodzi tylko substrat, np. pirogronian.')

# BCH-12/14
add('bchl-0998', 'Większość cholesterolu (około 70%) jest syntetyzowana w organizmie, a z pożywienia pochodzi około 30%.',
    'Większość cholesterolu, nieco ponad połowa puli (ok. 700 mg/dobę), jest syntetyzowana w organizmie; resztę dostarcza pożywienie.')
add('bchl-0998', 'Około 70% cholesterolu powstaje w organizmie, a około 30% pochodzi z pożywienia.',
    'Nieco ponad połowa cholesterolu powstaje w organizmie, a resztę dostarcza pożywienie.')
add('bchl-1158', 'zawierające około 25–30% białka.', 'zawierające około 20% białka.')
add('bchl-1159', 'Około 25–30% białka mają LDL, bogate w cholesterol, a nie chylomikrony.',
    'Tak duży udział białka zbliża ten skład do LDL (ok. 20% białka), bogatych w cholesterol, a nie do chylomikronów.')
add('bchl-1513', 'LDL ma 25–30% białka, HDL 45–55%.', 'LDL ma ok. 20% białka, HDL 40–55%.')
add('bchl-1513', 'Tak wygląda skład LDL: cholesterol z estrami 40–70%, białko 25–30%.',
    'Tak w przybliżeniu wygląda skład LDL: cholesterol z estrami ok. 50%, białko ok. 20–25%.')

# BCH-02/15/11
add('bchl-0930', 'Insulina jest jedynym hormonem działającym przez receptor błonowy bez udziału **białka G**, dlatego nie aktywuje cyklaz.',
    'Receptor insuliny sam jest enzymem i działa bez udziału **białka G**, dlatego nie aktywuje cyklaz; bez białka G działają też m.in. receptory hormonu wzrostu i prolaktyny (kinaza JAK).')
add('bchl-0930', 'Insulina jako jedyny hormon działa przez receptor błonowy bez udziału białka G.',
    'Receptor insuliny ma własną aktywność kinazy tyrozynowej i działa bez udziału białka G.')
add('bchl-0726', 'nie jest koenzymem oksydoreduktaz ani składnikiem peroksydazy', 'nie jest koenzymem hydrolaz (klasa III) ani składnikiem peroksydazy')
add('bchl-0726', 'Zredukowany glutation sam unieczynnia H₂O₂ i chroni grupy tiolowe białek.',
    'Zredukowany glutation bezpośrednio redukuje reaktywne formy tlenu i chroni grupy tiolowe białek; H₂O₂ usuwa jako dawca wodoru dla peroksydazy glutationowej.')
add('bch-02-032', 'liczne fragmenty helisy α zastępują β-kartki', 'liczne fragmenty helisy α zostają zastąpione β-kartkami')
add('bch-02-036', 'brak wiązania wodorowego z resztą n+4', 'brak wiązania wodorowego z grupą C=O reszty n−4')
add('bchl-1431', 'β-Alanina powstaje w wyniku dekarboksylacji kwasu asparaginowego.',
    'β-Alanina powstaje u człowieka głównie w katabolizmie zasad pirymidynowych (cytozyny i uracylu).')
add('bchl-0997', 'ale enzym przenosi równoważniki redukcyjne na NAD⁺, nie odłącza wolnych H⁺.',
    'ale enzym przenosi równoważniki redukcyjne na NAD⁺ (powstaje NADH + H⁺), a synteza kwasów tłuszczowych zużywa NADPH, nie NADH.')

if __name__ == '__main__':
    import json, sys
    for i, o, n, s in E:
        assert "'" not in o + n and '"' not in o + n and '\\' not in o + n, (i, o)
    json.dump(E, open('/home/claude/audyt/edits.json', 'w'), ensure_ascii=False)
    print(len(E), 'edycji,', len({e[0] for e in E}), 'pytań')
