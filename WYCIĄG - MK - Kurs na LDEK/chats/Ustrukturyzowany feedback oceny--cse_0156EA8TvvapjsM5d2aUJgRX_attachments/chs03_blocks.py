# -*- coding: utf-8 -*-
"""UFO v2 — CHS-03 Znieczulenie w chirurgii szczękowo-twarzowej (16 pytań).
Treść: mechanizm i dystraktory z istniejących wyjaśnień (Standard 1.0) + trzon
pytania; dopisane pola oznaczone w REVIEW jako 'nowe' — do przeglądu
merytorycznego przed statusem 'reviewed'.
"""

BLOCKS = {}
REVIEW = {}  # id -> lista dopisanych twierdzeń spoza starego wyjaśnienia

BLOCKS["chs-03-001"] = {
    "version": 2,
    "correctReason": (
        "Doustne suplementy pokarmowe mają wyrównać niedobory energetyczno-białkowe "
        "przed zabiegiem u chorego, który przyjmuje je samodzielnie, w domu. Z tego wynika "
        "cała ich charakterystyka: dużo energii w małej objętości, brak laktozy, glutenu, "
        "puryn i cholesterolu, warianty z błonnikiem i bez, możliwość mieszania z dietą. "
        "Skoro chory pije je sam, **interwencja żywieniowa nie wymaga hospitalizacji** "
        "i biegnie ambulatoryjnie, równolegle z diagnostyką przedoperacyjną."
    ),
    "distractors": {
        "a": "To realna zaleta: chory zjada mniejszą objętość, a dostaje więcej energii i białka.",
        "b": "Możliwość mieszania z innymi składnikami diety ułatwia regularne przyjmowanie preparatu, więc jest cechą, a nie wadą.",
        "c": "Warianty z błonnikiem i bez pozwalają dobrać preparat do tolerancji przewodu pokarmowego — to część charakterystyki.",
        "d": "Brzmi jak opis reklamowy, ale brak laktozy, glutenu, puryn i cholesterolu należy do rzeczywistych cech tych preparatów.",
    },
    "trap": (
        "Pytanie typu „nie jest”: cztery cechy prawdziwe i jedna fałszywa. Kusi ta, która brzmi "
        "najbardziej reklamowo (brak laktozy, glutenu…), a to właśnie prawda — fałszem jest hospitalizacja."
    ),
    "takeaway": "Doustne suplementy pokarmowe to żywienie ambulatoryjne — przyjęcie do szpitala nie jest warunkiem interwencji żywieniowej.",
}
REVIEW["chs-03-001"] = ["dystraktory b, c — uzasadnienia dopisane z treści opcji"]

BLOCKS["chs-03-002"] = {
    "version": 2,
    "correctReason": (
        "Ocena przedoperacyjna ma dwa cele: wyłowić chorych o zwiększonym ryzyku chorobowości "
        "i śmiertelności oraz zaplanować postępowanie, które to ryzyko obniży. Jedno i drugie "
        "wymaga czasu na diagnostykę i optymalizację, więc opisany schemat dotyczy "
        "**zabiegów planowych**. W trybie pilnym tego czasu nie ma, dlatego ryzyko powikłań jest "
        "wyższe i trzeba je przyjąć z góry. Ocena jest zadaniem całego zespołu, nie jednej "
        "specjalności, i uwzględnia rozległość oraz inwazyjność zabiegu."
    ),
    "distractors": {
        "b": "Dokłada zrównanie ryzyka trybu pilnego z planowym oraz pominięcie rozległości zabiegu — obie tezy fałszywe.",
        "c": "Zachowuje prawdziwy tryb planowy, ale usuwa cel oceny (wyłowienie chorych wysokiego ryzyka) i dokłada fałszywe zrównanie trybów.",
        "d": "Przypisuje ocenę przedoperacyjną jednej specjalności — anestezjologii — a jest to zadanie zespołu terapeutycznego.",
        "e": "Usuwa prawdziwy cel oceny, a dokłada monopol anestezjologii i pominięcie rozległości zabiegu — trzy błędy w jednej opcji.",
    },
    "contrast": [
        ["", "Tryb planowy", "Tryb pilny"],
        ["Czas na optymalizację", "jest", "nie ma"],
        ["Ryzyko powikłań", "da się obniżyć odroczeniem", "wyższe, przyjęte z góry"],
    ],
    "trap": "Stwierdzenie o jednej specjalności brzmi wiarygodnie, bo anestezjolog kwalifikuje do znieczulenia — ale ocena ryzyka i przygotowanie chorego to praca zespołu.",
    "takeaway": "Ocena przedoperacyjna wyławia chorych wysokiego ryzyka i dotyczy zabiegów planowych, bo tylko tam jest czas, żeby ryzyko obniżyć.",
}
REVIEW["chs-03-002"] = ["dystraktory d, e — z treści stwierdzeń 4 i 5", "tabela kontrastu — z mechanizmu"]

BLOCKS["chs-03-003"] = {
    "version": 2,
    "correctReason": (
        "Wydolność czynnościową wyraża się w równoważnikach metabolicznych: **jeden MET to "
        "spoczynkowa przemiana materii**, czyli siedzenie przed telewizorem. Kolejne progi to "
        "coraz cięższy wysiłek: cztery — wejście na drugie piętro, siedem — jogging, dziesięć — "
        "pływanie, bieganie, narciarstwo. Skala ma znaczenie decyzyjne: tolerancja wysiłku "
        "poniżej **4 MET** oznacza, że organizm nie skompensuje stresu chirurgicznego, "
        "i przesuwa chorego do grupy wysokiego ryzyka."
    ),
    "distractors": {
        "a": "Oglądanie telewizji to spoczynek, czyli jeden równoważnik — opcja podstawia próg decyzyjny pod aktywność bez wysiłku.",
        "c": "Jogging to około siedmiu równoważników; dziesięć zarezerwowano dla pływania, biegania i narciarstwa — przesunięcie o jeden próg.",
        "d": "Pływanie i narciarstwo to szczyt skali, dziesięć równoważników, a nie spoczynkowa jedynka.",
        "e": "Podmienia definicję: jeden równoważnik to przemiana spoczynkowa, a nie szczytowy pobór tlenu w próbie wysiłkowej.",
    },
    "contrast": [
        ["MET", "Aktywność"],
        ["1", "spoczynek, oglądanie telewizji"],
        ["4", "wejście na drugie piętro po schodach"],
        ["7", "jogging"],
        ["10", "pływanie, bieganie, narciarstwo"],
    ],
    "trap": "Egzamin przesuwa liczby o jeden próg: jogging dostaje dziesiątkę, telewizja czwórkę. Sprawdzaj każdą parę liczba–aktywność osobno.",
    "takeaway": "1 MET spoczynek, 4 MET drugie piętro (próg ryzyka), 7 jogging, 10 pływanie i narty.",
}
REVIEW["chs-03-003"] = ["dystraktory c, d — z liczb podanych w mechanizmie"]

BLOCKS["chs-03-004"] = {
    "version": 2,
    "correctReason": (
        "Niedożywienie osłabia gojenie i odporność, dlatego należy do głównych przyczyn "
        "powikłań okołooperacyjnych. Rozpoznaje się je po utracie masy ciała, po wskaźniku masy "
        "ciała poniżej **18,5 kg/m²** i po niskim stężeniu albuminy — i trzeba to zrobić przed "
        "zabiegiem, bo skuteczne wyrównanie niedoborów wymaga **co najmniej 10–14 dni**. "
        "Podaż prowadzi się drogą dojelitową, najchętniej doustnymi suplementami pokarmowymi, "
        "które chory przyjmuje samodzielnie."
    ),
    "distractors": {
        "a": "Pomija trzy prawdziwe twierdzenia: niedożywienie jako przyczynę powikłań, czas interwencji i drogę dojelitową.",
        "b": "Usuwa kryterium wskaźnika masy ciała, a dokłada odroczenie rozpoznania niedożywienia na okres po operacji — wtedy jest już za późno na interwencję.",
        "c": "Trafnie ujmuje kryteria i czas, ale zamienia drogę dojelitową na wykrywanie niedożywienia po zabiegu.",
        "e": "Zostawia dwa prawdziwe twierdzenia, a wyrzuca najważniejsze: niedożywienie jako przyczynę powikłań i drogę podaży.",
    },
    "trap": "Stwierdzenie 5 jest odwrócone celowo: niedożywienie identyfikuje się przed zabiegiem, bo tylko wtedy interwencja ma sens.",
    "takeaway": "Niedożywienie: BMI poniżej 18,5, utrata masy ciała, niska albumina — wykryj przed zabiegiem, karm dojelitowo co najmniej 10–14 dni.",
}
REVIEW["chs-03-004"] = ["dystraktory a, e — z treści stwierdzeń"]

BLOCKS["chs-03-005"] = {
    "version": 2,
    "correctReason": (
        "Skala Amerykańskiego Towarzystwa Anestezjologów porządkuje chorych według stanu "
        "ogólnego i wiąże z kategoriami orientacyjną śmiertelność okołooperacyjną. Jej siłą jest "
        "**prostota**, ale ta sama prostota rodzi słabość: kategorie opisano ogólnie, więc "
        "przypisanie chorego zależy od oceniającego. Skala pomija też rodzaj planowanego zabiegu "
        "i ryzyko związane z samym znieczuleniem, dlatego nie zastępuje oceny wydolności "
        "czynnościowej."
    ),
    "distractors": {
        "a": "Odwraca ocenę: prostota jest zaletą tej skali, a nie wadą.",
        "b": "Kolejnym kategoriom przypisano orientacyjne zakresy śmiertelności, więc ten zarzut jest nietrafny.",
        "c": "Kategorię przypisuje się na podstawie wywiadu i badania, bez próby wysiłkowej — to ocena stanu ogólnego, nie wydolności.",
        "d": "Skala obejmuje wszystkich chorych kwalifikowanych do znieczulenia, niezależnie od trybu zabiegu.",
    },
    "trap": "Zamiana zalety na wadę: prostota skali to jej mocna strona, a słabością są nieostre kryteria przypisania i pominięcie rodzaju zabiegu.",
    "takeaway": "Skala ASA: prosta, z orientacyjną śmiertelnością per kategoria, ale bez ostrych kryteriów przypisania i bez uwzględnienia rodzaju zabiegu.",
}
REVIEW["chs-03-005"] = ["dystraktor c — przypisanie na podstawie wywiadu i badania (nowe)", "dystraktor d — skala dotyczy wszystkich trybów (nowe)"]

BLOCKS["chs-03-006"] = {
    "version": 2,
    "correctReason": (
        "Znieczulenie ogólne to **kontrolowana i odwracalna depresja ośrodkowego układu "
        "nerwowego**, uzyskiwana zestawem leków o rozdzielonych rolach: opioid znosi ból, "
        "anestetyk znosi świadomość, lek zwiotczający dokłada się w uzasadnionych przypadkach, "
        "bo ułatwia instrumentalizację dróg oddechowych. Podtrzymanie znieczulenia prowadzi się "
        "dożylnie albo wziewnie, a znieczulenie całkowicie wziewne u dziecka wybiera się z braku "
        "dostępu dożylnego. Ceną za kilka leków naraz jest nieprawidłowa reakcja organizmu — "
        "**anafilaksja** pozostaje najczęstszym zdarzeniem niepożądanym."
    ),
    "distractors": {
        "a": "Zamienia anafilaksję na fałszywe uzasadnienie znieczulenia wziewnego u dzieci, które służy obejściu braku dostępu dożylnego, nie skróceniu wybudzania.",
        "b": "Pomija prawdziwe twierdzenie o lekach zwiotczających i ich roli w instrumentalizacji dróg oddechowych.",
        "c": "Wybiera jedyne fałszywe twierdzenie o wziewnym znieczuleniu dzieci i odrzuca trzy prawdziwe.",
        "d": "Dokłada twierdzenie o drodze podania, choć podtrzymanie znieczulenia prowadzi się dożylnie albo wziewnie, i gubi anafilaksję.",
    },
    "trap": "Znieczulenie całkowicie wziewne u dziecka wybiera się z powodu braku dostępu dożylnego, nie dla szybszego wybudzenia — to najczęściej podstawiany fałsz.",
    "takeaway": "Znieczulenie ogólne: odwracalna depresja OUN; podtrzymanie dożylnie albo wziewnie; najczęstsze zdarzenie niepożądane — anafilaksja.",
}
REVIEW["chs-03-006"] = ["dystraktory b, c — z treści stwierdzeń"]

BLOCKS["chs-03-007"] = {
    "version": 2,
    "correctReason": (
        "Ból pooperacyjny powstaje kilkoma drogami naraz, więc blokowanie jednej z nich wymaga "
        "dużej dawki i niesie odpowiednio duże ryzyko działań niepożądanych. **Analgezja "
        "multimodalna** łączy leki o odmiennych punktach uchwytu: każdy działa w mniejszej dawce, "
        "a efekty się sumują. Dzięki temu spada podaż silnych opioidów, a z nią zaparcia, świąd, "
        "depresja oddechowa i zaburzenia świadomości."
    ),
    "distractors": {
        "a": "Jeden lek w dużej dawce blokuje jedną drogę bólu i płaci za to pełnym profilem działań niepożądanych — dokładne przeciwieństwo multimodalności.",
        "b": "Sedacja nie jest analgezją, a opioid dołożony po wyczerpaniu leczenia doustnego to eskalacja, nie łączenie mechanizmów.",
        "c": "Myli cel leczenia (ból poniżej 4 punktów) ze sposobem jego osiągnięcia i prowadzi wprost do przedawkowania opioidu.",
        "e": "Ocena natężenia bólu steruje leczeniem, ale go nie zastępuje.",
    },
    "trap": "„Kilka” w definicji odnosi się do mechanizmów działania, nie do dawek ani do liczby opioidów.",
    "takeaway": "Multimodalna znaczy: różne mechanizmy naraz → mniejsze dawki → mniej opioidów → mniej działań niepożądanych.",
}
REVIEW["chs-03-007"] = ["dystraktory b, e — z treści opcji"]

BLOCKS["chs-03-008"] = {
    "version": 2,
    "correctReason": (
        "Skala numeryczna porządkuje całe leczenie bólu pooperacyjnego: **co najmniej 4 punkty** "
        "to ból umiarkowany, co najmniej 6 — ból silny. Ta sama liczba wyznacza cel terapii, "
        "czyli obniżenie dolegliwości **poniżej 4 punktów**. Osiąga się to analgezją multimodalną, "
        "a ograniczenie dawek silnych opioidów zmniejsza działania niepożądane i zwalnia "
        "z intensywnego monitorowania funkcji życiowych. Dobór leczenia uwzględnia też ból "
        "odczuwany przed zabiegiem."
    ),
    "distractors": {
        "a": "Odwraca kierunek zależności: rezygnacja z dużych dawek opioidów zmniejsza, a nie zwiększa potrzebę monitorowania.",
        "b": "Łączy dwa fałsze — odwrócony związek opioidów z monitorowaniem i pominięcie bólu sprzed zabiegu.",
        "d": "Dokłada pominięcie bólu przedoperacyjnego, a ból przewlekły jest jednym z czynników doboru leczenia.",
        "e": "Dokłada pięciostopniową skalę i odwrócone monitorowanie — skala numeryczna u dorosłych ma jedenaście stopni, od 0 do 10.",
    },
    "trap": "Skala numeryczna u dorosłych to 0–10, nie pięć stopni. I kierunek: mniej opioidów = mniej monitorowania, nie więcej.",
    "takeaway": "Skala numeryczna: co najmniej 4 to ból umiarkowany, co najmniej 6 silny, cel leczenia — poniżej 4.",
}
REVIEW["chs-03-008"] = ["skala 0–10 (jedenaście stopni) — nowe, do potwierdzenia ze źródłem"]

BLOCKS["chs-03-009"] = {
    "version": 2,
    "correctReason": (
        "Badania przed zabiegiem zleca się celowanie, bo każde ma własne wskazania, a wyniki "
        "przypadkowe zwykle nie zmieniają postępowania. Parametry krzepnięcia oznacza się wtedy, "
        "gdy krwawienie byłoby trudne do opanowania albo groźne samo w sobie: przy leczeniu "
        "przeciwkrzepliwym, w zaburzeniach krzepnięcia, w chorobach wątroby i przed **centralną "
        "blokadą przewodową**, bo krwiak w kanale kręgowym grozi trwałym uszkodzeniem "
        "neurologicznym."
    ),
    "distractors": {
        "a": "Cukrzyca kieruje do oznaczenia glikemii, elektrolitów i kreatyniny, a nie parametrów krzepnięcia.",
        "b": "Nadciśnienie to wskazanie do oceny układu krążenia i nerek, nie do badania krzepnięcia.",
        "c": "Sam wiek jest wskazaniem do zapisu czynności elektrycznej serca, nie do koagulogramu.",
        "e": "Palenie tytoniu obciąża układ oddechowy i krążenia, ale nie zmienia krzepnięcia w stopniu uzasadniającym badanie.",
    },
    "trap": "Kuszą choroby przewlekłe „ogólnie obciążające”. Koagulogram ma krótką, konkretną listę wskazań — i to z niej trzeba odpowiadać.",
    "takeaway": "Krzepnięcie przed zabiegiem: leki przeciwkrzepliwe, skazy krwotoczne, choroby wątroby, centralna blokada przewodowa.",
}
REVIEW["chs-03-009"] = ["dystraktory b, e — nowe, do potwierdzenia ze źródłem"]

BLOCKS["chs-03-010"] = {
    "version": 2,
    "correctReason": (
        "Immunożywienie ma zmienić odpowiedź immunologiczną jeszcze przed urazem operacyjnym, "
        "dlatego podaż argininy, glutaminy, kwasów omega-3, witamin i nukleotydów zaczyna się "
        "**5–7 dni przed zabiegiem**. Operacja nie zamyka okna korzyści, bo odpowiedź zapalna "
        "trwa dalej — preparaty podaje się jeszcze **do 5.–7. doby po zabiegu**. Rekomendacja "
        "obejmuje planowe operacje w obrębie głowy i szyi."
    ),
    "distractors": {
        "b": "Trafnie ustawia początek podaży, ale wydłuża kontynuację ponad zalecany tydzień.",
        "c": "Przenosi na immunożywienie okres 10–14 dni, zarezerwowany dla wyrównywania niedoborów energetyczno-białkowych.",
        "d": "Podwójna pomyłka: okres interwencji żywieniowej przed zabiegiem i wydłużona kontynuacja po nim.",
        "e": "Trzy tygodnie nie odpowiadają żadnemu z dwóch okien czasowych stosowanych w przygotowaniu przedoperacyjnym.",
    },
    "contrast": [
        ["", "Interwencja żywieniowa", "Immunożywienie"],
        ["Cel", "wyrównanie niedoborów energii i białka", "modulacja odpowiedzi immunologicznej"],
        ["Przed zabiegiem", "co najmniej 10–14 dni", "5–7 dni"],
        ["Po zabiegu", "wg potrzeb", "do 5.–7. doby"],
    ],
    "trap": "Dwa okna czasowe łatwo pomylić: 10–14 dni to interwencja żywieniowa, 5–7 dni to immunożywienie.",
    "takeaway": "Immunożywienie: 5–7 dni przed i do 5.–7. doby po zabiegu — arginina, glutamina, omega-3, nukleotydy.",
}
REVIEW["chs-03-010"] = ["tabela kontrastu — komórka „wg potrzeb” dla żywienia po zabiegu jest uogólnieniem, do potwierdzenia"]

BLOCKS["chs-03-011"] = {
    "version": 2,
    "correctReason": (
        "Ryzyko okołooperacyjne rośnie, gdy organizm nie zdoła zwiększyć rzutu serca i dowozu "
        "tlenu w odpowiedzi na uraz operacyjny. Miarą tej rezerwy jest wydolność czynnościowa "
        "w równoważnikach metabolicznych, a wejście na drugie piętro bez odpoczynku odpowiada "
        "**4 MET**. Chory, który zatrzymuje się po pierwszym piętrze, tego progu nie osiąga — "
        "i to rozstrzyga o zaliczeniu do grupy wysokiego ryzyka, niezależnie od wieku."
    ),
    "distractors": {
        "a": "Wiek bywa wskazaniem do zapisu czynności elektrycznej serca, ale sam nie przesądza o wysokim ryzyku.",
        "c": "Rozległa operacja rekonstrukcyjna twarzoczaszki nie należy do zabiegów najniższego ryzyka, a niskie ryzyko zabiegu i tak obniżałoby, nie podnosiło, ryzyko chorego.",
        "d": "Tolerancję wysiłku ocenia się z wywiadu — test dwóch pięter — i próba wysiłkowa nie jest do tego potrzebna.",
        "e": "Niska albumina to kryterium niedożywienia, ale winieta nie podaje jej wartości, więc nie może rozstrzygać.",
    },
    "trap": "Winieta opisuje test dwóch pięter słowami. Trzeba przełożyć „odpoczywa po pierwszym piętrze” na tolerancję poniżej 4 MET.",
    "takeaway": "Nie wchodzi na drugie piętro bez odpoczynku = poniżej 4 MET = grupa wysokiego ryzyka.",
}
REVIEW["chs-03-011"] = ["dystraktory d, e — nowe, z logiki winiety"]

BLOCKS["chs-03-012"] = {
    "version": 2,
    "correctReason": (
        "Celem przygotowania przedoperacyjnego jest optymalizacja stanu chorego, a nie "
        "zgromadzenie jak największej liczby wyników. Badania zlecane bez wskazań wykrywają "
        "odchylenia przypadkowe, które najczęściej nie zmieniają postępowania, za to opóźniają "
        "zabieg i mnożą kolejne rozpoznania. Rokowanie poprawiają działania czynne: "
        "**prehabilitacja** podnosząca wydolność czynnościową i adekwatna interwencja żywieniowa, "
        "oparte na dokładnym wywiadzie, badaniu i współpracy zespołu."
    ),
    "distractors": {
        "a": "To jedno z dwóch postępowań, które realnie poprawiają rokowanie — poprawia rezerwę, z której chory korzysta po urazie operacyjnym.",
        "b": "Wyrównanie niedożywienia zmniejsza liczbę powikłań, więc poprawia rokowanie.",
        "d": "Wywiad i badanie to podstawa oceny ryzyka; rozstrzygają, które badania dodatkowe w ogóle mają sens.",
        "e": "Współpraca anestezjologa z operatorem jest istotą zespołowej oceny przedoperacyjnej.",
    },
    "trap": "Łatwo odczytać to jako zakaz badań. Chodzi o zlecanie ich rutynowo, bez wskazań — nie o rezygnację z diagnostyki celowanej.",
    "takeaway": "Badania dodatkowe tylko celowane; rokowanie poprawiają prehabilitacja i żywienie, nie liczba wyników.",
}
REVIEW["chs-03-012"] = ["dystraktory b, e — z treści opcji"]

BLOCKS["chs-03-013"] = {
    "version": 2,
    "correctReason": (
        "Stratyfikacja ryzyka powikłań sercowych dzieli zabiegi na trzy grupy: powyżej **5%**, "
        "od 1 do 5% i poniżej **1%**. O przypisaniu decyduje spodziewany czas trwania zabiegu, "
        "utrata krwi, przesunięcia płynowe i operowana okolica. Zabiegi stomatologiczne są "
        "krótkie, mało krwawe i nie naruszają dużych przestrzeni płynowych, dlatego leżą w grupie "
        "najniższego ryzyka obok operacji okulistycznych i endokrynologicznych."
    ),
    "distractors": {
        "a": "Należy do grupy najwyższego ryzyka, razem z operacjami aorty i resekcją przełyku.",
        "c": "Mieści się w grupie pośredniej, obok przeszczepu nerki i zabiegów w obrębie głowy i szyi.",
        "d": "To zabieg długi, krwawy i z dużymi przesunięciami płynowymi — grupa powyżej 5%.",
        "e": "Przeszczep nerki jest w grupie pośredniej, od 1 do 5%.",
    },
    "contrast": [
        ["Ryzyko sercowe", "Przykłady zabiegów"],
        ["powyżej 5%", "aorta, duże naczynia, resekcja przełyku"],
        ["1–5%", "tętnice szyjne, przeszczep nerki, głowa i szyja"],
        ["poniżej 1%", "stomatologia, okulistyka, endokrynologia"],
    ],
    "trap": "Stomatologia i chirurgia głowy i szyi nie stoją w tej skali obok siebie — zabieg stomatologiczny jest w grupie najniższej, głowa i szyja w pośredniej.",
    "takeaway": "Powyżej 5%: aorta, naczynia, przełyk; 1–5%: szyjne, nerka, głowa i szyja; poniżej 1%: stomatologia, oko, endokrynologia.",
}
REVIEW["chs-03-013"] = ["dystraktor d — uzasadnienie z kryteriów przypisania (mechanizm)"]

BLOCKS["chs-03-014"] = {
    "version": 2,
    "correctReason": (
        "Instrumentalizacja dróg oddechowych to najniebezpieczniejszy moment znieczulenia "
        "ogólnego, a w chirurgii szczękowo-twarzowej ryzyko rośnie, bo pole operacyjne pokrywa "
        "się z drogą oddechową. Gdy po zniesieniu własnego oddechu nie uda się ani zaintubować, "
        "ani wentylować, ustaje wymiana gazowa. Niedotlenienie mózgu liczy się wtedy w minutach: "
        "**nieodwracalne uszkodzenie ośrodkowego układu nerwowego**, a w konsekwencji zgon."
    ),
    "distractors": {
        "b": "Hipertermia złośliwa to odrębne, uwarunkowane genetycznie powikłanie znieczulenia — nie wynika z braku wentylacji.",
        "c": "Najczęstsze zdarzenie niepożądane znieczulenia, ale jego przyczyną są leki, nie niemożność intubacji.",
        "d": "Powikłania zakrzepowo-zatorowe dotyczą okresu pooperacyjnego i nie mają związku z drożnością dróg oddechowych.",
        "e": "Nietypowe ułożenie chorego to osobny czynnik ryzyka, bez związku z wentylacją.",
    },
    "trap": "Pytanie zestawia powikłania równie prawdziwe, ale o innej przyczynie. Rozstrzyga to, co wynika z braku wentylacji, nie to, co zdarza się najczęściej.",
    "takeaway": "Nie da się zaintubować i nie da się wentylować → minuty → nieodwracalne uszkodzenie mózgu.",
}
REVIEW["chs-03-014"] = ["dystraktor b — hipertermia złośliwa jako uwarunkowana genetycznie (nowe)", "dystraktor d — nowe"]

BLOCKS["chs-03-015"] = {
    "version": 2,
    "correctReason": (
        "Ryzyko anestezjologiczne w chirurgii głowy i szyi ma własne źródła, niezależne od chorób "
        "współistniejących: nietypowe ułożenie chorego, **trudne drogi oddechowe**, podejrzenie "
        "hipertermii złośliwej u chorych małoletnich i znieczulenie prowadzone poza salą "
        "operacyjną. Wspólnym mianownikiem jest utrudniony dostęp do chorego i do jego dróg "
        "oddechowych, dlatego powikłania zdarzają się także wtedy, gdy stan ogólny nie budzi "
        "zastrzeżeń."
    ),
    "distractors": {
        "b": "Zostawia tylko pozycję, a dokłada fałsz o pomijaniu powikłań u chorych bez obciążeń.",
        "c": "Pomija nietypową pozycję chorego, która jest jednym z czterech czynników.",
        "d": "Dokłada fałszywe twierdzenie o wyprowadzaniu powikłań ze stanu zdrowia i rodzaju zabiegu, a usuwa hipertermię złośliwą u małoletnich.",
        "e": "Dokłada ten sam fałsz o chorych bez obciążeń, a kosztem tego usuwa nietypową pozycję.",
    },
    "trap": "Stwierdzenie 1 brzmi rozsądnie, ale czynniki anestezjologiczne działają niezależnie od obciążeń — zdrowy chory też ma trudne drogi oddechowe.",
    "takeaway": "Cztery czynniki anestezjologiczne: nietypowa pozycja, trudne drogi oddechowe, hipertermia złośliwa u małoletnich, znieczulenie poza salą operacyjną.",
}
REVIEW["chs-03-015"] = ["dystraktory b, c — z treści stwierdzeń"]

BLOCKS["chs-03-016"] = {
    "version": 2,
    "correctReason": (
        "Niesteroidowe leki przeciwzapalne są filarem analgezji multimodalnej, bo zmniejszają "
        "ból i zapotrzebowanie na opioidy bez ich działań niepożądanych. Cenę płaci się gdzie "
        "indziej: upośledzają czynność **płytek krwi**, sprzyjają chorobie wrzodowej, ostremu "
        "uszkodzeniu nerek i nieszczelności zespoleń. W chirurgii szczękowo-twarzowej największe "
        "znaczenie ma działanie na płytki, bo pole operacyjne jest silnie unaczynione i trudne "
        "do zaopatrzenia uciskiem."
    ),
    "distractors": {
        "a": "Uszkodzenie wątroby to ograniczenie paracetamolu, drugiego leku bezopioidowego stosowanego w tym samym celu.",
        "b": "Hiperglikemia obciąża glikokortykosteroidy, nie leki przeciwzapalne.",
        "e": "Drgawki i zespół serotoninergiczny to profil tramadolu, zwłaszcza w skojarzeniu z inhibitorami wychwytu zwrotnego serotoniny.",
    },
    "contrast": [
        ["Lek", "Wada wiodąca"],
        ["Niesteroidowe leki przeciwzapalne", "płytki krwi, wrzody, nerki, zespolenia"],
        ["Paracetamol", "uszkodzenie wątroby"],
        ["Glikokortykosteroidy", "hiperglikemia"],
        ["Tramadol", "drgawki, zespół serotoninergiczny"],
    ],
    "trap": "Każdy lek analgezji multimodalnej ma jedną wadę wiodącą i egzamin je miesza między lekami — dopasuj wadę do leku, nie do bólu.",
    "takeaway": "Leki przeciwzapalne → płytki; paracetamol → wątroba; steroidy → glikemia; tramadol → drgawki i serotonina.",
}
REVIEW["chs-03-016"] = ["dystraktor d (zawroty głowy, zaburzenia widzenia) pominięty celowo — brak pokrycia w źródle"]
