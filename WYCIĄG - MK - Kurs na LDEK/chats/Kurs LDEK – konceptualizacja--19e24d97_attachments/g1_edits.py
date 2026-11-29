import sys
from pathlib import Path

D = Path("/mnt/user-data/outputs/koncept/hasla")
E = {}

# ---------------------------------------------------------------- zdrowe
E["per-zdrowe-przyzebie.md"] = [
('strony: "53, 56–58, 64"', 'strony: "53"'),
('Definicja kliniczna jest węższa. Pyta tylko o zapalenie, więc da się ją sprawdzić sondą przy fotelu.',
 'Definicja kliniczna ma jedno kryterium: brak stanu zapalnego.'),
('''## Zdrowe, lecz zredukowane (s. 64)

- Przyzębie po przebytej chorobie może być zdrowe mimo utraty tkanek.
- Algorytm EFP: utrata przyczepu, brak kieszonek powyżej 4 mm i BoP poniżej 10% dają rozpoznanie „zdrowe, lecz zredukowane przyzębie".
- Podręcznik odróżnia je od „pierwotnie zdrowego przyzębia", czyli takiego, które nie przeszło destrukcji.''',
'''## Zdrowe, lecz zredukowane (s. 62, 64)

- Po utracie tkanek podporowych pozostające struktury przyzębia mogą nadal być zdrowe (s. 57).
- Algorytm 2: stwierdzona utrata kości lub przyczepu klinicznego (CAL), brak kieszonek przekraczających 4 mm i BoP poniżej 10% dają rozpoznanie „zdrowe, lecz zredukowane przyzębie". Opis algorytmu zaczyna się na s. 62, rozpoznanie pada na s. 64.
- Osobno podręcznik używa określenia „pierwotnie zdrowe przyzębie" (s. 57, 58). Nie definiuje go.'''),
('''> - Definicję, którą podręcznik przypisuje WHO, sformułował konsensus klasyfikacji 2017 (grupa robocza 1). Punktem wyjścia była definicja zdrowia WHO z 1948 r.: pełny dobrostan fizyczny, psychiczny i społeczny, a nie sam brak choroby.
> - W wersji konsensusu zdrowie przyzębia to stan wolny od zapalnej choroby przyzębia, który pozwala normalnie funkcjonować i unikać fizycznych lub psychicznych następstw choroby obecnej albo przebytej.
> - Przymiotniki „fizyczne i psychiczne" opisują więc w oryginale następstwa choroby. Tak czytaj podręcznikowe „brak objawów klinicznych przebytej choroby (fizycznych i psychicznych)".''',
'''> - WHO zdefiniowała zdrowie ogólnie: stan pełnego dobrostanu fizycznego, psychicznego i społecznego, a nie wyłącznie brak choroby lub niedomagania. Definicja pochodzi z preambuły Konstytucji WHO, przyjętej w 1946 r. i obowiązującej od 1948 r.
> - Definicję zdrowia przyzębia wyprowadził z niej raport konsensusu klasyfikacji 2017 (grupa robocza 1): stan wolny od zapalnej choroby przyzębia, który pozwala normalnie funkcjonować i uniknąć następstw (psychicznych lub fizycznych) choroby obecnej albo przebytej. Podręcznikowe „na podstawie definicji WHO" powtarza sformułowanie tego raportu.
> - Przymiotniki „fizyczne i psychiczne" opisują w oryginale następstwa choroby. Tak czytaj podręcznikowe „brak objawów klinicznych przebytej choroby (fizycznych i psychicznych)".
> - Oryginał mówi o chorobie obecnej albo przebytej. Podręcznik zostawił tylko przebytą.'''),
('Rozdz. 5, s. 53, 56–58, 64.', 'Rozdz. 5, s. 53; odsyłacze: s. 56–58, 62, 64.'),
('- European Federation of Periodontology. New classification, guidance: Periodontal health, gingival diseases and conditions (materiał do raportu grupy roboczej 1).',
 '''- World Health Organization. Constitution of the World Health Organization, preambuła. Przyjęta 22.07.1946, weszła w życie 7.04.1948.
- European Federation of Periodontology. New classification, guidance, „report-01": slajdy do pracy eksperckiej Langa i Bartolda „Periodontal health" (grupa robocza 1).'''),
('''- Obie definicje przepisane ze s. 53. Tabela parametrów zbiera zdania z s. 56, 57 i 58; rozpoznanie „zdrowe, lecz zredukowane przyzębie" pochodzi z tekstu ciągłego s. 64 (algorytm 2). Przydział podawał tylko s. 53, pole `strony` rozszerzyłem o strony, z których biorę liczby.
- Zdania „definicja kliniczna jest węższa" oraz „rozstrzyga brak zapalenia" to moje objaśnienie.
- Określenie „pierwotnie zdrowe przyzębie" występuje w tekście na s. 57 i 58 oraz w tytule usuniętej ryciny 5.6. Tytuł ryciny 5.7 brzmi „Zredukowane tkanki podporowe i zdrowe przyzębie, bez oznak zapalenia". Samych rycin nie widziałem. Podręcznik nie definiuje wprost słowa „pierwotnie"; dopowiedzenie „które nie przeszło destrukcji" jest moje.
- Zdanie z WHO w podręczniku jest składniowo niejasne: nawias „(fizycznych i psychicznych)" stoi przy „objawach klinicznych przebytej choroby".
- Ramka POZA sprawdzona 13.11.2026 w materiale EFP do raportu grupy roboczej 1 (efp.org, „report-01"). Zawiera cytat definicji zdrowia WHO z 1948 r. i definicję zdrowia przyzębia. Pełnego tekstu pracy Chapple'a i wsp. nie czytałem; opis bibliograficzny wziąłem z hasła `per-bop`.
- Liczbowych kryteriów zdrowia dziąseł z konsensusu 2017 (głębokość sondowania przy przyzębiu nienaruszonym i zredukowanym) nie podaję: wyciąg z materiału EFP był w tym miejscu nieczytelny.''',
'''- Obie definicje przepisane ze s. 53. Tabela parametrów zbiera zdania z s. 56, 57 i 58; rozpoznanie „zdrowe, lecz zredukowane przyzębie" pochodzi z opisu algorytmu 2 (zdanie zaczyna się na s. 62 i kończy na s. 64). Pole `strony` wskazuje tylko s. 53, czyli fragment, o którym jest hasło; pozostałe strony to odsyłacze w treści.
- Zdanie „rozstrzyga brak zapalenia" w pułapce to objaśnienie redakcyjne.
- Określenie „pierwotnie zdrowe przyzębie" występuje w tekście na s. 57 i 58 oraz w tytule usuniętej ryciny 5.6. Tytuł ryciny 5.7 brzmi „Zredukowane tkanki podporowe i zdrowe przyzębie, bez oznak zapalenia". Rycin nie ma w transkrypcji. Podręcznik nie definiuje słowa „pierwotnie".
- Zdanie z WHO w podręczniku jest składniowo niejasne: nawias „(fizycznych i psychicznych)" stoi przy „objawach klinicznych przebytej choroby".
- Liczbowych kryteriów zdrowia dziąseł z konsensusu 2017 hasło nie podaje. Raport Chapple'a i wsp. ma je w tabeli 1 (m.in. dla pacjenta po skutecznym leczeniu: BoP poniżej 10%, głębokość do 4 mm, brak miejsc 4 mm i głębszych z krwawieniem). Do decyzji, czy dopisać je do ramki POZA.

Weryfikacja 13.11.2026 (recenzent):
- Ramka POZA sprawdzona w pełnym tekście raportu Chapple'a i wsp. (J Clin Periodontol 2018;45(Suppl 20):S68–S77, kopia PDF w serwisie umw.edu.pl): raport cytuje definicję zdrowia WHO (preambuła Konstytucji, w piśmiennictwie z rokiem 1948) i wyprowadza z niej definicję zdrowia przyzębia ze słowami „consequences (mental or physical) due to current or past disease". To samo zdanie jest w slajdach EFP „report-01" (praca ekspercka Langa i Bartolda).
- Daty Konstytucji WHO (przyjęcie 22.07.1946, wejście w życie 7.04.1948) i brzmienie definicji zdrowia sprawdzone na stronie who.int (Constitution).
- Poprzednia wersja ramki mówiła o definicji „z 1948 r." i o tym, że podręcznik „przypisuje" definicję WHO. Poprawione: rok 1948 to data wejścia w życie, a podręcznik pisze „na podstawie definicji WHO", tak jak raport.
- Usunięte z treści głównej jako niepodręcznikowe: „definicja kliniczna jest węższa… da się ją sprawdzić sondą przy fotelu" oraz dopowiedzenie, że pierwotnie zdrowe przyzębie to takie, „które nie przeszło destrukcji".
- Poprawiony opis algorytmu: podręcznik mówi o utracie kości lub przyczepu klinicznego i o kieszonkach „przekraczających 4 mm".'''),
]

# ---------------------------------------------------------------- objawy
E["per-objawy-destrukcji.md"] = [
('strony: "53, 57–58"', 'strony: "53"'),
('Rozdz. 5, s. 53, 57–58.', 'Rozdz. 5, s. 53; odsyłacze: s. 54, 56–58.'),
('- Pułapki o kieszonce rzekomej i ruchomości opierają się na s. 57 i 58, dlatego dopisałem te strony w polu `strony` (przydział podawał s. 53).',
 '''- Pułapki o kieszonce rzekomej i ruchomości opierają się na s. 57 i 58. Pole `strony` wskazuje tylko s. 53, czyli fragment, o którym jest hasło; pozostałe strony to odsyłacze w treści.
- Weryfikacja 13.11.2026 (recenzent): lista siedmiu objawów i dwa zdania o higienie zgodne ze s. 53; odsyłacze do s. 54, 56, 57 i 58 sprawdzone z tekstem. Hasło nie ma ramki POZA.'''),
]

# ---------------------------------------------------------------- struktura
E["per-badanie-struktura.md"] = [
('Punkt odniesienia tworzą trzy grupy danych:', 'Kluczowy punkt odniesienia tworzą trzy grupy danych:'),
('''- anatomię korzeni, pozycję i stłoczenia zębów,
- stan zespołów mięśniowo-stawowych układu stomatognatycznego.''',
'''- anatomię korzeni, pozycję i stłoczenia zębów,
- wszystkie miejsca zwiększające retencję płytki bakteryjnej i biofilmu nazębnego (istotny miejscowy czynnik ryzyka chorób przyzębia),
- stan zespołów mięśniowo-stawowych układu stomatognatycznego.'''),
('## Część periodontologiczna (s. 54)', '## Ocena przyzębia sondą (s. 54)'),
('Wywiad → głowa i szyja z zewnątrz → wargi →', 'Wywiad → badanie zewnątrzustne → wargi →'),
('Pierwsza jest czerwień wargowa i błona śluzowa warg. Zęby i sonda są na końcu.',
 'Pierwsza jest czerwień wargowa i błona śluzowa warg. Zęby i sondę podręcznik opisuje później.'),
('- Zdanie o „drugim elemencie profilaktyki onkologicznej" (obserwacja każdego owrzodzenia, s. 54) nie ma hasła na liście identyfikatorów w briefie; `per-profilaktyka-onko` z listy roboczej tam nie występuje. Do decyzji, gdzie to zdanie ma trafić.',
 '''- Zdanie o „drugim elemencie profilaktyki onkologicznej" (rozpoznanie, leczenie i obserwacja każdego owrzodzenia, s. 54) jest oddane w haśle `per-palpacja-dna`. Identyfikatora `per-profilaktyka-onko` z listy roboczej nie ma w briefie.
- Weryfikacja 13.11.2026 (recenzent), wszystkie listy porównane z tekstem s. 53–54:
  - dopisany brakujący element akapitu o badaniu ogólnostomatologicznym: miejsca zwiększające retencję płytki jako miejscowy czynnik ryzyka (szczegóły w `per-czynniki-retencyjne`);
  - sekcja „Część periodontologiczna" przemianowana na „Ocena przyzębia sondą": zdanie o głębokości szczeliny i pomiarze kieszonek stoi w podręczniku w akapicie o badaniu ogólnostomatologicznym, a podręcznik nie wylicza osobno, co wchodzi w „część periodontologiczną";
  - w łańcuchu „głowa i szyja z zewnątrz" zmienione na „badanie zewnątrzustne" (podręcznik nie wymienia szyi);
  - w pułapce „zęby i sonda są na końcu" osłabione do „podręcznik opisuje później": tekst nie nakazuje wprost takiej kolejności;
  - „punkt odniesienia" uzupełniony o przymiotnik „kluczowy" z tekstu.
- Hasło nie ma ramki POZA.'''),
]

# ---------------------------------------------------------------- ogolnostom
E["per-badanie-ogolnostom.md"] = [
('aliasy: [badanie w praktyce ogólnostomatologicznej, skierowanie do periodontologa, badanie przesiewowe przyzębia u dentysty ogólnego, wywiad periodontologiczny]',
 'aliasy: [badanie w praktyce ogólnostomatologicznej, skierowanie do periodontologa, wywiad periodontologiczny]'),
('strony: "53–54, 56"', 'strony: "53"'),
('Wywiad i badanie sondą → zdrowie czy choroba → stadium i tempo progresji → stadium I lub II: leczysz sam → głębokie kieszonki albo wyższe stadium: kierujesz do periodontologa.',
 'Wywiad i badanie sondą → zdrowie czy choroba → stadium i tempo progresji → decyzja: stadium I lub II leczysz sam, głębokość powyżej 5 mm albo wyższe stadium kierujesz do periodontologa.'),
('więc pacjent z takimi kieszonkami przy trzonowcach idzie do periodontologa, niezależnie od wieku.',
 'więc pacjent z takimi kieszonkami przy trzonowcach idzie do periodontologa.'),
('Rozdz. 5, s. 53–54, 56.', 'Rozdz. 5, s. 53; odsyłacze: s. 54, 56.'),
('Przydział podawał tylko s. 53; pole `strony` rozszerzyłem o strony, z których biorę liczby.',
 'Pole `strony` wskazuje tylko s. 53, czyli fragment, o którym jest hasło; s. 54 i 56 to odsyłacze w treści.'),
('- Pułapka o kieszonce 6 mm opiera się na pytaniu per-05-009 i na progu ze s. 56. Dopisek „niezależnie od wieku" jest mój: wiek z pytania nie zmienia decyzji.',
 '- Pułapka o kieszonce 6 mm opiera się na pytaniu per-05-009 i na progu ze s. 56.'),
('- Lista czynników ryzyka jest w haśle `per-czynniki-ryzyka`.',
 '''- Lista czynników ryzyka jest w haśle `per-czynniki-ryzyka`.
- Weryfikacja 13.11.2026 (recenzent): cel badania, kryterium stadium I lub II i lista z badania podmiotowego zgodne ze s. 53; odsyłacze do s. 54 i 56 poprawne. Usunięte: dopisek „niezależnie od wieku" (podręcznik nie wypowiada się o wieku) i alias „badanie przesiewowe przyzębia u dentysty ogólnego" (nie występuje w rozdziale, a „badaniem przesiewowym" podręcznik nazywa na s. 62 ocenę utraty kości w RTG). Łańcuch przeredagowany tak, żeby dwie gałęzie decyzji nie wyglądały na kolejne kroki; „głębokie kieszonki" zastąpione progiem ze s. 56. Hasło nie ma ramki POZA.'''),
]

# ---------------------------------------------------------------- ryzyka
E["per-czynniki-ryzyka.md"] = [
('strony: "53–54, 65"', 'strony: "53"'),
('Wszystko, na co pacjent albo lekarz ma wpływ (mikroflora bakteryjna, tytoń, cukrzyca, otyłość, stres, status społeczny, osteoporoza), jest modyfikowalne.',
 'Modyfikowalne to: mikroflora bakteryjna, status społeczny, stres, tytoń, cukrzyca, otyłość i osteoporoza.'),
('## Czynniki ryzyka w innych miejscach rozdziału', '## Powiązane miejsca rozdziału'),
('- **W ocenie progresji.** Stopień progresji zapalenia przyzębia ustala się między innymi na podstawie liczby wypalanych dziennie papierosów i poziomu hemoglobiny glikowanej HbA1c (s. 65).',
 '- **W ocenie progresji.** Stopień progresji zapalenia przyzębia ustala się między innymi na podstawie liczby wypalanych dziennie papierosów i poziomu hemoglobiny glikowanej HbA1c (s. 65). Podręcznik nie nazywa ich w tym miejscu czynnikami ryzyka.'),
('Rozdz. 5, s. 53–54, 65.', 'Rozdz. 5, s. 53; odsyłacze: s. 54, 65.'),
('- Zdanie ZAPAMIETAJ „wszystko, na co pacjent albo lekarz ma wpływ" to moje uogólnienie listy. Pułapka o statusie społecznym i nałogu pochodzi z wyjaśnienia pytania per-05-020.',
 '- Pułapka o statusie społecznym i nałogu pochodzi z wyjaśnienia pytania per-05-020.'),
('dopisałem z dalszych stron rozdziału; przydział podawał s. 53.',
 'dopisałem z dalszych stron rozdziału. Pole `strony` wskazuje tylko s. 53, czyli fragment, o którym jest hasło; s. 54 i 65 to odsyłacze w treści.'),
('- Na s. 53 nie ma rycin.',
 '''- Na s. 53 nie ma rycin.
- Weryfikacja 13.11.2026 (recenzent): obie listy zgodne ze s. 53 co do słowa i kolejności; odsyłacze do s. 54 i 65 poprawne. W ramce ZAPAMIETAJ uogólnienie „wszystko, na co pacjent albo lekarz ma wpływ" zastąpione listą z podręcznika. Tytuł sekcji o s. 54 i 65 zmieniony na „Powiązane miejsca rozdziału" z dopiskiem, że na s. 65 podręcznik nie używa nazwy „czynniki ryzyka".''',),
]

# ---------------------------------------------------------------- amp
E["per-amp.md"] = [
('opis: "obecna diagnostyka opiera się na parametrach klinicznych i RTG" }',
 'opis: "stadium ustala się z parametrów klinicznych i RTG" }'),
('''> - **Potencjalne.** AMP to kierunek badań. Rozpoznanie, stadium i stopień ustalasz nadal z parametrów klinicznych i radiologicznych.
> - **Skrót.** W tym rozdziale AMP oznacza czynniki przeciwdrobnoustrojowe. Ten sam skrót w biochemii oznacza adenozynomonofosforan.''',
'''> - **Potencjalne.** AMP to kierunek badań. Stadium zapalenia przyzębia ustalasz z parametrów klinicznych i radiologicznych: CAL, PD, BL, BoP, liczba zębów (s. 64).
> - **Skrót.** W tym rozdziale AMP oznacza naturalne czynniki przeciwdrobnoustrojowe.'''),
('''> - W piśmiennictwie skrót AMPs rozwija się jako antimicrobial peptides albo antimicrobial proteins and peptides, czyli peptydy i białka przeciwdrobnoustrojowe.
> - Źródła w jamie ustnej: gruczoły ślinowe, komórki nabłonka i neutrofile.
> - Przykłady: defensyny alfa (głównie z neutrofili), defensyny beta (głównie z nabłonka), katelicydyna LL-37, histatyny.
> - W płynach jamy ustnej opisano ponad 45 białek i peptydów przeciwdrobnoustrojowych. W chorobie przyzębia 13 z nich ma ekspresję podwyższoną, a 11 obniżoną.
> - Praca przeglądowa z 2015 r.''',
'''> - Przegląd Gorra rozwija skrót AMPs jako antimicrobial proteins and peptides, czyli białka i peptydy przeciwdrobnoustrojowe. W tytułach prac przeglądowych stoi krótsza nazwa: antimicrobial peptides.
> - Wydzielają je gruczoły ślinowe, komórki nabłonka jamy ustnej i neutrofile.
> - Przykłady: defensyny alfa (głównie w neutrofilach), defensyny beta (głównie w komórkach nabłonka), LL-37 pochodzący z ludzkiej katelicydyny (komórki nabłonka i neutrofile), histatyny.
> - Liczby z przeglądu Gorra: w jamie ustnej zidentyfikowano ponad 45 AMPs. W chorobie przyzębia 13 z nich ma ekspresję podwyższoną, a 11 obniżoną. To stan wiedzy z chwili publikacji przeglądu.
> - W biochemii skrót AMP oznacza także adenozynomonofosforan (adenozyno-5′-monofosforan).
> - Praca przeglądowa z 2015 r.'''),
('rozkład enzymatyczny i wiązanie ze składnikami bakterii.',
 'rozkład przez enzymy gospodarza i bakterii oraz wiązanie z bakteryjnym lipopolisacharydem i DNA.'),
('- Gorr S.-U. Antimicrobial peptides in periodontal innate defense. Front Oral Biol 2011;15:84–98.',
 '- Gorr S.-U. Antimicrobial peptides in periodontal innate defense. Front Oral Biol 2012;15:84–98 (publikacja elektroniczna 11.11.2011).'),
('- Pierwsza pułapka łączy s. 53 z algorytmami ze s. 62–65 (BL, CAL, PD, BoP); to mój wniosek, podręcznik nie zestawia tych miejsc. Uwaga o adenozynomonofosforanie jest redakcyjna.\n- Ramka POZA sprawdzona 13.11.2026: rozwinięcie skrótu, źródła komórkowe, defensyny i LL-37, liczby 13 i 11 w pracy Gorra (2011); „ponad 45 białek i peptydów", histatyny, wniosek o wczesnych markerach i ograniczenia w pracy Güncü i wsp. (2015). Obie czytane w PubMed Central.',
 '''- Pierwsza pułapka łączy s. 53 ze zdaniem ze s. 64 („aby określić stadium… CAL, PD, BL, BoP, liczba zębów"); podręcznik nie zestawia tych miejsc.
- Weryfikacja ramki POZA 13.11.2026 (recenzent), fakt po fakcie:
  - rozwinięcie „antimicrobial proteins and peptides (AMPs)", źródła (gruczoły ślinowe, komórki nabłonka jamy ustnej, neutrofile), „over 45 AMPs", „13 up-regulated… 11 down-regulated": streszczenie i pełny tekst pracy Gorra (PubMed Central PMC3704226; streszczenie także na stronie experts.umn.edu);
  - defensyny alfa „predominantly expressed in neutrophils", defensyny beta „primarily expressed in epithelial cells", LL-37 „derived from human cathelicidin… expressed in epithelial cells and neutrophils": pełny tekst Gorra;
  - histatyny jako przykład, wniosek o wczesnych markerach i trzy ograniczenia: pełny tekst Güncü i wsp. (PMC4689996);
  - AMP jako adenozyno-5′-monofosforan: baza PDBe (EBI), związek „adenosine-5'-monophosphate", synonim AMP.
- Zmiany recenzenta:
  - usunięte „skrót AMPs rozwija się jako antimicrobial peptides": praca Güncü i wsp. nie używa skrótu, a Gorr rozwija go jako „proteins and peptides"; zostało to, co stoi w źródłach;
  - liczby 45, 13 i 11 mają pewne źródło (Gorr), więc zostały, z dopiskiem, czyje to liczby i z jakiego czasu. Zdanie o 45 dotyczy jamy ustnej; Gorr pisze, że wszystkie występują w ślinie, a część także w płynie dziąsłowym;
  - LL-37: doprecyzowane źródło komórkowe;
  - ograniczenia z pracy z 2015 r. doprecyzowane według tekstu (enzymy gospodarza i bakterii; lipopolisacharyd i DNA);
  - uwaga o adenozynomonofosforanie przeniesiona z pułapki do ramki POZA, bo nie pochodzi z podręcznika;
  - w pułapce „rozpoznanie, stadium i stopień… z parametrów klinicznych i radiologicznych" zawężone do stadium: stopień progresji podręcznik opiera także na HbA1c i hsCRP (s. 65), czyli na badaniach laboratoryjnych;
  - rok w opisie pracy Gorra: tom 15 serii Frontiers of Oral Biology nosi rok 2012, wersja elektroniczna ukazała się 11.11.2011. Rekordu PubMed nie otwierałem; do potwierdzenia przy zatwierdzaniu.'''),
]

# ---------------------------------------------------------------- gingivosis
E["per-gingivosis.md"] = [
('''> - W piśmiennictwie anglojęzycznym „gingivosis" to dawna nazwa przewlekłego złuszczającego zapalenia dziąseł (chronic desquamative gingivitis). Prace z lat 70. XX w. podają oba terminy obok siebie.
> - Dziś używa się nazwy desquamative gingivitis jako terminu opisowego: rumień, złuszczanie, nadżerki i pęcherze dziąsła przyczepionego i brzeżnego.
> - Taki obraz jest manifestacją kilku chorób, więc nie stanowi rozpoznania ostatecznego. Najczęściej wiąże się go z liszajem płaskim jamy ustnej, pemfigoidem błon śluzowych i pęcherzycą zwykłą.''',
'''> - „Gingivosis" to dawna nazwa złuszczającego zapalenia dziąseł (desquamative gingivitis). Przegląd z 2018 r. podaje, że około 1960 r. złuszczające zapalenie dziąseł nazywano także „gingivosis". Baza NCBI MedGen wymienia „gingivosis" jako synonim hasła „chronic desquamative gingivitis".
> - Dziś używa się nazwy desquamative gingivitis jako terminu opisowego: rumień, złuszczanie, nadżerki i pęcherze dziąsła przyczepionego i brzeżnego.
> - Taki obraz jest manifestacją kilku chorób, więc nie stanowi rozpoznania ostatecznego. Najczęstsze przyczyny to pemfigoid błon śluzowych, liszaj płaski jamy ustnej i pęcherzyca zwykła.'''),
('- Ishmael W.E. Chronic desquamative gingivitis (gingivosis). A case report. J Okla State Dent Assoc 1970.',
 '''- Tofan E.C., Părlătescu I., Ţovaru Ş., Nicolae C., Preda A.S., Funieru C. Desquamative gingivitis: a clinicopathological review. Curr Health Sci J 2018;44(4):331–336.
- NCBI MedGen. Chronic desquamative gingivitis (Concept ID C0017577).'''),
('''- Ramka POZA sprawdzona 13.11.2026:
  - definicja terminu opisowego, zdanie o braku rozpoznania ostatecznego i trzy choroby: streszczenie pracy Winninga i wsp. (Dental Update 2017); pełny tekst jest za rejestracją, czytałem część dostępną;
  - równoważność „gingivosis" i „chronic desquamative gingivitis": tytuły w PubMed (Ishmael 1970; Akôzsoy 1970 „Gingivosis. Desquamative gingivitis"; Reiner 1977 „Desquamative gingivosis"). Abstraktów te rekordy nie mają, więc opieram się wyłącznie na tytułach.
- Opis bibliograficzny Ishmaela jest niepełny (PubMed pokazał w wynikach tylko czasopismo i rok). Do uzupełnienia tomu i stron albo do usunięcia pozycji.
- Nie potwierdziłem i dlatego nie napisałem: kto wprowadził termin „gingivosis". Najstarszy rekord w PubMed to Schour i Massler 1947 („Gingival disease in postwar Italy (1945) gingivosis in hospitalized children in Naples"), ale bez abstraktu nie wiem, czy autorzy opisują tę samą jednostkę.''',
'''- Weryfikacja ramki POZA 13.11.2026 (recenzent):
  - „gingivosis" jako dawna nazwa: pełny tekst przeglądu Tofan i wsp. (PubMed Central PMC6421479), rozdział o historii: „At that time desquamative gingivitis was also referred to as «gingivosis»" (zdanie stoi po wzmiance o pracy McCarthy'ego i wsp. z 1960 r.); rekord NCBI MedGen C0017577 z synonimami „Gingivosis", „Gingivoses";
  - termin opisowy (rumień, złuszczanie, nadżerki, pęcherze dziąsła przyczepionego i brzeżnego), brak rozpoznania ostatecznego, manifestacja kilku chorób: streszczenie i wstęp pracy Winninga i wsp. na stronie Dental Update (dalsza część tekstu jest za rejestracją);
  - najczęstsze przyczyny: Tofan i wsp. („the most common causes"); Winning i wsp. nazywają te same trzy choroby głównymi chorobami śluzówkowo-skórnymi związanymi z tym obrazem.
- Zmiany recenzenta: usunięte zdanie „prace z lat 70. XX w. podają oba terminy obok siebie", bo opierało się wyłącznie na tytułach rekordów PubMed bez streszczeń (Ishmael 1970, Akôzsoy 1970, Reiner 1977). Pozycja Ishmael 1970 usunięta ze „Źródeł" (niepełny opis, treść niedostępna). „Przewlekłe" przy złuszczającym zapaleniu dziąseł zostało tylko w nazwie rekordu MedGen.
- Nie potwierdzono w źródle recenzowanym z dostępnym tekstem i dlatego nie ma tego w haśle: kto wprowadził termin „gingivosis". Tropem są Schour i Massler 1947 („Gingival disease in postwar Italy (1945). II. Gingivosis in hospitalized children in Naples"); praca jest w piśmiennictwie McCarthy'ego i wsp. 1960, a serwis periobasics.com pisze, że autorzy użyli tej nazwy u niedożywionych włoskich dzieci. To za mało na zdanie w haśle.'''),
]

ok = True
for name, edits in E.items():
    p = D / name
    s = p.read_text(encoding="utf-8")
    for e in edits:
        old, new = e[0], e[1]
        n = s.count(old)
        if n != 1:
            print(f"BLAD {name}: {n} wystapien: {old[:70]!r}")
            ok = False
            continue
        s = s.replace(old, new)
    if ok and "--apply" in sys.argv:
        p.write_text(s, encoding="utf-8")
        print("zapisano", name)
print("OK" if ok else "SA BLEDY")
