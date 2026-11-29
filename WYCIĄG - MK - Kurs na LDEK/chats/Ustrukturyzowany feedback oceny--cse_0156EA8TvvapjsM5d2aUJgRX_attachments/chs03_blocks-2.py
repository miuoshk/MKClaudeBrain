# -*- coding: utf-8 -*-
"""UFO v2.1 — CHS-03 Znieczulenie w chirurgii szczękowo-twarzowej (16 pytań).
Przebudowa tekstowa: mechanizm ≤ 3 zdania w 2–3 krótkich akapitach, łańcuch
przyczynowo-skutkowy strzałkami tam, gdzie jest przyczyna → skutek, 2–3 boldy
na kryterium i próg, dystraktory po jednym krótkim zdaniu, Zasada jedna linia.
Fakty bez zmian względem v2 (2026-09-06).
"""

BLOCKS = {}
REVIEW = {}

BLOCKS["chs-03-001"] = {
    "version": 2,
    "correctReason": (
        "Doustne suplementy pokarmowe chory pije **sam, w domu** — i z tego wynika cała ich charakterystyka.\n\n"
        "Mała objętość, dużo energii i białka, bez laktozy, glutenu, puryn i cholesterolu, warianty z błonnikiem i bez, do mieszania z dietą.\n\n"
        "Skoro chory przyjmuje je samodzielnie, **hospitalizacja nie jest warunkiem** interwencji żywieniowej — biegnie ambulatoryjnie, równolegle z diagnostyką."
    ),
    "distractors": {
        "a": "Realna zaleta: mniej objętości, więcej energii i białka.",
        "b": "Ułatwia regularne przyjmowanie — cecha, nie wada.",
        "c": "Pozwala dobrać preparat do tolerancji przewodu pokarmowego.",
        "d": "Brzmi reklamowo, ale to prawdziwa cecha tych preparatów.",
    },
    "trap": "Pytanie „nie jest”: cztery prawdy i jeden fałsz. Kusi opcja brzmiąca reklamowo — a fałszem jest hospitalizacja.",
    "takeaway": "Suplementy doustne to żywienie ambulatoryjne — szpital nie jest warunkiem.",
}
REVIEW["chs-03-001"] = ["dystraktory b, c — z treści opcji"]

BLOCKS["chs-03-002"] = {
    "version": 2,
    "correctReason": (
        "Ocena przedoperacyjna ma dwa cele: **wyłowić chorych wysokiego ryzyka** i zaplanować, jak to ryzyko obniżyć.\n\n"
        "Oba wymagają czasu → czas jest tylko przy zabiegach **planowych** → w trybie pilnym ryzyko jest wyższe i trzeba je przyjąć z góry.\n\n"
        "Ocenę robi cały zespół, nie jedna specjalność, i liczy się w niej rozległość oraz inwazyjność zabiegu."
    ),
    "distractors": {
        "b": "Zrównuje tryb pilny z planowym i pomija rozległość zabiegu — dwa fałsze.",
        "c": "Gubi cel oceny, a dokłada fałszywe zrównanie trybów.",
        "d": "Anestezjologia nie ma monopolu — ocena jest zespołowa.",
        "e": "Gubi cel oceny, dokłada monopol anestezjologii i pominięcie rozległości.",
    },
    "contrast": [
        ["Cecha", "Tryb planowy", "Tryb pilny"],
        ["Czas na optymalizację", "jest", "nie ma"],
        ["Ryzyko powikłań", "da się obniżyć odroczeniem", "wyższe, przyjęte z góry"],
    ],
    "trap": "„Jedna specjalność” brzmi wiarygodnie, bo anestezjolog kwalifikuje do znieczulenia — ale ocena ryzyka to praca zespołu.",
    "takeaway": "Ocena przedoperacyjna wyławia ryzyko i dotyczy zabiegów planowych — tylko tam jest czas, żeby je obniżyć.",
}
REVIEW["chs-03-002"] = ["dystraktory d, e — ze stwierdzeń 4 i 5"]

BLOCKS["chs-03-003"] = {
    "version": 2,
    "correctReason": (
        "**1 MET = przemiana spoczynkowa**, czyli siedzenie przed telewizorem. Kolejne progi to coraz cięższy wysiłek:\n\n"
        "1 spoczynek → **4 drugie piętro** → 7 jogging → 10 pływanie, bieganie, narty.\n\n"
        "Czwórka jest progiem decyzyjnym: kto jej nie osiąga, nie skompensuje stresu chirurgicznego i trafia do grupy wysokiego ryzyka."
    ),
    "distractors": {
        "a": "Telewizja to spoczynek — jeden równoważnik, nie cztery.",
        "c": "Jogging to siedem; dziesięć to pływanie i narty.",
        "d": "Pływanie i narty to szczyt skali — dziesięć, nie jeden.",
        "e": "Jeden MET to przemiana spoczynkowa, nie szczytowy pobór tlenu.",
    },
    "contrast": [
        ["MET", "Aktywność"],
        ["1", "spoczynek, oglądanie telewizji"],
        ["4", "wejście na drugie piętro po schodach"],
        ["7", "jogging"],
        ["10", "pływanie, bieganie, narciarstwo"],
    ],
    "trap": "Egzamin przesuwa liczby o jeden próg. Sprawdzaj każdą parę liczba–aktywność osobno.",
    "takeaway": "1 spoczynek → 4 drugie piętro (próg) → 7 jogging → 10 pływanie i narty.",
}
REVIEW["chs-03-003"] = ["dystraktory c, d — z liczb w mechanizmie"]

BLOCKS["chs-03-004"] = {
    "version": 2,
    "correctReason": (
        "Niedożywienie osłabia gojenie i odporność → należy do głównych przyczyn powikłań okołooperacyjnych.\n\n"
        "Rozpoznanie: utrata masy ciała, **BMI poniżej 18,5 kg/m²**, niska albumina — i to **przed zabiegiem**, bo wyrównanie niedoborów trwa **co najmniej 10–14 dni**.\n\n"
        "Droga podaży: dojelitowa, najchętniej doustne suplementy, które chory pije sam."
    ),
    "distractors": {
        "a": "Pomija trzy prawdy: powikłania, czas i drogę podaży.",
        "b": "Usuwa kryterium BMI i przesuwa rozpoznanie na okres po operacji.",
        "c": "Zamienia drogę dojelitową na rozpoznanie po zabiegu.",
        "e": "Wyrzuca najważniejsze: przyczynę powikłań i drogę podaży.",
    },
    "trap": "Stwierdzenie 5 jest celowo odwrócone: niedożywienie wykrywa się przed zabiegiem, bo tylko wtedy da się je wyrównać.",
    "takeaway": "BMI poniżej 18,5, utrata masy, niska albumina → wykryj przed zabiegiem → karm dojelitowo co najmniej 10–14 dni.",
}
REVIEW["chs-03-004"] = ["dystraktory a, e — ze stwierdzeń"]

BLOCKS["chs-03-005"] = {
    "version": 2,
    "correctReason": (
        "Skala ASA porządkuje chorych według stanu ogólnego i przypisuje kategoriom **orientacyjną śmiertelność**.\n\n"
        "Prostota → kategorie opisane ogólnie → przypisanie **zależy od oceniającego**.\n\n"
        "Skala pomija też rodzaj zabiegu i ryzyko samego znieczulenia, dlatego nie zastępuje oceny wydolności czynnościowej."
    ),
    "distractors": {
        "a": "Prostota jest zaletą tej skali, nie wadą.",
        "b": "Kategorie mają orientacyjne zakresy śmiertelności.",
        "c": "Kategorię przypisuje się z wywiadu i badania, bez próby wysiłkowej.",
        "d": "Obejmuje wszystkich chorych kwalifikowanych do znieczulenia, niezależnie od trybu.",
    },
    "trap": "Zamiana zalety na wadę: prostota to siła skali; słabością są nieostre kryteria i pominięcie rodzaju zabiegu.",
    "takeaway": "ASA: prosta, orientacyjna śmiertelność, ale nieostre kryteria i bez rodzaju zabiegu.",
}
REVIEW["chs-03-005"] = ["dystraktory c, d — nowe, do potwierdzenia"]

BLOCKS["chs-03-006"] = {
    "version": 2,
    "correctReason": (
        "Znieczulenie ogólne to **kontrolowana, odwracalna depresja OUN** z lekami o rozdzielonych rolach:\n\n"
        "opioid → ból; anestetyk → świadomość; lek zwiotczający (gdy uzasadnione) → łatwiejsza instrumentalizacja dróg oddechowych.\n\n"
        "Podtrzymanie: dożylnie **albo** wziewnie. Kilka leków naraz to ryzyko nieprawidłowej reakcji, dlatego **anafilaksja** jest najczęstszym zdarzeniem niepożądanym."
    ),
    "distractors": {
        "a": "Wziewne u dzieci wybiera się z braku dostępu dożylnego, nie dla szybszego wybudzenia.",
        "b": "Pomija prawdę o lekach zwiotczających.",
        "c": "Wybiera jedyny fałsz i odrzuca trzy prawdy.",
        "d": "Podtrzymanie idzie dożylnie albo wziewnie; gubi anafilaksję.",
    },
    "trap": "Znieczulenie całkowicie wziewne u dziecka to brak dostępu dożylnego, nie szybsze wybudzenie.",
    "takeaway": "Odwracalna depresja OUN; podtrzymanie dożylnie albo wziewnie; najczęstsze zdarzenie niepożądane — anafilaksja.",
}
REVIEW["chs-03-006"] = ["dystraktory b, c — ze stwierdzeń"]

BLOCKS["chs-03-007"] = {
    "version": 2,
    "correctReason": (
        "Ból pooperacyjny płynie **kilkoma drogami naraz** — blokowanie jednej wymaga dużej dawki i niesie duże ryzyko.\n\n"
        "Różne mechanizmy naraz → każdy lek w mniejszej dawce → efekty się sumują → **mniej opioidów**.\n\n"
        "Mniej opioidów znaczy mniej zaparć, świądu, depresji oddechowej i zaburzeń świadomości."
    ),
    "distractors": {
        "a": "Jeden lek w dużej dawce to przeciwieństwo multimodalności.",
        "b": "Sedacja nie jest analgezją; dokładanie opioidu to eskalacja, nie łączenie.",
        "c": "Myli cel (ból poniżej 4) ze sposobem i prowadzi do przedawkowania opioidu.",
        "e": "Ocena bólu steruje leczeniem, nie zastępuje go.",
    },
    "trap": "„Kilka” dotyczy mechanizmów działania, nie dawek ani liczby opioidów.",
    "takeaway": "Multimodalna: różne mechanizmy naraz → mniejsze dawki → mniej opioidów → mniej działań niepożądanych.",
}
REVIEW["chs-03-007"] = ["dystraktory b, e — z treści opcji"]

BLOCKS["chs-03-008"] = {
    "version": 2,
    "correctReason": (
        "Skala numeryczna porządkuje leczenie: **co najmniej 4 to ból umiarkowany**, co najmniej 6 silny, **cel: poniżej 4**.\n\n"
        "Analgezja multimodalna → mniej opioidów → mniej działań niepożądanych → **mniej monitorowania**, nie więcej.\n\n"
        "Dobór leczenia uwzględnia też ból sprzed zabiegu."
    ),
    "distractors": {
        "a": "Odwraca kierunek: mniej opioidów to mniej monitorowania.",
        "b": "Dwa fałsze: odwrócone monitorowanie i pominięty ból sprzed zabiegu.",
        "d": "Ból przewlekły sprzed zabiegu wpływa na dobór leczenia.",
        "e": "Skala numeryczna dorosłych to 0–10, nie pięć stopni; monitorowanie odwrócone.",
    },
    "trap": "Skala 0–10, nie pięciostopniowa. I kierunek: mniej opioidów → mniej monitorowania.",
    "takeaway": "Co najmniej 4 umiarkowany, co najmniej 6 silny, cel poniżej 4.",
}
REVIEW["chs-03-008"] = ["skala 0–10 — nowe, do potwierdzenia"]

BLOCKS["chs-03-009"] = {
    "version": 2,
    "correctReason": (
        "Badania przed zabiegiem zleca się **celowanie** — wynik przypadkowy rzadko zmienia postępowanie.\n\n"
        "Koagulogram tylko tam, gdzie krwawienie byłoby groźne albo niewidoczne: leki przeciwkrzepliwe, skazy krwotoczne, choroby wątroby, **centralna blokada przewodowa**.\n\n"
        "Przy blokadzie krwiak w kanale kręgowym → trwałe uszkodzenie neurologiczne."
    ),
    "distractors": {
        "a": "Cukrzyca kieruje na glikemię, elektrolity i kreatyninę, nie na krzepnięcie.",
        "b": "Nadciśnienie kieruje na ocenę krążenia i nerek, nie krzepnięcia.",
        "c": "Wiek kieruje na zapis czynności serca, nie na koagulogram.",
        "e": "Palenie obciąża oddech i krążenie, nie krzepnięcie.",
    },
    "trap": "Kuszą choroby „ogólnie obciążające”. Koagulogram ma krótką listę wskazań — odpowiadaj z niej.",
    "takeaway": "Koagulogram: leki przeciwkrzepliwe, skazy, wątroba, blokada centralna.",
}
REVIEW["chs-03-009"] = ["dystraktory b, e — nowe, do potwierdzenia"]

BLOCKS["chs-03-010"] = {
    "version": 2,
    "correctReason": (
        "Immunożywienie ma zmienić odpowiedź immunologiczną **przed urazem operacyjnym** → start **5–7 dni przed zabiegiem**.\n\n"
        "Operacja nie zamyka okna: odpowiedź zapalna trwa → podaż **do 5.–7. doby po zabiegu**.\n\n"
        "Skład: arginina, glutamina, omega-3, witaminy, nukleotydy. Dotyczy planowych operacji głowy i szyi."
    ),
    "distractors": {
        "b": "Dobry start, ale kontynuacja wydłużona ponad tydzień.",
        "c": "10–14 dni to okres interwencji żywieniowej, nie immunożywienia.",
        "d": "Podwójna pomyłka: okres żywienia przed i wydłużenie po.",
        "e": "Trzy tygodnie nie pasują do żadnego z dwóch okien.",
    },
    "contrast": [
        ["Cecha", "Interwencja żywieniowa", "Immunożywienie"],
        ["Cel", "wyrównanie niedoborów energii i białka", "modulacja odpowiedzi immunologicznej"],
        ["Przed zabiegiem", "co najmniej 10–14 dni", "5–7 dni"],
        ["Po zabiegu", "wg potrzeb", "do 5.–7. doby"],
    ],
    "trap": "Dwa okna: 10–14 dni to interwencja żywieniowa, 5–7 dni to immunożywienie.",
    "takeaway": "Immunożywienie: 5–7 dni przed → do 5.–7. doby po.",
}
REVIEW["chs-03-010"] = ["komórka „wg potrzeb” — uogólnienie, do potwierdzenia"]

BLOCKS["chs-03-011"] = {
    "version": 2,
    "correctReason": (
        "Ryzyko rośnie, gdy organizm **nie zwiększy rzutu serca i dowozu tlenu** po urazie operacyjnym.\n\n"
        "Miara rezerwy: wydolność w MET → drugie piętro bez odpoczynku = **4 MET** → odpoczynek po pierwszym piętrze = **poniżej progu**.\n\n"
        "To rozstrzyga o grupie wysokiego ryzyka, niezależnie od wieku."
    ),
    "distractors": {
        "a": "Wiek bywa wskazaniem do zapisu serca, ale sam nie przesądza o ryzyku.",
        "c": "Rozległa rekonstrukcja nie jest zabiegiem niskiego ryzyka; niskie ryzyko i tak by obniżało, nie podnosiło.",
        "d": "Tolerancję wysiłku ocenia się z wywiadu — próba wysiłkowa nie jest potrzebna.",
        "e": "Winieta nie podaje albuminy — nie może rozstrzygać.",
    },
    "trap": "Winieta opisuje test dwóch pięter słowami. „Odpoczywa po pierwszym” znaczy poniżej 4 MET.",
    "takeaway": "Nie wchodzi na drugie piętro bez odpoczynku = poniżej 4 MET = wysokie ryzyko.",
}
REVIEW["chs-03-011"] = ["dystraktory d, e — z logiki winiety"]

BLOCKS["chs-03-012"] = {
    "version": 2,
    "correctReason": (
        "Cel przygotowania: **optymalizacja stanu chorego**, nie zbiór wyników.\n\n"
        "Badania bez wskazań → odchylenia przypadkowe → nie zmieniają postępowania, za to opóźniają zabieg i mnożą rozpoznania.\n\n"
        "Rokowanie poprawiają działania czynne: **prehabilitacja** i interwencja żywieniowa, oparte na wywiadzie, badaniu i pracy zespołu."
    ),
    "distractors": {
        "a": "Poprawia rezerwę, z której chory korzysta po urazie — poprawia rokowanie.",
        "b": "Wyrównanie niedożywienia zmniejsza powikłania.",
        "d": "Wywiad i badanie rozstrzygają, które badania mają sens.",
        "e": "Współpraca to istota zespołowej oceny.",
    },
    "trap": "To nie zakaz badań — chodzi o zlecanie ich rutynowo, bez wskazań.",
    "takeaway": "Badania tylko celowane; rokowanie poprawiają prehabilitacja i żywienie.",
}
REVIEW["chs-03-012"] = ["dystraktory b, e — z treści opcji"]

BLOCKS["chs-03-013"] = {
    "version": 2,
    "correctReason": (
        "Ryzyko powikłań sercowych zabiegu: **ponad 5%**, 1–5%, **poniżej 1%**.\n\n"
        "O grupie decydują czas trwania, utrata krwi, przesunięcia płynowe i operowana okolica.\n\n"
        "Zabieg stomatologiczny jest krótki, mało krwawy, bez dużych przesunięć płynowych → grupa najniższa, obok okulistyki i endokrynologii."
    ),
    "distractors": {
        "a": "Najwyższe ryzyko, razem z aortą i przełykiem.",
        "c": "Grupa pośrednia, obok nerki oraz głowy i szyi.",
        "d": "Długi, krwawy, z przesunięciami płynowymi — ponad 5%.",
        "e": "Grupa pośrednia, 1–5%.",
    },
    "contrast": [
        ["Ryzyko sercowe", "Przykłady zabiegów"],
        ["ponad 5%", "aorta, duże naczynia, resekcja przełyku"],
        ["1–5%", "tętnice szyjne, przeszczep nerki, głowa i szyja"],
        ["poniżej 1%", "stomatologia, okulistyka, endokrynologia"],
    ],
    "trap": "Stomatologia i chirurgia głowy i szyi nie stoją obok siebie: stomatologia poniżej 1%, głowa i szyja 1–5%.",
    "takeaway": "Ponad 5%: aorta, naczynia, przełyk. 1–5%: szyjne, nerka, głowa i szyja. Poniżej 1%: stomatologia, oko, endokrynologia.",
}
REVIEW["chs-03-013"] = ["dystraktor d — z kryteriów przypisania"]

BLOCKS["chs-03-014"] = {
    "version": 2,
    "correctReason": (
        "Instrumentalizacja dróg oddechowych to najniebezpieczniejszy moment znieczulenia, a w chirurgii szczękowo-twarzowej **pole operacyjne to droga oddechowa**.\n\n"
        "Zniesiony własny oddech → nie da się zaintubować ani wentylować → ustaje wymiana gazowa → **niedotlenienie mózgu liczone w minutach**.\n\n"
        "Skutek bezpośredni: nieodwracalne uszkodzenie mózgu, potem zgon."
    ),
    "distractors": {
        "b": "Hipertermia złośliwa to odrębne, genetyczne powikłanie — nie wynika z braku wentylacji.",
        "c": "Najczęstsze zdarzenie niepożądane, ale z leków, nie z braku intubacji.",
        "d": "Powikłanie pooperacyjne, bez związku z drogami oddechowymi.",
        "e": "Osobny czynnik ryzyka — ułożenie, nie wentylacja.",
    },
    "trap": "Pytanie zestawia powikłania prawdziwe, lecz o innej przyczynie. Rozstrzyga skutek braku wentylacji, nie częstość.",
    "takeaway": "Nie da się zaintubować ani wentylować → minuty → nieodwracalne uszkodzenie mózgu.",
}
REVIEW["chs-03-014"] = ["dystraktory b, d — nowe"]

BLOCKS["chs-03-015"] = {
    "version": 2,
    "correctReason": (
        "Ryzyko anestezjologiczne w chirurgii głowy i szyi ma **własne źródła**, niezależne od chorób współistniejących:\n\n"
        "nietypowa pozycja, **trudne drogi oddechowe**, hipertermia złośliwa u małoletnich, znieczulenie poza salą operacyjną.\n\n"
        "Wspólny mianownik: utrudniony dostęp do chorego i jego dróg oddechowych → powikłania zdarzają się także u zdrowych."
    ),
    "distractors": {
        "b": "Zostawia pozycję, dokłada fałsz o chorych bez obciążeń.",
        "c": "Pomija nietypową pozycję — jeden z czterech czynników.",
        "d": "Dokłada fałsz o stanie zdrowia, usuwa hipertermię u małoletnich.",
        "e": "Ten sam fałsz o chorych bez obciążeń, bez pozycji.",
    },
    "trap": "Stwierdzenie 1 brzmi rozsądnie, ale zdrowy chory też ma trudne drogi oddechowe.",
    "takeaway": "Cztery czynniki: pozycja, drogi oddechowe, hipertermia u małoletnich, znieczulenie poza salą.",
}
REVIEW["chs-03-015"] = ["dystraktory b, c — ze stwierdzeń"]

BLOCKS["chs-03-016"] = {
    "version": 2,
    "correctReason": (
        "NLPZ to filar analgezji multimodalnej: mniej bólu i mniej opioidów bez ich działań niepożądanych.\n\n"
        "Cena: **upośledzenie płytek krwi**, wrzody, uszkodzenie nerek, nieszczelność zespoleń.\n\n"
        "W chirurgii szczękowo-twarzowej liczy się najbardziej działanie na płytki: pole jest **silnie unaczynione** i trudne do ucisku."
    ),
    "distractors": {
        "a": "Wątroba to ograniczenie paracetamolu.",
        "b": "Hiperglikemia obciąża glikokortykosteroidy.",
        "e": "Drgawki i zespół serotoninergiczny to tramadol, zwłaszcza z inhibitorami wychwytu serotoniny.",
    },
    "contrast": [
        ["Lek", "Wada wiodąca"],
        ["NLPZ", "płytki krwi, wrzody, nerki, zespolenia"],
        ["Paracetamol", "uszkodzenie wątroby"],
        ["Glikokortykosteroidy", "hiperglikemia"],
        ["Tramadol", "drgawki, zespół serotoninergiczny"],
    ],
    "trap": "Każdy lek ma jedną wadę wiodącą, a egzamin je miesza — dopasuj wadę do leku.",
    "takeaway": "NLPZ → płytki; paracetamol → wątroba; steroidy → glikemia; tramadol → drgawki i serotonina.",
}
REVIEW["chs-03-016"] = ["dystraktor d pominięty — brak pokrycia w źródle"]
