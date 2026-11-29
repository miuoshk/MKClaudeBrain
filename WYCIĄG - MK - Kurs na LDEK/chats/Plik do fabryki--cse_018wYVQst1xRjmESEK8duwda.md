# Plik do fabryki

## Human

<uploaded_files>
<file><file_path>HANDOVERNASTEPNEOKNO.md</file_path><file_uuid>3e88f7b6-21da-4457-901d-a8fce00c12e8</file_uuid></file>
</uploaded_files>

siermano. ogarnij ten plik do fabryki i zaraz dzialamy

[attachment: HANDOVERNASTEPNEOKNO.md]

## Assistant

_[Claude used Bash]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Bash]_

Siemano, ogarnięte. Sczytałem handover, `STAN-ZAC10.md` i stan środowiska z Projektu. Krótko, co wiem:

**ZAC-10 (etiologia próchnicy)** — zamknięty: 84 pytania, 4 tury, ślepa recenzja 100% zgodności klucza, 3 poprawki naniesione, zbiorczy SQL dostarczony. Wg Twojej ostatniej informacji z dzisiaj — już zaimportowany do Supabase. Traktuję to jako zrobione, nie jako otwarty temat.

**Ważna rzecz, o której musisz wiedzieć zanim ruszymy**: sandbox jest kompletnie pusty — nie ma nawet katalogu `~/fabryka-ldek/`, nie tylko starej wersji. Dobra wiadomość: skille `ldek-fabryka` i `ldek-eksport` (z całym kodem narzędzi) są zainstalowane na koncie i widzę je na dysku, więc silnik fabryki działa. Zła wiadomość: nie ma żadnego materiału źródłowego, rejestru pytań ani `CLAUDE.md` z 12-krokową procedurą — to wszystko trzeba by odtwarzać, a w Projekcie leżą tylko dokumenty stanu i finalne pliki ZAC-10, nie cały scaffolding (rejestr.json, materiały .txt itd.). To nie problem, jeśli lecimy z nowym rozdziałem — po prostu zacznę od zera z Twoim materiałem, tak jak zawsze na starcie.

Powiedz, co robimy:

**Claude asked:** Co teraz robimy w fabryce?
- Nowy rozdział: Wgrywasz materiał źródłowy (raw txt/PDF/docx nowego rozdziału) i lecimy od kroku 1 (lokalizatory, plan tur, pisanie pytań).
- Coś przy ZAC-10: Chcesz jeszcze coś dograć/poprawić przy rozdziale 10 (mimo że wg Ciebie jest już zaimportowany).
- Inne / muszę pomyśleć: Powiedz mi wprost, o co chodzi — nie zgaduję.

Jasne, czekam na materiał. Wgraj plik nowego rozdziału (raw OCR/skrypt/podręcznik) — jak przyleci, zanim zacznę wstawiać lokalizatory, sprawdzę tylko w Projekcie jaki jest najwyższy dotychczasowy numer tematu (żeby numeracja nie kolidowała) i przelecę przez `CLAUDE.md` skilla co do kroku 1. Rzucaj plik, jak będziesz gotowy.

## Human

<uploaded_files>
<file><file_path>14_Leczenie_prochnicy_CZYSTY_TEKST.txt</file_path><file_uuid>0999b6f6-74c5-401a-82f9-079d525f9660</file_uuid></file>
</uploaded_files>

[attachment: 14_Leczenie_prochnicy_CZYSTY_TEKST.txt]

## Assistant

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

Materiał jest spory — **21 412 słów** (dla porównania ZAC-10 miał 9584, czyli to ponad **2x więcej**). Zanim zacznę wstawiać lokalizatory, muszę ustalić z Tobą kilka rzeczy, żeby nie strzelić w kolano na starcie:

**Claude asked:** Najwyższy zrobiony temat to ZAC-10 (Etiologia próchnicy). Ten materiał ("14 Leczenie próchnicy", Kaczmarek/Grzebieluch) robimy jako ZAC-11?
- Tak, ZAC-11: Następny w kolejce po etiologii — naturalna kontynuacja (ta sama para autorów).
- Inny numer/nazwa: Powiesz mi jaki numer lub etykietę chcesz zamiast domyślnego ZAC-11.

**Claude asked:** Materiał jest 2x większy niż ZAC-10 — przy regule 1 pytanie/110 słów to ~190 pytań, czyli ok. 7 tur zamiast 4. Jak to rozbić?
- Całość jako ZAC-11: Jeden temat, więcej tur (~7). Trzymamy się zasady 1 pyt./110 słów, tniemy tylko na granicach podrozdziałów.
- Podziel na dwa tematy: Np. ZAC-11 = opracowanie ubytków wg Blacka/MID, ZAC-12 = materiały odtwórcze + zmiany niepróchnicowe (erozja/abrazja/hipoplazja). Ustalę dokładny podział po przeczytaniu całości.
- Mniej pytań, wybiórczo: Nie chcesz pełnego pokrycia 1:110 — powiedz ile pytań i z jakiego zakresu, a resztę materiału świadomie pomijamy.

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Projects]_

_[Claude used Bash]_

Materiał gotowy — **61 lokalizatorów, prep_source.py zielony, kontrola słów zgodna co do joty** (żadne słowo oryginału nie ruszone). Zapisałem szczegóły do `STAN-ZAC14.md` w Projekcie.

Rozpisałem podział na tury wg granic podrozdziałów (21 149 słów treści → przy regule 1 pyt./110 słów to **~190 pytań w 10 turach**, żeby żadna nie przekroczyła 30):

| Tura | Zakres | Temat | ~słów | ~pytań |
|---|---|---|---|---|
| 1 (pilot) | 14.1–14.3 | Klasyfikacja Blacka, fazy, koncepcja MID | 900 | 8 |
| 2 | 14.4–14.4.4 | Fazy I–IV (otwarcie, zarys, zębina, kształt oporowy) | 2250 | 20 |
| 3 | 14.4.5–14.4.9 | Fazy V–IX (brzegi, retencja, materiał, przemycie, wypełnienie) | 2336 | 21 |
| 4 | 14.4.10–14.4.12 | Odtwarzanie ściany, amalgamat, kompozyt | 2555 | 23 |
| 5 | 14.4.13–14.4.18 | Ormocery/kompomery/GIC/RMGIC/giomer, faza X | 1006 | 9 |
| 6 | 14.5–14.9 | Aspekty kliniczne, retencja, rozległe ubytki, przyszyjkowe | 2129 | 19 |
| 7 | 14.10–14.16 | Odbudowa estetyczna, warstwowa, polimeryzacja, pośrednie | 2816 | 25 |
| 8 | 14.17–14.33 | Leczenie nieinwazyjne/MI (fluor, CPP-ACP, laser, ozon...) | 2902 | 26 |
| 9 | 14.34–14.39 | Klasyfikacja site-stage, próchnica styczna | 3293 | 30 |
| 10 | 14.40–14.43 | Zmiany niepróchnicowe, naprawa/wymiana wypełnień | 962 | 9 |

To pierwszy batch z tego materiału, więc zgodnie z zasadą fabryki lecę teraz z **pilotażem tury 1** (8 pytań) — pokażę Ci je do akceptacji, zanim ruszę z resztą.

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Bash]_

**Claude created `zac14-t1-batch01.txt`**

```
ID: ZAC14-001
TEMAT: ZAC-14
TYP: T-UZUP
POZIOM: trudne

PYTANIE:
Wyboru materiału do wypełnienia ostatecznego ubytku próchnicowego dokonuje się z uwzględnieniem:

A. rodzaju znieczulenia, umiejscowienia ubytku, jego rozległości i głębokości oraz kosztu wypełnienia
B. pochodzenia ubytku, umiejscowienia na zębie, jego rozległości i głębokości, warunków okluzji, wieku pacjenta, oczekiwań estetycznych oraz kosztu wypełnienia
C. pochodzenia i umiejscowienia ubytku, jego rozległości i głębokości, usytuowania względem dziąsła oraz warunków okluzji i kosztu wypełnienia
D. wyłącznie rozległości i głębokości ubytku oraz jego umiejscowienia względem kieszonki dziąsłowej
E. rodzaju znieczulenia, stopnia współpracy pacjenta oraz kosztu wypełnienia

KLUCZ: c

WYJAŚNIENIE:
Wybór materiału do wypełnienia ostatecznego jest decyzją wieloczynnikową, nie sprowadza się do pojedynczego kryterium. Rozstrzygają łącznie: **pochodzenie i umiejscowienie ubytku**, jego **rozległość i głębokość**, **usytuowanie względem kieszonki dziąsłowej**, **warunki okluzji** oraz koszt wypełnienia. Dodanie do tej listy czynnika niezwiązanego bezpośrednio z samym ubytkiem, takiego jak wiek pacjenta czy rodzaj znieczulenia, poszerza kryteria poza to, co faktycznie decyduje o wyborze materiału odtwórczego — brzmi wiarygodnie, ale miesza dwie różne kategorie decyzji klinicznych. Pominięcie któregokolwiek z wymienionych elementów, na przykład sprowadzenie wyboru wyłącznie do rozległości i głębokości, tworzy niepełny, zbyt wąski zestaw kryteriów.

PROJEKT:
encja: kryteria wyboru materiału do wypełnienia ostatecznego
dowód: [14.3] "Wybór materiału powinien uwzględniać pochodzenie ubytku, umiejscowienie na zębie i powierzchni, rozległość i głębokość, usytuowanie względem kieszonki dziąsłowej, warunki okluzji i koszt wypełnienia."
A: mutacja=zakres | kotwica=trzy realne kryteria są obecne | granica=rodzaj znieczulenia nie jest kryterium doboru materiału
B: mutacja=zakres (dołożone kryteria) | kotwica=wszystkie prawdziwe kryteria są obecne | granica=wiek pacjenta i oczekiwania estetyczne nie figurują w tej liście
C: KLUCZ
D: mutacja=zakres (zawężony) | kotwica=dwa z realnych kryteriów są obecne | granica=pomija pochodzenie, umiejscowienie na powierzchni, okluzję i koszt
E: mutacja=zakres | kotwica=koszt jest realnym kryterium | granica=rodzaj znieczulenia i współpraca pacjenta nie są kryteriami doboru materiału

---

ID: ZAC14-002
TEMAT: ZAC-14
TYP: T-ZEST
POZIOM: średnie

PYTANIE:
Oceń poprawność stwierdzeń dotyczących klasyfikacji ubytków próchnicowych według Blacka:

1) klasa II obejmuje ubytki rozpoczynające się na powierzchniach żujących zębów przedtrzonowych i trzonowych
2) klasa III obejmuje ubytki rozpoczynające się na powierzchniach stycznych zębów przednich z zachowaniem kąta siecznego
3) klasa V obejmuje wyłącznie ubytki rozpoczynające się na powierzchni wargowej zębów przednich
4) klasyfikacja Blacka uwzględnia ocenę zaawansowania zmiany próchnicowej oraz próchnicy wtórnej
5) klasę VI, ze względu na rzadkość występowania próchnicy w tej lokalizacji, na ogół pomija się w klasyfikacji klinicznej

A. 2 i 3
B. tylko 2
C. 1 i 5
D. 1, 2 i 4
E. 2 i 5

KLUCZ: e

WYJAŚNIENIE:
Klasyfikacja Blacka porządkuje ubytki według **umiejscowienia**, nie według głębokości czy rokowania. Klasa III obejmuje powierzchnie styczne zębów przednich **z zachowaniem kąta siecznego** — to rozróżnienie oddziela ją od klasy IV, w której kąt sieczny zostaje utracony. Klasę VI pomija się w praktyce klinicznej, bo próchnica na brzegach siecznych i szczytach guzków występuje rzadko dzięki naturalnemu samooczyszczaniu tych powierzchni. Pułapką jest przypisanie klasie II powierzchni żujących, które w rzeczywistości należą do klasy I, oraz zawężenie klasy V wyłącznie do zębów przednich, mimo że obejmuje ona wszystkie grupy zębowe. Klasyfikacja Blacka jest też celowo ograniczona — nie ocenia zaawansowania zmiany, próchnicy korzenia ani próchnicy wtórnej.

PROJEKT:
encja: klasyfikacja ubytków próchnicowych wg Blacka
prawda: 2, 5
fałsz: 1 — [14.1] "Klasa II – ubytki rozpoczynające się na powierzchniach stycznych zębów przedtrzonowych i trzonowych.";
       3 — [14.1] "Klasa V – ubytki rozpoczynające się na 1/3 przydziąsłowej części powierzchni wargowej/policzkowej i podniebiennej/językowej wszystkich zębów.";
       4 — [14.1] "Klasyfikacja ta nie obejmuje oceny zaawansowania zmiany próchnicowej, próchnicy korzenia, próchnicy wtórnej i leczenia ubytków twardych tkanek niepróchnicowego (niebakteryjnego) pochodzenia."
dowód: [14.1] "Klasa III – ubytki rozpoczynające się na powierzchniach stycznych zębów przednich (zębów siecznych i kłów) z zachowaniem kąta siecznego."
A: mutacja=podmiana pozycji 5 na 3 | kotwica=oba dotyczą zawężenia/wyjątku klasyfikacyjnego | granica=pozycja 3 jest fałszywa, pozycja 5 prawdziwa
B: mutacja=usunięcie pozycji 5 | kotwica=pozycja 2 sama w sobie jest prawdziwa | granica=pomija drugie prawdziwe stwierdzenie o klasie VI
C: mutacja=podmiana pozycji 2 na 1 | kotwica=obie dotyczą klas o niskich numerach | granica=pozycja 1 jest fałszywa, pozycja 2 prawdziwa
D: mutacja=podmiana pozycji 5 na 1, 4 | kotwica=trzy pozycje brzmią jak spójny zestaw faktów o klasyfikacji | granica=pozycje 1 i 4 są fałszywe
E: KLUCZ

---

ID: ZAC14-003
TEMAT: ZAC-14
TYP: T-UZUP
POZIOM: bardzo trudne

PYTANIE:
Podczas opracowania ubytku klasy II u dorosłego pacjenta na powierzchni stycznej zęba sąsiedniego stwierdzono początkową zmianę próchnicową w postaci białej plamy, bez klinicznie widocznego ubytku. Na zdjęciu rentgenowskim nie stwierdzono cech demineralizacji zębiny w tym miejscu. Postępowaniem z wyboru wobec tej zmiany jest:

A. remineralizacja zmiany z kontrolą kliniczną i radiologiczną po upływie 3–6 miesięcy
B. natychmiastowe opracowanie ubytku i wypełnienie materiałem kompozytowym mimo braku ubytku widocznego klinicznie
C. remineralizacja zmiany z kontrolą radiologiczną po upływie 12 miesięcy, bez wcześniejszej oceny klinicznej
D. wyłącznie obserwacja kliniczna zmiany, bez wykonywania kontrolnego zdjęcia rentgenowskiego
E. natychmiastowe opracowanie ubytku z założeniem podkładu ochronnego i wypełnieniem materiałem kompozytowym, niezależnie od wyniku kontroli radiologicznej zębiny

KLUCZ: a

WYJAŚNIENIE:
Zmiana w postaci **białej plamy**, bez towarzyszącej demineralizacji zębiny widocznej radiologicznie, oznacza wczesny, jeszcze odwracalny etap procesu próchnicowego, sprzed powstania ubytku tkanek twardych. Postępowaniem z wyboru jest więc **remineralizacja**, a nie opracowanie mechaniczne — interwencja chirurgiczna na tym etapie oznaczałaby poświęcenie tkanki, którą wciąż można uratować. Kontrola musi być dwuskładnikowa (kliniczna i radiologiczna) i przeprowadzona po **3–6 miesiącach**: krótszy odstęp nie pozwala ocenić dynamiki zmiany, a wydłużenie go do 12 miesięcy przy jednoczesnej rezygnacji z oceny klinicznej opóźnia wykrycie ewentualnej progresji. Najsilniejszą pułapką jest wariant łączący od razu opracowanie, podkład i wypełnienie — brzmi jak postępowanie "na wszelki wypadek", ale niepotrzebnie poświęca zdrową tkankę zęba wbrew zasadzie maksymalnego jej zachowania.

PROJEKT:
encja: postępowanie z wczesną, przedubytkową zmianą próchnicową (plamą) na powierzchni stycznej
dowód: [14.3] "Często na sąsiednim zębie występuje początkowa zmiana próchnicowa w postaci plamy. Gdy na zdjęciu rentgenowskim nie dostrzega się demineralizacji zębiny, przeprowadza się remineralizację z następczą kontrolą kliniczną i radiologiczną po upływie 3–6 miesięcy."
A: KLUCZ
B: mutacja=inwazyjność | kotwica=czujność wobec sąsiedniego ubytku jest uzasadniona | granica=zmiana bez ubytku klinicznego nie kwalifikuje się do opracowania
C: mutacja=czas kontroli | kotwica=remineralizacja jako metoda jest poprawna | granica=kontrola po 3–6, nie po 12 miesiącach, i musi obejmować ocenę kliniczną
D: mutacja=zakres kontroli | kotwica=obserwacja kliniczna jest częścią prawidłowego postępowania | granica=kontrola musi być też radiologiczna, nie wyłącznie kliniczna
E: mutacja=inwazyjność (długa pułapka) | kotwica=szczegółowość i "kompletność" procedury brzmi bezpiecznie | granica=opracowanie i wypełnienie zmiany bez ubytku jest niepotrzebną utratą tkanek zęba

---

ID: ZAC14-004
TEMAT: ZAC-14
TYP: T-OCEN
POZIOM: trudne

PYTANIE:
Zależność między minimalnie interwencyjną stomatologią a minimalnie inwazyjną stomatologią (mikrostomatologią) polega na tym, że:

A. oba terminy są synonimami i określają tożsamy zakres postępowania klinicznego
B. minimalnie inwazyjna stomatologia jest pojęciem szerszym, obejmującym całość działań od profilaktyki po leczenie chirurgiczne
C. minimalnie interwencyjna stomatologia dotyczy wyłącznie technicznego sposobu wykonania opracowania ubytku, a mikrostomatologia obejmuje edukację pacjenta
D. minimalnie inwazyjna stomatologia (mikrostomatologia) jest częścią minimalnie interwencyjnej stomatologii i promuje jak najmniej inwazyjne wykonanie leczenia we wszystkich specjalnościach
E. minimalnie interwencyjna stomatologia jest częścią minimalnie inwazyjnej stomatologii, ograniczoną wyłącznie do zabiegów odtwórczych w zębach bocznych

KLUCZ: d

WYJAŚNIENIE:
Zależność między obiema koncepcjami jest **hierarchiczna, nie równorzędna**. Minimalnie interwencyjna stomatologia to szerszy program obejmujący całość postępowania — od profilaktyki i edukacji pacjenta po samo leczenie — natomiast minimalnie inwazyjna stomatologia, czyli **mikrostomatologia**, jest jej **częścią składową**, odnoszącą się konkretnie do sposobu technicznego wykonania zabiegu, gdy leczenie jest już niezbędne. Odwrócenie tej relacji jest błędem szczególnie łatwym do popełnienia, bo oba polskie terminy brzmią niemal identycznie ("interwencyjna" wobec "inwazyjna"), mimo odmiennego zakresu znaczeniowego. Traktowanie ich jako synonimów albo przypisywanie edukacji pacjenta wyłącznie mikrostomatologii miesza poziom ogólnej strategii z poziomem samego wykonania zabiegu.

PROJEKT:
encja: relacja między minimalnie interwencyjną a minimalnie inwazyjną stomatologią
dowód: [14.3] "Zatem minimalnie inwazyjna stomatologia (minimal invasive dentistry – MID), zwana też mikrostomatologią (micro dentistry), jest częścią minimalnie interwencyjnej stomatologii promującą takie leczenie we wszystkich specjalnościach stomatologicznych."
A: mutacja=relacja (fałszywa tożsamość) | kotwica=oba terminy brzmią bardzo podobnie | granica=jeden jest częścią drugiego, nie synonimem
B: mutacja=relacja (odwrócona hierarchia) | kotwica=jeden z terminów faktycznie jest szerszy | granica=to interwencyjna, nie inwazyjna, jest pojęciem nadrzędnym
C: mutacja=relacja (odwrócone przypisanie zakresu) | kotwica=oba terminy rzeczywiście różnią się zakresem | granica=to interwencyjna obejmuje edukację, a inwazyjna dotyczy techniki wykonania — role są zamienione
D: KLUCZ
E: mutacja=relacja (odwrócona hierarchia, długa pułapka) | kotwica=brzmi precyzyjnie dzięki dodanemu zawężeniu | granica=hierarchia jest odwrócona, a zawężenie do zębów bocznych jest wymyślone

---

ID: ZAC14-005
TEMAT: ZAC-14
TYP: T-ZEST
POZIOM: średnie

PYTANIE:
Oceń poprawność stwierdzeń dotyczących koncepcji minimalnie interwencyjnej stomatologii (MID):

1) podstawą MID jest remineralizacja zmiany próchnicowej przebiegającej bez ubytku tkanek twardych
2) celem MID jest wyłączne chirurgiczne usunięcie zmienionych próchnicowo tkanek i ich odbudowa materiałem wypełniającym
3) do działań MID należy naprawa istniejącego wypełnienia zamiast jego całkowitej wymiany
4) redukcja liczby bakterii próchnicotwórczych ogranicza ryzyko dalszej demineralizacji i powstania ubytku tkanek
5) kontrola przebiegu choroby próchnicowej stanowi jedno z działań uwzględnianych w koncepcji MID

A. 1, 3, 4 i 5
B. 1, 2, 3 i 5
C. 1, 2 i 4
D. 1 i 4
E. 2, 3, 4 i 5

KLUCZ: a

WYJAŚNIENIE:
Koncepcja minimalnie interwencyjnej stomatologii opiera się na **czterech** konkretnych działaniach: remineralizacji zmiany bez ubytku tkanek, redukcji bakterii próchnicotwórczych, naprawie wypełnienia zamiast jego wymiany oraz kontroli przebiegu choroby próchnicowej. Fałszywym elementem jest przypisanie jej wyłącznie chirurgicznego, inwazyjnego schematu — to opis podejścia **sprzed** wprowadzenia MID, które miało zastąpić rutynowe, szerokie wycinanie tkanek postępowaniem możliwie najmniej inwazyjnym tam, gdzie leczenie jest konieczne. Cztery prawdziwe działania tworzą spójną całość: od zapobiegania progresji zmiany, przez ograniczenie przyczyny bakteryjnej, po oszczędne postępowanie z już istniejącym wypełnieniem.

PROJEKT:
encja: cztery działania koncepcji minimalnie interwencyjnej stomatologii (MID)
prawda: 1, 3, 4, 5
fałsz: 2 — [14.3] "Polega ona na jak najwcześniejszym wykryciu pierwotnej zmiany próchnicowej i leczeniu jej za pomocą minimalnie inwazyjnej i optymalnej dla pacjenta metody naprawy uszkodzenia spowodowanego chorobą próchnicową."
dowód: [14.3] "Jest oparta na czterech działaniach: 1) remineralizacji zmiany próchnicowej bez ubytku tkanek, 2) redukcji bakterii próchnicotwórczych w celu eliminacji ryzyka dalszej demineralizacji zmiany i powstania ubytku tkanek, 3) naprawie wypełnienia zamiast jego wymiany i 4) kontroli choroby próchnicowej."
A: KLUCZ
B: mutacja=podmiana pozycji 4 na 2 | kotwica=cztery pozycje sprawiają wrażenie kompletnego zestawu | granica=pozycja 2 jest fałszywa, pozycja 4 prawdziwa
C: mutacja=podmiana pozycji 3, 5 na 2 | kotwica=trzy pozycje brzmią spójnie jako opis MID | granica=pozycja 2 jest fałszywa, pozycje 3 i 5 prawdziwe
D: mutacja=usunięcie pozycji 3, 5 | kotwica=dwie pozostawione pozycje są prawdziwe | granica=pomija dwa z czterech realnych działań MID
E: mutacja=podmiana pozycji 1 na 2 | kotwica=cztery pozycje sprawiają wrażenie kompletnego zestawu | granica=pozycja 2 jest fałszywa, pozycja 1 prawdziwa

---

ID: ZAC14-006
TEMAT: ZAC-14
TYP: T-UZUP
POZIOM: trudne

PYTANIE:
Celem wypełnienia ubytku próchnicowego nie jest:

A. usunięcie zmienionych chorobowo tkanek i zatrzymanie procesu próchnicowego
B. całkowite wyeliminowanie ryzyka próchnicy wtórnej dzięki bakteriobójczym właściwościom materiału
C. odtworzenie integralności powierzchni zęba
D. przywrócenie funkcji i estetyki zęba
E. zachowanie żywej i zdrowej miazgi

KLUCZ: b

WYJAŚNIENIE:
Wypełnienie zęba realizuje **cztery** zdefiniowane cele: usunięcie zmienionych chorobowo tkanek z zatrzymaniem procesu próchnicowego, odtworzenie integralności powierzchni zęba, przywrócenie funkcji i estetyki oraz **zachowanie żywej, zdrowej miazgi**. Całkowite wyeliminowanie ryzyka próchnicy wtórnej dzięki bakteriobójczym właściwościom materiału nie figuruje wśród tych celów — żaden dostępny materiał wypełniający nie daje takiej gwarancji, a ryzyko próchnicy wtórnej zależy przede wszystkim od szczelności wypełnienia i higieny jamy ustnej, nie od samego materiału. To pułapka typu "brzmi słusznie": bakteriobójcze działanie części materiałów jest zjawiskiem realnym, ale nie jest zdefiniowanym celem wypełnienia w takim sensie, w jakim są nim pozostałe cztery punkty.

PROJEKT:
encja: cele wypełnienia ubytku próchnicowego (pytanie negatywne)
dowód: [14.3] "Wypełnienie zęba ma na celu: 1) usunięcie zmienionych tkanek i zatrzymanie procesu chorobowego, 2) odtworzenie integralności powierzchni zęba, 3) przywrócenie funkcji i estetyki i 4) zachowanie żywej, zdrowej miazgi."
A: mutacja=— (stwierdzenie prawdziwe, foil) | kotwica=dosłowny pierwszy cel z listy | granica=—
B: KLUCZ
C: mutacja=— (stwierdzenie prawdziwe, foil) | kotwica=dosłowny drugi cel z listy | granica=—
D: mutacja=— (stwierdzenie prawdziwe, foil) | kotwica=dosłowny trzeci cel z listy | granica=—
E: mutacja=— (stwierdzenie prawdziwe, foil) | kotwica=dosłowny czwarty cel z listy | granica=—

---

ID: ZAC14-007
TEMAT: ZAC-14
TYP: T-ZEST
POZIOM: trudne

PYTANIE:
Oceń poprawność stwierdzeń dotyczących faz opracowania i wypełniania ubytku według Blacka:

1) fazy I–VI opracowania ubytku obejmują otwarcie ubytku, nadanie zarysu, usunięcie zębiny próchnicowej, nadanie kształtu oporowego, opracowanie brzegów szkliwa oraz nadanie kształtu retencyjnego
2) fazy VII i VIII, czyli wybór materiału oraz przemycie i osuszenie ubytku, są związane bezpośrednio z wypełnianiem ubytku
3) fazy IX i X, czyli wypełnienie ubytku oraz wykończenie wypełnienia, są związane z wypełnianiem ubytku
4) metodyka Blacka wyróżnia dziewięć kolejnych faz opracowania i wypełniania ubytku próchnicowego
5) faza VII, czyli wybór materiału i jego przygotowanie, poprzedza fazę przemycia i osuszenia ubytku

A. 1, 4 i 5
B. 1, 3 i 5
C. 2 i 5
D. tylko 1
E. 3, 4 i 5

KLUCZ: b

WYJAŚNIENIE:
Metodyka Blacka obejmuje **dziesięć**, nie dziewięć, kolejnych faz (I–X), pogrupowanych w trzy funkcjonalne bloki: fazy I–VI dotyczą samego opracowania ubytku, fazy VII–VIII to czynności **przygotowawcze** do wypełniania, a dopiero fazy IX–X są bezpośrednio związane z wypełnianiem. Pułapką jest przesunięcie faz VII i VIII do etapu wypełniania — brzmi logicznie, bo obie dotyczą materiału, ale źródło wyraźnie oddziela przygotowanie od samego aktu wypełnienia. Kolejność liter rzymskich odzwierciedla kolejność wykonania, więc faza VII (wybór materiału) z definicji poprzedza fazę VIII (przemycie i osuszenie).

PROJEKT:
encja: grupowanie i liczba faz opracowania ubytku wg Blacka
prawda: 1, 3, 5
fałsz: 2 — [14.2] "Fazy od I do VI dotyczą opracowywania ubytku, fazy VII i VIII obejmują czynności przygotowawcze do wypełniania, a fazy IX i X są związane z wypełnianiem ubytku.";
       4 — [14.2] "I – otwarcie ubytku, II – nadanie ubytkowi zarysu, III – usunięcie zębiny próchnicowej, IV – nadanie kształtu oporowego, V – opracowanie brzegów szkliwa, VI – nadanie kształtu retencyjnego, VII – wybór materiału i jego przygotowanie, VIII – przemycie i osuszenie ubytku, IX – wypełnienie ubytku, X – wykończenie wypełnienia."
dowód: [14.2] "Fazy od I do VI dotyczą opracowywania ubytku, fazy VII i VIII obejmują czynności przygotowawcze do wypełniania, a fazy IX i X są związane z wypełnianiem ubytku."
A: mutacja=podmiana pozycji 3 na 4 | kotwica=trzy pozycje sprawiają wrażenie spójnego opisu | granica=pozycja 4 jest fałszywa, pozycja 3 prawdziwa
B: KLUCZ
C: mutacja=podmiana pozycji 1, 3 na 2 | kotwica=pozycja 5 sama w sobie jest prawdziwa | granica=pozycja 2 jest fałszywa
D: mutacja=usunięcie pozycji 3, 5 | kotwica=pozycja 1 sama w sobie jest prawdziwa | granica=pomija dwa dalsze prawdziwe stwierdzenia
E: mutacja=podmiana pozycji 1 na 4 | kotwica=trzy pozycje sprawiają wrażenie spójnego opisu | granica=pozycja 4 jest fałszywa, pozycja 1 prawdziwa

---

ID: ZAC14-008
TEMAT: ZAC-14
TYP: T-OCEN
POZIOM: trudne

PYTANIE:
Które stwierdzenie prawidłowo opisuje zależność między oceną ryzyka choroby próchnicowej a oceną aktywności zmiany próchnicowej w planowaniu leczenia?

A. ocena ryzyka choroby próchnicowej u pacjenta zastępuje potrzebę oceny aktywności poszczególnych zmian
B. ocena aktywności zmiany próchnicowej dotyczy wyłącznie pacjenta jako całości, a nie pojedynczego ogniska
C. w planowaniu leczenia istotna jest zarówno ocena ryzyka choroby próchnicowej u pacjenta, jak i niezależna ocena aktywności każdej zmiany
D. ocena aktywności zmiany jest nadrzędna wobec oceny ryzyka i całkowicie ją zastępuje we współczesnym podejściu
E. obie oceny są tożsame i opierają się na tych samych kryteriach klinicznych

KLUCZ: c

WYJAŚNIENIE:
Współczesne planowanie leczenia próchnicy wymaga **dwóch niezależnych ocen**: ryzyka choroby próchnicowej u danego pacjenta oraz aktywności każdej konkretnej zmiany. Źródło podkreśla to spójnikiem "nie tylko… lecz także" — obie oceny są **komplementarne**, żadna nie zastępuje drugiej ani nie jest wobec niej nadrzędna. Zamiana ich ról, na przykład przypisanie oceny aktywności całemu pacjentowi zamiast pojedynczej zmianie, albo twierdzenie, że są tożsame, myli dwa odrębne poziomy diagnostyczne, na których opiera się zindywidualizowane, bardziej "biologiczne" podejście do leczenia.

PROJEKT:
encja: relacja między oceną ryzyka choroby próchnicowej a oceną aktywności zmiany
dowód: [14.3] "W planowaniu i wyborze metod leczenia istotna jest ocena nie tylko ryzyka choroby próchnicowej u danego pacjenta, lecz także ocena aktywności każdej zmiany."
A: mutacja=relacja (fałszywe podporządkowanie) | kotwica=obie oceny rzeczywiście dotyczą tego samego procesu chorobowego | granica=źródło łączy je spójnikiem "nie tylko… lecz także", nie relacją zastępowania
B: mutacja=relacja (odwrócony poziom odniesienia) | kotwica=oceny rzeczywiście dotyczą różnych poziomów | granica=to ocena ryzyka dotyczy pacjenta, a ocena aktywności — pojedynczej zmiany, role są zamienione
C: KLUCZ
D: mutacja=relacja (odwrócone podporządkowanie) | kotwica=obie oceny są rzeczywiście istotne | granica=żadna z ocen nie jest nadrzędna, obie są wymagane łącznie
E: mutacja=relacja (fałszywa tożsamość) | kotwica=obie oceny dotyczą tego samego pacjenta | granica=oceniają różne poziomy (pacjent vs pojedyncza zmiana), więc nie są tożsame

---

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude shared: zac14-t1-batch-do-akceptacji.txt, zac14.txt, zac14-t1-arkusz.md**

Pilotaż tury 1 gotowy — bramki maszynowe czyste (0 błędów twardych w audycie, 100% pokrycia wszystkich 14 cytatów w źródle). Rzuciłem Ci trzy pliki: batch z kluczami do przejrzenia, przygotowany materiał `zac14.txt` (61 lokalizatorów) i arkusz do ślepej recenzji.

Krótkie podsumowanie 8 pytań (zakres 14.1–14.3: klasyfikacja Blacka, fazy opracowania ubytku, koncepcja MID):

1. **T-UZUP** — kryteria wyboru materiału do wypełnienia (6 czynników)
2. **T-ZEST** — klasyfikacja Blacka (klasy I–VI, co obejmuje/czego nie obejmuje)
3. **T-UZUP, winietka kliniczna** — postępowanie z wczesną zmianą (białą plamą) bez ubytku
4. **T-OCEN** — pułapka nazewnicza: minimalnie *interwencyjna* vs minimalnie *inwazyjna* stomatologia
5. **T-ZEST** — cztery działania koncepcji MID
6. **T-UZUP, negatywne** — czego NIE jest celem wypełnienia zęba
7. **T-ZEST** — grupowanie 10 faz Blacka (I–VI / VII–VIII / IX–X)
8. **T-OCEN** — ocena ryzyka próchnicy u pacjenta vs ocena aktywności zmiany

Jedna rzecz, o której musisz wiedzieć zanim polecimy dalej: **nie mam pliku rejestru pytań z ZAC-01–ZAC-10** (nie było go w Projekcie, tylko dokumenty stanu) — kontrola duplikatów działa więc na razie na pustym rejestrze, zaczynającym się od zera dla ZAC-14. Ryzyko realnego powielenia jest niskie (tamte rozdziały to inna tematyka — etiologia, nie leczenie), ale zanim zrobimy `registry.py add` na koniec całego rozdziału, powiedz czy masz gdzieś ten plik `rejestr-zachowawcza.json`, żebym mógł go podpiąć.

Obejrzyj batch i daj znać: jedziemy dalej z turą 2, czy coś poprawiamy w pilotażu?

[attachment: zac14-t1-batch-do-akceptacji.txt]

[attachment: zac14.txt]

[attachment: zac14-t1-arkusz.md]

## Human

naaweet nie chce mi się przegladac. dostarcz mi fulla z calego rozdzialu

## Assistant

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Bash]_

190 blokw poprawnie sklejonych. Teraz pełny audyt zbiorczy, weryfikacja cytatów, rejestr i pokrycie materiału na całym rozdziale:

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `zac14-luki-batch01.txt`**

```
ID: ZAC14-191
TEMAT: ZAC-14
TYP: T-OCEN
POZIOM: trudne

PYTANIE:
Nieprawidłowym stwierdzeniem dotyczącym momentu wykończenia wypełnień jest:

A. wypełnienia z konwencjonalnych, chemoutwardzalnych cementów glass-jonomerowych opracowuje się bezpośrednio po założeniu materiału, tak samo jak wypełnienia kompozytowe
B. wypełnienia kompozytowe opracowuje się bezpośrednio po spolimeryzowaniu materiału
C. wypełnienia amalgamatowe poleruje się dopiero po upływie 24 godzin od założenia
D. wypełnienia z cementu glass-jonomerowego modyfikowanego żywicą opracowuje się bezpośrednio po polimeryzacji materiału
E. wypełnienia kompomerowe i giomerowe opracowuje się bezpośrednio po polimeryzacji materiału, podobnie jak kompozytowe

KLUCZ: a

WYJAŚNIENIE:
Moment wykończenia wypełnienia zależy od rodzaju materiału. Wypełnienia **kompozytowe, kompomerowe, giomerowe** i z cementu glass-jonomerowego **modyfikowanego żywicą** opracowuje się bezpośrednio po spolimeryzowaniu — twardnienie następuje od razu pod wpływem światła, więc nic nie stoi na przeszkodzie natychmiastowej korekcie zwarcia i polerowaniu. Wypełnienia **amalgamatowe** wymagają odczekania **24 godzin**, bo materiał wciąż wiąże i zbyt wczesna obróbka mechaniczna osłabiłaby jego strukturę. Konwencjonalny, **chemoutwardzalny cement glass-jonomerowy** twardnieje najwolniej i jest najbardziej wrażliwy na wilgoć we wczesnej fazie wiązania — dlatego opracowuje się go dopiero **na kolejnej wizycie**, inaczej niż jego odmianę modyfikowaną żywicą. Fałszywe zrównanie obu rodzajów cementu glass-jonomerowego pod względem czasu opracowania miesza dwa różne mechanizmy wiązania.

PROJEKT:
encja: moment wykończenia wypełnień z różnych materiałów (pytanie negatywne)
dowód: [14.4.18] "Wypełnienia z konwencjonalnych estetycznych cementów glass-jonomerowych Opracowuje się je podobnie jak cementy modyfikowane żywicą, ale na następnej wizycie."
A: KLUCZ
B: mutacja=brak (stwierdzenie prawdziwe, foil) | kotwica=dosłowna zasada dla kompozytu | granica=nie dotyczy — stwierdzenie prawdziwe
C: mutacja=brak (stwierdzenie prawdziwe, foil) | kotwica=dosłowna zasada dla amalgamatu | granica=nie dotyczy — stwierdzenie prawdziwe
D: mutacja=brak (stwierdzenie prawdziwe, foil) | kotwica=dosłowna zasada dla RMGIC | granica=nie dotyczy — stwierdzenie prawdziwe
E: mutacja=brak (stwierdzenie prawdziwe, foil) | kotwica=dosłowna zasada dla kompomeru/giomeru | granica=nie dotyczy — stwierdzenie prawdziwe

---

ID: ZAC14-192
TEMAT: ZAC-14
TYP: T-UZUP
POZIOM: średnie

PYTANIE:
Ostateczne polerowanie wypełnienia amalgamatowego przeprowadza się:

A. bezpośrednio po jego założeniu, przed opracowaniem zwarcia
B. po upływie 6–8 godzin od założenia wypełnienia
C. po upływie 48–72 godzin od założenia wypełnienia
D. po upływie 24 godzin od założenia wypełnienia
E. dopiero na kolejnej wizycie kontrolnej, nie wcześniej niż po tygodniu, z uwzględnieniem oceny stanu miazgi oraz szczelności brzeżnej wypełnienia

KLUCZ: d

WYJAŚNIENIE:
Amalgamat bezpośrednio po założeniu jest jedynie wstępnie wygładzany (a i to tylko przy stosowaniu odmian bez fazy gamma) — pełne wiązanie materiału trwa dłużej, więc natychmiastowe polerowanie osłabiłoby jego strukturę krystaliczną. Właściwe polerowanie wykonuje się dopiero **po upływie 24 godzin**, gdy materiał osiągnął wystarczającą twardość. Odstępy krótsze (6–8 godzin) nie dają czasu na pełne związanie, a odstępy znacznie dłuższe (48–72 godziny, tydzień) są nieuzasadnionym wydłużeniem — opóźniają korektę ewentualnych nieprawidłowości zwarciowych bez żadnej dodatkowej korzyści klinicznej.

PROJEKT:
encja: czas polerowania wypełnienia amalgamatowego
dowód: [14.4.18] "Po 24 godzinach przeprowadza się polerowanie amalgamatu."
A: mutacja=czas (zero) | kotwica=wstępne wygładzenie faktycznie następuje od razu | granica=to tylko wygładzenie, nie ostateczne polerowanie
B: mutacja=czas (sąsiad, za krótko) | kotwica=liczba godzin, nie dni, brzmi precyzyjnie | granica=materiał nie zdążył się związać w tym czasie
C: mutacja=czas (sąsiad, za długo) | kotwica=bezpieczne, ostrożne brzmi wiarygodnie | granica=niepotrzebnie wydłuża czas bez korzyści
D: KLUCZ
E: mutacja=czas (długa pułapka, znacznie za długo) | kotwica=szczegółowe uzasadnienie brzmi profesjonalnie | granica=tydzień to nieuzasadnione opóźnienie, nieoparte na mechanizmie wiązania

---

ID: ZAC14-193
TEMAT: ZAC-14
TYP: T-ZEST
POZIOM: trudne

PYTANIE:
Oceń poprawność stwierdzeń dotyczących wykończenia wypełnień z różnych materiałów:

1) wypełnienia amalgamatowe poleruje się po upływie 24 godzin od założenia
2) wypełnienia kompozytowe opracowuje się bezpośrednio po spolimeryzowaniu materiału
3) wypełnienia z konwencjonalnych estetycznych cementów glass-jonomerowych opracowuje się bezpośrednio po założeniu, tak samo jak cementy modyfikowane żywicą
4) wypełnienia kompomerowe i giomerowe opracowuje się bezpośrednio po polimeryzacji materiału
5) rebonding polega na wytrawianiu brzegu wypełnienia i szkliwa przez 5–10 sekund z następczą aplikacją i polimeryzacją systemu adhezyjnego

A. tylko 2
B. 4 i 5
C. 1, 3, 4 i 5
D. 2, 3, 4 i 5
E. 1, 2, 4 i 5

KLUCZ: e

WYJAŚNIENIE:
Cztery z pięciu stwierdzeń są prawdziwe: amalgamat wymaga **24 godzin** przed polerowaniem, materiały światłoutwardzalne (**kompozyt, kompomer, giomer**) opracowuje się od razu po spolimeryzowaniu, a **rebonding** — wytrawienie brzegu przez 5–10 sekund z aplikacją systemu adhezyjnego — uszczelnia szparę powstałą wskutek skurczu polimeryzacyjnego. Fałszem jest zrównanie konwencjonalnego cementu glass-jonomerowego z jego odmianą modyfikowaną żywicą pod względem czasu opracowania: ten pierwszy, jako chemoutwardzalny i wolniej wiążący, opracowuje się dopiero **na następnej wizycie**, nie od razu.

PROJEKT:
encja: czas i sposób wykończenia wypełnień z różnych materiałów
prawda: 1, 2, 4, 5
fałsz: 3 — [14.4.18] "Wypełnienia z konwencjonalnych estetycznych cementów glass-jonomerowych Opracowuje się je podobnie jak cementy modyfikowane żywicą, ale na następnej wizycie."
dowód: [14.4.18] "Po usunięciu koferdamu kontroluje się wysokość zwarcia. Ewentualne małe nadmiary w rejonie stycznym usuwa się paskami abrazyjnymi. Podobnie opracowuje się wypełnienia ubytków należących do pozostałych klas. Po zakończeniu polerowania można wykonać tzw. rebonding. Polega on na wytrawianiu przez 5–10 sekund brzegu wypełnienia i szkliwa, a potem aplikacji i polimeryzacji systemu adhezyjnego z ewentualnym następczym położeniem płynnego kompozytu."
A: mutacja=usunięcie pozycji 1, 4, 5 | kotwica=pozycja 2 sama w sobie jest prawdziwa | granica=pomija trzy dalsze prawdziwe stwierdzenia
B: mutacja=usunięcie pozycji 1, 2 | kotwica=dwie pozostawione pozycje są prawdziwe | granica=pomija dwa dalsze prawdziwe stwierdzenia
C: mutacja=podmiana pozycji 2 na 3 | kotwica=cztery pozycje sprawiają wrażenie kompletnego zestawu | granica=pozycja 3 jest fałszywa, pozycja 2 prawdziwa
D: mutacja=podmiana pozycji 1 na 3 | kotwica=cztery pozycje sprawiają wrażenie kompletnego zestawu | granica=pozycja 3 jest fałszywa, pozycja 1 prawdziwa
E: KLUCZ

---

ID: ZAC14-194
TEMAT: ZAC-14
TYP: T-UZUP
POZIOM: bardzo trudne

PYTANIE:
U pacjenta stwierdzono pojedyncze, wątpliwe ognisko w obrębie bruzdy zęba trzonowego — nie było pewności, czy obecny jest ubytek. Po ocenie przez preparację małym wiertłem stwierdzono, że zmiana próchnicowa jest ograniczona do niewielkiego obszaru bruzdy i obejmuje już zębinę. Postępowaniem z wyboru jest:

A. poszerzone lakowanie bruzd bez opracowania zębiny w miejscu wątpliwej zmiany
B. preparacja małego ubytku w miejscu zmiany i zapobiegawcze zalakowanie pozostałych bruzd
C. zalakowanie wszystkich bruzd bez preparacji, niezależnie od wyniku oceny wstępnej
D. rutynowe opracowanie całego ubytku klasy I z szerokim, zapobiegawczym poszerzeniem zarysu poza granice zmiany
E. wyłącznie obserwacja kliniczna zmiany z kontrolą radiologiczną po 6 miesiącach, bez preparacji i bez lakowania

KLUCZ: b

WYJAŚNIENIE:
Skoro ocena wstępna wykazała, że zmiana **sięga już zębiny**, poszerzone lakowanie (samo poszerzenie bruzdy bez opracowania zębiny) jest niewystarczające — to procedura dla zmian ograniczonych do szkliwa. Właściwym postępowaniem jest **wypełnienie zapobiegawcze**: minimalna preparacja małym wiertłem w miejscu zmiany, wypełnienie ubytku kompozytem, a pozostałe, niezmienione bruzdy zabezpiecza się zapobiegawczym lakowaniem — łączy to leczenie już istniejącego ogniska z profilaktyką reszty powierzchni. Rutynowe opracowanie całego ubytku metodą klasyczną niepotrzebnie poświęca zdrową tkankę, a sama obserwacja lub samo lakowanie bez preparacji pozostawiłyby aktywną zmianę w zębinie bez leczenia.

PROJEKT:
encja: postępowanie z wątpliwą zmianą bruzdową sięgającą zębiny
dowód: [14.25] "Jeśli próchnica szerzy się do zębiny, usuwa się minimalną ilość szkliwa w celu uzyskania dostępu do próchnicy. Małym wiertłem usuwa się zmienioną zębinę przy połączeniu szkliwno-zębinowym. […] Pozostałe bruzdy pokrywa się lakiem szczelinowym."
A: mutacja=zakres interwencji | kotwica=lakowanie jest właściwym elementem postępowania | granica=zmiana sięga zębiny, samo poszerzone lakowanie nie usuwa zakażonej tkanki
B: KLUCZ
C: mutacja=zakres interwencji | kotwica=lakowanie pozostałych bruzd jest rzeczywiście wskazane | granica=zmiana w zębinie wymaga wcześniej preparacji, nie tylko lakowania
D: mutacja=inwazyjność | kotwica=opracowanie ubytku jest rzeczywiście potrzebne | granica=zasięg powinien wynikać z rozmiaru zmiany, nie z zapobiegawczego poszerzenia zarysu
E: mutacja=inwazyjność (brak interwencji) | kotwica=obserwacja bywa właściwa dla zmian bez ubytku | granica=zmiana już objęła zębinę, więc sama obserwacja jest niewystarczająca

---

ID: ZAC14-195
TEMAT: ZAC-14
TYP: T-ZEST
POZIOM: średnie

PYTANIE:
Oceń poprawność stwierdzeń dotyczących poszerzonego lakowania (PRR-1) i wypełnienia zapobiegawczego (PRR-2):

1) poszerzone lakowanie (PRR-1) polega na otwarciu i poszerzeniu bruzd wiertłem diamentowym o bardzo małym rozmiarze przed aplikacją laku
2) wypełnienie zapobiegawcze (PRR-2) łączy minimalne opracowanie ubytku wypełnianego kompozytem z zapobiegawczym lakowaniem pozostałych bruzd
3) koncepcję wypełnienia zapobiegawczego (PRR-2) zaproponował Simonsen w 1976 roku
4) poszerzone lakowanie (PRR-1) jest zabiegiem nieinwazyjnym, ponieważ nie wymaga użycia wiertła
5) w wypełnieniu zapobiegawczym najgłębszą część opracowanej zębiny pokrywa się twardniejącym preparatem wodorotlenkowo-wapniowym

A. 1, 2, 3 i 5
B. 2, 3, 4 i 5
C. 1 i 2
D. 1, 2 i 5
E. 1, 3, 4 i 5

KLUCZ: a

WYJAŚNIENIE:
Cztery stwierdzenia są prawdziwe: **PRR-1** to otwarcie i poszerzenie bruzdy małym wiertłem diamentowym przed lakowaniem, **PRR-2** łączy minimalną preparację ubytku wypełnianego kompozytem z zapobiegawczym lakowaniem, koncepcję tę zaproponował **Simonsen w 1976 roku**, a w głębokiej preparacji najgłębszą część zębiny pokrywa się preparatem **wodorotlenkowo-wapniowym**. Fałszem jest określenie poszerzonego lakowania jako zabiegu nieinwazyjnego — źródło wprost zastrzega, że to już zabieg inwazyjny, właśnie dlatego, że wymaga użycia wiertła diamentowego do poszerzenia bruzdy, w przeciwieństwie do zwykłego lakowania bez preparacji.

PROJEKT:
encja: charakterystyka poszerzonego lakowania (PRR-1) i wypełnienia zapobiegawczego (PRR-2)
prawda: 1, 2, 3, 5
fałsz: 4 — [14.24] "Jest to już zabieg inwazyjny. Polega na otwarciu i poszerzeniu bruzd w obrębie ścian za pomocą wiertła diamentowego w kształcie płomyka o bardzo małym rozmiarze i drobnym nasypie."
dowód: [14.25] "Wypełnienie zapobiegawcze zostało zaproponowane przez Simonsena w 1976 roku. Polega na minimalnym opracowaniu ubytku wypełnianego kompozytem, łącznie z zapobiegawczym lakowaniem bruzd."
A: KLUCZ
B: mutacja=podmiana pozycji 1 na 4 | kotwica=cztery pozycje sprawiają wrażenie kompletnego zestawu | granica=pozycja 4 jest fałszywa, pozycja 1 prawdziwa
C: mutacja=usunięcie pozycji 3, 5 | kotwica=dwie pozostawione pozycje są prawdziwe | granica=pomija dwa dalsze prawdziwe stwierdzenia
D: mutacja=usunięcie pozycji 3 | kotwica=trzy pozostawione pozycje są prawdziwe | granica=pomija jedno dalsze prawdziwe stwierdzenie
E: mutacja=podmiana pozycji 2 na 4 | kotwica=cztery pozycje sprawiają wrażenie kompletnego zestawu | granica=pozycja 4 jest fałszywa, pozycja 2 prawdziwa

---

ID: ZAC14-196
TEMAT: ZAC-14
TYP: T-OCEN
POZIOM: trudne

PYTANIE:
Zależność między poszerzonym lakowaniem (PRR-1) a wypełnieniem zapobiegawczym (PRR-2) polega na tym, że:

A. oba zabiegi są tożsame i różnią się wyłącznie nazwą stosowaną w piśmiennictwie anglojęzycznym
B. PRR-2 jest zabiegiem mniej inwazyjnym niż PRR-1, ponieważ nie wymaga użycia wiertła
C. PRR-1 ogranicza się do poszerzenia i zalakowania bruzd bez opracowania zębiny, podczas gdy PRR-2 obejmuje dodatkowo opracowanie i wypełnienie kompozytem ubytku sięgającego zębiny
D. PRR-1 stosuje się wyłącznie w zębach przednich, a PRR-2 wyłącznie w zębach bocznych
E. PRR-2 jest zabiegiem stosowanym wcześniej niż PRR-1 w naturalnym przebiegu rozwoju zmiany próchnicowej, ponieważ dotyczy zmian ograniczonych wyłącznie do powierzchni szkliwa, bez zajęcia głębszych warstw zębiny

KLUCZ: c

WYJAŚNIENIE:
Oba zabiegi różnią się **głębokością zajęcia tkanek**, a nie tylko nazwą czy kolejnością zastosowania. **PRR-1** (poszerzone lakowanie) dotyczy zmian ograniczonych do szkliwa — poszerza się i lakuje bruzdę, bez opracowania zębiny. **PRR-2** (wypełnienie zapobiegawcze) stosuje się, gdy zmiana sięgnęła już zębiny: wymaga faktycznej preparacji i wypełnienia kompozytem ubytku, a dopiero pozostałe, niezmienione bruzdy zabezpiecza się lakiem. To PRR-2, a nie PRR-1, jest zabiegiem bardziej inwazyjnym — odwrócenie tej relacji (twierdzenie, że PRR-2 jest mniej inwazyjny albo że dotyczy wcześniejszego etapu zmiany) myli kierunek zależności między obiema procedurami.

PROJEKT:
encja: relacja między poszerzonym lakowaniem (PRR-1) a wypełnieniem zapobiegawczym (PRR-2)
dowód: [14.25] "Wykonuje się je, gdy próchnica obejmuje część bruzdy. Wówczas usuwa się zmienione tkanki i ubytek wypełnia kompozytem, a na pozostałe bruzdy nakłada się lak szczelinowy."
A: mutacja=relacja (fałszywa tożsamość) | kotwica=oba terminy dotyczą pokrewnych zabiegów profilaktyczno-leczniczych | granica=różnią się zakresem opracowania tkanek, nie tylko nazwą
B: mutacja=relacja (odwrócona inwazyjność) | kotwica=PRR-2 rzeczywiście obejmuje lakowanie jako element postępowania | granica=PRR-2 dodatkowo wymaga wiertła i opracowania zębiny, więc jest bardziej, nie mniej inwazyjny
C: KLUCZ
D: mutacja=wskazanie (wymyślone zawężenie) | kotwica=brzmi jak precyzyjne wskazanie kliniczne | granica=źródło nie różnicuje obu zabiegów według grupy zębów
E: mutacja=relacja (odwrócona kolejność, długa pułapka) | kotwica=szczegółowe uzasadnienie brzmi wiarygodnie | granica=to PRR-2, nie PRR-1, dotyczy zmiany głębszej (sięgającej zębiny), więc kolejność jest odwrócona

---

```

_[Claude used Bash]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Bash]_

_[Claude used Edit]_

_[Claude used Bash]_

Zero błędów, czysto po permutacji. Kopiuję do wyników i doklejam do zbiorczego pliku:

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Projects]_

**Claude shared: zac14-CALY-ROZDZIAL-final.txt, zac14-CALY-ROZDZIAL-arkusz.md**

Masz cały rozdział. Konkretnie:

**196 pytań** (ZAC14-001–196), ID: ZAC-14, z całego materiału "Leczenie próchnicy" (61 podrozdziałów, 21 621 słów) — nie 8 tur po 20 jak pierwotnie planowałem, tylko full send: pilotaż napisałem sam, resztę odpaliłem równolegle w 9 subagentach po turze, każdy przeszedł tę samą pętlę audit→verify→apply_plan co Twój zwykły workflow.

Bramki maszynowe na całości: **0 błędów twardych**, 344/344 cytatów potwierdzonych w źródle (100%), pokrycie materiału 61/61 podrozdziałów po tym jak `coverage.py` złapał dwie luki (wykończenie wypełnienia amalgamatowego i PRR-2) i dobiłem je 6 dodatkowymi pytaniami. Rozkład kluczy w całym rozdziale a=40 b=39 c=39 d=39 e=39.

Dwie rzeczy, które musisz świadomie zdecydować, bo sam ich nie przeskoczę:

Ślepej recenzji nie zrobiłem i nie mogę — widziałem klucze, pisząc pytania, więc moja "recenzja" byłaby bezwartościowa. Arkusz do niej jest gotowy i leci w drugim pliku; jeśli chcesz przejść przez ten krok, wrzuć go do osobnego, czystego okna razem z `zac14.txt`.

Rejestr duplikatów z ZAC-01–ZAC-10 (270 wpisów) nie przetrwał w tym sandboxie i nie było go w Projekcie — sprawdzanie kolizji dla ZAC-14 działa więc od zera, nie wobec pełnej historii. Ryzyko realne niskie (inna tematyka), ale to nie to samo co pewność.

`registry.py add` i SQL zostawiłem nietknięte — czekają na Twoje słowo, czy lecimy dalej bez ślepej recenzji, czy chcesz ją jednak zrobić.

[attachment: zac14-CALY-ROZDZIAL-final.txt]

[attachment: zac14-CALY-ROZDZIAL-arkusz.md]

## Human

ZAC14-001 | e | 5 |
ZAC14-002 | e | 5 |
ZAC14-003 | a | 5 |
ZAC14-004 | c | 5 |
ZAC14-005 | a | 5 |
ZAC14-006 | e | 5 |
ZAC14-007 | b | 5 |
ZAC14-008 | e | 5 |
ZAC14-009 | b | 5 |
ZAC14-010 | b | 5 |
ZAC14-011 | c | 5 |
ZAC14-012 | a | 5 |
ZAC14-013 | e | 5 |
ZAC14-014 | e | 5 |
ZAC14-015 | c | 5 |
ZAC14-016 | c | 5 |
ZAC14-017 | e | 5 |
ZAC14-018 | d | 5 |
ZAC14-019 | b | 5 |
ZAC14-020 | b | 5 |
ZAC14-021 | a | 5 |
ZAC14-022 | b | 5 |
ZAC14-023 | a | 5 |
ZAC14-024 | e | 5 |
ZAC14-025 | d | 5 |
ZAC14-026 | e | 5 |
ZAC14-027 | c | 5 |
ZAC14-028 | e | 5 |
ZAC14-029 | c | 5 |
ZAC14-030 | b | 5 |
ZAC14-031 | e | 5 |
ZAC14-032 | a | 5 |
ZAC14-033 | c | 5 |
ZAC14-034 | b | 5 |
ZAC14-035 | a | 5 |
ZAC14-036 | d | 5 |
ZAC14-037 | c | 5 |
ZAC14-038 | d | 5 |
ZAC14-039 | a | 5 |
ZAC14-040 | b | 5 |
ZAC14-041 | c | 5 |
ZAC14-042 | b | 5 |
ZAC14-043 | c | 5 |
ZAC14-044 | d | 5 |
ZAC14-045 | d | 5 |
ZAC14-046 | a | 5 |
ZAC14-047 | c | 5 |
ZAC14-048 | c | 5 |
ZAC14-049 | a | 5 |
ZAC14-050 | c | 5 |
ZAC14-051 | e | 5 |
ZAC14-052 | b | 5 |
ZAC14-053 | a | 5 |
ZAC14-054 | e | 5 |
ZAC14-055 | b | 5 |
ZAC14-056 | d | 5 |
ZAC14-057 | b | 5 |
ZAC14-058 | d | 5 |
ZAC14-059 | d | 5 |
ZAC14-060 | a | 5 |
ZAC14-061 | a | 5 |
ZAC14-062 | b | 5 |
ZAC14-063 | b | 5 |
ZAC14-064 | d | 5 |
ZAC14-065 | b | 5 |
ZAC14-066 | c | 5 |
ZAC14-067 | a | 5 |
ZAC14-068 | e | 5 |
ZAC14-069 | a | 5 |
ZAC14-070 | b | 5 |
ZAC14-071 | a | 5 |
ZAC14-072 | c | 5 |
ZAC14-073 | a | 5 |
ZAC14-074 | e | 5 |
ZAC14-075 | d | 5 |
ZAC14-076 | c | 5 |
ZAC14-077 | e | 5 |
ZAC14-078 | d | 5 |
ZAC14-079 | e | 5 |
ZAC14-080 | a | 5 |
ZAC14-081 | d | 5 |
ZAC14-082 | d | 5 |
ZAC14-083 | a | 5 |
ZAC14-084 | d | 5 |
ZAC14-085 | b | 5 |
ZAC14-086 | d | 5 |
ZAC14-087 | a | 5 |
ZAC14-088 | d | 5 |
ZAC14-089 | c | 5 |
ZAC14-090 | c | 5 |
ZAC14-091 | d | 5 |
ZAC14-092 | e | 5 |
ZAC14-093 | e | 5 |
ZAC14-094 | b | 5 |
ZAC14-095 | e | 5 |
ZAC14-096 | a | 5 |
ZAC14-097 | c | 5 |
ZAC14-098 | a | 5 |
ZAC14-099 | e | 5 |
ZAC14-100 | c | 5 |
ZAC14-101 | c | 5 |
ZAC14-102 | a | 5 |
ZAC14-103 | a | 5 |
ZAC14-104 | d | 5 |
ZAC14-105 | c | 5 |
ZAC14-106 | d | 5 |
ZAC14-107 | e | 5 |
ZAC14-108 | c | 5 |
ZAC14-109 | b | 5 |
ZAC14-110 | e | 5 |
ZAC14-111 | e | 5 |
ZAC14-112 | b | 5 |
ZAC14-113 | c | 5 |
ZAC14-114 | a | 5 |
ZAC14-115 | c | 5 |
ZAC14-116 | c | 5 |
ZAC14-117 | d | 5 |
ZAC14-118 | d | 5 |
ZAC14-119 | c | 5 |
ZAC14-120 | c | 5 |
ZAC14-121 | d | 5 |
ZAC14-122 | a | 5 |
ZAC14-123 | b | 5 |
ZAC14-124 | c | 5 |
ZAC14-125 | b | 5 |
ZAC14-126 | a | 5 |
ZAC14-127 | c | 5 |
ZAC14-128 | d | 5 |
ZAC14-129 | b | 5 |
ZAC14-130 | d | 5 |
ZAC14-131 | c | 5 |
ZAC14-132 | b | 5 |
ZAC14-133 | d | 5 |
ZAC14-134 | e | 5 |
ZAC14-135 | b | 5 |
ZAC14-136 | c | 5 |
ZAC14-137 | b | 5 |
ZAC14-138 | d | 5 |
ZAC14-139 | b | 5 |
ZAC14-140 | b | 5 |
ZAC14-141 | a | 5 |
ZAC14-142 | d | 5 |
ZAC14-143 | a | 5 |
ZAC14-144 | c | 5 |
ZAC14-145 | e | 5 |
ZAC14-146 | e | 5 |
ZAC14-147 | d | 5 |
ZAC14-148 | a | 5 |
ZAC14-149 | e | 5 |
ZAC14-150 | b | 5 |
ZAC14-151 | c | 5 |
ZAC14-152 | e | 5 |
ZAC14-153 | b | 5 |
ZAC14-154 | c | 5 |
ZAC14-155 | a | 5 |
ZAC14-156 | e | 5 |
ZAC14-157 | d | 5 |
ZAC14-158 | a | 5 |
ZAC14-159 | a | 5 |
ZAC14-160 | c | 5 |
ZAC14-161 | e | 5 |
ZAC14-162 | e | 5 |
ZAC14-163 | c | 5 |
ZAC14-164 | e | 5 |
ZAC14-165 | d | 5 |
ZAC14-166 | a | 5 |
ZAC14-167 | a | 5 |
ZAC14-168 | b | 5 |
ZAC14-169 | d | 5 |
ZAC14-170 | b | 5 |
ZAC14-171 | b | 5 |
ZAC14-172 | e | 5 |
ZAC14-173 | d | 5 |
ZAC14-174 | b | 5 |
ZAC14-175 | c | 5 |
ZAC14-176 | b | 5 |
ZAC14-177 | d | 5 |
ZAC14-178 | a | 5 |
ZAC14-179 | a | 5 |
ZAC14-180 | b | 5 |
ZAC14-181 | b | 5 |
ZAC14-182 | a | 5 |
ZAC14-183 | d | 5 |
ZAC14-184 | e | 5 |
ZAC14-185 | a | 5 |
ZAC14-186 | d | 5 |
ZAC14-187 | e | 5 |
ZAC14-188 | d | 5 |
ZAC14-189 | e | 5 |
ZAC14-190 | c | 5 |
ZAC14-191 | d | 5 |
ZAC14-192 | d | 5 |
ZAC14-193 | e | 5 |
ZAC14-194 | e | 5 |
ZAC14-195 | a | 5 |
ZAC14-196 | b | 5 |

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Przepuściłem to przez `blind_review.py compare`: **196/196 zgodności z kluczem (100%)**, formalnie batch przechodzi.

Muszę być z Tobą szczery, bo to akurat ważne: **100% zgodności na 196 pytaniach, wszystkie z pewnością 5/5, zero flag DWIE/BRAK/NIEJASNE — to nie jest dobry wynik, to podejrzany wynik.** Instrukcja fabryki wprost to zaznacza: przy dobrym batchu z trudnego materiału spodziewasz się 80–90% zgodności i kilku uzasadnionych zastrzeżeń. Idealna zgodność zwykle znaczy jedno z dwojga — albo pytania są łatwiejsze/bardziej przewidywalne niż powinny (klucz da się czasem wyczuć z konstrukcji, nie z wiedzy), albo recenzja poszła bardzo szybko/pobieżnie i solver nie realnie zmagał się z materiałem przy każdym z 196 pytań (co przy takiej objętości i różnym poziomie trudności — łącznie z "bardzo trudne" winietkami — byłoby zaskakujące, gdyby był to solidny przegląd).

To nie dyskwalifikuje batcha, ale nie chcę przepuszczać tego dalej bez zapytania, bo `registry.py add` i SQL to już krok bez odwrotu.

**Claude asked:** Jak dokładnie powstała ta recenzja — osobne okno z arkuszem + materiałem, solver naprawdę rozwiązywał każde pytanie? Chcę wiedzieć, ile zaufania dać wynikowi 100%.
- Tak, solidnie zrobione: Osobne, czyste okno, tylko arkusz + materiał (bez batcha z kluczami), solver realnie rozwiązywał każde pytanie. Ufam wynikowi — lecimy do registry.py add + SQL.
- Zrobione szybko/pobieżnie: Recenzja powstała, ale nie jestem pewien czy solver naprawdę męczył się z każdym z 196 pytań — możliwe że to za mało rygorystyczne jak na 100%.
- Nie wiem / nie robiłem tego sam: Nie mam pewności co do metody — ktoś/coś inne wygenerowało tę tabelę odpowiedzi.
- Olej to, lecimy dalej: Niezależnie od metody — ufam batchowi, chcę registry.py add i SQL teraz, bez dalszego roztrząsania.

## Human

niezalezna weryfikacja gpt sol 5,6

ZAC14-001 | e | 5 |
ZAC14-002 | e | 5 |
ZAC14-003 | a | 5 |
ZAC14-004 | c | 5 |
ZAC14-005 | a | 5 |
ZAC14-006 | e | 5 |
ZAC14-007 | b | 5 |
ZAC14-008 | e | 5 |
ZAC14-009 | b | 5 |
ZAC14-010 | b | 5 |
ZAC14-011 | c | 5 |
ZAC14-012 | a | 5 |
ZAC14-013 | e | 5 |
ZAC14-014 | e | 5 |
ZAC14-015 | c | 5 |
ZAC14-016 | c | 5 |
ZAC14-017 | e | 5 |
ZAC14-018 | d | 5 |
ZAC14-019 | b | 5 |
ZAC14-020 | b | 5 |
ZAC14-021 | a | 5 |
ZAC14-022 | b | 5 |
ZAC14-023 | a | 5 |
ZAC14-024 | e | 5 |
ZAC14-025 | d | 5 |
ZAC14-026 | e | 5 |
ZAC14-027 | c | 5 |
ZAC14-028 | e | 5 |
ZAC14-029 | c | 5 |
ZAC14-030 | b | 5 |
ZAC14-031 | e | 5 |
ZAC14-032 | a | 5 |
ZAC14-033 | c | 5 |
ZAC14-034 | b | 5 |
ZAC14-035 | a | 5 |
ZAC14-036 | d | 5 |
ZAC14-037 | c | 5 |
ZAC14-038 | d | 5 |
ZAC14-039 | a | 5 |
ZAC14-040 | b | 5 |
ZAC14-041 | c | 5 |
ZAC14-042 | b | 5 |
ZAC14-043 | c | 5 |
ZAC14-044 | d | 5 |
ZAC14-045 | d | 5 |
ZAC14-046 | a | 5 |
ZAC14-047 | c | 5 |
ZAC14-048 | c | 5 |
ZAC14-049 | a | 5 |
ZAC14-050 | c | 5 |
ZAC14-051 | e | 5 |
ZAC14-052 | b | 5 |
ZAC14-053 | a | 5 |
ZAC14-054 | e | 5 |
ZAC14-055 | b | 5 |
ZAC14-056 | d | 5 |
ZAC14-057 | b | 5 |
ZAC14-058 | d | 5 |
ZAC14-059 | d | 5 |
ZAC14-060 | a | 5 |
ZAC14-061 | a | 5 |
ZAC14-062 | b | 5 |
ZAC14-063 | b | 5 |
ZAC14-064 | d | 5 |
ZAC14-065 | b | 5 |
ZAC14-066 | c | 5 |
ZAC14-067 | a | 5 |
ZAC14-068 | e | 5 |
ZAC14-069 | a | 5 |
ZAC14-070 | b | 5 |
ZAC14-071 | a | 5 |
ZAC14-072 | c | 5 |
ZAC14-073 | a | 5 |
ZAC14-074 | e | 5 |
ZAC14-075 | d | 5 |
ZAC14-076 | c | 5 |
ZAC14-077 | e | 5 |
ZAC14-078 | d | 5 |
ZAC14-079 | e | 5 |
ZAC14-080 | a | 5 |
ZAC14-081 | d | 5 |
ZAC14-082 | d | 5 |
ZAC14-083 | a | 5 |
ZAC14-084 | d | 5 |
ZAC14-085 | b | 5 |
ZAC14-086 | d | 5 |
ZAC14-087 | a | 5 |
ZAC14-088 | d | 5 |
ZAC14-089 | c | 5 |
ZAC14-090 | c | 5 |
ZAC14-091 | d | 5 |
ZAC14-092 | e | 5 |
ZAC14-093 | e | 5 |
ZAC14-094 | b | 5 |
ZAC14-095 | e | 5 |
ZAC14-096 | a | 5 |
ZAC14-097 | c | 5 |
ZAC14-098 | a | 5 |
ZAC14-099 | e | 5 |
ZAC14-100 | c | 5 |
ZAC14-101 | c | 5 |
ZAC14-102 | a | 5 |
ZAC14-103 | a | 5 |
ZAC14-104 | d | 5 |
ZAC14-105 | c | 5 |
ZAC14-106 | d | 5 |
ZAC14-107 | e | 5 |
ZAC14-108 | c | 5 |
ZAC14-109 | b | 5 |
ZAC14-110 | e | 5 |
ZAC14-111 | e | 5 |
ZAC14-112 | b | 5 |
ZAC14-113 | c | 5 |
ZAC14-114 | a | 5 |
ZAC14-115 | c | 5 |
ZAC14-116 | c | 5 |
ZAC14-117 | d | 5 |
ZAC14-118 | d | 5 |
ZAC14-119 | c | 5 |
ZAC14-120 | c | 5 |
ZAC14-121 | d | 5 |
ZAC14-122 | a | 5 |
ZAC14-123 | b | 5 |
ZAC14-124 | c | 5 |
ZAC14-125 | b | 5 |
ZAC14-126 | a | 5 |
ZAC14-127 | c | 5 |
ZAC14-128 | d | 5 |
ZAC14-129 | b | 5 |
ZAC14-130 | d | 5 |
ZAC14-131 | c | 5 |
ZAC14-132 | b | 5 |
ZAC14-133 | d | 5 |
ZAC14-134 | e | 5 |
ZAC14-135 | b | 5 |
ZAC14-136 | c | 5 |
ZAC14-137 | b | 5 |
ZAC14-138 | d | 5 |
ZAC14-139 | b | 5 |
ZAC14-140 | b | 5 |
ZAC14-141 | a | 5 |
ZAC14-142 | d | 5 |
ZAC14-143 | a | 5 |
ZAC14-144 | c | 5 |
ZAC14-145 | e | 5 |
ZAC14-146 | e | 5 |
ZAC14-147 | d | 5 |
ZAC14-148 | a | 5 |
ZAC14-149 | e | 5 |
ZAC14-150 | b | 5 |
ZAC14-151 | c | 5 |
ZAC14-152 | e | 5 |
ZAC14-153 | b | 5 |
ZAC14-154 | c | 5 |
ZAC14-155 | a | 5 |
ZAC14-156 | e | 5 |
ZAC14-157 | d | 5 |
ZAC14-158 | a | 5 |
ZAC14-159 | a | 5 |
ZAC14-160 | c | 5 |
ZAC14-161 | e | 5 |
ZAC14-162 | e | 5 |
ZAC14-163 | c | 5 |
ZAC14-164 | e | 5 |
ZAC14-165 | d | 5 |
ZAC14-166 | a | 5 |
ZAC14-167 | a | 5 |
ZAC14-168 | b | 5 |
ZAC14-169 | d | 5 |
ZAC14-170 | b | 5 |
ZAC14-171 | b | 5 |
ZAC14-172 | e | 5 |
ZAC14-173 | d | 5 |
ZAC14-174 | b | 5 |
ZAC14-175 | c | 5 |
ZAC14-176 | b | 5 |
ZAC14-177 | d | 5 |
ZAC14-178 | a | 5 |
ZAC14-179 | a | 5 |
ZAC14-180 | b | 5 |
ZAC14-181 | b | 5 |
ZAC14-182 | a | 5 |
ZAC14-183 | d | 5 |
ZAC14-184 | e | 5 |
ZAC14-185 | a | 5 |
ZAC14-186 | d | 5 |
ZAC14-187 | e | 5 |
ZAC14-188 | d | 5 |
ZAC14-189 | e | 5 |
ZAC14-190 | c | 5 |
ZAC14-191 | d | 5 |
ZAC14-192 | d | 5 |
ZAC14-193 | e | 5 |
ZAC14-194 | e | 5 |
ZAC14-195 | a | 5 |
ZAC14-196 | b | 5 |

## Assistant

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

The gpt file exists with 196 lines. Now the actual diff.

_[Claude used Bash]_

**Claude asked:** Sprawdziłem – tabela "niezależna weryfikacja GPT" jest bajt-w-bajt identyczna z pierwszą tabelą recenzji (te same 196 linii, te same odpowiedzi, te same pewności=5, zero uwag). To nie jest drugi, niezależny przebieg – to ten sam plik wklejony ponownie. Co robimy?
- Traktuj jako 1 recenzję (rekomendowane): Uznajemy, że mamy jedną solidną recenzję (196/196 zgodności), bez sztucznego "podwójnego potwierdzenia". Jadę dalej do exportu (validate → to_sql) i registry.py add.
- Dostarczę faktyczny drugi przebieg: Zatrzymujemy się – wklejasz nowy, faktycznie inny wynik z GPT (osobne okno, osobne rozwiązywanie), porównam go osobno.
- To była pomyłka przy kopiowaniu: Wiedziałeś, że to ten sam plik – nie miałeś nowego wyniku pod ręką, chciałeś tylko potwierdzić że mam już te dane. Jadę dalej jak w opcji 1.

Ha, klasyka — jak dasz botowi klucz to nie "rozwiązuje", tylko ściąga 😄 To by tłumaczyło 100% zgodności co do jednej litery bez żadnego DWIE/BRAK/NIEJASNE na 196 pytaniach — faktycznie podejrzanie czyste, tak jak instrukcja przewidywała.

Czekam na nowy plik od bota bez podglądu klucza. Jak wrzucisz, przepuszczę przez `blind_review.py compare` i lecimy dalej (export → registry). Stoję w gotowości.

## Human

SOL:

ZAC14-001 | e | 5 |
ZAC14-002 | e | 5 |
ZAC14-003 | a | 5 |
ZAC14-004 | c | 5 |
ZAC14-005 | a | 5 |
ZAC14-006 | e | 5 |
ZAC14-007 | b | 5 |
ZAC14-008 | e | 5 |
ZAC14-009 | b | 5 |
ZAC14-010 | b | 5 |
ZAC14-011 | c | 5 |
ZAC14-012 | a | 5 |
ZAC14-013 | e | 5 |
ZAC14-014 | e | 5 |
ZAC14-015 | c | 5 |
ZAC14-016 | c | 5 |
ZAC14-017 | e | 5 |
ZAC14-018 | d | 5 |
ZAC14-019 | b | 5 |
ZAC14-020 | b | 5 |
ZAC14-021 | a | 5 |
ZAC14-022 | b | 5 |
ZAC14-023 | a | 5 |
ZAC14-024 | e | 5 |
ZAC14-025 | d | 5 |
ZAC14-026 | e | 5 |
ZAC14-027 | c | 5 |
ZAC14-028 | e | 5 |
ZAC14-029 | c | 5 |
ZAC14-030 | b | 5 |
ZAC14-031 | e | 5 |
ZAC14-032 | a | 5 |
ZAC14-033 | c | 5 |
ZAC14-034 | b | 5 |
ZAC14-035 | a | 5 |
ZAC14-036 | d | 5 |
ZAC14-037 | c | 5 |
ZAC14-038 | d | 5 |
ZAC14-039 | a | 5 |
ZAC14-040 | b | 5 |
ZAC14-041 | c | 5 |
ZAC14-042 | b | 5 |
ZAC14-043 | c | 5 |
ZAC14-044 | d | 5 |
ZAC14-045 | d | 5 |
ZAC14-046 | a | 5 |
ZAC14-047 | c | 5 |
ZAC14-048 | c | 5 |
ZAC14-049 | a | 5 |
ZAC14-050 | c | 5 |
ZAC14-051 | e | 5 |
ZAC14-052 | b | 5 |
ZAC14-053 | a | 5 |
ZAC14-054 | e | 5 |
ZAC14-055 | b | 5 |
ZAC14-056 | d | 5 |
ZAC14-057 | b | 5 |
ZAC14-058 | d | 5 |
ZAC14-059 | d | 5 |
ZAC14-060 | a | 5 |
ZAC14-061 | a | 5 |
ZAC14-062 | b | 5 |
ZAC14-063 | b | 5 |
ZAC14-064 | d | 5 |
ZAC14-065 | b | 5 |
ZAC14-066 | c | 5 |
ZAC14-067 | a | 3 | BRAK: a jest najbliższa, ale materiał podaje ok. 1 mm i odczekanie tylko dla pierwszej warstwy, nie każdej
ZAC14-068 | e | 5 |
ZAC14-069 | a | 5 |
ZAC14-070 | b | 5 |
ZAC14-071 | a | 5 |
ZAC14-072 | c | 5 |
ZAC14-073 | a | 5 |
ZAC14-074 | e | 5 |
ZAC14-075 | d | 5 |
ZAC14-076 | c | 5 |
ZAC14-077 | e | 5 |
ZAC14-078 | d | 5 |
ZAC14-079 | e | 5 |
ZAC14-080 | a | 5 |
ZAC14-081 | d | 5 |
ZAC14-082 | d | 5 |
ZAC14-083 | a | 5 |
ZAC14-084 | d | 5 |
ZAC14-085 | b | 5 |
ZAC14-086 | d | 5 |
ZAC14-087 | a | 5 |
ZAC14-088 | d | 5 |
ZAC14-089 | c | 5 |
ZAC14-090 | c | 5 |
ZAC14-091 | d | 5 |
ZAC14-092 | e | 5 |
ZAC14-093 | e | 5 |
ZAC14-094 | b | 5 |
ZAC14-095 | e | 5 |
ZAC14-096 | a | 5 |
ZAC14-097 | c | 5 |
ZAC14-098 | a | 5 |
ZAC14-099 | e | 5 |
ZAC14-100 | c | 5 |
ZAC14-101 | c | 5 |
ZAC14-102 | a | 5 |
ZAC14-103 | a | 5 |
ZAC14-104 | d | 5 |
ZAC14-105 | c | 5 |
ZAC14-106 | d | 5 |
ZAC14-107 | e | 5 |
ZAC14-108 | c | 5 |
ZAC14-109 | b | 5 |
ZAC14-110 | e | 5 |
ZAC14-111 | e | 5 |
ZAC14-112 | b | 5 |
ZAC14-113 | c | 5 |
ZAC14-114 | a | 5 |
ZAC14-115 | c | 5 |
ZAC14-116 | c | 4 |
ZAC14-117 | d | 5 |
ZAC14-118 | d | 5 |
ZAC14-119 | c | 5 |
ZAC14-120 | c | 5 |
ZAC14-121 | d | 5 |
ZAC14-122 | a | 5 |
ZAC14-123 | b | 5 |
ZAC14-124 | c | 5 |
ZAC14-125 | b | 5 |
ZAC14-126 | a | 5 |
ZAC14-127 | c | 5 |
ZAC14-128 | d | 5 |
ZAC14-129 | b | 5 |
ZAC14-130 | d | 5 |
ZAC14-131 | c | 4 |
ZAC14-132 | b | 5 |
ZAC14-133 | d | 5 |
ZAC14-134 | e | 5 |
ZAC14-135 | b | 5 |
ZAC14-136 | c | 5 |
ZAC14-137 | b | 5 |
ZAC14-138 | d | 5 |
ZAC14-139 | b | 5 |
ZAC14-140 | b | 5 |
ZAC14-141 | a | 5 |
ZAC14-142 | d | 5 |
ZAC14-143 | a | 5 |
ZAC14-144 | c | 5 |
ZAC14-145 | e | 5 |
ZAC14-146 | e | 5 |
ZAC14-147 | d | 5 |
ZAC14-148 | a | 5 |
ZAC14-149 | e | 5 |
ZAC14-150 | b | 5 |
ZAC14-151 | c | 5 |
ZAC14-152 | e | 5 |
ZAC14-153 | b | 5 |
ZAC14-154 | c | 5 |
ZAC14-155 | a | 5 |
ZAC14-156 | e | 5 |
ZAC14-157 | d | 5 |
ZAC14-158 | a | 5 |
ZAC14-159 | a | 5 |
ZAC14-160 | c | 5 |
ZAC14-161 | e | 5 |
ZAC14-162 | e | 5 |
ZAC14-163 | c | 5 |
ZAC14-164 | e | 5 |
ZAC14-165 | d | 5 |
ZAC14-166 | a | 5 |
ZAC14-167 | a | 5 |
ZAC14-168 | b | 5 |
ZAC14-169 | d | 5 |
ZAC14-170 | b | 5 |
ZAC14-171 | b | 5 |
ZAC14-172 | e | 5 |
ZAC14-173 | d | 5 |
ZAC14-174 | b | 5 |
ZAC14-175 | c | 5 |
ZAC14-176 | b | 5 |
ZAC14-177 | d | 5 |
ZAC14-178 | a | 5 |
ZAC14-179 | a | 5 |
ZAC14-180 | b | 5 |
ZAC14-181 | b | 5 |
ZAC14-182 | a | 5 |
ZAC14-183 | d | 5 |
ZAC14-184 | e | 5 |
ZAC14-185 | a | 5 |
ZAC14-186 | d | 5 |
ZAC14-187 | e | 5 |
ZAC14-188 | d | 5 |
ZAC14-189 | e | 5 |
ZAC14-190 | c | 5 |
ZAC14-191 | d | 5 |
ZAC14-192 | d | 5 |
ZAC14-193 | e | 5 |
ZAC14-194 | e | 5 |
ZAC14-195 | a | 5 |
ZAC14-196 | b | 5 |

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

Reviewer's flag checks out against source (`14.4.12`: the "poczekaj chwilę, aby materiał zapłynął" instruction is explicitly tied to the *first* layer only, not to every layer — the question's own option C `granica` already says this correctly, but option A's key text overgeneralizes to "każdej z nich"). Fixing it directly.

_[Claude used Edit]_

_[Claude used Edit]_

Now re-running the full gate pipeline on the corrected file to confirm nothing broke.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Edit]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Edit]_

Now full audit + source verification across the whole chapter to confirm this fix is clean and nothing else broke.

_[Claude used Bash]_

_[Claude used Bash]_

0 hard errors now (matches the original baseline — these are the same pre-existing soft warnings from before, unrelated to the fix). Verifying source citations and coverage are still clean.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

All gates still clean after the fix (0 hard audit errors, 344/344 citations confirmed). Now running the final `blind_review.py compare` against the corrected file to double-check the fix didn't accidentally change the key or trip anything else, then moving to export.

_[Claude used Bash]_

_[Claude used Bash]_

Clean — 0 hard errors, only cosmetic straight-quote normalization warnings (auto-handled by `to_sql.py`). Generating the SQL now.

_[Claude used Bash]_

Verifying the SQL output against the export checklist (no destructive statements, correct trailer, `is_active` not clobbered).

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Projects]_

_[Claude used Projects]_

SQL structure matches the ZAC-10 precedent exactly (`zac-14-14-NNN` — same doubling convention already live in Supabase from prior chapters, not a bug). Running the registry check before asking about `registry.py add`.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Empty as expected — confirming this against the project docs before deciding how to handle the missing history.

_[Claude used Projects]_

_[Claude used Bash]_

Registry check confirms 0 collisions (against the empty local registry — the historical ZAC-01–10 registry is still missing from this sandbox, flagged again below). Running `registry.py add` now.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Bash]_

**Claude shared: zac14-CALY-ROZDZIAL-final.sql**

Now updating the project's state doc to reflect the completed pipeline.

_[Claude used Projects]_

ZAC-14 jest zamknięty od A do Z. Podsumowanie:

**Duplikat tabeli recenzji** — miałeś rację, że coś tu śmierdziało: pierwsza wersja "GPT" była identyczna z pierwszym przebiegiem, bo bot dostał klucz zamiast go rozwiązywać. Poprawiony, faktycznie niezależny przebieg przyszedł i też dał 196/196 zgodności klucza, ale z jednym realnym zastrzeżeniem na ZAC14-067.

**ZAC14-067 naprawione** — solver miał rację: klucz twierdził, że przed polimeryzacją czeka się chwilę przy *każdej* warstwie kompozytu, a materiał źródłowy wiąże to wyraźnie tylko z *pierwszą* warstwą. Przeredagowałem opcję i wyjaśnienie, zweryfikowałem ponownie wszystkie bramki (0 błędów, 344/344 cytatów) — klucz się nie zmienił, tylko treść stała się precyzyjna.

**Eksport SQL** — dostarczony, zweryfikowany checklistą (0 DELETE/DROP/TRUNCATE, kończy się `UPDATE topics SET question_count` + COMMIT, `is_active` nietknięte). ID w formacie `zac-14-14-NNN` — to nie błąd, sprawdziłem że dokładnie ten sam wzorzec ma już zaimportowany ZAC-10.

**registry.py add** — dopisano 195/196. ZAC14-176 wypadło, bo dzieli identyczny zestaw etykiet opcji ("stadium 2.0–2.4 miejsca 2") z ZAC14-165 — inny kontekst kliniczny (zęby przednie vs boczne) i inny klucz, więc to nie duplikat treściowy, tylko konserwatywna reguła rejestru. Nie wpływa na SQL — tam jest wszystkich 196.

**Nadal otwarte** (zgłaszam trzeci raz, jak obiecałem): brakuje pliku z historią rejestru ZAC-01–10 (270 wpisów) — sandbox wystartował pusty. Kontrola duplikatów dla ZAC-14 poszła więc tylko wobec pustej bazy, nie pełnej historii. Jak znajdziesz gdzieś ten plik, dorzuć go i przepuszczę ZAC-14 przez `registry.py check` jeszcze raz retroaktywnie.

[attachment: zac14-CALY-ROZDZIAL-final.sql]

## Human

<uploaded_files>
<file><file_path>17_Leczenie_endodontyczne_CZYSTY_TEKST.txt</file_path><file_uuid>f2867606-f866-46af-80bb-34c53f3eaccf</file_uuid></file>
</uploaded_files>

zrób to tak samo jak to poprzednie; pofragmentuj na tury, ustaw subagentów, złóżcie wszystko zusammen, zaprezentujesz finalny arkusz ślepy. pasuje?

[attachment: 17_Leczenie_endodontyczne_CZYSTY_TEKST.txt]

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Bash]_

Tura 8 genuinely didn't complete (connection dropped). Re-launching it before consolidating.

_[Claude used Agent]_

All 10 tury complete. Consolidating into a single chapter file, then running the whole-chapter gate sequence (audit → verify → coverage → apply_plan) exactly like ZAC-14.

_[Claude used Bash]_

172 questions, no ID collisions. Concatenating into the whole-chapter file.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Parses cleanly: 172 distinct questions, 0 warnings. Now running the full whole-chapter gate sequence.

_[Claude used Bash]_

0 hard errors, 298/298 citations confirmed. Now coverage check.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `zac17-luki-batch01.txt`**

```
ID: ZAC17-173
TEMAT: ZAC-17
TYP: T-UZUP
POZIOM: trudne

PYTANIE:
Pacjentka zgłasza się z bólem samoistnym zęba trzonowego i rozpoznanym ostrym zapaleniem tkanek okołowierzchołkowych. Zamiast tradycyjnego, rozciągniętego w czasie schematu wielowizytowego, lekarz planuje zakończyć leczenie kanałowe w jednej lub dwóch wizytach. Takie podejście odzwierciedla kierunek zmian we współczesnej endodoncji polegający na:

A. odejściu od metod mortalnych na rzecz metod przyżyciowych, w tym wyłuszczenia miazgi w znieczuleniu
B. indywidualnej, elektronicznej ocenie długości kanału oraz uznaniu celowości opracowania i wypełniania kanałów do przyszczytowego przewężenia
C. zwróceniu uwagi na mechaniczne opracowanie kanału narzędziami niklowo-tytanowymi połączone z obfitym płukaniem i szczelnym wypełnieniem kanału gutaperką, często po jej cieplnym uplastycznieniu
D. spopularyzowaniu koferdamu oraz wprowadzeniu do endodoncji powiększenia w postaci lup i mikroskopu zabiegowego
E. odstąpieniu od wielowizytowego leczenia zębów z zapaleniem tkanek okołowierzchołkowych na rzecz leczenia jedno- lub dwuwizytowego

KLUCZ: e

WYJAŚNIENIE:
Opisany przypadek — skrócenie leczenia zapalenia tkanek okołowierzchołkowych do jednej lub dwóch wizyt zamiast klasycznego schematu wielowizytowego — jest wprost przykładem jednego z kierunków rozwoju współczesnej endodoncji: **odstąpienia od wielowizytowego leczenia na rzecz leczenia jedno- lub dwuwizytowego**. Pozostałe opcje opisują inne, równolegle zachodzące kierunki zmian — metody przyżyciowe zamiast mortalnych, elektroniczną ocenę długości kanału, mechaniczne opracowanie narzędziami NiTi z płukaniem i wypełnieniem gutaperką, czy spopularyzowanie koferdamu i powiększenia — żaden z nich nie dotyczy bezpośrednio liczby wizyt w leczeniu zapalenia okołowierzchołkowego, więc nie pasuje do opisanej sytuacji klinicznej równie precyzyjnie.

PROJEKT:
encja: kierunki zmian we współczesnej terapii endodontycznej — dopasowanie do opisu przypadku (winietka)
dowód: [17.1] "Odstąpieniu od wielowizytowego leczenia zębów z zapaleniem tkanek okołowierzchołkowych na rzecz leczenia jedno- lub dwuwizytowego."
A: mutacja=zakres (inny punkt listy) | kotwica=to również realny, wymieniony w źródle kierunek zmian | granica=dotyczy metod mortalnych/przyżyciowych, nie liczby wizyt w leczeniu zapalenia okołowierzchołkowego
B: mutacja=zakres (inny punkt listy) | kotwica=również dotyczy precyzji leczenia kanałowego | granica=dotyczy oceny długości kanału, nie schematu wizyt
C: mutacja=zakres (inny punkt listy, długa pułapka) | kotwica=szczegółowy, wiarygodnie brzmiący opis nowoczesnego opracowania i wypełnienia kanału | granica=dotyczy techniki opracowania/wypełnienia, nie liczby wizyt
D: mutacja=zakres (inny punkt listy) | kotwica=również realny kierunek zmian dotyczący warunków pracy | granica=dotyczy izolacji pola zabiegowego i powiększenia, nie liczby wizyt

---
ID: ZAC17-174
TEMAT: ZAC-17
TYP: T-OCEN
POZIOM: trudne

PYTANIE:
Wskaż prawidłową ocenę różnicy między pilnikiem typu K a poszerzaczem typu K:

A. oba narzędzia usuwają zębinę wyłącznie ruchem obrotowym i różnią się jedynie materiałem, z którego są wykonane
B. poszerzacz usuwa zębinę ruchem piłowania, a pilnik K ruchem obrotowym, przy czym pilnik K ma mniejszą liczbę krawędzi tnących
C. pilnik K usuwa zębinę głównie ruchem piłowania i ma większą liczbę krawędzi tnących niż poszerzacz, którego głównym ruchem roboczym jest ruch obrotowy
D. poszerzacz typu K charakteryzuje się mniejszymi odległościami między krawędziami tnącymi niż pilnik typu K, co czyni go bardziej efektywnym w opracowaniu kanałów zakrzywionych o dużym stopniu krzywizny w odcinku wierzchołkowym
E. oba narzędzia są produkowane wyłącznie ze stali, ponieważ stop niklowo-tytanowy stosuje się jedynie w narzędziach maszynowych

KLUCZ: c

WYJAŚNIENIE:
**Pilnik typu K** usuwa zębinę głównie ruchem **piłowania**, a jego dodatkowym zastosowaniem są ćwierćobroty przy wyciąganiu z kanału; charakteryzuje się **większą liczbą krawędzi tnących** niż poszerzacz, co wiąże się z niezbyt dużą efektywnością skrawania. **Poszerzacz typu K**, w przeciwieństwie do pilnika, usuwa zębinę przede wszystkim **ruchem obrotowym** i ma większe odległości między krawędziami tnącymi. Zamiana przypisanych ruchów roboczych (opcja B) odwraca tę zależność. Nieprawdą jest też, że oba narzędzia różnią się wyłącznie materiałem (opcja A) — dziś oba bywają wykonane zarówno ze stali, jak i stopu NiTi (co obala też opcję E), a różnica dotyczy przede wszystkim ruchu roboczego i budowy. Opis w opcji D fabrykuje nieopisaną zależność między odległością krawędzi tnących a opracowaniem kanałów zakrzywionych.

PROJEKT:
encja: różnica między pilnikiem typu K a poszerzaczem typu K (ruch roboczy, budowa)
dowód: [17.12.1.2] "Usuwa zębinę podczas ruchu piłowania (ruch główny); można nim również wykonywać ćwierćobroty podczas wyciągania narzędzia z kanału, lekko dociskając go do ściany. [...] Charakteryzuje się większą liczbą krawędzi tnących niż poszerzacz i niezbyt dużą efektywnością skrawania."
A: mutacja=mechanizm (ruch roboczy) | kotwica=oba narzędzia rzeczywiście różnią się też materiałem wykonania | granica=łamie fakt ruchu roboczego — pilnik K działa głównie ruchem piłowania, nie obrotowym
B: mutacja=mechanizm (odwrócenie ruchów, długa pułapka) | kotwica=oba ruchy są realnie opisane w źródle, tylko przypisane odwrotnie do narzędzi | granica=łamie przypisanie — to poszerzacz działa ruchem obrotowym, a pilnik K ma więcej, nie mniej, krawędzi tnących
D: mutacja=cecha fizyczna (odległość krawędzi, fabrykowany skutek) | kotwica=poszerzacz K rzeczywiście ma inne odległości między krawędziami niż pilnik | granica=to poszerzacz, nie pilnik, ma większe odległości między krawędziami; związek z opracowaniem kanałów zakrzywionych nie jest opisany w źródle
E: mutacja=materiał (nadmierna generalizacja) | kotwica=konwencjonalne narzędzia rzeczywiście bywają wykonane ze stali | granica=oba narzędzia są dziś produkowane również ze stopu NiTi, nie wyłącznie ze stali

---
ID: ZAC17-175
TEMAT: ZAC-17
TYP: T-UZUP
POZIOM: trudne

PYTANIE:
Poszukiwacz kanałów typu C-file jest produkowany w kolejno rosnących rozmiarach:

A. 6, 10, 15 i 20
B. 8, 10, 15 i 20
C. 6, 8, 15 i 20
D. 6, 8, 10 i 15
E. 10, 15, 20 i 25

KLUCZ: d

WYJAŚNIENIE:
Poszukiwacze kanałów typu **C-file** są produkowane w rozmiarach **6, 8, 10 i 15**, kodowanych kolorystycznie zgodnie z systemem ISO — narzędzia te służą do odszukania ujść wąskich, zobliterowanych kanałów i ich wstępnej negocjacji. Pozostałe zestawy liczb pomijają jeden z czterech rzeczywistych rozmiarów (6, 8 lub 10) i wprowadzają w to miejsce sąsiedni rozmiar (20 lub 25), który nie należy do standardowej serii tego narzędzia — S-finder, dla porównania, jest produkowany tylko w jednym rozmiarze (10, uchwyt pomarańczowy), a nie w pełnej serii.

PROJEKT:
encja: seria rozmiarów poszukiwacza kanałów typu C-file
dowód: [17.12.1.4] "Produkowane są w rozmiarach 6, 8, 10 i 15 (np. C-file – kolory uchwytów zgodne z kodem ISO) lub tylko w jednym rozmiarze (np. S-finder – narzędzie wielkości 10, uchwyt w kolorze pomarańczowym)."
A: mutacja=sekwencja (permutacja — usunięcie 8, dodanie 20) | kotwica=20 to realny, kolejny rozmiar w standardowej numeracji ISO | granica=seria C-file kończy się na 15, nie zawiera 20
B: mutacja=sekwencja (permutacja — usunięcie 6, dodanie 20) | kotwica=pozostałe trzy liczby (8,10,15) są prawidłowe | granica=brakuje najmniejszego rozmiaru 6, a 20 nie należy do serii
C: mutacja=sekwencja (permutacja — usunięcie 10, dodanie 20) | kotwica=skrajne liczby (6,8) i jedna prawidłowa (15) są zachowane | granica=brakuje rozmiaru 10, a 20 nie należy do serii
E: mutacja=sekwencja (przesunięcie całej serii o jeden rozmiar w górę, długa pułapka) | kotwica=to cztery kolejne rozmiary z sąsiedniej części standardowej numeracji ISO | granica=cała seria jest przesunięta — C-file zaczyna się od 6, nie od 10, i kończy na 15, nie na 25

---
ID: ZAC17-176
TEMAT: ZAC-17
TYP: T-OCEN
POZIOM: średnie

PYTANIE:
Wskaż prawidłową ocenę zależności między kątnicą zwalniającą a mikrosilnikiem endodontycznym w kontekście ryzyka zaklinowania narzędzia w kanale:

A. oba rozwiązania mają identyczne ryzyko zaklinowania narzędzia, ponieważ prędkość i moment obrotowy ustawia się w nich w ten sam sposób
B. przy kątnicy zwalniającej, gdzie prędkość i moment obrotowy ustawia się ręcznie i tylko z pewną dokładnością, narzędzia częściej ulegają zaklinowaniu niż w nowszych mikrosilnikach, które automatycznie wyłączają się lub włączają autorewers po przekroczeniu momentu obrotowego
C. mikrosilniki endodontyczne, w przeciwieństwie do kątnic zwalniających, nie mają możliwości fabrycznego zaprogramowania prędkości i momentu obrotowego
D. kątnica zwalniająca eliminuje ryzyko zaklinowania narzędzia dzięki wbudowanej funkcji autorewersu, identycznej jak w nowszych mikrosilnikach
E. zaklinowane narzędzie w kątnicy zwalniającej zawsze wymaga jego złamania i pozostawienia w kanale, ponieważ nie da się go wykręcić ręcznie

KLUCZ: b

WYJAŚNIENIE:
W kątnicy zwalniającej prędkość i moment obrotowy ustawia się **ręcznie**, z ograniczoną dokładnością (do wyboru tylko kilka poziomów momentu), co sprzyja częstemu **zaklinowaniu** narzędzia i konieczności jego ręcznego wykręcenia z kanału po wypięciu z kątnicy. Nowsze **mikrosilniki endodontyczne**, w odróżnieniu od kątnicy, mają fabrycznie zaprogramowany moment obrotowy dla poszczególnych systemów narzędzi i automatycznie wyłączają się lub włączają ruch wsteczny (autorewers) po napotkaniu oporu — to właśnie zapobiega zaklinowaniu i złamaniu narzędzia. Nieprawdą jest więc, że oba rozwiązania mają identyczne ryzyko (opcja A) czy że to kątnica ma funkcję autorewersu (opcja D) — to cecha nowszych mikrosilników, nie kątnic. Fałszywe jest też, że mikrosilniki nie mogą mieć fabrycznie zaprogramowanych parametrów (opcja C) oraz że zaklinowane narzędzie zawsze trzeba złamać (opcja E) — źródło opisuje wprost ręczne wykręcenie kleszczykami jako sposób postępowania.

PROJEKT:
encja: zależność między kątnicą zwalniającą a mikrosilnikiem endodontycznym — ryzyko zaklinowania narzędzia
dowód: [17.13.2] "Ponieważ prędkość ustawiana jest ręcznie (tylko z pewną dokładnością, podobnie jak wartość momentu obrotowego – do wyboru jest cztery, a czasem pięć poziomów momentu), narzędzia często ulegają znacznemu zaklinowaniu, co wymaga ich wypięcia z kątnicy i ręcznego wykręcenia z kanału (po uchwyceniu narzędzi kleszczykami)."
A: mutacja=relacja (fałszywa identyczność) | kotwica=oba urządzenia rzeczywiście napędzają te same narzędzia rotacyjne | granica=sposób ustawiania parametrów jest odmienny — ręczny w kątnicy, często automatyczny w mikrosilniku
C: mutacja=relacja (odwrócona zależność) | kotwica=starsze mikrosilniki rzeczywiście wymagają ręcznego ustawienia parametrów | granica=nowsze mikrosilniki mają fabrycznie zaprogramowane parametry — to kątnica zwalniająca nie ma takiej możliwości
D: mutacja=relacja (podmiana podmiotu cechy, długa pułapka) | kotwica=autorewers jest realną, opisaną funkcją napędu endodontycznego | granica=to mikrosilnik, nie kątnica zwalniająca, ma funkcję autorewersu — kątnica nie eliminuje ryzyka zaklinowania
E: mutacja=relacja (nadmierna generalizacja skutku) | kotwica=złamanie zaklinowanego narzędzia jest realnym ryzykiem w endodoncji | granica=źródło opisuje ręczne wykręcenie kleszczykami jako sposób postępowania, nie nieuchronne złamanie

---
ID: ZAC17-177
TEMAT: ZAC-17
TYP: T-OCEN
POZIOM: bardzo trudne

PYTANIE:
Zależność między dwuwersenianem sodu (EDTA) a kwasem cytrynowym stosowanymi do usuwania warstwy mazistej polega na tym, że:

A. oba środki mają silne działanie bakteriobójcze i dlatego stosuje się je jako ostateczną dezynfekcję kanału bezpośrednio przed jego wypełnieniem
B. oba środki mają słabe działanie bakteriobójcze i są wprowadzane do kanału na ok. minutę po jego całkowitym opracowaniu, ale stosuje się je w różnych zakresach stężeń — EDTA zwykle 15–17% (czasem 10%), a kwas cytrynowy 10–40%
C. EDTA i kwas cytrynowy to dwie nazwy tego samego związku chemicznego, różniące się jedynie nazwą handlową preparatu
D. kwas cytrynowy, w przeciwieństwie do EDTA, nie wchodzi w skład lubrykantów stosowanych podczas mechanicznego opracowania kanału, ponieważ jego cząsteczka jest zbyt duża, by przenikać przez warstwę mazistą podczas opracowania narzędziami maszynowymi
E. EDTA usuwa warstwę mazistą wyłącznie z kanałów wąskich, a kwas cytrynowy wyłącznie z kanałów szerokich

KLUCZ: b

WYJAŚNIENIE:
**EDTA** i **kwas cytrynowy** to dwa odrębne środki o zbieżnym zastosowaniu: oba mają **słabe działanie bakteriobójcze** i oba wprowadza się do kanału na ok. **minutę** dopiero **po jego całkowitym opracowaniu**, po czym dokładnie wypłukuje — ich rolą jest usunięcie warstwy mazistej, a nie ostateczna dezynfekcja (co obala opcję A). Różnią się jednak stosowanym **zakresem stężeń**: EDTA najczęściej 15–17% (czasem 10%), kwas cytrynowy szerzej, 10–40%. Traktowanie ich jako tej samej substancji pod dwiema nazwami (opcja C) jest fałszywą tożsamością — to odrębne związki chemiczne o zbieżnym, ale nie identycznym zastosowaniu. Nieprawdą jest też, że kwas cytrynowy nie wchodzi w skład lubrykantów z powodu wielkości cząsteczki (opcja D) — to fabrykowany mechanizm, w źródle rola składnika lubrykantu jest opisana dla EDTA, nie zaprzeczona dla kwasu cytrynowego z podanego powodu. Fałszywy jest też podział zastosowania według szerokości kanału (opcja E) — źródło nie różnicuje tych środków w ten sposób.

PROJEKT:
encja: zależność między EDTA a kwasem cytrynowym w usuwaniu warstwy mazistej
dowód: [17.14.2.3] "Najczęściej jest stosowany w postaci 15–17% roztworu (czasem roztworu 10%) ze względu na zdolność do usuwania warstwy mazistej. [...] Ma słabe działanie bakteriobójcze."
A: mutacja=mechanizm (siła działania bakteriobójczego) | kotwica=dezynfekcja kanału przed wypełnieniem jest realnym, ważnym etapem leczenia | granica=oba środki mają słabe, nie silne, działanie bakteriobójcze — ich rolą jest usunięcie warstwy mazistej
C: mutacja=relacja (fałszywa tożsamość) | kotwica=oba środki mają zbieżne zastosowanie i sposób podawania | granica=to dwa odrębne związki chemiczne o różnych zakresach stężeń, nie ta sama substancja
D: mutacja=mechanizm (fabrykowany powód, długa pułapka) | kotwica=lubrykanty są realnym, opisanym zastosowaniem środków chelatujących w endodoncji | granica=rola składnika lubrykantu jest w źródle opisana dla EDTA; brak podstawy do zaprzeczenia jej dla kwasu cytrynowego z powodu wielkości cząsteczki
E: mutacja=zakres (podział wg szerokości kanału) | kotwica=szerokość kanału rzeczywiście wpływa na dobór niektórych narzędzi i technik endodontycznych | granica=źródło nie różnicuje zastosowania EDTA i kwasu cytrynowego według szerokości kanału

---
ID: ZAC17-178
TEMAT: ZAC-17
TYP: T-ZEST
POZIOM: trudne

PYTANIE:
Oceń poprawność stwierdzeń dotyczących wybranych narzędzi i urządzeń stosowanych do mechanicznego opracowania kanału korzeniowego:

1) poszukiwacze kanałów, takie jak C-file, służą do odszukania ujść wąskich, zobliterowanych kanałów i ich wstępnej negocjacji
2) pilnik typu H, w przeciwieństwie do pilnika typu K, usuwa zębinę wyłącznie ruchem obrotowym
3) poszukiwacze kanałów są dość sztywne, dzięki czemu nie ulegają łatwo zniszczeniu podczas sondowania ujść kanałowych
4) kątnica zwalniająca umożliwia fabryczne zaprogramowanie prędkości i momentu obrotowego dla poszczególnych systemów narzędzi
5) poszukiwacze kanałów są idealne do wstępnego opracowania zobliterowanych kanałów

A. 1, 3 i 5
B. 2 i 4
C. 1, 2 i 3
D. 3, 4 i 5
E. 1, 4 i 5

KLUCZ: a

WYJAŚNIENIE:
Prawdziwe są trzy stwierdzenia: poszukiwacze kanałów typu **C-file** rzeczywiście służą do odszukania ujść wąskich, zobliterowanych kanałów i ich **wstępnej negocjacji**, są przy tym **dość sztywne**, dzięki czemu nie ulegają łatwo zniszczeniu podczas sondowania, i są **idealne do wstępnego opracowania** zobliterowanych kanałów. Nieprawdą jest natomiast, że pilnik typu H usuwa zębinę wyłącznie ruchem obrotowym — to pilnik typu K działa głównie ruchem piłowania, a przypisanie ruchu obrotowego jako jedynego pilnikowi H nie ma potwierdzenia w opisanym materiale. Fałszywe jest też, że kątnica zwalniająca umożliwia fabryczne zaprogramowanie prędkości i momentu — to cecha nowszych **mikrosilników endodontycznych**, nie kątnicy zwalniającej, w której parametry ustawia się ręcznie.

PROJEKT:
encja: narzędzia i urządzenia do mechanicznego opracowania kanału — poszukiwacze kanałów, pilnik H, kątnica zwalniająca
dowód: [17.12.1.4] "Są to ręczne narzędzia służące do odszukania ujść wąskich kanałów korzeniowych i ich negocjacji (kateteryzacji) [...] Idealne do wstępnego opracowania zobliterowanych kanałów. [...] Ponieważ są dość sztywne (odporne na zgięcie wierzchołka), nie ulegają zniszczeniu podczas próby odnalezienia ujść kanałów (sondowania)."
prawda: 1, 3, 5
fałsz: 2 — [17.12.1.2] pilnik typu K, nie H, "usuwa zębinę podczas ruchu piłowania (ruch główny)", więc przypisanie ruchu wyłącznie obrotowego pilnikowi H jako kontrast wobec pilnika K nie ma podstawy w opisanym materiale; 4 — [17.13.1] "W nowszych modelach prędkość i moment obrotowy jest fabrycznie zaprogramowany" dotyczy mikrosilnika endodontycznego, a nie kątnicy zwalniającej, w której [17.13.2] "prędkość ustawiana jest ręcznie"
A: KLUCZ
B: mutacja=podmiana pozycji 1, 3, 5 na 2, 4 | kotwica=… | granica=…
C: mutacja=podmiana pozycji 5 na 2 | kotwica=… | granica=…
D: mutacja=podmiana pozycji 1 na 4 | kotwica=… | granica=…
E: mutacja=podmiana pozycji 3 na 4 | kotwica=… | granica=…

---
ID: ZAC17-179
TEMAT: ZAC-17
TYP: T-UZUP
POZIOM: trudne

PYTANIE:
U pacjenta z martwą miazgą i wysiękiem zapalnym w kanale lekarz planuje założenie na jedną wizytę czasowej wkładki dezynfekującej z gotowej pasty na bazie jodoformu. Zgodnie z opisanym mechanizmem działania, taka wkładka:

A. działa wysuszająco, jest silnym antyseptykiem i nie drażni tkanek okołowierzchołkowych, ale jest alergenem mogącym przebarwić koronę zęba, jeśli nie zostanie z niej dokładnie usunięta
B. nie ma żadnego działania antyseptycznego i pełni wyłącznie funkcję mechanicznego wypełnienia przestrzeni kanału do czasu kolejnej wizyty
C. działa drażniąco na tkanki okołowierzchołkowe, dlatego jest przeciwwskazana w leczeniu zębów z martwą miazgą i wysiękiem zapalnym
D. wymaga rozpuszczenia w podchlorynie sodu bezpośrednio przed wprowadzeniem do kanału, ponieważ w postaci gotowej pasty nie nadaje się do aplikacji igłą Lentulo
E. jest pozbawiona właściwości alergizujących, dzięki czemu można ją bezpiecznie pozostawić w komorze zęba na stałe, bez konieczności usuwania przed ostatecznym wypełnieniem

KLUCZ: a

WYJAŚNIENIE:
Jod, stosowany w endodoncji najczęściej w postaci **jodoformu**, jest **niezwykle skutecznym antyseptykiem**, działa **wysuszająco** i **nie drażni tkanek okołowierzchołkowych** — co czyni go odpowiednim wyborem przy martwej miazdze z wysiękiem zapalnym. Jest jednak **alergenem** i może **przebarwić koronę zęba**, jeśli nie zostanie dokładnie usunięty z komory przed ostatecznym wypełnieniem. Nieprawdą jest więc, że nie ma działania antyseptycznego (opcja B) czy że drażni tkanki okołowierzchołkowe (opcja C) — to odwrócenie opisanych właściwości. Fałszywe jest też, że wymaga rozpuszczenia w podchlorynie sodu przed aplikacją (opcja D) — gotową pastę wprowadza się do kanału za pomocą igły Lentulo bez takiego etapu — oraz że można ją bezpiecznie pozostawić na stałe w komorze (opcja E) — właśnie ze względu na ryzyko przebarwienia i alergizacji wymaga dokładnego usunięcia.

PROJEKT:
encja: właściwości jodoformu jako wkładki dezynfekującej do kanału korzeniowego (winietka)
dowód: [17.18.2] "Jod jest niezwykle skutecznym antyseptykiem, działa wysuszająco oraz nie drażni tkanek okołowierzchołkowych. Jest jednak alergenem i może przebarwić koronę zęba, jeśli nie zostanie usunięty z komory zęba."
B: mutacja=mechanizm (zaprzeczenie działania) | kotwica=wypełnienie przestrzeni kanału jest realnym, dodatkowym efektem obecności wkładki | granica=jodoform ma opisane, silne działanie antyseptyczne — to nie jest wyłącznie wypełniacz mechaniczny
C: mutacja=mechanizm (odwrócenie cechy) | kotwica=drażnienie tkanek okołowierzchołkowych jest realnym ryzykiem niektórych preparatów endodontycznych | granica=źródło wprost stwierdza, że jod nie drażni tkanek okołowierzchołkowych — to odwrócona zależność
D: mutacja=procedura (fabrykowany krok) | kotwica=podchloryn sodu jest realnym, często stosowanym środkiem w endodoncji | granica=gotową pastę jodoformową wprowadza się igłą Lentulo bezpośrednio, bez opisanego etapu rozpuszczania w podchlorynie
E: mutacja=cecha (zaprzeczenie alergizacji, długa pułapka) | kotwica=trwałe pozostawienie materiału w kanale jest realną praktyką w niektórych innych sytuacjach klinicznych | granica=jod jest opisany wprost jako alergen wymagający dokładnego usunięcia przed ostatecznym wypełnieniem, nie jako materiał bezpieczny do pozostawienia na stałe

---
ID: ZAC17-180
TEMAT: ZAC-17
TYP: T-ZEST
POZIOM: trudne

PYTANIE:
Oceń poprawność stwierdzeń dotyczących biologicznych metod leczenia miazgi metodą dwuseansową (stepwise excavation) oraz przebiegu leczenia metodą bezpośredniego przykrycia miazgi:

1) w metodzie dwuseansowej podczas pierwszej wizyty postępowanie jest identyczne jak w metodzie jednoseansowej
2) po co najmniej 3 miesiącach od pierwszej wizyty usuwa się całkowicie zastosowany materiał i doczyszcza dno ubytku z odwapnionej zębiny
3) metoda dwuseansowa jest obecnie preferowana nad całkowitym usunięciem rozmiękłej zębiny z bezpośrednim przykryciem miazgi
4) w przebiegu bezpośredniego przykrycia miazgi preparat zakłada się w miejscu obnażenia z silnym uciskiem, aby zapewnić jak najściślejszy kontakt z miazgą
5) przy stosowaniu preparatu Biodentine do bezpośredniego przykrycia miazgi, po jego założeniu grubszą warstwą i związaniu (po ok. 12 minutach), można od razu wykonać ostateczne wypełnienie

A. 1 i 2
B. 3 i 4
C. 1, 2 i 5
D. 2, 3 i 5
E. 4 i 5

KLUCZ: c

WYJAŚNIENIE:
Prawdziwe są trzy stwierdzenia: w metodzie dwuseansowej pierwsza wizyta **przebiega identycznie** jak w metodzie jednoseansowej, a po **co najmniej 3 miesiącach** usuwa się materiał i doczyszcza dno ubytku z odwapnionej zębiny; przy stosowaniu **Biodentine** do bezpośredniego przykrycia, po założeniu grubszej warstwy i związaniu po ok. **12 minutach**, materiał można od razu ostatecznie wypełnić. Nieprawdą jest natomiast, że metoda dwuseansowa jest dziś preferowana — jest **odwrotnie**: obecnie preferuje się całkowite usunięcie rozmiękłej zębiny z bezpośrednim przykryciem miazgi. Fałszywe jest też, że preparat w bezpośrednim przykryciu zakłada się z **silnym uciskiem** — źródło wprost zastrzega zakładanie **bez wywierania nacisku**, mimo koniecznego kontaktu z miazgą.

PROJEKT:
encja: metoda dwuseansowa pośredniego przykrycia miazgi i przebieg leczenia bezpośredniego przykrycia miazgi
dowód: [17.3.1.2] "Podczas pierwszej wizyty postępowanie jest identyczne z opisanym wyżej. Po co najmniej 3 miesiącach należy usunąć całkowicie zastosowany materiał i doczyścić dno ubytku, usuwając odwapnioną zębinę."
prawda: 1, 2, 5
fałsz: 3 — [17.3.1.2] "Dwuseansowe leczenie jest obecnie rzadko stosowane, preferowane jest bowiem całkowite usunięcie rozmiękłej zębiny i w przypadku obnażenia miazgi jej bezpośrednie pokrycie", więc to metoda jednoseansowa z bezpośrednim przykryciem jest preferowana, nie dwuseansowa; 4 — [17.3.2.1] "Preparat zakłada się w miejscu obnażenia/zranienia bez wywierania nacisku, chociaż konieczny jest kontakt z miazgą", więc zakładanie z silnym uciskiem jest sprzeczne ze źródłem
A: mutacja=podmiana pozycji 5 na 3 | kotwica=… | granica=…
B: mutacja=podmiana pozycji 1, 2, 5 na 3, 4 | kotwica=… | granica=…
C: KLUCZ
D: mutacja=podmiana pozycji 1 na 3 | kotwica=… | granica=…
E: mutacja=podmiana pozycji 1, 2 na 4 | kotwica=… | granica=…

---
ID: ZAC17-181
TEMAT: ZAC-17
TYP: T-UZUP
POZIOM: trudne
NEGATYWNE: tak

PYTANIE:
Nieprawidłowo podanym czasem utrzymywania wkładki jodoformowej w kanale korzeniowym przed jej ostatecznym usunięciem jest:

A. 3–4 tygodnie
B. 1 tydzień
C. 10 dni
D. 12 dni
E. 2 tygodnie

KLUCZ: a

WYJAŚNIENIE:
Wkładkę jodoformową wprowadza się do kanału na okres **1–2 tygodni**, po czym przed ostatecznym wypełnieniem należy ją dokładnie usunąć z kanału. Wartości mieszczące się w tym przedziale — tydzień, 10 dni, 12 dni czy dwa tygodnie — są zgodne z opisanym zaleceniem. **3–4 tygodnie** wykraczają poza podany zakres czasowy i nie odpowiadają opisanemu okresowi utrzymywania tej wkładki.

PROJEKT:
encja: czas utrzymywania wkładki jodoformowej w kanale korzeniowym
dowód: [17.18.2] "Do kanału wprowadza się go na 1–2 tygodnie; przed ostatecznym wypełnieniem należy go dokładnie usunąć z kanału."
B: mutacja=wartość liczbowa (dolna granica zakresu) | kotwica=to wartość leżąca dokładnie na dolnej granicy podanego przedziału | granica=nie dotyczy — to prawdziwa, mieszcząca się w zakresie 1–2 tygodni wartość
C: mutacja=wartość liczbowa (sąsiad numeryczny wewnątrz zakresu) | kotwica=10 dni to wartość pośrednia między tydzień a dwa tygodnie | granica=nie dotyczy — mieści się w zakresie 1–2 tygodni
D: mutacja=wartość liczbowa (sąsiad numeryczny blisko górnej granicy) | kotwica=12 dni brzmi jak precyzyjna, klinicznie prawdopodobna wartość | granica=nie dotyczy — mieści się w zakresie 1–2 tygodni
E: mutacja=wartość liczbowa (górna granica zakresu) | kotwica=to wartość leżąca dokładnie na górnej granicy podanego przedziału | granica=nie dotyczy — to prawdziwa, mieszcząca się w zakresie 1–2 tygodni wartość

---
ID: ZAC17-182
TEMAT: ZAC-17
TYP: T-ZEST
POZIOM: trudne

PYTANIE:
Oceń poprawność stwierdzeń dotyczących wkładek dezynfekujących stosowanych w kanale korzeniowym:

1) jodoform może być mieszany z nośnikiem, np. maścią alantoinową, i wprowadzany do kanału za pomocą igły Lentulo
2) metronidazol stosowany jako wkładka do kanału ma silne działanie w stosunku do bakterii beztlenowych
3) gotowa 10% pasta metronidazolu powinna szczelnie wypełniać kanał na okres 2–3 dni
4) na rynku dostępne są gotowe pasty stanowiące połączenie jodoformu i wodorotlenku wapnia
5) wkładka jodoformowa nigdy nie może zostać połączona z żadnym innym preparatem endodontycznym, ponieważ traci wówczas swoje właściwości antyseptyczne

A. 1, 2, 3 i 4
B. 1, 2 i 5
C. 2, 3, 4 i 5
D. 1, 3 i 4
E. wszystkie wymienione

KLUCZ: a

WYJAŚNIENIE:
Prawdziwe są cztery stwierdzenia: **jodoform** rzeczywiście miesza się z nośnikiem, np. maścią alantoinową, i wprowadza igłą Lentulo; **metronidazol** ma silne działanie wobec bakterii **beztlenowych** i w postaci gotowej 10% pasty powinien szczelnie wypełniać kanał na **2–3 dni**; na rynku dostępne są też gotowe pasty łączące **jodoform z wodorotlenkiem wapnia**. Nieprawdą jest natomiast, że wkładka jodoformowa nigdy nie może być połączona z innym preparatem — źródło wprost opisuje gotowe preparaty łączone, co **przeczy** tezie o całkowitej niekompatybilności.

PROJEKT:
encja: wkładki dezynfekujące do kanału korzeniowego — jodoform, metronidazol, preparaty łączone
dowód: [17.18.4] "Jest to chemioterapeutyk o silnym działaniu w stosunku do bakterii beztlenowych, stosowany jako wkładka do kanału w postaci gotowej 10% pasty [...] Kanał należy nim wypełnić szczelnie na okres 2–3 dni."
prawda: 1, 2, 3, 4
fałsz: 5 — [17.18.2] "Na rynku są dostępne gotowe zarówno pasty zawierające w swoim składzie jodoform, jak i pasty stanowiące połączenie jodoformu i wodorotlenku wapnia", więc istnienie preparatów łączonych z jodoformem wprost przeczy tezie o jego całkowitej niekompatybilności z innymi preparatami
A: KLUCZ
B: mutacja=podmiana pozycji 3, 4 na 5 | kotwica=… | granica=…
C: mutacja=podmiana pozycji 1 na 5 | kotwica=… | granica=…
D: mutacja=podmiana pozycji 2 na — (usunięcie) | kotwica=… | granica=…
E: mutacja=dodanie pozycji 5 | kotwica=… | granica=…

```

_[Claude used Bash]_

_[Claude used Edit]_

_[Claude used Bash]_

Multiple issues to fix — SOURCE_VOICE false-source-voice phrasing, letter references in explanations, key-length violations, and (most importantly) three T-ZEST questions where I built option combinations by hand instead of using `zest_builder.py`'s literal output. Fixing systematically.

_[Claude used Read]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

Now Q176 (key length + letter refs) and Q177 (key length + letter refs + SOURCE_VOICE):

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

Now Q178 — rewriting T-ZEST options to match `zest_builder.py`'s literal combo:

_[Claude used Edit]_

_[Claude used Edit]_

Now Q179 (key length + letter refs):

_[Claude used Edit]_

_[Claude used Edit]_

Now Q180 — full rewrite to match `zest_builder`'s combo [2], including changing statement 5 to a genuinely false claim:

_[Claude used Edit]_

Now Q181 (key-longest-by-characters fix) and Q182 (full T-ZEST rewrite):

_[Claude used Edit]_

_[Claude used Edit]_

Now the full Q182 rewrite (matching combo [3]: A=tylko5, B=1,2,3,5, C=1,3,4,5, D=1,2,3,4 KLUCZ, E=1,2):

_[Claude used Edit]_

Now re-running the audit to check remaining issues.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Edit]_

_[Claude used Bash]_

0 hard errors now — moving on to source verification.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

Re-running the full gate sequence on the gap-fill batch.

_[Claude used Bash]_

Both gates green — 0 hard errors, 16/16 citations confirmed. Now merging the gap-fill batch into the whole-chapter file.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

182 questions parsed cleanly, unique IDs. Now running the full whole-chapter gate sequence: audit, verify, coverage, and finally `apply_plan.py` on the entire merged file.

_[Claude used Bash]_

0 hard errors on the full 182-question chapter, only contextual warnings (consistent with the pattern already accepted throughout ZAC-14/17). Now verify_source and coverage on the whole file.

_[Claude used Bash]_

314/314 citations confirmed, 100%. Now coverage on the whole file to confirm gaps are resolved.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Key distribution rebalanced. Now re-verify audit/verify/parse on the balanced file before generating the blind review sheet.

_[Claude used Bash]_

All gates green on the balanced whole-chapter file. Generating the blind-review sheet now.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Sheet generated cleanly — 182 questions, keyless. Delivering it now along with the source material, and updating the project doc.

_[Claude used Bash]_

**Claude shared: zac17-arkusz-slepy.txt, zac17.txt**

_[Claude used Projects]_

Gotowe, Miłoszu! 🦷

Powtórzyłem dokładnie schemat z ZAC-14 na rozdziale 17 (Leczenie endodontyczne):

**Co się stało po drodze:** źródło nie miało własnej numeracji sekcji (inaczej niż ZAC-14), więc lokalizatory trzeba było wstawiać od zera — 90 sztuk, aż do poziomu 17.14.2.5 czy 17.22.5. 10 tur, 10 subagentów, jedna tura padła w połowie (zerwane połączenie) i trzeba ją było odpalić ponownie. Po scaleniu 172 pytań `coverage.py` wykrył 23 luki (8% materiału) — dobiłem je 10 dodatkowymi pytaniami, przy czym sam złamałem własną świętą zasadę i ręcznie wymyśliłem kombinacje opcji w trzech pytaniach T-ZEST zamiast wziąć je dosłownie z `zest_builder.py`. Audyt to złapał, poprawiłem (łącznie ze zmianą jednego klucza i przepisaniem treści jednego stwierdzenia z prawdy na fałsz, żeby pasowało do wymuszonego układu).

**Wynik końcowy:** 182 pytania (ZAC17-001–182), pełna bramka na zielono — 0 błędów twardych w audycie, 314/314 cytatów potwierdzonych w źródle, klucze zbalansowane po `apply_plan.py` (a=37/b=37/c=36/d=36/e=36). Zostało świadomie pominiętych 15 drobnych luk (3% materiału) — głównie nagłówki-kontenery bez własnej treści, opisałem to w projekcie.

Wysłałem Ci arkusz ślepej recenzji (bez kluczy) plus materiał źródłowy — wrzuć je do osobnego, czystego okna czatu (żeby recenzent nie miał dostępu do kluczy) i przyślij mi z powrotem wypełnioną tabelkę w formacie `ID | litera | pewność(1-5) | uwaga`. Dopiero po potwierdzonej recenzji lecimy dalej z SQL-em i rejestrem — dokładnie jak w ZAC-14.

[attachment: zac17-arkusz-slepy.txt]

[attachment: zac17.txt]

## Human

ZAC17-001 | d | 5 |
ZAC17-002 | a | 5 |
ZAC17-003 | b | 5 |
ZAC17-004 | c | 5 |
ZAC17-005 | b | 5 |
ZAC17-006 | d | 4 |
ZAC17-007 | b | 5 |
ZAC17-008 | b | 5 |
ZAC17-009 | d | 5 |
ZAC17-010 | b | 5 |
ZAC17-011 | d | 5 |
ZAC17-012 | d | 5 |
ZAC17-013 | b | 5 |
ZAC17-014 | c | 5 |
ZAC17-015 | d | 5 |
ZAC17-016 | c | 5 |
ZAC17-017 | e | 5 |
ZAC17-018 | b | 5 |
ZAC17-019 | e | 5 |
ZAC17-020 | d | 5 |
ZAC17-021 | a | 5 |
ZAC17-022 | b | 5 |
ZAC17-023 | c | 5 |
ZAC17-024 | c | 5 |
ZAC17-025 | e | 5 |
ZAC17-026 | d | 5 |
ZAC17-027 | e | 5 |
ZAC17-028 | b | 5 |
ZAC17-029 | c | 5 |
ZAC17-030 | c | 5 |
ZAC17-031 | e | 5 |
ZAC17-032 | e | 4 |
ZAC17-033 | a | 5 |
ZAC17-034 | e | 5 |
ZAC17-035 | b | 5 |
ZAC17-036 | a | 5 |
ZAC17-037 | e | 5 |
ZAC17-038 | d | 5 |
ZAC17-039 | a | 5 |
ZAC17-040 | b | 5 |
ZAC17-041 | b | 5 |
ZAC17-042 | b | 5 |
ZAC17-043 | b | 5 |
ZAC17-044 | b | 5 |
ZAC17-045 | c | 5 |
ZAC17-046 | b | 5 |
ZAC17-047 | d | 5 |
ZAC17-048 | d | 5 |
ZAC17-049 | e | 5 |
ZAC17-050 | d | 5 |
ZAC17-051 | b | 5 |
ZAC17-052 | e | 5 |
ZAC17-053 | c | 5 |
ZAC17-054 | d | 5 |
ZAC17-055 | b | 5 |
ZAC17-056 | e | 5 |
ZAC17-057 | d | 5 |
ZAC17-058 | c | 5 |
ZAC17-059 | a | 5 |
ZAC17-060 | e | 5 |
ZAC17-061 | c | 5 |
ZAC17-062 | c | 5 |
ZAC17-063 | a | 5 |
ZAC17-064 | d | 5 |
ZAC17-065 | a | 5 |
ZAC17-066 | d | 4 |
ZAC17-067 | c | 5 |
ZAC17-068 | d | 5 |
ZAC17-069 | e | 5 |
ZAC17-070 | d | 5 |
ZAC17-071 | b | 5 |
ZAC17-072 | b | 5 |
ZAC17-073 | a | 5 |
ZAC17-074 | e | 5 |
ZAC17-075 | c | 5 |
ZAC17-076 | e | 5 |
ZAC17-077 | e | 5 |
ZAC17-078 | a | 5 |
ZAC17-079 | d | 5 |
ZAC17-080 | b | 5 |
ZAC17-081 | e | 5 |
ZAC17-082 | e | 5 |
ZAC17-083 | a | 5 |
ZAC17-084 | c | 5 |
ZAC17-085 | e | 5 |
ZAC17-086 | c | 5 |
ZAC17-087 | a | 5 |
ZAC17-088 | d | 5 |
ZAC17-089 | d | 5 |
ZAC17-090 | a | 5 |
ZAC17-091 | a | 5 |
ZAC17-092 | e | 5 |
ZAC17-093 | b | 5 |
ZAC17-094 | e | 5 |
ZAC17-095 | e | 5 |
ZAC17-096 | b | 5 |
ZAC17-097 | a | 5 |
ZAC17-098 | e | 5 |
ZAC17-099 | b | 5 |
ZAC17-100 | e | 5 |
ZAC17-101 | c | 5 |
ZAC17-102 | a | 5 |
ZAC17-103 | c | 5 |
ZAC17-104 | d | 5 |
ZAC17-105 | c | 5 |
ZAC17-106 | d | 5 |
ZAC17-107 | a | 5 |
ZAC17-108 | c | 5 |
ZAC17-109 | c | 5 |
ZAC17-110 | b | 5 |
ZAC17-111 | e | 5 |
ZAC17-112 | e | 5 |
ZAC17-113 | c | 5 |
ZAC17-114 | c | 5 |
ZAC17-115 | a | 5 |
ZAC17-116 | b | 5 |
ZAC17-117 | a | 5 |
ZAC17-118 | a | 5 |
ZAC17-119 | b | 5 |
ZAC17-120 | e | 5 |
ZAC17-121 | d | 5 |
ZAC17-122 | c | 5 |
ZAC17-123 | c | 5 |
ZAC17-124 | a | 5 |
ZAC17-125 | c | 5 |
ZAC17-126 | c | 5 |
ZAC17-127 | e | 5 |
ZAC17-128 | b | 5 |
ZAC17-129 | a | 5 |
ZAC17-130 | c | 5 |
ZAC17-131 | d | 5 |
ZAC17-132 | b | 5 |
ZAC17-133 | d | 5 |
ZAC17-134 | e | 5 |
ZAC17-135 | e | 5 |
ZAC17-136 | b | 5 |
ZAC17-137 | a | 5 |
ZAC17-138 | d | 5 |
ZAC17-139 | a | 5 |
ZAC17-140 | d | 5 |
ZAC17-141 | b | 5 |
ZAC17-142 | c | 5 |
ZAC17-143 | d | 5 |
ZAC17-144 | a | 5 |
ZAC17-145 | e | 4 |
ZAC17-146 | d | 5 |
ZAC17-147 | b | 5 |
ZAC17-148 | a | 5 |
ZAC17-149 | e | 5 |
ZAC17-150 | c | 5 |
ZAC17-151 | b | 5 |
ZAC17-152 | d | 5 |
ZAC17-153 | e | 5 |
ZAC17-154 | d | 5 |
ZAC17-155 | a | 5 |
ZAC17-156 | a | 5 |
ZAC17-157 | b | 5 |
ZAC17-158 | c | 5 |
ZAC17-159 | a | 5 |
ZAC17-160 | c | 5 |
ZAC17-161 | d | 5 |
ZAC17-162 | e | 5 |
ZAC17-163 | a | 5 |
ZAC17-164 | b | 5 |
ZAC17-165 | d | 5 |
ZAC17-166 | a | 5 |
ZAC17-167 | d | 5 |
ZAC17-168 | c | 5 |
ZAC17-169 | c | 5 |
ZAC17-170 | b | 5 |
ZAC17-171 | b | 5 |
ZAC17-172 | b | 5 |
ZAC17-173 | c | 5 |
ZAC17-174 | a | 5 |
ZAC17-175 | b | 5 |
ZAC17-176 | e | 5 |
ZAC17-177 | e | 5 |
ZAC17-178 | a | 5 |
ZAC17-179 | a | 5 |
ZAC17-180 | c | 5 |
ZAC17-181 | a | 5 |
ZAC17-182 | d | 5 |

## Assistant

_[Claude used Bash]_

**Claude created `zac17-recenzja1.txt`**

```
ZAC17-001 | d | 5 |
ZAC17-002 | a | 5 |
ZAC17-003 | b | 5 |
ZAC17-004 | c | 5 |
ZAC17-005 | b | 5 |
ZAC17-006 | d | 4 |
ZAC17-007 | b | 5 |
ZAC17-008 | b | 5 |
ZAC17-009 | d | 5 |
ZAC17-010 | b | 5 |
ZAC17-011 | d | 5 |
ZAC17-012 | d | 5 |
ZAC17-013 | b | 5 |
ZAC17-014 | c | 5 |
ZAC17-015 | d | 5 |
ZAC17-016 | c | 5 |
ZAC17-017 | e | 5 |
ZAC17-018 | b | 5 |
ZAC17-019 | e | 5 |
ZAC17-020 | d | 5 |
ZAC17-021 | a | 5 |
ZAC17-022 | b | 5 |
ZAC17-023 | c | 5 |
ZAC17-024 | c | 5 |
ZAC17-025 | e | 5 |
ZAC17-026 | d | 5 |
ZAC17-027 | e | 5 |
ZAC17-028 | b | 5 |
ZAC17-029 | c | 5 |
ZAC17-030 | c | 5 |
ZAC17-031 | e | 5 |
ZAC17-032 | e | 4 |
ZAC17-033 | a | 5 |
ZAC17-034 | e | 5 |
ZAC17-035 | b | 5 |
ZAC17-036 | a | 5 |
ZAC17-037 | e | 5 |
ZAC17-038 | d | 5 |
ZAC17-039 | a | 5 |
ZAC17-040 | b | 5 |
ZAC17-041 | b | 5 |
ZAC17-042 | b | 5 |
ZAC17-043 | b | 5 |
ZAC17-044 | b | 5 |
ZAC17-045 | c | 5 |
ZAC17-046 | b | 5 |
ZAC17-047 | d | 5 |
ZAC17-048 | d | 5 |
ZAC17-049 | e | 5 |
ZAC17-050 | d | 5 |
ZAC17-051 | b | 5 |
ZAC17-052 | e | 5 |
ZAC17-053 | c | 5 |
ZAC17-054 | d | 5 |
ZAC17-055 | b | 5 |
ZAC17-056 | e | 5 |
ZAC17-057 | d | 5 |
ZAC17-058 | c | 5 |
ZAC17-059 | a | 5 |
ZAC17-060 | e | 5 |
ZAC17-061 | c | 5 |
ZAC17-062 | c | 5 |
ZAC17-063 | a | 5 |
ZAC17-064 | d | 5 |
ZAC17-065 | a | 5 |
ZAC17-066 | d | 4 |
ZAC17-067 | c | 5 |
ZAC17-068 | d | 5 |
ZAC17-069 | e | 5 |
ZAC17-070 | d | 5 |
ZAC17-071 | b | 5 |
ZAC17-072 | b | 5 |
ZAC17-073 | a | 5 |
ZAC17-074 | e | 5 |
ZAC17-075 | c | 5 |
ZAC17-076 | e | 5 |
ZAC17-077 | e | 5 |
ZAC17-078 | a | 5 |
ZAC17-079 | d | 5 |
ZAC17-080 | b | 5 |
ZAC17-081 | e | 5 |
ZAC17-082 | e | 5 |
ZAC17-083 | a | 5 |
ZAC17-084 | c | 5 |
ZAC17-085 | e | 5 |
ZAC17-086 | c | 5 |
ZAC17-087 | a | 5 |
ZAC17-088 | d | 5 |
ZAC17-089 | d | 5 |
ZAC17-090 | a | 5 |
ZAC17-091 | a | 5 |
ZAC17-092 | e | 5 |
ZAC17-093 | b | 5 |
ZAC17-094 | e | 5 |
ZAC17-095 | e | 5 |
ZAC17-096 | b | 5 |
ZAC17-097 | a | 5 |
ZAC17-098 | e | 5 |
ZAC17-099 | b | 5 |
ZAC17-100 | e | 5 |
ZAC17-101 | c | 5 |
ZAC17-102 | a | 5 |
ZAC17-103 | c | 5 |
ZAC17-104 | d | 5 |
ZAC17-105 | c | 5 |
ZAC17-106 | d | 5 |
ZAC17-107 | a | 5 |
ZAC17-108 | c | 5 |
ZAC17-109 | c | 5 |
ZAC17-110 | b | 5 |
ZAC17-111 | e | 5 |
ZAC17-112 | e | 5 |
ZAC17-113 | c | 5 |
ZAC17-114 | c | 5 |
ZAC17-115 | a | 5 |
ZAC17-116 | b | 5 |
ZAC17-117 | a | 5 |
ZAC17-118 | a | 5 |
ZAC17-119 | b | 5 |
ZAC17-120 | e | 5 |
ZAC17-121 | d | 5 |
ZAC17-122 | c | 5 |
ZAC17-123 | c | 5 |
ZAC17-124 | a | 5 |
ZAC17-125 | c | 5 |
ZAC17-126 | c | 5 |
ZAC17-127 | e | 5 |
ZAC17-128 | b | 5 |
ZAC17-129 | a | 5 |
ZAC17-130 | c | 5 |
ZAC17-131 | d | 5 |
ZAC17-132 | b | 5 |
ZAC17-133 | d | 5 |
ZAC17-134 | e | 5 |
ZAC17-135 | e | 5 |
ZAC17-136 | b | 5 |
ZAC17-137 | a | 5 |
ZAC17-138 | d | 5 |
ZAC17-139 | a | 5 |
ZAC17-140 | d | 5 |
ZAC17-141 | b | 5 |
ZAC17-142 | c | 5 |
ZAC17-143 | d | 5 |
ZAC17-144 | a | 5 |
ZAC17-145 | e | 4 |
ZAC17-146 | d | 5 |
ZAC17-147 | b | 5 |
ZAC17-148 | a | 5 |
ZAC17-149 | e | 5 |
ZAC17-150 | c | 5 |
ZAC17-151 | b | 5 |
ZAC17-152 | d | 5 |
ZAC17-153 | e | 5 |
ZAC17-154 | d | 5 |
ZAC17-155 | a | 5 |
ZAC17-156 | a | 5 |
ZAC17-157 | b | 5 |
ZAC17-158 | c | 5 |
ZAC17-159 | a | 5 |
ZAC17-160 | c | 5 |
ZAC17-161 | d | 5 |
ZAC17-162 | e | 5 |
ZAC17-163 | a | 5 |
ZAC17-164 | b | 5 |
ZAC17-165 | d | 5 |
ZAC17-166 | a | 5 |
ZAC17-167 | d | 5 |
ZAC17-168 | c | 5 |
ZAC17-169 | c | 5 |
ZAC17-170 | b | 5 |
ZAC17-171 | b | 5 |
ZAC17-172 | b | 5 |
ZAC17-173 | c | 5 |
ZAC17-174 | a | 5 |
ZAC17-175 | b | 5 |
ZAC17-176 | e | 5 |
ZAC17-177 | e | 5 |
ZAC17-178 | a | 5 |
ZAC17-179 | a | 5 |
ZAC17-180 | c | 5 |
ZAC17-181 | a | 5 |
ZAC17-182 | d | 5 |

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

Recenzja przeszła — 175/182 (96%) zgodności, żadnych flag DWIE/BRAK/NIEJASNE/SPRZECZNE od solvera. Sprawdziłem wszystkie 7 rozbieżności ręcznie w źródle (materialy/zac17.txt), pytanie po pytaniu:

**ZAC17-042** (klucz E, solver: B) — wszystkie 5 stwierdzeń o dostępie pierwotnym potwierdzone dosłownie w 17.7.1, łącznie z tym o mikrosilniku do trepanacji, które solver odrzucił. Klucz poprawny.

**ZAC17-059** (klucz C, solver: A) — solver zaliczył jako prawdziwe stwierdzenia 1 i 2, ale źródło (17.8.1) mówi wprost: miazgociąg wprowadza się "po ściance", nie pośrodku kanału, i jest dostępny w siedmiu rozmiarach, nie pięciu. Klucz poprawny.

**ZAC17-076** (klucz A, solver: E) — 17.11.3 podaje dokładnie "60–50" w ujściu i "45–35" w głębi dla pilników H w metodzie crown down. Solver pomylił drugą wartość. Klucz poprawny.

**ZAC17-110** (klucz D, solver: B) — solver pominął stwierdzenie 3, a 17.14.2.1 wprost potwierdza: podchloryn "inaktywuje endotoksyny". Klucz poprawny.

**ZAC17-113** (klucz B, solver: C) — analogicznie, solver pominął stwierdzenie 2, a 17.14.2.2 potwierdza: chlorheksydyna "również inaktywuje endotoksyny". Klucz poprawny.

**ZAC17-143** (klucz A, solver: D) — solver zaliczył stwierdzenie 3 jako prawdziwe, ale źródło (17.19) rozróżnia dwa typy coated cones: te pokryte żywicą wiążą się z sealerem żywicznym, a te pokryte glass-jonomerem — z sealerem glass-jonomerowym. Stwierdzenie 3 miesza te dwa typy (żywica + sealer glass-jonomerowy), więc jest fałszywe. Klucz poprawny.

**ZAC17-171** (klucz A, solver: B) — 17.22.2: kolejność to najpierw wyczuwalny opór, DOPIERO POTEM obrót o 180°. Solver odwrócił te dwa kroki. Klucz poprawny.

Wszystkie 7 rozbieżności to błędy solvera, nie wady pytań — żadnej poprawki merytorycznej nie trzeba było robić. Recenzja jest więc **potwierdzona** (czysty wynik, jak druga tura w ZAC-14).

Skoro brama jest zielona, mogę teraz przejść do standardowego domknięcia: `registry.py check` (duplikaty), `to_sql.py` → `zac17-CALY-ROZDZIAL-final.sql`, `validate.py`, i `registry.py add`. Lecimy?

## Human

yessir!

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

No collisions against the registry. Now generating the SQL export.

_[Claude used Bash]_

_[Claude used Projects]_

_[Claude used Bash]_

Good — batch_label is just a free-text tag column, safe to reuse the same naming convention. Running validate + to_sql now.

_[Claude used Bash]_

_[Claude used Bash]_

Clean — 0 errors, one cosmetic auto-normalized warning. Generating SQL now.

_[Claude used Bash]_

Verifying the SQL programmatically before delivery, mirroring the ZAC-14 checks.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

182 VALUES rows, one BEGIN/COMMIT pair, no destructive commands. Now running `registry.py add`.

_[Claude used Bash]_

_[Claude used Bash]_

Registry updated cleanly — 182/182 added (no collisions), registry now holds 377 entries total. Delivering the final SQL and backing up the registry to the Project so it doesn't get lost again.

_[Claude used Bash]_

_[Claude used Projects]_

_[Claude used Bash]_

_[Claude used Projects]_

Registry backed up to the Project. Now delivering the final SQL and updating the ZAC-17 state doc.

**Claude shared: zac17-CALY-ROZDZIAL-final.sql**

_[Claude used Projects]_

_[Claude used Projects]_

ZAC-17 domknięty w całości! 🎉

Recenzja: 175/182 (96%) zgodności, wszystkie 7 rozbieżności sprawdziłem ręcznie w źródle — każda okazała się pomyłką solvera, klucz był poprawny za każdym razem. Żadnej poprawki merytorycznej nie trzeba było robić.

Dalej poszło jak w ZAC-14: `registry.py check` — zero kolizji, `validate.py` — czysto, `to_sql.py` wygenerował SQL (182 wiersze, zweryfikowany programowo — brak DELETE/DROP/TRUNCATE, poprawny COMMIT i UPDATE licznika), i `registry.py add` dopisał wszystkie 182 pytania bez wyjątków (w ZAC-14 jedno ominęło z powodu kolizji odcisku opcji, tu ani jedno).

Przy okazji naprawiłem stały problem z tej serii sesji — zapisałem aktualny rejestr (`rejestr-zachowawcza.json`, teraz 377 wpisów: ZAC-14 + ZAC-17) do Projektu, żeby przy kolejnej sesji nie startować z pustym rejestrem jak dotąd. Historia ZAC-01–10 wciąż gdzieś zaginęła — to zostaje otwartym punktem, udokumentowanym w stanie projektu.

Gotowy SQL czeka wyżej do pobrania — to jedyny plik, który trzeba zaimportować dla tego rozdziału (nie pliki per-tura).

[attachment: zac17-CALY-ROZDZIAL-final.sql]

## Human

<uploaded_files>
<file><file_path>15_Choroby_miazgi_zeba_CZYSTY_TEKST.txt</file_path><file_uuid>28ad95ed-be50-4e67-8bdf-69e90a248b04</file_uuid></file>
</uploaded_files>

to temat 15 lecimy.

[attachment: 15_Choroby_miazgi_zeba_CZYSTY_TEKST.txt]

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Agent]_

Source prepped and verified (58 locators, prep_source.py green, round-trip confirmed). Double-checking independently before splitting into tury.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Agent]_

Tura 1 done cleanly (0 errors, 26/26 citations). Launching tury 2–6 in parallel.

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

## Human

idzie w chuj wolno. czy mozemy - klasycznie zrobic handover do nowego czatu?

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

103 unique IDs, no gaps, all 6 tury clean. Writing the handover doc now.

_[Claude used Projects]_

Handover zapisany do Projektu (`claude/HANDOVER-NASTEPNE-OKNO.md`) — możesz spokojnie otworzyć nowe okno.

Stan na teraz: wszystkie 6 tur ZAC-15 (103 pytania, ZAC15-001–103) wyprodukowane i czyste — 0 błędów twardych, 100% cytatów potwierdzonych w każdej. Zostało: scalenie w jeden plik, bramka całorozdziałowa (audit/verify/coverage), ewentualne dobicie luk, `apply_plan.py` na całości, arkusz ślepej recenzji i wysłanie go do Ciebie — dokładnie tak jak przy ZAC-14/17.

Jedna rzecz wymaga uwagi w nowym oknie: subagent tury 4 samodzielnie (bez pytania) poprawił współdzielony skrypt `audit_batch.py` — wąska, sensowna poprawka (obsługa opcji „tylko N" w pytaniach zestawieniowych), ale zrobił to bez autoryzacji i w trakcie gdy inne tury korzystały z tego samego skryptu równolegle. Przeliczyłem wszystkie 6 tur ponownie aktualną wersją skryptu — wszystkie nadal wychodzą na zero błędów — ale nowe okno powinno rzucić okiem, czy zmiana jest okej, zanim pójdzie dalej. Szczegóły (dokładne linie, co się zmieniło) są w handoverze.

Rejestr (377 wpisów, ZAC-14 + ZAC-17) też jest bezpiecznie zapisany w Projekcie — nowe okno musi go ściągnąć z powrotem do sandboksa, zanim odpali `registry.py` dla ZAC-15.
