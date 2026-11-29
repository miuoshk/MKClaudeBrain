import json,re,sys
sys.path.insert(0,'.')
from tkanki import tissues
SV='/home/claude/mapa/svg/'
A=json.load(open('/home/claude/atlas/py/d_final.json'))
CEL={c['id']:c for c in A['cele']}; LEK={l['id']:l for l in A['leki']}
TK=json.load(open('tkanki.json')) if __import__('os').path.exists('tkanki.json') else tissues()
ATTR='Ilustracja bazowa: <a href="https://smart.servier.com" target="_blank" rel="noopener">Servier Medical Art</a> (Servier), licencja <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>. Zmiany: wycięcie, kompozycja, warstwy interaktywne i podpisy.'
NODES=[
 dict(id='cialo',poziom=1,rodzice=[],tytul='Człowiek',krotko='Człowiek',svg='cialo.svg',
      intro=dict(h='Gdzie w ciele działa lek?',p='Kliknij narząd, żeby zobaczyć cele molekularne i leki, które w nie trafiają. Narządy ze strzałką › mają kolejny poziom: przekrój narządu, a potem komórkę lub synapsę.',lancuch='Ciało → narząd → tkanka lub komórka → cel molekularny (receptor, enzym, kanał, transporter) → lek. Ten sam cel w kilku narządach = działanie lecznicze w jednym i niepożądane w drugim.'),
      quiz='W którym narządzie działa {lek}?'),
 dict(id='serce',poziom=2,rodzice=['cialo'],tytul='Serce · układ przewodzący',krotko='Serce',svg='serce.svg',
      intro=dict(h='Rozrusznik, przewodzenie, skurcz',p='Kliknij węzeł SA, węzeł AV, pęczek Hisa albo mięsień. Każdy obszar zbiera kilka celów z atlasu: kanały, receptory i pompę.',lancuch='Węzeł SA (prąd If, HCN) nadaje rytm → węzeł AV (kanały Ca²⁺ typu L) opóźnia przewodzenie → pęczek Hisa i włókna Purkinjego (szybki Na⁺) → kardiomiocyty: Ca²⁺ wyzwala skurcz, K⁺ repolaryzuje. Leki przeciwarytmiczne celują w kolejne ogniwa.'),
      quiz='Gdzie w sercu działa {lek}?'),
 dict(id='nefron',poziom=2,rodzice=['cialo'],tytul='Nerka · nefron',krotko='Nefron',svg='nefron.svg',
      intro=dict(h='Gdzie działają leki moczopędne?',p='Kliknij odcinek nefronu, żeby zobaczyć jego transportery i leki.',lancuch='Im wcześniej w nefronie lek blokuje wchłanianie Na⁺, tym więcej sodu dociera dalej, ale późniejsze odcinki część odzyskują. Pętlowe (NKCC2) działają najsilniej, tiazydy (NCC) słabiej, oszczędzające potas (ENaC, MR) najsłabiej, ale chronią K⁺.'),
      quiz='W którym odcinku nefronu działa {lek}?'),
 dict(id='jama-ustna',poziom=2,rodzice=['cialo'],tytul='Jama ustna',krotko='Jama ustna',svg='jama-ustna.svg',
      intro=dict(h='Leki oczami stomatologa',p='Kliknij strukturę jamy ustnej. Zęby otwierają przekrój zęba z tkankami.',lancuch='Śluzówka: suchość (działanie antycholinergiczne) → próchnica i kandydoza. Dziąsła: polekowy przerost. Wargi: opryszczka (HSV). Język: zaburzenia smaku. Ślinianki dojdą w kolejnej partii.'),
      quiz='Gdzie w jamie ustnej widać działanie lub skutek uboczny: {lek}?'),
 dict(id='zab',poziom=3,rodzice=['jama-ustna'],tytul='Ząb w przekroju',krotko='Ząb',svg='zab.svg',
      intro=dict(h='Tkanki zęba i leki',p='Kliknij tkankę zęba, żeby zobaczyć leki, które ją zmieniają, i co z tego wynika przy fotelu.',lancuch='Szkliwo: fluor. Zębina: tetracykliny (przebarwienia). Miazga i nerw: znieczulenie miejscowe (NaV). Dziąsło i ozębna: polekowy przerost. Kość wyrostka: MRONJ. Naczynia: krwawienie po ekstrakcji.'),
      quiz='Gdzie w zębie działa lub szkodzi {lek}?'),
 dict(id='synapsa-adrenergiczna',poziom=3,rodzice=['sciana-naczynia','serce'],tytul='Synapsa adrenergiczna',krotko='Synapsa adrenergiczna',svg='synapsa-adrenergiczna.svg',
      intro=dict(h='Gdzie celują leki układu współczulnego?',p='Kliknij element synapsy: enzym, transporter albo receptor. Zobaczysz leki, które w niego trafiają.',lancuch='Synteza (tyrozyna → DOPA → dopamina → NA) → pęcherzyk (VMAT2) → uwalnianie → receptory α i β → koniec działania: wychwyt (NET) i rozkład (MAO, COMT).'),
      quiz='Gdzie w synapsie działa {lek}?'),
 dict(id='patogeny',poziom=2,rodzice=['cialo'],tytul='Drobnoustroje i pasożyty',krotko='Patogeny',svg='patogeny.svg',
      intro=dict(h='W co celują leki przeciwdrobnoustrojowe?',p='Kliknij drobnoustrój. Bakteria i HIV ze strzałką › mają przekrój ze strukturami, w które trafiają leki.',lancuch='Toksyczność wybiórcza: lek trafia w strukturę, której człowiek nie ma (ściana peptydoglikanowa, rybosom 70S, ergosterol, odwrotna transkryptaza) albo która jest wyraźnie inna (DHFR bakterii, β-tubulina robaków). Im bardziej cel podobny do ludzkiego, tym więcej działań niepożądanych.'),
      quiz='Na jaki drobnoustrój działa {lek}?'),
 dict(id='bakteria',poziom=3,rodzice=['patogeny'],tytul='Bakteria w przekroju',krotko='Bakteria',svg='bakteria.svg',
      intro=dict(h='Gdzie trafiają antybiotyki?',p='Kliknij strukturę bakterii: ścianę, błonę, cytoplazmę, rybosomy albo nukleoid.',lancuch='Ściana (β-laktamy, glikopeptydy) → błona (polimyksyny, daptomycyna) → cytoplazma: foliany (sulfonamidy + trimetoprim) → rybosom 30S (aminoglikozydy, tetracykliny) i 50S (makrolidy, linkozamidy, linezolid) → DNA: gyraza i topoizomeraza IV (fluorochinolony), polimeraza RNA (ryfampicyna).'),
      quiz='W którą strukturę bakterii trafia {lek}?'),
 dict(id='hiv',poziom=3,rodzice=['patogeny'],tytul='Wirion HIV',krotko='HIV',svg='hiv.svg',
      intro=dict(h='Cykl HIV i leki',p='Kliknij element wirionu, żeby zobaczyć leki blokujące ten etap.',lancuch='Przyłączenie (gp120 → CD4 + CCR5: marawirok) → fuzja (gp41: enfuwirtyd) → odwrotna transkrypcja (NRTI, NNRTI) → integracja (INSTI) → dojrzewanie (inhibitory proteazy) i kapsyd (lenakapawir).'),
      quiz='Który etap cyklu HIV blokuje {lek}?'),
 dict(id='mozg',poziom=2,rodzice=['cialo'],tytul='Mózg · przekroje',krotko='Mózg',svg='mozg.svg',
      intro=dict(h='Gdzie w OUN działa lek?',p='Lewy obraz: przekrój strzałkowy (kora, podwzgórze, przysadka, pień i rdzeń). Prawy: przekrój czołowy (jądra podstawy, wzgórze, hipokamp). Obszary ze strzałką › otwierają synapsę.',lancuch='Ten sam receptor w różnych miejscach daje różne efekty: D₂ w prążkowiu (objawy pozapiramidowe), w układzie mezolimbicznym (działanie przeciwpsychotyczne), w przysadce (hiperprolaktynemia) i w strefie chemowrażliwej (działanie przeciwwymiotne).'),
      quiz='W której części mózgu działa {lek}?'),
 dict(id='synapsa-dopaminergiczna',poziom=3,rodzice=['mozg'],tytul='Synapsa dopaminergiczna',krotko='Synapsa DA',svg='synapsa-dopaminergiczna.svg',
      intro=dict(h='Choroba Parkinsona, psychozy, ADHD',p='Kliknij enzym, transporter albo receptor synapsy dopaminergicznej.',lancuch='Tyrozyna → L-DOPA (hydroksylaza tyrozyny) → dopamina (dekarboksylaza DOPA) → pęcherzyk (VMAT2) → receptory D₁ i D₂ → koniec działania: wychwyt (DAT), rozkład (MAO-B, COMT). Parkinson: dodajemy DA (lewodopa + karbidopa) lub hamujemy jej rozkład. Psychoza: blokujemy D₂.'),
      quiz='Gdzie w synapsie dopaminergicznej działa {lek}?'),
 dict(id='synapsa-serotoninergiczna',poziom=3,rodzice=['mozg'],tytul='Synapsa serotoninergiczna',krotko='Synapsa 5-HT',svg='synapsa-serotoninergiczna.svg',
      intro=dict(h='Depresja, lęk, wymioty',p='Kliknij element synapsy serotoninergicznej.',lancuch='Tryptofan → 5-HTP (hydroksylaza tryptofanu) → serotonina (AADC) → pęcherzyk (VMAT2) → receptory 5-HT (5-HT₃ to kanał jonowy, reszta to GPCR) → koniec działania: wychwyt (SERT, cel SSRI) i rozkład (MAO-A). SSRI + IMAO = ryzyko zespołu serotoninowego.'),
      quiz='Gdzie w synapsie serotoninergicznej działa {lek}?'),
 dict(id='synapsa-gaba',poziom=3,rodzice=['mozg'],tytul='Synapsa GABA-ergiczna',krotko='Synapsa GABA',svg='synapsa-gaba.svg',
      intro=dict(h='Padaczka, lęk, sen, znieczulenie',p='Kliknij kanał, transporter, enzym albo receptor. Tu są też cele leków przeciwpadaczkowych na zakończeniu presynaptycznym.',lancuch='Glutaminian → GABA (GAD) → pęcherzyk (SV2A: lewetyracetam) → receptor GABA-A (kanał Cl⁻: benzodiazepiny ↑częstość, barbiturany ↑czas otwarcia) i GABA-B (baklofen) → koniec: wychwyt (GAT-1: tiagabina), rozkład (transaminaza GABA: wigabatryna). Presynaptycznie hamujemy pobudzenie: kanał Na⁺ i Ca²⁺ (α₂δ).'),
      quiz='Gdzie w synapsie GABA-ergicznej działa {lek}?'),
 dict(id='zoladek',poziom=2,rodzice=['cialo'],tytul='Żołądek · błona śluzowa i komórki gruczołów',krotko='Żołądek',svg='zoladek.svg',
      intro=dict(h='Kwas solny i ochrona śluzówki',p='Od lewej: dół żołądkowy z nabłonkiem, komórka główna, komórka okładzinowa i komórka śluzowa. Kliknij komórkę albo jej część.',lancuch='Histamina (H₂), acetylocholina (M₃) i gastryna pobudzają komórkę okładzinową → pompa protonowa wydziela H⁺ do kanalików → HCl. Prostaglandyny (EP₃) hamują wydzielanie i pobudzają śluz i HCO₃⁻. IPP blokują ostatni etap, więc działają najsilniej; NLPZ hamują COX-1 → mniej prostaglandyn → wrzody.'),
      quiz='Gdzie w błonie śluzowej żołądka działa {lek}?'),
 dict(id='jelito',poziom=2,rodzice=['cialo'],tytul='Jelito · kosmki i perystaltyka',krotko='Jelito',svg='jelito.svg',
      intro=dict(h='Wchłanianie, zapalenie, motoryka',p='Kosmki jelitowe: światło, rąbek szczoteczkowy, enterocyt i blaszka właściwa. Po prawej odcinek jelita w skurczu perystaltycznym.',lancuch='Lek w świetle (osmotyczne, wiążące, orlistat) → rąbek szczoteczkowy (α-glukozydaza, NPC1L1) → enterocyt (CYP3A4 i P-gp: pierwsze przejście) → blaszka właściwa (zapalenie w NChZJ) → mięśniówka i sploty (M₃, μ, 5-HT₄: zaparcia i biegunki).'),
      quiz='Gdzie w jelicie działa {lek}?'),
 dict(id='watroba',poziom=2,rodzice=['cialo'],tytul='Wątroba · zrazik',krotko='Wątroba',svg='watroba.svg',
      intro=dict(h='Metabolizm i pierwsze przejście',p='Zrazik wątrobowy: płytki hepatocytów, zatoki z krwią z żyły wrotnej i drogi żółciowe. Hepatocyty › otwierają komórkę.',lancuch='Krew z jelit (żyła wrotna) → zatoki → hepatocyt: faza I (CYP450) i faza II (UGT, glutation) → metabolity do żółci lub krwi. Induktory CYP (ryfampicyna, karbamazepina) przyspieszają ten proces, inhibitory (klarytromycyna, azole) go zwalniają: stąd interakcje.'),
      quiz='Gdzie w wątrobie działa {lek}?'),
 dict(id='hepatocyt',poziom=3,rodzice=['watroba'],tytul='Hepatocyt',krotko='Hepatocyt',svg='hepatocyt.svg',
      intro=dict(h='Co robi hepatocyt z lekami i lipidami?',p='Kliknij organellę: błonę, jądro, siateczkę gładką lub szorstką, mitochondria albo cytoplazmę.',lancuch='Siateczka gładka: CYP450, UGT i reduktaza HMG-CoA (statyny). Siateczka szorstka: synteza czynników II, VII, IX, X (VKORC1: warfaryna) i apoB. Jądro: PPAR-α (fibraty). Cytoplazma: glutation wiąże NAPQI z paracetamolu (antidotum: acetylocysteina). Błona: receptor insulinowy, PCSK9 i receptor LDL.'),
      quiz='Gdzie w hepatocycie działa {lek}?'),
 dict(id='krzepniecie',poziom=2,rodzice=['cialo'],tytul='Krew · krzepnięcie',krotko='Krzepnięcie',svg='krzepniecie.svg',
      intro=dict(h='Płytki, kaskada, fibrynoliza',p='Uszkodzone naczynie z czopem: płytki krwi, skrzep z włóknika, erytrocyty i ściana naczynia.',lancuch='Uszkodzenie ściany → adhezja płytek (vWF) → aktywacja: TXA₂ (COX-1: ASA), ADP (P2Y₁₂: klopidogrel), trombina (PAR-1) → agregacja (GP IIb/IIIa) → kaskada: Xa → trombina → włóknik (heparyny przez antytrombinę, NOAC bezpośrednio) → fibrynoliza: plazminogen → plazmina (alteplaza; kwas traneksamowy ją hamuje).'),
      quiz='Gdzie w hemostazie działa {lek}?'),
 dict(id='sciana-naczynia',poziom=2,rodzice=['cialo'],tytul='Naczynie · warstwy ściany',krotko='Ściana naczynia',svg='sciana-naczynia.svg',
      intro=dict(h='Skurcz i rozkurcz naczyń',p='Warstwy tętnicy rozsunięte od góry: śródbłonek, błona wewnętrzna z blaszką sprężystą, mięśnie gładkie, przydanka z nerwami.',lancuch='Śródbłonek wytwarza NO (bradykinina, ACh) → sGC w mięśniu gładkim → cGMP → rozkurcz (azotany, PDE5). Skurcz: Ca²⁺ przez kanały L (blokery kanału Ca), angiotensyna II (AT₁; ACE w śródbłonku), endotelina (ETA), NA z nerwów przydanki (α₁).'),
      quiz='Gdzie w ścianie naczynia działa {lek}?'),
 dict(id='pluca',poziom=2,rodzice=['cialo'],tytul='Płuca · oskrzele i pęcherzyki',krotko='Płuca',svg='pluca.svg',
      intro=dict(h='Astma, POChP, nadciśnienie płucne',p='Od lewej: zdrowe oskrzele, oskrzele w zapaleniu, oskrzelik z pęcherzykami i naczyniami.',lancuch='Skurcz oskrzela: M₃ (ACh), leukotrieny (CysLT₁) → rozkurcz: β₂-mimetyki, cholinolityki, PDE. Zapalenie: GKS, przeciwciała anty-IgE i anty-IL-5. Pęcherzyki: surfaktant, włóknienie (pirfenidon, nintedanib). Naczynia płucne: endotelina, prostacyklina, NO/PDE5.'),
      quiz='Gdzie w płucach działa {lek}?'),
 dict(id='trzustka',poziom=2,rodzice=['cialo'],tytul='Trzustka · wyspa Langerhansa',krotko='Trzustka',svg='trzustka.svg',
      intro=dict(h='Insulina i leki przeciwcukrzycowe',p='Środek: wyspa Langerhansa z komórkami β i naczyniami. Dookoła: pęcherzyki części zewnątrzwydzielniczej.',lancuch='Glukoza → ATP w komórce β → zamknięcie kanału K-ATP → depolaryzacja → Ca²⁺ → wydzielanie insuliny. Pochodne sulfonylomocznika i glinidy zamykają K-ATP bez glukozy (ryzyko hipoglikemii). GLP-1 wzmacnia wydzielanie zależne od glukozy; DPP-4 rozkłada GLP-1, więc gliptyny przedłużają jego działanie.'),
      quiz='Gdzie w trzustce działa {lek}?'),
 dict(id='plytka-nm',poziom=2,rodzice=['cialo'],tytul='Płytka nerwowo-mięśniowa',krotko='Płytka n-m',svg='plytka-nm.svg',
      intro=dict(h='Zwiotczenie i odwrócenie blokady',p='Zakończenie nerwu ruchowego z pęcherzykami ACh, szczelina i włókno mięśniowe z fałdami błony.',lancuch='Impuls → Ca²⁺ → egzocytoza ACh (SNAP-25, synaptobrewina: toksyna botulinowa) → receptor Nm → depolaryzacja → RyR1 → Ca²⁺ → skurcz. AChE rozkłada ACh: neostygmina ją hamuje i odwraca blok niedepolaryzujący; sugammadeks wiąże rokuronium. Dantrolen blokuje RyR1 (hipertermia złośliwa).'),
      quiz='Gdzie w płytce nerwowo-mięśniowej działa {lek}?'),
 dict(id='skora',poziom=2,rodzice=['cialo'],tytul='Skóra',krotko='Skóra',svg='skora.svg',
      intro=dict(h='Leki skórne i świąd',p='Przekrój skóry: naskórek, skóra właściwa z mastocytem, naczynia i tkanka podskórna.',lancuch='Naskórek: retinoidy (RAR), analogi wit. D (łuszczyca), antyseptyki. Skóra właściwa: GKS miejscowe, leki biologiczne (IL-23, IL-4/13). Mastocyt: histamina → H₁ (pokrzywka, świąd) → leki przeciwhistaminowe. Tkanka podskórna: miejsce wstrzyknięć insuliny; adipocyty (PPAR-γ).'),
      quiz='Gdzie w skórze działa {lek}?'),
 dict(id='odpornosc',poziom=2,rodzice=['cialo'],tytul='Układ odpornościowy · komórki',krotko='Odporność',svg='odpornosc.svg',
      intro=dict(h='Immunosupresja i leki biologiczne',p='Komórki: macierzysta szpiku, neutrofil, makrofag, limfocyty T i B, komórka dendrytyczna.',lancuch='Komórka dendrytyczna prezentuje antygen (CD80/86: abatacept) → limfocyt T: kalcyneuryna (cyklosporyna, takrolimus) → IL-2 → mTOR (syrolimus) → proliferacja (MMF, azatiopryna, metotreksat) → makrofagi: TNF-α, IL-1, IL-6 (leki biologiczne) → limfocyt B: przeciwciała (CD20: rytuksymab).'),
      quiz='Na którą komórkę odpornościową działa {lek}?'),
 dict(id='oko',poziom=2,rodzice=['cialo'],tytul='Oko',krotko='Oko',svg='oko.svg',
      intro=dict(h='Źrenica i jaskra',p='Po lewej: gałka oczna z siatkówką. Po prawej: odcinek przedni (tęczówka, ciało rzęskowe, przepływ cieczy wodnistej).',lancuch='Ciało rzęskowe wytwarza ciecz (β-blokery, α₂, inhibitory anhydrazy węglanowej zmniejszają produkcję) → ciecz płynie przez źrenicę → odpływ kątem przesączania (pilokarpina) i drogą naczyniówkowo-twardówkową (latanoprost). Tęczówka: M₃ zwęża, α₁ rozszerza źrenicę.'),
      quiz='Gdzie w oku działa {lek}?'),
 dict(id='kosc',poziom=2,rodzice=['cialo'],tytul='Kość i staw',krotko='Kość i staw',svg='kosc.svg',
      intro=dict(h='Osteoporoza, RZS, dna',p='Po lewej staw zdrowy: kość, chrząstka, jama stawowa. Po prawej staw w reumatoidalnym zapaleniu stawów.',lancuch='Osteoklast resorbuje kość (RANKL: denozumab; bisfosfoniany wiążą hydroksyapatyt i hamują syntazę FPP) → osteoblast odbudowuje (PTH: teryparatyd, sklerostyna: romosozumab). Dla stomatologa: MRONJ po bisfosfonianach i denozumabie. RZS: metotreksat, anty-TNF, JAK. Dna: kolchicyna, allopurynol.'),
      quiz='Gdzie w kości lub stawie działa {lek}?'),
 dict(id='nadnercza',poziom=2,rodzice=['cialo'],tytul='Nadnercze · warstwy kory i rdzeń',krotko='Nadnercza',svg='nadnercza.svg',
      intro=dict(h='Steroidy i katecholaminy',p='Przekrój nadnercza od torebki: warstwa kłębkowata, pasmowata, siatkowata i rdzeń.',lancuch='Cholesterol → pregnenolon (CYP11A1: aminoglutetymid) → kłębkowata: aldosteron (CYP11B2) · pasmowata: kortyzol (CYP11B1: metyrapon, osilodrostat; ACTH przez MC2R) · siatkowata: androgeny (CYP17: abirateron, ketokonazol) → rdzeń: adrenalina i noradrenalina (hydroksylaza tyrozyny: metyrozyna).'),
      quiz='Gdzie w nadnerczu działa {lek}?'),
 dict(id='uklad-rozrodczy',poziom=2,rodzice=['cialo'],tytul='Układ rozrodczy i pierś',krotko='Układ rozrodczy',svg='uklad-rozrodczy.svg',
      intro=dict(h='Hormony płciowe i ich blokery',p='Od lewej: macica z jajnikami, pierś w przekroju, układ moczowo-płciowy mężczyzny (prostata, jądro).',lancuch='Jajnik: aromataza zamienia androgeny w estrogeny (inhibitory aromatazy: anastrozol, letrozol, eksemestan) → ER w piersi (tamoksyfen, fulwestrant) i endometrium → PR (progestageny; uliprystal, mifepryston). Prostata: testosteron → DHT (5α-reduktaza: finasteryd) → AR (bikalutamid); α₁A (tamsulozyna) rozluźnia mięśniówkę.'),
      quiz='Gdzie w układzie rozrodczym działa {lek}?'),
 dict(id='tarczyca',poziom=2,rodzice=['cialo'],tytul='Tarczyca i przytarczyce',krotko='Tarczyca',svg='tarczyca.svg',
      intro=dict(h='Nadczynność i niedoczynność tarczycy',p='Tarczyca od tyłu z czterema przytarczycami.',lancuch='Jodek wchodzi przez NIS (nadchloran blokuje) → tyreoperoksydaza utlenia jod i wbudowuje go w tyreoglobulinę (tiamazol, propylotiouracyl) → T₄ → obwodowo dejodynaza → T₃ (PTU hamuje także dejodynazę). Duża dawka jodu hamuje uwalnianie hormonów (efekt Wolffa-Chaikoffa). Przytarczyce: CaSR (cynakalcet) → ↓ PTH.'),
      quiz='Gdzie w tarczycy działa {lek}?'),
 dict(id='slinianki',poziom=3,rodzice=['jama-ustna'],tytul='Ślinianki',krotko='Ślinianki',svg='slinianki.svg',
      intro=dict(h='Ślina i suchość jamy ustnej',p='Ślinianka przyuszna, podżuchwowa i podjęzykowa.',lancuch='Przywspółczulne włókna → ACh → receptor M₃ → wydzielanie śliny. Agoniści (pilokarpina) zwiększają wydzielanie w zespole Sjögrena i po radioterapii. Leki o działaniu cholinolitycznym (TLPD, neuroleptyki, przeciwhistaminowe I generacji, spazmolityki) wywołują suchość → próchnica, kandydoza, problemy z protezą. Toksyna botulinowa zmniejsza ślinotok.'),
      quiz='Jak {lek} wpływa na ślinianki?'),
]
def hsmeta(nid,svg):
    out=[];k=0
    def fix(m):
        nonlocal k
        g=m.group(0)
        if ' id="' not in g: g=g.replace('<g ',f'<g id="{nid}-hs-{k}" ',1)
        k+=1; return g
    svg=re.sub(r'<g class="hs[^"]*"[^>]*>',fix,svg)
    for g in re.findall(r'<g [^>]*class="hs[^"]*"[^>]*>|<g class="hs[^"]*"[^>]*>',svg):
        a=lambda n:(re.search(n+r'="([^"]*)"',g) or [None,None])[1]
        out.append(dict(id=a('id'),n=a('data-nazwa'),c=(a('data-cel') or '').split(),t=a('data-typ'),o=a('data-otworz'),org=a('data-org')))
    return svg,out
for N in NODES:
    s=open(SV+N['svg']).read()
    s,N['hs']=hsmeta(N['id'],s); N['_svg']=s
    N['atrybucja']=ATTR if 'data-baza="servier"' in s else 'Ilustracja własna (schemat ZENIT).'
# dane celów
need=set()
for N in NODES:
    for h in N['hs']: need|=set(h['c'])
D={}
drugs_of={}
for l in A['leki']:
    for x in l['cele']: drugs_of.setdefault(x['cel'],[]).append((l['id'],x['dzialanie']))
for c in sorted(need):
    if c.startswith('tk-'):
        t=TK.get(c); D[c]={'n':t['n'],'e':t['e'],'tk':1,'d':[[i,''] for i in t['leki'] if i in LEK]} if t else None
    elif '@' in c:
        base,f=c.split('@');t=CEL.get(base)
        OBW={'feksofenadyna','cetyryzyna','lewocetyryzyna','loratadyna','desloratadyna','bilastyna','rupatadyna','lewokabastyna','azelastyna','olopatadyna','ketotifen','epinastyna',
             'ipratropium','tiotropium','glikopironium','rewefenacyna','aklidynium','umeklidynium','trospium','butylobromek-hioscyny','oksytropium',
             'loperamid','metylnaltrekson','naloksegol','alwimopan','eluksadolina',
             'neostygmina','pirydostygmina','edrofonium','ambenonium','itopryd','pralidoksym','obidoksym','distygmina'}
        FL={'antyarytmiczne':lambda l,a:re.search(r'arytm|rytmu',l['grupa']+' '+' '.join(l['wskazania']),re.I),
            'osrodkowe':lambda l,a:re.search(r'padacz|neuroprotek|przeciwspast',l['grupa'],re.I),
            'oun':lambda l,a:l['id'] not in OBW,
            'agonisci':lambda l,a:'agonist' in (a or ''),
            'antyhistaminowe':lambda l,a:re.search(r'H₁|antyhistamin',l['grupa']) and l['id']!='betahistyna'}
        FN={'antyarytmiczne':'leki przeciwarytmiczne','osrodkowe':'leki przeciwpadaczkowe i inne ośrodkowe','oun':'działanie w OUN','agonisci':'agoniści','antyhistaminowe':'leki przeciwhistaminowe'}
        if f not in FL:  # @a+b = tylko te leki; @-a+b = bez tych leków (filtr tkankowy, bez dopisku w nazwie)
            ids=f.lstrip('-').split('+'); miss=[i for i in ids if i not in LEK]
            if miss: print('UWAGA filtr: brak leków',c,miss)
            FL[f]=(lambda l,a,ids=ids:l['id'] not in ids) if f.startswith('-') else (lambda l,a,ids=ids:l['id'] in ids); FN[f]=''
        D[c]={'n':t['nazwa']+(f' ({FN[f]})' if FN[f] else ''),'e':t.get('efekt',''),'l':t.get('lokalizacja',''),'d':[[i,a] for i,a in drugs_of.get(base,[]) if FL[f](LEK[i],a)]} if t else None
    else:
        t=CEL.get(c)
        D[c]={'n':t['nazwa'],'e':t.get('efekt',''),'l':t.get('lokalizacja',''),'d':[[i,a] for i,a in drugs_of.get(c,[])]} if t else None
D={k:v for k,v in D.items() if v is not None}
for v in D.values():
    m={}
    for i,a in v['d']:
        if i in m:
            if a and a not in m[i].split(' / '): m[i]=(m[i]+' / '+a).strip(' /')
        else: m[i]=a
    v['d']=[[i,a] for i,a in m.items()]
    v['d'].sort(key=lambda x:(not LEK[x[0]]['B'],LEK[x[0]]['nazwa']))
used={i for v in D.values() for i,_ in v['d']}
LK={i:{'n':LEK[i]['nazwa'],'g':LEK[i]['grupa'],'m':LEK[i]['mechanizm'],'B':1 if LEK[i]['B'] else 0,'c':[x['cel'] for x in LEK[i]['cele']]} for i in sorted(used)}
# statystyki pokrycia całego atlasu (do Studio)
allB=[l['id'] for l in A['leki'] if l['B'] and l['cele']]
pinned=set(c for c in need if not c.startswith('tk-'))
tkdrugs={i for k,v in D.items() if v.get('tk') for i,_ in v['d']}
COV={'cele_atlas':len(A['cele']),'cele_przypiete':len(pinned & set(CEL)),'B_wszystkie':len(allB),
     'B_osiagalne':len([i for i in allB if any(x['cel'] in pinned for x in LEK[i]['cele']) or i in tkdrugs]),
     'B_bez_miejsca':sorted([(c, CEL[c]['nazwa'], len([i for i,_ in drugs_of.get(c,[]) if LEK[i]['B']])) for c in CEL if c not in pinned],key=lambda x:-x[2])[:60]}
COV['B_bez_miejsca']=[x for x in COV['B_bez_miejsca'] if x[2]>0]
deep=set(c for N in NODES if N['poziom']>1 for h in N['hs'] for c in h['c'])
COV['B_glebiej']=len([i for i in allB if any(i in [x for x,_ in D.get(c,{'d':[]})['d']] for c in deep)])
mapa={'wersja':'1.1','wezly':[{k:v for k,v in N.items() if not k.startswith('_') and k!='hs'}|{'svg':'svg/'+N['svg']} for N in NODES],'tkanki':TK}
json.dump(mapa,open('/home/claude/mapa/mapa.json','w'),ensure_ascii=False,indent=1)
dump=lambda o:json.dumps(o,ensure_ascii=False,separators=(',',':')).replace('</','<\\/')
NJ=[{k:v for k,v in N.items() if k not in ('_svg',)} for N in NODES]
SVGS={N['id']:N['_svg'] for N in NODES}
t=open('mapa_template.html').read(); js=open('mapa.js').read()
for N in NJ: N['svg']='svg/'+N['svg']
base=t.replace('__DATA__',dump(D)).replace('__LEK__',dump(LK)).replace('__NODES__',dump(NJ)).replace('__COV__',dump(COV)).replace('__JS__',js)
html=base.replace('__SVGS__',dump(SVGS))          # offline: jeden plik z osadzonymi SVG
open('/home/claude/mapa/mapa_ciala_offline.html','w').write(html)
online=base.replace('__SVGS__','{}')               # online (artefakt): SVG ładowane leniwie z svg/
import os; os.makedirs('/home/claude/mapa/web/svg',exist_ok=True)
for N in NODES: open('/home/claude/mapa/web/svg/'+N['svg'],'w').write(N['_svg'])
open('/home/claude/mapa/web/mapa_ciala.html','w').write(online)
print('online',len(online),'offline',len(html))
print(len(html),'cele',len([k for k in D if not k.startswith('tk-')]),'tkanki',len([k for k in D if k.startswith('tk-')]),'leki',len(LK),COV['B_osiagalne'],'/',COV['B_wszystkie'])
# ---- eksport dla aplikacji (Cursor): content/farmakologia/mapa/ ----
import os, shutil
EXD='/home/claude/mapa/export/farmakologia/mapa'
os.makedirs(EXD+'/svg',exist_ok=True)
virt={k:{'nazwa':v['n'],'cel_bazowy':k.split('@')[0],'filtr':k.split('@')[1],'leki':[{'lek':i,'dzialanie':a} for i,a in v['d']]} for k,v in D.items() if '@' in k}
tk={k:{'nazwa':v['n'],'opis':v['e'],'leki':[i for i,_ in v['d']]} for k,v in D.items() if v.get('tk')}
wezly=[]
for i,N in enumerate(NODES):
    wezly.append({'id':N['id'],'poziom':N['poziom'],'rodzice':N['rodzice'],'tytul':N['tytul'],'krotko':N['krotko'],'svg':'svg/'+N['svg'],
                  'atrybucja':'servier' if 'data-baza="servier"' in N['_svg'] else 'wlasna','intro':N['intro'],'quiz':N['quiz'],'kolejnosc':i+1,
                  'hotspoty':[{'id':h['id'],'nazwa':h['n'],'cele':h['c'],'typ':h['t'],'otworz':h['o']} for h in N['hs']]})
    open(EXD+'/svg/'+N['svg'],'w').write(N['_svg'])
json.dump({'wersja':'1.2','atrybucja':'Servier Medical Art (Servier), CC BY 4.0, https://smart.servier.com. Zmiany: wycięcie, kompozycja, warstwy interaktywne i podpisy.',
           'wezly':wezly,'cele_wirtualne':virt,'tkanki':tk,'pokrycie':{k:v for k,v in COV.items() if k!='B_bez_miejsca'}},
          open(EXD+'/mapa.json','w'),ensure_ascii=False,indent=1)
