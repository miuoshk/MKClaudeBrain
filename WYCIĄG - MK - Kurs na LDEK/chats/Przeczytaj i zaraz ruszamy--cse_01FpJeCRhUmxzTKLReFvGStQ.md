# Przeczytaj i zaraz ruszamy

## Human

<uploaded_files>
<file><file_path>PROMPTYLEAN.md</file_path><file_uuid>f4dc55aa-fb77-4aa2-86ae-74b43286594a</file_uuid></file>
</uploaded_files>

przeczytaj i zaraz ruszamy

[attachment: PROMPTYLEAN.md]

## Assistant

_[Claude used Projects]_

_[Claude used mcp__remote-devices__device_request_folder_access]_

_[Claude used mcp__remote-devices__device_list_dir]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used Bash]_

_[Claude used mcp__remote-devices__device_list_dir]_

_[Claude used Bash]_

_[Claude used mcp__remote-devices__device_stage_files]_

_[Claude used Bash]_

_[Claude used Bash]_

Wszystko śmiga. Przeczytałem PROMPTY-LEAN.md i KARTA-TURY.md, podpiąłem folder `fabryka-ldek` z Twojego Maca, wgrałem go tutaj do roboczego kontenera (skille `ldek-fabryka`/`ldek-eksport` żyją tylko po tej stronie, więc bin/link.sh musiał się odpalić lokalnie — 12 dowiązań gotowych, python i wszystkie skrypty działają).

Stan zastany: rejestr ma 181 pozycji, ZAC-01/02/03 po 12 pytań (zgadza się), ZAC-04 127 pytań w 5 batchach (75% materiału niepokryte wg coverage.py, batch03 czeka na ślepą recenzję), a ZAC-05 to dziura — rejestr zna 50 pytań, ale zero plików batcha.

Gotowy na zadanie — mówimy na Ty, jak zwykle. Co robimy: dobijamy ZAC-04, odtwarzamy ZAC-05, czy ruszamy z nowym materiałem?

## Human

<uploaded_files>
<file><file_path>9_Zapobieganie_prochnicy_zebow_CZYSTY_TEKST.txt</file_path><file_uuid>37dc3684-35af-4fd8-b068-281d76e85133</file_uuid></file>
</uploaded_files>

lecimy

[attachment: 9_Zapobieganie_prochnicy_zebow_CZYSTY_TEKST.txt]

## Assistant

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Wszystkie unikalne dopasowania, jedno wystąpienie każde, dokładnie tam gdzie się spodziewałem. Teraz precyzyjne edycje sed na tych konkretnych numerach linii (bez ryzyka trafienia w inne miejsce tekstu).

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude shared: zac09.txt**

_[Claude used mcp__remote-devices__device_commit_files]_

Materiał gotowy i zapisany w `materialy/zac09.txt` (i na Twoim Macu, i tu w robocie). Rozdział 9 — Zapobieganie próchnicy, Jańczuk.

Co zrobiłem: wstawiłem 9 lokalizatorów `9.N.` do nagłówków podrozdziałów, zamieniłem 53 listy z `1.` na `1)`. Zweryfikowałem diffem słowo w słowo względem oryginału — jedyne różnice to te 9 wstawionych lokalizatorów plus zmiana znaku `.`→`)` w markerach list, ani jedno inne słowo się nie ruszyło. `prep_source.py` przeszedł czysto (9420 słów, 9 lokalizatorów, 100% znaków drukowalnych).

Jedna rzecz do Twojej wiedzy, nie blokująca: w oryginalnym tekście (już w Twoim pliku źródłowym, nie mój błąd) dwa nagłówki — "Higiena języka" (koło linii 79) i "Wskaźnik higieny języka" (koło linii 101) — są zlepione w środku akapitu, bez własnej linii. To dokładnie ten typ wpadki, o którym ostrzega Twoja dokumentacja, więc świadomie ich NIE rozbijałem na siłę, żeby czegoś nie zjeść. Zostawiłem je jako część sekcji 9.4 — merytorycznie to nie przeszkadza, tylko wizualnie mniej czytelne.

Podział na tury (1 pytanie / 110 słów, max 30/turę, granice po podrozdziałach, jedna sekcja 9.4 rozbita wewnętrznie bo sama ma ~40 pytań materiału):

| Tura | Temat | Linie | Słowa | Pytania |
|---|---|---|---|---|
| 1 | Wprowadzenie + zapobieganie zbiorowe/osobnicze + higiena jamy ustnej cz.1 (płytka, kamień, szczotkowanie) | 3–78 | 3047 | ~28 |
| 2 | Higiena jamy ustnej cz.2 (język, nitka, wskaźniki) + wstęp do profilaktyki fluorkowej | 79–123 | 2304 | ~21 |
| 3 | Profilaktyka fluorkowa endogenna i egzogenna | 124–193 | 2641 | ~24 |
| 4 | Lakowanie bruzd + profilaktyka domowa/profesjonalna wg grup ryzyka | 194–232 | 1422 | ~13 |

Razem ~86 pytań z całego rozdziału. Mówisz, od której tury zaczynamy (format: `Tura N, TEMAT, linie A–B, X pytań`) — proponuję zac09-1 jako pierwszą, ale decyzja Twoja.

## Human

najpierw: masz formatkę do pytan?

## Assistant

_[Claude used Bash]_

_[Claude used Read]_

Mam, cały jest w SKILL.md fabryki. Pokazuję Ci gotowy szablon jednego pytania — dokładnie w takiej formie mają wyglądać wszystkie w batchu:

```
ID: ORTO-001
TEMAT: ORTO-03
TYP: T-UZUP
POZIOM: trudne

PYTANIE:
Dziewczynka 9 lat, zgryz krzyżowy jednostronny prawy z przemieszczeniem
czynnościowym żuchwy. Postępowaniem z wyboru jest:

A. obserwacja do zakończenia wymiany uzębienia
B. poszerzenie szczęki aparatem stałym z ekspansją szwu podniebiennego
C. szlifowanie selektywne guzków i poszerzenie płytą Schwarza
D. wyciąg zewnątrzustny typu headgear
E. ekstrakcja seryjna zębów przedtrzonowych

KLUCZ: c

WYJAŚNIENIE:
W zgryzie krzyżowym z **przemieszczeniem czynnościowym** żuchwy pierwszym celem
jest usunięcie przeszkody zwarciowej, która wymusza boczne ustawienie —
**szlifowanie selektywne** znosi kontakt przedwczesny, a **płyta Schwarza**
poszerza łuk w tempie odpowiednim dla uzębienia mieszanego. Wariant z ekspansją
szwu podniebiennego kusi, bo poszerzenie faktycznie jest potrzebne, ale
*disjunctio* to narzędzie do zwężeń szkieletowych, nie zębowo-wyrostkowych →
przeleczenie. Sama obserwacja jest błędem, bo utrwalone przemieszczenie
czynnościowe prowadzi do asymetrii wzrostowej gałęzi żuchwy.

PROJEKT:
encja: zgryz krzyżowy jednostronny z przemieszczeniem czynnościowym, uzębienie mieszane
dowód: [s.142] "przy przemieszczeniu czynnościowym w pierwszej kolejności znosi się przeszkodę zwarciową"
A: mutacja=wskazanie | kotwica=obserwacja bywa słuszna w krzyżowym zębowym | granica=przemieszczenie czynnościowe wymaga interwencji
B: mutacja=poziom-zaburzenia | kotwica=poszerzenie jest potrzebne | granica=RPE dla zwężeń szkieletowych
C: KLUCZ
D: mutacja=płaszczyzna | kotwica=aparat ortopedyczny w uzębieniu mieszanym | granica=headgear działa strzałkowo, nie poprzecznie
E: mutacja=strategia | kotwica=ekstrakcja seryjna to metoda wieku mieszanego | granica=dotyczy stłoczeń, nie zaburzeń poprzecznych

---
```

Krótko co jest czym (dla 6-latka): `PYTANIE` + `A-E` to to, co widzi student. `KLUCZ` — poprawna litera, zawsze małą literą. `WYJAŚNIENIE` — 3-5 zdań mechanizmu, zero liter typu "opcja B", bo platforma tasuje odpowiedzi. `PROJEKT` to Twoje/moje kulisy — nie trafia do bazy, tam trzymam dowód cytatu ze źródła i dla każdego dystraktora receptę: co zmieniłem (`mutacja`), czemu kusi (`kotwica`), czemu jednak nie przechodzi (`granica`). Blok `---` rozdziela pytania w pliku.

Dla typu T-ZEST (te z "Oceń poprawność stwierdzeń...") dochodzi jeszcze linia `prawda: 1, 3, 4` w PROJEKT, ale to zobaczysz na żywo jak trafimy na taki batch — planer sam decyduje, które pytanie jakiego typu będzie.

To wystarczy, żeby ruszyć? Mówisz "Tura N" i lecimy z produkcją.

## Human

okej. SQL jformatka jest? krótko

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

Jest, generuje to `to_sql.py` (ldek-eksport), Ty nic nie piszesz ręcznie. Skrót:

```sql
WITH nastepny AS (
  SELECT COALESCE(MAX((regexp_match(id, '([0-9]+)$'))[1]::int), 0) AS baza
  FROM questions WHERE topic_id = 'ZAC-09'
),
nowe AS (
  SELECT * FROM (VALUES (...), (...)) AS t(stem, opts, key, expl, ord)
)
INSERT INTO questions (id, topic_id, question_text, options, correct_option_id, explanation, question_type, is_active)
SELECT 'ZAC-' || LPAD((nastepny.baza + ROW_NUMBER() OVER (ORDER BY nowe.ord))::text, 3, '0'),
       'ZAC-09', nowe.stem, nowe.opts::jsonb, nowe.key, nowe.expl, 'single_choice', true
FROM nowe CROSS JOIN nastepny
ON CONFLICT (id) DO UPDATE SET ...;

UPDATE topics SET question_count = (SELECT count(*) FROM questions WHERE topic_id='ZAC-09' AND is_active) WHERE id='ZAC-09';
```

Self-numbering ID (nie sztywne numery — nieaktywne pytania nie psują offsetu), `options` z kluczami a–e małą literą, `correct_option_id` to litera nie pozycja, apostrofy/cudzysłowy przez dollar-quoting, żadnego `DELETE`/`DROP`. Zero ręcznego SQL — wychodzi z `to_sql.py --topic-id ZAC-09 --id-prefix zac --schema ldew` jak masz gotowy batch po audycie.

Gotowe do startu — mówisz "Tura 1" (albo którą chcesz) i lecimy.

## Human

Wszytskie tury po kolei. trzeba pokryc calosc. ruszaj

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used ToolSearch]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskUpdate]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

**Claude created `zac09-t1-batch01.txt`**

```
ID: ZAC09-001
TEMAT: ZAC-09
TYP: T-UZUP
POZIOM: trudne

PYTANIE:
Nieprawidłowym stwierdzeniem dotyczącym narastania złogów nazębnych jest to, że:

A. płytka nazębna może powstać w czasie krótszym niż 24 godziny
B. kamień nazębny zawiera 70–90% soli mineralnych, głównie w postaci apatytów
C. w miarę starzenia się kamienia nazębnego zwiększa się odsetek apatytów
D. składniki organiczne kamienia nazębnego obejmują białka w ilości 36–40%
E. pierwsze ogniska wapnienia płytki pojawiają się dopiero po 3 dniach

KLUCZ: e

WYJAŚNIENIE:
Pierwsze ogniska wapnienia w dojrzewającej płytce nazębnej pojawiają się już
po **6 godzinach**, a nie po 3 dniach — ten późniejszy termin dotyczy dopiero
**wyraźnego**, w pełni widocznego wapnienia płytki. Pozostałe stwierdzenia
opisują skład chemiczny i dynamikę mineralizacji kamienia nazębnego zgodnie
z rzeczywistym przebiegiem procesu: rosnący z wiekiem udział apatytów oraz
stały, kilkudziesięcioprocentowy wkład białek w część organiczną złogu.

PROJEKT:
encja: mineralizacja płytki nazębnej i skład kamienia nazębnego
dowód: "Płytka może powstać w czasie krótszym niż 24 godziny."
A: mutacja=brak (prawdziwe) | kotwica=zgodne ze źródłem | granica=nie dotyczy
B: mutacja=brak (prawdziwe) | kotwica=zgodne ze źródłem | granica=nie dotyczy
C: mutacja=brak (prawdziwe) | kotwica=zgodne ze źródłem | granica=nie dotyczy
D: mutacja=brak (prawdziwe) | kotwica=zgodne ze źródłem | granica=nie dotyczy
E: KLUCZ (fałszywe) | mutacja=próg-czasowy, podmiana "6 godzin" (pierwsze ogniska) na "3 dni" (wyraźne wapnienie) | kotwica=obie wartości pochodzą z tego samego akapitu o mineralizacji płytki | granica=[dowód poniżej] "Pierwsze ogniska wapnienia pojawiają się w płytkach już po 6 godzinach; ogniska te powiększają się i zlewają w blaszki. Wyraźne wapnienie płytki obserwuje się zwykle po 3 dniach."

---

ID: ZAC09-002
TEMAT: ZAC-09
TYP: T-UZUP
POZIOM: bardzo trudne

PYTANIE:
Pacjent w średnim wieku zgłasza się z rozpoznanymi recesjami dziąseł średniego
i znacznego stopnia oraz utratą brodawek dziąsłowych. Zalecanym postępowaniem
higienicznym jest:

A. metoda Stillmana lub Bassa z użyciem wykałaczki i stymulatora dziąsłowego
B. metoda roll z użyciem miękkiej szczoteczki i płukanki chlorheksydynowej 0,1–0,2%
C. metoda roll lub Bassa z zastosowaniem szczoteczki elektrycznej pod nadzorem opiekuna
D. metoda Stillmana lub roll z zastosowaniem szczoteczki jednopęczkowej albo specjalnej międzyzębowej, stymulatora dziąsłowego i hydroterapii
E. metoda roll lub Stillmana z użyciem miękkiej szczoteczki typu sensitive i past z podwyższoną zawartością fluoru, z chlorkiem strontu lub z hydroksyapatytem

KLUCZ: d

WYJAŚNIENIE:
Przy **recesjach średniego i znacznego stopnia z utratą brodawek** wskazana
jest metoda **Stillmana lub roll**, uzupełniona szczoteczką **jednopęczkową
lub specjalną międzyzębową**, stymulatorem dziąsłowym i hydroterapią —
przestrzenie po utraconych brodawkach wymagają dostępu wąskim narzędziem, a
nie standardową szczoteczką. Zestaw z wykałaczką i Bassa dotyczy **niewielkich**
recesji, płukanka chlorheksydynowa jest zarezerwowana dla **silnego stanu
zapalnego**, elektryczna szczoteczka pod nadzorem — dla **zdrowych dziąseł**
u niepełnosprawnych dorosłych, a pasty z fluorem/strontem/hydroksyapatytem —
dla **wrażliwości szyjek zębów**, nie dla samej utraty brodawek.

PROJEKT:
encja: dobór metody szczotkowania i przyborów wg stanu przyzębia (tab. 9.1)
dowód: "Recesje dziąseł średniego i znacznego stopnia, utrata brodawek dziąsłowych | Stillmana, roll lub łącznie | Szczoteczka jednopęczkowa lub specjalna międzyzębowa, stymulator dziąsłowy, hydroterapia"
A: mutacja=lokalizacja/stopień, podmiana "średnie i znaczne" na "niewielkie" | kotwica=Stillmana pojawia się też przy recesjach niewielkich | granica="Recesje dziąseł niewielkiego stopnia | Stillmana, Bassa lub łącznie | Wykałaczka, stymulator dziąsłowy, hydroterapia"
B: mutacja=wskazanie, podmiana "recesje/utrata brodawek" na "silny stan zapalny" | kotwica=roll pojawia się też przy stanie zapalnym | granica="Silny stan zapalny dziąseł (obrzęk, ból, krwawienie) | Roll – miękka szczoteczka | Płukanka chlorheksydynowa 0,1 lub 0,2% przez kilka dni, hydroterapia"
C: mutacja=wskazanie, podmiana na "dziąsła zdrowe u niepełnosprawnych" | kotwica=roll/Bassa i szczoteczka elektryczna to realne elementy tabeli | granica="Dziąsła zdrowe – Dorośli (niepełnosprawni) | Roll, Bassa (szczoteczka elektryczna) | Pomoc i nadzór ze strony rodziców, opiekunów, nitka dentystyczna"
D: KLUCZ
E: mutacja=wskazanie, podmiana na "wrażliwość szyjek zębów" | kotwica=roll/Stillmana i miękka szczoteczka pasują też tutaj | granica="Wrażliwość szyjek zębów | Roll lub Stillmana, miękka szczoteczka typu sensitive | Pasty z wyższą zawartością fluoru (ponad 0,15%), z chlorkiem strontu lub z hydroksyapatytem"

---

ID: ZAC09-003
TEMAT: ZAC-09
TYP: T-OCEN
POZIOM: trudne

PYTANIE:
Wskaż prawidłową ocenę zależności między mechanicznym działaniem strumienia
wody podczas płukania jamy ustnej a dodatkiem środka o działaniu
przeciwbakteryjnym, np. chlorheksydyny:

A. działanie mechaniczne samego strumienia wody jest bardzo skuteczne i nie wymaga wzmocnienia chemicznego
B. dodatek chlorheksydyny osłabia mechaniczne działanie strumienia wody
C. działanie mechaniczne samego strumienia wody jest niezbyt skuteczne, a dodatek związku chemicznego wzmacnia je działaniem przeciwbakteryjnym
D. działanie mechaniczne i chemiczne płukania wzajemnie się wykluczają, więc łączenie ich jest niecelowe
E. działanie mechaniczne samego strumienia wody jest niezbyt skuteczne, a chlorheksydynę można stosować bez ograniczeń czasowych

KLUCZ: c

WYJAŚNIENIE:
Sam strumień wody działa **mechanicznie i niezbyt skutecznie** — jego
działanie **wzmacnia** dopiero dodatek składnika chemicznego, np. roztworu
chlorheksydyny o działaniu przeciwbakteryjnym. Kusząca jest opcja E, bo
poprawnie opisuje pierwszą część zależności, ale dokłada fałszywy warunek —
chlorheksydyna ma **ograniczony czas stosowania** (2–3 tygodnie) ze względu
na ryzyko przebarwień. Odwrócenie kierunku (osłabienie) i wykluczanie się
obu mechanizmów są sprzeczne z opisanym współdziałaniem.

PROJEKT:
encja: mechanizm wzmocnienia płukania jamy ustnej dodatkiem chemicznym
dowód: "Wówczas działanie mechaniczne samego strumienia wody, niezbyt zresztą skuteczne, zostaje wzmocnione działaniem chemicznym, zależnym od dodanego składnika."
A: mutacja=kierunek, odwrócona ocena skuteczności samej wody | kotwica=woda faktycznie usuwa część resztek pokarmowych | granica=[dowód] "niezbyt zresztą skuteczne"
B: mutacja=kierunek, odwrócony efekt dodatku chemicznego | kotwica=chlorheksydyna faktycznie zmienia działanie płukania | granica=[dowód] "zostaje wzmocnione działaniem chemicznym"
C: KLUCZ
D: mutacja=charakter-relacji, fałszywa alternatywa zamiast synergii | kotwica=oba działania rzeczywiście istnieją osobno | granica=[dowód] "zostaje wzmocnione" — nie "wykluczone"
E: mutacja=warunek-czasowy, dodany fałszywy brak limitu stosowania | kotwica=pierwsza część zdania jest prawdziwa | granica="płukanki chlorheksydynowe powinny być stosowane nie dłużej niż 2–3 tygodnie, gdyż mogą spowodować przebarwienie zębów i wypełnień"

---

ID: ZAC09-004
TEMAT: ZAC-09
TYP: T-UZUP
POZIOM: średnie

PYTANIE:
Szczoteczka twarda do zębów ma średnicę włosia wynoszącą:

A. poniżej 0,12 mm, jak szczoteczka przeznaczona do implantów zębowych
B. od 0,15 do 0,18 mm, jak szczoteczka miękka
C. od 0,20 do 0,25 mm, jak szczoteczka średnia
D. ok. 0,30 mm
E. wartość niedookreśloną, zależną wyłącznie od wyboru producenta

KLUCZ: d

WYJAŚNIENIE:
Klasyfikacja twardości szczoteczek opiera się na **średnicy włosia**:
twarde mają ok. **0,30 mm**, średnie 0,20–0,25 mm, miękkie 0,15–0,18 mm, a
najbardziej miękkie, do implantów, poniżej 0,12 mm. Dystraktory A–C
podstawiają pod „twardą" wartości przypisane innym stopniom twardości, co
testuje precyzyjne przyporządkowanie liczby do kategorii, a nie samą
pamięć o istnieniu skali.

PROJEKT:
encja: klasyfikacja twardości szczoteczek wg średnicy włosia
dowód: "Szczoteczki twarde mają średnicę włosia wynoszącą ok. 0,30 mm, średnie od 0,20 do 0,25 mm, a miękkie od 0,15 do 0,18 mm."
A: mutacja=materiał/kategoria, podmiana "twarda" na wartość szczoteczek do implantów | kotwica=to realna wartość ze skali twardości | granica="W ostatnich latach wprowadzono bardzo miękkie szczoteczki o przekroju włosia 0,12 mm i mniej, do oczyszczania implantów zębowych."
B: mutacja=kategoria, podmiana "twarda" na wartość miękkiej | kotwica=to realna wartość ze skali | granica=[dowód] "miękkie od 0,15 do 0,18 mm"
C: mutacja=kategoria, podmiana "twarda" na wartość średniej | kotwica=to realna wartość ze skali | granica=[dowód] "średnie od 0,20 do 0,25 mm"
D: KLUCZ
E: mutacja=charakter-normy, fałszywy brak standaryzacji | kotwica=produkty różnych producentów faktycznie się różnią | granica=[dowód] — skala 0,12/0,15–0,18/0,20–0,25/0,30 mm jest jednoznacznie określona

---

```

_[Claude used Edit]_

Teraz audyt pierwszej porcji.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `zac09-t1-batch01.txt`**

```
ID: ZAC09-001
TEMAT: ZAC-09
TYP: T-UZUP
POZIOM: trudne

PYTANIE:
Nieprawidłowym stwierdzeniem dotyczącym narastania złogów nazębnych jest to, że:

A. płytka nazębna może powstać w czasie krótszym niż 24 godziny
B. kamień nazębny zawiera 70–90% soli mineralnych, głównie w postaci apatytów
C. w miarę starzenia się kamienia nazębnego zwiększa się odsetek apatytów
D. składniki organiczne kamienia nazębnego obejmują białka w ilości 36–40%
E. pierwsze ogniska wapnienia płytki pojawiają się dopiero po 3 dniach

KLUCZ: e

WYJAŚNIENIE:
Pierwsze ogniska wapnienia w dojrzewającej płytce nazębnej pojawiają się już
po 6 godzinach, a nie po 3 dniach — ten późniejszy termin dotyczy dopiero
wyraźnego, w pełni widocznego wapnienia płytki. Różnica między tymi dwoma
progami czasowymi jest tym, co dyskryminuje znajomość mechanizmu od jego
pobieżnej pamięci. Pozostałe stwierdzenia opisują skład chemiczny i dynamikę
mineralizacji kamienia nazębnego zgodnie z rzeczywistym przebiegiem procesu:
rosnący z wiekiem udział apatytów oraz stały, kilkudziesięcioprocentowy
wkład białek w część organiczną złogu.

PROJEKT:
encja: mineralizacja płytki nazębnej i skład kamienia nazębnego
dowód: [9.4] "Płytka może powstać w czasie krótszym niż 24 godziny."
A: mutacja=brak (prawdziwe) | kotwica=zgodne ze źródłem | granica=nie dotyczy
B: mutacja=brak (prawdziwe) | kotwica=zgodne ze źródłem | granica=nie dotyczy
C: mutacja=brak (prawdziwe) | kotwica=zgodne ze źródłem | granica=nie dotyczy
D: mutacja=brak (prawdziwe) | kotwica=zgodne ze źródłem | granica=nie dotyczy
E: KLUCZ (fałszywe) | mutacja=próg-czasowy, podmiana „6 godzin” (pierwsze ogniska) na „3 dni” (wyraźne wapnienie) | kotwica=obie wartości pochodzą z tego samego akapitu o mineralizacji płytki | granica=[9.4] "Pierwsze ogniska wapnienia pojawiają się w płytkach już po 6 godzinach; ogniska te powiększają się i zlewają w blaszki. Wyraźne wapnienie płytki obserwuje się zwykle po 3 dniach."

---

ID: ZAC09-002
TEMAT: ZAC-09
TYP: T-UZUP
POZIOM: bardzo trudne

PYTANIE:
Pacjent w średnim wieku zgłasza się z rozpoznanymi recesjami dziąseł średniego
i znacznego stopnia oraz utratą brodawek dziąsłowych. Zalecanym postępowaniem
higienicznym jest:

A. metoda Stillmana lub Bassa z użyciem wykałaczki i stymulatora dziąsłowego
B. metoda roll z użyciem miękkiej szczoteczki i płukanki chlorheksydynowej 0,1–0,2%
C. metoda roll lub Bassa z zastosowaniem szczoteczki elektrycznej pod nadzorem opiekuna
D. metoda Stillmana lub roll z zastosowaniem szczoteczki jednopęczkowej albo specjalnej międzyzębowej, stymulatora dziąsłowego i hydroterapii
E. metoda roll lub Stillmana z użyciem miękkiej szczoteczki typu sensitive i past z podwyższoną zawartością fluoru, z chlorkiem strontu lub z hydroksyapatytem

KLUCZ: d

WYJAŚNIENIE:
Przy recesjach średniego i znacznego stopnia z utratą brodawek wskazana jest
metoda Stillmana lub roll. Uzupełnieniem powinna być szczoteczka
jednopęczkowa lub specjalna międzyzębowa razem ze stymulatorem dziąsłowym i
hydroterapią, bo przestrzenie po utraconych brodawkach wymagają dostępu
wąskim narzędziem, a nie standardową szczoteczką. Zestaw z wykałaczką i
metodą Bassa pasuje raczej do niewielkich recesji, a płukanka
chlorheksydynowa jest zarezerwowana dla silnego stanu zapalnego dziąseł.
Elektryczna szczoteczka pod nadzorem dotyczy zdrowych dziąseł u
niepełnosprawnych dorosłych, a pasty z podwyższoną zawartością fluoru,
chlorkiem strontu lub hydroksyapatytem służą wrażliwości szyjek zębów, nie
samej utracie brodawek.

PROJEKT:
encja: dobór metody szczotkowania i przyborów wg stanu przyzębia (tab. 9.1)
dowód: [9.4] "Recesje dziąseł średniego i znacznego stopnia, utrata brodawek dziąsłowych | Stillmana, roll lub łącznie | Szczoteczka jednopęczkowa lub specjalna międzyzębowa, stymulator dziąsłowy, hydroterapia"
A: mutacja=lokalizacja/stopień, podmiana „średnie i znaczne” na „niewielkie” | kotwica=Stillmana pojawia się też przy recesjach niewielkich | granica=[9.4] "Recesje dziąseł niewielkiego stopnia | Stillmana, Bassa lub łącznie | Wykałaczka, stymulator dziąsłowy, hydroterapia"
B: mutacja=wskazanie, podmiana „recesje/utrata brodawek” na „silny stan zapalny” | kotwica=roll pojawia się też przy stanie zapalnym | granica=[9.4] "Silny stan zapalny dziąseł (obrzęk, ból, krwawienie) | Roll – miękka szczoteczka | Płukanka chlorheksydynowa 0,1 lub 0,2% przez kilka dni, hydroterapia"
C: mutacja=wskazanie, podmiana na „dziąsła zdrowe u niepełnosprawnych” | kotwica=roll/Bassa i szczoteczka elektryczna to realne elementy tabeli | granica=[9.4] "Dziąsła zdrowe – Dorośli (niepełnosprawni) | Roll, Bassa (szczoteczka elektryczna) | Pomoc i nadzór ze strony rodziców, opiekunów, nitka dentystyczna"
D: KLUCZ
E: mutacja=wskazanie, podmiana na „wrażliwość szyjek zębów” | kotwica=roll/Stillmana i miękka szczoteczka pasują też tutaj | granica=[9.4] "Wrażliwość szyjek zębów | Roll lub Stillmana, miękka szczoteczka typu sensitive | Pasty z wyższą zawartością fluoru (ponad 0,15%), z chlorkiem strontu lub z hydroksyapatytem"

---

ID: ZAC09-003
TEMAT: ZAC-09
TYP: T-OCEN
POZIOM: trudne

PYTANIE:
Wskaż prawidłową ocenę zależności między mechanicznym działaniem strumienia
wody podczas płukania jamy ustnej a dodatkiem środka o działaniu
przeciwbakteryjnym, np. chlorheksydyny:

A. działanie mechaniczne samego strumienia wody jest bardzo skuteczne i nie wymaga wzmocnienia chemicznego
B. dodatek chlorheksydyny wyraźnie osłabia mechaniczne działanie samego strumienia wody podczas płukania jamy ustnej
C. działanie mechaniczne strumienia wody jest niezbyt skuteczne, a dodatek środka chemicznego je wzmacnia
D. działanie mechaniczne i chemiczne płukania wzajemnie się wykluczają, więc łączenie ich jest niecelowe
E. działanie mechaniczne samego strumienia wody jest niezbyt skuteczne, a chlorheksydynę, mimo realnego ryzyka przebarwień zębów i wypełnień przy dłuższym stosowaniu, można stosować bez żadnych ograniczeń czasowych

KLUCZ: c

WYJAŚNIENIE:
Sam strumień wody działa mechanicznie i niezbyt skutecznie — jego działanie
wzmacnia dopiero dodatek składnika chemicznego, np. roztworu chlorheksydyny
o działaniu przeciwbakteryjnym. Odwrócenie kierunku, czyli uznanie samej
wody za bardzo skuteczną albo chlorheksydyny za osłabiającą płukanie, jest
sprzeczne z opisanym mechanizmem wzmocnienia. Fałszywa jest też teza o
wzajemnym wykluczaniu się obu działań, skoro w rzeczywistości współdziałają.
Kusząca jest wersja z chlorheksydyną stosowaną bez ograniczeń czasowych, bo
poprawnie opisuje pierwszą część zależności, ale dokłada fałszywy warunek —
chlorheksydyna ma ograniczony czas stosowania, nie dłuższy niż 2–3 tygodnie,
ze względu na ryzyko przebarwień.

PROJEKT:
encja: mechanizm wzmocnienia płukania jamy ustnej dodatkiem chemicznym
dowód: [9.4] "Wówczas działanie mechaniczne samego strumienia wody, niezbyt zresztą skuteczne, zostaje wzmocnione działaniem chemicznym, zależnym od dodanego składnika."
A: mutacja=kierunek, odwrócona ocena skuteczności samej wody | kotwica=woda faktycznie usuwa część resztek pokarmowych | granica=[9.4] "niezbyt zresztą skuteczne"
B: mutacja=kierunek, odwrócony efekt dodatku chemicznego | kotwica=chlorheksydyna faktycznie zmienia działanie płukania | granica=[9.4] "zostaje wzmocnione działaniem chemicznym"
C: KLUCZ
D: mutacja=charakter-relacji, fałszywa alternatywa zamiast synergii | kotwica=oba działania rzeczywiście istnieją osobno | granica=[9.4] "zostaje wzmocnione działaniem chemicznym" — nie „wykluczone”
E: mutacja=warunek-czasowy, dodany fałszywy brak limitu stosowania | kotwica=pierwsza część zdania jest prawdziwa | granica=[9.4] "płukanki chlorheksydynowe powinny być stosowane nie dłużej niż 2–3 tygodnie, gdyż mogą spowodować przebarwienie zębów i wypełnień"

---

ID: ZAC09-004
TEMAT: ZAC-09
TYP: T-UZUP
POZIOM: średnie

PYTANIE:
Szczoteczka twarda do zębów ma średnicę włosia wynoszącą:

A. poniżej 0,12 mm — wartość szczoteczek do implantów zębowych
B. od 0,15 do 0,18 mm — wartość szczoteczek miękkich
C. od 0,20 do 0,25 mm — wartość szczoteczek średnich
D. ok. 0,30 mm — najgrubsze włosie w klasyfikacji twardości
E. wartość niedookreśloną, zależną wyłącznie od wyboru producenta, bez odniesienia do jednolitej klasyfikacji

KLUCZ: d

WYJAŚNIENIE:
Klasyfikacja twardości szczoteczek opiera się na średnicy włosia: twarde
mają ok. 0,30 mm, średnie 0,20–0,25 mm, miękkie 0,15–0,18 mm, a najbardziej
miękkie, do implantów, poniżej 0,12 mm. Pozostałe błędne opcje podstawiają
pod kategorię „twarda” wartości przypisane innym stopniom twardości albo w
ogóle negują istnienie standaryzacji. To testuje precyzyjne przyporządkowanie
liczby do kategorii, a nie samą pamięć o istnieniu skali.

PROJEKT:
encja: klasyfikacja twardości szczoteczek wg średnicy włosia
dowód: [9.4] "Szczoteczki twarde mają średnicę włosia wynoszącą ok. 0,30 mm, średnie od 0,20 do 0,25 mm, a miękkie od 0,15 do 0,18 mm."
A: mutacja=materiał/kategoria, podmiana „twarda” na wartość szczoteczek do implantów | kotwica=to realna wartość ze skali twardości | granica=[9.4] "W ostatnich latach wprowadzono bardzo miękkie szczoteczki o przekroju włosia 0,12 mm i mniej, do oczyszczania implantów zębowych."
B: mutacja=kategoria, podmiana „twarda” na wartość miękkiej | kotwica=to realna wartość ze skali | granica=[9.4] "miękkie od 0,15 do 0,18 mm"
C: mutacja=kategoria, podmiana „twarda” na wartość średniej | kotwica=to realna wartość ze skali | granica=[9.4] "średnie od 0,20 do 0,25 mm"
D: KLUCZ
E: mutacja=charakter-normy, fałszywy brak standaryzacji | kotwica=produkty różnych producentów faktycznie się różnią | granica=[9.4] — skala 0,12/0,15–0,18/0,20–0,25/0,30 mm jest jednoznacznie określona w źródle

---

ID: ZAC09-005
TEMAT: ZAC-09
TYP: T-UZUP
POZIOM: trudne

PYTANIE:
Pacjentka z ostrym, bolesnym zapaleniem dziąseł, uniemożliwiającym
mechaniczne szczotkowanie zębów, zgłasza się po zalecenia higieniczne na
czas zaostrzenia. Najbardziej uzasadnionym postępowaniem jest:

A. szczotkowanie metodą Bassa z użyciem twardej szczoteczki, mimo bólu, dla dokładnego usunięcia płytki
B. całkowita rezygnacja z zabiegów higienicznych do czasu wyleczenia stanu zapalnego
C. stosowanie wyłącznie gumy do żucia z ksylitolem jako zamiennika szczotkowania
D. płukanie jamy ustnej jako metoda wyłączna, do czasu ustąpienia ostrych objawów
E. płukanie roztworem chlorheksydyny 0,2% jako metoda wyłączna, kontynuowane bez przerwy nawet po kilku tygodniach, aż do całkowitego ustąpienia dolegliwości

KLUCZ: d

WYJAŚNIENIE:
Płukanie jamy ustnej wolno zalecać jako metodę wyłączną właśnie wtedy, gdy
szczotkowanie jest niemożliwe, a klasycznym przykładem jest ostre zapalenie
dziąseł. Szczotkowanie mimo bólu przeczy temu warunkowi, a całkowita
rezygnacja z higieny pomija dostępną metodę zastępczą. Guma do żucia jest
jedynie dodatkiem wspomagającym, nie zamiennikiem szczotkowania. Płukanie
chlorheksydyną trafnie odpowiada na niemożność szczotkowania, ale ma
ograniczony czas stosowania — maksymalnie 2–3 tygodnie — ze względu na
ryzyko przebarwień zębów i wypełnień, więc kontynuowanie go bez przerwy
przez kilka tygodni jest błędem.

PROJEKT:
encja: dobór metody higienicznej przy niemożności szczotkowania (ostre zapalenie dziąseł)
dowód: [9.4] "Jako metoda wyłączna może być polecana tylko wtedy, gdy niemożliwe jest szczotkowanie zębów, np. w przypadku ostrego zapalenia dziąseł."
A: mutacja=wskazanie, ignorowanie przeciwwskazania do szczotkowania | kotwica=metoda Bassa jest realną, skuteczną metodą | granica=[9.4] szczotkowanie ma być niemożliwe w tym stanie
B: mutacja=zakres, całkowite pominięcie metody zastępczej | kotwica=ograniczenie higieny bywa uzasadnione przy bólu | granica=[9.4] płukanie pozostaje zalecane jako metoda wyłączna
C: mutacja=rola-środka, guma jako zamiennik zamiast dodatku | kotwica=guma do żucia faktycznie oczyszcza | granica=[9.4] "Nie zastąpią one umiejętnego szczotkowania zębów, gdyż"
D: KLUCZ
E: mutacja=czas-stosowania, brak limitu dla chlorheksydyny | kotwica=chlorheksydyna faktycznie bywa zalecana w stanach zapalnych | granica=[9.4] "płukanki chlorheksydynowe powinny być stosowane nie dłużej niż 2–3 tygodnie, gdyż mogą spowodować przebarwienie zębów i wypełnień"

---

ID: ZAC09-006
TEMAT: ZAC-09
TYP: T-ZEST
POZIOM: trudne

PYTANIE:
Oceń poprawność stwierdzeń dotyczących budowy i doboru szczoteczek do zębów:

1) Szczoteczki pęczkowe (tufted) mają więcej rzędów pęczków na długość niż szczoteczki wielopęczkowe.
2) Zalecana długość części pracującej szczoteczki dla dorosłych wynosi 15–17 cm.
3) Szczoteczki twarde są obecnie zalecane jako podstawowy wybór ze względu na najskuteczniejsze usuwanie płytki.
4) Szczoteczka do zębów wymaga regularnej dezynfekcji chemicznej po każdym użyciu.
5) Szczoteczkę należy wymieniać nie rzadziej niż raz w roku, niezależnie od stopnia zużycia.

A. żadne z wymienionych
B. 1, 3 i 5
C. 1 i 5
D. tylko 4
E. tylko 2

KLUCZ: a

WYJAŚNIENIE:
Wszystkie pięć stwierdzeń jest fałszywych. Więcej rzędów pęczków na długość
mają szczoteczki wielopęczkowe (10–12), nie pęczkowe (5–8). Podana długość
15–17 cm dotyczy rękojeści, nie części pracującej (23–30 mm). Obecnie
zaleca się raczej szczoteczki średnie lub miękkie, nie twarde. Szczoteczka
nie wymaga dezynfekcji chemicznej — wystarczy wypłukanie bieżącą wodą, a
wymianę zaleca się co najmniej co 3 miesiące, nie raz w roku.

PROJEKT:
encja: budowa i dobór szczoteczek do zębów
dowód: [9.4] "pęczkowe (tufted), mające 2–3 rzędy pęczków na szerokość i 5–8 rzędów na długość"
prawda: żadne
fałsz: 1 — [9.4] "wielopęczkowe (multitufted), mające 4 rzędy pęczków na szerokość oraz 10–12 rzędów na długość"; 2 — [9.4] "wystarczająco długą częścią pracującą, która podczas czyszczenia obejmuje trzy przyległe do siebie zęby (23–30 mm dla dorosłych i 18– 20 mm dla dzieci)"; 3 — [9.4] "obecnie zaleca się raczej szczoteczki wielopęczkowe średnie lub miękkie"; 4 — [9.4] "Szczoteczka do zębów nie wymaga żadnych zabiegów dezynfekujących, poza wypłukaniem po użyciu w strumieniu bieżącej wody."; 5 — [9.4] "Szczoteczkę należy zmieniać przeciętnie nie rzadziej niż co 3 miesiące"
A: KLUCZ
B: mutacja=dodanie pozycji 1, 3, 5 | kotwica=wszystkie trzy brzmią wiarygodnie osobno | granica=każda z nich jest fałszywa wobec cytatów w wierszu fałsz
C: mutacja=dodanie pozycji 1, 5 | kotwica=obie pozycje osobno brzmią jak realne szczegóły techniczne ze skali twardości i budowy szczoteczek | granica=pozycja 1 dotyczy budowy pęczków, pozycja 5 częstości wymiany — obie fałszywe wobec cytatów w wierszu fałsz
D: mutacja=dodanie pozycji 4 | kotwica=dezynfekcja szczoteczek brzmi jak rozsądny nawyk higieniczny | granica=[9.4] wystarczy wypłukanie bieżącą wodą
E: mutacja=dodanie pozycji 2 | kotwica=15–17 cm to realna wartość ze źródła, tylko przypisana złej części szczoteczki | granica=[9.4] wartość ta dotyczy rękojeści, nie części pracującej
długości opcji: [0, 1, 1, 2, 3]

---

ID: ZAC09-007
TEMAT: ZAC-09
TYP: T-OCEN
POZIOM: trudne

PYTANIE:
Która ocena zależności między błonką nazębną (acquired pellicle) a płytką
nazębną jest prawidłowa?

A. błonka nazębna i płytka nazębna to dwie nazwy tego samego zjawiska, różniące się jedynie grubością
B. płytka nazębna powstaje zawsze przed błonką nazębną, jako jej prekursor
C. błonka nazębna jest wyłącznie produktem bakteryjnym, podobnie jak płytka nazębna
D. błonka nazębna tworzy się bez bakterii i inicjuje powstanie już bakteryjnej płytki nazębnej
E. błonka nazębna i płytka nazębna są usuwane w identyczny sposób, przez płukanie jamy ustnej

KLUCZ: d

WYJAŚNIENIE:
Błonka nazębna powstaje bez udziału bakterii, z glikoprotein śliny, i
dopiero do niej przyczepiają się bakterie, rozpoczynając tworzenie płytki
nazębnej — produktu już typowo bakteryjnego. To dwa odrębne, następujące po
sobie etapy, a nie dwie nazwy tego samego zjawiska ani odwrócona kolejność
powstawania. Błonka sama w sobie nie jest produktem bakteryjnym — to płytka
nim jest. W przeciwieństwie do błonki, dojrzałej płytki nazębnej nie można
usunąć przez samo płukanie jamy ustnej, co obala tożsamość metod usuwania
obu struktur.

PROJEKT:
encja: relacja błonka nazębna → płytka nazębna
dowód: [9.4] "do której – w wyniku elektrostatycznej adsorpcji – przyczepiają się bakterie, rozpoczynając tworzenie się płytki nazębnej, czyli bakteryjnej"
A: mutacja=fałszywa-tożsamość, redukcja różnicy do grubości | kotwica=obie struktury faktycznie różnią się grubością | granica=[9.4] błonka poprzedza i inicjuje powstanie płytki, to nie ta sama struktura
B: mutacja=odwrócona-kolejność | kotwica=obie struktury faktycznie współwystępują na zębie | granica=[9.4] „przyczepiają się bakterie, rozpoczynając tworzenie się płytki” — błonka jest pierwsza
C: mutacja=mechanizm, fałszywe przypisanie pochodzenia bakteryjnego błonce | kotwica=błonka faktycznie umożliwia adhezję bakterii | granica=[9.4] "Tworzy się w ciągu kilku minut na czystych powierzchniach zębów, także sztucznych, bez udziału bakterii."
D: KLUCZ
E: mutacja=fałszywa-tożsamość metod usuwania | kotwica=obie struktury pokrywają ząb i teoretycznie mogłyby być usuwane podobnie | granica=[9.4] "Nie można jej usunąć przez płukanie jamy ustnej." (dot. płytki nazębnej)

---

ID: ZAC09-008
TEMAT: ZAC-09
TYP: T-UZUP
POZIOM: średnie

PYTANIE:
Którą metodą szczotkowania zębów, zalecaną przede wszystkim dzieciom,
wykonuje się drobne ruchy okrężne przy szczoteczce ustawionej pod kątem
90° do powierzchni policzkowych ostatnich zębów?

A. metodą Bassa, wibracyjną wzdłuż brzegu dziąsła
B. metodą roll, opartą na ruchach obrotowo-wymiatających
C. metodą Fonesa, stosowaną głównie u dzieci
D. metodą Stillmana, jedną z metod wibracyjnych
E. metodą szorowania, polecaną do oczyszczania powierzchni żujących wyrzynających się zębów trzonowych

KLUCZ: c

WYJAŚNIENIE:
Opis — szczoteczka pod kątem 90° do powierzchni policzkowych ostatnich
zębów i drobne ruchy okrężne — odpowiada dokładnie metodzie Fonesa,
zalecanej głównie dzieciom i mniej skutecznej u dorosłych. Metoda roll
polega na ruchach obrotowo-wymiatających, nie okrężnych pod stałym kątem.
Bassa i Stillmana to metody wibracyjne o innej mechanice. Metoda
szorowania, choć realna i przydatna przy wyrzynających się trzonowcach,
opisuje inny ruch i inne wskazanie niż podane w trzonie.

PROJEKT:
encja: technika metody Fonesa na tle innych metod szczotkowania
dowód: [9.4] "W metodzie ruchów okrężnych Fonesa przy lekko rozwartych łukach zębowych ustawia się szczoteczkę pod kątem 90° do powierzchni policzkowych ostatnich zębów i drobnymi ruchami okrężnymi szczotkuje się powierzchnie policzkowe zębów górnych i dolnych."
A: mutacja=nazwa-metody, podmiana na metodę wibracyjną Bassa | kotwica=to również uznana metoda szczotkowania | granica=[9.4] opis dotyczy ruchów okrężnych pod 90°, nie techniki Bassa
B: mutacja=nazwa-metody, podmiana na metodę roll | kotwica=roll jest najczęściej opisywaną metodą w materiale | granica=[9.4] "Polega ona na wykonywaniu szczoteczką ruchów obrotowo-wymiatających"
C: KLUCZ
D: mutacja=nazwa-metody, podmiana na metodę wibracyjną Stillmana | kotwica=to również metoda z tabeli 9.1 | granica=[9.4] opis nie odpowiada technice Stillmana
E: mutacja=nazwa-metody + wskazanie, podmiana na metodę szorowania | kotwica=szorowanie faktycznie jest polecane dzieciom przy zębach trzonowych | granica=[9.4] "Powierzchnie te najlepiej można oczyścić metodą szorowania." — inne wskazanie niż opis w trzonie

---

```

_[Claude used Bash]_

_[Claude used Edit]_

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

**Claude created `zac09-t1-batch02.txt`**

```
ID: ZAC09-009
TEMAT: ZAC-09
TYP: T-ZEST
POZIOM: średnie

PYTANIE:
Oceń poprawność stwierdzeń dotyczących mechanizmu rozwoju próchnicy i
kierunków jej zapobiegania:

1) Zapobieganie próchnicy zmierza przede wszystkim w kierunku całkowitego wyeliminowania bakterii z jamy ustnej.
2) Jednym z kierunków zapobiegania jest zwiększenie odporności powierzchni szkliwa na rozpuszczanie w kwasach.
3) Rozwój zmiany próchniczej warunkowany jest trzema zasadniczymi czynnikami.
4) Wrażliwość powierzchni szkliwa na demineralizację wynika ze składu chemicznego tej powierzchni.
5) Zapobieganie próchnicy dzieli się na zbiorowe, grupowe oraz indywidualne, które może być domowe lub profesjonalne.

A. 1, 2 i 4
B. 2, 4 i 5
C. tylko 5
D. 2, 3, 4 i 5
E. 2, 3 i 5

KLUCZ: b

WYJAŚNIENIE:
Zapobieganie próchnicy nie może całkowicie wyeliminować bakterii ani
cukrów — to niemożliwe, więc opiera się na wielu częściowych sposobach
naraz. Rozwój próchnicy warunkują **cztery**, a nie trzy czynniki. Prawdziwe
są natomiast: zwiększanie odporności szkliwa na kwasy jako jeden z kierunków
zapobiegania, chemiczne podłoże wrażliwości szkliwa na demineralizację oraz
trójstopniowy podział zapobiegania na zbiorowe, grupowe i indywidualne.

PROJEKT:
encja: mechanizm próchnicy i kierunki zapobiegania (9.1)
dowód: [9.1] "zwiększenia odporności powierzchni szkliwa na rozpuszczanie w kwasach"
prawda: 2, 4, 5
fałsz: 1 — [9.1] "Wyeliminowanie dwóch najważniejszych ogniw w mechanizmie próchnicy, które w największym stopniu wpływają na środowisko jamy ustnej, tj. cukrów i bakterii, jest bowiem niemożliwe."; 3 — [9.1] "rozwój zmiany próchniczej uwarunkowany jest czterema zasadniczymi czynnikami"
A: mutacja=podmiana pozycji 5 na 1 | kotwica=obie brzmią jak realne cele profilaktyki | granica=pozycja 1 jest fałszywa wobec cytatu w wierszu fałsz
B: KLUCZ
C: mutacja=usunięcie pozycji 2, 4 | kotwica=pozycja 5 sama w sobie jest prawdziwa | granica=pomija dwie dodatkowe prawdziwe pozycje
D: mutacja=dodanie pozycji 3 | kotwica=liczba czynników brzmi jak szczegół techniczny łatwy do pomylenia | granica=pozycja 3 jest fałszywa — czynniki są cztery, nie trzy
E: mutacja=podmiana pozycji 4 na 3 | kotwica=jw. | granica=jw.
długości opcji: [1, 3, 3, 3, 4]

---

ID: ZAC09-010
TEMAT: ZAC-09
TYP: T-OCEN
POZIOM: trudne

PYTANIE:
Nieprawidłową oceną zależności między zapobieganiem próchnicy zbiorowym a
osobniczym jest stwierdzenie, że:

A. obie formy zapobiegania wymagają czynnego, systematycznego udziału zainteresowanej osoby
B. zapobieganie zbiorowe polega głównie na stosowaniu związków fluoru w wodzie do picia lub w produktach masowego użytku
C. zapobieganie zbiorowe jest metodą profilaktyki biernej, niewymagającą aktywnego udziału mieszkańców po jego wdrożeniu
D. zapobieganie osobnicze jest metodą profilaktyki czynnej, wymagającą współdziałania zainteresowanej osoby
E. zapobieganie osobnicze obejmuje dbanie o higienę jamy ustnej, dietę, preparaty fluorkowe w postaci tabletek lub aplikacji miejscowej oraz stosowanie laków szczelinowych

KLUCZ: a

WYJAŚNIENIE:
Zapobieganie zbiorowe jest metodą **profilaktyki biernej** — po jego
wdrożeniu nie jest już potrzebny aktywny udział mieszkańców, więc teza, że
**obie** formy wymagają czynnego udziału, jest fałszywa. Zapobieganie
osobnicze rzeczywiście jest metodą **profilaktyki czynnej**, wymagającą
współdziałania zainteresowanej osoby, i obejmuje pełny zestaw działań: od
higieny, przez dietę, po preparaty fluorkowe i laki szczelinowe. Opis
sposobu realizacji zapobiegania zbiorowego przez fluorowanie wody i
produktów masowego użytku jest zgodny ze źródłem.

PROJEKT:
encja: relacja zapobieganie zbiorowe (bierne) ↔ osobnicze (czynne)
dowód: [9.2] "W przypadku zapobiegania masowego nie jest już potem potrzebny aktywny udział mieszkańców. Jest to zatem metoda profilaktyki biernej."
A: KLUCZ (fałszywe) | mutacja=fałszywa-tożsamość mechanizmu, przypisanie cechy „czynne” obu formom | kotwica=zapobieganie osobnicze faktycznie jest czynne | granica=[9.2] zapobieganie zbiorowe jest bierne, nie wymaga aktywnego udziału
B: mutacja=brak (prawdziwe) | kotwica=zgodne ze źródłem | granica=nie dotyczy
C: mutacja=brak (prawdziwe) | kotwica=zgodne ze źródłem | granica=nie dotyczy
D: mutacja=brak (prawdziwe) | kotwica=zgodne ze źródłem | granica=nie dotyczy
E: mutacja=brak (prawdziwe, długa-pułapka) | kotwica=zgodne ze źródłem, pełne wyliczenie | granica=[9.3] "Zapobieganie osobnicze polega na: dbaniu o higienę uzębienia i jamy ustnej, stosowaniu odpowiedniej diety, stosowaniu preparatów fluorkowych (tabletki fluorkowe, metody kontaktowe – miejscowa aplikacja), stosowaniu laków szczelinowych."

---

ID: ZAC09-011
TEMAT: ZAC-09
TYP: T-ZEST
POZIOM: średnie

PYTANIE:
Oceń poprawność stwierdzeń dotyczących fizjologii jamy ustnej i higieny
jamy ustnej:

1) Częste ruchy połykania ułatwiają oczyszczanie jamy ustnej, gdyż resztki pokarmowe i bakterie zostają połknięte razem ze śliną.
2) Nabyta błonka nazębna ma początkowo grubość ok. 1 µm.
3) Drobne gruczoły śluzowe błony śluzowej jamy ustnej pracują bez przerwy, pokrywając ją warstwą śluzu.
4) Nieprawidłowo ustawione zęby w łuku zębowym nie mają wpływu na warunki higieniczne jamy ustnej.
5) Stan higieny jamy ustnej zależy przede wszystkim od resztek pokarmowych, a nie od złogów nazębnych.

A. 1, 3 i 4
B. 2, 3 i 5
C. żadne z wymienionych
D. 2 i 3
E. 1, 2 i 3

KLUCZ: e

WYJAŚNIENIE:
Trzy pierwsze stwierdzenia opisują fizjologię jamy ustnej zgodnie ze
źródłem: rolę połykania w oczyszczaniu, grubość błonki nazębnej i
nieprzerwaną pracę gruczołów śluzowych. Nieprawidłowo ustawione zęby w
rzeczywistości **utrudniają** utrzymanie higieny, więc stwierdzenie o braku
wpływu jest fałszywe. Stan higieny zależy nie tylko od resztek pokarmowych,
ale **przede wszystkim od złogów nazębnych** — stwierdzenie odwraca tę
hierarchię.

PROJEKT:
encja: fizjologia jamy ustnej i czynniki higieny (9.4)
dowód: [9.4] "Częste ruchy połykania ułatwiają oczyszczanie jamy ustnej, gdyż resztki pokarmowe, bakterie i złuszczone nabłonki zostają połknięte razem ze śliną i dostają się do żołądka."
prawda: 1, 2, 3
fałsz: 4 — [9.4] "Złe warunki higieniczne stwarzają również nieprawidłowo ustawione zęby w łuku zębowym."; 5 — [9.4] "Stan higieny jamy ustnej zależy jednak nie tylko od resztek pokarmowych gromadzących się w okolicy zębów, ale przede wszystkim od złogów nazębnych przylepiających się do zębów."
A: mutacja=podmiana pozycji 2 na 4 | kotwica=1 i 3 są prawdziwe, więc kombinacja brzmi wiarygodnie | granica=pozycja 4 fałszywa wobec cytatu w wierszu fałsz
B: mutacja=podmiana pozycji 1 na 5 | kotwica=2 i 3 są prawdziwe | granica=pozycja 5 fałszywa wobec cytatu w wierszu fałsz
C: mutacja=usunięcie pozycji 1, 2, 3 | kotwica=zestaw „żadne” bywa kluczem w tym batchu | granica=trzy pierwsze pozycje są prawdziwe wobec dowodu i cytatów
D: mutacja=usunięcie pozycji 1 | kotwica=2 i 3 są prawdziwe | granica=pomija prawdziwą pozycję 1
E: KLUCZ
długości opcji: [0, 2, 3, 3, 3]

---

ID: ZAC09-012
TEMAT: ZAC-09
TYP: T-ZEST
POZIOM: trudne

PYTANIE:
Oceń poprawność stwierdzeń dotyczących szczoteczek elektrycznych i
zużycia szczoteczek do zębów:

1) Najbardziej skuteczne okazały się szczoteczki elektryczne rotacyjne o ruchach wibrujących.
2) Ścieralność szkliwa przy stosowaniu szczoteczki elektrycznej jest ok. 5 razy większa niż przy szczoteczce ręcznej.
3) Szczoteczki elektryczne skuteczniej niż ręczne usuwają płytkę nazębną z przestrzeni międzyzębowych.
4) Szczoteczka do zębów ulega zwykle zużyciu w okresie od 2 tygodni do 4 miesięcy, zależnie od jakości i sposobu szczotkowania.
5) Zużytą szczoteczkę rozpoznaje się wyłącznie po zniekształceniu całych pęczków, nigdy po zmianie ich koloru.

A. 1, 3, 4 i 5
B. 1, 3 i 4
C. tylko 5
D. 2, 3 i 4
E. 1, 2 i 4

KLUCZ: b

WYJAŚNIENIE:
Szczoteczki elektryczne rotacyjne o ruchach wibrujących są rzeczywiście
najskuteczniejsze i lepiej niż ręczne usuwają płytkę z przestrzeni
międzyzębowych, a typowy czas zużycia szczoteczki to 2 tygodnie do 4
miesięcy — te trzy stwierdzenia są prawdziwe. Ścieralność szkliwa przy
szczoteczce elektrycznej jest w rzeczywistości **5 razy mniejsza**, nie
większa, więc kierunek w stwierdzeniu 2 jest odwrócony. Zużycie sygnalizuje
też **zmiana barwy włosia**, nie tylko zniekształcenie pęczków, więc
stwierdzenie 5 fałszywie zawęża listę sygnałów.

PROJEKT:
encja: skuteczność szczoteczek elektrycznych i sygnały zużycia (9.4)
dowód: [9.4] "Najbardziej skuteczne okazały się szczoteczki elektryczne rotacyjne o ruchach wibrujących."
prawda: 1, 3, 4
fałsz: 2 — [9.4] "ścieralność szkliwa przy stosowaniu szczoteczki elektrycznej jest ok. 5 razy mniejsza niż przy stosowaniu szczoteczki ręcznej"; 5 — [9.4] "Włosie niektórych szczoteczek w momencie zużycia zmienia swoją barwę, co oznacza, że należy wymienić szczoteczkę na nową."
A: mutacja=dodanie pozycji 5 | kotwica=1, 3, 4 są prawdziwe | granica=pozycja 5 fałszywa wobec cytatu w wierszu fałsz
B: KLUCZ
C: mutacja=podmiana pozycji 1, 3, 4 na 5 | kotwica=pozycja 5 brzmi jak realny, konkretny szczegół | granica=pozycja 5 fałszywa wobec cytatu w wierszu fałsz
D: mutacja=podmiana pozycji 1 na 2 | kotwica=liczba „5 razy” pojawia się realnie w źródle, tylko z odwróconym kierunkiem | granica=pozycja 2 fałszywa — kierunek odwrócony
E: mutacja=podmiana pozycji 3 na 2 | kotwica=jw. | granica=jw.
długości opcji: [1, 3, 3, 3, 4]

---

ID: ZAC09-013
TEMAT: ZAC-09
TYP: T-ZEST
POZIOM: trudne

PYTANIE:
Oceń poprawność stwierdzeń dotyczących częstości i pory szczotkowania
zębów:

1) Ranne czyszczenie zębów ma większe znaczenie dla estetyki, a wieczorne — podstawowe znaczenie profilaktyczne.
2) Płytka nazębna musi mieć co najmniej 2 dni, zanim atak kwasów z zawartych w niej węglowodanów spowoduje spadek pH.
3) W polskich warunkach zaleca się powszechne upowszechnianie zasady szczotkowania zębów raz dziennie, bardzo dokładnego.
4) Postulat szczotkowania zębów po każdym posiłku jest założeniem nowoczesnej profilaktyki chorób zębów i przyzębia.
5) Pasty do zębów skracają czas czyszczenia zębów o 1/3, a nawet o 1/2.

A. 1, 2, 4 i 5
B. tylko 4
C. 1, 2, 3 i 5
D. 1, 3, 4 i 5
E. 1 i 2

KLUCZ: a

WYJAŚNIENIE:
Cztery z pięciu stwierdzeń są prawdziwe: podział ról porannego i
wieczornego szczotkowania, dwudniowy margines płytki przed spadkiem pH,
nowoczesny postulat szczotkowania po każdym posiłku i realna oszczędność
czasu dzięki paście. Fałszywe jest tylko stwierdzenie 3 — źródło wyraźnie
odradza **upowszechnianie** zasady szczotkowania raz dziennie w polskich
warunkach, dopuszczając ją jedynie w uzasadnionych, pojedynczych
przypadkach.

PROJEKT:
encja: częstość i pora szczotkowania zębów (9.4)
dowód: [9.4] "Ranne czyszczenie ma większe znaczenie dla estetyki człowieka, a wieczorne, przed spaniem, ma podstawowe znaczenie profilaktyczne."
prawda: 1, 2, 4, 5
fałsz: 3 — [9.4] "W polskich warunkach raczej nie należy upowszechniać tej zasady, zalecając dokładne czyszczenie zębów raz dziennie tylko w uzasadnionych przypadkach"
A: KLUCZ
B: mutacja=usunięcie pozycji 1, 2, 5 | kotwica=pozycja 4 sama w sobie jest prawdziwa | granica=pomija trzy dodatkowe prawdziwe pozycje
C: mutacja=podmiana pozycji 4 na 3 | kotwica=1, 2, 5 są prawdziwe | granica=pozycja 3 fałszywa wobec cytatu w wierszu fałsz
D: mutacja=podmiana pozycji 2 na 3 | kotwica=1, 4, 5 są prawdziwe | granica=pozycja 3 fałszywa wobec cytatu w wierszu fałsz
E: mutacja=usunięcie pozycji 4, 5 | kotwica=1, 2 są prawdziwe | granica=pomija dwie dodatkowe prawdziwe pozycje

---

ID: ZAC09-014
TEMAT: ZAC-09
TYP: T-ZEST
POZIOM: trudne

PYTANIE:
Oceń poprawność stwierdzeń dotyczących metody roll i porannego
szczotkowania zębów:

1) Metoda roll jest najskuteczniejsza spośród metod szczotkowania w przypadku chorób przyzębia.
2) Metodę roll wprowadza się dodatkowo u dzieci już od 5. roku życia.
3) Metoda roll polega na wykonywaniu szczoteczką ruchów obrotowo-wymiatających.
4) Szczotkowanie po śniadaniu pozwala usunąć resztki i tworzącą się płytkę bezpośrednio po jedzeniu, eliminując produkcję kwasów, enzymów i toksyn.
5) Zaleca się szczotkowanie zębów co najmniej 2 razy dziennie, po śniadaniu i przed spaniem.

A. wszystkie wymienione
B. 1, 3 i 5
C. 2, 4 i 5
D. 3, 4 i 5
E. tylko 4

KLUCZ: d

WYJAŚNIENIE:
Metoda roll jest opisywana jako **mało skuteczna** w chorobach przyzębia,
choć najmniej szkodliwa — stwierdzenie 1 odwraca tę ocenę. Wprowadza się ją
dodatkowo u dzieci **10–11-letnich**, nie od 5. roku życia, co obala
stwierdzenie 2. Prawdziwe są: opis ruchu roll jako obrotowo-wymiatającego,
znaczenie porannego szczotkowania dla usunięcia świeżej płytki oraz
zalecenie szczotkowania co najmniej dwa razy dziennie.

PROJEKT:
encja: metoda roll i harmonogram szczotkowania (9.4)
dowód: [9.4] "Polega ona na wykonywaniu szczoteczką ruchów obrotowo-wymiatających"
prawda: 3, 4, 5
fałsz: 1 — [9.4] "Jest to metoda „dziąsło–zęby” – nie bardzo skuteczna w przypadku chorób przyzębia, ale najmniej szkodliwa ze wszystkich sposobów szczotkowania zębów."; 2 — [9.4] "Metodę tę należy wprowadzać u dzieci 10–11-letnich"
A: mutacja=dodanie pozycji 1, 2 | kotwica=3, 4, 5 są prawdziwe, więc „wszystkie” brzmi kusząco | granica=pozycje 1 i 2 fałszywe wobec cytatów w wierszu fałsz
B: mutacja=podmiana pozycji 4 na 1 | kotwica=3 i 5 są prawdziwe | granica=pozycja 1 fałszywa — metoda roll nie jest najskuteczniejsza w chorobach przyzębia
C: mutacja=podmiana pozycji 3 na 2 | kotwica=4 i 5 są prawdziwe | granica=pozycja 2 fałszywa — właściwy wiek to 10–11 lat
D: KLUCZ
E: mutacja=usunięcie pozycji 3, 5 | kotwica=pozycja 4 sama w sobie jest prawdziwa | granica=pomija dwie dodatkowe prawdziwe pozycje

---

ID: ZAC09-015
TEMAT: ZAC-09
TYP: T-OCEN
POZIOM: trudne

PYTANIE:
Prawidłową oceną zależności między płytką nazębną a miękkim, białym
nalotem przylegającym luźno do powierzchni zęba jest stwierdzenie, że:

A. oba typy złogów przylegają jednakowo mocno i wymagają identycznej metody usuwania
B. w przeciwieństwie do płytki nazębnej, biały nalot przylega luźno i można go usunąć całkowicie sprayem wodnym
C. biały nalot, podobnie jak płytka nazębna, jest produktem wyłącznie bakteryjnym i nie można go usunąć płukaniem
D. płytka nazębna przylega luźno do powierzchni zęba i ustępuje pod wpływem prostego płukania, podobnie jak biały nalot
E. biały nalot i płytka nazębna różnią się jedynie barwą, a oba mogą zwapnieć w kamień nazębny po trzech dniach, jeśli nie zostaną usunięte przez płukanie ani szczotkowanie

KLUCZ: b

WYJAŚNIENIE:
Miękki, biały nalot przylega **luźno** i daje się usunąć całkowicie
sprayem wodnym, w przeciwieństwie do dojrzałej **płytki nazębnej**, która
jest produktem bakteryjnym i nie ustępuje pod wpływem płukania. Dlatego
teza o jednakowej sile przylegania i identycznej metodzie usuwania jest
błędna, podobnie jak przypisanie białemu nalotowi pochodzenia bakteryjnego
czy odporności na płukanie. Kusząca jest wersja o wspólnym zwapnieniu w
kamień — to prawda dotycząca dojrzałej płytki, ale nie białego nalotu, a
szczotkowanie skutecznie usuwa płytkę, więc twierdzenie o odporności na oba
zabiegi jest fałszywe.

PROJEKT:
encja: relacja płytka nazębna ↔ biały (miękki) nalot (9.4)
dowód: [9.4] "W przeciwieństwie do płytki nazębnej, biały nalot można usunąć całkowicie sprayem wodnym."
A: mutacja=fałszywa-tożsamość siły przylegania | kotwica=oba złogi pokrywają ząb i bywają mylone | granica=[9.4] biały nalot przylega luźno, w przeciwieństwie do płytki
B: KLUCZ
C: mutacja=mechanizm, fałszywe przypisanie pochodzenia bakteryjnego białemu nalotowi | kotwica=płytka faktycznie jest produktem bakteryjnym | granica=[9.4] "przylegająca luźno do powierzchni zęba, płytki nazębnej i dziąsła" (dot. białego nalotu, nie bakteryjnego pochodzenia)
D: mutacja=odwrócenie ról, przypisanie łatwego usuwania płytce zamiast nalotowi | kotwica=oba złogi bywają mylone co do metody usuwania | granica=[9.4] "Nie można jej usunąć przez płukanie jamy ustnej." (dot. płytki)
E: mutacja=zakres, fałszywe rozszerzenie zwapnienia na biały nalot i odporności na szczotkowanie | kotwica=zwapnienie płytki w kamień po 3 dniach jest prawdziwe | granica=[9.4] "Po 3 dniach może się rozpocząć wapnienie płytki, czyli tworzenie się z niej kamienia nazębnego" — dotyczy płytki, nie białego nalotu

---

ID: ZAC09-016
TEMAT: ZAC-09
TYP: T-OCEN
POZIOM: trudne

PYTANIE:
Prawidłową oceną zależności między przytwierdzeniem kamienia
naddziąsłowego a kamienia poddziąsłowego do powierzchni zęba jest
stwierdzenie, że:

A. kamień poddziąsłowy jest zawsze słabiej przymocowany niż naddziąsłowy, ponieważ powstaje w środowisku wilgotnym
B. oba rodzaje kamienia przytwierdzają się do zęba z jednakową siłą, niezależnie od lokalizacji
C. kamień naddziąsłowy, tworzący się na gładkich powierzchniach koron, jest słabiej przymocowany niż kamień poddziąsłowy, silniej zazębiony w powierzchni cementu korzeniowego
D. kamień naddziąsłowy tworzy się wyłącznie na powierzchni cementu korzeniowego, tak jak kamień poddziąsłowy
E. kamień naddziąsłowy jest słabiej przymocowany niż poddziąsłowy, ale oba rodzaje zawierają identyczny, niezmienny w czasie odsetek apatytów, niezależny od wieku złogu

KLUCZ: c

WYJAŚNIENIE:
Kamień **naddziąsłowy** tworzy się na gładkich powierzchniach koron i jest
wtedy **słabiej przymocowany**, natomiast kamień **poddziąsłowy** jest
**mocniej zazębiony** w mikroskopijnych przestrzeniach powierzchni cementu
korzeniowego — to prawidłowy kierunek zależności. Odwrócenie kierunku,
przypisanie obu rodzajom jednakowej siły przytwierdzenia oraz fałszywe
ograniczenie lokalizacji obu do cementu korzeniowego są sprzeczne z tym
opisem. Kusząca jest wersja z poprawnym kierunkiem siły przytwierdzenia, bo
trafnie opisuje pierwszą część zależności, ale dokłada fałszywy szczegół —
udział apatytów w kamieniu **rośnie wraz z wiekiem złogu**, nie jest stały.

PROJEKT:
encja: relacja siły przytwierdzenia kamienia nad- i poddziąsłowego (9.4)
dowód: [9.4] "Złogi kamienia naddziąsłowego tworzą się zwykle na gładkich powierzchniach koron zębów i są wtedy słabiej przymocowane do tych powierzchni; złogi poddziąsłowe są mocniej zazębione w mikroskopijnych przestrzeniach powierzchni cementu korzeniowego."
A: mutacja=kierunek, odwrócona siła przytwierdzenia | kotwica=środowisko poddziąsłowe faktycznie różni się wilgotnością | granica=[9.4] to naddziąsłowy jest słabiej przymocowany, nie poddziąsłowy
B: mutacja=fałszywa-tożsamość siły przytwierdzenia | kotwica=oba złogi to ten sam materiał mineralny | granica=[9.4] naddziąsłowy jest słabiej, poddziąsłowy mocniej przymocowany
C: KLUCZ
D: mutacja=lokalizacja, fałszywe ograniczenie obu do cementu korzeniowego | kotwica=cement korzeniowy faktycznie pojawia się w opisie | granica=[9.4] naddziąsłowy tworzy się na gładkich powierzchniach koron, nie na cemencie
E: mutacja=dodany fałszywy warunek o stałości odsetka apatytów | kotwica=pierwsza część zdania o sile przytwierdzenia jest prawdziwa | granica=[9.4] "W miarę starzenia się kamienia zwiększa się odsetek apatytów."

---

```

_[Claude used Bash]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

Teraz drobne poprawki wyjaśnień (długość zdań) w Q13/Q14.

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Edit]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `zac09-t1-batch03.txt`**

```
ID: ZAC09-017
TEMAT: ZAC-09
TYP: T-OCEN
POZIOM: średnie

PYTANIE:
Która ocena zależności między długością części pracującej a długością
rękojeści szczoteczki do zębów u dorosłych, w porównaniu z dziećmi, jest
prawidłowa?

A. obie wartości są mniejsze u dorosłych niż u dzieci, ponieważ dorośli potrzebują precyzyjniejszego narzędzia
B. obie wartości są większe u dorosłych niż u dzieci — część pracująca wynosi 23–30 mm, a rękojeść 15–17 cm
C. część pracująca jest u dorosłych dłuższa niż u dzieci, natomiast rękojeść ma identyczną długość w obu grupach wiekowych
D. rękojeść jest u dorosłych dłuższa niż u dzieci, natomiast część pracująca ma identyczną długość w obu grupach wiekowych
E. obie wartości zależą wyłącznie od producenta i nie mają ustalonych zakresów wiekowych

KLUCZ: b

WYJAŚNIENIE:
Obie wymiarowe cechy szczoteczki rosną wraz z wiekiem użytkownika: część
pracująca u dorosłych wynosi **23–30 mm** (u dzieci 18–20 mm), a rękojeść
**15–17 cm** (u dzieci 11–13 cm). Odwrócenie kierunku dla obu cech naraz
jest błędne, podobnie jak twierdzenie, że tylko jedna z nich się zmienia, a
druga jest identyczna w obu grupach. Obie wartości mają ustalone,
przywołane wyżej zakresy — nie zależą wyłącznie od wyboru producenta.

PROJEKT:
encja: wymiary szczoteczki dla dorosłych i dzieci (9.4)
dowód: [9.4] "wystarczająco długą częścią pracującą, która podczas czyszczenia obejmuje trzy przyległe do siebie zęby (23–30 mm dla dorosłych i 18– 20 mm dla dzieci)"
A: mutacja=kierunek, odwrócenie obu cech naraz | kotwica=intuicja o „precyzyjniejszym narzędziu” brzmi logicznie | granica=[9.4] obie wartości są większe, nie mniejsze, u dorosłych
B: KLUCZ
C: mutacja=zakres, fałszywe zrównanie długości rękojeści | kotwica=część pracująca faktycznie różni się między grupami | granica=[9.4] "wystarczająco długą rękojeścią (15–17 cm dla dorosłych i 11–13 cm dla dzieci)"
D: mutacja=zakres, fałszywe zrównanie długości części pracującej | kotwica=rękojeść faktycznie różni się między grupami | granica=[9.4] część pracująca różni się: 23–30 mm dorośli, 18–20 mm dzieci
E: mutacja=charakter-normy, fałszywy brak standaryzacji | kotwica=produkty różnych producentów faktycznie się różnią | granica=[9.4] obie wartości mają jednoznacznie podane zakresy wiekowe

---

ID: ZAC09-018
TEMAT: ZAC-09
TYP: T-ZEST
POZIOM: średnie

PYTANIE:
Oceń poprawność stwierdzeń dotyczących dodatkowych sposobów oczyszczania
zębów:

1) Płukanie jamy ustnej samą wodą usuwa niemal wszystkie resztki pokarmowe z jamy ustnej.
2) Do produktów żywnościowych skutecznie usuwających miękkie naloty z zębów należą jabłka, marchew, rzodkiewka, seler i pomarańcze.
3) Guma do żucia może dodatkowo zawierać fluor lub inne związki hamujące próchnicę, np. ksylitol lub sorbitol.
4) Pokarmy oczyszczające całkowicie zastępują umiejętne szczotkowanie zębów.
5) Pokarmy oczyszczające nigdy nie zawierają cukrów ani nie obniżają pH środowiska jamy ustnej.

A. tylko 2
B. 1, 2 i 3
C. 2 i 4
D. 1 i 5
E. 2 i 3

KLUCZ: e

WYJAŚNIENIE:
Prawdziwe są dwa stwierdzenia: lista owoców i warzyw skutecznie usuwających
miękkie naloty oraz możliwa zawartość fluoru, ksylitolu lub sorbitolu w
gumie do żucia. Samo płukanie wodą usuwa jedynie **blisko połowę** resztek
pokarmowych, nie niemal wszystkie. Pokarmy oczyszczające **nie zastępują**
umiejętnego szczotkowania, a same **zawierają cukry** i część z nich
**obniża pH** środowiska jamy ustnej — dokładne przeciwieństwo stwierdzenia
piątego.

PROJEKT:
encja: dodatkowe metody oczyszczania zębów — pokarmy i guma do żucia (9.4)
dowód: [9.4] "W ten sposób działają jabłka, marchew, rzodkiewka, seler i pomarańcze, a także orzechy i chleb razowy."
prawda: 2, 3
fałsz: 1 — [9.4] "Płukaniem jamy ustnej usuwa się blisko połowę\nresztek pokarmowych."; 4 — [9.4] "Nie zastąpią one umiejętnego szczotkowania zębów, gdyż"; 5 — [9.4] "usuwają przeważnie tylko miękkie naloty i same zawierają cukry, a niektóre z nich powodują obniżenie pH środowiska"
A: mutacja=usunięcie pozycji 3 | kotwica=pozycja 2 sama w sobie jest prawdziwa | granica=pomija dodatkową prawdziwą pozycję 3
B: mutacja=dodanie pozycji 1 | kotwica=2 i 3 są prawdziwe | granica=pozycja 1 fałszywa wobec cytatu w wierszu fałsz
C: mutacja=podmiana pozycji 3 na 4 | kotwica=pozycja 2 jest prawdziwa | granica=pozycja 4 fałszywa wobec cytatu w wierszu fałsz
D: mutacja=podmiana pozycji 2, 3 na 1, 5 | kotwica=liczby pozycji brzmią równie prawdopodobnie | granica=obie pozycje 1 i 5 fałszywe wobec cytatów w wierszu fałsz
E: KLUCZ

---

ID: ZAC09-019
TEMAT: ZAC-09
TYP: T-UZUP
POZIOM: średnie

PYTANIE:
Zgodnie z wymaganiami stawianymi szczoteczkom do zębów, część pracująca
szczoteczki dla dorosłych powinna obejmować podczas czyszczenia trzy
przyległe do siebie zęby, co odpowiada długości:

A. 11–13 cm — długość rękojeści zalecana dla dzieci
B. 18–20 mm — długość części pracującej zalecana dla dzieci
C. 23–30 mm
D. 5–8 rzędów pęczków na długość — parametr budowy szczoteczek pęczkowych, nie długość liniowa
E. 15–17 cm, czyli długość rękojeści zalecana dla dorosłych, zapewniająca pewny uchwyt i możliwość swobodnego obracania szczoteczki

KLUCZ: c

WYJAŚNIENIE:
Wymagana długość części pracującej dla dorosłych to **23–30 mm**. Pozostałe
opcje podstawiają pod to kryterium wartości dotyczące innej grupy wiekowej
(dzieci), innej cechy szczoteczki (rękojeść zamiast części pracującej) albo
zupełnie innego parametru budowy (liczba rzędów pęczków, nie długość
liniowa). Każda z nich jest realną liczbą ze źródła, tylko przypisaną do
niewłaściwego elementu opisu.

PROJEKT:
encja: wymiary części pracującej szczoteczki dla dorosłych (9.4)
dowód: [9.4] "wystarczająco długą częścią pracującą, która podczas czyszczenia obejmuje trzy przyległe do siebie zęby (23–30 mm dla dorosłych i 18– 20 mm dla dzieci)"
A: mutacja=cecha+grupa, podmiana na rękojeść dziecięcą | kotwica=to realna wartość ze skali wymiarów | granica=[9.4] "11–13 cm dla dzieci" dotyczy rękojeści, nie części pracującej
B: mutacja=grupa, podmiana „dorosłych” na „dzieci” | kotwica=to realna wartość dla tej samej cechy, innej grupy | granica=[9.4] 18–20 mm dotyczy dzieci, nie dorosłych
C: KLUCZ
D: mutacja=parametr, podmiana długości liniowej na liczbę rzędów pęczków | kotwica=to realny parametr budowy szczoteczki | granica=[9.4] "pęczkowe (tufted), mające 2–3 rzędy pęczków na szerokość i 5–8 rzędów na długość" — inny parametr niż pytany
E: mutacja=cecha, podmiana na rękojeść dla dorosłych (długa-pułapka) | kotwica=to realna wartość, dotyczy dorosłych | granica=[9.4] "wystarczająco długą rękojeścią (15–17 cm dla dorosłych i 11–13 cm dla dzieci), aby utrzymać szczoteczkę i jednocześnie zapewnić możliwość jej obracania" — dotyczy rękojeści, nie części pracującej

---

ID: ZAC09-020
TEMAT: ZAC-09
TYP: T-UZUP
POZIOM: trudne

PYTANIE:
Ile czasu, zgodnie z opisaną techniką, wystarcza do doskonałego oczyszczenia
zębów przy użyciu szczoteczki elektrycznej?

A. 2 minuty
B. 3 miesiące — zalecany odstęp między wymianami szczoteczki
C. 4 miesiące — górna granica typowego okresu zużycia szczoteczki
D. 6–8 minut, czyli czas potrzebny do dokładnego oczyszczenia zębów szczoteczką ręczną bez użycia pasty, skracany o 1/3 do 1/2 przy jej zastosowaniu
E. kilka sekund, bez potrzeby dokładnego prowadzenia szczoteczki po powierzchni zębów

KLUCZ: a

WYJAŚNIENIE:
Źródło podaje wprost, że **w ciągu 2 minut** można doskonale oczyścić zęby
szczoteczką elektryczną, wystarczy lekkie przyciskanie i powolne
przesuwanie. Pozostałe wartości czasowe są realne, ale dotyczą innych
zjawisk: częstości wymiany szczoteczki (co 3 miesiące), granicznego okresu
jej zużycia (do 4 miesięcy) albo czasu szczotkowania ręcznego bez pasty
(6–8 minut). „Kilka sekund” bez dokładnego prowadzenia szczoteczki
przeczy opisanej technice, która wymaga przesuwania jej po wszystkich
powierzchniach.

PROJEKT:
encja: czas skutecznego oczyszczania zębów szczoteczką elektryczną (9.4)
dowód: [9.4] "W ciągu 2 minut można w ten sposób doskonale oczyścić zęby."
A: KLUCZ
B: mutacja=zjawisko, podmiana czasu czyszczenia na częstość wymiany szczoteczki | kotwica=to realna wartość czasowa ze źródła | granica=[9.4] "Szczoteczkę należy zmieniać przeciętnie nie rzadziej niż co 3 miesiące" — dotyczy wymiany, nie czasu czyszczenia
C: mutacja=zjawisko, podmiana na graniczny okres zużycia szczoteczki | kotwica=to realna wartość czasowa ze źródła | granica=[9.4] "ulega zwykle zużyciu w okresie 2 tygodni do 4 miesięcy" — dotyczy zużycia, nie czasu czyszczenia
D: mutacja=narzędzie, podmiana na szczotkowanie ręczne bez pasty (długa-pułapka) | kotwica=to realna wartość czasowa ze źródła | granica=[9.4] "bez pasty należałoby szczotkować zęby 6–8 minut" — dotyczy szczoteczki ręcznej, nie elektrycznej
E: mutacja=technika, fałszywe uproszczenie ruchu szczoteczki | kotwica=szczoteczka elektryczna faktycznie nie wymaga ruchów wymiatających | granica=[9.4] "wystarczy lekkie przyciskanie i powolne przesuwanie jej" — nadal wymaga prowadzenia po zębach, nie „kilku sekund” bez ruchu

---

ID: ZAC09-021
TEMAT: ZAC-09
TYP: T-UZUP
POZIOM: trudne

PYTANIE:
Wskaż nieprawidłowe stwierdzenie dotyczące wymagań stawianych szczoteczkom
do zębów:

A. odpowiednia długość pęczków i przestrzenie między nimi zapewniają swobodny przepływ wody i czystość szczoteczki
B. część pracująca szczoteczki dla dorosłych obejmuje podczas czyszczenia trzy przyległe do siebie zęby
C. rękojeść szczoteczki powinna być możliwie najkrótsza, aby zapewnić maksymalną precyzję ruchów
D. zakończenia włókna sztucznego powinny być zaokrąglone i polerowane
E. rękojeść powinna mieć wystarczającą długość — 15–17 cm dla dorosłych i 11–13 cm dla dzieci — aby utrzymać szczoteczkę i jednocześnie umożliwić jej obracanie

KLUCZ: c

WYJAŚNIENIE:
Wymaganie dotyczy rękojeści **wystarczająco długiej**, nie możliwie
najkrótszej — długość 15–17 cm u dorosłych i 11–13 cm u dzieci ma
zapewniać pewny uchwyt i możliwość obracania szczoteczki, a nie
maksymalną precyzję poprzez skrócenie. Pozostałe stwierdzenia — o
przestrzeniach między pęczkami, długości części pracującej oraz
zaokrąglonych, polerowanych zakończeniach włókna — są zgodne ze źródłem.

PROJEKT:
encja: wymagania konstrukcyjne wobec szczoteczek do zębów (9.4)
dowód: [9.4] "wystarczająco długą rękojeścią (15–17 cm dla dorosłych i 11–13 cm dla dzieci), aby utrzymać szczoteczkę i jednocześnie zapewnić możliwość jej obracania"
A: mutacja=brak (prawdziwe) | kotwica=zgodne ze źródłem | granica=nie dotyczy
B: mutacja=brak (prawdziwe) | kotwica=zgodne ze źródłem | granica=nie dotyczy
C: KLUCZ (fałszywe) | mutacja=kierunek, „wystarczająco długa” zamieniona na „możliwie najkrótsza” | kotwica=krótsza rękojeść intuicyjnie kojarzy się z precyzją | granica=[9.4] rękojeść ma być wystarczająco długa, nie najkrótsza
D: mutacja=brak (prawdziwe) | kotwica=zgodne ze źródłem | granica=nie dotyczy
E: mutacja=brak (prawdziwe, długa-pułapka) | kotwica=zgodne ze źródłem, pełny opis z liczbami | granica=nie dotyczy

---

ID: ZAC09-022
TEMAT: ZAC-09
TYP: T-UZUP
POZIOM: trudne

PYTANIE:
Zdrowy, młody dorosły pacjent bez cech choroby przyzębia zgłasza się po
instruktaż techniki szczotkowania zębów. Najbardziej uzasadnionym
zaleceniem jest:

A. wyłącznie metoda Fonesa, zalecana głównie dzieciom
B. metoda Stillmana lub Bassa, zarezerwowana dla recesji dziąseł
C. łączne zastosowanie metod Fonesa i roll (wymiatania)
D. metoda roll wyłącznie u dzieci 10–11-letnich, nieadekwatna dla dorosłych
E. metoda szorowania, zalecana głównie do powierzchni żujących wyrzynających się zębów trzonowych u dzieci

KLUCZ: c

WYJAŚNIENIE:
U młodzieży i dorosłych metodę szczotkowania dobiera się przede wszystkim
zależnie od stanu przyzębia, a przy **zdrowym przyzębiu** skuteczne jest
**łączne zastosowanie metod Fonesa i roll**. Sama metoda Fonesa jest
zalecana głównie dzieciom i mniej skuteczna u dorosłych stosowana
samodzielnie. Stillmana i Bassa dotyczą przypadków recesji dziąseł, których
opisany pacjent nie ma. Metoda roll bywa wprowadzana dodatkowo u dzieci
10–11-letnich, ale to nie wyklucza jej łącznego stosowania z Fonesa u
dorosłych. Metoda szorowania ma inne wskazanie — powierzchnie żujące
wyrzynających się zębów trzonowych u dzieci.

PROJEKT:
encja: dobór metody szczotkowania dla dorosłego ze zdrowym przyzębiem (9.4)
dowód: [9.4] "Dla młodzieży i osób dorosłych dobiera się metody szczotkowania przede wszystkim w zależności od stanu przyzębia. Przy zdrowym przyzębiu skuteczne jest łączne zastosowanie metod Fonesa i wymiatania (roll)."
A: mutacja=zakres, pominięcie łączenia z metodą roll | kotwica=Fonesa faktycznie wchodzi w skład zalecenia | granica=[9.4] "Zalecana dla dzieci metoda Fonesa (ruchów okrężnych) jest mniej skuteczna w przypadku osób dorosłych"
B: mutacja=wskazanie, podmiana na recesje dziąseł | kotwica=Stillmana i Bassa to realne metody z tabeli 9.1 | granica=[9.4] pacjent ma zdrowe przyzębie, nie recesje
C: KLUCZ
D: mutacja=wiek+wykluczenie, fałszywe ograniczenie roll do dzieci | kotwica=wiek 10–11 lat faktycznie pojawia się w źródle | granica=[9.4] "Metodę tę należy wprowadzać u dzieci 10–11-letnich" dodatkowo, nie wyłącznie
E: mutacja=wskazanie+wiek, podmiana na powierzchnie żujące u dzieci | kotwica=szorowanie to realna metoda ze źródła | granica=[9.4] "Powierzchnie te najlepiej można oczyścić metodą szorowania." — dotyczy wyrzynających się trzonowców u dzieci, nie dorosłych ze zdrowym przyzębiem

---

ID: ZAC09-023
TEMAT: ZAC-09
TYP: T-OCEN
POZIOM: trudne

PYTANIE:
Wskaż prawidłową ocenę zależności między twardością szczoteczki a ryzykiem
recesji dziąseł przy stosowaniu jej wraz z metodą Bassa lub szorowania:

A. szczoteczki miękkie sprzyjają recesji dziąseł przy metodzie Bassa, dlatego zaleca się szczoteczki twarde
B. szczoteczki twarde mogą sprzyjać recesji dziąseł przy tych metodach, dlatego obecnie zaleca się raczej szczoteczki średnie lub miękkie
C. twardość szczoteczki nie ma związku z ryzykiem recesji dziąseł niezależnie od stosowanej metody
D. szczoteczki twarde mogą być stosowane wyłącznie przy metodzie Bassa lub szorowania, nigdy przy metodzie roll
E. ryzyko recesji dotyczy wyłącznie szczoteczek elektrycznych, niezależnie od ich twardości

KLUCZ: b

WYJAŚNIENIE:
Szczoteczki **twarde** mogą sprzyjać recesji dziąseł, szczególnie przy
metodzie Bassa lub szorowaniu, dlatego obecnie zaleca się raczej
szczoteczki **średnie lub miękkie**. Odwrócenie kierunku (miękkie jako
ryzykowne) jest błędne, podobnie jak zaprzeczenie samemu związkowi
twardości z ryzykiem. Twarde szczoteczki nie są całkowicie wykluczone —
dopuszcza się je przy umiejętnym czyszczeniu metodą **roll**, a nie
odwrotnie, jak sugeruje teza o wyłączności dla Bassa i szorowania. Ryzyko
recesji nie jest też zjawiskiem ograniczonym do szczoteczek elektrycznych.

PROJEKT:
encja: twardość szczoteczki a ryzyko recesji dziąseł (9.4)
dowód: [9.4] "Ponieważ mogą one sprzyjać recesji dziąseł, szczególnie przy stosowaniu metody Bassa lub przy tzw. szorowaniu zębów, obecnie zaleca się raczej szczoteczki wielopęczkowe średnie lub miękkie."
A: mutacja=kierunek, odwrócenie który stopień twardości jest ryzykowny | kotwica=metoda Bassa faktycznie wiąże się z ryzykiem recesji | granica=[9.4] to twarde, nie miękkie szczoteczki sprzyjają recesji
B: KLUCZ
C: mutacja=charakter-relacji, fałszywe zaprzeczenie związku | kotwica=twardość bywa mylona z cechą neutralną | granica=[9.4] związek twardości z recesją jest opisany wprost
D: mutacja=wskazanie, odwrócenie która metoda dopuszcza twarde szczoteczki | kotwica=metoda roll faktycznie pojawia się w tym samym zdaniu źródła | granica=[9.4] "Twarde mogą być stosowane wyłącznie przy umiejętnym czyszczeniu zębów metodą roll." — nie przy Bassa/szorowaniu
E: mutacja=zakres, fałszywe ograniczenie do szczoteczek elektrycznych | kotwica=szczoteczki elektryczne pojawiają się gdzie indziej w materiale | granica=[9.4] opisane ryzyko dotyczy szczoteczek ręcznych twardych, nie elektrycznych

---

ID: ZAC09-024
TEMAT: ZAC-09
TYP: T-ZEST
POZIOM: trudne

PYTANIE:
Oceń poprawność stwierdzeń dotyczących higieny jamy ustnej:

1) Kamień nazębny zawiera przede wszystkim składniki organiczne, a apatyty stanowią jedynie domieszkę.
2) Nabyta błonka nazębna powstaje w ciągu kilku minut na czystych powierzchniach zębów, także sztucznych.
3) Guma do żucia z ksylitolem lub sorbitolem nasila próchnicotwórcze działanie płytki nazębnej.
4) Metodę Fonesa zaleca się przede wszystkim osobom dorosłym, jako skuteczniejszą niż u dzieci.
5) Skuteczność szczotkowania zależy przede wszystkim od stanu i jakości szczoteczki, częstości i sposobu szczotkowania oraz środków dodatkowych.

A. 2 i 4
B. 1, 3, 4 i 5
C. 2 i 3
D. tylko 2
E. 2 i 5

KLUCZ: e

WYJAŚNIENIE:
Prawdziwe są dwa stwierdzenia: szybkie, kilkuminutowe powstawanie błonki
nazębnej na czystych powierzchniach oraz zależność skuteczności
szczotkowania od stanu szczoteczki, sposobu jej użycia i środków
dodatkowych. Kamień nazębny zawiera przede wszystkim **sole mineralne**
(70–90%), nie organiczne. Guma z ksylitolem lub sorbitolem **hamuje**,
a nie nasila działanie próchnicotwórcze. Metoda Fonesa jest zalecana
przede wszystkim **dzieciom**, nie dorosłym, u których jest mniej
skuteczna.

PROJEKT:
encja: skład kamienia nazębnego, błonka nazębna, guma do żucia, metoda Fonesa (9.4)
dowód: [9.4] "Tworzy się w ciągu kilku minut na czystych powierzchniach zębów, także sztucznych, bez udziału bakterii."
prawda: 2, 5
fałsz: 1 — [9.4] "Kamień nazębny zawiera 70–90% soli mineralnych, głównie w postaci\napatytów."; 3 — [9.4] "Może ona dodatkowo zawierać fluor lub inne związki hamujące próchnicę, np. ksylitol lub sorbitol"; 4 — [9.4] "Zalecana dla dzieci metoda Fonesa (ruchów okrężnych) jest mniej skuteczna w przypadku osób dorosłych"
A: mutacja=podmiana pozycji 5 na 4 | kotwica=pozycja 2 jest prawdziwa | granica=pozycja 4 fałszywa wobec cytatu w wierszu fałsz
B: mutacja=dodanie pozycji 1, 3, 4 | kotwica=pozycja 5 sama w sobie jest prawdziwa | granica=pozycje 1, 3, 4 fałszywe wobec cytatów w wierszu fałsz
C: mutacja=podmiana pozycji 5 na 3 | kotwica=pozycja 2 jest prawdziwa | granica=pozycja 3 fałszywa wobec cytatu w wierszu fałsz
D: mutacja=usunięcie pozycji 5 | kotwica=pozycja 2 sama w sobie jest prawdziwa | granica=pomija dodatkową prawdziwą pozycję 5
E: KLUCZ

---

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Edit]_

Teraz Q17, Q23 (klucz najdłuższy) i Q19/Q20 (klucz zbyt krótki) i Q20 (odwołanie do źródła) i Q24 PROJEKT B.

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Bash]_

_[Claude used Edit]_

_[Claude used Bash]_

_[Claude used Edit]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Edit]_

_[Claude used Bash]_

**Claude created `zac09-t1-batch04.txt`**

```
ID: ZAC09-025
TEMAT: ZAC-09
TYP: T-OCEN
POZIOM: średnie

PYTANIE:
Zależność między znaczeniem porannego a wieczornego szczotkowania zębów,
wynikająca z rytmu ekspozycji na płytkę nazębną, przedstawia się
następująco:

A. ranne czyszczenie ma większe znaczenie dla estetyki, a wieczorne — podstawowe znaczenie profilaktyczne
B. ranne czyszczenie ma większe znaczenie profilaktyczne, a wieczorne — jedynie estetyczne
C. tylko poranne szczotkowanie jest konieczne, wieczorne można pominąć bez konsekwencji profilaktycznych
D. tylko wieczorne szczotkowanie jest konieczne, poranne ma znaczenie wyłącznie towarzyskie i nie wpływa na stan uzębienia
E. oba momenty szczotkowania mają identyczne znaczenie profilaktyczne i estetyczne, więc ich kolejność jest obojętna

KLUCZ: a

WYJAŚNIENIE:
Ranne czyszczenie zębów ma większe znaczenie **estetyczne**, natomiast
wieczorne, przed snem, ma **podstawowe znaczenie profilaktyczne** — usuwa
płytkę nagromadzoną w ciągu dnia przed wielogodzinną przerwą nocną bez
oczyszczania. Odwrócenie tych ról jest błędne, podobnie jak całkowite
pominięcie któregokolwiek z momentów albo zrównanie ich znaczenia — źródło
wyraźnie różnicuje funkcje obu szczotkowań, nie traktuje ich zamiennie.

PROJEKT:
encja: role porannego i wieczornego szczotkowania zębów (9.4)
dowód: [9.4] "Ranne czyszczenie ma większe znaczenie dla estetyki człowieka, a wieczorne, przed spaniem, ma podstawowe znaczenie profilaktyczne."
A: KLUCZ
B: mutacja=kierunek, odwrócenie ról porannego i wieczornego czyszczenia | kotwica=oba momenty faktycznie mają różne, nazwane funkcje | granica=[9.4] to poranne jest głównie estetyczne, wieczorne — profilaktyczne
C: mutacja=zakres, fałszywe pominięcie wieczornego szczotkowania | kotwica=poranne czyszczenie faktycznie ma realne znaczenie | granica=[9.4] wieczorne ma podstawowe znaczenie profilaktyczne, nie jest zbędne
D: mutacja=zakres, fałszywe pominięcie porannego szczotkowania i jego roli | kotwica=wieczorne czyszczenie faktycznie ma znaczenie profilaktyczne | granica=[9.4] poranne ma realne znaczenie estetyczne, nie „wyłącznie towarzyskie”
E: mutacja=charakter-relacji, fałszywe zrównanie obu funkcji | kotwica=oba momenty dotyczą tej samej czynności | granica=[9.4] funkcje są zróżnicowane — estetyczna i profilaktyczna, nie identyczne

---

ID: ZAC09-026
TEMAT: ZAC-09
TYP: T-ZEST
POZIOM: trudne

PYTANIE:
Oceń poprawność stwierdzeń dotyczących metod i przyborów higienicznych:

1) Metoda Fonesa polega na wykonywaniu szczoteczką ruchów obrotowo-wymiatających.
2) Guma do żucia nigdy nie zawiera fluoru ani ksylitolu.
3) Kamień poddziąsłowy jest słabiej przymocowany do zęba niż kamień naddziąsłowy.
4) Zapobieganie próchnicy zbiorowe wymaga aktywnego, systematycznego udziału mieszkańców po jego wdrożeniu.
5) Szczoteczki twarde mają średnicę włosia wynoszącą ok. 0,30 mm.

A. wszystkie wymienione
B. tylko 5
C. tylko 3
D. 1, 2 i 5
E. tylko 2

KLUCZ: b

WYJAŚNIENIE:
Prawdziwe jest tylko jedno stwierdzenie: średnica włosia szczoteczek
twardych wynosząca ok. 0,30 mm. Metoda Fonesa polega na ruchach
**okrężnych**, nie obrotowo-wymiatających — to opis metody roll. Guma do
żucia **może** zawierać fluor lub ksylitol, więc „nigdy” jest fałszem.
Kamień **poddziąsłowy** jest **mocniej**, nie słabiej, zazębiony niż
naddziąsłowy. Zapobieganie zbiorowe jest metodą **biernego** działania i
nie wymaga aktywnego udziału mieszkańców po wdrożeniu.

PROJEKT:
encja: przegląd metod i faktów z higieny jamy ustnej (9.2, 9.4)
dowód: [9.4] "Szczoteczki twarde mają średnicę włosia wynoszącą ok. 0,30 mm"
prawda: 5
fałsz: 1 — [9.4] "W metodzie ruchów okrężnych Fonesa przy lekko rozwartych łukach zębowych ustawia się szczoteczkę pod kątem 90° do powierzchni policzkowych ostatnich zębów i drobnymi ruchami okrężnymi szczotkuje się powierzchnie policzkowe zębów górnych i dolnych."; 2 — [9.4] "Może ona dodatkowo zawierać fluor lub inne związki hamujące próchnicę, np. ksylitol lub sorbitol"; 3 — [9.4] "złogi poddziąsłowe są mocniej zazębione w mikroskopijnych przestrzeniach powierzchni cementu korzeniowego"; 4 — [9.2] "W przypadku zapobiegania masowego nie jest już potem potrzebny aktywny udział mieszkańców. Jest to zatem metoda profilaktyki biernej."
A: mutacja=dodanie pozycji 1, 2, 3, 4 | kotwica=pozycja 5 sama w sobie jest prawdziwa | granica=pozycje 1–4 fałszywe wobec cytatów w wierszu fałsz
B: KLUCZ
C: mutacja=podmiana pozycji 5 na 3 | kotwica=pozycja 3 brzmi jak realny, konkretny szczegół techniczny | granica=pozycja 3 fałszywa — kierunek odwrócony, wobec cytatu w wierszu fałsz
D: mutacja=dodanie pozycji 1, 2 | kotwica=pozycja 5 zostaje, więc kombinacja brzmi wiarygodnie | granica=pozycje 1 i 2 fałszywe wobec cytatów w wierszu fałsz
E: mutacja=podmiana pozycji 5 na 2 | kotwica=pozycja 2 brzmi jak stanowcze, zapamiętywalne stwierdzenie | granica=pozycja 2 fałszywa wobec cytatu w wierszu fałsz

---

ID: ZAC09-027
TEMAT: ZAC-09
TYP: T-UZUP
POZIOM: średnie

PYTANIE:
Pacjent zgłasza się z silnym stanem zapalnym dziąseł — obrzękiem, bólem i
krwawieniem przy szczotkowaniu. Zalecanym postępowaniem higienicznym jest:

A. metoda Bassa z twardą szczoteczką, w celu dokładnego usunięcia płytki mimo krwawienia
B. łączne zastosowanie metod Fonesa i roll, jak przy zdrowym przyzębiu
C. metoda Stillmana z wykałaczką i stymulatorem dziąsłowym, jak przy niewielkich recesjach
D. metoda roll lub Bassa ze szczoteczką elektryczną pod nadzorem, jak u niepełnosprawnych ze zdrowymi dziąsłami
E. metoda roll z miękką szczoteczką oraz płukanka chlorheksydynowa 0,1 lub 0,2% przez kilka dni, wraz z hydroterapią

KLUCZ: e

WYJAŚNIENIE:
Przy **silnym stanie zapalnym dziąseł** (obrzęk, ból, krwawienie) tabela
zaleceń wskazuje metodę **roll z miękką szczoteczką**, uzupełnioną
**płukanką chlorheksydynową** 0,1 lub 0,2% przez kilka dni oraz
hydroterapią. Twarda szczoteczka i metoda Bassa mimo bólu są
przeciwwskazane w ostrym stanie zapalnym. Łączenie Fonesa i roll dotyczy
przyzębia **zdrowego**, Stillman z wykałaczką — **niewielkich recesji**, a
szczoteczka elektryczna pod nadzorem — **zdrowych dziąseł** u
niepełnosprawnych, żadne z tych rozpoznań nie pasuje do opisanego
przypadku.

PROJEKT:
encja: dobór metody higienicznej przy silnym stanie zapalnym dziąseł (tab. 9.1)
dowód: [9.4] "Silny stan zapalny dziąseł (obrzęk, ból, krwawienie) | Roll – miękka szczoteczka | Płukanka chlorheksydynowa 0,1 lub 0,2% przez kilka dni, hydroterapia"
A: mutacja=wskazanie, ignorowanie przeciwwskazania do twardej szczoteczki | kotwica=metoda Bassa jest realną metodą z tabeli | granica=[9.4] przy stanie zapalnym wskazana jest miękka szczoteczka, nie twarda
B: mutacja=wskazanie, podmiana na zdrowe przyzębie | kotwica=Fonesa i roll to realne, łączone metody z tabeli | granica=[9.4] "Przy zdrowym przyzębiu skuteczne jest łączne zastosowanie metod Fonesa i wymiatania (roll)." — inny stan niż zapalenie
C: mutacja=wskazanie, podmiana na niewielkie recesje | kotwica=Stillmana i wykałaczka to realne elementy tabeli | granica=[9.4] "Recesje dziąseł niewielkiego stopnia | Stillmana, Bassa lub łącznie | Wykałaczka, stymulator dziąsłowy, hydroterapia" — inny stan niż zapalenie
D: mutacja=wskazanie, podmiana na zdrowe dziąsła u niepełnosprawnych | kotwica=roll/Bassa i szczoteczka elektryczna to realne elementy tabeli | granica=[9.4] "Dziąsła zdrowe – Dorośli (niepełnosprawni) | Roll, Bassa (szczoteczka elektryczna) | Pomoc i nadzór ze strony rodziców, opiekunów, nitka dentystyczna" — inny stan niż zapalenie
E: KLUCZ

---

ID: ZAC09-028
TEMAT: ZAC-09
TYP: T-UZUP
POZIOM: średnie

PYTANIE:
Sposoby oczyszczania uzębienia, wymienione w kolejności przedstawionej w
opisie higieny jamy ustnej, to:

A. płukanie jamy ustnej, spożywanie pokarmów oczyszczających, szczotkowanie zębów, stosowanie dodatkowych przyborów higienicznych
B. szczotkowanie zębów, płukanie jamy ustnej, spożywanie pokarmów oczyszczających, stosowanie dodatkowych przyborów higienicznych
C. stosowanie dodatkowych przyborów higienicznych, szczotkowanie zębów, spożywanie pokarmów oczyszczających, płukanie jamy ustnej
D. spożywanie pokarmów oczyszczających, płukanie jamy ustnej, stosowanie dodatkowych przyborów higienicznych, szczotkowanie zębów
E. płukanie jamy ustnej, szczotkowanie zębów, spożywanie pokarmów oczyszczających, stosowanie dodatkowych przyborów higienicznych

KLUCZ: a

WYJAŚNIENIE:
Wymieniona kolejność to: **płukanie jamy ustnej**, spożywanie pokarmów
oczyszczających, **szczotkowanie zębów**, a na końcu stosowanie
dodatkowych przyborów higienicznych. Pozostałe opcje zawierają te same
cztery elementy, ale w przestawionej kolejności — jedna odwraca ją niemal
całkowicie, pozostałe zamieniają miejscami sąsiednie pozycje, co testuje
dokładną pamięć sekwencji, nie tylko znajomość samych elementów.

PROJEKT:
encja: kolejność sposobów oczyszczania uzębienia (9.4)
dowód: [9.4] "Sposoby oczyszczania uzębienia:"
A: KLUCZ
B: mutacja=kolejność, przesunięcie szczotkowania na pozycję pierwszą | kotwica=te same cztery elementy co w kluczu | granica=[9.4] "1) płukanie jamy ustnej," — płukanie jest pierwsze, nie szczotkowanie
C: mutacja=kolejność, pełne odwrócenie sekwencji | kotwica=te same cztery elementy co w kluczu | granica=[9.4] "4) stosowanie dodatkowych przyborów higienicznych." — przybory są ostatnie, nie pierwsze
D: mutacja=kolejność, zamiana par pozycji 1↔2 i 3↔4 | kotwica=te same cztery elementy co w kluczu | granica=[9.4] "2) spożywanie pokarmów oczyszczających, stymulujących wydzielanie śliny," — to pozycja druga, nie pierwsza
E: mutacja=kolejność, zamiana pozycji 2 i 3 | kotwica=te same cztery elementy co w kluczu | granica=[9.4] "3) szczotkowanie zębów," — szczotkowanie jest trzecie, nie drugie

---

```

_[Claude used Bash]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Bash]_

Świetnie, wszystkie 4 porcje czyste. Teraz łączę w jeden plik tury i przechodzę pełną sekwencję bramek.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Teraz ponowny audyt i weryfikacja po permutacji (krok obowiązkowy — permutacja bywa źródłem nowych cue).

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Walidacja czysta. Teraz SQL i arkusz do ślepej recenzji.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Tura 1 gotowa — 28 pytań, wszystkie bramki czyste. Przechodzę do Tury 2.

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `zac09-t2-batch01.txt`**

```
ID: ZAC09-029
TEMAT: ZAC-09
TYP: T-OCEN
POZIOM: trudne

PYTANIE:
Wybór wskaźnika higieny jamy ustnej stosowanego rutynowo podczas kontrolnych
wizyt pacjenta wynika przede wszystkim z zależności między:

A. czasochłonnością pomiaru a dokładnością uzyskanego wyniku, przez co im dokładniejszy wskaźnik, tym rzadziej można go stosować w praktyce
B. czasochłonnością badania a możliwością jego rutynowego wykorzystania w codziennej praktyce stomatologicznej
C. liczbą ocenianych powierzchni zęba a stopniem zabarwienia płytki nazębnej po zastosowaniu roztworu wybarwiającego
D. rodzajem zastosowanego przyboru higienicznego a skutecznością usuwania kamienia poddziąsłowego
E. wiekiem pacjenta a stężeniem fluorku zawartego w zalecanej mu paście do zębów

KLUCZ: b

WYJAŚNIENIE:
Wskaźniki **OHI** i **Pl.I** są dokładne, ale zbyt **czasochłonne** na potrzeby
codziennej kontroli, dlatego w rutynowej praktyce częściej stosuje się
prostszy i szybszy wskaźnik **API**. Zależność ta dotyczy więc kompromisu
między precyzją pomiaru a możliwością jego powtarzania przy każdej wizycie,
a nie liczby ocenianych powierzchni, rodzaju przyboru higienicznego czy wieku
pacjenta. Te ostatnie czynniki wpływają na dobór metody szczotkowania lub
stężenia past, nie zaś na wybór samego narzędzia kontrolnego służącego do
oceny higieny.

PROJEKT:
encja: wybór wskaźnika higieny jamy ustnej — dokładność a praktyczność (OHI/Pl.I vs API)
dowód: [9.4] "są dokładne, ale zbyt czasochłonne, aby mogły być stosowane na potrzeby codziennej praktyki"
A: mutacja=kierunek, odwrócona zależność dokładność↔częstość | kotwica=oba wskaźniki (OHI, Pl.I) są rzeczywiście dokładne | granica=[9.4] "Tu najlepiej nadaje się aproksymalny wskaźnik płytki nazębnej (API)"
B: KLUCZ
C: mutacja=kryterium, podmiana na liczbę powierzchni i wybarwianie | kotwica=wybarwianie i liczba powierzchni to realne elementy opisu wskaźników | granica=[9.4] "Bardzo pomocne jest wybarwianie nalotów, które wykonuje się powtórnie podczas badania kontrolnego"
D: mutacja=kryterium, podmiana na przybór higieniczny i kamień poddziąsłowy | kotwica=przybory higieniczne i kamień poddziąsłowy są realnymi elementami rozdziału | granica=[9.4] "Do kontroli skuteczności zabiegów higienicznych służą przede wszystkim: wskaźniki higieny jamy ustnej, roztwory wybarwiające, niektóre aparaty pomocnicze"
E: mutacja=kryterium, podmiana na wiek i stężenie fluorku w paście | kotwica=stężenie fluorku w paście jest realnym elementem rozdziału | granica=[9.4] "pasty dla młodzieży i osób dorosłych o zwartości F– od 0,1 do 0,15%"

---

ID: ZAC09-030
TEMAT: ZAC-09
TYP: T-ZEST
POZIOM: trudne

PYTANIE:
Oceń poprawność stwierdzeń dotyczących wskaźnika higieny jamy ustnej (OHI)
według Greena i Vermilliona:

1) Wskaźnik OHI stanowi sumę wskaźnika osadu (DI) i wskaźnika kamienia (CI).
2) Wartości cząstkowe wskaźnika mieszczą się w zakresie od 0 do 3, a łączna wartość wskaźnika higieny — od 0 do 6.
3) Ocena w uproszczonej wersji OHI-S obejmuje, oprócz powierzchni policzkowych, językowych i wargowych, także powierzchnie styczne badanych zębów.
4) W górnych zębach trzonowych ocenie podlegają powierzchnie policzkowe, w dolnych — językowe, a w siekaczach — powierzchnie wargowe.
5) Wynikiem badania wskaźnikiem OHI jest pojedyncza wartość uzyskana z przestrzeni między dwoma sąsiadującymi zębami.

A. 1, 4 i 5
B. 2, 4 i 5
C. 2 i 5
D. 1, 2, 3 i 4
E. 1, 2 i 4

KLUCZ: e

WYJAŚNIENIE:
Wskaźnik **OHI** według Greena i Vermilliona jest rzeczywiście sumą
wskaźnika osadu (**DI**) i wskaźnika kamienia (**CI**), a jego wartości
cząstkowe mieszczą się w przedziale 0–3, dając łączny wynik 0–6. Ocena
obejmuje ustalone powierzchnie sześciu zębów — policzkowe w górnych
trzonowcach, językowe w dolnych trzonowcach i wargowe w siekaczach — ale
**bez powierzchni stycznych**, które uwzględnia dopiero wskaźnik płytki
Pl.I. Pojedyncza wartość liczona z przestrzeni między dwoma zębami to z
kolei cecha zupełnie innego narzędzia — aproksymalnego wskaźnika API, a nie
OHI.

PROJEKT:
encja: wskaźnik OHI wg Greena i Vermilliona — budowa i zakres oceny
dowód: [9.4] "Jest sumą wskaźnika osadu (debris index – DI) i wskaźnika kamienia (calculus index – CI)."
prawda: 1, 2, 4
fałsz: 3 — [9.4] "Bada się kilka powierzchni jednego zęba, bez powierzchni stycznych (OHI) lub z powierzchniami stycznymi (Pl.I)."; 5 — [9.4] "Uzyskuje się jedną wartość z przestrzeni między dwoma zębami."
A: mutacja=podmiana pozycji 2 na 5 | kotwica=pozycja 2 (zakres wartości 0–6) jest prawdziwa, więc łatwo ją pomylić z fałszywą piątką | granica=[9.4] "Uzyskuje się jedną wartość z przestrzeni między dwoma zębami." — to opis API, nie OHI
B: mutacja=podmiana pozycji 1 na 5 | kotwica=pozycja 1 (suma DI i CI) jest prawdziwa, co uwiarygadnia całą kombinację | granica=[9.4] "Uzyskuje się jedną wartość z przestrzeni między dwoma zębami." — to cecha API, nie OHI
C: mutacja=podmiana pozycji 1, 4 na 5 | kotwica=obie usunięte pozycje (1 i 4) opisują realne cechy OHI, więc ich brak łatwo przeoczyć | granica=pomija dwie prawdziwe pozycje (1 i 4) i dodaje fałszywą piątkę opisującą API
D: mutacja=dodanie pozycji 3 | kotwica=pozycje 1, 2, 4 są prawdziwe, więc kombinacja z dodaną trójką brzmi wiarygodnie | granica=[9.4] "Bada się kilka powierzchni jednego zęba, bez powierzchni stycznych (OHI) lub z powierzchniami stycznymi (Pl.I)." — powierzchnie styczne dotyczą Pl.I, nie OHI
E: KLUCZ
długości opcji: [2, 3, 3, 3, 4]

---

ID: ZAC09-031
TEMAT: ZAC-09
TYP: T-ZEST
POZIOM: trudne

PYTANIE:
Oceń poprawność stwierdzeń dotyczących wskaźnika płytki bakteryjnej (Pl.I)
według Silness i Löe:

1) Pl.I ocenia grubość płytki bakteryjnej w okolicy szyjki zęba na czterech powierzchniach: policzkowej lub wargowej, językowej, przyśrodkowej i odśrodkowej.
2) Wartość 0 w skali Pl.I oznacza brak płytki bakteryjnej.
3) Wartość 1 oznacza cienką warstwę płytki wykrywalną zgłębnikiem, ale niewidoczną gołym okiem.
4) Wartości uzyskane ze wszystkich powierzchni zęba sumuje się i dzieli przez sześć.
5) Wskaźnik Pl.I ocenia wyłącznie obecność płytki w przestrzeniach międzyzębowych.

A. 1, 2 i 3
B. 2, 3 i 4
C. 1 i 4
D. tylko 3
E. 1, 3 i 5

KLUCZ: a

WYJAŚNIENIE:
Wskaźnik **Pl.I** według Silness i Löe rzeczywiście ocenia grubość płytki
bakteryjnej przy szyjce zęba na czterech powierzchniach — wargowej lub
policzkowej, językowej, przyśrodkowej i odśrodkowej — przyznając 0 punktów
przy braku płytki i 1 punkt, gdy cienka warstwa jest wykrywalna tylko
zgłębnikiem. Uzyskane wartości sumuje się i dzieli przez **cztery**, a nie
przez sześć, co odróżnia go od wskaźnika OHI liczonego z sześciu zębów.
Ocena wyłącznie przestrzeni międzyzębowych to z kolei cecha innego
narzędzia — wskaźnika API.

PROJEKT:
encja: wskaźnik Pl.I wg Silness i Löe — kryteria oceny i sposób obliczania
dowód: [9.4] "Służy do oceny grubości płytki bakteryjnej umiejscowionej w okolicy szyjki zęba na 4 powierzchniach zęba (policzkowej lub wargowej, językowej, przyśrodkowej oraz odśrodkowej)."
prawda: 1, 2, 3
fałsz: 4 — [9.4] "Wartości uzyskane ze wszystkich powierzchni zęba sumuje się i dzieli przez 4."; 5 — [9.4] "Bada się tylko przestrzenie międzyzębowe."
A: KLUCZ
B: mutacja=podmiana pozycji 1 na 4 | kotwica=pozycje 2 i 3 (kryteria 0 i 1) są prawdziwe | granica=[9.4] "sumuje się i dzieli przez 4" — nie przez sześć
C: mutacja=podmiana pozycji 2, 3 na 4 | kotwica=pozycje 2 i 3 opisują realne kryteria skali | granica=usuwa dwa prawdziwe kryteria (0 i 1) i dodaje fałszywy dzielnik „sześć"
D: mutacja=usunięcie pozycji 1, 2 | kotwica=pozycja 3 sama w sobie jest prawdziwa | granica=pomija dwie dodatkowe prawdziwe pozycje (1 i 2)
E: mutacja=podmiana pozycji 2 na 5 | kotwica=pozycje 1 i 3 są prawdziwe | granica=[9.4] "Bada się tylko przestrzenie międzyzębowe." — to opis API, nie Pl.I
długości opcji: [1, 2, 3, 3, 3]

---

ID: ZAC09-032
TEMAT: ZAC-09
TYP: T-ZEST
POZIOM: bardzo trudne

PYTANIE:
Oceń poprawność stwierdzeń dotyczących aproksymalnego wskaźnika płytki
nazębnej (API) według Langego:

1) Wskaźnik API polega na rejestrowaniu obecności płytki nazębnej w przestrzeniach międzyzębowych.
2) Wartości wskaźnika API mieszczące się w przedziale 100–70% świadczą o właściwej higienie jamy ustnej.
3) Wartości wskaźnika API poniżej 25% wymagają poprawy poziomu higieny jamy ustnej pacjenta.
4) Skuteczną higienę jamy ustnej uznaje się za osiągniętą przy wartości wskaźnika API powyżej 35%.
5) Praktyczna modyfikacja pomiaru wskaźnika API wymaga zbadania 10–12 przestrzeni międzyzębowych, koniecznie między zębami trzonowymi.

A. tylko 2
B. 1 i 5
C. 4 i 5
D. 3 i 5
E. 1, 3 i 5

KLUCZ: b

WYJAŚNIENIE:
Wskaźnik **API** rzeczywiście polega na rejestrowaniu samej **obecności**
płytki nazębnej w przestrzeniach międzyzębowych, a jego praktyczna,
zmodyfikowana wersja wymaga zbadania **10–12** takich przestrzeni,
koniecznie między zębami trzonowymi. Wartości 100–70% świadczą o
niewłaściwej higienie, nie o właściwej, a wynik poniżej 25% oznacza higienę
optymalną i nie wymaga poprawy — poprawy wymaga dopiero zakres 70–40%.
Granicą skutecznej higieny jest wynik **poniżej 35%**, a nie powyżej tej
wartości.

PROJEKT:
encja: wskaźnik API wg Langego — konstrukcja pomiaru i progi interpretacyjne
dowód: [9.4] "Polega on na rejestrowaniu obecności płytki nazębnej w przestrzeniach międzyzębowych"
prawda: 1, 5
fałsz: 2 — [9.4] "wskazują na niewłaściwą higienę jamy ustnej"; 3 — [9.4] "a wartości wynoszące < 25% na higienę optymalną"; 4 — [9.4] "Za skuteczną higienę jamy ustnej uważa się osiągnięcie wskaźnika API poniżej 35%."
A: mutacja=podmiana pozycji 1, 5 na 2 | kotwica=samo rejestrowanie obecności płytki brzmi znajomo | granica=usuwa obie prawdziwe pozycje i wstawia fałszywy próg „100–70%"
B: KLUCZ
C: mutacja=podmiana pozycji 1 na 4 | kotwica=pozycja 5 (10–12 przestrzeni) jest prawdziwa | granica=[9.4] "Za skuteczną higienę jamy ustnej uważa się osiągnięcie wskaźnika API poniżej 35%." — nie powyżej
D: mutacja=podmiana pozycji 1 na 3 | kotwica=pozycja 5 jest prawdziwa | granica=[9.4] "a wartości wynoszące < 25% na higienę optymalną" — niski wynik nie wymaga poprawy
E: mutacja=dodanie pozycji 3 | kotwica=pozycje 1 i 5 są prawdziwe, więc dodana trójka brzmi wiarygodnie | granica=[9.4] "a wartości wynoszące < 25% na higienę optymalną" — pozycja 3 fałszywa
długości opcji: [1, 2, 2, 2, 3]

---

ID: ZAC09-033
TEMAT: ZAC-09
TYP: T-UZUP
POZIOM: bardzo trudne

PYTANIE:
Pacjentka po wykonaniu mostu protetycznego zgłasza trudności w oczyszczeniu
dodziąsłowej powierzchni przęsła mostu, a dodatkowo ma bardzo wąskie
przestrzenie międzyzębowe, w których nie mieści się żadna szczoteczka
międzyzębowa. Najbardziej odpowiednim przyborem higienicznym w tej sytuacji
będzie:

A. nitka Super Floss, czyli nitka z miękką gąbeczką czyszczącą, szczególnie przydatna do oczyszczania dodziąsłowej powierzchni przęseł mostu
B. szczoteczka międzyzębowa jednopęczkowa, zalecana do oczyszczania niedostępnych miejsc pod przęsłami mostów i w okolicy nieprawidłowo ustawionych zębów
C. szczoteczka międzyzębowa „buteleczkowa", szczególnie skuteczna w przypadku bardzo szerokich przestrzeni międzyzębowych
D. zwykła wykałaczka o trójkątnym przekroju, stosowana ostrożnie w miejscach, gdzie brodawki dziąsłowe nie wypełniają przestrzeni międzyzębowych
E. zwykła nitka dentystyczna, bez gąbeczki czyszczącej, przesuwana ostrożnie w kierunku pionowym, a nie poziomym, aby nie uszkodzić przyczepu nabłonkowego ani łącznotkankowego brodawek międzyzębowych

KLUCZ: a

WYJAŚNIENIE:
Do oczyszczenia **dodziąsłowej powierzchni przęsła mostu** przy jednocześnie
bardzo wąskich przestrzeniach międzyzębowych najlepiej nadaje się **Super
Floss** — odmiana nitki z miękką gąbeczką czyszczącą stworzona właśnie do
tego zadania. Szczoteczki międzyzębowe, „buteleczkowa" i jednopęczkowa, w
tym wypadku odpadają, bo obie wymagają choćby minimalnej przestrzeni między
zębami, której tu brakuje. Wykałaczka nie rozwiązuje problemu powierzchni
pod przęsłem, a zwykła nitka bez gąbeczki, mimo prawidłowo opisanej techniki
pionowego przesuwania, nie ma właściwości czyszczących potrzebnych właśnie
pod mostem.

PROJEKT:
encja: dobór przyboru higienicznego przy moście protetycznym i wąskich przestrzeniach międzyzębowych
dowód: [9.4] "Szczególną odmianą nitki zębowej jest Super Floss, czyli nitka z miękką gąbeczką czyszczącą, która jest szczególnie przydatna do oczyszczania dodziąsłowej powierzchni przęseł mostu"
A: KLUCZ
B: mutacja=przybór, podmiana nitki Super Floss na szczoteczkę jednopęczkową | kotwica=jednopęczkowa faktycznie służy miejscom pod przęsłami mostów | granica=w zadaniu przestrzenie międzyzębowe są zbyt wąskie na jakąkolwiek szczoteczkę
C: mutacja=przybór, podmiana na szczoteczkę „buteleczkową" | kotwica=buteleczkowa to realny przybór ze źródła | granica=[9.4] "Szczoteczki „buteleczkowe" są szczególnie skuteczne w przypadku szerokich przestrzeni międzyzębowych" — w zadaniu przestrzenie są wąskie, nie szerokie
D: mutacja=przybór, podmiana na wykałaczkę | kotwica=wykałaczka to realny przybór higieniczny | granica=[9.4] "Nie można zalecać używania ich w miejscach, w których brodawki dziąsłowe wypełniają przestrzenie międzyzębowe" — wykałaczka nie rozwiązuje problemu oczyszczenia przęsła mostu
E: mutacja=przybór, podmiana Super Floss na zwykłą nitkę bez gąbeczki, z poprawnym opisem techniki jako przynętą | kotwica=technika pionowego przesuwania nitki jest prawdziwa | granica=[9.4] "Super Floss... szczególnie przydatna do oczyszczania dodziąsłowej powierzchni przęseł mostu" — zwykła nitka bez gąbeczki nie ma tej właściwości

---

ID: ZAC09-034
TEMAT: ZAC-09
TYP: T-UZUP
POZIOM: trudne

PYTANIE:
Nieprawidłowym stwierdzeniem dotyczącym kolonizacji bakteryjnej powierzchni
grzbietowej języka jest to, że:

A. do pojedynczej komórki nabłonkowej na grzbiecie języka może przyczepić się ok. 100 bakterii
B. do jednej komórki nabłonka w innych rejonach jamy ustnej przyczepia się jedynie ok. 25 bakterii
C. nieregularna budowa morfologiczna grzbietu języka, z licznymi szczelinami i kryptami, chroni bakterie przed wymywaniem przez ślinę
D. do jednej komórki nabłonka w innych rejonach jamy ustnej przyczepia się średnio ok. 50 bakterii
E. niskie stężenie tlenu na grzbiecie języka sprzyja rozwojowi bakterii beztlenowych

KLUCZ: d

WYJAŚNIENIE:
Do pojedynczej komórki nabłonkowej grzbietu języka przyczepia się
rzeczywiście ok. **100 bakterii**, natomiast do komórki nabłonka w innych
rejonach jamy ustnej — tylko ok. **25 bakterii**, a nie 50. Ta różnica
wynika z nieregularnej budowy grzbietu języka, pełnej szczelin, krypt i
brodawek, które chronią drobnoustroje przed wymywaniem przez ślinę. Niskie
stężenie tlenu w tych zagłębieniach dodatkowo sprzyja rozwojowi bakterii
beztlenowych, co razem tłumaczy wyjątkowo wysoką kolonizację bakteryjną tej
powierzchni.

PROJEKT:
encja: kolonizacja bakteryjna grzbietu języka i jej podłoże anatomiczne
dowód: [9.4] "Do pojedynczej komórki nabłonkowej na grzbiecie języka może przyczepić się ok. 100 bakterii, podczas gdy do jednej komórki nabłonka w innych rejonach jamy ustnej przyczepia się tylko ok. 25 bakterii."
A: mutacja=brak (prawdziwe) | kotwica=zgodne ze źródłem | granica=nie dotyczy
B: mutacja=brak (prawdziwe) | kotwica=zgodne ze źródłem | granica=nie dotyczy
C: mutacja=brak (prawdziwe) | kotwica=zgodne ze źródłem | granica=nie dotyczy
D: KLUCZ (fałszywe) | mutacja=wartość liczbowa, podmiana „25” na bliski sąsiad numeryczny „50” | kotwica=obie wartości dotyczą tej samej kolonizacji bakteryjnej nabłonka poza grzbietem języka | granica=[9.4] "do jednej komórki nabłonka w innych rejonach jamy ustnej przyczepia się tylko ok. 25 bakterii"
E: mutacja=brak (prawdziwe) | kotwica=zgodne ze źródłem | granica=nie dotyczy

---

ID: ZAC09-035
TEMAT: ZAC-09
TYP: T-ZEST
POZIOM: trudne

PYTANIE:
Oceń poprawność stwierdzeń dotyczących zasad dietetycznych w profilaktyce
próchnicy:

1) Ze względu na dużą podaż słodyczy i słodkich napojów na rynku celowe jest szerokie informowanie pacjentów o ich szkodliwości wraz z promocją sposobów zmniejszania niekorzystnego wpływu.
2) Skutecznym sposobem ograniczenia szkodliwego wpływu słodyczy jest upowszechnienie skandynawskiego modelu „słodkich sobót" dla dzieci i młodzieży zamiast codziennego ich spożywania.
3) Spożywanie słodyczy i słodkich napojów między posiłkami jest zalecane, o ile bezpośrednio po nich umyje się zęby.
4) W jadłospisie powinny przeważać pokarmy twarde, ziarniste, nawet włókniste, w tym świeże owoce i warzywa.
5) Żucie gumy, najlepiej z ksylitolem, sorbitolem lub fluorkiem, przez 10–20 minut po posiłku jest skutecznym sposobem zapobiegania próchnicy.

A. 1, 2, 3 i 4
B. 2, 3, 4 i 5
C. 1 i 3
D. 1, 2, 4 i 5
E. wszystkie wymienione

KLUCZ: d

WYJAŚNIENIE:
Zasady dietetyczne profilaktyki próchnicy obejmują rzeczywiście szerokie
**informowanie** pacjentów o szkodliwości słodyczy z promocją sposobów
zmniejszania tego wpływu oraz upowszechnianie skandynawskiego modelu
**„słodkich sobót"** zamiast codziennego spożywania. Prawdziwe jest też
zalecenie przewagi pokarmów **twardych, ziarnistych i włóknistych** w
jadłospisie oraz żucia gumy z ksylitolem przez **10–20 minut** po posiłku.
Fałszywe jest natomiast spożywanie słodyczy między posiłkami nawet pod
warunkiem mycia zębów — to przyzwyczajenie źródło określa jako szkodliwe i
zaleca jego zwalczanie, ograniczając słodycze najwyżej do deseru po głównym
posiłku.

PROJEKT:
encja: zasady dietetyczne w profilaktyce próchnicy
dowód: [9.4] "celowe jest szerokie informowanie, także przez pracowników służby zdrowia, o ich szkodliwości, z jednoczesną promocją sposobów zmniejszających ich niekorzystny wpływ"
prawda: 1, 2, 4, 5
fałsz: 3 — [9.4] "Celowe jest zwalczanie bardzo szkodliwego przyzwyczajenia spożywania słodyczy i słodkich napojów między posiłkami"
A: mutacja=podmiana pozycji 5 na 3 | kotwica=pozycje 1, 2, 4 są prawdziwe | granica=[9.4] "Celowe jest zwalczanie bardzo szkodliwego przyzwyczajenia spożywania słodyczy i słodkich napojów między posiłkami" — pozycja 3 fałszywa
B: mutacja=podmiana pozycji 1 na 3 | kotwica=pozycje 2, 4, 5 są prawdziwe | granica=spożywanie słodyczy między posiłkami nie jest zalecane nawet przy myciu zębów
C: mutacja=podmiana pozycji 2, 4, 5 na 3 | kotwica=pozycja 1 sama w sobie jest prawdziwa | granica=usuwa trzy prawdziwe pozycje i dodaje fałszywą trójkę
D: KLUCZ
E: mutacja=dodanie pozycji 3 | kotwica=pozycje 1, 2, 4, 5 są prawdziwe, więc dodanie trójki jako „wszystkie” brzmi kusząco | granica=pozycja 3 pozostaje fałszywa mimo prawdziwości pozostałych czterech
długości opcji: [2, 4, 4, 4, 5]

```

Teraz audyt i weryfikacja pierwszej porcji.

_[Claude used Bash]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Batch01 czysty (poza pozycją-1 pattern, który rozwiąże się po dołączeniu pozostałych T-ZEST). Lecę dalej z batch02 (pytania 036-042, wiersze 8-14 planu).

_[Claude used Bash]_

**Claude created `zac09-t2-batch02.txt`**

```
ID: ZAC09-036
TEMAT: ZAC-09
TYP: T-ZEST
POZIOM: bardzo trudne

PYTANIE:
Oceń poprawność stwierdzeń dotyczących mechanizmów profilaktycznego
działania fluoru:

1) Fluor bezpośrednio niszczy błonę komórkową bakterii próchnicotwórczych na drodze litycznej, zabijając je natychmiast po kontakcie.
2) Drobne uszkodzenia szkliwa mogą przy dostarczeniu fluorków z zewnątrz ulec powtórnej mineralizacji.
3) Enzym enolaza, odgrywający ważną rolę w przemianie węglowodanów, jest hamowany przez fluor.
4) Fluor utrudnia transport glukozy przez błonę komórkową bakterii kwasotwórczych.
5) Jony fluoru, wykazujące silne powinowactwo do wapnia, reagują z hydroksyapatytami szkliwa, wchodząc w miejsce jonów wodorotlenowych.

A. 2, 3, 4 i 5
B. 1, 2, 4 i 5
C. 2 i 3
D. 1, 2, 3 i 4
E. tylko 3

KLUCZ: a

WYJAŚNIENIE:
Wśród mechanizmów profilaktycznego działania fluoru rzeczywiście opisuje
się remineralizację drobnych uszkodzeń szkliwa, hamowanie enzymu
**enolazy** uczestniczącego w przemianie węglowodanów, utrudnianie
transportu glukozy przez błonę komórkową bakterii kwasotwórczych oraz
tworzenie **fluoroapatytu** w miejsce jonów wodorotlenowych szkliwa.
Bezpośrednie, lityczne niszczenie błony komórkowej bakterii nie jest wśród
tych mechanizmów wymieniane — fluor działa raczej pośrednio, ograniczając
aktywność enzymatyczną i transport substratów niezbędnych do wytwarzania
kwasów. Prawdopodobne jest przy tym współdziałanie wszystkich czterech
rzeczywistych mechanizmów jednocześnie.

PROJEKT:
encja: mechanizmy profilaktycznego działania fluoru
dowód: [9.5] "Jony fluoru, posiadając silne powinowactwo do wapnia, reagują z hydroksyapatytami szkliwa, wchodząc w miejsce jonów wodorotlenowych"
prawda: 2, 3, 4, 5
fałsz: 1 — [9.5] "Enzym enolaza, który odgrywa ważną rolę w przemianie węglowodanów, jest hamowany przez fluor"
A: KLUCZ
B: mutacja=podmiana pozycji 3 na 1 | kotwica=pozycje 2, 4, 5 są prawdziwe | granica=[9.5] "Enzym enolaza... jest hamowany przez fluor" — to mechanizm enzymatyczny, nie lityczny
C: mutacja=usunięcie pozycji 4, 5 | kotwica=pozycja 3 sama w sobie jest prawdziwa | granica=pomija dwie dodatkowe prawdziwe pozycje
D: mutacja=podmiana pozycji 5 na 1 | kotwica=pozycje 2, 3, 4 są prawdziwe | granica=[9.5] "Jony fluoru, posiadając silne powinowactwo do wapnia, reagują z hydroksyapatytami szkliwa" — to mechanizm tworzenia fluoroapatytu, nie liza bakterii
E: mutacja=usunięcie pozycji 2, 4, 5 | kotwica=pozycja 3 sama w sobie jest prawdziwa | granica=pomija trzy dodatkowe prawdziwe pozycje
długości opcji: [1, 2, 4, 4, 4]

---

ID: ZAC09-037
TEMAT: ZAC-09
TYP: T-OCEN
POZIOM: trudne

PYTANIE:
Który z poniższych opisów poprawnie oddaje zależność między kierunkiem
przesuwania nitki dentystycznej w przestrzeni międzyzębowej a ryzykiem
uszkodzenia przyczepu nabłonkowego dziąsła?

A. przesuwanie nitki w kierunku pionowym, a nie poziomym, chroni przyczep nabłonkowy i łącznotkankowy przed przecięciem
B. przesuwanie nitki w kierunku poziomym, a nie pionowym, chroni przyczep nabłonkowy i łącznotkankowy przed przecięciem
C. kierunek przesuwania nitki nie ma znaczenia dla stanu przyczepu nabłonkowego, liczy się jedynie częstotliwość zabiegu
D. przesuwanie nitki w dowolnym kierunku jest bezpieczne, o ile pacjent stosuje nitki z dodatkiem fluoru lub chlorheksydyny
E. przesuwanie nitki w kierunku pionowym jest zalecane wyłącznie u pacjentów z brodawkami dziąsłowymi całkowicie wypełniającymi przestrzenie międzyzębowe, natomiast przy zanikniętych brodawkach kierunek przesuwania nitki nie ma już żadnego znaczenia dla ryzyka uszkodzenia tkanek przyzębia

KLUCZ: a

WYJAŚNIENIE:
Nitkę dentystyczną należy przesuwać między zębami w kierunku **pionowym**,
a nie poziomym, by nie przeciąć przyczepu nabłonkowego, a nawet
łącznotkankowego. Kierunek ruchu ma więc bezpośrednie znaczenie kliniczne,
niezależnie od częstotliwości zabiegu czy dodatku fluoru lub chlorheksydyny
do samej nitki. Zasada ta obowiązuje zarówno przy zachowanych, jak i przy
zanikniętych brodawkach międzyzębowych, więc ograniczanie jej wyłącznie do
jednego z tych stanów jest nieuprawnione.

PROJEKT:
encja: technika przesuwania nitki dentystycznej a ryzyko uszkodzenia przyczepu nabłonkowego
dowód: [9.4] "zwrócić uwagę pacjentom na konieczność przesuwania nitki między zębami w kierunku pionowym, a nie poziomym, aby nie uszkodzić (przeciąć) przyczepu nabłonkowego, a nawet łącznotkankowego"
A: KLUCZ
B: mutacja=kierunek, odwrócenie pionowy↔poziomy | kotwica=oba kierunki brzmią jak realna alternatywa techniki | granica=[9.4] "w kierunku pionowym, a nie poziomym"
C: mutacja=czynnik, podmiana kierunku na częstotliwość zabiegu | kotwica=częstotliwość rzeczywiście wpływa na skuteczność higieny | granica=[9.4] "w kierunku pionowym, a nie poziomym, aby nie uszkodzić (przeciąć) przyczepu nabłonkowego"
D: mutacja=czynnik, podmiana kierunku na dodatek fluoru/chlorheksydyny do nitki | kotwica=nitki z fluorem lub chlorheksydyną są realnym produktem opisanym w materiale | granica=[9.4] "zwrócić uwagę pacjentom na konieczność przesuwania nitki... w kierunku pionowym"
E: mutacja=warunek, dodane fałszywe ograniczenie zasady do stanu brodawek dziąsłowych | kotwica=stan brodawek dziąsłowych faktycznie wpływa na dobór wykałaczek | granica=[9.4] "Nitka może być stosowana niezależnie od stanu brodawek międzyzębowych"

---

ID: ZAC09-038
TEMAT: ZAC-09
TYP: T-OCEN
POZIOM: bardzo trudne

PYTANIE:
Który z poniższych opisów poprawnie różnicuje wskaźnik płytki nazębnej
(Pl.I) od aproksymalnego wskaźnika płytki nazębnej (API)?

A. Pl.I i API to dwie nazwy tego samego wskaźnika higieny, stosowane zamiennie w zależności od kraju badania
B. Pl.I rejestruje jedynie obecność lub brak płytki w przestrzeniach międzyzębowych, natomiast API ocenia grubość płytki w skali czterostopniowej
C. Pl.I ocenia grubość płytki na czterech powierzchniach każdego zęba w skali od zera do trzech, natomiast API rejestruje jedynie obecność lub brak płytki w przestrzeniach międzyzębowych
D. Pl.I i API różnią się wyłącznie liczbą badanych zębów, przy identycznej metodzie oceny samej płytki nazębnej
E. Pl.I i API są w istocie dwiema wersjami tego samego pomiaru — pierwsza przeznaczona do badań naukowych o wysokiej precyzji, druga do szybkiego przesiewowego stosowania w codziennej praktyce klinicznej, przy czym obie opierają się na identycznej trzystopniowej skali nasilenia płytki nazębnej

KLUCZ: c

WYJAŚNIENIE:
Wskaźnik **Pl.I** ocenia grubość płytki bakteryjnej na czterech
powierzchniach każdego zęba w skali od zera do trzech punktów, natomiast
**API** rejestruje jedynie obecność lub brak płytki w przestrzeniach
międzyzębowych, bez stopniowania jej ilości. To dwa odrębne narzędzia
pomiarowe, różniące się zarówno miejscem oceny, jak i skalą wyniku, a nie
warianty tego samego pomiaru pod inną nazwą czy w innym kraju. Przypisywanie
cech jednego wskaźnika drugiemu, na przykład binarnej oceny obecności
płytki wskaźnikowi Pl.I, prowadzi do błędnej interpretacji obu narzędzi.

PROJEKT:
encja: różnicowanie wskaźnika Pl.I od wskaźnika API
dowód: [9.4] "Ocenia się tylko obecność płytki (+) lub jej nieobecność (–)."
A: mutacja=charakter-relacji, fałszywa tożsamość dwóch odrębnych wskaźników | kotwica=oba wskaźniki dotyczą płytki nazębnej, co ułatwia pomylenie ich za synonimy | granica=[9.4] "Służy do oceny grubości płytki bakteryjnej umiejscowionej w okolicy szyjki zęba na 4 powierzchniach zęba" — to opis Pl.I, odrębny od API
B: mutacja=kierunek, odwrócone przypisanie cech między wskaźnikami | kotwica=obie cechy (ocena obecności, ocena grubości) są realne, tylko przypisane złemu wskaźnikowi | granica=[9.4] "Służy do oceny grubości płytki bakteryjnej... na 4 powierzchniach zęba" — to opis Pl.I, nie API
C: KLUCZ
D: mutacja=kryterium różnicujące, podmiana na liczbę badanych zębów | kotwica=liczba badanych zębów rzeczywiście bywa różna między wskaźnikami | granica=[9.4] "Ocenia się tylko obecność płytki (+) lub jej nieobecność (–)." — różnica dotyczy metody oceny, nie tylko liczby zębów
E: mutacja=charakter-relacji, fałszywa tożsamość z rozbudowanym pozornym uzasadnieniem | kotwica=rozróżnienie na badania naukowe i praktykę kliniczną brzmi wiarygodnie | granica=[9.4] "Ocenia się tylko obecność płytki (+) lub jej nieobecność (–)." — API nie ma skali trzystopniowej, tylko dwustopniową

---

ID: ZAC09-039
TEMAT: ZAC-09
TYP: T-UZUP
POZIOM: trudne

PYTANIE:
Prawidłowa kolejność interpretacji wartości wskaźnika API, od higieny
najgorszej do najlepszej, to:

A. 100–70% (niewłaściwa) → 70–40% (przeciętna) → 39–25% (w miarę dobra) → poniżej 25% (optymalna)
B. 70–40% (przeciętna) → 100–70% (niewłaściwa) → poniżej 25% (optymalna) → 39–25% (w miarę dobra)
C. poniżej 25% (optymalna) → 39–25% (w miarę dobra) → 70–40% (przeciętna) → 100–70% (niewłaściwa)
D. 39–25% (w miarę dobra) → 100–70% (niewłaściwa) → poniżej 25% (optymalna) → 70–40% (przeciętna)
E. 100–70% (niewłaściwa) → 39–25% (w miarę dobra) → 70–40% (przeciętna) → poniżej 25% (optymalna)

KLUCZ: a

WYJAŚNIENIE:
Skala interpretacji wskaźnika API biegnie od wartości **100–70%**,
oznaczającej niewłaściwą higienę, przez **70–40%** — higienę przeciętną,
wymagającą poprawy — i **39–25%**, czyli higienę w miarę dobrą, aż do
wartości **poniżej 25%**, świadczącej o higienie optymalnej. Każda zamiana
kolejności tych czterech przedziałów, na przykład wstawienie skrajnych
wartości pośrodku sekwencji, zaburza rzeczywisty, malejący gradient
nasilenia płytki nazębnej. Zapamiętanie samych progów liczbowych bez ich
właściwej kolejności prowadzi do błędnej oceny stanu higieny pacjenta.

PROJEKT:
encja: skala interpretacji wskaźnika API — kolejność progów procentowych
dowód: [9.4] "wartości wynoszące 70–40% na przeciętną higienę jamy ustnej (konieczna jest w tym wypadku poprawa wartości API), wartości wynoszące 39–25% na higienę w miarę dobrą, a wartości wynoszące < 25% na higienę optymalną"
A: KLUCZ
B: mutacja=permutacja kolejności, zamiana pozycji 1↔2 oraz 3↔4 | kotwica=wszystkie cztery przedziały są realnymi progami wskaźnika API | granica=[9.4] "wartości wynoszące 70–40% na przeciętną higienę... 39–25% na higienę w miarę dobrą, a... < 25% na higienę optymalną" — kolejność malejąca, nie przetasowana
C: mutacja=permutacja kolejności, pełne odwrócenie sekwencji | kotwica=te same cztery progi w odwrotnym kierunku brzmią jak naturalna alternatywa | granica=sekwencja biegnie od higieny najgorszej do najlepszej, nie odwrotnie
D: mutacja=permutacja kolejności, przesunięcie progu środkowego na początek | kotwica=„w miarę dobra” bywa mylona z progiem początkowym | granica=[9.4] "wartości wynoszące 70–40%... 39–25%... < 25%" — 39–25% to przedostatni, nie pierwszy próg sekwencji
E: mutacja=permutacja kolejności, zamiana pozycji 2↔3 | kotwica=oba środkowe progi (70–40% i 39–25%) łatwo pomylić kolejnością | granica=[9.4] "wartości wynoszące 70–40%... a wartości wynoszące 39–25%" — 70–40% poprzedza 39–25%, nie odwrotnie

---

ID: ZAC09-040
TEMAT: ZAC-09
TYP: T-UZUP
POZIOM: bardzo trudne

PYTANIE:
Pacjent chce żuć gumę z ksylitolem po posiłkach w ramach profilaktyki
próchnicy, jednocześnie obawiając się biegunki przy nadmiernej dawce
ksylitolu. Bezpieczna i skuteczna liczba drażetek zawierających 1,2 g
ksylitolu każda, możliwa do żucia dziennie po posiłkach, wynosi:

A. 1–2 drażetki dziennie — zbyt mała dawka, by osiągnąć realny efekt przeciwpróchnicowy
B. 10–15 drażetek dziennie — dawka wciąż bezpieczna, choć nieopisana wprost w zaleceniach dotyczących redukcji próchnicy
C. 2–3 drażetki dziennie, żute wyłącznie bezpośrednio przed snem
D. 4–8 drażetek dziennie, żutych po posiłkach przez 5–10 minut
E. dowolna liczba drażetek dziennie, o ile łączna dawka ksylitolu nie przekracza 1 g

KLUCZ: d

WYJAŚNIENIE:
Skuteczna dawka dzienna ksylitolu mieści się w przedziale **1–20 g**,
zwykle 5–10 g, a jedna drażetka opisanego typu zawiera **1,2 g** ksylitolu.
Można więc bezpiecznie żuć **4–8 drażetek dziennie** po posiłkach przez
5–10 minut, co daje 30–85% redukcję ryzyka próchnicy bez nadmiaru grożącego
biegunką. Mniejsze liczby drażetek nie zapewniają realnego efektu
profilaktycznego, a większe zbliżają się do dawek mogących wywołać
zaburzenia żołądkowo-jelitowe.

PROJEKT:
encja: bezpieczna dzienna dawka ksylitolu w gumie do żucia
dowód: [9.4] "Można więc bez obawy żuć 4–8 drażetek dziennie po posiłkach przez 5–10 minut."
A: mutacja=dawka, zaniżenie liczby drażetek | kotwica=niska liczba brzmi jak ostrożny wybór | granica=[9.4] "Skuteczna dawka dzienna ksylitolu wynosi od 1 do 20 g (zwykle 5–10 g)" — 1–2 drażetki to zbyt mało na realny efekt
B: mutacja=dawka, zawyżenie liczby drażetek | kotwica=„bezpieczna” dawka bywa mylona z dowolnie wysoką | granica=[9.4] "Ksylitol w nadmiarze może spowodować biegunkę." — 10–15 drażetek zbliża się do górnej granicy ryzyka
C: mutacja=schemat stosowania, podmiana „po posiłkach” na „przed snem” | kotwica=żucie gumy przed snem brzmi jak wiarygodny nawyk higieniczny | granica=[9.4] "żuć 4–8 drażetek dziennie po posiłkach przez 5–10 minut" — zalecenie dotyczy żucia po posiłkach, nie przed snem
D: KLUCZ
E: mutacja=warunek, fałszywy brak ograniczenia liczby drażetek | kotwica=łączna dawka 1 g rzeczywiście mieści się w bezpiecznym zakresie | granica=[9.4] "Ksylitol w nadmiarze może spowodować biegunkę." — brak górnego ograniczenia liczby drażetek jest niebezpieczny

---

ID: ZAC09-041
TEMAT: ZAC-09
TYP: T-OCEN
POZIOM: trudne

PYTANIE:
Który z poniższych opisów poprawnie oddaje różnicę między stopniem 1 a
stopniem 2 w skali oceny osadu i kamienia wskaźnika OHI?

A. stopień 1 oznacza pokrycie więcej niż 1/3, ale nie mniej niż 2/3 powierzchni zęba, a stopień 2 — pokrycie do 1/3 powierzchni zęba
B. stopień 1 oznacza pokrycie do 1/3 powierzchni zęba, a stopień 2 — pokrycie więcej niż 2/3 powierzchni zęba lub grube pasmo kamienia poddziąsłowego wokół szyjki zęba
C. stopień 1 oznacza pokrycie do 1/3 powierzchni zęba, a stopień 2 — pokrycie więcej niż 1/3, ale nie mniej niż 2/3 powierzchni zęba lub pojedyncze pasmo kamienia poddziąsłowego
D. stopień 1 oznacza całkowity brak osadu lub kamienia, a stopień 2 — pokrycie do 1/3 powierzchni zęba
E. stopień 1 oznacza pokrycie mniej niż połowy powierzchni zęba osadem lub kamieniem naddziąsłowym, a stopień 2 — pokrycie więcej niż połowy powierzchni zęba, niezależnie od obecności kamienia poddziąsłowego, przy czym granica połowy powierzchni jest umownym uproszczeniem stosowanym w praktyce klinicznej dla szybszej orientacyjnej oceny

KLUCZ: c

WYJAŚNIENIE:
W skali oceny osadu i kamienia wskaźnika OHI stopień **1** oznacza pokrycie
**do 1/3** powierzchni zęba, a stopień **2** — pokrycie **więcej niż 1/3,
ale nie mniej niż 2/3** powierzchni zęba, albo pojedyncze pasmo kamienia
poddziąsłowego. Zamiana tych progów miejscami, na przykład przypisanie
stopniowi 1 zakresu 2/3, prowadzi do przeszacowania stanu higieny
pacjenta. Stopień 3, obejmujący pokrycie powyżej 2/3 powierzchni lub grube
pasmo kamienia poddziąsłowego wokół szyjki zęba, jest kolejnym, jeszcze
wyższym progiem tej samej skali.

PROJEKT:
encja: kryteria oceny osadu i kamienia w skali wskaźnika OHI
dowód: [9.4] "1 – osad lub kamień naddziąsłowy pokrywający do 1/3 powierzchni zęba, 2 – osad lub kamień naddziąsłowy pokrywający więcej niż 1/3, ale nie mniej niż 2/3 powierzchni zęba lub pojedyncze pasmo kamienia poddziąsłowego"
A: mutacja=wartości, odwrócenie progów 1/3 i 2/3 między stopniami | kotwica=oba ułamki (1/3 i 2/3) są realnymi progami skali | granica=[9.4] "1 – ... do 1/3 powierzchni zęba, 2 – ... więcej niż 1/3, ale nie mniej niż 2/3"
B: mutacja=stopnie, podmiana stopnia 2 na opis stopnia 3 | kotwica=„grube pasmo kamienia poddziąsłowego” to realny opis skali, tylko innego stopnia | granica=[9.4] "3 – osad lub kamień naddziąsłowy pokrywający więcej niż 2/3 powierzchni zęba lub grube pasmo kamienia poddziąsłowego"
C: KLUCZ
D: mutacja=stopnie, podmiana stopnia 1 na opis stopnia 0 | kotwica=„brak osadu lub kamienia” to realny opis skali, tylko stopnia 0 | granica=[9.4] "0 – brak osadu lub kamienia"
E: mutacja=wartości, rozbudowany fałszywy próg „połowy powierzchni” zamiast 1/3–2/3 | kotwica=podział na „mniej niż połowa” i „więcej niż połowa” brzmi jak naturalne uproszczenie oryginalnej skali | granica=[9.4] "więcej niż 1/3, ale nie mniej niż 2/3 powierzchni zęba" — granica progu to 1/3 i 2/3, nie połowa powierzchni

---

ID: ZAC09-042
TEMAT: ZAC-09
TYP: T-ZEST
POZIOM: bardzo trudne

PYTANIE:
Oceń poprawność stwierdzeń dotyczących wskaźnika nalotu języka (tongue
coating index – TCA):

1) Wskaźnik TCA ocenia nalot na czterech polach powierzchni grzbietowej języka.
2) Kryteria oceny TCA obejmują cztery stopnie nasilenia nalotu, od 0 do 3.
3) Autorem wskaźnika TCA jest Lange.
4) Wynikiem końcowym oceny TCA jest suma wartości nalotu ze wszystkich pól, a nie ich średnia.
5) Wskaźnik TCA ocenia grubość nalotu na powierzchni brzusznej (dolnej) języka.

A. tylko 2
B. żadne z wymienionych
C. 3 i 4
D. tylko 3
E. 1, 2, 3 i 5

KLUCZ: b

WYJAŚNIENIE:
Wskaźnik nalotu języka (**TCA**) został opracowany przez **Winkela i
wsp.**, a nie przez Langego, i ocenia nalot na **sześciu polach (A–F)**
grzbietowej, a nie brzusznej powierzchni języka. Skala nasilenia nalotu
obejmuje **trzy stopnie (0–2)**, nie cztery, a wynikiem końcowym jest
**średnia**, a nie suma uzyskanych wartości. Żadne z proponowanych
stwierdzeń nie opisuje więc poprawnie konstrukcji tego wskaźnika.

PROJEKT:
encja: wskaźnik nalotu języka (TCA) wg Winkela i wsp. — konstrukcja i zasady oceny
dowód: [9.4] "za pomocą którego nalot ocenia się na sześciu polach (od A do F) powierzchni grzbietowej języka według następujących kryteriów: 0 – brak nalotu, 1 – cienki nalot, 2 – gruby nalot; następnie oblicza się średnią wartość nalotu"
prawda: żadne
fałsz: 1 — [9.4] "nalot ocenia się na sześciu polach (od A do F) powierzchni grzbietowej języka"; 2 — [9.4] "0 – brak nalotu, 1 – cienki nalot, 2 – gruby nalot"; 3 — [9.4] "stosuje się wskaźnik nalotu języka Winkela i wsp."; 4 — [9.4] "następnie oblicza się średnią wartość nalotu"; 5 — [9.4] "powierzchni grzbietowej języka"
A: mutacja=dodanie pozycji 2 | kotwica=liczba stopni skali brzmi jak wiarygodny szczegół techniczny | granica=[9.4] "0 – brak nalotu, 1 – cienki nalot, 2 – gruby nalot" — trzy stopnie, nie cztery
B: KLUCZ
C: mutacja=dodanie pozycji 3, 4 | kotwica=nazwisko autora i sposób obliczania brzmią jak realne, łatwe do pomylenia szczegóły | granica=[9.4] "Winkela i wsp." oraz "oblicza się średnią wartość nalotu" — obie pozycje fałszywe względem treści stwierdzeń
D: mutacja=dodanie pozycji 3 | kotwica=Lange kojarzy się z innym wskaźnikiem opisanym w tym samym rozdziale (API), co ułatwia pomyłkę | granica=[9.4] "wskaźnik nalotu języka Winkela i wsp." — nie Langego
E: mutacja=dodanie pozycji 1, 2, 3, 5 | kotwica=cztery z pięciu pozycji brzmią jak prawdopodobne, bliskie prawdy szczegóły | granica=wszystkie pięć stwierdzeń zawiera błąd względem konstrukcji wskaźnika TCA
długości opcji: [0, 1, 1, 2, 4]

```

_[Claude used Bash]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Bash]_

Dobrze — te ostrzeżenia (rozkład kluczy, brak „e") są artefaktami częściowej porcji i rozwiążą się po połączeniu wszystkich 21 pytań (plan ma a=5, e=4 w całości). Weryfikacja źródła i progi liczbowe:

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `zac09-t2-batch03.txt`**

```
ID: ZAC09-043
TEMAT: ZAC-09
TYP: T-OCEN
POZIOM: trudne

PYTANIE:
Nieprawidłową oceną zależności między wybarwieniem płytki nazębnej
roztworem wskaźnikowym a motywacją pacjenta do zabiegów higienicznych jest
stwierdzenie, że:

A. wybarwienie płytki nazębnej jest metodą bardziej zrozumiałą dla pacjenta niż samo podanie liczbowej wartości wskaźnika higieny
B. wybarwianie nalotów bywa powtarzane podczas kolejnych wizyt kontrolnych w celu oceny postępów leczenia
C. niektóre środki wybarwiające różnicują kolorystycznie płytkę starą od niedawno odłożonej
D. tabletki i roztwory wybarwiające złogi nazębne są pomocne w ocenie higieny jamy ustnej pacjenta
E. wybarwienie płytki nazębnej zniechęca pacjenta do dalszych zabiegów higienicznych, gdyż uświadamia mu skalę dotychczasowych zaniedbań

KLUCZ: e

WYJAŚNIENIE:
Wybarwienie płytki nazębnej jest metodą bardziej zrozumiałą dla pacjenta i,
wbrew odwróconej ocenie, **motywuje** go do dalszych zabiegów
higienicznych, a nie zniechęca. Roztwory i tabletki wybarwiające bywają
stosowane powtórnie podczas wizyt kontrolnych, a niektóre z nich różnicują
kolorystycznie płytkę starą i niedawno odłożoną, co dodatkowo pomaga w
ocenie higieny. Odwrócenie kierunku tej zależności — przypisanie
wybarwianiu efektu zniechęcającego zamiast motywującego — jest sprzeczne z
jego rzeczywistą rolą kliniczną.

PROJEKT:
encja: rola roztworów i tabletek wybarwiających w motywowaniu pacjenta do higieny
dowód: [9.4] "Jest to metoda bardziej zrozumiała dla pacjenta i motywująca go do zabiegów higienicznych."
A: mutacja=brak (prawdziwe) | kotwica=zgodne ze źródłem | granica=nie dotyczy
B: mutacja=brak (prawdziwe) | kotwica=zgodne ze źródłem | granica=nie dotyczy
C: mutacja=brak (prawdziwe) | kotwica=zgodne ze źródłem | granica=nie dotyczy
D: mutacja=brak (prawdziwe) | kotwica=zgodne ze źródłem | granica=nie dotyczy
E: KLUCZ (fałszywe) | mutacja=kierunek, odwrócony efekt motywacyjny wybarwiania | kotwica=wybarwianie faktycznie silnie oddziałuje na zachowanie pacjenta, tylko w przeciwnym kierunku | granica=[9.4] "Jest to metoda bardziej zrozumiała dla pacjenta i motywująca go do zabiegów higienicznych."

---

ID: ZAC09-044
TEMAT: ZAC-09
TYP: T-UZUP
POZIOM: bardzo trudne

PYTANIE:
Przyczyną mniejszej rozpuszczalności fluoroapatytu w kwasach w porównaniu z
hydroksyapatytem jest to, że:

A. jon F– zastępuje jon OH– w apatycie i wiąże się słabiej z grupą NH organicznego zrębu szkliwa, obniżając stabilność kryształu
B. proces powstawania fluoroapatytu przebiega wyłącznie w warunkach zasadowych, co samo w sobie zwiększa jego odporność na kwasy
C. fluoroapatyt zawiera więcej jonów wapnia niż hydroksyapatyt, co mechanicznie usztywnia strukturę krystaliczną szkliwa
D. jon F– zastępuje jon OH– w apatycie, tworząc silniejsze wiązanie z grupą NH organicznego zrębu szkliwa i obniżając krytyczne pH rozpuszczalności szkliwa (4,5 wobec 5,5 dla hydroksyapatytu)
E. proces zachodzi na drodze izojonowej wymiany OH– na F–, w wyniku której powstaje wyłącznie fluorek wapnia odkładający się trwale na powierzchni szkliwa, niezależnie od stężenia fluoru zastosowanego miejscowo i odczynu środowiska jamy ustnej

KLUCZ: d

WYJAŚNIENIE:
Jon **F–** zastępuje jon **OH–** w apatycie, tworząc silniejsze wiązanie z
grupą NH organicznego zrębu szkliwa, co zwiększa stabilność fluoroapatytu
względem hydroksyapatytu. Kluczowym mechanizmem jest przy tym obniżenie
**krytycznego pH** rozpuszczalności szkliwa — dla fluoroapatytu wynosi ono
4,5, a dla hydroksyapatytu 5,5 — dzięki czemu fluoroapatyt pozostaje
stabilny w warunkach, w których hydroksyapatyt już ulega demineralizacji.
Ilość powstającego fluorku wapnia zależy przy tym od zastosowanego
miejscowo stężenia fluoru i pH środowiska, więc twierdzenie o
niezależności tego procesu od tych czynników jest błędne.

PROJEKT:
encja: mechanizm mniejszej rozpuszczalności fluoroapatytu w kwasach
dowód: [9.5] "Jon F–, zastępując jon OH– w apatycie, tworzy silne powiązanie z grupą NH organicznego zrębu szkliwa. Warunkuje to większą stabilność fluoroapatytu w porównaniu z hydroksyapatytem."
A: mutacja=kierunek, odwrócona siła wiązania | kotwica=podmiana jonu F– za OH– jest prawdziwym elementem mechanizmu | granica=[9.5] "tworzy silne powiązanie z grupą NH organicznego zrębu szkliwa" — silniejsze, nie słabsze
B: mutacja=warunek, fałszywe ograniczenie do środowiska zasadowego | kotwica=reakcja chemiczna między fluorem a szkliwem jest realnym elementem mechanizmu | granica=[9.5] "Przy niskiej zawartości fluoru (< 50 ppm) i kwaśnym odczynie powstaje fluoroapatyt" — proces zachodzi także w środowisku kwaśnym
C: mutacja=mechanizm, fałszywe wyjaśnienie przez zawartość wapnia i usztywnienie mechaniczne | kotwica=wapń rzeczywiście uczestniczy w tworzeniu obu związków | granica=[9.5] "obniżenie krytycznego pH dla rozpuszczalności szkliwa" — mechanizm jest chemiczny, nie mechaniczny
D: KLUCZ
E: mutacja=mechanizm, fałszywe ograniczenie do samego CaF2 niezależnie od stężenia i pH | kotwica=izojonowa wymiana i fluorek wapnia są realnymi elementami opisu | granica=[9.5] "Ilość powstałych produktów zależy od zastosowanego miejscowo stężenia fluoru w preparacie i jego pH"

---

ID: ZAC09-045
TEMAT: ZAC-09
TYP: T-UZUP
POZIOM: średnie

PYTANIE:
Zalecany czas żucia gumy z ksylitolem po posiłku w celu profilaktyki
próchnicy wynosi:

A. 2–5 minut — czas wystarczający jedynie do usunięcia dużych resztek pokarmowych
B. 5–8 minut, jednak wyłącznie u dzieci i młodzieży poniżej 18. roku życia
C. 10–20 minut
D. 25–30 minut, ponieważ dłuższe żucie proporcjonalnie zwiększa redukcję ryzyka próchnicy
E. czas nieokreślony ściśle w minutach, lecz zależny indywidualnie od tempa wydzielania śliny u pacjenta i rodzaju środka słodzącego w gumie, przy czym u osób z ryzykiem próchnicy dopuszcza się jedynie gumy z dodatkiem fluoru w odpowiednim dawkowaniu

KLUCZ: c

WYJAŚNIENIE:
Zalecany czas żucia gumy z ksylitolem, sorbitolem lub fluorkiem po posiłku
wynosi **10–20 minut**. Krótsze żucie, rzędu kilku minut, nie odpowiada
zalecanemu przedziałowi czasowemu, a wydłużanie go do pół godziny nie jest
opisywane jako proporcjonalnie skuteczniejsze. Ograniczenie zalecenia
wyłącznie do osób niepełnoletnich jest nieuprawnione, podobnie jak
rezygnacja z konkretnego przedziału czasowego na rzecz ogólnikowej
indywidualizacji — dodatek fluoru jest rzeczywiście zarezerwowany dla osób
z ryzykiem próchnicy, ale to nie zmienia samego zalecanego czasu żucia.

PROJEKT:
encja: zalecany czas żucia gumy z ksylitolem po posiłku
dowód: [9.4] "w ciągu 10–20 minut po posiłku jest też skutecznym sposobem zapobiegania próchnicy"
A: mutacja=czas, zaniżenie do bliskiego sąsiada liczbowego | kotwica=krótki czas brzmi jak ostrożne, konserwatywne zalecenie | granica=[9.4] "w ciągu 10–20 minut po posiłku"
B: mutacja=czas i warunek, zaniżenie czasu i fałszywe ograniczenie wiekowe | kotwica=guma z ksylitolem bywa kojarzona głównie z profilaktyką u dzieci i młodzieży | granica=[9.4] "w ciągu 10–20 minut po posiłku" — brak ograniczenia wiekowego w zaleceniu
C: KLUCZ
D: mutacja=czas, zawyżenie do bliskiego sąsiada liczbowego z fałszywym uzasadnieniem proporcjonalności | kotwica=dłuższe żucie brzmi jak intuicyjnie skuteczniejsze | granica=[9.4] "w ciągu 10–20 minut po posiłku" — zalecenie ma górną granicę czasową
E: mutacja=czas, usunięcie konkretnego przedziału na rzecz ogólnikowej indywidualizacji | kotwica=zastrzeżenie o fluorku „tylko dla osób z ryzykiem próchnicy” jest prawdziwym elementem materiału | granica=[9.4] "w ciągu 10–20 minut po posiłku" — zalecenie podaje konkretny przedział czasowy

---

ID: ZAC09-046
TEMAT: ZAC-09
TYP: T-UZUP
POZIOM: bardzo trudne

PYTANIE:
Pacjentka zgłasza trudności w oczyszczeniu miejsc pod przęsłem mostu
protetycznego oraz w okolicy nieprawidłowo ustawionego zęba sąsiedniego,
przy jednocześnie bardzo wąskich przestrzeniach międzyzębowych, w których
nie mieści się szczoteczka „buteleczkowa". Najbardziej odpowiednim
przyborem higienicznym będzie zastosowanie:

A. szczoteczki międzyzębowej „buteleczkowej" o zredukowanej średnicy główki, mimo ogólnego zalecenia stosowania jej w szerokich przestrzeniach międzyzębowych
B. zwykłej nitki dentystycznej bez gąbeczki czyszczącej, przesuwanej w kierunku poziomym wzdłuż powierzchni stycznych zębów
C. wykałaczki o trójkątnym przekroju, stosowanej niezależnie od stanu otaczających brodawek dziąsłowych
D. nitki Super Floss, przeznaczonej wyłącznie do oczyszczania powierzchni pod przęsłami mostów, bez zastosowania w okolicy nieprawidłowo ustawionych zębów
E. szczoteczki międzyzębowej jednopęczkowej, zalecanej do oczyszczania niedostępnych miejsc pod przęsłami mostów i w okolicy nieprawidłowo ustawionych zębów

KLUCZ: e

WYJAŚNIENIE:
Przy bardzo wąskich przestrzeniach międzyzębowych, w których nie mieści się
szczoteczka „buteleczkowa", najlepiej sprawdza się szczoteczka
**jednopęczkowa** — przeznaczona właśnie do miejsc o szczególnie trudnym
dostępie, w tym pod przęsłami mostów i w okolicy nieprawidłowo ustawionych
zębów. Wykałaczka nie rozwiązuje obu wskazanych problemów jednocześnie, a
jej stosowanie jest przeciwwskazane, gdy brodawki dziąsłowe wypełniają
przestrzenie międzyzębowe. Nitka Super Floss dobrze radzi sobie z
powierzchnią pod przęsłem mostu, ale nie z dostępem do nieprawidłowo
ustawionego zęba, a zwykła nitka przesuwana poziomo grozi uszkodzeniem
przyczepu nabłonkowego zamiast rozwiązania problemu dostępu.

PROJEKT:
encja: dobór przyboru higienicznego przy trudnym dostępie pod mostem i przy nieprawidłowo ustawionym zębie, w wąskich przestrzeniach międzyzębowych
dowód: [9.4] "Szczoteczki jednopęczkowe (ryc. 9.12) zalecane są do oczyszczania przestrzeni międzyzębowych o szczególnie trudnym dostępie. Nadają się one również doskonale do oczyszczania niedostępnych miejsc pod przęsłami mostów i w okolicy nieprawidłowo ustawionych zębów."
A: mutacja=przybór, podmiana na szczoteczkę „buteleczkową” ze zredukowaną główką | kotwica=buteleczkowa to realny przybór, a zmniejszenie główki brzmi jak wiarygodne obejście problemu | granica=[9.4] "Szczoteczki „buteleczkowe” są szczególnie skuteczne w przypadku szerokich przestrzeni międzyzębowych" — nie wąskich
B: mutacja=przybór, podmiana na zwykłą nitkę bez gąbeczki, z błędnym kierunkiem poziomym | kotwica=nitka to realny przybór higieniczny | granica=[9.4] "w kierunku pionowym, a nie poziomym, aby nie uszkodzić (przeciąć) przyczepu nabłonkowego"
C: mutacja=przybór, podmiana na wykałaczkę z fałszywym pominięciem warunku brodawek | kotwica=wykałaczka to realny przybór higieniczny opisany w materiale | granica=[9.4] "Nie można zalecać używania ich w miejscach, w których brodawki dziąsłowe wypełniają przestrzenie międzyzębowe"
D: mutacja=przybór, podmiana na Super Floss z fałszywym ograniczeniem zastosowania | kotwica=Super Floss faktycznie służy oczyszczaniu powierzchni pod przęsłami mostów | granica=[9.4] "szczególnie przydatna do oczyszczania dodziąsłowej powierzchni przęseł mostu" — nie rozwiązuje problemu przy nieprawidłowo ustawionym zębie
E: KLUCZ

---

ID: ZAC09-047
TEMAT: ZAC-09
TYP: T-UZUP
POZIOM: trudne

PYTANIE:
Wskazaniem do zastosowania past do zębów o niskim stężeniu fluorku (0,05%
F–) jest:

A. leczenie nadwrażliwości odsłoniętych szyjek zębów u osób dorosłych
B. intensywna profilaktyka próchnicy u młodzieży w okresie dojrzewania
C. stosowanie past leczniczych o wysokim stężeniu F– przekraczającym 0,15%
D. wybielanie zębów u pacjentów zgłaszających się z przebarwieniami szkliwa
E. codzienna profilaktyczna higiena jamy ustnej u małych dzieci

KLUCZ: e

WYJAŚNIENIE:
Pasty fluorkowe o niskim stężeniu F– (0,05%) przeznaczone są do codziennej
profilaktycznej higieny jamy ustnej u **małych dzieci**, u których wyższe
stężenia fluoru niosłyby ryzyko połknięcia nadmiaru pasty. Pasty dla
młodzieży i dorosłych mają wyższe stężenie F– (0,1–0,15%), a pasty
lecznicze — powyżej 0,15%, więc podmiana grupy wiekowej lub przeznaczenia
pasty na inny człon tej samej klasyfikacji jest błędem. Nadwrażliwość
szyjek zębów i wybielanie zębów są z kolei zupełnie odrębnymi wskazaniami,
realizowanymi innymi składnikami past, takimi jak hydroksyapatyt czy
chlorek strontu, a nie samym niskim stężeniem fluoru.

PROJEKT:
encja: klasyfikacja past fluorkowych wg stężenia F– i grupy docelowej
dowód: [9.4] "Pasty fluorkowe – najskuteczniejsze w zapobieganiu próchnicy zębów ze względu na zawartość F– – dzieli się na trzy grupy: pasty dla małych dzieci o niskim stężeniu F– (0,05%), pasty dla młodzieży i osób dorosłych o zwartości F– od 0,1 do 0,15%, pasty o wysokim stężeniu F– (ponad 0,15%) – pasty lecznicze."
A: mutacja=wskazanie, podmiana grupy docelowej na dorosłych z nadwrażliwością | kotwica=nadwrażliwość szyjek zębów to realne wskazanie, tylko dla innych past | granica=[9.4] "Do skutecznych past znoszących nadwrażliwość zębów należą też pasty zawierające hydroksyapatyt i chlorek strontu"
B: mutacja=wskazanie, podmiana grupy wiekowej na młodzież | kotwica=młodzież rzeczywiście należy do jednej z trzech grup past fluorkowych | granica=[9.4] "pasty dla młodzieży i osób dorosłych o zwartości F– od 0,1 do 0,15%" — wyższe stężenie niż 0,05%
C: mutacja=stężenie, podmiana na pastę leczniczą (>0,15%) | kotwica=pasty lecznicze to realny, trzeci człon tej samej klasyfikacji | granica=[9.4] "pasty o wysokim stężeniu F– (ponad 0,15%) – pasty lecznicze" — inne stężenie niż 0,05%
D: mutacja=wskazanie, podmiana na wybielanie zębów | kotwica=działanie wybielające jest wymienione wśród wymagań stawianych pastom | granica=[9.4] "działać wybielająco" — to osobna funkcja pasty, niezwiązana z niskim stężeniem F– dla dzieci
E: KLUCZ

---

ID: ZAC09-048
TEMAT: ZAC-09
TYP: T-ZEST
POZIOM: trudne

PYTANIE:
Oceń poprawność stwierdzeń dotyczących past fluorkowych i ich klasyfikacji:

1) Pasty dla małych dzieci mają najwyższe stężenie F– spośród trzech grup past fluorkowych.
2) Pasty dla młodzieży i osób dorosłych mają stężenie F– przekraczające 0,15%.
3) Pasty o stężeniu F– powyżej 0,15% zalicza się do past leczniczych.
4) Pasty fluorkowe uznaje się za najskuteczniejsze w zapobieganiu próchnicy zębów ze względu na zawartość F–.
5) Pasty zawierające hydroksyapatyt i chlorek strontu należą do skutecznych środków znoszących nadwrażliwość zębów.

A. 2, 3, 4 i 5
B. 2, 3 i 4
C. 3, 4 i 5
D. 1, 3 i 5
E. tylko 5

KLUCZ: c

WYJAŚNIENIE:
Pasty fluorkowe dzieli się na trzy grupy według stężenia F–, a te o
stężeniu **powyżej 0,15%** zalicza się do past **leczniczych**. Uznaje się
je za najskuteczniejsze w zapobieganiu próchnicy właśnie ze względu na
zawartość fluoru, a osobno, dzięki dodatkowi hydroksyapatytu i chlorku
strontu, niektóre pasty skutecznie znoszą nadwrażliwość zębów. Pasty dla
małych dzieci mają natomiast **najniższe**, a nie najwyższe stężenie F–
(0,05%), a pasty dla młodzieży i dorosłych mieszczą się w przedziale
0,1–0,15%, a nie powyżej 0,15%.

PROJEKT:
encja: klasyfikacja past fluorkowych wg stężenia F– i ich dodatkowe właściwości
dowód: [9.4] "pasty o wysokim stężeniu F– (ponad 0,15%) – pasty lecznicze"
prawda: 3, 4, 5
fałsz: 1 — [9.4] "pasty dla małych dzieci o niskim stężeniu F– (0,05%)"; 2 — [9.4] "pasty dla młodzieży i osób dorosłych o zwartości F– od 0,1 do 0,15%"
A: mutacja=dodanie pozycji 2 | kotwica=pozycje 3, 4, 5 są prawdziwe, więc dodanie drugiej brzmi wiarygodnie | granica=[9.4] "pasty dla młodzieży i osób dorosłych o zwartości F– od 0,1 do 0,15%" — nie powyżej 0,15%
B: mutacja=podmiana pozycji 5 na 2 | kotwica=pozycje 3, 4 są prawdziwe | granica=[9.4] "pasty dla młodzieży i osób dorosłych o zwartości F– od 0,1 do 0,15%" — pozycja 2 fałszywa
C: KLUCZ
D: mutacja=podmiana pozycji 4 na 1 | kotwica=pozycje 3, 5 są prawdziwe | granica=[9.4] "pasty dla małych dzieci o niskim stężeniu F– (0,05%)" — to najniższe, nie najwyższe stężenie
E: mutacja=usunięcie pozycji 3, 4 | kotwica=pozycja 5 sama w sobie jest prawdziwa | granica=pomija dwie dodatkowe prawdziwe pozycje (3 i 4)
długości opcji: [1, 3, 3, 3, 4]

---

ID: ZAC09-049
TEMAT: ZAC-09
TYP: T-OCEN
POZIOM: trudne

PYTANIE:
Który z poniższych opisów poprawnie oddaje zależność między usunięciem
nalotu z powierzchni grzbietowej języka a produkcją lotnych związków
siarkowych odpowiedzialnych za przykry zapach z ust?

A. usunięcie nalotu z języka nie wpływa w żaden sposób na produkcję lotnych związków siarkowych, gdyż powstają one głównie w kieszonkach dziąsłowych
B. usunięcie nalotu z języka zmniejsza produkcję lotnych związków siarkowych, która jednak utrzymuje się mimo systematycznego oczyszczania języka przez zeskrobywanie nalotu
C. usunięcie nalotu z języka całkowicie i trwale eliminuje produkcję lotnych związków siarkowych już po pierwszym zabiegu oczyszczania
D. produkcja lotnych związków siarkowych rośnie po usunięciu nalotu z języka, ponieważ zeskrobywanie uszkadza nabłonek grzbietu języka
E. usunięcie nalotu z języka zmniejsza produkcję lotnych związków siarkowych wyłącznie u pacjentów stosujących dodatkowo płukanki chlorheksydynowe

KLUCZ: b

WYJAŚNIENIE:
Usunięcie nalotu z grzbietu języka **zmniejsza** produkcję lotnych związków
siarkowych, ale nie eliminuje jej całkowicie — pewien poziom produkcji
utrzymuje się mimo systematycznego zeskrobywania nalotu. Twierdzenie o
całkowitym i trwałym wyeliminowaniu problemu po jednym zabiegu odwraca
rzeczywistą, jedynie częściową skuteczność tej metody, podobnie jak
twierdzenie o braku jakiegokolwiek wpływu lub o wzroście produkcji po
oczyszczeniu. Efekt ten nie jest też uwarunkowany dodatkowym stosowaniem
płukanek chlorheksydynowych — sam mechaniczny zabieg zeskrobywania nalotu
wystarcza do częściowej redukcji.

PROJEKT:
encja: wpływ usuwania nalotu z języka na produkcję lotnych związków siarkowych (halitoza)
dowód: [9.4] "Usunięcie nalotu z języka zmniejsza produkcję lotnych związków siarkowych, która jednak utrzymuje się mimo systematycznego oczyszczania języka przez zeskrobywanie nalotu."
A: mutacja=charakter-relacji, fałszywy brak wpływu | kotwica=nalot na języku faktycznie jest źródłem lotnych związków siarkowych | granica=[9.4] "Nalot na grzbiecie języka jest źródłem lotnych związków siarkowych odpowiedzialnych za przykry zapach z ust"
B: KLUCZ
C: mutacja=stopień, fałszywe całkowite i trwałe wyeliminowanie efektu | kotwica=zmniejszenie produkcji po oczyszczeniu jest prawdziwym elementem zależności | granica=[9.4] "która jednak utrzymuje się mimo systematycznego oczyszczania języka przez zeskrobywanie nalotu"
D: mutacja=kierunek, odwrócony efekt (wzrost zamiast spadku) | kotwica=zeskrobywanie nalotu jest realną, opisaną metodą oczyszczania języka | granica=[9.4] "Usunięcie nalotu z języka zmniejsza produkcję lotnych związków siarkowych"
E: mutacja=warunek, fałszywe ograniczenie do pacjentów stosujących chlorheksydynę | kotwica=chlorheksydyna jest realnym środkiem opisanym w tym samym rozdziale | granica=[9.4] "Usunięcie nalotu z języka zmniejsza produkcję lotnych związków siarkowych" — bez warunku dodatkowego płukania

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Bash]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Bash]_

_[Claude used Edit]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Batch03 czysty. Teraz łączę wszystkie 3 porcje Tury 2 i robię pełny audyt.

_[Claude used Bash]_

21 pytań połączonych. Pełny audyt Tury 2:

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Edit]_

_[Claude used Bash]_

Sprawdzam cytaty źródłowe, bramkę progów i rejestr duplikatów dla całej Tury 2.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Świetnie — 0 błędów twardych, wszystkie 37 cytatów potwierdzone, zero kolizji z rejestrem. Ostrzeżenia bramki progów przy ZAC09-041 to artefakt parsowania ułamków (1/3, 2/3) przez narzędzie, nie realna dwuznaczność — zostawiam do wglądu przy ślepej recenzji. Teraz permutacja opcji (apply_plan) i ponowna weryfikacja.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Post-permutacja: 0 błędów twardych, 37/37 cytatów potwierdzonych, klucze niezmienione (a=5 b=4 c=4 d=4 e=4), zero kolizji z rejestrem (już sprawdzone przed permutacją). Teraz walidacja eksportowa i generacja SQL + arkusza do ślepej recenzji.

_[Claude used Bash]_

Batch gotowy do eksportu. Generuję SQL i arkusz do ślepej recenzji.

_[Claude used Bash]_

_[Claude used Bash]_

**Claude shared: zac09-tura2-final.sql, zac09-tura2-arkusz.md**

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

**Claude created `zac09-t3-batch01.txt`**

```
ID: ZAC09-050
TEMAT: ZAC-09
TYP: T-ZEST
POZIOM: trudne

PYTANIE:
Oceń poprawność stwierdzeń dotyczących efektów fluorkowania wody pitnej:

1) Fluorkowanie wody hamuje roczny przyrost ubytków próchnicy w granicach 50–60%.
2) U dzieci pijących wodę fluorkowaną od urodzenia zęby są większe i mają grubsze szkliwo.
3) Fluorkowanie wody całkowicie likwiduje próchnicę zębów.
4) Fluor w dawkach stosowanych w profilaktyce próchnicy zwiększa ryzyko zachorowania na choroby serca i nowotwory.
5) Działanie ochronne fluorkowania wody przed próchnicą utrzymuje się niezależnie od tego, czy dowóz fluoru jest stały, czy przerywany.

A. 2 i 3
B. 1, 2, 4 i 5
C. 3 i 5
D. 1 i 2
E. żadne z wymienionych

KLUCZ: d

WYJAŚNIENIE:
Fluorkowanie wody pitnej rzeczywiście hamuje roczny przyrost ubytków
próchnicy w granicach **50–60%**, a u dzieci pijących taką wodę od
urodzenia zęby są **większe i mają grubsze szkliwo**. Metoda ta nie
likwiduje jednak próchnicy całkowicie, a fluor w dawkach profilaktycznych
pozostaje **bez wpływu** na choroby serca, nerki, mózg i nowotwory, a nie
zwiększa ich ryzyka. Ochronne działanie fluorkowania utrzymuje się
wyłącznie przy **stałym** dowozie fluoru — po jego przerwaniu szkliwo traci
swoje właściwości ochronne.

PROJEKT:
encja: efekty i mechanizm ochronnego działania fluorkowania wody pitnej
dowód: [9.6] "hamuje natomiast roczny przyrost ubytków próchnicy w granicach 50–60%"
prawda: 1, 2
fałsz: 3 — [9.6] "Fluorkowanie wody nie likwiduje zupełnie próchnicy"; 4 — [9.6] "Fluor w dawkach stosowanych w profilaktyce próchnicy pozostaje bez wpływu na zachorowalność na choroby serca, nerek, mózgu, nowotwory i inne."; 5 — [9.6] "Działanie ochronne przed próchnicą utrzymuje się tylko wtedy, gdy optymalny dowóz fluoru jest stały."
A: mutacja=podmiana pozycji 1 na 3 | kotwica=pozycja 2 jest prawdziwa | granica=[9.6] "Fluorkowanie wody nie likwiduje zupełnie próchnicy" — pozycja 3 fałszywa
B: mutacja=dodanie pozycji 4, 5 | kotwica=pozycje 1, 2 są prawdziwe, więc rozszerzona kombinacja brzmi wiarygodnie | granica=[9.6] "pozostaje bez wpływu na zachorowalność..." oraz "tylko wtedy, gdy optymalny dowóz fluoru jest stały" — obie dodane pozycje fałszywe
C: mutacja=podmiana pozycji 1, 2 na 3, 5 | kotwica=liczby „3” i „5” brzmią jak wiarygodna para | granica=obie pozycje (3 i 5) są fałszywe względem opisanych mechanizmów
D: KLUCZ
E: mutacja=usunięcie pozycji 1, 2 | kotwica=„żadne z wymienionych” bywa kuszącą odpowiedzią przy złożonych pytaniach | granica=pozycje 1 i 2 są prawdziwe, więc odpowiedź „żadne” jest błędna
długości opcji: [0, 2, 2, 2, 4]

---

ID: ZAC09-051
TEMAT: ZAC-09
TYP: T-UZUP
POZIOM: trudne

PYTANIE:
Który z poniższych opisów poprawnie podaje optymalną dzienną dawkę fluoru
dla dorosłego człowieka?

A. 1,5–2,0 mg
B. 0,5–1,0 mg — wartość odpowiadająca zalecanej przez WHO zawartości fluoru w wodzie pitnej, a nie dziennej dawce fluoru dla człowieka
C. 2,5–3,0 mg — wartość zbliżona do górnej granicy optymalnej dawki, lecz ją przekraczająca
D. 1,0–1,5 mg — wartość nieco zaniżona względem rzeczywistego zakresu optymalnej dawki
E. 3,0–5,0 mg, ponieważ przy uwzględnieniu dodatkowego spożycia fluoru z past do zębów, wody butelkowanej i pokarmów stałych całkowita dobowa ekspozycja na fluor u osoby dorosłej znacząco przekracza wartości podawane wyłącznie dla samej wody pitnej

KLUCZ: a

WYJAŚNIENIE:
Optymalna dzienna dawka fluoru dla dorosłego człowieka wynosi **1,5–2,0
mg**. Wartość 0,5–1,0 mg dotyczy zalecanej przez WHO zawartości fluoru w
wodzie pitnej, a nie sumarycznej dawki dobowej, więc mylenie tych dwóch
wielkości jest częstym błędem. Wartości 1,0–1,5 mg i 2,5–3,0 mg to jedynie
bliskie liczbowo, ale nieprawidłowe przybliżenia rzeczywistego zakresu, a
łączenie wszystkich dodatkowych źródeł fluoru w jedną, znacznie wyższą
wartość dobową nie odpowiada przyjętej definicji optymalnej dawki.

PROJEKT:
encja: optymalna dzienna dawka fluoru dla dorosłego człowieka
dowód: [9.6] "Przyjmuje się, że optymalna dzienna dawka fluoru wynosi 1,5–2,0 mg."
A: KLUCZ
B: mutacja=wartość, podmiana na zakres zalecanej zawartości fluoru w wodzie wg WHO | kotwica=0,5–1,0 mg to realna wartość z tego samego akapitu, tylko dotycząca wody, nie dawki dobowej | granica=[9.6] "optymalna zawartość fluoru w wodzie... wynosi 0,5–1 mg/litr" — to stężenie w wodzie, nie dawka dobowa
C: mutacja=wartość, bliski sąsiad liczbowy powyżej zakresu | kotwica=wartość bliska górnej granicy brzmi wiarygodnie | granica=[9.6] "optymalna dzienna dawka fluoru wynosi 1,5–2,0 mg" — górna granica to 2,0 mg, nie 3,0 mg
D: mutacja=wartość, bliski sąsiad liczbowy poniżej zakresu | kotwica=wartość bliska dolnej granicy brzmi wiarygodnie | granica=[9.6] "optymalna dzienna dawka fluoru wynosi 1,5–2,0 mg" — dolna granica to 1,5 mg, nie 1,0 mg
E: mutacja=wartość, znaczne zawyżenie z rozbudowanym pozornym uzasadnieniem | kotwica=dodatkowe źródła fluoru (pasty, pokarmy) są realnym elementem opisu | granica=[9.6] "Pożywienie dostarcza 0,2–0,5 mg fluoru" — dodatkowe źródła są niewielkie, nie prowadzą do wartości 3,0–5,0 mg

---

ID: ZAC09-052
TEMAT: ZAC-09
TYP: T-ZEST
POZIOM: bardzo trudne

PYTANIE:
Oceń poprawność stwierdzeń dotyczących ogólnych zaleceń i profesjonalnej
profilaktyki fluorkowej:

1) Najbardziej ekonomiczną metodą profilaktyki fluorkowej jest zawsze profesjonalne fluorkowanie kontaktowe wykonywane przez lekarza stomatologa.
2) Profesjonalne kontaktowe fluorkowanie powinno być stosowane przede wszystkim u dzieci poniżej 6. roku życia, niezależnie od ryzyka próchnicy.
3) Najdroższe są metody profesjonalnej profilaktyki fluorkowej, stosowane przede wszystkim u osób z wysokim ryzykiem próchnicy, u młodzieży i u niepełnosprawnych.
4) W ostatnich latach przeważa pogląd, że korzystniejsze jest zapewnienie odpowiedniej ilości fluoru w okresie po wyrznięciu zębów metodami profilaktyki egzogennej.
5) Nie należy stosować na danym terenie więcej niż jednej metody fluorkowania endogennego (systemowego).

A. żadne z wymienionych
B. 1, 4 i 5
C. tylko 3
D. 2, 4 i 5
E. 3, 4 i 5

KLUCZ: e

WYJAŚNIENIE:
Najdroższe są metody profesjonalnej profilaktyki fluorkowej, stosowane
przede wszystkim u osób z **wysokim ryzykiem próchnicy**, u młodzieży i u
niepełnosprawnych, a najbardziej ekonomiczne są metody realizowane
indywidualnie lub grupowo pod nadzorem, nie zaś zawsze profesjonalne
fluorkowanie kontaktowe. W ostatnich latach przeważa pogląd o korzyściach z
fluoru dostarczanego po wyrznięciu zębów metodami egzogennymi, a na danym
terenie nie należy stosować więcej niż jednej metody fluorkowania
endogennego. Profesjonalne kontaktowe fluorkowanie jest natomiast wskazane
u dzieci z wysokim ryzykiem próchnicy i u młodzieży w określonym przedziale
wiekowym, a nie u wszystkich dzieci poniżej 6. roku życia bez względu na
ryzyko.

PROJEKT:
encja: zalecenia ogólne dotyczące profilaktyki fluorkowej i wskazania do metod profesjonalnych
dowód: [9.6] "Najdroższe są metody profesjonalnej profilaktyki, która powinna być stosowana przede wszystkim u osób z wysokim ryzykiem próchnicy, u młodzieży i u niepełnosprawnych."
prawda: 3, 4, 5
fałsz: 1 — [9.6] "W kombinacji metod profilaktyki fluorkowej najbardziej ekonomiczne jest zastosowanie sposobów realizowanych przez zainteresowanych indywidualnie lub grupowo pod profesjonalnym nadzorem."; 2 — [9.7] "u młodzieży w wieku 12–18 lat"
A: mutacja=usunięcie pozycji 3, 4, 5 | kotwica=„żadne z wymienionych” bywa kuszącą odpowiedzią przy złożonych pytaniach | granica=pozycje 3, 4 i 5 są prawdziwe, więc odpowiedź „żadne” jest błędna
B: mutacja=podmiana pozycji 3 na 1 | kotwica=pozycje 4 i 5 są prawdziwe | granica=[9.6] "najbardziej ekonomiczne jest zastosowanie sposobów realizowanych... indywidualnie lub grupowo pod profesjonalnym nadzorem" — nie zawsze metoda profesjonalna
C: mutacja=usunięcie pozycji 4, 5 | kotwica=pozycja 3 sama w sobie jest prawdziwa | granica=pomija dwie dodatkowe prawdziwe pozycje
D: mutacja=podmiana pozycji 3 na 2 | kotwica=pozycje 4 i 5 są prawdziwe | granica=[9.7] "u młodzieży w wieku 12–18 lat" — brak ograniczenia wyłącznie do dzieci poniżej 6. roku życia
E: KLUCZ
długości opcji: [0, 1, 3, 3, 3]

---

ID: ZAC09-053
TEMAT: ZAC-09
TYP: T-ZEST
POZIOM: bardzo trudne

PYTANIE:
Oceń poprawność stwierdzeń dotyczących historii i norm fluorkowania wody
pitnej:

1) Fluorkowanie wody wprowadzono po raz pierwszy w 1952 roku w Europie, a dopiero później, w 1970 roku, w Stanach Zjednoczonych.
2) Zgodnie z zaleceniami WHO optymalna zawartość fluoru w wodzie wynosi stałe 2 mg/litr, niezależnie od strefy klimatycznej.
3) W Polsce fluorkowanie wody pitnej rozpoczęto w 1996 roku we Wrocławiu.
4) Przy stężeniu fluoru w wodzie wyższym od 2 mg/litr może dojść do próchnicy mnogiej, a nie do fluorozy zębów.
5) Optymalna dzienna dawka fluoru dla dorosłego człowieka wynosi 5–10 mg.

A. 1 i 4
B. żadne z wymienionych
C. tylko 1
D. tylko 5
E. 1, 2, 3 i 5

KLUCZ: b

WYJAŚNIENIE:
Fluorkowanie wody wprowadzono najpierw w **1945 roku** w Stanach
Zjednoczonych, a dopiero od **1952 roku** rozpowszechniło się w Europie, a
w Polsce, we Wrocławiu, rozpoczęto je w **1967 roku**. Zalecana przez WHO
zawartość fluoru w wodzie zależy od strefy klimatycznej i wynosi
**0,5–1 mg/litr**, a nie stałe 2 mg/litr, a przy stężeniu powyżej 2 mg/litr
może wystąpić **fluoroza**, a nie próchnica mnoga. Optymalna dzienna dawka
fluoru dla dorosłego wynosi **1,5–2,0 mg**, a nie 5–10 mg, więc żadne z
podanych stwierdzeń nie jest prawdziwe.

PROJEKT:
encja: historia i normy fluorkowania wody pitnej — daty, stężenia, dawki
dowód: [9.6] "Fluorkowanie wody wprowadzono w 1945 roku w miejscowości Grand Rapids w Stanach Zjednoczonych i niedługo potem w Kanadzie, a od 1952 roku w Europie."
prawda: żadne
fałsz: 1 — [9.6] "Fluorkowanie wody wprowadzono w 1945 roku... a od 1952 roku w Europie"; 2 — [9.6] "Zgodnie z zaleceniami WHO optymalna zawartość fluoru w wodzie, uzależniona od strefy klimatycznej, wynosi 0,5–1 mg/litr"; 3 — [9.6] "W Polsce fluorkowanie wody pitnej rozpoczęto w 1967 roku we Wrocławiu."; 4 — [9.6] "Przy stężeniu fluoru w wodzie wyższym od 2 mg/litr może powstać szkliwo plamkowe (łagodna lub umiarkowana fluoroza)"; 5 — [9.6] "Przyjmuje się, że optymalna dzienna dawka fluoru wynosi 1,5–2,0 mg."
A: mutacja=dodanie pozycji 4 | kotwica=pozycja 1 dotyczy realnych, znanych dat | granica=[9.6] "Fluorkowanie wody wprowadzono w 1945 roku... a od 1952 roku w Europie" — kolejność dat odwrócona
B: KLUCZ
C: mutacja=dodanie pozycji 1 | kotwica=1952 i 1970 to realne, choć przestawione daty z materiału | granica=[9.6] "Fluorkowanie wody wprowadzono w 1945 roku w miejscowości Grand Rapids w Stanach Zjednoczonych... a od 1952 roku w Europie"
D: mutacja=dodanie pozycji 5 | kotwica=wartość 5–10 mg brzmi jak wiarygodna dawka dobowa | granica=[9.6] "optymalna dzienna dawka fluoru wynosi 1,5–2,0 mg" — nie 5–10 mg
E: mutacja=dodanie pozycji 1, 2, 3, 5 | kotwica=cztery z pięciu pozycji odwołują się do realnych dat i wartości, tylko przekształconych | granica=wszystkie pięć stwierdzeń zawiera błąd liczbowy lub chronologiczny
długości opcji: [0, 1, 1, 2, 4]

---

ID: ZAC09-054
TEMAT: ZAC-09
TYP: T-OCEN
POZIOM: trudne

PYTANIE:
Który z poniższych opisów poprawnie oddaje zależność między stężeniem
fluoru w wodzie pitnej a ryzykiem wystąpienia fluorozy zębów?

A. fluoroza zębów występuje wyłącznie przy stężeniu fluoru w wodzie niższym niż zalecane przez WHO 0,5–1 mg/litr
B. ryzyko fluorozy zębów jest identyczne niezależnie od stężenia fluoru w wodzie pitnej, o ile mieści się ono w granicach 0,5–3,2 mg/litr
C. przy stężeniu fluoru w wodzie wyższym od 2 mg/litr może powstać szkliwo plamkowe, jeśli zwiększony dowóz fluoru przypada na okres mineralizacji zębów
D. fluoroza zębów rozwija się wyłącznie u osób dorosłych, u których mineralizacja zębów została już dawno zakończona
E. przy stężeniu fluoru w wodzie wyższym od 0,5 mg/litr zawsze dochodzi do rozwoju fluorozy zębów, niezależnie od wieku pacjenta

KLUCZ: c

WYJAŚNIENIE:
Przy stężeniu fluoru w wodzie **wyższym niż 2 mg/litr**, jeśli zwiększony
dowóz tego pierwiastka przypada na okres **mineralizacji zębów**, może
powstać szkliwo plamkowe, czyli łagodna lub umiarkowana fluoroza. Zalecana
przez WHO zawartość fluoru w wodzie (0,5–1 mg/litr) jest natomiast
stężeniem optymalnym, hamującym próchnicę, a nie progiem wywołującym
fluorozę. Fluoroza jest zjawiskiem swoistym dla okresu mineralizacji zębów,
a więc dotyczy przede wszystkim dzieci, a nie dorosłych, u których zęby są
już w pełni zmineralizowane.

PROJEKT:
encja: zależność między stężeniem fluoru w wodzie a ryzykiem fluorozy zębów
dowód: [9.6] "Przy stężeniu fluoru w wodzie wyższym od 2 mg/litr może powstać szkliwo plamkowe (łagodna lub umiarkowana fluoroza), jeśli zwiększony dowóz tego pierwiastka przypada na okres mineralizacji zębów."
A: mutacja=kierunek, odwrócony próg stężenia | kotwica=zakres WHO (0,5–1 mg/litr) jest realną, znaną wartością z tego samego akapitu | granica=[9.6] "przy stężeniu fluoru w wodzie wyższym od 2 mg/litr może powstać szkliwo plamkowe" — fluoroza wiąże się z wysokim, nie niskim stężeniem
B: mutacja=charakter-relacji, fałszywe zrównanie ryzyka niezależnie od stężenia | kotwica=obie wartości graniczne (0,5 i 3,2 mg/litr) pochodzą z tego samego materiału | granica=[9.6] "Przy stężeniu fluoru w wodzie wyższym od 2 mg/litr może powstać szkliwo plamkowe" — ryzyko rośnie ze stężeniem, nie jest stałe
C: KLUCZ
D: mutacja=warunek, fałszywe ograniczenie do dorosłych | kotwica=fluoroza jest realnym, opisanym w materiale zjawiskiem | granica=[9.6] "jeśli zwiększony dowóz tego pierwiastka przypada na okres mineralizacji zębów" — dotyczy dzieci, nie dorosłych
E: mutacja=próg i kwantyfikator, zaniżony próg z fałszywą pewnością „zawsze” | kotwica=0,5 mg/litr to realna wartość progowa WHO z tego samego akapitu | granica=[9.6] "Przy stężeniu fluoru w wodzie wyższym od 2 mg/litr może powstać szkliwo plamkowe" — próg to 2 mg/litr, nie 0,5 mg/litr

---

ID: ZAC09-055
TEMAT: ZAC-09
TYP: T-ZEST
POZIOM: trudne

PYTANIE:
Oceń poprawność stwierdzeń dotyczących kontaktowych metod profilaktyki
fluorkowej:

1) Pędzlowanie preparatami fluorkowymi wykonuje wyłącznie sam pacjent w warunkach domowych, bez udziału personelu stomatologicznego.
2) Lakiery fluorkowe utrzymują się na powierzchni szkliwa od kilku godzin do kilku dni.
3) Szczotkowanie zębów metodą Berggrena i Wellandera roztworem fluorku sodu stosuje się u dzieci już od 2. roku życia.
4) Płukanie roztworami fluorków metodą Torella zapewnia redukcję próchnicy do 35%.
5) Podczas szczotkowania i płukania preparatami fluoru dzieci powinny połykać niewielką ilość płynu, by wzmocnić działanie fluoru.

A. 1 i 2
B. żadne z wymienionych
C. 2 i 3
D. 2 i 4
E. 2, 3 i 5

KLUCZ: d

WYJAŚNIENIE:
Lakiery fluorkowe utrzymują się na powierzchni szkliwa **od kilku godzin do
kilku dni**, a płukanie roztworami fluorków metodą Torella zapewnia
redukcję próchnicy **do 35%**. Pędzlowanie preparatami fluorkowymi
wykonuje **lekarz stomatolog lub higienistka**, a nie sam pacjent w domu, a
szczotkowanie metodą Berggrena i Wellandera stosuje się dopiero od
**6. roku życia**, nie od drugiego. Dzieci nie powinny przy tym połykać
płynu podczas szczotkowania czy płukania preparatami fluoru, ponieważ
połknięty nadmiar fluoru nie wzmacnia, lecz jedynie zwiększa ryzyko
działań niepożądanych.

PROJEKT:
encja: kontaktowe (miejscowe) metody profilaktyki fluorkowej — wykonawcy, czas trwania, wiek stosowania
dowód: [9.7] "Wcieranie w zęby roztworów, żeli i lakierów fluorkowych przeprowadza lekarz stomatolog lub higienistka (przeszkolona asystentka) w gabinecie."
prawda: 2, 4
fałsz: 1 — [9.7] "Wcieranie w zęby roztworów, żeli i lakierów fluorkowych przeprowadza lekarz stomatolog lub higienistka (przeszkolona asystentka) w gabinecie."; 3 — [9.7] "Metodę tę stosuje się u dzieci od 6. roku życia."; 5 — [9.7] "dzieci nie powinny połykać płynu"
A: mutacja=podmiana pozycji 4 na 1 | kotwica=pozycja 2 jest prawdziwa | granica=[9.7] "Wcieranie w zęby roztworów, żeli i lakierów fluorkowych przeprowadza lekarz stomatolog lub higienistka" — pozycja 1 fałszywa
B: mutacja=usunięcie pozycji 2, 4 | kotwica=„żadne z wymienionych” bywa kuszącą odpowiedzią przy złożonych pytaniach | granica=pozycje 2 i 4 są prawdziwe, więc odpowiedź „żadne” jest błędna
C: mutacja=podmiana pozycji 4 na 3 | kotwica=pozycja 2 jest prawdziwa | granica=[9.7] "Metodę tę stosuje się u dzieci od 6. roku życia." — pozycja 3 fałszywa (bliski sąsiad liczbowy)
D: KLUCZ
E: mutacja=podmiana pozycji 4 na 3, 5 | kotwica=pozycja 2 jest prawdziwa | granica=[9.7] "Metodę tę stosuje się u dzieci od 6. roku życia" oraz "dzieci nie powinny połykać płynu" — obie dodane pozycje fałszywe
długości opcji: [0, 2, 2, 2, 3]

---

ID: ZAC09-056
TEMAT: ZAC-09
TYP: T-UZUP
POZIOM: trudne

PYTANIE:
Prawidłowa chronologia rozwoju fluorkowania wody pitnej to:

A. 1945 (Grand Rapids, USA) → 1952 (Europa) → 1967 (Wrocław, Polska) → 1996 (zamknięcie ostatniej stacji dla Wrocławia)
B. 1952 (Grand Rapids, USA) → 1945 (Europa) → 1996 (Wrocław, Polska) → 1967 (zamknięcie ostatniej stacji dla Wrocławia)
C. 1967 (Grand Rapids, USA) → 1996 (Europa) → 1945 (Wrocław, Polska) → 1952 (zamknięcie ostatniej stacji dla Wrocławia)
D. 1945 (Grand Rapids, USA) → 1967 (Europa) → 1952 (Wrocław, Polska) → 1996 (zamknięcie ostatniej stacji dla Wrocławia)
E. 1996 (Grand Rapids, USA) → 1967 (Europa) → 1952 (Wrocław, Polska) → 1945 (zamknięcie ostatniej stacji dla Wrocławia)

KLUCZ: a

WYJAŚNIENIE:
Fluorkowanie wody wprowadzono najpierw w **1945 roku** w Grand Rapids w
Stanach Zjednoczonych, a od **1952 roku** rozpowszechniło się w Europie. W
Polsce fluorkowanie wody pitnej rozpoczęto we Wrocławiu w **1967 roku**, a
ostatnią stację fluorkowania dla części tego miasta zamknięto w
**1996 roku**. Każda zamiana kolejności tych czterech dat zaburza
rzeczywisty, chronologiczny przebieg wdrażania tej metody profilaktyki.

PROJEKT:
encja: chronologia wdrażania fluorkowania wody pitnej
dowód: [9.6] "Fluorkowanie wody wprowadzono w 1945 roku w miejscowości Grand Rapids w Stanach Zjednoczonych i niedługo potem w Kanadzie, a od 1952 roku w Europie."
A: KLUCZ
B: mutacja=permutacja dat, zamiana 1945↔1952 oraz 1967↔1996 | kotwica=wszystkie cztery daty są realnymi wydarzeniami z tego samego akapitu | granica=[9.6] "Fluorkowanie wody wprowadzono w 1945 roku... a od 1952 roku w Europie" — kolejność jest odwrotna
C: mutacja=permutacja dat, przesunięcie o dwie pozycje | kotwica=te same cztery daty w innej kolejności brzmią jak wiarygodna alternatywa | granica=[9.6] "W Polsce fluorkowanie wody pitnej rozpoczęto w 1967 roku we Wrocławiu" — 1967 dotyczy Wrocławia, nie Grand Rapids
D: mutacja=permutacja dat, zamiana 1952↔1967 | kotwica=obie daty środkowe (Europa i Wrocław) łatwo pomylić kolejnością | granica=[9.6] "a od 1952 roku w Europie" poprzedza "W Polsce fluorkowanie wody pitnej rozpoczęto w 1967 roku"
E: mutacja=permutacja dat, pełne odwrócenie sekwencji | kotwica=te same cztery daty w odwrotnym kierunku brzmią jak naturalna alternatywa | granica=sekwencja biegnie chronologicznie od 1945 do 1996, nie odwrotnie

---

ID: ZAC09-057
TEMAT: ZAC-09
TYP: T-OCEN
POZIOM: średnie

PYTANIE:
Wskazaniem do zastosowania najdroższej, profesjonalnej metody profilaktyki
fluorkowej jest przede wszystkim:

A. niska cena preparatów fluorkowych stosowanych w warunkach domowych
B. brak dostępu pacjenta do jakiejkolwiek innej formy profilaktyki fluorkowej
C. wysokie ryzyko próchnicy, wiek młodzieńczy lub niepełnosprawność pacjenta
D. wyłącznie życzenie pacjenta niepoparte oceną ryzyka próchnicy
E. konieczność jednoczesnego stosowania więcej niż jednej metody fluorkowania endogennego

KLUCZ: c

WYJAŚNIENIE:
Najdroższe, profesjonalne metody profilaktyki fluorkowej powinny być
stosowane przede wszystkim u osób z **wysokim ryzykiem próchnicy**, u
**młodzieży** oraz u **niepełnosprawnych**. Niska cena preparatów domowych
i sam brak dostępu do innej formy profilaktyki nie są wskazaniami do
wyboru metody profesjonalnej, podobnie jak samo życzenie pacjenta bez
oceny ryzyka. Jednoczesne stosowanie więcej niż jednej metody fluorkowania
endogennego jest wręcz przeciwwskazane na tym samym terenie.

PROJEKT:
encja: wskazania do profesjonalnej, kontaktowej profilaktyki fluorkowej
dowód: [9.6] "Najdroższe są metody profesjonalnej profilaktyki, która powinna być stosowana przede wszystkim u osób z wysokim ryzykiem próchnicy, u młodzieży i u niepełnosprawnych."
A: mutacja=kryterium, fałszywe uzasadnienie niską ceną | kotwica=ekonomia metod jest realnym elementem materiału | granica=[9.6] "Najdroższe są metody profesjonalnej profilaktyki" — metoda profesjonalna jest droga, nie tania
B: mutacja=kryterium, podmiana na brak dostępu do innej metody | kotwica=dostępność metod jest realnym elementem organizacji profilaktyki | granica=[9.6] "powinna być stosowana przede wszystkim u osób z wysokim ryzykiem próchnicy, u młodzieży i u niepełnosprawnych" — kryterium to ryzyko, nie brak alternatyw
C: KLUCZ
D: mutacja=kryterium, podmiana na samo życzenie pacjenta | kotwica=decyzja pacjenta jest realnym elementem praktyki klinicznej | granica=[9.6] "powinna być stosowana przede wszystkim u osób z wysokim ryzykiem próchnicy" — kryterium to ocena ryzyka, nie samo życzenie
E: mutacja=kryterium, podmiana na łączenie metod endogennych | kotwica=zasada dotycząca liczby metod endogennych jest realnym elementem materiału | granica=[9.6] "Nie należy stosować na danym terenie więcej niż jednej metody fluorkowania endogennego (systemowego)."

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

All poprawki zastosowane. Uruchamiam pełny audyt tej porcji.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Edit]_

_[Claude used Bash]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Bash]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Batch01 Tury 3 czysty (0 błędów, 21/21 cytatów potwierdzonych). Lecę z batch02 (wiersze 9-16, pytania 058-065).

_[Claude used Bash]_

**Claude created `zac09-t3-batch02.txt`**

```
ID: ZAC09-058
TEMAT: ZAC-09
TYP: T-UZUP
POZIOM: bardzo trudne

PYTANIE:
Pacjent powyżej 16. roku życia, z aparatem ortodontycznym stałym, u którego
mimo regularnego szczotkowania standardową pastą fluorkową utrzymują się
początkowe zmiany próchnicowe, powinien otrzymać zalecenie stosowania
pasty do zębów o stężeniu fluoru:

A. 500 ppm, jak u dzieci w wieku 6–24 miesięcy o niskim ryzyku próchnicy
B. 1000 ppm, jak u dzieci w wieku 2–6 lat
C. 1450 ppm, jak u osób powyżej 6. roku życia bez dodatkowych czynników ryzyka
D. sięgającym 1,1%, czyli 5000 ppm
E. dowolnym, ponieważ obecność aparatu ortodontycznego nie wpływa na dobór stężenia fluoru w paście

KLUCZ: d

WYJAŚNIENIE:
Osobom, u których mimo regularnego szczotkowania standardową pastą
fluorkową utrzymują się początkowe zmiany próchnicowe, stomatolog może
zalecić pastę o **wysokiej zawartości fluoru, sięgającej 1,1% (5000 ppm)**.
Do tej grupy zalicza się m.in. pacjentów powyżej 16. roku życia oraz osoby
ze stałymi aparatami ortodontycznymi — a więc dokładnie profil opisany w
pytaniu. Standardowe stężenia 500, 1000 i 1450 ppm są właściwe dla niższego
ryzyka i młodszego wieku, a twierdzenie o dowolności stężenia pomija realny
wpływ ryzyka próchnicy i obecności aparatu na dobór pasty.

PROJEKT:
encja: dobór stężenia fluoru w paście u pacjenta z wysokim ryzykiem próchnicy i aparatem ortodontycznym
dowód: [9.7] "stomatolog może zalecić stosowanie past z wysoką zawartością fluoru, sięgającą 1,1%, czyli 5000 ppm"
A: mutacja=stężenie, podmiana na najniższe z tabeli 9.5 | kotwica=500 ppm to realna wartość dla innej grupy ryzyka | granica=[9.7] "z obniżoną koordynacją motoryczną (niepełnosprawni) lub ze stałymi aparatami ortodontycznymi" — pacjent należy do grupy wysokiego ryzyka, nie niskiego
B: mutacja=stężenie, podmiana na wartość dla dzieci 2–6 lat | kotwica=1000 ppm to realna wartość z tabeli dla innej grupy wiekowej | granica=[9.7] "pacjentów powyżej 16. roku życia" — opisany pacjent nie należy do tej grupy wiekowej
C: mutacja=stężenie, podmiana na standardową wartość dla >6 lat bez czynników ryzyka | kotwica=1450 ppm to realna standardowa wartość z tabeli | granica=[9.7] "Osobom, u których powstają początkowe zmiany próchnicowe mimo codziennego regularnego używania standardowych fluorkowych past" — standardowe stężenie już zawiodło
D: KLUCZ
E: mutacja=warunek, fałszywy brak wpływu aparatu ortodontycznego na dobór pasty | kotwica=aparat ortodontyczny jest realnym, wymienionym czynnikiem ryzyka | granica=[9.7] "z obniżoną koordynacją motoryczną (niepełnosprawni) lub ze stałymi aparatami ortodontycznymi"

---

ID: ZAC09-059
TEMAT: ZAC-09
TYP: T-UZUP
POZIOM: bardzo trudne

PYTANIE:
W regionie, w którym niemożliwe jest fluorkowanie wody pitnej, naturalna
zawartość fluoru w wodzie jest niska, a produkcja soli kuchennej jest
scentralizowana, Światowa Organizacja Zdrowia zaleca wprowadzenie w
pierwszej kolejności:

A. fluorkowanej soli kuchennej
B. fluorkowanego mleka podawanego dzieciom w szkołach
C. tabletek fluorkowych Fluodar podawanych indywidualnie wszystkim mieszkańcom regionu
D. profesjonalnego pędzlowania zębów preparatami fluorkowymi u całej populacji regionu
E. jednoczesnego wprowadzenia fluorkowania soli kuchennej i fluorkowanego mleka szkolnego, ponieważ połączenie dwóch metod endogennych działa synergistycznie i przynosi większą redukcję próchnicy niż zastosowanie tylko jednej z nich, nawet przy spełnionych warunkach zalecanych dla samego fluorkowania soli

KLUCZ: a

WYJAŚNIENIE:
WHO zaleca wprowadzenie **fluorkowanej soli kuchennej** właśnie w sytuacji
braku możliwości fluorkowania wody, niskiej naturalnej zawartości fluoru w
wodzie i scentralizowanej produkcji soli — a więc dokładnie w warunkach
opisanych w pytaniu. Fluorkowanie mleka jest metodą trudną i kosztowną,
stosowaną głównie w szkołach, a nie zalecaną w pierwszej kolejności dla
całych regionów, a tabletki fluorkowe i profesjonalne pędzlowanie to metody
indywidualne lub profesjonalne, nie systemowe zalecenia populacyjne WHO.
Łączenie dwóch metod fluorkowania endogennego na tym samym terenie jest
wprost niewskazane, niezależnie od pozornej synergii.

PROJEKT:
encja: wskazania WHO do wprowadzenia fluorkowania soli kuchennej
dowód: [9.6] "Światowa Organizacja Zdrowia zaleca wprowadzenie fluorkowanej soli w razie braku możliwości fluorkowania wody, niskiej naturalnej zawartości fluoru w wodzie i scentralizowanej produkcji soli."
A: KLUCZ
B: mutacja=metoda, podmiana na fluorkowanie mleka | kotwica=fluorkowanie mleka to realna, opisana metoda endogenna | granica=[9.6] "Fluorkowanie mleka jest bardzo trudne i kosztowne, dlatego nie znajduje szerokiego zastosowania"
C: mutacja=metoda, podmiana na tabletki fluorkowe dla całej populacji | kotwica=tabletki Fluodar to realny, opisany preparat | granica=[9.6] "W okolicach o stężeniu fluorków w wodzie niższym od optymalnego lub śladowym dobrą metodą zapobiegania próchnicy jest stosowanie tabletek fluorkowych" — metoda indywidualna, nie zalecenie WHO dla całej populacji
D: mutacja=metoda, podmiana na profesjonalne pędzlowanie całej populacji | kotwica=pędzlowanie to realna, opisana metoda kontaktowa | granica=[9.7] "Wcieranie w zęby roztworów, żeli i lakierów fluorkowych przeprowadza lekarz stomatolog lub higienistka" — metoda indywidualna lub profesjonalna, nie systemowa
E: mutacja=metoda, fałszywe połączenie dwóch metod endogennych | kotwica=obie metody (sól, mleko) są realnymi, opisanymi metodami endogennymi | granica=[9.7] "Nie należy stosować na danym terenie więcej niż jednej metody fluorkowania endogennego (systemowego)."

---

ID: ZAC09-060
TEMAT: ZAC-09
TYP: T-UZUP
POZIOM: bardzo trudne

PYTANIE:
Wskazaniem do podania mniejszej tabletki Zymafluor (0,55 mg NaF, ok.
0,25 mg F–) zgodnie z zaleceniami European Academy of Paediatric Dentistry
jest wiek dziecka wynoszący:

A. 0–24 miesiące, przy zalecanej dziennej dawce fluoru równej zero
B. 2–6 lat
C. 7–18 lat, przy zalecanej dziennej dawce fluoru wynoszącej 0,50 mg
D. powyżej 18 lat, poza zakresem tabeli zaleceń EAPD
E. dowolny, pod warunkiem że stężenie fluoru w wodzie pitnej przekracza 0,3 mg/litr, ponieważ wówczas dawkowanie tabletkowe ustala się indywidualnie na podstawie oznaczenia stężenia związków fluoru w wodzie przez regionalne władze sanitarne, niezależnie od wieku dziecka

KLUCZ: b

WYJAŚNIENIE:
Zgodnie z tabelą zaleceń EAPD, dzieciom w wieku **2–6 lat** przypisana jest
dzienna dawka fluoru **0,25 mg**, czyli dokładnie ta, którą zapewnia
mniejsza tabletka Zymafluor. Dzieciom w wieku 0–24 miesięcy zalecana dawka
wynosi zero, a w wieku 7–18 lat już 0,50 mg — czyli dawkę zapewnianą przez
tabletkę większą, nie mniejszą. Tabela EAPD nie obejmuje wieku powyżej 18
lat, a dawkowanie tabletkowe nie jest ustalane dowolnie na podstawie
samego stężenia fluoru w wodzie — obowiązuje konkretny podział wiekowy
niezależnie od tego stężenia.

PROJEKT:
encja: dawkowanie tabletek fluorkowych Zymafluor wg tabeli EAPD
dowód: [9.6] "2–6 lat 0,25 mg"
A: mutacja=grupa wiekowa, podmiana na najmłodszą grupę (0 mg) | kotwica=0–24 miesiące to realna, pierwsza grupa wiekowa tabeli | granica=[9.6] "0–24 miesięcy 0" — dawka zerowa, nie 0,25 mg
B: KLUCZ
C: mutacja=grupa wiekowa, podmiana na starszą grupę (0,50 mg) | kotwica=7–18 lat to realna, trzecia grupa wiekowa tabeli, odpowiadająca większej tabletce | granica=[9.6] "7–18 lat 0,50 mg" — to dawka większej tabletki (1,0 mg F–), nie mniejszej
D: mutacja=grupa wiekowa, fałszywe rozszerzenie poza zakres tabeli | kotwica=tabela rzeczywiście ma górną granicę wiekową | granica=[9.6] "0–24 miesięcy 0 2–6 lat 0,25 mg 7–18 lat 0,50 mg" — tabela kończy się na 18. roku życia, bez osobnej kategorii dla dorosłych
E: mutacja=warunek, fałszywa dowolność dawkowania niezależna od wieku | kotwica=stężenie fluoru w wodzie (< 0,3 mg/litr) jest realnym warunkiem stosowania tabeli | granica=[9.6] "Wiek Zalecana dzienna dawka fluoru" — dawkowanie zależy od konkretnego przedziału wiekowego, nie jest dowolne

---

ID: ZAC09-061
TEMAT: ZAC-09
TYP: T-ZEST
POZIOM: bardzo trudne

PYTANIE:
Oceń poprawność stwierdzeń dotyczących zasad stosowania past fluorkowych:

1) Dzieci do 6. roku życia powinny stosować pasty fluorkowe samodzielnie, bez nadzoru rodziców, w celu wyrobienia nawyku higienicznego.
2) Zgodnie z zaleceniem Komisji Europejskiej maksymalna zawartość fluoru w pastach sprzedawanych bez recepty wynosi 0,15%, czyli 1500 ppm.
3) Osobom z początkowymi zmianami próchnicowymi mimo regularnego stosowania standardowych past fluorkowych stomatolog może zalecić pasty z wysoką zawartością fluoru, sięgającą 1,1% (5000 ppm).
4) Podział profilaktyki fluorkowej na metody endogenne i egzogenne nie jest ścisły, ponieważ fluorkowanie wody lub soli działa również egzogennie na uzębienie przez ślinę.
5) Zbiorowe szczotkowanie lub płukanie jamy ustnej roztworami i żelami fluorkowymi nigdy nie powinno być prowadzone u dzieci poniżej 5 lat.

A. 2, 3, 4 i 5
B. 3 i 4
C. 1, 3, 4 i 5
D. tylko 1
E. 1, 2, 3 i 4

KLUCZ: a

WYJAŚNIENIE:
Maksymalna zawartość fluoru w pastach sprzedawanych bez recepty wynosi
zgodnie z zaleceniem Komisji Europejskiej **0,15% (1500 ppm)**, a osobom z
utrzymującymi się zmianami próchnicowymi stomatolog może zalecić pastę o
stężeniu sięgającym **1,1% (5000 ppm)**. Podział na metody endogenne i
egzogenne nie jest ścisły, a zbiorowe szczotkowanie lub płukanie
preparatami fluorkowymi nigdy nie powinno być prowadzone u dzieci poniżej
**5 lat**. Dzieci do 6. roku życia nie powinny natomiast stosować past
fluorkowych samodzielnie — wymagają nadzoru rodziców, właśnie ze względu na
ryzyko połknięcia pasty i rozwoju fluorozy.

PROJEKT:
encja: zasady stosowania past fluorkowych — stężenia, nadzór, podział metod
dowód: [9.7] "dzieci do 6. roku życia nie powinny stosować past fluorkowych same, lecz pod nadzorem rodziców"
prawda: 2, 3, 4, 5
fałsz: 1 — [9.7] "dzieci do 6. roku życia nie powinny stosować past fluorkowych same, lecz pod nadzorem rodziców"
A: KLUCZ
B: mutacja=usunięcie pozycji 2, 5 | kotwica=pozycje 3, 4 są prawdziwe | granica=pomija dwie dodatkowe prawdziwe pozycje (2 i 5)
C: mutacja=podmiana pozycji 2 na 1 | kotwica=pozycje 3, 4, 5 są prawdziwe | granica=[9.7] "dzieci do 6. roku życia nie powinny stosować past fluorkowych same, lecz pod nadzorem rodziców" — pozycja 1 fałszywa
D: mutacja=podmiana pozycji 2, 3, 4, 5 na 1 | kotwica=pozycja 1 brzmi jak realistyczne zalecenie dotyczące samodzielności dzieci | granica=[9.7] "nie powinny stosować past fluorkowych same, lecz pod nadzorem rodziców" — dokładne zaprzeczenie pozycji 1
E: mutacja=podmiana pozycji 5 na 1 | kotwica=pozycje 2, 3, 4 są prawdziwe | granica=[9.7] "dzieci do 6. roku życia nie powinny stosować past fluorkowych same" — pozycja 1 fałszywa
długości opcji: [1, 2, 4, 4, 4]

---

ID: ZAC09-062
TEMAT: ZAC-09
TYP: T-OCEN
POZIOM: trudne

PYTANIE:
Nieprawidłową oceną zależności między sposobem przyjmowania fluoru z
tabletek a rodzajem jego działania na zęby jest stwierdzenie, że:

A. połykanie śliny zawierającej rozpuszczone jony fluoru warunkuje działanie wewnętrzne na szkliwo zębów jeszcze niewyrzniętych
B. opłukiwanie śliną szkliwa zębów już wyrzniętych zapewnia działanie zewnętrzne jonów fluoru, zwane posterupcyjnym
C. połykanie śliny zawierającej rozpuszczone jony fluoru warunkuje wyłącznie działanie zewnętrzne (posterupcyjne) na zęby już wyrznięte
D. działanie przederupcyjne fluoru dotyczy zębów jeszcze niewyrzniętych, w przeciwieństwie do działania posterupcyjnego
E. fluorkowanie kontaktowe (miejscowe) obejmuje działanie posterupcyjne jonów fluoru na powierzchnię już wyrzniętych zębów

KLUCZ: c

WYJAŚNIENIE:
Połykanie śliny zawierającej rozpuszczone jony fluoru warunkuje działanie
**wewnętrzne, przederupcyjne** — na szkliwo zębów jeszcze niewyrzniętych, a
nie działanie zewnętrzne na zęby już wyrznięte. Opłukiwanie śliną szkliwa
zębów wyrzniętych zapewnia z kolei działanie **zewnętrzne, posterupcyjne**,
będące istotą fluorkowania kontaktowego (miejscowego). Odwrócenie tej
zależności — przypisanie połykaniu śliny działania posterupcyjnego zamiast
przederupcyjnego — jest sprzeczne z opisanym mechanizmem.

PROJEKT:
encja: przederupcyjne i posterupcyjne działanie fluoru z tabletek
dowód: [9.6] "Połykanie śliny zawierającej rozpuszczone jony fluoru warunkuje działanie wewnętrzne na szkliwo zębów jeszcze niewyrzniętych (działanie przederupcyjne)."
A: mutacja=brak (prawdziwe) | kotwica=zgodne ze źródłem | granica=nie dotyczy
B: mutacja=brak (prawdziwe) | kotwica=zgodne ze źródłem | granica=nie dotyczy
C: KLUCZ (fałszywe) | mutacja=kierunek, odwrócony rodzaj działania połykania śliny | kotwica=połykanie śliny faktycznie warunkuje jakiś rodzaj działania fluoru, tylko przeciwny | granica=[9.6] "Połykanie śliny zawierającej rozpuszczone jony fluoru warunkuje działanie wewnętrzne na szkliwo zębów jeszcze niewyrzniętych (działanie przederupcyjne)."
D: mutacja=brak (prawdziwe) | kotwica=zgodne ze źródłem | granica=nie dotyczy
E: mutacja=brak (prawdziwe) | kotwica=zgodne ze źródłem | granica=nie dotyczy

---

ID: ZAC09-063
TEMAT: ZAC-09
TYP: T-OCEN
POZIOM: bardzo trudne

PYTANIE:
Nieprawidłową oceną zależności między częstotliwością a rodzajem
stosowanej metody kontaktowej profilaktyki fluorkowej jest stwierdzenie,
że:

A. roztwory i żele fluorkowe pędzluje się zwykle 5–10 razy w roku co 2 tygodnie, a roztwory fluorku cyny(II) rzadziej — 1 lub 2 razy w roku
B. lakiery fluorkowe wymagają aplikacji częściej niż roztwory i żele, ponieważ ich działanie na powierzchni szkliwa utrzymuje się krócej
C. lakiery fluorkowe pędzluje się przynajmniej 2 razy w roku, a mimo to utrzymują się na powierzchni szkliwa od kilku godzin do kilku dni
D. szczotkowanie metodą Berggrena i Wellandera przeprowadza się 5–10 razy w roku w odstępach 2-tygodniowych
E. częstotliwość płukania roztworem fluorku sodu metodą Torella wynosi co tydzień lub co 2 tygodnie w ciągu całego roku szkolnego, co przy 15–30 płukaniach rocznie czyni tę metodę jedną z bardziej ekonomicznych spośród opisanych metod kontaktowych, mimo relatywnie niższej redukcji próchnicy sięgającej do 35%

KLUCZ: b

WYJAŚNIENIE:
Lakiery fluorkowe aplikuje się rzadziej niż roztwory i żele — **przynajmniej
2 razy w roku**, podczas gdy roztwory i żele pędzluje się **5–10 razy w
roku co 2 tygodnie** (roztwory fluorku cyny(II) jeszcze rzadziej, 1–2 razy
w roku). Dzieje się tak mimo że lakiery utrzymują się na powierzchni
szkliwa **dłużej**, bo od kilku godzin do kilku dni, co pozwala na rzadszą
aplikację, a nie odwrotnie. Odwrócenie tej zależności — twierdzenie, że
lakiery wymagają częstszej aplikacji z powodu krótszego działania — jest
sprzeczne z rzeczywistą relacją między czasem utrzymywania się preparatu a
częstotliwością jego stosowania.

PROJEKT:
encja: częstotliwość stosowania różnych preparatów w kontaktowej profilaktyce fluorkowej
dowód: [9.7] "Zabiegi pędzlowania roztworami i żelami przeprowadza się 5–10 razy w roku co 2 tygodnie (roztwory fluorku cyny(II) 1 lub 2 razy w roku), lakierami fluorkowymi zaś przynajmniej 2 razy w roku."
A: mutacja=brak (prawdziwe) | kotwica=zgodne ze źródłem | granica=nie dotyczy
B: KLUCZ (fałszywe) | mutacja=kierunek, odwrócona zależność między czasem utrzymywania się a częstotliwością aplikacji | kotwica=lakiery i roztwory rzeczywiście różnią się częstotliwością, tylko w przeciwnym kierunku | granica=[9.7] "lakierami fluorkowymi zaś przynajmniej 2 razy w roku" — rzadziej, nie częściej niż roztwory i żele
C: mutacja=brak (prawdziwe) | kotwica=zgodne ze źródłem | granica=nie dotyczy
D: mutacja=brak (prawdziwe) | kotwica=zgodne ze źródłem | granica=nie dotyczy
E: mutacja=brak (prawdziwe) | kotwica=zgodne ze źródłem | granica=nie dotyczy

---

ID: ZAC09-064
TEMAT: ZAC-09
TYP: T-ZEST
POZIOM: trudne

PYTANIE:
Oceń poprawność stwierdzeń dotyczących ogólnych zasad i kombinowania metod
profilaktyki fluorkowej:

1) Nie należy stosować na danym terenie więcej niż jednej metody fluorkowania endogennego (systemowego).
2) W kombinacji metod profilaktyki fluorkowej najbardziej ekonomiczne jest zastosowanie sposobów realizowanych przez zainteresowanych indywidualnie lub grupowo pod profesjonalnym nadzorem.
3) Najdroższe są metody profesjonalnej profilaktyki, stosowane przede wszystkim u osób z wysokim ryzykiem próchnicy, u młodzieży i u niepełnosprawnych.
4) W ostatnich latach przeważa pogląd, że korzystniejsze jest zapewnienie odpowiedniej ilości fluoru w okresie po wyrznięciu zębów metodami profilaktyki egzogennej (miejscowej).
5) Profilaktyka fluorkowa próchnicy rzadko jest oparta na jednej metodzie i przeważnie stanowi kombinację dwóch lub więcej metod.

A. 2, 3, 4 i 5
B. tylko 5
C. 1, 3, 4 i 5
D. wszystkie wymienione
E. 1, 2, 3 i 4

KLUCZ: d

WYJAŚNIENIE:
Wszystkie pięć stwierdzeń jest prawdziwych: nie należy stosować więcej niż
jednej metody fluorkowania **endogennego** na danym terenie, a najbardziej
ekonomiczne w kombinacji metod jest zastosowanie sposobów indywidualnych
lub grupowych pod nadzorem, podczas gdy metody **profesjonalne** są
najdroższe i zarezerwowane dla wysokiego ryzyka, młodzieży i
niepełnosprawnych. Aktualnie przeważa pogląd o korzyściach z fluoru
dostarczanego po wyrznięciu zębów metodami **egzogennymi**, a sama
profilaktyka fluorkowa rzadko opiera się na jednej metodzie — zwykle jest
**kombinacją** dwóch lub więcej sposobów.

PROJEKT:
encja: ogólne zasady i kombinowanie metod profilaktyki fluorkowej
dowód: [9.7] "Nie należy stosować na danym terenie więcej niż jednej metody fluorkowania endogennego (systemowego)."
prawda: 1, 2, 3, 4, 5
A: mutacja=usunięcie pozycji 1 | kotwica=pozycje 2, 3, 4, 5 są prawdziwe | granica=pomija dodatkową prawdziwą pozycję (1)
B: mutacja=usunięcie pozycji 1, 2, 3, 4 | kotwica=pozycja 5 sama w sobie jest prawdziwa | granica=pomija cztery dodatkowe prawdziwe pozycje
C: mutacja=usunięcie pozycji 2 | kotwica=pozycje 1, 3, 4, 5 są prawdziwe | granica=pomija dodatkową prawdziwą pozycję (2)
D: KLUCZ
E: mutacja=usunięcie pozycji 5 | kotwica=pozycje 1, 2, 3, 4 są prawdziwe | granica=pomija dodatkową prawdziwą pozycję (5)
długości opcji: [1, 4, 4, 4, 5]

---

ID: ZAC09-065
TEMAT: ZAC-09
TYP: T-OCEN
POZIOM: bardzo trudne

PYTANIE:
Różnica ekonomiczna i zasięg działania między fluorkowaniem wody pitnej a
profesjonalnym pędzlowaniem zębów preparatami fluorkowymi polega na tym,
że:

A. obie metody obejmują całą populację regionu przy zbliżonym koszcie jednostkowym na jednego mieszkańca
B. fluorkowanie wody jest metodą indywidualną i drogą, a pędzlowanie zębów — metodą populacyjną i tanią
C. obie metody są wykonywane wyłącznie przez lekarza stomatologa lub higienistkę w warunkach gabinetowych
D. fluorkowanie wody wymaga indywidualnej zgody każdego mieszkańca regionu, podczas gdy pędzlowanie zębów jest metodą w pełni zbiorową i bezobsługową
E. fluorkowanie wody obejmuje całą populację przy niskim koszcie jednostkowym, podczas gdy pędzlowanie jest metodą indywidualną, wykonywaną przez personel stomatologiczny, o wyższym koszcie jednostkowym

KLUCZ: e

WYJAŚNIENIE:
Fluorkowanie wody pitnej jest metodą **systemową**, obejmującą całą
populację regionu przy relatywnie niskim koszcie jednostkowym, podczas gdy
profesjonalne pędzlowanie zębów jest metodą **indywidualną**, wykonywaną
przez lekarza stomatologa lub higienistkę, a więc kosztowniejszą w
przeliczeniu na jednego pacjenta. To odwrotność przypisania metody drogiej
wodzie, a taniej i populacyjnej pędzlowaniu, jak i twierdzenia o zbliżonym
koszcie jednostkowym obu metod. Pędzlowanie nie jest też metodą
bezobsługową — zawsze wymaga udziału przeszkolonego personelu, w
przeciwieństwie do fluorkowania wody, które nie wymaga indywidualnej zgody
na każdy zabieg.

PROJEKT:
encja: różnice ekonomiczne i organizacyjne między fluorkowaniem wody a profesjonalnym pędzlowaniem
dowód: [9.7] "Wcieranie w zęby roztworów, żeli i lakierów fluorkowych przeprowadza lekarz stomatolog lub higienistka (przeszkolona asystentka) w gabinecie."
A: mutacja=charakter-relacji, fałszywe zrównanie kosztu i zasięgu obu metod | kotwica=obie metody rzeczywiście dotyczą profilaktyki fluorkowej | granica=[9.6] "8 z 10 największych miast w USA od lat ma fluorkowaną wodę" — fluorkowanie wody ma zasięg populacyjny, pędzlowanie indywidualny
B: mutacja=kierunek, odwrócone przypisanie cech ekonomicznych | kotwica=obie cechy (indywidualna/droga, populacyjna/tania) są realne, tylko przypisane odwrotnie | granica=[9.7] "Wcieranie w zęby roztworów, żeli i lakierów fluorkowych przeprowadza lekarz stomatolog lub higienistka" — to metoda indywidualna, nie populacyjna
C: mutacja=wykonawca, fałszywe zrównanie obu metod jako gabinetowych | kotwica=wykonywanie przez personel stomatologiczny jest realną cechą pędzlowania | granica=[9.6] "dodaje się fluor do wody w ilości 1 mg/litr" — fluorkowanie wody nie wymaga wizyty w gabinecie
D: mutacja=charakter-relacji, fałszywe wymaganie zgody indywidualnej i fałszywa bezobsługowość pędzlowania | kotwica=kwestia zgody i obsługi personelu są realnymi elementami organizacji obu metod | granica=[9.7] "przeprowadza lekarz stomatolog lub higienistka" — pędzlowanie wymaga obsługi personelu, nie jest bezobsługowe
E: KLUCZ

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

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Edit]_

_[Claude used Bash]_

Batch02 czysty (0 błędów twardych, oba ostrzeżenia kontekstowe — 064's "wszystkie wymienione" jest wiążące z zest_buildera). Lecę z ostatnią porcją Tury 3 (wiersze 17-24, pytania 066-073).

_[Claude used Bash]_

**Claude created `zac09-t3-batch03.txt`**

```
ID: ZAC09-066
TEMAT: ZAC-09
TYP: T-UZUP
POZIOM: bardzo trudne

PYTANIE:
W szkole podstawowej zlokalizowanej w rejonie o niskim stężeniu fluorków w
wodzie pitnej, gdzie fluorkowe pasty nie są powszechnie stosowane przez
uczniów, higienistka planuje wdrożenie nadzorowanego, grupowego
szczotkowania zębów preparatem fluorkowym. Zgodnie z aktualną praktyką
stosowaną obecnie w polskich szkołach podstawowych, zabieg ten powinien
być powtarzany:

A. 5–10 razy w roku w odstępach 2-tygodniowych, jak w klasycznej metodzie Berggrena i Wellandera
B. codziennie podczas każdej przerwy międzylekcyjnej, niezależnie od nadzoru higienistki
C. jednorazowo na początku roku szkolnego, z ewentualnym powtórzeniem po wystąpieniu ognisk próchnicy
D. 2 razy w roku, analogicznie do częstotliwości aplikacji lakierów fluorkowych
E. 6 razy w roku w odstępach 5-tygodniowych, mimo że historycznie, w latach 70. i 80. ubiegłego wieku, tę samą metodę stosowano znacznie częściej, bo 5–10 razy w roku, zanim częstotliwość zabiegu została zmodyfikowana w obecnie realizowanym programie szkolnym

KLUCZ: e

WYJAŚNIENIE:
Obecnie w polskich szkołach podstawowych realizuje się nadzorowane przez
higienistkę grupowe szczotkowanie zębów preparatem fluorkowym **6 razy w
roku w odstępach 5-tygodniowych**. Wcześniej, w latach 70. i 80. ubiegłego
wieku, tę samą metodę stosowano częściej — 5–10 razy w roku — ale ten
schemat nie jest już aktualną praktyką. Ani codzienne szczotkowanie podczas
przerw, ani jednorazowy zabieg na początku roku, ani częstotliwość
właściwa lakierom fluorkowym nie odpowiadają rzeczywiście stosowanemu
obecnie schematowi grupowego szczotkowania w szkołach.

PROJEKT:
encja: częstotliwość obecnie realizowanego grupowego szczotkowania fluorkowego w szkołach podstawowych
dowód: [9.7] "Obecnie w szkołach podstawowych realizuje się nadzorowane przez higienistkę grupowe szczotkowanie zębów preparatem fluorkowym 6 razy w roku w odstępach 5-tygodniowych."
A: mutacja=częstotliwość, podmiana na historyczny schemat metody Berggrena i Wellandera | kotwica=5–10 razy w roku co 2 tygodnie to realna, choć historyczna częstotliwość tej metody | granica=[9.7] "Szczotkowanie zębów 5–10 razy w ciągu roku roztworami lub żelami fluorkowymi było w latach 70. i 80. ubiegłego wieku najpowszechniej stosowaną metodą" — to nie obecna praktyka
B: mutacja=częstotliwość, fałszywe codzienne stosowanie bez nadzoru | kotwica=przerwy międzylekcyjne to realny element organizacji szkoły | granica=[9.7] "nadzorowane przez higienistkę grupowe szczotkowanie zębów preparatem fluorkowym 6 razy w roku" — zabieg jest nadzorowany i rzadszy niż codzienny
C: mutacja=częstotliwość, fałszywe jednorazowe stosowanie | kotwica=reagowanie na ogniska próchnicy brzmi jak rozsądna praktyka kliniczna | granica=[9.7] "6 razy w roku w odstępach 5-tygodniowych" — zabieg jest regularny, nie jednorazowy
D: mutacja=częstotliwość, podmiana na częstotliwość lakierów fluorkowych | kotwica=2 razy w roku to realna częstotliwość aplikacji lakierów, innej metody | granica=[9.7] "lakierami fluorkowymi zaś przynajmniej 2 razy w roku" — to częstotliwość lakierów, nie szczotkowania szkolnego
E: KLUCZ

---

ID: ZAC09-067
TEMAT: ZAC-09
TYP: T-ZEST
POZIOM: bardzo trudne

PYTANIE:
Oceń poprawność stwierdzeń dotyczących wskazań ogólnych do profilaktyki
fluorkowej:

1) Pasty fluorkowe mogą być stosowane przez wszystkich bez ograniczeń ilościowych, nawet w nadmiernych dawkach, bez ryzyka działań niepożądanych.
2) Szkolny program szczotkowania i płukania preparatami fluoru zaleca się głównie u dorosłych powyżej 40. roku życia.
3) Profesjonalne kontaktowe fluorkowanie jest przeciwwskazane u dzieci z wysokim ryzykiem próchnicy.
4) Profesjonalne kontaktowe fluorkowanie u dorosłych stosuje się wyłącznie profilaktycznie, niezależnie od wydzielania śliny.
5) Profesjonalne kontaktowe fluorkowanie powinno być stosowane m.in. u młodzieży w wieku 12–18 lat.

A. tylko 3
B. 1, 2, 3 i 5
C. tylko 5
D. tylko 4
E. 2 i 5

KLUCZ: c

WYJAŚNIENIE:
Profesjonalne kontaktowe fluorkowanie powinno być stosowane m.in. u
**młodzieży w wieku 12–18 lat**, a także u dzieci z wysokim ryzykiem
próchnicy i u dorosłych ze znacznym zmniejszeniem wydzielania śliny. Pasty
fluorkowe mogą być stosowane przez wszystkich kilka razy dziennie, ale z
wyraźnym zastrzeżeniem unikania nadmiaru, a szkolny program szczotkowania
i płukania fluorem dotyczy przede wszystkim dzieci i młodzieży, nie
dorosłych. Profesjonalne fluorkowanie nie jest przeciwwskazane przy
wysokim ryzyku próchnicy — wręcz przeciwnie, jest tam szczególnie wskazane
— a u dorosłych stosuje się je właśnie ze względu na zmniejszone
wydzielanie śliny, a nie niezależnie od tego czynnika.

PROJEKT:
encja: wskazania ogólne do profilaktyki fluorkowej — pasty, program szkolny, fluorkowanie profesjonalne
dowód: [9.7] "Profesjonalne kontaktowe fluorkowanie powinno być stosowane u dzieci z objawami wysokiego ryzyka próchnicy, u młodzieży w wieku 12–18 lat oraz u dorosłych ze znacznym zmniejszeniem wydzielania śliny i kserostomią"
prawda: 5
fałsz: 1 — [9.7] "Pasty fluorkowe do zębów mogą być stosowane przez wszystkich nawet kilka razy dziennie, niezależnie od stężenia fluorków w wodzie (oprócz nadmiaru)."; 2 — [9.7] "Szkolny program szczotkowania zębów i płukania preparatami fluoru zaleca się głównie u dzieci i młodzieży do 12. roku życia"; 3 — [9.7] "Profesjonalne kontaktowe fluorkowanie powinno być stosowane u dzieci z objawami wysokiego ryzyka próchnicy"; 4 — [9.7] "u dorosłych ze znacznym zmniejszeniem wydzielania śliny i kserostomią"
A: mutacja=podmiana pozycji 5 na 3 | kotwica=oba stwierdzenia dotyczą wskazań do fluorkowania profesjonalnego | granica=[9.7] "Profesjonalne kontaktowe fluorkowanie powinno być stosowane u dzieci z objawami wysokiego ryzyka próchnicy" — wysokie ryzyko jest wskazaniem, nie przeciwwskazaniem
B: mutacja=dodanie pozycji 1, 2, 3 | kotwica=cztery z pięciu pozycji brzmią jak realne, bliskie prawdy szczegóły | granica=pozycje 1, 2 i 3 są fałszywe względem opisanych zasad
C: KLUCZ
D: mutacja=podmiana pozycji 5 na 4 | kotwica=obie pozycje dotyczą wskazań u dorosłych | granica=[9.7] "u dorosłych ze znacznym zmniejszeniem wydzielania śliny i kserostomią" — to warunek, nie stosowanie niezależnie od wydzielania śliny
E: mutacja=dodanie pozycji 2 | kotwica=pozycja 5 jest prawdziwa | granica=[9.7] "Szkolny program szczotkowania zębów i płukania preparatami fluoru zaleca się głównie u dzieci i młodzieży do 12. roku życia" — nie u dorosłych powyżej 40. roku życia
długości opcji: [1, 1, 1, 2, 4]

---

ID: ZAC09-068
TEMAT: ZAC-09
TYP: T-UZUP
POZIOM: trudne

PYTANIE:
Fluorkowanie mleka jako metoda profilaktyki fluorkowej endogennej znajduje
zastosowanie przede wszystkim:

A. jako podstawowa metoda profilaktyki fluorkowej stosowana powszechnie w całej populacji dorosłych
B. u pacjentów ze stałymi aparatami ortodontycznymi, jako uzupełnienie pędzlowania preparatami fluorkowymi
C. w gabinecie stomatologicznym, jako profesjonalny zabieg wykonywany przez higienistkę
D. w regionach o wysokim naturalnym stężeniu fluoru w wodzie pitnej, jako metoda ograniczająca nadmierną podaż fluoru
E. u dzieci w szkołach, w ramach zorganizowanych działań profilaktycznych

KLUCZ: e

WYJAŚNIENIE:
Fluorkowanie mleka jest metodą trudną i kosztowną, dlatego nie znajduje
szerokiego zastosowania — takie mleko podaje się głównie **dzieciom w
szkołach**, w ramach zorganizowanych działań profilaktycznych. Nie jest to
więc podstawowa metoda dla całej populacji dorosłych, ani zabieg
gabinetowy wykonywany przez higienistkę, ani metoda przeznaczona dla
pacjentów z aparatami ortodontycznymi. Stosuje się ją tam, gdzie brakuje
fluoru, a nie w regionach o jego wysokim naturalnym stężeniu, gdzie
nadmiar fluoru byłby wręcz niepożądany.

PROJEKT:
encja: wskazania do fluorkowania mleka jako metody profilaktyki endogennej
dowód: [9.6] "Takie mleko podawane jest głównie dzieciom w szkołach w ramach działań profilaktycznych."
A: mutacja=zakres, podmiana grupy docelowej na dorosłych w całej populacji | kotwica=powszechność stosowania jest realną cechą innych metod fluorkowania endogennego (np. wody) | granica=[9.6] "Fluorkowanie mleka jest bardzo trudne i kosztowne, dlatego nie znajduje szerokiego zastosowania"
B: mutacja=grupa docelowa, podmiana na pacjentów z aparatami ortodontycznymi | kotwica=aparaty ortodontyczne są realnym elementem opisanym w innym miejscu materiału | granica=[9.6] "Takie mleko podawane jest głównie dzieciom w szkołach"
C: mutacja=miejsce wykonania, podmiana na gabinet stomatologiczny | kotwica=zabiegi gabinetowe wykonywane przez higienistkę są realną cechą innych metod (np. pędzlowania) | granica=[9.6] "Takie mleko podawane jest głównie dzieciom w szkołach w ramach działań profilaktycznych" — nie w gabinecie
D: mutacja=kontekst, podmiana na regiony o wysokim naturalnym stężeniu fluoru | kotwica=regionalne różnice w zawartości fluoru w wodzie są realnym elementem materiału | granica=[9.6] "W okolicach o stężeniu fluorków w wodzie niższym od optymalnego lub śladowym dobrą metodą zapobiegania próchnicy jest stosowanie tabletek fluorkowych" — metody endogenne uzupełniające stosuje się przy niedoborze, nie nadmiarze fluoru
E: KLUCZ

---

ID: ZAC09-069
TEMAT: ZAC-09
TYP: T-UZUP
POZIOM: bardzo trudne

PYTANIE:
Najmłodsze dziecko w gabinecie, które nie potrafi jeszcze ssać tabletki
fluorkowej, a jednocześnie wymaga systemowej suplementacji fluoru ze
względu na śladowe stężenie fluorków w miejscowej wodzie pitnej, powinno
otrzymać profilaktykę fluorkową endogenną w postaci:

A. tabletki Fluodar o zawartości 1 mg NaF, podawanej do rozgryzienia
B. tabletki Zymafluor o zawartości 2,20 mg NaF, przyjmowanej doustnie pod język
C. kropli fluorkowych Zyma-fluor
D. fluorkowanego mleka szkolnego podawanego w ilości 200 ml dziennie
E. połowy mniejszej tabletki Zymafluor rozkruszonej i wymieszanej z niewielką ilością mleka bezpośrednio przed podaniem, co zapewnia identyczną biodostępność fluoru jak przy podaniu kropli, przy jednoczesnym ułatwieniu połknięcia u najmłodszych dzieci

KLUCZ: c

WYJAŚNIENIE:
U najmłodszych dzieci, które nie potrafią jeszcze ssać tabletki,
najwygodniejsze są **krople fluorkowe Zyma-fluor**, a nie tabletki do
rozgryzienia czy ssania podjęzykowego, przeznaczone dla starszych dzieci.
Fluorkowane mleko szkolne nie jest metodą stosowaną u najmłodszych dzieci
indywidualnie w gabinecie, lecz zorganizowaną akcją szkolną. Rozkruszenie
tabletki i wymieszanie jej z mlekiem jest wręcz przeciwwskazane, ponieważ
fluor łączy się łatwo z wapniem zawartym w mleku, tworząc nieaktywny
fluorek wapnia, co obniża, a nie zachowuje biodostępność fluoru.

PROJEKT:
encja: dobór postaci suplementacji fluorkowej u najmłodszych dzieci niepotrafiących ssać tabletki
dowód: [9.6] "U najmłodszych dzieci, które nie potrafią ssać tabletki, bardzo wygodne są krople fluorkowe Zyma-fluor."
A: mutacja=postać, podmiana na tabletkę Fluodar do rozgryzienia | kotwica=tabletki Fluodar to realny, opisany preparat | granica=[9.6] "dzieciom starszym tabletkę doustnie... z zaleceniem powolnego ssania, bez rozgryzania" — rozgryzanie tabletek jest niewłaściwe niezależnie od wieku
B: mutacja=postać, podmiana na większą tabletkę Zymafluor doustnie | kotwica=tabletki Zymafluor są realnym, opisanym preparatem | granica=[9.6] "U najmłodszych dzieci, które nie potrafią ssać tabletki, bardzo wygodne są krople fluorkowe" — dziecko z pytania nie potrafi ssać tabletki
C: KLUCZ
D: mutacja=postać, podmiana na fluorkowane mleko szkolne | kotwica=fluorkowane mleko to realna, opisana metoda endogenna | granica=[9.6] "Takie mleko podawane jest głównie dzieciom w szkołach w ramach działań profilaktycznych" — nie indywidualnie najmłodszym dzieciom w gabinecie
E: mutacja=postać, fałszywe rozkruszenie tabletki z mlekiem jako zamiennik kropli | kotwica=równoważność mniejszej tabletki i 4 kropli jest realnym elementem materiału | granica=[9.6] "Nie należy rozpuszczać tabletek fluorkowych w mleku ani podawać go równocześnie z tabletką, gdyż fluor łączy się łatwo z wapniem zawartym w mleku, tworząc nieczynny w tym przypadku fluorek wapnia (CaF2)."

---

ID: ZAC09-070
TEMAT: ZAC-09
TYP: T-UZUP
POZIOM: trudne

PYTANIE:
Przyczyną zalecenia, by nie podawać tabletek fluorkowych rozpuszczonych w
mleku ani równocześnie z mlekiem, jest to, że:

A. fluor łatwo łączy się z wapniem zawartym w mleku, tworząc nieczynny w tym przypadku fluorek wapnia (CaF2)
B. fluor łatwo łączy się z laktozą zawartą w mleku, tworząc związek nierozpuszczalny w ślinie
C. mleko zawiera enzymy trawienne, które rozkładają jony fluoru zanim dotrą one do szkliwa zębów
D. temperatura mleka podawanego dzieciom obniża rozpuszczalność tabletek fluorkowych o ponad połowę
E. mleko zmienia odczyn (pH) śliny na silnie zasadowy, co całkowicie blokuje wchłanianie fluoru przez szkliwo

KLUCZ: a

WYJAŚNIENIE:
Tabletek fluorkowych nie należy podawać z mlekiem, ponieważ fluor **łatwo
łączy się z wapniem** zawartym w mleku, tworząc nieaktywny w tym przypadku
**fluorek wapnia (CaF2)**, który nie dostarcza już jonów fluoru do szkliwa
w takim samym stopniu. Mechanizm ten dotyczy wapnia, a nie laktozy,
enzymów trawiennych, temperatury mleka czy zmiany odczynu śliny na
zasadowy — żaden z tych czynników nie jest opisywanym powodem interakcji.
Pomylenie wapnia z innym, blisko powiązanym składnikiem mleka, jakim jest
laktoza, jest częstym błędem przy zapamiętywaniu tego mechanizmu.

PROJEKT:
encja: mechanizm interakcji tabletek fluorkowych z mlekiem
dowód: [9.6] "Nie należy rozpuszczać tabletek fluorkowych w mleku ani podawać go równocześnie z tabletką, gdyż fluor łączy się łatwo z wapniem zawartym w mleku, tworząc nieczynny w tym przypadku fluorek wapnia (CaF2)."
A: KLUCZ
B: mutacja=składnik mleka, podmiana wapnia na laktozę (bliski sąsiad składnikowy) | kotwica=laktoza to realny, choć inny składnik mleka | granica=[9.6] "fluor łączy się łatwo z wapniem zawartym w mleku" — nie z laktozą
C: mutacja=mechanizm, fałszywe działanie enzymów trawiennych | kotwica=mleko rzeczywiście zawiera różne składniki biologicznie czynne | granica=[9.6] "fluor łączy się łatwo z wapniem zawartym w mleku, tworząc nieczynny w tym przypadku fluorek wapnia (CaF2)" — mechanizm jest chemiczny (wapń), nie enzymatyczny
D: mutacja=mechanizm, fałszywe wyjaśnienie fizyczne (temperatura) | kotwica=warunki fizyczne podania tabletki są realnym elementem instrukcji klinicznej | granica=[9.6] "fluor łączy się łatwo z wapniem zawartym w mleku" — mechanizm jest chemiczny, nie termiczny
E: mutacja=mechanizm, fałszywe wyjaśnienie przez zmianę pH śliny | kotwica=pH środowiska jamy ustnej jest realnym, ważnym czynnikiem opisanym w innych fragmentach materiału | granica=[9.6] "fluor łączy się łatwo z wapniem zawartym w mleku, tworząc nieczynny w tym przypadku fluorek wapnia (CaF2)" — mechanizm dotyczy wapnia, nie pH śliny

---

ID: ZAC09-071
TEMAT: ZAC-09
TYP: T-UZUP
POZIOM: trudne

PYTANIE:
Związki fluoru dodawane do past fluorkowych stosowanych w warunkach
domowych to przede wszystkim:

A. 2% fluorek sodu, 4–10% fluorek cyny(II) oraz 2% zakwaszony fluorofosforan sodu
B. Fluor Protector, Duraphat i Bifluorid, stosowane w postaci lakierów fluorkowych
C. Fluoro-żel i Elmex Gelee, stosowane w postaci żeli o wysokim stężeniu fluoru
D. fluorek sodu, monofluorofosforan sodu, aminofluorki i fluorek cyny(II)
E. wyłącznie związki organiczne fluoru, takie jak preparaty Fluormex i Elmex Fluid, ponieważ związki nieorganiczne, mimo swojej skuteczności, są zarezerwowane wyłącznie do zabiegów wykonywanych profesjonalnie w gabinecie stomatologicznym przez lekarza lub higienistkę, a nigdy do stosowania w warunkach domowych przez pacjenta

KLUCZ: d

WYJAŚNIENIE:
Do past fluorkowych stosowanych w domu dodaje się przede wszystkim
**fluorek sodu, monofluorofosforan sodu, aminofluorki i fluorek
cyny(II)**. Silniejsze preparaty, takie jak 2% fluorek sodu, 4–10%
fluorek cyny(II) czy zakwaszony fluorofosforan sodu, a także lakiery
(Fluor Protector, Duraphat, Bifluorid) i żele (Fluoro-żel, Elmex Gelee)
należą natomiast do preparatów stosowanych profesjonalnie, w gabinecie.
Podział na związki organiczne i nieorganiczne nie pokrywa się przy tym z
podziałem na stosowanie domowe i profesjonalne — oba typy związków
występują w obu kontekstach.

PROJEKT:
encja: związki fluoru dodawane do past do zębów stosowanych w domu
dowód: [9.7] "Związkami fluoru dodawanymi do past są fluorek sodu, monofluorofosforan sodu, aminofluorki i fluorek cyny(II)."
A: mutacja=zbiór, podmiana na związki stosowane przy pędzlowaniu profesjonalnym | kotwica=wszystkie trzy związki są realnymi preparatami wymienionymi w materiale | granica=[9.7] "Do tego zabiegu stosuje się silniejsze preparaty fluorkowe: nieorganiczne lub organiczne roztwory: 2% fluorek sodu, 4–10% fluorek cyny(II), 2% zakwaszony fluorofosforan sodu" — to preparaty do zabiegu profesjonalnego, nie domowego
B: mutacja=zbiór, podmiana na nazwy handlowe lakierów fluorkowych | kotwica=wszystkie trzy nazwy są realnymi, opisanymi preparatami | granica=[9.7] "lakiery fluorkowe: Fluor Protector (0,1% F), Duraphat (2,26% F), Bifluorid (ok. 6% F)" — to preparaty do zabiegu profesjonalnego
C: mutacja=zbiór, podmiana na nazwy handlowe żeli fluorkowych | kotwica=obie nazwy są realnymi, opisanymi preparatami | granica=[9.7] "żele fluorkowe: Fluoro-żel, Elmex Gelee (1–1,25%)" — to preparaty do zabiegu profesjonalnego
D: KLUCZ
E: mutacja=zbiór, fałszywe ograniczenie wyłącznie do związków organicznych | kotwica=Fluormex i Elmex Fluid to realne, opisane preparaty organiczne | granica=[9.7] "Związkami fluoru dodawanymi do past są fluorek sodu, monofluorofosforan sodu, aminofluorki i fluorek cyny(II)." — wśród nich fluorek sodu i cyny(II) to związki nieorganiczne

---

ID: ZAC09-072
TEMAT: ZAC-09
TYP: T-OCEN
POZIOM: bardzo trudne

PYTANIE:
Wysokie, ponad stukrotnie przewyższające wartość optymalną dla wody
pitnej, stężenie jonów fluoru uzyskiwane podczas ssania tabletki
fluorkowej wynika z tego, że:

A. rozpuszczenie tabletki zawierającej 0,75 mg fluoru w zaledwie ok. 0,7 ml zgromadzonej śliny daje bardzo wysokie miejscowe stężenie jonów fluoru
B. rozpuszczenie tabletki zawierającej 7,5 mg fluoru w ok. 7 ml zgromadzonej śliny daje stężenie zbliżone do optymalnego w wodzie pitnej
C. ssanie tabletki fluorkowej zmniejsza wydzielanie śliny, dzięki czemu jony fluoru pozostają skoncentrowane w niewielkiej jej objętości
D. tabletka fluorkowa uwalnia fluor bezpośrednio do krwiobiegu z pominięciem śliny, co pozwala ominąć rozcieńczenie tego pierwiastka
E. rozpuszczenie tabletki zawierającej 0,75 mg fluoru w ok. 7 ml zgromadzonej śliny daje stężenie ponad 100 mg/litr, czyli ok. 100 razy wyższe niż optymalne stężenie fluoru w wodzie pitnej

KLUCZ: e

WYJAŚNIENIE:
Rozpuszczenie tabletki zawierającej **0,75 mg** fluoru w ok. **7 ml**
śliny, która gromadzi się w ustach podczas ssania — bo ssanie tabletek
**wzmaga** wydzielanie śliny, a nie je zmniejsza — daje stężenie jonów
fluoru **ponad 100 mg/litr**, czyli ok. 100 razy wyższe niż optymalne
stężenie w wodzie pitnej. Podmiana ilości fluoru w tabletce (0,75 mg na
7,5 mg) albo objętości zgromadzonej śliny (7 ml na 0,7 ml) prowadzi do
błędnych wartości stężenia, mimo że sam mechanizm — rozpuszczenie
niewielkiej ilości fluoru w małej objętości płynu — pozostaje trafnie
skojarzony. Fluor nie omija przy tym śliny ani nie trafia bezpośrednio do
krwiobiegu — to właśnie wysokie stężenie w ślinie jest źródłem
krótkotrwałego, ale skutecznego miejscowego działania.

PROJEKT:
encja: mechanizm wysokiego miejscowego stężenia fluoru w ślinie podczas ssania tabletki
dowód: [9.6] "Jeśli bowiem rozpuści się w ustach tabletki zawierające 0,75 mg fluoru, to w ślinie powstanie wysokie stężenie jonów fluoru."
A: mutacja=wartość, zaniżenie objętości śliny (bliski sąsiad liczbowy) | kotwica=0,75 mg fluoru to realna wartość z tego samego opisu | granica=[9.6] "W ustach może się wtedy zebrać nawet 7 ml śliny" — nie 0,7 ml
B: mutacja=wartość, zawyżenie ilości fluoru w tabletce | kotwica=7 ml śliny to realna wartość z tego samego opisu | granica=[9.6] "rozpuści się w ustach tabletki zawierające 0,75 mg fluoru" — nie 7,5 mg
C: mutacja=mechanizm, fałszywe zmniejszenie wydzielania śliny | kotwica=zmiana wydzielania śliny podczas ssania tabletki jest realnym elementem mechanizmu | granica=[9.6] "ssanie tabletek powoduje wzmożenie wydzielania śliny" — zwiększenie, nie zmniejszenie
D: mutacja=mechanizm, fałszywe ominięcie śliny na rzecz krwiobiegu | kotwica=krwiobieg jest realną drogą dystrybucji fluoru opisaną w innym fragmencie materiału | granica=[9.6] "w ślinie powstanie wysokie stężenie jonów fluoru" — mechanizm dotyczy śliny, nie bezpośrednio krwiobiegu
E: KLUCZ

---

ID: ZAC09-073
TEMAT: ZAC-09
TYP: T-ZEST
POZIOM: trudne

PYTANIE:
Oceń poprawność stwierdzeń dotyczących tabletek fluorkowych Fluodar:

1) W Polsce produkowane były dwa rodzaje tabletek Fluodar — o zawartości 0,5 mg NaF (ok. 0,25 mg F–) oraz o zawartości 1 mg NaF (ok. 0,5 mg F–).
2) Tabletek fluorkowych nie wolno stosować, jeśli stężenie F w wodzie jest niższe niż 0,3 mg/litr.
3) Tabletki fluorkowe stosuje się przez 200–250 dni w roku, z przerwą w okresie letnim.
4) Nie należy rozpuszczać tabletek fluorkowych w mleku ani podawać go równocześnie z tabletką, gdyż fluor łączy się łatwo z wapniem zawartym w mleku.
5) Jeśli tabletki fluorkowe są stosowane właściwie i systematycznie, redukują próchnicę o 40–50%.

A. 1, 2, 3 i 5
B. 1, 3, 4 i 5
C. 1, 4 i 5
D. 1, 2, 3 i 4
E. żadne z wymienionych

KLUCZ: b

WYJAŚNIENIE:
W Polsce produkowane były dwa rodzaje tabletek **Fluodar** o różnej
zawartości NaF, stosowane przez **200–250 dni w roku** z przerwą letnią.
Tabletek nie należy rozpuszczać w mleku ani podawać z nim jednocześnie, ze
względu na tworzenie nieaktywnego fluorku wapnia, a przy właściwym i
systematycznym stosowaniu redukują próchnicę o **40–50%**. Nie wolno ich
natomiast stosować, gdy stężenie fluoru w wodzie jest **wyższe niż
0,7 mg**, a nie niższe niż 0,3 mg/litr — ten warunek dotyczy zbyt
wysokiego, a nie zbyt niskiego stężenia fluoru w wodzie.

PROJEKT:
encja: tabletki fluorkowe Fluodar — dawki, schemat stosowania, przeciwwskazania
dowód: [9.6] "W Polsce produkowane były dwa rodzaje tabletek Fluodar: o zawartości 0,5 mg NaF (ok. 0,25 mg F–) oraz o zawartości 1 mg NaF (ok. 0,5 mg F–)."
prawda: 1, 3, 4, 5
fałsz: 2 — [9.6] "Nie wolno stosować tabletek fluorkowych, jeśli stężenie F w wodzie jest wyższe niż 0,7 mg."
A: mutacja=podmiana pozycji 4 na 2 | kotwica=pozycje 1, 3, 5 są prawdziwe | granica=[9.6] "Nie wolno stosować tabletek fluorkowych, jeśli stężenie F w wodzie jest wyższe niż 0,7 mg." — pozycja 2 fałszywa (odwrócony kierunek progu)
B: KLUCZ
C: mutacja=usunięcie pozycji 3 | kotwica=pozycje 1, 4, 5 są prawdziwe | granica=pomija dodatkową prawdziwą pozycję (3)
D: mutacja=podmiana pozycji 5 na 2 | kotwica=pozycje 1, 3, 4 są prawdziwe | granica=[9.6] "Nie wolno stosować tabletek fluorkowych, jeśli stężenie F w wodzie jest wyższe niż 0,7 mg." — pozycja 2 fałszywa
E: mutacja=usunięcie pozycji 1, 3, 4, 5 | kotwica=„żadne z wymienionych” bywa kuszącą odpowiedzią przy złożonych pytaniach | granica=pozycje 1, 3, 4 i 5 są prawdziwe, więc odpowiedź „żadne” jest błędna
długości opcji: [0, 3, 4, 4, 4]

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

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Bash]_

0 błędów, 0 ostrzeżeń. Weryfikacja źródła i bramka progów dla tej porcji:

_[Claude used Bash]_

_[Claude used Bash]_

Wszystkie 3 porcje Tury 3 czyste. Łączę w całość i robię pełny audyt.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Bash]_

Warningi na 051 i 060 znikły. Zostaje jeden kontekstowy — "wszystkie wymienione" na 064, wiążący z zest_buildera, nie do usunięcia. Lecimy dalej: verify_source, bramka progów, rejestr.

_[Claude used Bash]_

43/43 potwierdzone. Teraz bramka progów i sprawdzenie rejestru.

_[Claude used Bash]_

Czysto na całej linii. Permutuję klucze i robię re-audyt/re-weryfikację.

_[Claude used Bash]_

_[Claude used Bash]_

Czysto po permutacji, tylko ten sam kontekstowy warning. Teraz walidacja, SQL i arkusz.

_[Claude used Bash]_

_[Claude used Bash]_

Tura 3 gotowa. Wysyłam pliki i lecę dalej z Turą 4.

**Claude shared: zac09-tura3-final.sql, zac09-tura3-arkusz.md**

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `zac09-t4-batch01.txt`**

```
ID: ZAC09-074
TEMAT: ZAC-09
TYP: T-ZEST
POZIOM: trudne

PYTANIE:
Oceń poprawność stwierdzeń dotyczących lakowania bruzd zębów trzonowych:

1) Lakowanie bruzd może być wykonywane przez przeszkolony średni personel stomatologiczny.
2) W Polsce zabieg ten stosuje się od końca 1992 roku u dzieci 7- oraz 6- i 8-letnich.
3) Skuteczność lakowania bruzd zębów trzonowych jest największa, gdy przeprowadza się je w trakcie ich wyrzynania, ze względu na łatwość utrzymania suchości pola zabiegowego.
4) Większość bruzd w zębach trzonowych ma w przekroju wąskie wejście i bulwowate rozszerzenie dna, co dotyczy około 90% przypadków.
5) Po 2 latach od lakowania osiąga się nawet 90% redukcję próchnicy bruzd, a po 5–7 latach jeszcze około 50% redukcję.

A. 1, 2 i 4
B. 1, 2 i 5
C. 1, 3 i 5
D. wszystkie wymienione
E. 3 i 5

KLUCZ: b

WYJAŚNIENIE:
Lakowanie bruzd może być wykonywane przez **przeszkolony średni personel
stomatologiczny**, jest stosowane w Polsce od końca **1992 roku** u dzieci
7- oraz 6- i 8-letnich, a jego skuteczność sięga **90% redukcji** próchnicy
bruzd po 2 latach i około **50%** po 5–7 latach. Nieprawdą jest natomiast,
że skuteczność lakowania jest największa w trakcie wyrzynania zęba — w tym
okresie jest ona niewielka, bo trudno utrzymać suchość pola zabiegowego.
Nieprawdą jest też, że większość bruzd ma wąskie wejście i bulwowate
rozszerzenie dna — dotyczy to jedynie około 10% przypadków, podczas gdy
większość bruzd ma względnie szerokie otwarcie.

PROJEKT:
encja: zasady i skuteczność lakowania bruzd zębów trzonowych
dowód: [9.8] "Lakowanie bruzd może być wykonywane przez przeszkolony średni personel stomatologiczny"
prawda: 1, 2, 5
fałsz: 3 — [9.8] "Natomiast skuteczność lakowania bruzd zębów trzonowych podczas ich wyrzynania jest niewielka, z powodu niemożności utrzymania suchości w czasie wytrawiania i lakowania bruzd."; 4 — [9.8] "Jednak według Axelssona ok. 10% bruzd ma wąskie wejście i bulwowate rozszerzenie dna bruzdy"
A: mutacja=podmiana pozycji 5 na 4 | kotwica=stwierdzenie 4 brzmi jak realny fakt liczbowy z tego samego fragmentu | granica=[9.8] "ok. 10% bruzd ma wąskie wejście i bulwowate rozszerzenie dna bruzdy" — to 10%, nie 90%, i dotyczy mniejszości, nie większości
B: KLUCZ
C: mutacja=podmiana pozycji 2 na 3 | kotwica=stwierdzenie 3 brzmi jak realny opis mechanizmu skuteczności | granica=[9.8] "skuteczność lakowania bruzd zębów trzonowych podczas ich wyrzynania jest niewielka" — skuteczność w trakcie wyrzynania jest niewielka, nie największa
D: mutacja=dodanie pozycji 3, 4 | kotwica=oba dodatkowe stwierdzenia odwołują się do realnych faktów z tego samego fragmentu | granica=stwierdzenia 3 i 4 są fałszywe co do treści, mimo że dotyczą realnych zjawisk
E: mutacja=podmiana pozycji 1, 2 na 3 | kotwica=stwierdzenie 3 wygląda na prawdziwe przez podobieństwo tematyczne | granica=stwierdzenie 3 jest fałszywe, więc kombinacja 3 i 5 nie może być poprawna
długości opcji: [2, 3, 3, 3, 5]

---

ID: ZAC09-075
TEMAT: ZAC-09
TYP: T-OCEN
POZIOM: trudne

PYTANIE:
Który z poniższych opisów poprawnie oddaje zależność między czasem
wyrzynania się zębów trzonowych i przedtrzonowych a częstością próchnicy
ich bruzd?

A. dłuższy, trwający 1–1,5 roku okres wyrzynania zębów trzonowych sprzyja częstszej próchnicy ich bruzd niż krótki, 1–2-miesięczny okres wyrzynania zębów przedtrzonowych
B. krótki, 1–2-miesięczny okres wyrzynania zębów trzonowych sprzyja częstszej próchnicy ich bruzd niż długi, 1–1,5-roczny okres wyrzynania zębów przedtrzonowych
C. okres wyrzynania obu grup zębów jest identyczny i wynosi około roku, co jednakowo sprzyja rozwojowi próchnicy bruzd w obu przypadkach
D. krótszy, 1–2-miesięczny okres wyrzynania zębów przedtrzonowych sprzyja częstszej próchnicy ich bruzd, ponieważ krótki czas ekspozycji bruzdy na środowisko jamy ustnej utrudnia jej mechaniczne oczyszczanie i sprzyja szybkiemu gromadzeniu się w niej płytki nazębnej
E. długość okresu wyrzynania zębów trzonowych i przedtrzonowych nie ma żadnego związku z częstością występowania próchnicy ich bruzd

KLUCZ: a

WYJAŚNIENIE:
Rozwój próchnicy bruzd zębów trzonowych ma miejsce w czasie **długiego**
okresu ich wyrzynania się, wynoszącego **1–1,5 roku**, podczas gdy dla
zębów przedtrzonowych okres ten wynosi zaledwie **1–2 miesiące**. Tym
tłumaczy się rzadkie występowanie próchnicy bruzd zębów przedtrzonowych, a
stosunkowo częstą próchnicę bruzd świeżo wyrzniętych zębów trzonowych.
Zamiana kierunku tej zależności, twierdzenie o identycznym czasie
wyrzynania obu grup zębów oraz zaprzeczenie jakiemukolwiek związkowi między
tymi zmiennymi są niezgodne z opisanym mechanizmem.

PROJEKT:
encja: zależność między czasem wyrzynania zębów a częstością próchnicy bruzd
dowód: [9.8] "Z badań Carvalho i wsp. (1989) wynika, że początek i potem rozwój próchnicy bruzd zębów trzonowych ma miejsce w czasie długiego okresu ich wyrzynania się (1–1,5 roku). Okres ten dla zębów przedtrzonowych wynosi zaledwie 1–2 miesiące."
A: KLUCZ
B: mutacja=kierunek, odwrócone przypisanie długości okresów | kotwica=obie wartości liczbowe (1–2 miesiące, 1–1,5 roku) są realne z tego samego fragmentu | granica=[9.8] "rozwój próchnicy bruzd zębów trzonowych ma miejsce w czasie długiego okresu ich wyrzynania się (1–1,5 roku)" — to trzonowce mają długi okres, nie przedtrzonowce
C: mutacja=charakter-relacji, fałszywe zrównanie okresów | kotwica=oba okresy pochodzą z tego samego akapitu | granica=[9.8] "Okres ten dla zębów przedtrzonowych wynosi zaledwie 1–2 miesiące" — okresy są wyraźnie różne, nie identyczne
D: mutacja=kierunek i mechanizm, odwrócony wniosek z pozornie prawdopodobnym uzasadnieniem | kotwica=mechanizm gromadzenia płytki brzmi klinicznie wiarygodnie | granica=[9.8] "Tym należy według tych autorów tłumaczyć rzadkie występowanie próchnicy bruzd zębów przedtrzonowych" — krótki okres wyrzynania przedtrzonowców wiąże się z rzadszą, nie częstszą próchnicą
E: mutacja=charakter-relacji, zaprzeczenie związkowi | kotwica=oba zjawiska (czas wyrzynania, częstość próchnicy) są realnymi elementami tego samego fragmentu | granica=[9.8] "Tym należy według tych autorów tłumaczyć rzadkie występowanie próchnicy bruzd zębów przedtrzonowych" — związek między zmiennymi jest opisany wprost, nie jest go brak

---

ID: ZAC09-076
TEMAT: ZAC-09
TYP: T-OCEN
POZIOM: średnie

PYTANIE:
Wskazaniem do zastosowania specjalnego uszczelniacza glassjonomerowego Fuji
Triage Pink do lakowania bruzd jest przede wszystkim:

A. trudność utrzymania suchości pola zabiegowego w bruzdach wyrzynających się zębów
B. całkowity brak konieczności wytrawiania powierzchni szkliwa przed lakowaniem u wszystkich pacjentów, niezależnie od stopnia wyrznięcia zęba
C. obecność małego ubytku próchnicowego w obrębie bruzdy, wymagającego wypełnienia kompozytowego
D. wiek dziecka poniżej 6 lat, przed wyrznięciem pierwszych zębów trzonowych stałych
E. populacje o niskiej częstości i intensywności występowania próchnicy

KLUCZ: a

WYJAŚNIENIE:
Uszczelniacz **Fuji Triage Pink** zaleca się do lakowania bruzd w
**wyrzynających się zębach**, gdzie trudno utrzymać suchość pola
zabiegowego. Sam brak konieczności wytrawiania nie jest wskazaniem
specyficznym dla tego materiału — to cecha ogólna cementów
glassjonomerowych. Obecność ubytku próchnicowego wymagającego wypełnienia
kompozytowego to wskazanie do innego zabiegu, wiek poniżej 6 lat nie
odpowiada opisanej sytuacji klinicznej, a wczesne lakowanie zaleca się
właśnie w populacjach o **dużej**, nie niskiej częstości i intensywności
próchnicy.

PROJEKT:
encja: wskazanie do zastosowania uszczelniacza glassjonomerowego Fuji Triage Pink
dowód: [9.8] "Do lakowania bruzd w wyrzynających się zębach, gdzie trudno utrzymać suchość pola zabiegowego, zaleca się stosowanie specjalnego uszczelniacza glassjonomerowego Fuji Triage Pink."
A: KLUCZ
B: mutacja=kryterium, fałszywe uogólnienie cechy materiałowej na wskazanie kliniczne | kotwica=brak konieczności wytrawiania cementów glassjonomerowych jest realną cechą opisaną w materiale | granica=[9.8] "Oprócz laków szczelinowych stosuje się do tego celu również cementy glass-jonomerowe bez wytrawiania" — to cecha materiałowa, nie wskazanie do wyboru akurat tego uszczelniacza
C: mutacja=kryterium, podmiana na wskazanie do innego zabiegu (PRR) | kotwica=mały ubytek próchnicowy w bruzdzie to realne wskazanie opisane w materiale | granica=[9.8] "W przypadku gdy w pewnym miejscu bruzdy występuje mały ubytek próchnicowy stosuje się tzw. wypełnienie zapobiegawcze" — to wskazanie do PRR, nie do uszczelniacza glassjonomerowego
D: mutacja=kryterium, fałszywy próg wieku | kotwica=wiek 6–8 lat jako moment wyrzynania pierwszych trzonowców jest realną wartością z materiału | granica=[9.8] "lakowanie bruzd powierzchni żujących pierwszych zębów trzonowych stałych, możliwie bezpośrednio po ich wyrznięciu (6–8 lat)" — wskazaniem jest trudność utrzymania suchości, nie sam wiek przed wyrznięciem
E: mutacja=kierunek, odwrócona częstość i intensywność próchnicy w populacji | kotwica=zalecenie Axelssona dotyczące populacji jest realnym elementem materiału | granica=[9.8] "Axelsson radzi jednak w populacjach o dużej częstości występowania i intensywności próchnicy możliwie najwcześniejsze lakowanie bruzd" — chodzi o dużą, nie niską częstość i intensywność

---

ID: ZAC09-077
TEMAT: ZAC-09
TYP: T-ZEST
POZIOM: trudne

PYTANIE:
Oceń poprawność stwierdzeń dotyczących postępowania profilaktycznego u
osoby dorosłej z kserostomią prawdziwą:

1) Do rozpoznania kserostomii prawdziwej wystarczy samo zmniejszone wydzielanie śliny stymulowanej poniżej 1 ml/minutę.
2) W programie profilaktycznym zaleca się jednorazowe w ciągu dnia szczotkowanie zębów pastą fluorkową o standardowej zawartości fluoru.
3) Wydzielanie śliny spoczynkowej poniżej 0,1 ml/minutę świadczy o kserostomii prawdziwej.
4) U pacjenta z kserostomią prawdziwą obowiązuje absolutny zakaz spożywania słodyczy między posiłkami.
5) Żel fluorkowy w tym programie stosuje się raz w miesiącu na łyżce indywidualnej.

A. 2, 3, 4 i 5
B. 2, 4 i 5
C. 1 i 3
D. 3 i 4
E. 2 i 4

KLUCZ: d

WYJAŚNIENIE:
Kserostomię prawdziwą rozpoznaje się przy wydzielaniu śliny **spoczynkowej
poniżej 0,1 ml/minutę** (a po stymulacji poniżej 0,2–0,5 ml/minutę), a nie
samej stymulowanej poniżej 1 ml/minutę. U takich pacjentów obowiązuje
**absolutny zakaz** spożywania słodyczy między posiłkami. Zalecane
szczotkowanie odbywa się **dwukrotnie** w ciągu dnia pastą o **wyższej**,
nie standardowej zawartości fluoru, a żel fluorkowy stosuje się co **7–14
dni**, a nie raz w miesiącu.

PROJEKT:
encja: kryteria kserostomii prawdziwej i rygorystyczny program profilaktyczny
dowód: [9.9] "Wydzielanie tzw. śliny spoczynkowej poniżej 0,1 ml/minutę, a po stymulacji poniżej 0,2––0,5 ml/minutę świadczy już zdecydowanie o kserostomii prawdziwej."
prawda: 3, 4
fałsz: 1 — [9.9] "Wydzielanie tzw. śliny spoczynkowej poniżej 0,1 ml/minutę, a po stymulacji poniżej 0,2––0,5 ml/minutę świadczy już zdecydowanie o kserostomii prawdziwej."; 2 — [9.9] "2-krotne w ciągu dnia szczotkowanie zębów pastą fluorkową, szczególnie o wyższej zawartości F"; 5 — [9.9] "stosowanie co 7–14 dni żelu fluorkowego (ok. 1%) na łyżce indywidualnej przez 5 minut dziennie"
A: mutacja=dodanie pozycji 2, 5 | kotwica=oba dodatkowe stwierdzenia odwołują się do realnych elementów programu profilaktycznego | granica=stwierdzenia 2 i 5 są fałszywe co do częstotliwości i rodzaju pasty
B: mutacja=podmiana pozycji 3 na 2, 5 | kotwica=stwierdzenia 2 i 5 wyglądają jak realne elementy programu | granica=stwierdzenia 2 i 5 podają błędną częstotliwość i rodzaj pasty względem materiału
C: mutacja=podmiana pozycji 4 na 1 | kotwica=próg 1 ml/minutę wygląda na realną wartość liczbową | granica=[9.9] "Wydzielanie tzw. śliny spoczynkowej poniżej 0,1 ml/minutę... świadczy już zdecydowanie o kserostomii prawdziwej" — kryterium to 0,1 ml/minutę spoczynkowej, nie 1 ml/minutę stymulowanej
D: KLUCZ
E: mutacja=podmiana pozycji 3 na 2 | kotwica=stwierdzenie 2 wygląda jak realny element programu domowego | granica=stwierdzenie 2 jest fałszywe co do częstotliwości i rodzaju pasty
długości opcji: [2, 2, 2, 3, 4]

---

ID: ZAC09-078
TEMAT: ZAC-09
TYP: T-UZUP
POZIOM: średnie

PYTANIE:
W jakim wieku powinno się lakować bruzdy powierzchni żujących drugich
stałych zębów trzonowych?

A. 6–8 lat
B. 11–13 lat
C. 9–11 lat
D. 13–15 lat
E. 14–16 lat, ponieważ w tym okresie kończy się mineralizacja korzeni drugich zębów trzonowych stałych, co pozwala na pełną ocenę rokowania przed podjęciem decyzji o lakowaniu

KLUCZ: b

WYJAŚNIENIE:
Bruzdy powierzchni żujących drugich stałych zębów trzonowych powinno się
lakować w wieku **11–13 lat**. Zakres 6–8 lat dotyczy natomiast pierwszych
zębów trzonowych stałych, lakowanych możliwie bezpośrednio po ich
wyrznięciu. Zakresy 9–11 lat oraz 13–15 lat to jedynie liczbowo bliskie, ale
nieprawidłowe przybliżenia, a uzasadnienie odwołujące się do mineralizacji
korzeni jako kryterium czasu lakowania nie odpowiada opisanej zasadzie.

PROJEKT:
encja: wiek lakowania bruzd drugich stałych zębów trzonowych
dowód: [9.8] "Powinno się także lakować bruzdy powierzchni żujących drugich stałych zębów trzonowych w wieku 11–13 lat."
A: mutacja=wiek, podmiana na zakres dla pierwszych trzonowców | kotwica=6–8 lat to realna wartość z tego samego fragmentu, dotycząca innego zęba | granica=[9.8] "lakowanie bruzd powierzchni żujących pierwszych zębów trzonowych stałych, możliwie bezpośrednio po ich wyrznięciu (6–8 lat)" — to wiek dla pierwszych, nie drugich trzonowców
B: KLUCZ
C: mutacja=wiek, bliski sąsiad liczbowy poniżej zakresu | kotwica=wartość bliska dolnej granicy brzmi wiarygodnie | granica=[9.8] "w wieku 11–13 lat" — dolna granica to 11, nie 9 lat
D: mutacja=wiek, bliski sąsiad liczbowy powyżej zakresu | kotwica=wartość bliska górnej granicy brzmi wiarygodnie | granica=[9.8] "w wieku 11–13 lat" — górna granica to 13, nie 15 lat
E: mutacja=wiek i uzasadnienie, dalszy sąsiad liczbowy z rozbudowanym pozornym uzasadnieniem | kotwica=mineralizacja korzeni jest realnym zjawiskiem stomatologicznym, choć nienależącym do tego fragmentu | granica=[9.8] "w wieku 11–13 lat" — kryterium czasu lakowania nie jest oparte na mineralizacji korzeni, lecz na wieku wyrznięcia zęba

---

ID: ZAC09-079
TEMAT: ZAC-09
TYP: T-UZUP
POZIOM: bardzo trudne

PYTANIE:
U dorosłego pacjenta z kserostomią prawdziwą, po 3 miesiącach stosowania
podstawowego rygorystycznego programu profilaktycznego (2-krotne
szczotkowanie pastą o wyższej zawartości F, dodatkowa nitka i szczoteczki
międzyzębowe, żel fluorkowy co 7–14 dni), miano Streptococcus mutans nadal
wynosi 10⁶ CFU. Jakie dodatkowe postępowanie należy wówczas zastosować?

A. zwiększenie częstości stosowania żelu fluorkowego do codziennego
B. zastąpienie żelu fluorkowego lakierem fluorkowym stosowanym 2–4 razy w roku
C. przerwanie dotychczasowego programu profilaktycznego i skierowanie pacjenta wyłącznie do leczenia zaburzeń wydzielania śliny
D. zwiększenie stężenia chlorheksydyny w płukaniu domowym do 2%
E. płukanie w domu 0,2% roztworem chlorheksydyny 2 razy dziennie przez 1 minutę przez 2 tygodnie albo zastosowanie w gabinecie żelu chlorheksydynowego na łyżce indywidualnej

KLUCZ: e

WYJAŚNIENIE:
Jeśli program profilaktyczny nie okaże się skuteczny po 3 miesiącach, a
miano Streptococcus mutans nadal wynosi 10⁶ CFU, należy dodatkowo
zastosować **płukanie 0,2% roztworem chlorheksydyny** w domu (2 razy
dziennie przez 1 minutę przez 2 tygodnie) albo **żel chlorheksydynowy** w
gabinecie na łyżce indywidualnej. Samo zwiększenie częstości żelu
fluorkowego czy stężenia chlorheksydyny do 2% nie odpowiada opisanemu
postępowaniu, zastąpienie żelu lakierem fluorkowym dotyczy innej sytuacji,
a przerwanie profilaktyki i skierowanie wyłącznie do leczenia zaburzeń
wydzielania śliny pomija konieczność kontynuacji intensywnej profilaktyki
przeciwpróchnicowej.

PROJEKT:
encja: postępowanie po nieskuteczności rygorystycznego programu profilaktycznego u pacjenta z kserostomią prawdziwą
dowód: [9.9] "Jeśli program ten nie okaże się po 3 miesiącach skuteczny, a miano Streptococcus mutans będzie nadal wynosiło 106 CFU, to należy zastosować dodatkowo: płukanie w domu 0,2% roztworem chlorheksydyny (2 razy dziennie przez 1 minutę przez 2 tygodnie) albo w gabinecie na łyżce indywidualnej żel chlorheksydynowy."
A: mutacja=środek i częstotliwość, podmiana na zwiększenie częstości fluoru | kotwica=żel fluorkowy jest realnym elementem podstawowego programu z tego samego fragmentu | granica=[9.9] "to należy zastosować dodatkowo: płukanie w domu 0,2% roztworem chlorheksydyny" — dodatkowym środkiem jest chlorheksydyna, nie częstsze stosowanie fluoru
B: mutacja=środek, podmiana na lakier fluorkowy | kotwica=lakier fluorkowy 2–4 razy w roku jest realną alternatywą opisaną w materiale | granica=[9.9] "Zamiast żelu fluorkowego można również stosować lakier fluorkowy 2–4 razy w roku" — to zamiennik żelu w ogóle, nie dodatkowe postępowanie po niepowodzeniu
C: mutacja=charakter działania, fałszywe przerwanie profilaktyki | kotwica=leczenie podstawowe zaburzeń wydzielania śliny jest realnym elementem opisanym w materiale | granica=[9.9] "oprócz leczenia podstawowego zaburzeń wydzielania śliny niezbędne jest zastosowanie bardzo rygorystycznego programu profilaktycznego" — leczenie podstawowe uzupełnia program profilaktyczny, nie zastępuje go
D: mutacja=wartość, zawyżone stężenie chlorheksydyny | kotwica=chlorheksydyna jest realnym, właściwym środkiem z tego samego fragmentu | granica=[9.9] "płukanie w domu 0,2% roztworem chlorheksydyny" — stężenie to 0,2%, nie 2%
E: KLUCZ

---

ID: ZAC09-080
TEMAT: ZAC-09
TYP: T-UZUP
POZIOM: średnie

PYTANIE:
Który z poniższych zabiegów NIE należy do profilaktyki profesjonalnej,
lecz do profilaktyki domowej?

A. diagnostyka ryzyka próchnicy
B. oczyszczanie profesjonalne zębów przynajmniej 1–2 razy w roku
C. codzienne, 1–2-krotne płukanie 0,05% roztworem NaF
D. fluorkowanie kontaktowe (pędzlowanie, lakiery, okłady)
E. lakierowanie (wypełnianie profilaktyczne) bruzd i zagłębień

KLUCZ: c

WYJAŚNIENIE:
Codzienne płukanie **0,05% roztworem NaF** (1–2 razy dziennie) należy do
zabiegów profilaktyki **domowej**, wykonywanych samodzielnie przez
pacjenta. Diagnostyka ryzyka próchnicy, profesjonalne oczyszczanie zębów,
fluorkowanie kontaktowe oraz lakierowanie bruzd i zagłębień to natomiast
zabiegi profilaktyki **profesjonalnej**, wykonywane przez lekarza
stomatologa lub higienistkę.

PROJEKT:
encja: podział zabiegów profilaktyki próchnicy na domowe i profesjonalne wg Tabeli 9.6
dowód: [9.9] "Codzienne (1–2 razy) płukanie 0,05% roztworem NaF lub preparatami o złożonym składzie"
A: mutacja=kategoria, podmiana na realny zabieg profesjonalny | kotwica=diagnostyka ryzyka próchnicy jest realnym elementem listy profesjonalnej | granica=[9.9] "Diagnostyka ryzyka próchnicy" — to pozycja z listy profesjonalnej, nie domowej
B: mutacja=kategoria, podmiana na realny zabieg profesjonalny | kotwica=oczyszczanie profesjonalne zębów jest realnym elementem listy profesjonalnej | granica=[9.9] "Oczyszczanie profesjonalne zębów (przynajmniej 1–2 razy w roku)" — to pozycja z listy profesjonalnej, nie domowej
C: KLUCZ
D: mutacja=kategoria, podmiana na realny zabieg profesjonalny | kotwica=fluorkowanie kontaktowe jest realnym elementem listy profesjonalnej | granica=[9.9] "Fluorkowanie kontaktowe (pędzlowanie, lakiery, okłady)" — to pozycja z listy profesjonalnej, nie domowej
E: mutacja=kategoria, podmiana na realny zabieg profesjonalny | kotwica=lakierowanie bruzd jest realnym elementem listy profesjonalnej | granica=[9.9] "Lakierowanie (wypełnianie profilaktyczne) bruzd i zagłębień" — to pozycja z listy profesjonalnej, nie domowej

---

ID: ZAC09-081
TEMAT: ZAC-09
TYP: T-OCEN
POZIOM: trudne

PYTANIE:
Wypełnienie zapobiegawcze (preventive resin restoration – PRR) to zabieg
polegający na:

A. opracowaniu małego ubytku próchnicowego w obrębie bruzdy wiertłem różyczkowym, wypełnieniu go kompozytem i zalakowaniu pozostałych bruzd
B. otwarciu bruzdy w obrębie jej ścian za pomocą wiertła diamentowego w kształcie płomyka, bez usuwania jakiejkolwiek tkanki próchnicowej
C. profilaktycznym wypełnieniu bruzd i zagłębień materiałem uwalniającym fluor bez uprzedniego opracowania jakiegokolwiek ubytku
D. usunięciu całej korony zęba trzonowego dotkniętej próchnicą bruzd i zastąpieniu jej wypełnieniem odbudowującym
E. zastosowaniu cementu glassjonomerowego bez wytrawiania na całej powierzchni żującej, niezależnie od obecności ubytku

KLUCZ: a

WYJAŚNIENIE:
PRR polega na opracowaniu **małego ubytku próchnicowego** w obrębie bruzdy
**wiertłem różyczkowym**, wypełnieniu go **kompozytem**, a następnie
zalakowaniu pozostałych bruzd. Otwarcie bruzdy wiertłem diamentowym w
kształcie płomyka bez usuwania próchnicy opisuje natomiast **poszerzone
lakowanie**, a wypełnienie bez opracowania ubytku — zwykłe lakowanie
bruzd. Usunięcie całej korony zęba to zabieg nieproporcjonalnie inwazyjny
wobec małego ubytku, a zastosowanie cementu bez wytrawiania na całej
powierzchni żującej pomija konieczność opracowania samego ubytku.

PROJEKT:
encja: definicja wypełnienia zapobiegawczego (PRR)
dowód: [9.8] "W przypadku gdy w pewnym miejscu bruzdy występuje mały ubytek próchnicowy stosuje się tzw. wypełnienie zapobiegawcze (preventive resin restoration – PRR), wprowadzone w 1976 roku przez Simonsena. Preparuje się ten ubytek małym wiertłem różyczkowym, wypełnia kompozytem, po czym lakuje się pozostałe bruzdy."
A: KLUCZ
B: mutacja=procedura, podmiana na opis poszerzonego lakowania | kotwica=wiertło diamentowe w kształcie płomyka jest realnym elementem opisanym w materiale | granica=[9.8] "Polega ono na otwarciu bruzdy w obrębie jej ścian za pomocą wiertła diamentowego w kształcie płomyka" — to opis poszerzonego lakowania, nie PRR
C: mutacja=procedura, podmiana na opis zwykłego lakowania | kotwica=lakowanie materiałem uwalniającym fluor jest realnym, opisanym zabiegiem | granica=[9.8] "Preparuje się ten ubytek małym wiertłem różyczkowym, wypełnia kompozytem" — PRR wymaga opracowania ubytku, w przeciwieństwie do zwykłego lakowania
D: mutacja=zakres zabiegu, nieproporcjonalna eskalacja | kotwica=usunięcie tkanek zęba jest realną kategorią zabiegów stomatologicznych | granica=[9.8] "mały ubytek próchnicowy" — dotyczy małego ubytku w bruzdzie, nie usunięcia całej korony
E: mutacja=procedura, pominięcie opracowania ubytku | kotwica=cement glassjonomerowy bez wytrawiania jest realnym materiałem opisanym w materiale | granica=[9.8] "Preparuje się ten ubytek małym wiertłem różyczkowym" — PRR wymaga opracowania ubytku przed wypełnieniem

---

ID: ZAC09-082
TEMAT: ZAC-09
TYP: T-ZEST
POZIOM: trudne

PYTANIE:
Oceń poprawność stwierdzeń dotyczących zabiegów profilaktyki domowej
próchnicy zębów wg Tabeli 9.6:

1) Podstawowym elementem profilaktyki domowej jest szczotkowanie zębów pastą fluorkową co najmniej raz dziennie.
2) Okłady z żelu fluorkowego na łyżce indywidualnej w ramach profilaktyki domowej stosuje się codziennie.
3) Guma do żucia z fluorem lub ksylitolem powinna być żuta do 20 minut po posiłku.
4) Higiena międzyzębowa przy użyciu nitek i wykałaczek nie jest zaliczana do profilaktyki domowej, lecz wyłącznie do profesjonalnej.
5) Codzienne płukanie 0,05% roztworem NaF (1–2 razy dziennie) należy do zabiegów profilaktyki domowej.

A. 2, 3 i 4
B. wszystkie wymienione
C. 1, 3 i 5
D. 1, 2 i 5
E. tylko 1

KLUCZ: c

WYJAŚNIENIE:
Do profilaktyki domowej należy **szczotkowanie** pastą fluorkową co
najmniej raz dziennie, żucie **gumy** z fluorem lub ksylitolem do 20 minut
po posiłku oraz codzienne **płukanie** 0,05% roztworem NaF. Okłady z żelu
fluorkowego na łyżce indywidualnej stosuje się natomiast **4–5 razy w
roku co 2 tygodnie**, a nie codziennie, a higiena międzyzębowa nitkami i
wykałaczkami jest elementem profilaktyki **domowej**, nie wyłącznie
profesjonalnej.

PROJEKT:
encja: zabiegi profilaktyki domowej próchnicy wg Tabeli 9.6
dowód: [9.9] "Szczotkowanie zębów z użyciem past fluorkowych (przynajmniej raz dziennie)"
prawda: 1, 3, 5
fałsz: 2 — [9.9] "Okłady z żelu fluorkowego lub pianki na łyżce indywidualnej (przynajmniej 4–5 razy w roku co 2 tygodnie)"; 4 — [9.9] "Higiena międzyzębowa (nitki i wykałaczki ew. fluorowane oraz szczoteczki międzyzębowe)"
A: mutacja=podmiana pozycji 1, 5 na 2, 4 | kotwica=stwierdzenia 2 i 4 wyglądają jak realne fakty tematycznie związane z profilaktyką domową | granica=stwierdzenia 2 i 4 są fałszywe co do częstotliwości i przynależności do listy
B: mutacja=dodanie pozycji 2, 4 | kotwica=oba dodatkowe stwierdzenia odwołują się do realnych elementów z tego samego fragmentu | granica=stwierdzenia 2 i 4 są fałszywe co do treści
C: KLUCZ
D: mutacja=podmiana pozycji 3 na 2 | kotwica=stwierdzenie 2 wygląda jak realny element listy domowej | granica=[9.9] "Okłady z żelu fluorkowego lub pianki na łyżce indywidualnej (przynajmniej 4–5 razy w roku co 2 tygodnie)" — częstotliwość nie jest codzienna
E: mutacja=usunięcie pozycji 3, 5 | kotwica=stwierdzenie 1 samo w sobie jest prawdziwe | granica=pomija dwie dodatkowe prawdziwe pozycje (3 i 5)
długości opcji: [1, 3, 3, 3, 5]

---

ID: ZAC09-083
TEMAT: ZAC-09
TYP: T-UZUP
POZIOM: bardzo trudne

PYTANIE:
U 12-letniego dziecka stwierdzono wskaźnik PUW równy 12, roczny przyrost
próchnicy 1,6 PUW oraz wysokie miano bakterii w testach Dentocult SM i LB.
Jaki stopień ryzyka próchnicy według klasyfikacji Kidd i Joyston-Bechal
odpowiada temu obrazowi klinicznemu?

A. C0 – brak ryzyka próchnicy
B. C1 – niewielkie ryzyko próchnicy
C. C3 – wysokie ryzyko próchnicy
D. C2 – średnie ryzyko próchnicy
E. ryzyka nie można ocenić bez dodatkowych badań mikrobiologicznych śliny, mimo już wykonanych testów Dentocult

KLUCZ: c

WYJAŚNIENIE:
Duża intensywność próchnicy (wysokie PUW), wysoki roczny przyrost próchnicy
oraz wysokie miano bakterii w testach ślinowych odpowiadają **wysokiemu
ryzyku próchnicy**, oznaczanemu jako **C3** w klasyfikacji Kidd i
Joyston-Bechal. Stopnie C0, C1 i C2 opisują kolejno brak, niewielkie i
średnie ryzyko, więc nie pasują do opisanego obrazu klinicznego. Testy
Dentocult SM i LB są już wystarczającą podstawą mikrobiologiczną do oceny
ryzyka, więc twierdzenie o niemożności jego ustalenia jest nieprawdziwe.

PROJEKT:
encja: klasyfikacja stopnia ryzyka próchnicy wg Kidd i Joyston-Bechal
dowód: [9.9] "Autorzy ci proponują następujące oznaczenia stopni ryzyka próchnicy: C0 – brak ryzyka, C1 – niewielkie, C2 – średnie, C3 – wysokie."
A: mutacja=stopień, podmiana na najniższy stopień skali | kotwica=oznaczenie C0 jest realnym elementem tej samej klasyfikacji | granica=[9.9] "u 35,6% dzieci 12-letnich występuje bardzo duża intensywność próchnicy (PUW 4–19), wysoki roczny przyrost próchnicy (1,6 PUW) i wysokie ryzyko próchnicy" — opisany obraz kliniczny odpowiada wysokiemu, nie zerowemu ryzyku
B: mutacja=stopień, podmiana na sąsiedni niższy stopień skali | kotwica=oznaczenie C1 jest realnym elementem tej samej klasyfikacji | granica=[9.9] "wysoki roczny przyrost próchnicy (1,6 PUW) i wysokie ryzyko próchnicy" — obraz kliniczny odpowiada wysokiemu, nie niewielkiemu ryzyku
C: KLUCZ
D: mutacja=stopień, podmiana na sąsiedni stopień skali | kotwica=oznaczenie C2 jest realnym elementem tej samej klasyfikacji | granica=[9.9] "wysokie ryzyko próchnicy, oznaczone mikrobiologicznymi testami ślinowymi" — obraz kliniczny odpowiada wysokiemu, nie średniemu ryzyku
E: mutacja=charakter-relacji, fałszywe zaprzeczenie możliwości oceny | kotwica=testy Dentocult są realnym, opisanym elementem oceny ryzyka | granica=[9.9] "U 100% tych dzieci stwierdzono wysokie miano bakterii w testach Dentocult SM2–3oraz Dentocult LB2–3" — testy mikrobiologiczne zostały już wykonane i dają jednoznaczny wynik

---

ID: ZAC09-084
TEMAT: ZAC-09
TYP: T-OCEN
POZIOM: średnie

PYTANIE:
Który z poniższych zabiegów w profilaktyce próchnicy bruzd ma charakter
inwazyjny?

A. standardowe lakowanie bruzd wykonywane przez przeszkolony średni personel stomatologiczny
B. poszerzone lakowanie, polegające na otwarciu bruzdy w obrębie jej ścian wiertłem diamentowym w kształcie płomyka
C. profesjonalne oczyszczanie zębów wykonywane przed lakowaniem bruzd
D. fluorkowanie kontaktowe metodą pędzlowania
E. stosowanie cementów glassjonomerowych bez wytrawiania powierzchni szkliwa, mimo że wymaga to każdorazowo wcześniejszego opracowania ubytku wiertłem diamentowym w kształcie kulistym

KLUCZ: b

WYJAŚNIENIE:
**Poszerzone lakowanie** jest zabiegiem **inwazyjnym** — polega na
otwarciu bruzdy w obrębie jej ścian za pomocą wiertła diamentowego w
kształcie płomyka. Standardowe lakowanie bruzd, profesjonalne oczyszczanie
zębów oraz fluorkowanie kontaktowe metodą pędzlowania nie wymagają
naruszania tkanek zęba. Stosowanie cementów glassjonomerowych bez
wytrawiania jest natomiast opisane jako zabieg niewymagający uprzedniego
opracowania ubytku wiertłem.

PROJEKT:
encja: inwazyjny charakter poszerzonego lakowania bruzd
dowód: [9.8] "Potrzebne jest wtedy tzw. poszerzone lakowanie, które jest już zabiegiem inwazyjnym. Polega ono na otwarciu bruzdy w obrębie jej ścian za pomocą wiertła diamentowego w kształcie płomyka o bardzo małym rozmiarze."
A: mutacja=zabieg, podmiana na standardowe lakowanie | kotwica=przeszkolony personel średni jest realnym elementem opisanym w materiale | granica=[9.8] "Lakowanie bruzd może być wykonywane przez przeszkolony średni personel stomatologiczny" — standardowe lakowanie nie jest opisane jako zabieg inwazyjny
B: KLUCZ
C: mutacja=zabieg, podmiana na oczyszczanie profesjonalne | kotwica=profesjonalne oczyszczanie zębów jest realnym, opisanym elementem profilaktyki | granica=[9.9] "Oczyszczanie profesjonalne zębów (przynajmniej 1–2 razy w roku)" — nie jest opisane jako zabieg inwazyjny
D: mutacja=zabieg, podmiana na fluorkowanie kontaktowe | kotwica=pędzlowanie jest realną, opisaną metodą fluorkowania kontaktowego | granica=[9.9] "Fluorkowanie kontaktowe (pędzlowanie, lakiery, okłady)" — nie jest opisane jako zabieg inwazyjny
E: mutacja=materiał, fałszywe dodanie wymogu opracowania ubytku | kotwica=cement glassjonomerowy bez wytrawiania jest realnym materiałem z tego samego fragmentu | granica=[9.8] "Oprócz laków szczelinowych stosuje się do tego celu również cementy glass-jonomerowe bez wytrawiania" — materiał ten stosuje się właśnie bez opracowania ubytku wiertłem

---

ID: ZAC09-085
TEMAT: ZAC-09
TYP: T-UZUP
POZIOM: trudne

PYTANIE:
Jaką redukcję próchnicy bruzd osiąga się po 5–7 latach od prawidłowo
przeprowadzonego lakowania?

A. 90%
B. 30%
C. 70%
D. 10%, ponieważ skuteczność lakowania systematycznie maleje wraz z upływem czasu na skutek stopniowej utraty materiału uszczelniającego z powierzchni bruzd
E. 50%

KLUCZ: e

WYJAŚNIENIE:
Po **2 latach** od prawidłowo przeprowadzonego lakowania osiąga się nawet
90% redukcję próchnicy bruzd, a po **5–7 latach** jeszcze około **50%**
redukcję. Wartość 90% dotyczy więc innego, wcześniejszego okresu
obserwacji, a wartości 30% i 70% to jedynie liczbowo bliskie, ale
nieprawidłowe przybliżenia. Twierdzenie o spadku skuteczności aż do 10% na
skutek utraty materiału nie odpowiada opisanym danym liczbowym.

PROJEKT:
encja: skuteczność lakowania bruzd w czasie
dowód: [9.8] "Po 2 latach osiąga sie nawet 90% redukcję próchnicy bruzd, a po 5–7 latach jeszcze ok. 50% redukcję."
A: mutacja=wartość, podmiana na wynik z wcześniejszego okresu obserwacji | kotwica=90% jest realną wartością z tego samego zdania, dotyczącą jednak okresu 2 lat | granica=[9.8] "Po 2 latach osiąga sie nawet 90% redukcję próchnicy bruzd" — 90% dotyczy 2 lat, nie 5–7 lat
B: mutacja=wartość, bliski sąsiad liczbowy poniżej wartości | kotwica=wartość bliska rzeczywistej brzmi wiarygodnie | granica=[9.8] "po 5–7 latach jeszcze ok. 50% redukcję" — wartość to 50%, nie 30%
C: mutacja=wartość, bliski sąsiad liczbowy powyżej wartości | kotwica=wartość bliska rzeczywistej brzmi wiarygodnie | granica=[9.8] "po 5–7 latach jeszcze ok. 50% redukcję" — wartość to 50%, nie 70%
D: mutacja=wartość i mechanizm, dalszy sąsiad liczbowy z rozbudowanym pozornym uzasadnieniem | kotwica=stopniowa utrata materiału uszczelniającego jest zjawiskiem klinicznie prawdopodobnym | granica=[9.8] "po 5–7 latach jeszcze ok. 50% redukcję" — rzeczywista wartość po 5–7 latach to 50%, nie 10%
E: KLUCZ

---

ID: ZAC09-086
TEMAT: ZAC-09
TYP: T-ZEST
POZIOM: trudne

PYTANIE:
Oceń poprawność stwierdzeń dotyczących czynników warunkujących wysokie
ryzyko próchnicy wg Kidd i Joyston-Bechal:

1) Regularne, częste wizyty kontrolne w gabinecie stomatologicznym są czynnikiem zwiększającym ryzyko próchnicy.
2) Dieta bogata w węglowodany należy do czynników warunkujących wysokie ryzyko próchnicy.
3) Zmniejszone wydzielanie śliny oraz niska pojemność buforowa śliny są czynnikami wysokiego ryzyka próchnicy.
4) Niedobór fluorków, wynikający np. ze stosowania past do zębów bez fluoru, zwiększa ryzyko próchnicy.
5) Niepełnosprawność fizyczna lub psychiczna pacjenta jest jednym z czynników warunkujących wysokie ryzyko próchnicy.

A. 1, 2, 4 i 5
B. 1, 2, 3 i 4
C. 2 i 3
D. 2, 3, 4 i 5
E. 3, 4 i 5

KLUCZ: d

WYJAŚNIENIE:
Wg Kidd i Joyston-Bechal wysokie ryzyko próchnicy warunkują m.in. **dieta
bogata w węglowodany**, **zmniejszone wydzielanie śliny** i niska
pojemność buforowa śliny, **niedobór fluorków** oraz **niepełnosprawność**
fizyczna lub psychiczna. Czynnikiem ryzyka jest natomiast **nieregularność**
wizyt w gabinecie stomatologicznym, a nie ich regularność — częste,
systematyczne kontrole działają przeciwnie, ograniczając ryzyko próchnicy.

PROJEKT:
encja: czynniki wysokiego ryzyka próchnicy wg Kidd i Joyston-Bechal
dowód: [9.9] "Według Kidd i Joyston-Bechal wysokie ryzyko próchnicy warunkują następujące czynniki: niska świadomość społeczna i zdrowotna, nieregularność wizyt w gabinecie stomatologicznym"
prawda: 2, 3, 4, 5
fałsz: 1 — [9.9] "nieregularność wizyt w gabinecie stomatologicznym"
A: mutacja=podmiana pozycji 3 na 1 | kotwica=stwierdzenie 1 wygląda na wiarygodne przez odwołanie do realnego elementu listy (wizyty kontrolne) | granica=[9.9] "nieregularność wizyt w gabinecie stomatologicznym" — czynnikiem ryzyka jest nieregularność, nie regularność wizyt
B: mutacja=podmiana pozycji 5 na 1 | kotwica=stwierdzenie 1 wygląda na wiarygodne przez odwołanie do realnego elementu listy | granica=[9.9] "nieregularność wizyt w gabinecie stomatologicznym" — czynnikiem ryzyka jest nieregularność, nie regularność wizyt
C: mutacja=usunięcie pozycji 4, 5 | kotwica=stwierdzenia 2 i 3 same w sobie są prawdziwe | granica=pomija dwie dodatkowe prawdziwe pozycje (4 i 5)
D: KLUCZ
E: mutacja=usunięcie pozycji 2 | kotwica=pozycje 3, 4, 5 są prawdziwe | granica=pomija dodatkową prawdziwą pozycję (2)
długości opcji: [2, 3, 4, 4, 4]

---

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Bash]_

_[Claude used Edit]_

Teraz 076 (kwantyfikator), 080 (kapitalizacja negacji + wyjaśnienie), 082 (odwołanie do materiału + wyjaśnienie), 083, 084, 085.

_[Claude used Edit]_

_[Claude used Bash]_

That mutacja text is still fine (doesn't reference the removed words). Now fix 080 negation capitalization and expand wyjaśnienie to 3-5 sentences.

_[Claude used Bash]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Bash]_

_[Claude used Edit]_

_[Claude used Edit]_

Teraz 083, 084 (trim distraktora E) i 085 (redesign wg planu).

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

Teraz ponowny audyt całego batcha.

_[Claude used Bash]_

0 błędów twardych. Zostały tylko kontekstowe warningi (dwa zest-bound "wszystkie wymienione" i jeden rozrzut długości). Teraz verify_source i bramka progów.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Czysto po permutacji. Walidacja, SQL, arkusz.

_[Claude used Bash]_

_[Claude used Bash]_

Tura 4 gotowa — cały rozdział 9 pokryty. Wysyłam pliki, potem robię raport końcowy i pokrycie.

**Claude shared: zac09-tura4-final.sql, zac09-tura4-arkusz.md**

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

All 4 tury present. Buduję łączony plik do sprawdzenia pokrycia całego rozdziału.

_[Claude used Bash]_

86 pytań łącznie (28+21+24+13). Sprawdzam pokrycie materiału i finalny rejestr-check dla całości.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Kontynuuję ID od ZAC09-087.

**Claude created `zac09-t5-batch01.txt`**

```
ID: ZAC09-087
TEMAT: ZAC-09
TYP: T-ZEST
POZIOM: trudne

PYTANIE:
Oceń poprawność stwierdzeń dotyczących skuteczności i charakteru
zapobiegania próchnicy zębów:

1) Jednym z kierunków zapobiegania próchnicy jest całkowite usunięcie węglowodanów z diety pacjenta.
2) Próchnica jest chorobą o jednolitej aktywności i jednakowym stopniu ryzyka u wszystkich pacjentów.
3) Dzięki właściwemu programowi profilaktycznemu próchnicę udaje się całkowicie wyeliminować u każdego pacjenta.
4) Zapobieganie próchnicy nie może być w pełni skuteczne, tak jak zapobieganie większości chorób zakaźnych.
5) Profilaktykę próchnicy określa się jako "zapobieganie małymi krokami", polegające na równoczesnym stosowaniu wszystkich dostępnych sposobów.

A. 1, 2, 4 i 5
B. 4 i 5
C. 2, 4 i 5
D. 3 i 4
E. 1 i 5

KLUCZ: b

WYJAŚNIENIE:
Zapobieganie próchnicy nie może być **w pełni skuteczne**, podobnie jak
zapobieganie większości chorób zakaźnych, dlatego określa się je jako
**zapobieganie małymi krokami** — równoczesne stosowanie wszystkich
dostępnych sposobów, które tylko osłabiają atak próchnicy. Nieprawdą jest,
że kierunkiem zapobiegania jest całkowite usunięcie węglowodanów z diety —
materiał wprost stwierdza, że jest to niemożliwe. Nieprawdą jest też, że
próchnica ma jednolitą aktywność i ryzyko u wszystkich pacjentów, ani że
udaje się ją całkowicie wyeliminować — jest chorobą wieloprzyczynową o
zmiennej aktywności, którą można co najwyżej uczynić "kontrolowaną".

PROJEKT:
encja: skuteczność i charakter zapobiegania próchnicy zębów
dowód: [9.1] "Zapobieganie próchnicy, chociaż jest właściwie ukierunkowane, nie może być w pełni skuteczne, tak jak np. zapobieganie większości chorób zakaźnych."
prawda: 4, 5
fałsz: 1 — [9.1] "a węglowodanów nie da się całkowicie usunąć z diety"; 2 — [9.1] "jest chorobą wieloprzyczynową, charakteryzującą się nie tylko różną aktywnością procesu chorobowego, ale i bardzo różnym stopniem ryzyka dotyczącego rozwoju i przebiegu choroby"; 3 — [9.1] "Wiadomo jednak, że nie da się jej zupełnie wyeliminować"
A: mutacja=dodanie pozycji 1, 2 | kotwica=oba dodatkowe stwierdzenia odwołują się do realnych elementów tematycznych | granica=stwierdzenia 1 i 2 są fałszywe co do treści
B: KLUCZ
C: mutacja=dodanie pozycji 2 | kotwica=stwierdzenie 2 wygląda jak realny opis cechy choroby | granica=[9.1] "jest chorobą wieloprzyczynową... bardzo różnym stopniem ryzyka" — aktywność i ryzyko są różne, nie jednolite
D: mutacja=podmiana pozycji 5 na 3 | kotwica=stwierdzenie 3 wygląda na wiarygodny, pozytywny wniosek z programu profilaktycznego | granica=[9.1] "nie da się jej zupełnie wyeliminować" — całkowita eliminacja jest wprost wykluczona
E: mutacja=podmiana pozycji 4 na 1 | kotwica=stwierdzenie 1 wygląda jak realny kierunek zapobiegania | granica=[9.1] "węglowodanów nie da się całkowicie usunąć z diety" — to nie jest realny, osiągalny kierunek zapobiegania
długości opcji: [2, 2, 2, 3, 4]

---

ID: ZAC09-088
TEMAT: ZAC-09
TYP: T-OCEN
POZIOM: średnie

PYTANIE:
Który z poniższych elementów nie wchodzi w skład zapobiegania próchnicy
osobniczego?

A. fluorowanie wody pitnej lub produktów masowego użytku
B. dbanie o higienę uzębienia i jamy ustnej
C. stosowanie odpowiedniej diety
D. stosowanie preparatów fluorkowych w postaci tabletek lub aplikacji miejscowej
E. stosowanie laków szczelinowych jako jednego z elementów czynnego zaangażowania pacjenta w utrzymanie zdrowia jamy ustnej

KLUCZ: a

WYJAŚNIENIE:
Zapobieganie osobnicze polega na dbaniu o **higienę** jamy ustnej,
stosowaniu odpowiedniej **diety**, stosowaniu **preparatów fluorkowych**
(tabletki, metody kontaktowe) oraz stosowaniu **laków szczelinowych**.
Fluorowanie wody pitnej lub produktów masowego użytku nie należy do tego
zestawu — jest to natomiast sposób realizacji zapobiegania **zbiorowego**
(masowego), a nie osobniczego.

PROJEKT:
encja: elementy zapobiegania próchnicy osobniczego
dowód: [9.3] "Zapobieganie osobnicze polega na: dbaniu o higienę uzębienia i jamy ustnej, stosowaniu odpowiedniej diety, stosowaniu preparatów fluorkowych (tabletki fluorkowe, metody kontaktowe – miejscowa aplikacja), stosowaniu laków szczelinowych."
A: KLUCZ
B: mutacja=kategoria, podmiana na realny element zapobiegania osobniczego | kotwica=higiena jamy ustnej jest realną pozycją z tego samego wyliczenia | granica=[9.3] "dbaniu o higienę uzębienia i jamy ustnej" — to element zapobiegania osobniczego, nie brakujący
C: mutacja=kategoria, podmiana na realny element zapobiegania osobniczego | kotwica=dieta jest realną pozycją z tego samego wyliczenia | granica=[9.3] "stosowaniu odpowiedniej diety" — to element zapobiegania osobniczego, nie brakujący
D: mutacja=kategoria, podmiana na realny element zapobiegania osobniczego | kotwica=preparaty fluorkowe są realną pozycją z tego samego wyliczenia | granica=[9.3] "stosowaniu preparatów fluorkowych (tabletki fluorkowe, metody kontaktowe – miejscowa aplikacja)" — to element zapobiegania osobniczego, nie brakujący
E: mutacja=kategoria, podmiana na realny element zapobiegania osobniczego z rozbudowanym uzasadnieniem | kotwica=laki szczelinowe są realną pozycją z tego samego wyliczenia | granica=[9.3] "stosowaniu laków szczelinowych" — to element zapobiegania osobniczego, nie brakujący

---

ID: ZAC09-089
TEMAT: ZAC-09
TYP: T-UZUP
POZIOM: trudne

PYTANIE:
U pacjenta wdrożono program profilaktyczny dostosowany do aktywności
procesu próchnicowego oraz indywidualnego stopnia ryzyka próchnicy. Jaki
efekt można dzięki temu uzyskać?

A. całkowite wyeliminowanie próchnicy u pacjenta, podobnie jak w przypadku chorób zakaźnych poddających się szczepieniu
B. zredukowanie liczby wymaganych wizyt kontrolnych do zera
C. uczynienie z próchnicy choroby "kontrolowanej" pod względem aktywności, bez pełnego wyeliminowania jej przyczyn
D. wyeliminowanie konieczności stosowania jakichkolwiek metod profilaktyki domowej
E. trwałe zablokowanie rozwoju próchnicy bez konieczności dalszej kontroli stopnia ryzyka

KLUCZ: c

WYJAŚNIENIE:
Zastosowanie programu profilaktycznego dostosowanego do **aktywności** i
**stopnia ryzyka** próchnicy pozwala na uczynienie z niej choroby
"**kontrolowanej**" pod względem aktywności, a nie na jej całkowite
wyeliminowanie. Nieprawdą jest, że efektem jest całkowita eliminacja
próchnicy porównywalna do szczepienia przeciw chorobom zakaźnym —
zapobieganie próchnicy jest wręcz mniej skuteczne niż zapobieganie
większości chorób zakaźnych. Program taki nie zwalnia też pacjenta z
dalszych wizyt kontrolnych ani z profilaktyki domowej, a ryzyko próchnicy
wymaga stałego monitorowania, a nie jednorazowego, trwałego zablokowania.

PROJEKT:
encja: efekt programu profilaktycznego dostosowanego do aktywności i ryzyka próchnicy
dowód: [9.1] "Zastosowanie programu profilaktycznego dostosowanego do aktywności i stopnia ryzyka próchnicy pozwala jednak na uczynienie z niej choroby „kontrolowanej” pod względem aktywności i nieniszczącej uzębienia."
A: mutacja=charakter-efektu, fałszywe zrównanie z eliminacją chorób zakaźnych | kotwica=porównanie do chorób zakaźnych jest realnym elementem materiału | granica=[9.1] "Zapobieganie próchnicy, chociaż jest właściwie ukierunkowane, nie może być w pełni skuteczne, tak jak np. zapobieganie większości chorób zakaźnych." — porównanie wskazuje na mniejszą, nie większą skuteczność
B: mutacja=efekt, fałszywe zredukowanie wizyt kontrolnych do zera | kotwica=wizyty kontrolne są realnym elementem opieki profilaktycznej opisanym w materiale | granica=[9.1] program dostosowany do ryzyka wymaga monitorowania, nie eliminuje potrzeby kontroli
C: KLUCZ
D: mutacja=efekt, fałszywe wyeliminowanie profilaktyki domowej | kotwica=profilaktyka domowa jest realnym, opisanym elementem systemu zapobiegania próchnicy | granica=[9.1] program dostosowany do ryzyka uzupełnia, a nie zastępuje profilaktykę domową
E: mutacja=charakter-efektu, fałszywe trwałe zablokowanie bez kontroli | kotwica=blokowanie rozwoju próchnicy jest realnym celem profilaktyki | granica=[9.1] "nie da się jej zupełnie wyeliminować" — efekt to kontrola aktywności, nie trwałe i ostateczne zablokowanie choroby

---

```

_[Claude used Bash]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Bash]_

Czysto. Teraz verify_source, bramka, rejestr.

_[Claude used Bash]_

Wszystko czyste. Permutuję, waliduję, eksportuję.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude shared: zac09-tura5-final.sql, zac09-tura5-arkusz.md**

Teraz raport końcowy dla całego rozdziału.

_[Claude used Bash]_

**Claude created `zac09-raport-koncowy.md`**

```markdown
# Raport końcowy — Rozdział 9: Zapobieganie próchnicy zębów zac09.txt

## Podsumowanie liczbowe

| Tura | Zakres materiału | ID pytań | Liczba pytań | Batch-label |
|---|---|---|---|---|
| 1 | 9.1–9.4 (część), higiena jamy ustnej | ZAC09-001 – 028 | 28 | e_zac_2026/1 |
| 2 | 9.4 (koniec) – 9.5, higiena + profilaktyka fluorkowa (wstęp) | ZAC09-029 – 049 | 21 | e_zac_2026/2 |
| 3 | 9.6–9.7, profilaktyka fluorkowa endogenna i egzogenna | ZAC09-050 – 073 | 24 | e_zac_2026/3 |
| 4 | 9.8–9.9, lakowanie zębów + profilaktyka wg grup ryzyka | ZAC09-074 – 086 | 13 | e_zac_2026/4 |
| 5 | domykająca — luki w 9.1 i 9.3 wykryte przez `coverage.py` | ZAC09-087 – 089 | 3 | e_zac_2026/5 |
| **Razem** | **cały rozdział 9** | **ZAC09-001 – 089** | **89** | — |

## Typy pytań (całość)

- T-UZUP (uzupełnienie): 35
- T-OCEN (ocena zależności): 25
- T-ZEST (zestawieniowe, 5 stwierdzeń): 29

## Rozkład kluczy (całość)

a=20, b=19, c=19, d=16, e=15 — rozkład zbliżony do równomiernego (17.8
oczekiwane na literę przy 89 pytaniach), bez wyraźnego obciążenia.

## Status audytu

Wszystkie 5 tur przeszły pełną ścieżkę: `audit_batch.py` → 0 błędów
twardych w każdej turze po permutacji (`apply_plan.py`) → `verify_source.py`
→ 100% pokrycia cytatów we wszystkich turach (łącznie ponad 110
zweryfikowanych cytatów, 0 niepotwierdzonych) → `narzedzia/bramka_progi.py`
→ 0 błędów twardych → `registry.py check` → brak kolizji z 181 wcześniej
wydanymi pytaniami ani między nowymi turami.

Utrzymujące się ostrzeżenia mają charakter kontekstowy i są świadomie
zaakceptowane:
- kilkukrotny kwantyfikator absolutny w opcjach „wszystkie wymienione” /
  „żadne z wymienionych” — tekst wiążący z `zest_builder.py`, nie do
  usunięcia bez złamania reguły „kopiuj dosłownie”;
- 1 fałszywie dodatni sygnał `bramka_progi.py` na ZAC09-075 — zakresy
  liczbowe w opcjach A/B dotyczą różnych jednostek (dni/lata) i różnych
  odniesień (zęby trzonowe vs przedtrzonowe), narzędzie tego nie
  rozróżnia — analogiczny fałszywy alarm jak w Turze 2 na ZAC09-041.

## Pokrycie materiału (`coverage.py`)

Po Turze 4 wykryto lukę: podrozdziały 9.1 (Wprowadzenie, 350 słów, tylko 1
pytanie) i 9.3 (Zapobieganie osobnicze, 49 słów, 0 pytań). Tura 5 (3
pytania) domknęła tę lukę. Finalny raport pokrycia:

```
9/9 podrozdziałów z pytaniami (100%)
Materiał pokryty równomiernie.
```

## Dostarczone pliki

Dla każdej tury: `*.sql` (gotowe do importu) oraz `*-arkusz.md` (arkusz do
ślepej recenzji, bez kluczy i wyjaśnień).

## Krytyczne — zanim pytania trafią do bazy

**Żadna tura nie została jeszcze dopisana do rejestru
(`registry.py add`).** Zgodnie z wiążącą procedurą (`CLAUDE.md`, krok 11–12)
każda tura wymaga ślepej recenzji przeprowadzonej w **osobnej sesji
czatu** — do tej sesji należy przesłać wyłącznie arkusz (`*-arkusz.md`)
razem z odpowiednim wycinkiem materiału źródłowego, nigdy pliku batcha z
kluczami. Dopiero po potwierdzeniu recenzji każdej tury z osobna wolno
uruchomić `registry.py add` dla tej tury.

Recenzja pięciu arkuszy = pięć osobnych sesji (lub jedna sesja przechodząca
przez wszystkie pięć arkuszy po kolei, o ile świadomie widzi tylko treść
pytań bez kluczy).

```

**Claude shared: zac09-raport-koncowy.md**

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

Cały rozdział 9 gotowy — wszystkie 5 tur (89 pytań) przeszły pełną ścieżkę techniczną: audyt, weryfikację źródła, bramkę progów i sprawdzenie rejestru, wszystko na czysto. `coverage.py` po dosypaniu Tury 5 (łatającej lukę w podrozdziałach 9.1/9.3, którą Tura 1 zostawiła słabo pokrytą) pokazuje 9/9 podrozdziałów z równomiernym pokryciem.

Podsumowanie:
- **89 pytań** łącznie (T-UZUP 35, T-OCEN 25, T-ZEST 29), klucze rozłożone niemal równo (a=20 b=19 c=19 d=16 e=15)
- 5 kompletów SQL + arkuszy do ślepej recenzji wysłanych na czacie
- raport końcowy i notatka o stanie zapisana w projekcie „Kurs na LDEK" (`claude/STAN-ZAC09.md`), żeby kolejna sesja wiedziała, gdzie to zostawiłem

Zgodnie z procedurą **zatrzymałem się przed `registry.py add`** dla wszystkich pięciu tur — to wymaga ślepej recenzji w osobnej sesji czatu (arkusz + wycinek materiału, nigdy plik batcha z kluczami). Jak zrobisz recenzję, wracamy i dopisujemy potwierdzone tury do rejestru.

[attachment: zac09-tura2-arkusz.md]

[attachment: zac09-tura3-arkusz.md]

[attachment: zac09-tura4-final.sql]

[attachment: zac09-tura4-arkusz.md]

[attachment: zac09-tura5-final.sql]

[attachment: zac09-tura5-arkusz.md]

[attachment: zac09-raport-koncowy.md]

## Human

dasz arkusz zbity ze wszystkich tur. -1 do 5?

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

Zbity arkusz gotowy — wszystkie 89 pytań z Tur 1–5 w jednym pliku, w kolejności ZAC09-001 do 089, bez kluczy i wyjaśnień. Wysyłam go, ale zwróć uwagę na jedno: to jednak spory arkusz, więc razem z nim będziesz musiał podpiąć **cały** materiał źródłowy `zac09.txt` (nie sam wycinek jednej tury) do sesji recenzyjnej.

**Claude shared: zac09-arkusz-caly-rozdzial.md, zac09.txt**

Masz oba pliki. Otwórz nową sesję czatu, wklej arkusz + materiał i przejedź przez wszystkie 89 pytań — dopiero po tej recenzji wracamy i dopisuję potwierdzone do rejestru.

[attachment: zac09-arkusz-caly-rozdzial.md]

[attachment: zac09.txt]

## Human

ZAC09-001 | a | 4 | SPRZECZNE: materiał podaje także, że wapnienie płytki może rozpocząć się po 3 dniach, choć dalej stwierdza obecność pierwszych ognisk wapnienia już po 6 godzinach
ZAC09-002 | c | 5 |
ZAC09-003 | b | 5 |
ZAC09-004 | c | 5 |
ZAC09-005 | e | 5 |
ZAC09-006 | a | 5 |
ZAC09-007 | d | 5 |
ZAC09-008 | d | 5 |
ZAC09-009 | b | 5 |
ZAC09-010 | a | 5 |
ZAC09-011 | e | 5 |
ZAC09-012 | b | 5 |
ZAC09-013 | a | 5 |
ZAC09-014 | d | 5 |
ZAC09-015 | b | 5 |
ZAC09-016 | e | 5 |
ZAC09-017 | d | 5 |
ZAC09-018 | e | 5 |
ZAC09-019 | a | 5 |
ZAC09-020 | c | 5 |
ZAC09-021 | b | 5 |
ZAC09-022 | c | 5 |
ZAC09-023 | d | 5 |
ZAC09-024 | e | 5 |
ZAC09-025 | c | 5 |
ZAC09-026 | b | 5 |
ZAC09-027 | c | 5 |
ZAC09-028 | a | 5 |
ZAC09-029 | c | 3 | DWIE: a i c dają się obronić; materiał przeciwstawia dokładne, lecz czasochłonne OHI/Pl.I praktyczniejszemu API
ZAC09-030 | e | 5 |
ZAC09-031 | a | 5 |
ZAC09-032 | b | 5 |
ZAC09-033 | c | 5 |
ZAC09-034 | a | 5 |
ZAC09-035 | d | 5 |
ZAC09-036 | a | 5 |
ZAC09-037 | d | 5 |
ZAC09-038 | e | 5 |
ZAC09-039 | c | 5 |
ZAC09-040 | e | 5 |
ZAC09-041 | e | 5 |
ZAC09-042 | b | 5 |
ZAC09-043 | a | 5 |
ZAC09-044 | a | 5 |
ZAC09-045 | b | 4 | SPRZECZNE: materiał podaje 10–20 minut, ale dalej dla 4–8 drażetek ksylitolu wskazuje 5–10 minut po posiłkach
ZAC09-046 | d | 5 |
ZAC09-047 | b | 5 |
ZAC09-048 | c | 5 |
ZAC09-049 | d | 5 |
ZAC09-050 | d | 5 |
ZAC09-051 | e | 5 |
ZAC09-052 | e | 5 |
ZAC09-053 | b | 5 |
ZAC09-054 | d | 5 |
ZAC09-055 | d | 5 |
ZAC09-056 | c | 5 |
ZAC09-057 | c | 5 |
ZAC09-058 | b | 5 |
ZAC09-059 | a | 5 |
ZAC09-060 | b | 5 |
ZAC09-061 | a | 5 |
ZAC09-062 | b | 5 |
ZAC09-063 | d | 5 |
ZAC09-064 | d | 5 |
ZAC09-065 | a | 4 |
ZAC09-066 | e | 5 |
ZAC09-067 | c | 5 |
ZAC09-068 | a | 5 |
ZAC09-069 | a | 3 | NIEJASNE: nie podano wieku dziecka; materiał zaleca krople dzieciom niepotrafiącym ssać tabletki, ale tabele suplementacji przewidują dawkę 0 u najmłodszych grup wiekowych
ZAC09-070 | c | 5 |
ZAC09-071 | e | 5 |
ZAC09-072 | c | 5 |
ZAC09-073 | b | 5 |
ZAC09-074 | b | 5 |
ZAC09-075 | b | 5 |
ZAC09-076 | a | 5 |
ZAC09-077 | d | 5 |
ZAC09-078 | a | 5 |
ZAC09-079 | e | 5 |
ZAC09-080 | a | 5 |
ZAC09-081 | c | 5 |
ZAC09-082 | c | 5 |
ZAC09-083 | e | 5 |
ZAC09-084 | b | 5 |
ZAC09-085 | c | 5 |
ZAC09-086 | d | 5 |
ZAC09-087 | b | 5 |
ZAC09-088 | c | 5 |
ZAC09-089 | a | 5 |

## Assistant

_[Claude used Bash]_

**Claude created `zac09-recenzja-odpowiedzi.txt`**

```
ZAC09-001 | a | 4 | SPRZECZNE: materiał podaje także, że wapnienie płytki może rozpocząć się po 3 dniach, choć dalej stwierdza obecność pierwszych ognisk wapnienia już po 6 godzinach
ZAC09-002 | c | 5 |
ZAC09-003 | b | 5 |
ZAC09-004 | c | 5 |
ZAC09-005 | e | 5 |
ZAC09-006 | a | 5 |
ZAC09-007 | d | 5 |
ZAC09-008 | d | 5 |
ZAC09-009 | b | 5 |
ZAC09-010 | a | 5 |
ZAC09-011 | e | 5 |
ZAC09-012 | b | 5 |
ZAC09-013 | a | 5 |
ZAC09-014 | d | 5 |
ZAC09-015 | b | 5 |
ZAC09-016 | e | 5 |
ZAC09-017 | d | 5 |
ZAC09-018 | e | 5 |
ZAC09-019 | a | 5 |
ZAC09-020 | c | 5 |
ZAC09-021 | b | 5 |
ZAC09-022 | c | 5 |
ZAC09-023 | d | 5 |
ZAC09-024 | e | 5 |
ZAC09-025 | c | 5 |
ZAC09-026 | b | 5 |
ZAC09-027 | c | 5 |
ZAC09-028 | a | 5 |
ZAC09-029 | c | 3 | DWIE: a i c dają się obronić; materiał przeciwstawia dokładne, lecz czasochłonne OHI/Pl.I praktyczniejszemu API
ZAC09-030 | e | 5 |
ZAC09-031 | a | 5 |
ZAC09-032 | b | 5 |
ZAC09-033 | c | 5 |
ZAC09-034 | a | 5 |
ZAC09-035 | d | 5 |
ZAC09-036 | a | 5 |
ZAC09-037 | d | 5 |
ZAC09-038 | e | 5 |
ZAC09-039 | c | 5 |
ZAC09-040 | e | 5 |
ZAC09-041 | e | 5 |
ZAC09-042 | b | 5 |
ZAC09-043 | a | 5 |
ZAC09-044 | a | 5 |
ZAC09-045 | b | 4 | SPRZECZNE: materiał podaje 10–20 minut, ale dalej dla 4–8 drażetek ksylitolu wskazuje 5–10 minut po posiłkach
ZAC09-046 | d | 5 |
ZAC09-047 | b | 5 |
ZAC09-048 | c | 5 |
ZAC09-049 | d | 5 |
ZAC09-050 | d | 5 |
ZAC09-051 | e | 5 |
ZAC09-052 | e | 5 |
ZAC09-053 | b | 5 |
ZAC09-054 | d | 5 |
ZAC09-055 | d | 5 |
ZAC09-056 | c | 5 |
ZAC09-057 | c | 5 |
ZAC09-058 | b | 5 |
ZAC09-059 | a | 5 |
ZAC09-060 | b | 5 |
ZAC09-061 | a | 5 |
ZAC09-062 | b | 5 |
ZAC09-063 | d | 5 |
ZAC09-064 | d | 5 |
ZAC09-065 | a | 4 |
ZAC09-066 | e | 5 |
ZAC09-067 | c | 5 |
ZAC09-068 | a | 5 |
ZAC09-069 | a | 3 | NIEJASNE: nie podano wieku dziecka; materiał zaleca krople dzieciom niepotrafiącym ssać tabletki, ale tabele suplementacji przewidują dawkę 0 u najmłodszych grup wiekowych
ZAC09-070 | c | 5 |
ZAC09-071 | e | 5 |
ZAC09-072 | c | 5 |
ZAC09-073 | b | 5 |
ZAC09-074 | b | 5 |
ZAC09-075 | b | 5 |
ZAC09-076 | a | 5 |
ZAC09-077 | d | 5 |
ZAC09-078 | a | 5 |
ZAC09-079 | e | 5 |
ZAC09-080 | a | 5 |
ZAC09-081 | c | 5 |
ZAC09-082 | c | 5 |
ZAC09-083 | e | 5 |
ZAC09-084 | b | 5 |
ZAC09-085 | c | 5 |
ZAC09-086 | d | 5 |
ZAC09-087 | b | 5 |
ZAC09-088 | c | 5 |
ZAC09-089 | a | 5 |

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Dobra, potwierdzone 3 realne problemy merytoryczne (029, 045, 069) i jeden przypadek, gdzie materiał tylko wygląda na sprzeczny (001). Naprawiam po kolei.

_[Claude used Bash]_

_[Claude used Edit]_

_[Claude used Bash]_

_[Claude used Bash]_

Teraz naprawiam 029 i 045 w Turze 2.

_[Claude used Edit]_

_[Claude used Bash]_

_[Claude used Edit]_

_[Claude used Bash]_

_[Claude used Edit]_

_[Claude used Edit]_

Teraz naprawiam 069 w Turze 3 — doprecyzowuję wiek dziecka, żeby nie kolidował z tabelami dawkowania.

_[Claude used Edit]_

_[Claude used Bash]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Edit]_

_[Claude used Bash]_

Dobra, teraz weryfikacja źródła dla wszystkich trzech i bramka progów.

_[Claude used Bash]_

_[Claude used Bash]_

Wszystkie technicznie gotowe. Regeneruję SQL i arkusze.

_[Claude used Bash]_

_[Claude used Bash]_

Nadal 89 pytań, 9/9 podrozdziałów, brak kolizji w rejestrze. Regeneruję zbity arkusz.

_[Claude used Bash]_

_[Claude used Bash]_

**Claude shared: zac09-tura1-final.sql, zac09-tura2-final.sql, zac09-tura3-final.sql**

_[Claude used Projects]_

Recenzja rozstrzygnięta: **89/89 zgodność klucza (100%)**, ale Twoje 4 zastrzeżenia były warte sprawdzenia — 3 okazały się realne, naprawiłem je i zregenerowałem SQL:

**ZAC09-029** (miałeś rację) — dystraktor A był w gruncie rzeczy parafrazą klucza C, nie odwróconą zależnością jak miał być. Przeformułowałem A tak, żeby faktycznie przeczył kierunkowi zależności.

**ZAC09-045** (miałeś rację) — pytałem wąsko o gumę z ksylitolem, a materiał ma osobny, bardziej szczegółowy przelicznik czasu specyficzny dla ksylitolu (5–10 min z dawkowania drażetek), różny od ogólnych 10–20 min dla „gumy z ksylitolem, sorbitolem lub fluorkiem", na których faktycznie oparty był klucz. Rozszerzyłem trzon do pełnej triady, zgodnie z tym, co klucz realnie pokrywa.

**ZAC09-069** (miałeś rację) — winietka „najmłodsze dziecko" kolidowała z tabelami dawkowania, które dla najmłodszej grupy wiekowej dają dawkę 0. Doprecyzowałem wiek na 4 lata (mieści się w obu tabelach w przedziale 0,25 mg) i przyczynę niezdolności do ssania tabletki opisałem jako indywidualną, nie wiekową.

**ZAC09-001** sprawdziłem i to pozorna sprzeczność — materiał najpierw luźno wspomina "po 3 dniach", a chwilę później precyzuje: pierwsze ogniska po 6h, wyraźne/widoczne wapnienie dopiero po 3 dniach. Klucz był poprawny, tylko doprecyzowałem cytat i wyjaśnienie, żeby ta różnica była czytelna też dla zdającego.

Po poprawkach przegoniłem cały pipeline jeszcze raz na tych 3 turach — 0 błędów, 100% pokrycia cytatów, bez kolizji rejestru. Stan zapisany w projekcie.

Zostaje ostatni krok: potwierdzasz, że wszystko gra, i odpalam `registry.py add` dla wszystkich 5 tur — wtedy pytania trafiają do rejestru i mogę wygenerować finalny SQL do importu.

[attachment: zac09-tura1-final.sql]

[attachment: zac09-tura2-final.sql]

[attachment: zac09-tura3-final.sql]

## Human

no mi pasuje. dawaj wielkiego SQL

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Rejestr ma 181 pozycji. Dopisuję wszystkie 5 tur ZAC-09.

_[Claude used Bash]_

Dopisane — rejestr ma teraz 270 pozycji (181 + 89 nowych). Buduję jeden wielki SQL dla całego rozdziału.

_[Claude used Bash]_

_[Claude used Bash]_

Wygląda dobrze — jedno `INSERT`, 89 pytań, `ON CONFLICT` update, synchronizacja licznika. Dostarczam.

**Claude shared: zac09-CALY-ROZDZIAL-final.sql**

_[Claude used Projects]_

Masz go — jeden SQL na cały rozdział 9, 89 pytań, gotowy do wrzucenia do Supabase. Rejestr dopisany (270 pozycji). Zapisałem stan w projekcie, więc jak wrócisz do fabryki, wiadomo że ten rozdział jest zamknięty i co robić dalej (kolejny materiał albo dokończenie ZAC-04/ZAC-05, jak wynika z Twojego wcześniejszego stanu środowiska).

## Human

wazna rzecz. w pytaniach, w sensie tam gdzie jest lity tekst to nie enteruj

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Identyczne wyniki jak przed poprawką whitespace — 0 błędów wszędzie. Weryfikacja źródła i bramka progów dla pewności.

_[Claude used Bash]_

Wszystko czyste. Rebuduję cały rozdział i finalny SQL.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Naprawione — wyjaśnienia i trzony pytań są teraz w jednej ciągłej linii, bez wciśniętych enterów łamiących zdania w środku (plik SQL spadł z 1064 do 281 linii, bo każde pytanie to teraz jedna zwarta całość). Sprawdzone: audyt, weryfikacja źródła i rejestr — wszystko dalej czyste, to była czysto kosmetyczna poprawka.

**Claude shared: zac09-CALY-ROZDZIAL-final.sql**

_[Claude used Projects]_

_[Claude used Edit]_

_[Claude used Projects]_

Zapamiętane i wpisane do `KARTA-TURY.md` w projekcie — od teraz PYTANIE (poza listą T-ZEST) i WYJAŚNIENIE piszę jako jeden ciągły wiersz bez ręcznych enterów, żeby nie łamać zdań w bazie. Poprawiony SQL masz wyżej, gotowy do importu.

## Human

kurwa. daj mi skrypt do wyczyszczenia wszystkiego z supabase z tego tematu bo się rozjechalo i zdublowaly pytania xD

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `zac09-CZYSZCZENIE.sql`**

```sql
-- ============================================================
-- CZYSZCZENIE ZAC-09 — usuwa WSZYSTKIE pytania tego tematu z Supabase,
-- żeby zrobić czysty, jednorazowy import wielkiego SQL-a od zera.
--
-- DLACZEGO SIĘ ZDUBLOWAŁO:
-- to_sql.py liczy nowe ID jako "obecny MAX(id) dla tematu + kolejne numery"
-- W MOMENCIE URUCHOMIENIA SQL-a w bazie, a nie w momencie generowania pliku.
-- Każde osobne uruchomienie (tura 1-3, potem poprawione tura 1-3, potem
-- wielki SQL) doklejało NOWĄ porcję ID zamiast nadpisać starą — bo
-- ON CONFLICT (id) łapie tylko identyczne ID, a te za każdym razem
-- wychodziły inne. Efekt: ta sama treść pod wieloma różnymi ID.
--
-- JAK UŻYĆ:
-- 1) Uruchom najpierw sam blok DIAGNOSTYKA (poniżej) i zobacz, ile
--    naprawdę jest wierszy z topic_id = 'ZAC-09'.
-- 2) Jeśli liczba wygląda na rozdmuchaną (powinno być 89) — odpal całość
--    tego pliku. Jest w transakcji (BEGIN...COMMIT), więc jeśli coś
--    wygląda źle po DELETE, możesz zamiast COMMIT dać ROLLBACK.
-- 3) Dopiero POTEM zaimportuj `zac09-CALY-ROZDZIAL-final.sql` — RAZ,
--    jednorazowo. Nie odpalaj już osobnych plików per tura, mamy jeden
--    zbiorczy plik właśnie po to, żeby uniknąć tego bałaganu.
-- ============================================================

-- ── DIAGNOSTYKA (bezpieczne, nic nie zmienia) ──────────────────────
-- Odpal to osobno PRZED czyszczeniem, żeby zobaczyć skalę problemu.
SELECT topic_id, COUNT(*) AS ile, MIN(id) AS pierwsze_id, MAX(id) AS ostatnie_id
  FROM public.questions
 WHERE topic_id = 'ZAC-09'
 GROUP BY topic_id;

-- ── WŁAŚCIWE CZYSZCZENIE ────────────────────────────────────────────
BEGIN;

-- ile usuwamy — zapisz sobie tę liczbę, zanim dasz COMMIT
SELECT COUNT(*) AS do_usuniecia FROM public.questions WHERE topic_id = 'ZAC-09';

DELETE FROM public.questions WHERE topic_id = 'ZAC-09';

-- zeruje licznik w topics, żeby nie został z poprzedniej (zawyżonej) wartości
UPDATE public.topics
   SET question_count = 0
 WHERE id = 'ZAC-09';

-- kontrola: to musi zwrócić 0
SELECT COUNT(*) AS zostalo_po_usunieciu FROM public.questions WHERE topic_id = 'ZAC-09';

-- Jeśli powyższe "zostalo_po_usunieciu" = 0 → wpisz COMMIT;
-- Jeśli coś wygląda źle → wpisz ROLLBACK; i nic się nie zmieni.
COMMIT;

-- ============================================================
-- Po tym: zaimportuj RAZ wyniki/zac09-CALY-ROZDZIAL-final.sql.
-- On sam policzy ID od zera (MAX z pustej tabeli = 0) i wstawi 89 pytań
-- ZAC09-001 ... ZAC09-089. Więcej nic z tego tematu nie odpalaj ponownie
-- bez uprzedniego czyszczenia — inaczej wróci to samo.
-- ============================================================

```

**Claude shared: zac09-CZYSZCZENIE.sql**

Masz. Krótko co się stało: `to_sql.py` liczy nowe ID jako „obecny najwyższy numer w bazie dla tego tematu + kolejne" — i liczy to **w momencie odpalenia SQL-a w Supabase**, nie w momencie generowania pliku. Skoro odpaliłeś kolejno: tury 1–3, potem poprawione tury 1–3, potem wielki SQL — każde uruchomienie widziało już podbity MAX i doklejało **nową** porcję ID z tą samą treścią, zamiast nadpisać starą (bo `ON CONFLICT` łapie tylko identyczne ID, a te za każdym razem wychodziły inne).

Instrukcja w pliku, w skrócie:
1. Najpierw odpal sam SELECT diagnostyczny na górze — zobacz ile realnie siedzi wierszy z `topic_id = 'ZAC-09'` (powinno być 89, pewnie jest znacznie więcej).
2. Odpal cały skrypt — jest w transakcji, więc po DELETE zobaczysz kontrolny COUNT i możesz dać `ROLLBACK` zamiast `COMMIT`, jeśli coś wygląda podejrzanie.
3. Dopiero potem zaimportuj `zac09-CALY-ROZDZIAL-final.sql` **raz**, i już nic osobno per tura — od tego wielki plik miał być, żeby tego uniknąć.

Zapisuję to też w projekcie, żeby przyszła sesja pamiętała o tej pułapce przy imporcie.

_[Claude used Projects]_

Zapisane. Daj znać po odpaleniu czyszczenia i importu, czy się zgadza — a jak chcesz, mogę też dorzucić szybki skrypt weryfikacyjny (SELECT sprawdzający, że w bazie jest dokładnie 89 unikalnych ZAC09-001…089 bez duplikatów treści).

[attachment: zac09-CZYSZCZENIE.sql]

## Human

kurwa jeszcze raz. zobacz. jak masz pytanie. np cos tam cos tam cos tam litym tekstem. to nie ładujesz enterów bo po chuj. ale jak w pytaniu jest wyliczanka, np punkty, to przed tymi wszystkimi punktorami trzeba dać enter, bo inaczej się zlewa i wyglada źle. nie sadzisz? ma byc tak jak na screenie. zrob stosowny edit w SQL ze wszystkimi

[attachment: Zrzut ekranu 20260813 o 14.34.08.png]

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

29/29 trafień. Sprawdzam wynik i przepuszczam przez cały pipeline jeszcze raz.

_[Claude used Bash]_

Dokładnie jak na screenie. Teraz cały pipeline jeszcze raz, żeby się upewnić że nic nie pękło.

_[Claude used Bash]_

_[Claude used Bash]_

Wszystko czyste. Rebuduję cały rozdział i finalny SQL.

_[Claude used Bash]_

_[Claude used Bash]_

Blank line zachowany aż do SQL-a. Dostarczam poprawiony wielki plik.

**Claude shared: zac09-CALY-ROZDZIAL-final.sql**

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Edit]_

_[Claude used Projects]_

Wszystkie 29 pytań T-ZEST poprawione (pusta linia przed listą punktów), reszta bez enterów jak wcześniej. Zasada zapisana w projekcie na przyszłość, żeby to się nie powtórzyło. Pamiętaj: to jest już druga wersja wielkiego SQL-a w tym wątku — jak będziesz odpalał czyszczenie + import, bierz ten ostatni plik, nie któryś ze starszych z góry rozmowy.

[attachment: zac09-CALY-ROZDZIAL-final.sql]

## Human

<uploaded_files>
<file><file_path>10_Etiologia_prochnicy_CZYSTY_TEKST.txt</file_path><file_uuid>47c14353-afd7-4499-be0e-893230404465</file_uuid></file>
</uploaded_files>

jest git. batchujemy teraz temat 10

[attachment: 10_Etiologia_prochnicy_CZYSTY_TEKST.txt]

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

All the header locators and list conversions landed correctly. Let me spot-check the two mid-paragraph splits and confirm nothing else broke, then verify word-for-word integrity against the raw file.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Now let's kick off Tura 1's pipeline.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `zac10-t1-batch01.txt`**

```
ID: ZAC10-001
TEMAT: ZAC-10
TYP: T-UZUP
POZIOM: średnie

PYTANIE:
Wskaż zestaw czynników, których jednoczesne, odpowiednio długotrwałe współwystępowanie warunkuje rozwój zmiany próchnicowej:

A. obecność płytki nazębnej, podaż odpowiednich węglowodanów, obniżone wydzielanie śliny oraz odpowiednio długi czas współdziałania tych czynników
B. obecność płytki nazębnej, podaż odpowiednich węglowodanów, podatność powierzchni zęba oraz wysoka aktywność enzymów proteolitycznych śliny
C. niedobór fluoru w diecie, podaż odpowiednich węglowodanów, podatność powierzchni zęba oraz odpowiednio długi czas współdziałania tych czynników
D. obecność płytki nazębnej, podaż odpowiednich węglowodanów, podatność powierzchni zęba oraz odpowiednio długi czas współdziałania tych czynników
E. obecność płytki nazębnej, wysokie pH śliny, podatność powierzchni zęba oraz odpowiednio długi czas współdziałania tych czynników

KLUCZ: d

WYJAŚNIENIE:
Rozwój zmiany próchnicowej wymaga jednoczesnego współdziałania czterech czynników: **obecności płytki nazębnej**, **podaży odpowiednich węglowodanów** (głównie sacharozy), **podatności powierzchni zęba** oraz odpowiednio **długiego czasu**, w którym te trzy czynniki współwystępują. Zastąpienie któregokolwiek z nich innym mechanizmem — obniżonym wydzielaniem śliny, aktywnością enzymów proteolitycznych, niedoborem fluoru czy wysokim pH śliny — nie oddaje istoty klasycznego mechanizmu kariogenezy. Brak choćby jednego z czterech oryginalnych elementów przerywa łańcuch prowadzący do demineralizacji szkliwa, dlatego próchnica rozwinie się tylko wtedy, gdy działają one łącznie.

PROJEKT:
encja: cztery klasyczne czynniki warunkujące rozwój próchnicy (płytka, węglowodany, podatność powierzchni, czas)
dowód: [10.1] "rozwój zmiany próchnicowej warunkuje współwystępowanie następujących czynników: 1) obecność płytki nazębnej (dental plaque), 2) podaż odpowiednich węglowodanów (głównie sacharozy), 3) podatność (wrażliwość) powierzchni zęba,"
A: mutacja=podmiana pozycji "podatność powierzchni zęba" na "obniżone wydzielanie śliny" | kotwica=obniżone wydzielanie śliny brzmi jak realny czynnik ryzyka próchnicy | granica=[10.1] "podatność (wrażliwość) powierzchni zęba" — to trzeci z czterech oryginalnych czynników, nie wydzielanie śliny
B: mutacja=podmiana pozycji "czas" na "aktywność enzymów proteolitycznych śliny" | kotwica=enzymy proteolityczne śliny to realny element opisany w rozdziale o ślinie | granica=[10.1] "odpowiednio długi czas, w którym współwystępują trzy powyższe czynniki" — czwartym czynnikiem jest czas, nie aktywność enzymatyczna
C: mutacja=podmiana pozycji "płytka nazębna" na "niedobór fluoru w diecie" | kotwica=niedobór fluoru brzmi jak wiarygodny czynnik ryzyka próchnicy | granica=[10.1] "obecność płytki nazębnej (dental plaque)" — to pierwszy z czterech czynników, fluor nie jest jednym z nich
D: KLUCZ
E: mutacja=podmiana pozycji "węglowodany" na "wysokie pH śliny" | kotwica=pH śliny jest realnym parametrem opisywanym w kontekście próchnicy | granica=[10.1] "podaż odpowiednich węglowodanów (głównie sacharozy)" — drugim czynnikiem są węglowodany, a wysokie pH działałoby wręcz ochronnie

---

ID: ZAC10-002
TEMAT: ZAC-10
TYP: T-OCEN
POZIOM: trudne

PYTANIE:
Nieprawidłowym stwierdzeniem dotyczącym dwuetapowej teorii kwasowej próchnicy sformułowanej przez Millera w 1890 roku jest to, że:

A. pierwszy i drugi etap teorii Millera to w istocie dwie nazwy tego samego zjawiska — bakteryjnego rozkładu substancji organicznych szkliwa
B. pierwszym etapem miał być bakteryjny atak kwasów na powierzchnię szkliwa, określany jako demineralizacja
C. drugim etapem było rozpuszczenie substancji organicznych szkliwa, określane jako proteoliza
D. teoria Millera zakładała dwustopniowy przebieg próchnicy, w którym po etapie demineralizacji następował etap proteolizy
E. eksperymentalne potwierdzenie niezbędności bakterii dla rozwoju próchnicy uzyskano dopiero znacznie później, w badaniach Orlando (1950) i Keyesa (1960)

KLUCZ: a

WYJAŚNIENIE:
Teoria Millera z 1890 roku opisywała **dwa odrębne, następujące po sobie etapy** próchnicy: najpierw **bakteryjny atak kwasów** na szkliwo, czyli demineralizację, a dopiero potem **rozpuszczenie substancji organicznych**, czyli proteolizę. Traktowanie tych dwóch etapów jako dwóch nazw tego samego zjawiska jest błędne — demineralizacja i proteoliza to odmienne procesy chemiczne, dotyczące różnych składników szkliwa i zachodzące w innej kolejności. Dopiero kilkadziesiąt lat później, w eksperymentach na zwierzętach gnotobiotycznych, udowodniono, że obecność bakterii jest rzeczywiście niezbędna do powstania zmiany próchnicowej.

PROJEKT:
encja: dwuetapowa teoria kwasowa próchnicy Millera (1890)
dowód: [10.1] "Już w 1890 roku Miller w swojej kwasowej teorii powstawania próchnicy postulował dwustopniowy jej przebieg. Pierwszym etapem miał być „bakteryjny atak kwasów na powierzchnię szkliwa”, czyli demineralizacja, a drugim – „rozpuszczenie substancji organicznych”, czyli proteoliza."
A: KLUCZ (fałszywa tożsamość — nieprawidłowe, bo etapy są odrębne, nie tożsame)
B: mutacja=brak, stwierdzenie prawdziwe | kotwica=wierny opis pierwszego etapu | granica=[10.1] "Pierwszym etapem miał być „bakteryjny atak kwasów na powierzchnię szkliwa”, czyli demineralizacja"
C: mutacja=brak, stwierdzenie prawdziwe | kotwica=wierny opis drugiego etapu | granica=[10.1] "a drugim – „rozpuszczenie substancji organicznych”, czyli proteoliza"
D: mutacja=brak, stwierdzenie prawdziwe | kotwica=poprawnie oddaje kolejność dwóch etapów | granica=[10.1] "postulował dwustopniowy jej przebieg. Pierwszym etapem miał być... a drugim..."
E: mutacja=brak, stwierdzenie prawdziwe | kotwica=poprawnie oddaje chronologię potwierdzenia eksperymentalnego | granica=[10.1] "Jednak dopiero znacznie później (Orlando, 1950, Keyes, 1960) w eksperymentach na zwierzętach udowodniono, że obecność bakterii jest niezbędna do powstania zmiany próchnicowej."

---

ID: ZAC10-003
TEMAT: ZAC-10
TYP: T-ZEST
POZIOM: trudne

PYTANIE:
Oceń poprawność stwierdzeń dotyczących dowodów na bakteryjną i zakaźną etiologię próchnicy:

1) U gryzoni z jałową (germ-free) jamą ustną, karmionych dietą próchnicotwórczą, nie stwierdzono rozwoju próchnicy.
2) Eksperymenty Millera z 1890 roku, przeprowadzone na zwierzętach gnotobiotycznych, jako pierwsze udowodniły bakteryjną etiologię próchnicy.
3) Zwierzęta z uprzednio jałową jamą ustną, zakażone znanymi szczepami streptokoków, nie przenosiły podatności na próchnicę na zwierzęta niezakażone.
4) U małp wolnych od próchnicy, zakażonych bakteriami pobranymi z ludzkich ubytków próchnicowych i karmionych dietą wysokosacharozową, wykazano rozwój próchnicy oraz przenoszenie bakterii z matki na potomstwo przez kontakt oralny.
5) Za główne bakterie próchnicotwórcze uznaje się obecnie wyłącznie promieniowce z rodzaju Actinomyces.

A. 1 i 4
B. tylko 4
C. wszystkie wymienione
D. 3 i 4
E. 1 i 2

KLUCZ: a

WYJAŚNIENIE:
Dowodem na bakteryjną etiologię próchnicy były eksperymenty na **gryzoniach z jałową jamą ustną**, karmionych dietą próchnicotwórczą — u tych zwierząt próchnica **nie rozwinęła się**, mimo obecności kariogennej diety. Dowodem na **zakaźny charakter** choroby był z kolei eksperyment na małpach: zakażenie bakteriami z ludzkich ubytków próchnicowych, przy diecie wysokosacharozowej, wywołało próchnicę oraz przeniesienie bakterii z matki na potomstwo. Nieprawdą jest natomiast, że to Miller w 1890 roku jako pierwszy udowodnił to eksperymentalnie na zwierzętach gnotobiotycznych — jego teoria była koncepcją in vitro, a dowód eksperymentalny na zwierzętach uzyskano dopiero dekady później. Fałszywe jest też twierdzenie, że zakażone zwierzęta nie przenosiły podatności na inne osobniki — przenosiły ją, co właśnie potwierdziło zakaźny charakter choroby, oraz że jedynymi uznanymi bakteriami próchnicotwórczymi są wyłącznie promieniowce Actinomyces — głównymi bakteriami próchnicotwórczymi są S. mutans i pałeczki kwasu mlekowego.

PROJEKT:
encja: eksperymentalne dowody na bakteryjną i zakaźną etiologię próchnicy
dowód: [10.1] "U gryzoni z jałową jamą ustną karmionych dietą próchnicotwórczą nie wykazano próchnicy. Natomiast próchnica pojawiła się u zwierząt z jamą ustną zainfekowaną bakteriami."
prawda: 1, 4
fałsz: 2 — [10.1] "dopiero znacznie później (Orlando, 1950, Keyes, 1960) w eksperymentach na zwierzętach udowodniono, że obecność bakterii jest niezbędna do powstania zmiany próchnicowej"; 3 — [10.1] "zwierzęta z uprzednio jałową jamą ustną zakażone znanymi szczepami streptokoków zainfekowały niezakażone zwierzęta, które stały się podatne na próchnicę"; 5 — [10.1] "Obecnie za bakterie próchnicotwórcze uważa się paciorkowce zmienne (Streptococcus mutans) i pałeczki kwasu mlekowego (Lactobacillus acidophilus)"
A: KLUCZ
B: mutacja=usunięcie pozycji 1 | kotwica=stwierdzenie 4 samo w sobie jest prawdziwe | granica=stwierdzenie 1 jest również prawdziwe, więc pominięcie go zaniża wynik
C: mutacja=dodanie pozycji 2, 3, 5 | kotwica=wszystkie trzy dodatkowe stwierdzenia dotyczą tego samego wątku eksperymentalnego | granica=stwierdzenia 2, 3 i 5 są fałszywe co do treści
D: mutacja=podmiana pozycji 1 na 3 | kotwica=stwierdzenie 3 brzmi wiarygodnie przez podobieństwo do prawdziwego eksperymentu | granica=[10.1] "zakażone niezakażone zwierzęta... stały się podatne na próchnicę" — zakażenie WYWOŁAŁO podatność, więc stwierdzenie 3 jest fałszywe
E: mutacja=podmiana pozycji 4 na 2 | kotwica=stwierdzenie 2 brzmi wiarygodnie, bo poprawnie przywołuje nazwisko Millera i rok 1890 | granica=[10.1] "Już w 1890 roku Miller w swojej kwasowej teorii powstawania próchnicy postulował" — to była teoria in vitro, nie eksperyment na zwierzętach gnotobiotycznych
długości opcji: [3, 2, 5, 3, 3]

---

ID: ZAC10-004
TEMAT: ZAC-10
TYP: T-OCEN
POZIOM: średnie

PYTANIE:
Zależność między czasem spadku pH płytki nazębnej poniżej 5 a czasem powrotu pH do wartości wyjściowej po ekspozycji na węglowodany polega na tym, że:

A. spadek pH następuje wolno, w ciągu 30–60 minut, natomiast powrót do wartości wyjściowej jest szybki i trwa ok. 5 minut
B. oba procesy — spadek i powrót pH — przebiegają w zbliżonym tempie, trwając po ok. 5 minut każdy
C. spadek pH zależy wyłącznie od higieny jamy ustnej, a powrót do wartości wyjściowej wyłącznie od rodzaju spożywanego pokarmu
D. oba procesy trwają jednakowo długo, po ok. 30–60 minut każdy
E. spadek pH następuje szybko, w ciągu ok. 5 minut, natomiast powrót do wartości wyjściowej jest wyraźnie wolniejszy i trwa 30–60 minut

KLUCZ: e

WYJAŚNIENIE:
Po ekspozycji płytki na węglowodany pH spada **szybko**, poniżej wartości 5, w ciągu zaledwie **ok. 5 minut** — to efekt gwałtownej fermentacji bakteryjnej. Powrót do wartości wyjściowej (ok. 7) jest natomiast wyraźnie **wolniejszy** i trwa **30–60 minut**, ponieważ wymaga rozcieńczenia i zneutralizowania nagromadzonych kwasów przez ślinę. Odwrócenie tej zależności, zrównanie obu czasów, czy sprowadzenie ich wyłącznie do higieny lub rodzaju pokarmu, nie oddaje rzeczywistej dynamiki opisanej krzywą Stephana.

PROJEKT:
encja: dynamika zmian pH płytki nazębnej po ekspozycji na węglowodany (krzywa Stephana)
dowód: [10.1] "tworząc kwasy, które powodują spadek pH poniżej 5 w ciągu ok. 5 minut. Zakwaszenie płytki utrzymuje się przez pewien czas (30–60 minut), zanim powróci do normalnych wartości, ok. 7."
A: mutacja=kierunek, odwrócenie szybkości obu procesów | kotwica=liczby 5 i 30–60 minut pochodzą z materiału | granica=[10.1] "spadek pH poniżej 5 w ciągu ok. 5 minut" — to spadek jest szybki, nie powrót
B: mutacja=kierunek, zrównanie czasów na wartości szybkiej | kotwica=5 minut to realna wartość z materiału | granica=[10.1] "Zakwaszenie płytki utrzymuje się przez pewien czas (30–60 minut)" — powrót trwa dłużej niż spadek, nie tyle samo
C: mutacja=kryterium, fałszywe uzależnienie od niepowiązanych czynników | kotwica=higiena i dieta to realne czynniki modyfikujące próchnicę | granica=[10.1] opisuje czasy jako właściwość samego procesu chemicznego, nie funkcję wyłącznie higieny czy rodzaju pokarmu
D: mutacja=kierunek, zrównanie czasów na wartości wolnej | kotwica=30–60 minut to realna wartość z materiału | granica=[10.1] "spadek pH poniżej 5 w ciągu ok. 5 minut" — spadek jest wyraźnie krótszy niż 30–60 minut
E: KLUCZ

---

ID: ZAC10-005
TEMAT: ZAC-10
TYP: T-UZUP
POZIOM: średnie

PYTANIE:
Dwuletnie dziecko zgłasza się z rodzicami na wizytę kontrolną; wyrzynanie pierwszych zębów mlecznych zakończyło się niedawno. Okresem szczególnie intensywnej kolonizacji jamy ustnej bakteriami próchnicotwórczymi, w którym znajduje się obecnie to dziecko, jest:

A. pierwsze „okno infekcyjności”, obejmujące okres między 16. a 31. miesiącem życia, w którym przeciętnie dochodzi do kolonizacji w 26. miesiącu życia
B. drugie „okno infekcyjności”, przypadające na okres wymiany uzębienia między 6. a 12. rokiem życia
C. jedyne opisane „okno infekcyjności”, trwające nieprzerwanie od urodzenia aż do zakończenia wyrzynania zębów stałych
D. okres, w którym intensywność kolonizacji jamy ustnej jest najniższa w całym życiu dziecka
E. okres poprzedzający pierwsze „okno infekcyjności”, w którym jama ustna pozostaje wolna od jakiejkolwiek kolonizacji bakteryjnej

KLUCZ: a

WYJAŚNIENIE:
Dwuletnie dziecko po niedawnym wyrznięciu pierwszych zębów mlecznych znajduje się w **pierwszym „oknie infekcyjności”**, obejmującym okres między **16. a 31. miesiącem życia**, z przeciętnym szczytem kolonizacji w **26. miesiącu**. Drugie okno dotyczy zupełnie innego etapu — wymiany uzębienia między 6. a 12. rokiem życia, więc nie pasuje do opisanego wieku. Opisywane są dokładnie dwa, a nie jedno ciągłe okno, a intensywność kolonizacji w tym okresie jest wysoka, a nie najniższa czy zerowa.

PROJEKT:
encja: pierwsze „okno infekcyjności” kolonizacji bakteryjnej jamy ustnej
dowód: [10.2] "Pierwsze „okno” obejmuje okres wyrzynania się pierwszych zębów mlecznych, tj. okres między 16. a 31. miesiącem życia (przeciętnie następuje ono w 26. miesiącu życia) (first window of infectivity)"
A: KLUCZ
B: mutacja=granica, podmiana pierwszego okna na drugie | kotwica=drugie okno to realny, opisany w materiale fakt | granica=[10.2] "drugie – okres wymiany uzębienia, która najczęściej następuje między 6. a 12. rokiem życia" — to dotyczy dzieci starszych, nie dwulatka
C: mutacja=kryterium, fałszywe scalenie dwóch okien w jedno ciągłe | kotwica=oba okna rzeczywiście dotyczą kolonizacji bakteryjnej | granica=[10.2] materiał opisuje dwa odrębne okna, rozdzielone okresem względnej stabilności, nie jedno ciągłe
D: mutacja=kierunek, odwrócenie intensywności kolonizacji | kotwica=intensywność kolonizacji rzeczywiście się zmienia w czasie | granica=[10.2] "w dwóch okresach życia występuje szczególnie intensywna kolonizacja jamy ustnej" — to okresy najwyższej, nie najniższej intensywności
E: mutacja=granica, przesunięcie w czasie przed okno zamiast w jego trakcie | kotwica=kolonizacja rzeczywiście zaczyna się przed wyrznięciem zębów | granica=[10.2] "Drobnoustroje rozpoczynają kolonizację jamy ustnej dziecka już podczas porodu" — jama ustna nie jest wolna od kolonizacji bakteryjnej na żadnym etapie

---

ID: ZAC10-006
TEMAT: ZAC-10
TYP: T-UZUP
POZIOM: trudne

PYTANIE:
Zewnątrzkomórkowe polisacharydy syntetyzowane przez bakterie próchnicotwórcze z cukrów dietetycznych sprzyjają rozwojowi próchnicy, ponieważ:

A. rozpuszczają się natychmiast w ślinie, uwalniając duże ilości jonów wapnia bezpośrednio do szkliwa
B. hamują wzrost bakterii kwasotwórczych, zmniejszając tym samym produkcję kwasów w płytce nazębnej
C. obniżają lepkość płytki nazębnej, ułatwiając jej mechaniczne usuwanie podczas szczotkowania
D. wiążą jony fluorkowe i wapniowe uwolnione z odwapnionego szkliwa, przekształcając je w nierozpuszczalny fluorek wapnia odkładający się trwale w głębi zmiany próchnicowej, co przyspiesza remineralizację uszkodzonych pryzmatów
E. nadają matrycy płytki żelową konsystencję, sprzyjając zlepianiu się bakterii i ich przyleganiu do zęba, a pogrubiając matrycę — chronią wytwarzane w niej kwasy przed rozcieńczającym i neutralizującym działaniem śliny

KLUCZ: e

WYJAŚNIENIE:
Zewnątrzkomórkowe polisacharydy, będące głównie polimerami glukozy, nadają matrycy płytki **żelową konsystencję**, co sprzyja **zlepianiu się bakterii** i ich przyleganiu do powierzchni zęba. Dodatkowo, przez pogrubianie matrycy płytki, **chronią wytwarzane w niej kwasy** przed rozcieńczającym i neutralizującym działaniem śliny, wydłużając czas ich kontaktu ze szkliwem. Nie chodzi tu o rozpuszczanie się w ślinie, hamowanie bakterii kwasotwórczych, obniżanie lepkości płytki ani o wiązanie fluoru w formie fluorku wapnia — te mechanizmy albo są sprzeczne z opisanym działaniem, albo w ogóle nie dotyczą polisacharydów zewnątrzkomórkowych.

PROJEKT:
encja: rola zewnątrzkomórkowych polisacharydów bakteryjnych w rozwoju próchnicy
dowód: [10.1] "Te polisacharydy, będące głównie polimerami glukozy, nadają matrycy płytki żelową konsystencję, a przez to sprzyjają zlepianiu się bakterii i ich przyleganiu do zęba. Ponadto, przez pogrubianie matrycy płytki, chronią kwasy powstające w płytce przed rozcieńczającym i neutralizującym działaniem śliny."
A: mutacja=kierunek, fałszywy mechanizm uwalniania wapnia do szkliwa | kotwica=jony wapnia i szkliwo to realne elementy tematyczne rozdziału | granica=[10.1] materiał nie opisuje rozpuszczania polisacharydów w ślinie ani uwalniania wapnia do szkliwa jako ich funkcji
B: mutacja=kierunek, odwrócenie efektu na hamowanie zamiast sprzyjania | kotwica=hamowanie bakterii kwasotwórczych brzmi jak zjawisko ochronne opisywane gdzie indziej w materiale | granica=[10.1] polisacharydy sprzyjają adherencji i namnażaniu bakterii, a nie hamują ich wzrost
C: mutacja=kierunek, odwrócenie wpływu na lepkość płytki | kotwica=lepkość płytki to realna cecha opisana w materiale | granica=[10.1] "nadają matrycy płytki żelową konsystencję" — to zwiększa, a nie obniża lepkość i utrudnia usuwanie płytki
D: mutacja=fabrykacja, wiarygodnie brzmiący, ale nieopisany mechanizm z fluorkiem wapnia (długa pułapka) | kotwica=fluorek wapnia i remineralizacja to realne pojęcia z dalszej części rozdziału o fluorze | granica=[10.1] fragment o polisacharydach zewnątrzkomórkowych nie wspomina o wiązaniu fluoru ani o fluorku wapnia — to mechanizm z zupełnie innej części materiału
E: KLUCZ

---

ID: ZAC10-007
TEMAT: ZAC-10
TYP: T-UZUP
POZIOM: trudne

PYTANIE:
Dotychczas bezzębna pacjentka otrzymuje protezę całkowitą górną i dolną. Zgodnie z opisanym mechanizmem kolonizacji jamy ustnej, użytkowanie protezy spowoduje przede wszystkim:

A. całkowite i trwałe wyeliminowanie Streptococcus mutans z jamy ustnej, niezależnie od dalszego użytkowania protezy
B. ponowny wzrost liczby bakterii preferujących twarde powierzchnie, takich jak Streptococcus mutans, które wcześniej ustąpiły miejsca innym gatunkom po utracie wszystkich zębów
C. brak jakiegokolwiek wpływu na skład flory bakteryjnej jamy ustnej, ponieważ akrylowa powierzchnia protezy nie nadaje się do kolonizacji
D. zwiększenie złożoności flory bakteryjnej wyłącznie w obrębie błony śluzowej podniebienia, bez wpływu na powierzchnię samej protezy, ze względu na stały kontakt śliny z tkankami miękkimi i utrzymującą się fizjologiczną wymianę złuszczonych komórek nabłonkowych
E. przyspieszoną kolonizację przez gatunki pionierskie, takie jak S. mitis i S. oralis, charakterystyczne dla pierwszych tygodni życia niemowlęcia

KLUCZ: b

WYJAŚNIENIE:
Utrata wszystkich zębów prowadzi do zaniku bakterii preferujących twarde podłoże, np. **S. mutans**, ponieważ tracą one swoją preferowaną powierzchnię — zęby. Używanie protezy **na nowo dostarcza twardej powierzchni** do kolonizacji, co sprzyja **ponownemu wzrostowi** tej grupy bakterii. Nie dochodzi więc do trwałej eliminacji S. mutans ani do braku wpływu na florę — proteza jest realną powierzchnią kolonizowaną przez bakterie, w przeciwieństwie do błony śluzowej, która stale się odnawia. Gatunki pionierskie typowe dla niemowlęctwa nie mają związku z tą sytuacją kliniczną.

PROJEKT:
encja: wpływ użytkowania protezy na skład flory bakteryjnej jamy ustnej
dowód: [10.2] "Utrata wszystkich zębów przyczynia się do zmniejszenia złożoności flory bakteryjnej jamy ustnej, m.in. zanika S. mutans, który do swego wzrostu preferuje twarde podłoże – powierzchnie zębów. (...) Z kolei używanie protez sprzyja na nowo wzrostowi bakterii preferujących twarde powierzchnie."
A: mutacja=kierunek, fałszywa trwała eliminacja zamiast ponownego wzrostu | kotwica=zanik S. mutans po utracie zębów jest realnym faktem z materiału | granica=[10.2] "używanie protez sprzyja na nowo wzrostowi bakterii preferujących twarde powierzchnie" — proteza odwraca zanik, a nie utrwala go
C: mutacja=kryterium, fałszywe zaprzeczenie kolonizowalności protezy | kotwica=akryl protezy jako powierzchnia sztuczna brzmi wiarygodnie jako niekolonizowalna | granica=[10.2] proteza pełni funkcję twardej powierzchni analogiczną do zęba, więc jest zasiedlana przez bakterie preferujące twarde podłoże
D: mutacja=fabrykacja, wiarygodnie brzmiące ograniczenie efektu do błony śluzowej (długa pułapka) | kotwica=odnawianie błony śluzowej to realny fakt z materiału | granica=[10.2] to właśnie stała odnowa błony śluzowej czyni ją gorszym siedliskiem — efekt protezy dotyczy jej własnej twardej powierzchni, nie podniebienia
E: mutacja=granica, podmiana etapu życia z dorosłego na niemowlęcy | kotwica=S. mitis i S. oralis to realne gatunki pionierskie opisane w materiale | granica=[10.2] gatunki pionierskie kolonizują jamę ustną w pierwszych tygodniach życia niemowlęcia, nie po założeniu protezy u dorosłego pacjenta

---

ID: ZAC10-008
TEMAT: ZAC-10
TYP: T-OCEN
POZIOM: trudne

PYTANIE:
Która z poniższych ocen zależności między błoną śluzową a powierzchnią zęba jako miejscami kolonizacji bakteryjnej jest prawidłowa?

A. Błona śluzowa stanowi lepszą powierzchnię do kolonizacji niż zęby, ponieważ to powierzchnie zębów podlegają stałemu złuszczaniu i odnowie komórek
B. Obie powierzchnie — błona śluzowa i zęby — są kolonizowane w identycznym stopniu, niezależnie od stałości czy odnawialności powierzchni
C. Zęby stanowią lepszą powierzchnię do kolonizacji niż błona śluzowa, ponieważ błona śluzowa jest stale odnawiana wskutek złuszczania skolonizowanych komórek nabłonkowych
D. Błona śluzowa i zęby są kolonizowane wyłącznie przez identyczne gatunki bakterii pionierskich, niezależnie od wieku pacjenta i etapu wyrzynania zębów
E. Zęby są gorszą powierzchnią do kolonizacji niż błona śluzowa z powodu stałego mechanicznego oczyszczania podczas żucia, obejmującego również powierzchnie styczne i bruzdy

KLUCZ: c

WYJAŚNIENIE:
**Zęby stanowią lepszą powierzchnię do kolonizacji** niż błona śluzowa, ponieważ błona śluzowa jest **stale odnawiana** — złuszczone, skolonizowane komórki nabłonkowe są sukcesywnie usuwane, co utrudnia trwałe osiedlenie bakterii. Odwrócenie tej zależności jest błędne — to zęby, a nie błona śluzowa, podlegają odnowie w tym kontekście. Fałszywe jest też twierdzenie o identycznym stopniu kolonizacji obu powierzchni czy o wyłącznie identycznych gatunkach pionierskich niezależnie od wieku. Nieprawdą jest wreszcie, że zęby są gorszą powierzchnią z powodu żucia — powierzchnie styczne i bruzdy właśnie dzięki żuciu pozostają niezakłócone i sprzyjają akumulacji bakterii.

PROJEKT:
encja: porównanie błony śluzowej i powierzchni zęba jako miejsc kolonizacji bakteryjnej
dowód: [10.2] "Zęby są lepszą powierzchnią dla kolonizacji i wzrostu bakterii niż błona śluzowej, która jest stale odnawiana po złuszczaniu skolonizowanych komórek nabłonkowych."
A: mutacja=kierunek, odwrócenie relacji lepszej powierzchni | kotwica=złuszczanie i odnowa komórek to realny mechanizm opisany w materiale | granica=[10.2] to błona śluzowa, nie zęby, podlega złuszczaniu i odnowie komórek nabłonkowych
B: mutacja=kryterium, fałszywe zaprzeczenie różnicy między powierzchniami | kotwica=obie powierzchnie są realnie wymienione jako miejsca kolonizacji | granica=[10.2] materiał wprost różnicuje obie powierzchnie pod względem podatności na kolonizację
C: KLUCZ
D: mutacja=fabrykacja, wiarygodnie brzmiące uogólnienie o identycznych gatunkach pionierskich (długa pułapka) | kotwica=gatunki pionierskie to realny element materiału | granica=[10.2] wyrznięcie zębów dostarcza nowego typu powierzchni zasiedlanej przez inne bakterie niż pionierskie gatunki błony śluzowej
E: mutacja=kierunek, fałszywe uzasadnienie przez mechanizm żucia | kotwica=powierzchnie styczne, bruzdy i żucie to realne elementy z materiału | granica=[10.2] "powierzchnie styczne i bruzdy zębów umożliwiają akumulację bakterii niezakłóconą czynnością żucia" — żucie NIE zakłóca kolonizacji tych miejsc, więc nie czyni zębów gorszą powierzchnią

---

ID: ZAC10-009
TEMAT: ZAC-10
TYP: T-ZEST
POZIOM: trudne

PYTANIE:
Oceń poprawność stwierdzeń dotyczących kolonizacji bakteryjnej jamy ustnej dziecka:

1) Najwcześniej, w pierwszych tygodniach życia, z jamy ustnej dziecka izoluje się S. mitis, S. oralis i S. salivarius, określane jako gatunki pionierskie.
2) Bezpośrednim źródłem bakterii kolonizujących jamę ustną dziecka jest głównie jego matka.
3) W ciągu kilku kolejnych miesięcy życia flora bakteryjna dziecka staje się bardziej złożona wraz z pojawieniem się bakterii beztlenowych, takich jak Veillonella spp.
4) Wyrznięcie pierwszych zębów mlecznych nie wpływa na skład flory bakteryjnej jamy ustnej, ponieważ nowe powierzchnie zęba są kolonizowane przez te same gatunki, które wcześniej zasiedlały błonę śluzową.
5) Względna stabilność flory bakteryjnej jamy ustnej zostaje osiągnięta już w pierwszych tygodniach życia niemowlęcia.

A. 1, 3 i 4
B. 3 i 4
C. tylko 1
D. 1, 2 i 3
E. 1, 2 i 5

KLUCZ: d

WYJAŚNIENIE:
W pierwszych tygodniach życia jamę ustną dziecka kolonizują **gatunki pionierskie** — S. mitis, S. oralis i S. salivarius, których bezpośrednim źródłem jest głównie **matka**. W kolejnych miesiącach flora staje się bardziej złożona wraz z pojawieniem się bakterii **beztlenowych**, takich jak Veillonella spp. Nieprawdą jest natomiast, że wyrznięcie pierwszych zębów mlecznych nie zmienia składu flory — dostarcza ono nowego typu powierzchni, zasiedlanej zwłaszcza przez bakterie adherujące do zęba, takie jak S. mutans, różne od pionierskich gatunków błony śluzowej. Fałszywe jest też twierdzenie o osiągnięciu względnej stabilności już w pierwszych tygodniach życia — stabilność ta pojawia się dopiero u młodych osób dorosłych.

PROJEKT:
encja: etapy kolonizacji bakteryjnej jamy ustnej dziecka
dowód: [10.2] "Najwcześniej, bo w pierwszych tygodniach życia, wyizolowano z jamy ustnej dziecka S. mitis, S. oralis i S. salivarius (gatunki pionierskie). Bezpośrednim źródłem tych bakterii jest otoczenie dziecka, głównie matka"
prawda: 1, 2, 3
fałsz: 4 — [10.2] "Wyrznięcie zębów dostarcza nowego typu powierzchni do zasiedlania, zwłaszcza dla bakterii adherujących do powierzchni zęba – S. mutans, S. sobrinus, S. sanguis i Actinomyces oraz innych bakterii beztlenowych"; 5 — [10.2] "Z czasem flora bakteryjna staje się bardziej złożona. Względną stabilność osiąga u młodych osób dorosłych."
A: mutacja=podmiana pozycji 2 na 4 | kotwica=stwierdzenie 4 brzmi wiarygodnie, bo poprawnie opisuje wyrznięcie zębów jako fakt | granica=[10.2] wyrznięcie zębów WPROWADZA nowy typ powierzchni i nowe gatunki, więc stwierdzenie 4 jest fałszywe
B: mutacja=podmiana pozycji 1, 2 na 4 | kotwica=stwierdzenia 3 i 4 dotyczą kolejnych etapów rozwoju flory | granica=stwierdzenie 4 jest fałszywe, więc kombinacja 3 i 4 nie może być poprawna
C: mutacja=usunięcie pozycji 2, 3 | kotwica=stwierdzenie 1 samo w sobie jest prawdziwe | granica=stwierdzenia 2 i 3 są również prawdziwe, więc ograniczenie do samego 1 zaniża wynik
D: KLUCZ
E: mutacja=podmiana pozycji 3 na 5 | kotwica=stwierdzenie 5 brzmi wiarygodnie, bo poprawnie przywołuje pojęcie stabilności flory | granica=[10.2] stabilność flory osiągana jest u młodych dorosłych, nie w pierwszych tygodniach życia
długości opcji: [3, 2, 3, 3, 3]

---

ID: ZAC10-010
TEMAT: ZAC-10
TYP: T-ZEST
POZIOM: trudne

PYTANIE:
Oceń poprawność stwierdzeń dotyczących związku Streptococcus mutans z próchnicą zębów:

1) U dzieci z bardzo wysoką intensywnością próchnicy (PUW = 8,9) Streptococcus mutans wyhodowano z płytki nazębnej w 80% przypadków.
2) U dzieci z bardzo niską intensywnością próchnicy (PUW = 0,4) Streptococcus mutans wyhodowano w około 20% przypadków.
3) Streptococcus mutans jest jedyną bakterią, jaką kiedykolwiek wyhodowano z płytki nazębnej u ludzi.
4) Zdolność bakterii próchnicotwórczych do wytwarzania kwasu mlekowego nie ma związku z ich zdolnością do bytowania w środowisku o niskim pH.
5) U osób z wrodzoną nietolerancją fruktozy (fruktozemią), które przez całe życie nie spożywają produktów zawierających sacharozę, Streptococcus mutans z zasady nie występuje w płytce nazębnej.

A. 1, 3, 4 i 5
B. 1 i 5
C. 1 i 2
D. tylko 5
E. 3 i 5

KLUCZ: b

WYJAŚNIENIE:
Korelacja między obecnością **S. mutans** a nasileniem próchnicy jest dobrze udokumentowana: przy bardzo wysokiej intensywności próchnicy (PUW = 8,9) bakterię tę wyhodowano w **80% przypadków**, natomiast u osób z **wrodzoną nietolerancją fruktozy**, niespożywających sacharozy przez całe życie, S. mutans **z zasady nie występuje**. Nieprawdą jest, że przy bardzo niskiej intensywności próchnicy (PUW = 0,4) bakterię tę wyhodowano w 20% przypadków — w tej grupie nie wyhodowano jej wcale, a 20% dotyczyło grupy o średniej intensywności. Fałszywe jest też twierdzenie, że S. mutans to jedyna bakteria hodowana z płytki nazębnej, oraz że zdolność do wytwarzania kwasów nie wiąże się ze zdolnością do przeżycia w niskim pH — te dwie cechy są ze sobą ściśle powiązane u bakterii kwasotwórczych i kwasoodpornych.

PROJEKT:
encja: związek Streptococcus mutans z intensywnością próchnicy
dowód: [10.1] "U dzieci z bardzo wysoką intensywnością próchnicy (PUW = 8,9) Streptococcus mutans wyhodowano w 80% przypadków, u dzieci ze średnią intensywnością (PUW = 3,9) tylko w 20%, a u dzieci z bardzo niską intensywnością (PUW = 0,4) nie wyhodowano go wcale."
prawda: 1, 5
fałsz: 2 — [10.1] "u dzieci z bardzo niską intensywnością (PUW = 0,4) nie wyhodowano go wcale"; 3 — [10.1] materiał opisuje wiele innych bakterii (Lactobacillus, Actinomyces, paciorkowce), więc S. mutans nie jest jedyną hodowaną bakterią; 4 — [10.1] "ponieważ szybko produkują kwasy z ulegających fermentacji węglowodanów (są kwasotwórcze), mogą bytować w zakwaszonym środowisku (są kwasoodporne)"
A: mutacja=dodanie pozycji 3, 4 | kotwica=oba dodatkowe stwierdzenia dotyczą realnych cech bakterii próchnicotwórczych | granica=stwierdzenia 3 i 4 są fałszywe co do treści
B: KLUCZ
C: mutacja=podmiana pozycji 5 na 2 | kotwica=stwierdzenie 2 brzmi wiarygodnie, bo poprawnie przywołuje wartość PUW = 0,4 | granica=[10.1] "u dzieci z bardzo niską intensywnością (PUW = 0,4) nie wyhodowano go wcale" — to 0%, nie 20%
D: mutacja=usunięcie pozycji 1 | kotwica=stwierdzenie 5 samo w sobie jest prawdziwe | granica=stwierdzenie 1 jest również prawdziwe, więc ograniczenie do samego 5 zaniża wynik
E: mutacja=podmiana pozycji 1 na 3 | kotwica=stwierdzenie 3 brzmi jak uogólnienie prawdziwego faktu o znaczeniu S. mutans | granica=[10.1] materiał wymienia też Lactobacillus i Actinomyces jako hodowane bakterie próchnicotwórcze, więc S. mutans nie jest jedyną
długości opcji: [4, 2, 2, 1, 2]

---

ID: ZAC10-011
TEMAT: ZAC-10
TYP: T-ZEST
POZIOM: trudne

PYTANIE:
Oceń poprawność stwierdzeń dotyczących kolonizacji i adaptacji bakterii jamy ustnej:

1) Adhezja bakterii do powierzchni jamy ustnej zachodzi wyłącznie dzięki mechanizmom immunologicznym gospodarza, bez udziału sił fizykochemicznych.
2) Genetyczne zróżnicowanie w obrębie populacji bakterii nie ma znaczenia dla przeżycia poszczególnych szczepów w zmieniającym się środowisku jamy ustnej.
3) Do istotnych aspektów interakcji, wzrostu i przeżycia bakterii w środowisku jamy ustnej należy zdolność do wytwarzania lepiej przystosowanych mutantów.
4) Streptococcus mutans adaptuje się do środowisk o wysokich stężeniach fluoru, podczas gdy inne paciorkowce przystosowują się do środowiska kwaśnego.
5) Drugie „okno infekcyjności”, związane z okresem wymiany uzębienia, przypada najczęściej między 6. a 12. rokiem życia.

A. 3 i 4
B. 2 i 4
C. 3 i 5
D. tylko 3
E. 1, 3 i 5

KLUCZ: c

WYJAŚNIENIE:
Do istotnych aspektów przeżycia bakterii w jamie ustnej należy zdolność do **wytwarzania lepiej przystosowanych mutantów**, a drugie „okno infekcyjności”, związane z wymianą uzębienia, przypada najczęściej między **6. a 12. rokiem życia**. Nieprawdą jest, że adhezja bakterii zachodzi wyłącznie dzięki mechanizmom immunologicznym — kluczową rolę odgrywają siły fizykochemiczne, takie jak siły van der Waalsa i siły elektrostatyczne. Fałszywe jest też, że genetyczne zróżnicowanie populacji bakterii nie ma znaczenia dla przeżycia — jest wręcz jednym z istotnych czynników adaptacyjnych. Odwrócona jest wreszcie zależność między S. mutans a fluorem: to S. mutans przystosowuje się do środowiska **kwaśnego**, a inne paciorkowce adaptują się do wysokich stężeń **fluoru**.

PROJEKT:
encja: mechanizmy adaptacji i kolonizacji bakterii jamy ustnej
dowód: [10.2] "Istotnymi aspektami interakcji, wzrostu i przeżycia w środowisku są: 1) zdolność adaptacji do zmian środowiskowych, 2) genetyczne zróżnicowanie w obrębie populacji bakterii zapewniające przeżycie niektórym szczepom oraz 3) wytwarzanie lepiej przystosowanych mutantów."
prawda: 3, 5
fałsz: 1 — [10.2] "następnym etapem kolonizacji jest adhezja (dzięki procesom fizykochemicznym, takim jak siły van der Waalsa i siły elektrostatyczne)"; 2 — [10.2] "genetyczne zróżnicowanie w obrębie populacji bakterii zapewniające przeżycie niektórym szczepom"; 4 — [10.2] "S. mutans przystosowuje się do kwaśnego środowiska, co powoduje zmniejszenie liczby lub eliminację innych paciorkowców, a inne streptokoki adaptują się do wysokich stężeń fluoru"
A: mutacja=podmiana pozycji 5 na 4 | kotwica=stwierdzenie 4 brzmi wiarygodnie, bo poprawnie przywołuje S. mutans i fluor jako powiązane pojęcia | granica=[10.2] relacja jest odwrócona — to inne paciorkowce, nie S. mutans, adaptują się do fluoru
B: mutacja=podmiana pozycji 3, 5 na 2, 4 | kotwica=stwierdzenia 2 i 4 dotyczą realnych pojęć z tego fragmentu | granica=stwierdzenia 2 i 4 są fałszywe co do treści
C: KLUCZ
D: mutacja=usunięcie pozycji 5 | kotwica=stwierdzenie 3 samo w sobie jest prawdziwe | granica=stwierdzenie 5 jest również prawdziwe, więc ograniczenie do samego 3 zaniża wynik
E: mutacja=dodanie pozycji 1 | kotwica=stwierdzenie 1 brzmi wiarygodnie, bo adhezja jest realnym etapem kolonizacji | granica=[10.2] adhezja zachodzi dzięki siłom fizykochemicznym, a nie mechanizmom immunologicznym, więc stwierdzenie 1 jest fałszywe
długości opcji: [2, 2, 2, 1, 3]

---

```

Now running the audit pipeline on Tura 1.

_[Claude used Bash]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

Now ZAC10-006, where the key is drastically longer than the median — needs a substantial trim.

_[Claude used Edit]_

_[Claude used Bash]_

One more trim needed on ZAC10-005.

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Edit]_

_[Claude used Bash]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Bash]_

0 hard errors. Now source verification, numeric-threshold gate, and registry check.

_[Claude used Bash]_

_[Claude used Edit]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Edit]_

_[Claude used Bash]_

All citations confirmed. Now the numeric-threshold gate and registry check.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

All clean. Now applying the plan-based permutation and re-auditing.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

Confirmed — missing the `B: KLUCZ` line. Fixing the source and regenerating.

_[Claude used Edit]_

_[Claude used Bash]_

All complete now. Regenerating Tura 1 from the corrected source.

_[Claude used Bash]_

_[Claude used Bash]_

Now correctly remapped. Let's spot-check a couple of the other permuted questions for consistency, then move to validate/to_sql/blind_review.

_[Claude used Bash]_

All correctly remapped and content-consistent. Now validate + generate SQL + blind review sheet.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

All 11 explanations are single-line, and only the 4 T-ZEST stems carry the required blank line before their numbered lists. Tura 1 is fully done and clean. Let me update the project doc to track progress before moving to Tura 2.

_[Claude used Projects]_

_[Claude used Projects]_

Now let's move on to Tura 2 (subsection 10.3, ~22 questions). First the plan and combos.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `zac10-t2-batch01.txt`**

```
ID: ZAC10-012
TEMAT: ZAC-10
TYP: T-ZEST
POZIOM: trudne

PYTANIE:
Oceń poprawność stwierdzeń dotyczących etapów powstawania płytki nazębnej:

1) Tworzenie błonki nabytej (pellicle) jest ostatnim etapem powstawania płytki nazębnej, następującym po utworzeniu dojrzałej wspólnoty bakteryjnej.
2) Przyczepianie się pojedynczych bakterii do błonki nabytej zachodzi w ciągu pierwszych 0–4 godzin.
3) Sukcesja mikroorganizmów, polegająca na przesunięciu dominacji paciorkowców na korzyść Actinomyces spp., zachodzi już w ciągu pierwszych 4–24 godzin.
4) Utworzenie wspólnoty bakteryjnej — dojrzałej płytki — następuje po co najmniej dwóch tygodniach.
5) Wszystkie etapy powstawania płytki zachodzą jednocześnie, a nie kolejno po sobie.

A. 2, 3, 4 i 5
B. 3 i 4
C. 2 i 4
D. tylko 4
E. 1 i 3

KLUCZ: c

WYJAŚNIENIE:
Powstawanie płytki przebiega **etapowo**, jako kolejne i oddzielne stadia: przyczepianie się pojedynczych bakterii do błonki nabytej zachodzi w ciągu pierwszych **0–4 godzin**, a utworzenie dojrzałej wspólnoty bakteryjnej następuje dopiero po **co najmniej dwóch tygodniach**. Nieprawdą jest, że tworzenie błonki nabytej jest ostatnim etapem — to etap pierwszy, poprzedzający wszystkie kolejne. Fałszywe jest też umiejscowienie sukcesji mikroorganizmów w oknie 4–24 godzin — to okres wzrostu liczby przyczepionych drobnoustrojów, natomiast sukcesja zachodzi znacznie później, w ciągu 1–14 dni. Nieprawdą jest wreszcie, że wszystkie etapy zachodzą jednocześnie — stanowią one kolejne, następujące po sobie stadia rozwojowe.

PROJEKT:
encja: etapy powstawania płytki nazębnej i ich ramy czasowe
dowód: [10.3] "Etapy powstawania płytki, które stanowią kolejne i oddzielne stadia rozwojowe, obejmują: 1) tworzenie błonki nabytej (pellicle), 2) przyczepianie się pojedynczych bakterii (0–4 godziny)"
prawda: 2, 4
fałsz: 1 — [10.3] "tworzenie błonki nabytej (pellicle)" jest wymienione jako pierwszy, nie ostatni etap listy; 3 — [10.3] "sukcesja mikroorganizmów (przesunięcie dominacji paciorkowców na korzyść Actinomyces spp.) i koagregacja mikroorganizmów (...), którym towarzyszy wzrost mikrokolonii (1–14 dni)"; 5 — [10.3] "które stanowią kolejne i oddzielne stadia rozwojowe"
A: mutacja=dodanie pozycji 3, 5 | kotwica=obie dodatkowe pozycje brzmią jak realne etapy | granica=stwierdzenia 3 i 5 są fałszywe co do treści
B: mutacja=podmiana pozycji 2 na 3 | kotwica=stwierdzenie 3 brzmi wiarygodnie, bo poprawnie przywołuje sukcesję Actinomyces | granica=[10.3] sukcesja zachodzi w oknie 1–14 dni, nie 4–24 godzin
C: KLUCZ
D: mutacja=usunięcie pozycji 2 | kotwica=stwierdzenie 4 samo w sobie jest prawdziwe | granica=stwierdzenie 2 jest również prawdziwe, więc ograniczenie do samego 4 zaniża wynik
E: mutacja=podmiana pozycji 2, 4 na 1, 3 | kotwica=stwierdzenia 1 i 3 brzmią wiarygodnie przez podobieństwo tematyczne | granica=stwierdzenia 1 i 3 są fałszywe co do treści
długości opcji: [4, 2, 2, 1, 2]

---

ID: ZAC10-013
TEMAT: ZAC-10
TYP: T-UZUP
POZIOM: trudne

PYTANIE:
Płytki nazębnej nie można usunąć samym płukaniem jamy ustnej, ponieważ:

A. zawiera duże ilości leukocytów, które neutralizują działanie płynu płuczącego
B. jest miękkim złogiem ściśle przylegającym do twardych powierzchni zębów, który można usunąć jedynie mechanicznie, przez szczotkowanie i nitkowanie
C. zawiera fosforany nieorganiczne wiążące wodę, co czyni ją odporną na rozpuszczanie
D. jest błoną półprzepuszczalną o grubości przekraczającej 1 mm, niemożliwą do przeniknięcia przez płyn płuczący, a jej matryca zawiera wyłącznie nierozpuszczalne w wodzie mutany, dekstrany i lewany, wiążące się kowalencyjnie z powierzchnią szkliwa
E. rozwija się wyłącznie na powierzchniach stycznych zębów, niedostępnych dla strumienia płynu płuczącego

KLUCZ: b

WYJAŚNIENIE:
Płytka nazębna jest **miękkim złogiem ściśle przylegającym** do twardych powierzchni zębów i uzupełnień protetycznych, dlatego można ją usunąć **jedynie mechanicznie** — przez szczotkowanie i nitkowanie, a nie samo płukanie. Nie chodzi tu o neutralizowanie płynu przez leukocyty, wiązanie wody przez fosforany ani o ograniczenie płytki wyłącznie do powierzchni stycznych — płytka rozwija się na wszystkich powierzchniach zębów. Nieprawdziwy jest też opis błony o grubości przekraczającej 1 mm z kowalencyjnie związaną matrycą — to fabrykowany, nieopisany w materiale mechanizm.

PROJEKT:
encja: mechanizm nieusuwalności płytki nazębnej przez samo płukanie
dowód: [10.3] "Stanowi miękki złóg ściśle przylegający do twardych powierzchni, tworzący się na wszystkich powierzchniach zębów i uzupełnieniach protetycznych. (...) Nie można jej usunąć płukaniem, a jedynie mechanicznie, przez szczotkowanie i nitkowanie."
A: mutacja=fabrykacja, fałszywy mechanizm neutralizacji przez leukocyty | kotwica=leukocyty to realny składnik płytki opisany w materiale | granica=[10.3] leukocyty są jedynie jednym ze składników płytki, materiał nie opisuje ich roli w neutralizowaniu płukania
B: KLUCZ
C: mutacja=fabrykacja, fałszywy mechanizm wiązania wody przez fosforany | kotwica=fosforany są realnym składnikiem płytki | granica=[10.3] fosfor jest wymieniony jako składnik płytki, ale nie jako mechanizm odporności na płukanie
D: mutacja=fabrykacja, wiarygodnie brzmiący, przesadzony opis grubości i wiązań kowalencyjnych (długa pułapka) | kotwica=mutany, dekstrany i lewan to realne polisacharydy opisane w dalszej części materiału | granica=[10.3] materiał nie podaje grubości płytki w milimetrach ani nie opisuje wiązań kowalencyjnych z matrycą
E: mutacja=kryterium, fałszywe ograniczenie lokalizacji do powierzchni stycznych | kotwica=powierzchnie styczne są realnym miejscem gromadzenia płytki | granica=[10.3] "tworzący się na wszystkich powierzchniach zębów i uzupełnieniach protetycznych" — płytka nie jest ograniczona do powierzchni stycznych

---

ID: ZAC10-014
TEMAT: ZAC-10
TYP: T-UZUP
POZIOM: średnie

PYTANIE:
Objętościowy udział bakterii w dojrzałej płytce nazębnej wynosi:

A. 60–70%, przy czym pozostałą część stanowi bezpostaciowa substancja organiczna zwana matrycą
B. 40–50%, przy czym pozostałą część stanowi bezpostaciowa substancja organiczna zwana matrycą
C. 80–90%, przy czym pozostałą część stanowi bezpostaciowa substancja organiczna zwana matrycą
D. 30–40%, przy czym pozostałą część stanowi bezpostaciowa substancja organiczna zwana matrycą
E. mniej niż 10%, ponieważ dojrzała płytka składa się przede wszystkim z zewnątrzkomórkowych polisacharydów, glikoprotein ślinowych, złuszczonych komórek nabłonka, leukocytów oraz związków wapnia i fosforu, które łącznie tworzą jej zorganizowaną, wielowarstwową strukturę

KLUCZ: a

WYJAŚNIENIE:
Płytka nazębna objętościowo składa się w **60–70%** z bakterii, zatopionych w bezpostaciowej substancji organicznej zwanej **matrycą**. Pozostałe wartości procentowe — 40–50%, 80–90% czy 30–40% — nie odpowiadają rzeczywistemu udziałowi bakterii opisanemu w materiale. Fałszywe jest też twierdzenie, że bakterie stanowią mniej niż 10% płytki — mimo że matryca rzeczywiście zawiera wymienione składniki (polisacharydy, glikoproteiny, komórki nabłonka, leukocyty, wapń i fosfor), to właśnie bakterie stanowią większościowy, a nie marginalny składnik dojrzałej płytki.

PROJEKT:
encja: udział objętościowy bakterii w dojrzałej płytce nazębnej
dowód: [10.3] "Objętościowo składa się z 60–70% z bakterii, które są zatopione w bezpostaciowej substancji organicznej, zwanej matrycą (matrix)."
A: KLUCZ
B: mutacja=granica, sąsiad numeryczny 40–50% zamiast 60–70% | kotwica=liczby w podobnym przedziale procentowym brzmią wiarygodnie | granica=[10.3] "60–70% z bakterii" — to wartość wyższa niż 40–50%
C: mutacja=granica, sąsiad numeryczny 80–90% zamiast 60–70% | kotwica=wyższy udział bakterii brzmi wiarygodnie jako "większość płytki" | granica=[10.3] "60–70% z bakterii" — to wartość niższa niż 80–90%
D: mutacja=granica, sąsiad numeryczny 30–40% zamiast 60–70% | kotwica=niższy udział bakterii brzmi wiarygodnie, skoro płytka zawiera też matrycę i inne składniki | granica=[10.3] "60–70% z bakterii" — to wartość wyższa niż 30–40%
E: mutacja=fabrykacja, wiarygodnie brzmiący opis składu matrycy przy fałszywie zaniżonym udziale bakterii (długa pułapka) | kotwica=wymienione składniki matrycy (polisacharydy, glikoproteiny, nabłonek, leukocyty, wapń, fosfor) są realnymi elementami z materiału | granica=[10.3] "60–70% z bakterii" — to zdecydowana większość, a nie mniej niż 10%

---

ID: ZAC10-015
TEMAT: ZAC-10
TYP: T-OCEN
POZIOM: średnie

PYTANIE:
Zależność między sposobem powstawania błonki nabytej (pellicle) a sposobem powstawania płytki nazębnej polega na tym, że:

A. płytka nazębna powstaje najpierw, a błonka nabyta tworzy się dopiero po jej bakteryjnej kolonizacji
B. obie struktury powstają jednocześnie i całkowicie niezależnie od siebie, bez żadnego związku przyczynowego
C. błonka nabyta jest produktem wyłącznie bakteryjnym, podobnie jak płytka nazębna
D. błonka nabyta powstaje niemal natychmiast, bez udziału bakterii, z adsorbowanych selektywnie składników śliny, natomiast płytka nazębna powstaje wtórnie, w wyniku jej bakteryjnej kolonizacji
E. błonka nabyta i płytka nazębna są usuwane w identyczny sposób, wyłącznie przez płukanie jamy ustnej

KLUCZ: d

WYJAŚNIENIE:
**Błonka nabyta** powstaje niemal natychmiast po mechanicznym oczyszczeniu powierzchni zęba, bez udziału bakterii, z selektywnie adsorbowanych składników śliny. Dopiero jej **bakteryjna kolonizacja** przekształca ją z czasem w **płytkę nazębną** — to dwa odrębne, następujące po sobie etapy, a nie odwrócona kolejność, niezależne procesy czy tożsame zjawiska. Nieprawdą jest też, że obie struktury usuwa się identycznie samym płukaniem — błonka tworzy się na nowo natychmiast, natomiast dojrzałej płytki nie da się usunąć inaczej niż mechanicznie.

PROJEKT:
encja: kolejność i mechanizm powstawania błonki nabytej i płytki nazębnej
dowód: [10.3] "Bakterie nie przyczepiają się bezpośrednio do zębów, lecz przez zawsze je pokrywającą bezkomórkową białkową osłonkę – błonkę nabytą (acquired pellicle, pellicle). Powstaje ona niemal natychmiast na mechanicznie oczyszczonej powierzchni zębów."
A: mutacja=kierunek, odwrócenie kolejności powstawania | kotwica=obie struktury są realnymi elementami tego samego mechanizmu | granica=[10.3] błonka nabyta powstaje jako pierwsza, płytka jest wynikiem jej kolonizacji bakteryjnej, nie odwrotnie
B: mutacja=kryterium, fałszywe zaprzeczenie związku przyczynowego | kotwica=obie struktury są realnie ze sobą powiązane w materiale | granica=[10.3] "Ulega kolonizacji bakteryjnej, przekształcając się z czasem w płytkę nazębną" — błonka bezpośrednio prowadzi do powstania płytki
C: mutacja=kryterium, fałszywe przypisanie błonce pochodzenia bakteryjnego | kotwica=błonka jest realną, bezkomórkową strukturą opisaną w materiale | granica=[10.3] "bezkomórkową białkową osłonkę" — błonka nabyta powstaje bez udziału bakterii, w przeciwieństwie do płytki
D: KLUCZ
E: mutacja=kryterium, fałszywe zrównanie metod usuwania | kotwica=płukanie jest realnie opisaną metodą w kontekście płytki | granica=[10.3] "Nie można jej usunąć płukaniem, a jedynie mechanicznie" — dotyczy to dojrzałej płytki, nie błonki nabytej

---

ID: ZAC10-016
TEMAT: ZAC-10
TYP: T-UZUP
POZIOM: średnie

PYTANIE:
Nieskolonizowana przez bakterie błonka nabyta osiąga po 24 godzinach grubość:

A. 20–30 µm
B. 0,0–10 µm
C. 10–20 µm
D. 50–100 µm
E. ponad 200 µm, przy czym jej grubość jest jednakowa na wszystkich powierzchniach zębów stałych i mlecznych, niezależnie od lokalizacji anatomicznej czy wieku pacjenta, ze względu na stałe tempo adsorpcji glikoprotein ślinowych

KLUCZ: b

WYJAŚNIENIE:
Nieskolonizowana przez bakterie błonka nabyta osiąga po 24 godzinach grubość zaledwie **0,0–10 µm**. Wartości 10–20 µm, 20–30 µm czy 50–100 µm są zawyżone i nie odpowiadają rzeczywistej, bardzo cienkiej warstwie błonki na tym etapie. Fałszywe jest też twierdzenie o jednakowej grubości ponad 200 µm na wszystkich powierzchniach — grubość błonki jest zróżnicowana w zależności od lokalizacji (najgrubsza na powierzchni językowej zębów trzonowych żuchwy, najcieńsza przyszyjkowo) oraz od tego, czy ząb jest mleczny, czy stały.

PROJEKT:
encja: grubość nieskolonizowanej błonki nabytej po 24 godzinach
dowód: [10.3] "Nieskolonizowana przez bakterie po 24 godzinach osiąga grubość 0,0–10 µm."
A: mutacja=granica, sąsiad numeryczny 20–30 µm | kotwica=wartość w podobnym rzędzie wielkości brzmi wiarygodnie | granica=[10.3] "grubość 0,0–10 µm" — to wartość wyraźnie niższa niż 20–30 µm
B: KLUCZ
C: mutacja=granica, sąsiad numeryczny 10–20 µm | kotwica=wartość blisko górnej granicy prawdziwego przedziału brzmi wiarygodnie | granica=[10.3] "grubość 0,0–10 µm" — górna granica to 10 µm, nie 20 µm
D: mutacja=granica, sąsiad numeryczny 50–100 µm | kotwica=wyższa wartość brzmi wiarygodnie jako "znaczna grubość po dobie" | granica=[10.3] "grubość 0,0–10 µm" — to wartość dziesięciokrotnie niższa niż 50–100 µm
E: mutacja=fabrykacja, wiarygodnie brzmiący, mocno zawyżony opis z fałszywym ujednoliceniem (długa pułapka) | kotwica=zróżnicowanie grubości błonki w zależności od lokalizacji i typu zęba to realny fakt z materiału | granica=[10.3] "Grubość błonki na zębach stałych jest zróżnicowana – najgrubsza jest na powierzchni językowej zębów trzonowych żuchwy, a najcieńsza w rejonie przyszyjkowym zębów" — grubość NIE jest jednakowa

---

ID: ZAC10-017
TEMAT: ZAC-10
TYP: T-UZUP
POZIOM: trudne

PYTANIE:
Nieprawidłowo wymienionym początkowym kolonizatorem błonki nabytej jest:

A. S. sanguinis
B. Streptococcus mutans
C. S. oralis
D. S. mitis
E. Actinomyces

KLUCZ: b

WYJAŚNIENIE:
Początkowymi kolonizatorami błonki nabytej są **S. sanguinis, S. oralis i S. mitis**, które stanowią 95% paciorkowców początkowej flory, a pozostałymi drobnoustrojami są m.in. **Actinomyces**. Przez wiele lat sądzono, że również **Streptococcus mutans** stanowi istotną część początkowej flory, jednak udowodniono, że stanowi on jedynie ok. 2% początkowej flory paciorkowców — nie jest więc typowym, prawidłowo wymienianym początkowym kolonizatorem błonki, w przeciwieństwie do pozostałych czterech wymienionych gatunków.

PROJEKT:
encja: początkowi kolonizatorzy błonki nabytej
dowód: [10.3] "Początkowymi jej kolonizatorami są S. sanguinis, S. oralis i S. mitis. Stanowią one 95% paciorkowców i 56% całej początkowej mikroflory. Pozostałymi drobnoustrojami są Actinomyces i Gram-ujemne bakterie"
A: mutacja=brak, prawdziwy początkowy kolonizator | kotwica=wymieniony wprost w materiale | granica=[10.3] "Początkowymi jej kolonizatorami są S. sanguinis, S. oralis i S. mitis"
B: KLUCZ (podmiana członka zbioru — S. mutans stanowi tylko 2% początkowej flory, nie jest głównym początkowym kolonizatorem)
C: mutacja=brak, prawdziwy początkowy kolonizator | kotwica=wymieniony wprost w materiale | granica=[10.3] "S. sanguinis, S. oralis i S. mitis"
D: mutacja=brak, prawdziwy początkowy kolonizator | kotwica=wymieniony wprost w materiale | granica=[10.3] "S. sanguinis, S. oralis i S. mitis"
E: mutacja=brak, prawdziwy uczestnik początkowej flory | kotwica=wymieniony wprost w materiale jako pozostały drobnoustrój | granica=[10.3] "Pozostałymi drobnoustrojami są Actinomyces i Gram-ujemne bakterie"

---

ID: ZAC10-018
TEMAT: ZAC-10
TYP: T-UZUP
POZIOM: trudne

PYTANIE:
W którym momencie rozwoju płytki nazębnej dochodzi do przesunięcia dominacji drobnoustrojów w kierunku flory względnie beztlenowej i beztlenowej?

A. już po 12 godzinach, równocześnie z gwałtownym wzrostem liczby bakterii pokrywających powierzchnię błonki
B. po upływie doby (24 godzin), gdy błonka jest już całkowicie pokryta bakteriami
C. po upływie ok. 9 dni
D. dopiero po 2 tygodniach, równocześnie z utworzeniem dojrzałej wspólnoty bakteryjnej
E. od 2. dnia, równocześnie z pojawieniem się bakterii nitkowatych i strukturami typu „kolby kukurydzy”

KLUCZ: c

WYJAŚNIENIE:
Przesunięcie dominacji z drobnoustrojów głównie tlenowych i względnie beztlenowych w kierunku flory **względnie beztlenowej i beztlenowej** następuje **po upływie ok. 9 dni** — jest to konsekwencja obniżającego się wraz z grubością płytki stężenia tlenu. Momenty wcześniejsze — 12 godzin, doba czy 2. dzień — odpowiadają innym zjawiskom (gwałtownemu wzrostowi liczby bakterii, pełnemu pokryciu błonki, pojawieniu się bakterii nitkowatych), a nie zmianie w kierunku flory beztlenowej. Dwa tygodnie to z kolei moment utworzenia dojrzałej wspólnoty bakteryjnej jako takiej, następujący już po ustabilizowaniu się tej zmiany.

PROJEKT:
encja: moment przesunięcia dominacji bakteryjnej w kierunku flory beztlenowej w rozwoju płytki
dowód: [10.3] "Dochodzi zatem do zmiany: z dominacji głównie tlenowych i względnie beztlenowych bakterii występujących we wczesnym stadium płytki do dominacji względnie beztlenowych i beztlenowych drobnoustrojów. Zmiana ta następuje po upływie ok. 9 dni."
A: mutacja=granica, sąsiad czasowy 12 godzin | kotwica=gwałtowny wzrost liczby bakterii po 12 godzinach to realny fakt z materiału | granica=[10.3] "po 12 godzinach następuje gwałtowny wzrost liczby bakterii" — to dotyczy liczebności, nie zmiany w kierunku flory beztlenowej
B: mutacja=granica, sąsiad czasowy 24 godziny | kotwica=pełne pokrycie błonki bakteriami po dobie to realny fakt z materiału | granica=[10.3] "po upływie doby jest ona całkowicie pokryta bakteriami" — to dotyczy pokrycia powierzchni, nie sukcesji tlenowo-beztlenowej
C: KLUCZ
D: mutacja=granica, sąsiad czasowy 2 tygodnie | kotwica=2 tygodnie to realny moment utworzenia dojrzałej płytki z materiału | granica=[10.3] "utworzenie wspólnoty bakteryjnej – dojrzałej płytki (2 tygodnie i dłużej)" — zmiana w kierunku flory beztlenowej zachodzi wcześniej, po ok. 9 dniach
E: mutacja=granica, sąsiad czasowy 2. dzień | kotwica=pojawienie się bakterii nitkowatych i "kolb kukurydzy" od 2. dnia to realny fakt z materiału | granica=[10.3] "Od 2. dnia postępuje kolonizacja bakterii nitkowatych" — to dotyczy struktury płytki, nie zmiany tlenowo-beztlenowej

---

ID: ZAC10-019
TEMAT: ZAC-10
TYP: T-ZEST
POZIOM: trudne

PYTANIE:
Oceń poprawność stwierdzeń dotyczących mikrośrodowiska i odżywiania bakterii płytki nazębnej:

1) Mikrokolonie bakteryjne w płytce są otoczone ochronną matrycą, zawierającą kanały przepływowe dla środków odżywczych, metabolitów, enzymów i tlenu.
2) Głównym źródłem pożywienia dla bakterii płytki jest krew z naczyń dziąsłowych, a nie ślina.
3) Stężenia środków odżywczych zawartych w ślinie są niskie, dlatego flora jamy ustnej normalnie funkcjonuje w warunkach permanentnego niedoboru pokarmowego.
4) Nagły, okresowy nadmiar pożywienia po posiłku nie stanowi zagrożenia dla bakterii płytki, ponieważ są one w pełni odporne na wysokie stężenia cukru.
5) Wielkość i skład mikrokolonii bakteryjnych w płytce są jednakowe we wszystkich jej rejonach, niezależnie od lokalnego pH czy stężenia tlenu.

A. żadne z wymienionych
B. 1, 2, 3 i 5
C. 2 i 5
D. 1 i 4
E. 1 i 3

KLUCZ: e

WYJAŚNIENIE:
Mikrokolonie bakteryjne płytki są otoczone ochronną matrycą z **kanałami przepływowymi** dla środków odżywczych, metabolitów, enzymów i tlenu, a ponieważ stężenia środków odżywczych w **ślinie** — głównym ich źródle — są niskie, flora jamy ustnej normalnie funkcjonuje w warunkach permanentnego **niedoboru pokarmowego**. Nieprawdą jest, że głównym źródłem pożywienia jest krew z naczyń dziąsłowych — to ślina, mimo niskich stężeń substratów. Fałszywe jest też, że nagły nadmiar pożywienia po posiłku jest bezpieczny — może on wywołać „śmierć przyspieszoną substratem”, a przeżywają go tylko bakterie z odpowiednimi mechanizmami adaptacyjnymi. Nieprawdą jest wreszcie, że mikrokolonie są jednakowe we wszystkich rejonach płytki — różnią się pH, dostępnością środków odżywczych i stężeniem tlenu.

PROJEKT:
encja: mikrośrodowisko i odżywianie bakterii płytki nazębnej
dowód: [10.3] "Mikrokolonie są otoczone ochronną matrycą, w której znajdują się kanały przepływowe (dyfuzyjne) dla środków odżywczych, metabolitów, enzymów i tlenu. Głównym ich źródłem pożywienia jest ślina."
prawda: 1, 3
fałsz: 2 — [10.3] "Głównym ich źródłem pożywienia jest ślina"; 4 — [10.3] "Cukry szybko wchodzą do komórki bakteryjnej i powodują „śmierć przyspieszoną substratem”. Zatem tylko bakterie z odpowiednimi mechanizmami adaptacyjnymi mogą przeżyć"; 5 — [10.3] "bakterie są uszeregowane w różnej wielkości mikrokolonie, w obrębie których występują odmienne mikrośrodowiska, różniące się pH, dostępnością środków odżywczych i stężeniem tlenu"
A: mutacja=usunięcie pozycji 1, 3 | kotwica=obie usunięte pozycje są realnie prawdziwe | granica=stwierdzenia 1 i 3 są prawdziwe, więc "żadne z wymienionych" jest błędne
B: mutacja=dodanie pozycji 2, 5 | kotwica=oba dodatkowe stwierdzenia dotyczą realnych wątków tematycznych | granica=stwierdzenia 2 i 5 są fałszywe co do treści
C: mutacja=podmiana pozycji 1, 3 na 2, 5 | kotwica=stwierdzenia 2 i 5 brzmią wiarygodnie przez podobieństwo tematyczne | granica=stwierdzenia 2 i 5 są fałszywe, więc ich kombinacja nie może być poprawna
D: mutacja=podmiana pozycji 3 na 4 | kotwica=stwierdzenie 4 brzmi wiarygodnie, bo poprawnie przywołuje ryzyko związane z cukrem | granica=[10.3] nagły nadmiar cukru STANOWI zagrożenie, więc stwierdzenie 4 jest fałszywe
E: KLUCZ
długości opcji: [3, 3, 2, 2, 2]

---

ID: ZAC10-020
TEMAT: ZAC-10
TYP: T-ZEST
POZIOM: trudne

PYTANIE:
Oceń poprawność stwierdzeń dotyczących transportu cukru do wnętrza komórki bakteryjnej:

1) Transport cukru do wnętrza komórki bakteryjnej zawsze zachodzi zgodnie z gradientem stężenia, czyli drogą dyfuzji biernej.
2) System PEP–PTS jest jedynym możliwym sposobem transportu cukru u wszystkich bakterii jamy ustnej.
3) Zasadniczym aktywnym systemem transportowym cukru w bakteriach kwasotwórczych, takich jak Streptococcus, Actinomyces i Lactobacilli, jest system fosfoenolopirogronian–cukrowa fosfotransferaza (PEP–PTS).
4) Streptococcus mutans nie posiada żadnego alternatywnego, niezwiązanego z systemem PTS, sposobu transportu glukozy do wnętrza komórki.
5) Aktywny transport cukru wymaga wyższego stężenia cukru wewnątrz komórki bakteryjnej niż na zewnątrz, czyli transportu wbrew gradientowi stężenia.

A. 4 i 5
B. 1 i 3
C. 2, 3 i 4
D. żadne z wymienionych
E. 3 i 5

KLUCZ: e

WYJAŚNIENIE:
Zasadniczym aktywnym systemem transportowym cukru w bakteriach kwasotwórczych jest system **PEP–PTS**, a aktywny transport wymaga wyższego stężenia cukru **wewnątrz** komórki niż na zewnątrz, czyli działa **wbrew gradientowi stężenia**. Nieprawdą jest, że transport zawsze zachodzi zgodnie z gradientem drogą dyfuzji biernej — to opisuje transport bierny, a nie aktywny. Fałszywe jest też, że PEP–PTS to jedyny możliwy sposób transportu — istnieją alternatywne drogi, np. S. mutans może transportować glukozę dzięki koncentracji i fosforylacji za pomocą ATP, co obala również stwierdzenie o braku takiej alternatywy u tego gatunku.

PROJEKT:
encja: mechanizmy transportu cukru do komórki bakteryjnej
dowód: [10.3] "Zasadniczym aktywnym systemem transportowym cukru w bakteriach kwasotwórczych (Streptococcus, Actinomyces, Lactobacilli) jest system fosfoenolopirogronian (PEP)–cukrowa fosfotransferaza (PTS)."
prawda: 3, 5
fałsz: 1 — [10.3] "potrzebny jest transport wbrew gradientowi stężenia, co określa się jako aktywny transport"; 2 — [10.3] "Występują również alternatywne sposoby transportu cukru niezwiązane z PTS"; 4 — [10.3] "S. mutans może transportować glukozę dzięki zdolności do jej koncentracji i fosforylacji za pomocą ATP"
A: mutacja=podmiana pozycji 3 na 4 | kotwica=stwierdzenie 4 brzmi wiarygodnie, bo poprawnie przywołuje S. mutans i transport glukozy | granica=[10.3] S. mutans POSIADA alternatywny sposób transportu glukozy, więc stwierdzenie 4 jest fałszywe
B: mutacja=podmiana pozycji 5 na 1 | kotwica=stwierdzenie 1 brzmi wiarygodnie, bo poprawnie przywołuje pojęcie gradientu stężenia | granica=[10.3] aktywny transport działa WBREW gradientowi, a nie zgodnie z nim, więc stwierdzenie 1 jest fałszywe
C: mutacja=dodanie pozycji 2, 4 | kotwica=oba dodatkowe stwierdzenia dotyczą realnych wątków o transporcie cukru | granica=stwierdzenia 2 i 4 są fałszywe co do treści
D: mutacja=usunięcie pozycji 3, 5 | kotwica=oba usunięte stwierdzenia są realnie prawdziwe | granica=stwierdzenia 3 i 5 są prawdziwe, więc "żadne z wymienionych" jest błędne
E: KLUCZ
długości opcji: [2, 2, 3, 0, 2]

---

ID: ZAC10-021
TEMAT: ZAC-10
TYP: T-UZUP
POZIOM: trudne

PYTANIE:
U pacjenta z zaniedbaną higieną jamy ustnej płytka nazębna od kilku tygodni nie jest usuwana i osiąga znaczną grubość. Zgodnie z opisanym mechanizmem sukcesji bakteryjnej, w tak dojrzałej, grubej płytce należy się spodziewać dominacji:

A. drobnoustrojów wyłącznie tlenowych, ponieważ grubsza płytka umożliwia lepszy dostęp tlenu do jej głębszych warstw
B. drobnoustrojów pionierskich, takich jak S. oralis, które utrzymują przewagę niezależnie od wieku i grubości płytki
C. wyłącznie bakterii Gram-ujemnych, ponieważ to jedyna grupa zdolna do wzrostu przy ograniczonym dostępie tlenu
D. drobnoustrojów względnie beztlenowych i beztlenowych, ze względu na obniżające się wraz z grubością płytki stężenie tlenu w jej głębszych warstwach
E. drobnoustrojów wyłącznie kwasotwórczych, niezależnie od dostępności tlenu, ponieważ to zakwaszenie, a nie stężenie tlenu, decyduje o sukcesji bakteryjnej w dojrzałej płytce

KLUCZ: d

WYJAŚNIENIE:
Wraz ze wzrostem grubości płytki obniża się w niej stężenie **tlenu**, co jest odpowiedzialne za sukcesję bakteryjną w kierunku dominacji drobnoustrojów **względnie beztlenowych i beztlenowych**. Odwrotnie niż w opcji z dominacją tlenową — to właśnie gruba, długo niesprzątana płytka ogranicza dostęp tlenu do głębszych warstw, a nie go zwiększa. W dojrzałej płytce nie ma już bakterii pionierskich, takich jak S. oralis — są one zastępowane przez inne gatunki. Nieprawdą jest też ograniczanie sukcesji wyłącznie do bakterii Gram-ujemnych czy wyłącznie kwasotwórczych — mechanizmem opisanym w materiale jest zmiana zależna od stężenia tlenu, obejmująca szerszą grupę drobnoustrojów beztlenowych.

PROJEKT:
encja: wpływ grubości płytki na sukcesję bakteryjną tlenowo-beztlenową
dowód: [10.3] "Wraz ze zwiększeniem grubości płytki obniża się stężenie w niej tlenu, co jest odpowiedzialne za sukcesję bakteryjną. Dochodzi zatem do zmiany: z dominacji głównie tlenowych i względnie beztlenowych bakterii (...) do dominacji względnie beztlenowych i beztlenowych drobnoustrojów."
A: mutacja=kierunek, odwrócenie wpływu grubości na dostęp tlenu | kotwica=dostęp tlenu jest realnym czynnikiem sukcesji opisanym w materiale | granica=[10.3] "wraz ze zwiększeniem grubości płytki obniża się stężenie w niej tlenu" — grubsza płytka OGRANICZA, a nie zwiększa dostęp tlenu
B: mutacja=kryterium, fałszywe utrzymanie dominacji gatunków pionierskich | kotwica=S. oralis jest realnym gatunkiem pionierskim z materiału | granica=[10.3] "W dojrzałej płytce nie ma już pionierskich bakterii (np. S. oralis) (...) są zastępowane przez inne gatunki"
C: mutacja=kryterium, fałszywe ograniczenie do bakterii Gram-ujemnych | kotwica=bakterie Gram-ujemne są realnie wymienione w materiale | granica=[10.3] sukcesja dotyczy drobnoustrojów względnie beztlenowych i beztlenowych ogólnie, nie tylko Gram-ujemnych
E: mutacja=kryterium, fałszywe zastąpienie mechanizmu tlenowego zakwaszeniem | kotwica=zakwaszenie jest realnym, ale odrębnym mechanizmem opisanym gdzie indziej w materiale | granica=[10.3] to stężenie tlenu, nie zakwaszenie, jest opisane jako czynnik odpowiedzialny za tę konkretną sukcesję

---

ID: ZAC10-022
TEMAT: ZAC-10
TYP: T-UZUP
POZIOM: trudne

PYTANIE:
Wartość pH krytycznego, poniżej którego rozpoczyna się rozpuszczanie hydroksyapatytu szkliwa, wynosi:

A. 4,5 — wartość identyczna jak dla fluoroapatytu
B. 6,0 — wartość identyczna jak dla zębiny
C. 5,5
D. 6,7 — wartość identyczna jak dla cementu korzeniowego
E. 7,0, ponieważ dopiero spadek pH poniżej wartości obojętnej inicjuje rozpuszczanie wszystkich składników mineralnych zęba niezależnie od rodzaju tkanki i jej podatności na demineralizację

KLUCZ: c

WYJAŚNIENIE:
Wartość pH krytycznego dla **hydroksyapatytu** wynosi **5,5**. Nie należy jej mylić z wartością dla fluoroapatytu (4,5), zębiny (ok. 6,0) czy cementu (6,7) — każda z tych tkanek ma inny, niższy lub wyższy próg demineralizacji. Nieprawdą jest też, że dopiero pH 7,0 inicjuje rozpuszczanie — to wartość obojętna, znacznie powyżej progu krytycznego jakiejkolwiek z wymienionych tkanek, a próg ten wyraźnie różni się między tkankami, a nie jest dla nich jednakowy.

PROJEKT:
encja: wartości pH krytycznego dla poszczególnych tkanek zęba
dowód: [10.3] "Obniżenie pH płytki poniżej „wartości krytycznej” (dla hydroksyapatytu wartość ta wynosi 5,5, dla fluoroapatytu 4,5, dla szkliwa 4,5–5,5, dla zębiny ok. 6,0, dla cementu 6,7) powoduje rozpuszczanie fosforanów wapnia"
A: mutacja=granica, sąsiad numeryczny 4,5 (wartość fluoroapatytu) | kotwica=4,5 to realna wartość krytyczna z materiału, ale dla innej tkanki | granica=[10.3] "dla hydroksyapatytu wartość ta wynosi 5,5, dla fluoroapatytu 4,5" — to różne progi dla różnych związków
B: mutacja=granica, sąsiad numeryczny 6,0 (wartość zębiny) | kotwica=6,0 to realna wartość krytyczna z materiału, ale dla innej tkanki | granica=[10.3] "dla zębiny ok. 6,0" — to wyższy próg niż dla hydroksyapatytu (5,5)
C: KLUCZ
D: mutacja=granica, sąsiad numeryczny 6,7 (wartość cementu) | kotwica=6,7 to realna wartość krytyczna z materiału, ale dla innej tkanki | granica=[10.3] "dla cementu 6,7" — to najwyższy z wymienionych progów, nie dotyczy hydroksyapatytu
E: mutacja=fabrykacja, wiarygodnie brzmiące uogólnienie do pH obojętnego (długa pułapka) | kotwica=próg krytyczny jako wartość pH poniżej obojętnego brzmi wiarygodnie | granica=[10.3] progi krytyczne dla poszczególnych tkanek mieszczą się w przedziale 4,5–6,7, wyraźnie poniżej pH 7,0, i różnią się między sobą

---

ID: ZAC10-023
TEMAT: ZAC-10
TYP: T-ZEST
POZIOM: trudne

PYTANIE:
Oceń poprawność stwierdzeń dotyczących początkowej flory bakteryjnej i wczesnej kolonizacji płytki:

1) Streptococcus mutans stanowi jedynie ok. 2% początkowej flory paciorkowców, niezależnie od dowozu sacharozy.
2) S. sanguinis, S. oralis i S. mitis stanowią łącznie mniej niż połowę początkowej mikroflory błonki nabytej.
3) Kolonizacja cementu korzeniowego przebiega wolniej niż kolonizacja szkliwa, ze względu na jego bardziej regularną topografię powierzchni.
4) W pierwszych dniach wzrost płytki wynika przede wszystkim z ciągłej adsorpcji nowych, pojedynczych drobnoustrojów ze śliny, a nie z podziału już przyczepionych komórek.
5) W dojrzałej płytce nadal dominują pionierskie bakterie, takie jak S. oralis, które zapoczątkowały jej powstawanie.

A. tylko 1
B. tylko 2
C. 1, 2 i 4
D. 3 i 5
E. tylko 3

KLUCZ: a

WYJAŚNIENIE:
Prawdziwe jest wyłącznie stwierdzenie, że **Streptococcus mutans** stanowi jedynie ok. **2%** początkowej flory paciorkowców. Nieprawdą jest, że S. sanguinis, S. oralis i S. mitis stanowią mniej niż połowę początkowej mikroflory — stanowią aż 95% paciorkowców i 56% całej mikroflory początkowej. Fałszywe jest też, że kolonizacja cementu jest wolniejsza niż szkliwa z powodu regularnej topografii — przebiega ona szybciej, a jej powierzchnia jest nieregularna. Nieprawdą jest wreszcie, że wzrost płytki w pierwszych dniach wynika głównie z adsorpcji nowych bakterii — to przede wszystkim wynik podziału komórek już przyczepionych, oraz że w dojrzałej płytce nadal dominują bakterie pionierskie — są one zastępowane przez inne gatunki.

PROJEKT:
encja: skład i dynamika początkowej flory bakteryjnej płytki
dowód: [10.3] "Jednak udowodniono, że stanowią tylko 2% początkowej flory paciorkowców niezależnie od dowozu sacharozy."
prawda: 1
fałsz: 2 — [10.3] "Stanowią one 95% paciorkowców i 56% całej początkowej mikroflory"; 3 — [10.3] "Jednak postępuje szybciej i ze względu na nieregularną topografię powierzchni nie można wyróżnić żadnego schematu"; 4 — [10.3] "W pierwszych dniach wzrost płytki jest przede wszystkim wynikiem podziału komórek, a w mniejszym stopniu ciągłej adsorpcji pojedynczych drobnoustrojów ze śliny"; 5 — [10.3] "W dojrzałej płytce nie ma już pionierskich bakterii (np. S. oralis) (...) są zastępowane przez inne gatunki"
A: KLUCZ
B: mutacja=podmiana pozycji 1 na 2 | kotwica=stwierdzenie 2 brzmi wiarygodnie, bo poprawnie przywołuje gatunki pionierskie | granica=[10.3] S. sanguinis, S. oralis i S. mitis stanowią WIĘCEJ niż połowę (56%) mikroflory, więc stwierdzenie 2 jest fałszywe
C: mutacja=dodanie pozycji 2, 4 | kotwica=oba dodatkowe stwierdzenia brzmią wiarygodnie przez podobieństwo tematyczne | granica=stwierdzenia 2 i 4 są fałszywe co do treści
D: mutacja=podmiana pozycji 1 na 3, 5 | kotwica=stwierdzenia 3 i 5 brzmią wiarygodnie, bo dotyczą realnych wątków o kolonizacji | granica=stwierdzenia 3 i 5 są fałszywe co do treści
E: mutacja=podmiana pozycji 1 na 3 | kotwica=stwierdzenie 3 brzmi wiarygodnie, bo poprawnie przywołuje temat kolonizacji cementu | granica=[10.3] kolonizacja cementu jest szybsza, nie wolniejsza, więc stwierdzenie 3 jest fałszywe
długości opcji: [1, 1, 3, 2, 1]

---

ID: ZAC10-024
TEMAT: ZAC-10
TYP: T-UZUP
POZIOM: średnie

PYTANIE:
Pacjent spożywa posiłki rzadko, w dużych odstępach czasowych, przez większość dnia nie dostarczając jamie ustnej węglowodanów z zewnątrz. Zgodnie z opisanym mechanizmem odżywiania bakterii płytki, w tych okresach głównym źródłem substancji odżywczych dla drobnoustrojów płytki pozostaje:

A. resztki pokarmowe zalegające w bruzdach, utrzymujące się tam przez wiele godzin niezależnie od częstości posiłków
B. wyłącznie płyn dziąsłowy, będący głównym i jedynym źródłem substratów odżywczych dla bakterii płytki między posiłkami
C. krew z mikrouszkodzeń dziąsła, dostarczająca stężeń środków odżywczych porównywalnych do tych występujących bezpośrednio po posiłku
D. produkty rozpadu własnych, obumarłych komórek bakteryjnych płytki, które w pełni zastępują zewnętrzne źródła odżywcze w okresach głodzenia
E. ślina, mimo że zawarte w niej stężenia środków odżywczych, takich jak glukoza czy pirogronian, są niskie

KLUCZ: e

WYJAŚNIENIE:
Nawet w okresach bez spożywania pokarmu głównym źródłem pożywienia dla bakterii płytki pozostaje **ślina**, mimo że zawarte w niej stężenia środków odżywczych — glukozy, pirogronianu i innych — są **niskie**. To właśnie dlatego flora jamy ustnej normalnie funkcjonuje w warunkach permanentnego głodzenia. Resztki pokarmowe, płyn dziąsłowy, krew z mikrouszkodzeń czy produkty rozpadu własnych komórek bakteryjnych nie są opisywane jako główne, stałe źródło odżywcze bakterii płytki między posiłkami — tę rolę pełni właśnie ślina.

PROJEKT:
encja: główne źródło odżywcze bakterii płytki między posiłkami
dowód: [10.3] "Głównym ich źródłem pożywienia jest ślina. Jednak stężenia zawartych w niej środków odżywczych są niskie (np. stężenie glukozy wynosi 5–40 µmol, pirogronianu 17–70 µmol"
A: mutacja=fabrykacja, fałszywe wskazanie resztek pokarmowych jako stałego źródła | kotwica=resztki pokarmowe to realny, choć inny wątek próchnicotwórczy | granica=[10.3] materiał nie opisuje resztek pokarmowych jako głównego źródła odżywczego bakterii płytki między posiłkami
B: mutacja=kryterium, fałszywe wyłączne wskazanie płynu dziąsłowego | kotwica=płyn dziąsłowy jest wymieniony w materiale w innym kontekście | granica=[10.3] "Głównym ich źródłem pożywienia jest ślina" — nie płyn dziąsłowy
C: mutacja=fabrykacja, fałszywe porównanie krwi do stężeń poposiłkowych | kotwica=uszkodzenia dziąsła i krwawienie to realne zjawiska kliniczne | granica=[10.3] materiał nie opisuje krwi jako źródła odżywczego bakterii płytki
D: mutacja=fabrykacja, fałszywe zastąpienie źródeł zewnętrznych rozpadem komórek własnych | kotwica=obumieranie komórek bakteryjnych to realny proces biologiczny | granica=[10.3] głównym źródłem pożywienia pozostaje ślina, nie produkty rozpadu komórek płytki
E: KLUCZ

---

ID: ZAC10-025
TEMAT: ZAC-10
TYP: T-OCEN
POZIOM: trudne

PYTANIE:
Nieprawidłowym stwierdzeniem dotyczącym relacji między błonką nabytą a płytką nazębną jest to, że:

A. błonka nabyta i płytka nazębna to dwa określenia tej samej struktury, różniące się jedynie etapem rozwojowym, a nie składem czy pochodzeniem
B. błonka nabyta powstaje niemal natychmiast po mechanicznym oczyszczeniu powierzchni zęba, jeszcze zanim dojdzie do jej kolonizacji bakteryjnej
C. głównymi składnikami błonki nabytej są selektywnie adsorbowane składniki śliny — glikoproteiny, fosfoproteiny i lipidy
D. płytka nazębna powstaje dopiero w wyniku bakteryjnej kolonizacji uprzednio utworzonej błonki nabytej
E. grubość błonki nabytej jest zróżnicowana w zależności od lokalizacji w jamie ustnej, co wiąże się z indywidualnym składem śliny pacjenta

KLUCZ: a

WYJAŚNIENIE:
Błonka nabyta i płytka nazębna to **dwie odrębne struktury**, różniące się nie tylko etapem rozwojowym, ale i **składem oraz pochodzeniem** — błonka jest bezkomórkowa i abakteryjna, powstająca z selektywnie adsorbowanych **glikoprotein, fosfoprotein i lipidów** śliny, natomiast płytka powstaje dopiero w wyniku jej **bakteryjnej kolonizacji**. Traktowanie ich jako dwóch nazw tej samej struktury jest błędem — to fałszywa tożsamość. Pozostałe stwierdzenia poprawnie opisują mechanizm i zróżnicowanie grubości błonki, zgodnie z materiałem.

PROJEKT:
encja: relacja między błonką nabytą a płytką nazębną
dowód: [10.3] "Powstaje ona niemal natychmiast na mechanicznie oczyszczonej powierzchni zębów. (...) Głównymi składowymi błonki są adsorbowane selektywnie składniki śliny – glikoproteiny, fosfoproteiny i lipidy"
A: KLUCZ (fałszywa tożsamość — błonka i płytka różnią się składem i pochodzeniem, nie tylko etapem)
B: mutacja=brak, stwierdzenie prawdziwe | kotwica=wierny opis szybkości powstawania błonki | granica=[10.3] "Powstaje ona niemal natychmiast na mechanicznie oczyszczonej powierzchni zębów"
C: mutacja=brak, stwierdzenie prawdziwe | kotwica=wierny opis składu błonki | granica=[10.3] "Głównymi składowymi błonki są adsorbowane selektywnie składniki śliny – glikoproteiny, fosfoproteiny i lipidy"
D: mutacja=brak, stwierdzenie prawdziwe | kotwica=wierny opis mechanizmu powstawania płytki | granica=[10.3] "Ulega kolonizacji bakteryjnej, przekształcając się z czasem w płytkę nazębną"
E: mutacja=brak, stwierdzenie prawdziwe | kotwica=wierny opis zróżnicowania grubości błonki | granica=[10.3] "Grubość błonki na zębach stałych jest zróżnicowana – najgrubsza jest na powierzchni językowej zębów trzonowych żuchwy, a najcieńsza w rejonie przyszyjkowym zębów"

---

ID: ZAC10-026
TEMAT: ZAC-10
TYP: T-OCEN
POZIOM: trudne

PYTANIE:
Który z poniższych zestawów wartości procentowych poprawnie opisuje udział wybranych bakterii w początkowej mikroflorze błonki nabytej?

A. S. sanguinis, S. oralis i S. mitis stanowią 56% paciorkowców i 95% całej początkowej mikroflory, a S. mutans — ok. 20%
B. S. sanguinis, S. oralis i S. mitis stanowią 75% paciorkowców i 40% całej początkowej mikroflory, a S. mutans — ok. 2%
C. S. sanguinis, S. oralis i S. mitis stanowią 95% paciorkowców i 56% całej początkowej mikroflory, a S. mutans — ok. 20%
D. S. sanguinis, S. oralis i S. mitis stanowią 95% paciorkowców i 56% całej początkowej mikroflory, a S. mutans — tylko ok. 2% początkowej flory paciorkowców
E. S. sanguinis, S. oralis i S. mitis stanowią 95% paciorkowców i 56% całej początkowej mikroflory, ale udziału S. mutans nie oszacowano dotychczas w żadnych badaniach, ze względu na trudności metodyczne związane z hodowlą tego gatunku w warunkach beztlenowych oraz brak wiarygodnych markerów molekularnych pozwalających na jego identyfikację w mieszanej florze błonki

KLUCZ: d

WYJAŚNIENIE:
Prawidłowy zestaw wartości to: S. sanguinis, S. oralis i S. mitis stanowią **95% paciorkowców** i **56%** całej początkowej mikroflory, natomiast **S. mutans** — tylko ok. **2%** początkowej flory paciorkowców. Pozostałe zestawy albo zamieniają miejscami wartości 95% i 56%, albo podstawiają błędne procenty (75%/40%, 20% zamiast 2%), albo — najbardziej podstępnie — poprawnie podają wartości dla trzech gatunków pionierskich, ale fałszywie twierdzą, że udziału S. mutans nigdy nie oszacowano, podczas gdy materiał podaje dla niego konkretną, dobrze ugruntowaną wartość 2%.

PROJEKT:
encja: dokładne wartości procentowe udziału bakterii w początkowej mikroflorze błonki
dowód: [10.3] "Początkowymi jej kolonizatorami są S. sanguinis, S. oralis i S. mitis. Stanowią one 95% paciorkowców i 56% całej początkowej mikroflory. (...) udowodniono, że stanowią tylko 2% początkowej flory paciorkowców"
A: mutacja=kierunek, zamiana miejscami wartości 95% i 56%, oraz błędna wartość dla S. mutans | kotwica=obie wartości procentowe (56% i 95%) są realne, ale przypisane niewłaściwie | granica=[10.3] "Stanowią one 95% paciorkowców i 56% całej początkowej mikroflory" — kolejność jest odwrotna niż w opcji A
B: mutacja=granica, sąsiad numeryczny 75%/40% zamiast 95%/56% | kotwica=wartości procentowe w podobnym rzędzie wielkości brzmią wiarygodnie | granica=[10.3] rzeczywiste wartości to 95% i 56%, nie 75% i 40%
C: mutacja=granica, sąsiad numeryczny 20% zamiast 2% dla S. mutans | kotwica=20% pojawia się w materiale w innym kontekście (korelacja PUW), co brzmi znajomo | granica=[10.3] "stanowią tylko 2% początkowej flory paciorkowców" — to 2%, nie 20%
D: KLUCZ
E: mutacja=fabrykacja, wiarygodnie brzmiące zaprzeczenie istnienia oszacowania (długa pułapka) | kotwica=trudności metodyczne z hodowlą bakterii beztlenowych brzmią jak realne ograniczenie badawcze | granica=[10.3] materiał wprost podaje wartość 2% dla S. mutans, więc twierdzenie o braku oszacowania jest fałszywe

---

ID: ZAC10-027
TEMAT: ZAC-10
TYP: T-OCEN
POZIOM: średnie

PYTANIE:
Zależność między rodzajem kwasów wykrywanych w płytce nazębnej rano przed pierwszym posiłkiem a kwasami wykrywanymi po ekspozycji na cukier polega na tym, że:

A. rano dominuje kwas mlekowy, a po ekspozycji na cukier — kwas mrówkowy
B. proporcje kwasów są identyczne rano i po ekspozycji na cukier, niezależnie od spożycia węglowodanów
C. rano w płytce nie wykrywa się żadnych kwasów, a dopiero ekspozycja na cukier inicjuje ich powstawanie
D. zarówno rano, jak i po ekspozycji na cukier dominuje wyłącznie kwas octowy, niezależnie od rodzaju spożywanego pokarmu
E. rano dominuje kwas mrówkowy, a po ekspozycji na cukier proporcje kwasów zmieniają się na korzyść zdecydowanej przewagi kwasu mlekowego

KLUCZ: e

WYJAŚNIENIE:
Rano, przed pierwszym posiłkiem, w płytce wykrywa się kwasy mrówkowy, octowy, propionowy, mlekowy i masłowy, z przewagą **mrówkowego**. Po ekspozycji na cukier proporcje kwasów wyraźnie się zmieniają — dochodzi do ogromnej przewagi kwasu **mlekowego**. Odwrócenie tej zależności, zrównanie proporcji, zaprzeczenie obecności jakichkolwiek kwasów rano czy sprowadzenie obu sytuacji wyłącznie do kwasu octowego nie odpowiadają rzeczywistemu, udokumentowanemu przebiegowi zakwaszania płytki.

PROJEKT:
encja: zmiana proporcji kwasów w płytce po ekspozycji na cukier
dowód: [10.3] "Zazwyczaj rano, przed pierwszym posiłkiem w płytce wykrywa się kwasy mrówkowy, octowy, propionowy, mlekowy i masłowy, z przewagą mrówkowego, ale ekspozycja na cukier znacznie zmienia proporcje kwasów i dochodzi do ogromnej przewagi kwasu mlekowego."
A: mutacja=kierunek, odwrócenie dominujących kwasów | kotwica=oba kwasy (mlekowy i mrówkowy) są realnie wymienione w materiale | granica=[10.3] rano dominuje kwas mrówkowy, nie mlekowy — po ekspozycji na cukier jest odwrotnie
B: mutacja=kryterium, fałszywe zrównanie proporcji | kotwica=oba momenty (rano i po ekspozycji) są realnie opisane w materiale | granica=[10.3] "ekspozycja na cukier znacznie zmienia proporcje kwasów" — proporcje NIE są identyczne
C: mutacja=kryterium, fałszywe zaprzeczenie obecności kwasów rano | kotwica=brak kwasów rano brzmiałby wiarygodnie jako punkt wyjściowy | granica=[10.3] "rano (...) w płytce wykrywa się kwasy mrówkowy, octowy, propionowy, mlekowy i masłowy" — kwasy są obecne również rano
D: mutacja=kryterium, fałszywe ograniczenie do wyłącznie kwasu octowego | kotwica=kwas octowy jest realnie wymieniony wśród kwasów płytki | granica=[10.3] materiał wymienia pięć różnych kwasów o zmiennych proporcjach, nie wyłącznie octowy
E: KLUCZ

---

ID: ZAC10-028
TEMAT: ZAC-10
TYP: T-ZEST
POZIOM: trudne

PYTANIE:
Oceń poprawność stwierdzeń dotyczących wewnątrzkomórkowych polisacharydów bakteryjnych:

1) Wewnątrzkomórkowe polisacharydy bakteryjne powstają wyłącznie przy niskich stężeniach cukru w otoczeniu komórki.
2) Każdy cukier dietetyczny może być substratem do syntezy wewnątrzkomórkowych polisacharydów bez konieczności jakiejkolwiek przemiany metabolicznej.
3) Przy braku dowozu węglowodanów z diety zapasowe wewnątrzkomórkowe polisacharydy pozostają nienaruszone i nie są wykorzystywane przez bakterie jako źródło energii.
4) Wewnątrzkomórkowe polisacharydy bakteryjne mają strukturę zbliżoną do celulozy roślinnej.
5) Związki te mają strukturę podobną do glikogenu i powstają w obecności wysokich stężeń cukru.

A. tylko 5
B. 3 i 5
C. tylko 4
D. 1, 2, 4 i 5
E. tylko 3

KLUCZ: a

WYJAŚNIENIE:
Prawdziwe jest wyłącznie stwierdzenie, że wewnątrzkomórkowe polisacharydy bakteryjne mają strukturę podobną do **glikogenu** i powstają w obecności **wysokich** stężeń cukru — a nie niskich, jak błędnie podaje pierwsze stwierdzenie. Nieprawdą jest też, że każdy cukier może być substratem bez żadnej przemiany metabolicznej — wymagana jest wcześniejsza przemiana do glukozo-6-fosforanu. Fałszywe jest twierdzenie o strukturze zbliżonej do celulozy — struktura ta przypomina glikogen, nie celulozę. Nieprawdą jest wreszcie, że przy braku węglowodanów z diety polisacharydy zapasowe pozostają nienaruszone — są one przekształcane i metabolizowane, dostarczając bakteriom energii.

PROJEKT:
encja: właściwości i rola wewnątrzkomórkowych polisacharydów bakteryjnych
dowód: [10.3] "Związki te mają strukturę podobną do glikogenu i powstają w obecności wysokich stężeń cukru."
prawda: 5
fałsz: 1 — [10.3] "powstają w obecności wysokich stężeń cukru"; 2 — [10.3] "Każdy cukier może być dla nich substratem pod warunkiem przemiany do glukozo-6-fosforanu"; 3 — [10.3] "Przy braku dowozu węglowodanów z diety zapasowe wewnątrzkomórkowe polisacharydy są przekształcane do glukozo-1-fosforanu, a następnie do glukozo-6-fosforanu i metabolizowane w cyklu glikolitycznym do pirogronianu, dostarczając energii"; 4 — [10.3] "Związki te mają strukturę podobną do glikogenu"
A: KLUCZ
B: mutacja=dodanie pozycji 3 | kotwica=stwierdzenie 3 brzmi wiarygodnie, bo poprawnie przywołuje temat zapasów przy braku węglowodanów | granica=[10.3] polisacharydy zapasowe SĄ metabolizowane przy braku węglowodanów, więc stwierdzenie 3 jest fałszywe
C: mutacja=podmiana pozycji 5 na 4 | kotwica=stwierdzenie 4 brzmi wiarygodnie przez skojarzenie z inną substancją roślinną | granica=[10.3] struktura przypomina glikogen, nie celulozę, więc stwierdzenie 4 jest fałszywe
D: mutacja=dodanie pozycji 1, 2, 4 | kotwica=wszystkie trzy dodatkowe stwierdzenia dotyczą tego samego wątku tematycznego | granica=stwierdzenia 1, 2 i 4 są fałszywe co do treści
E: mutacja=podmiana pozycji 5 na 3 | kotwica=stwierdzenie 3 brzmi wiarygodnie, bo dotyczy tego samego mechanizmu zapasowego | granica=stwierdzenie 3 jest fałszywe, w przeciwieństwie do prawdziwego stwierdzenia 5
długości opcji: [1, 2, 1, 3, 1]

---

ID: ZAC10-029
TEMAT: ZAC-10
TYP: T-OCEN
POZIOM: trudne

PYTANIE:
Wskaż prawidłowe przyporządkowanie zewnątrzkomórkowego polisacharydu wytwarzanego z sacharozy do bakterii, która go syntetyzuje:

A. S. mutans i S. sanguis wytwarzają z fruktozy rozgałęzione glukany, natomiast z glukozy — fruktan (lewan)
B. wyłącznie S. mutans wytwarza zarówno glukany, jak i fruktan, podczas gdy S. sanguis, S. salivarius i Actinomyces viscosus nie uczestniczą w syntezie żadnych zewnątrzkomórkowych polisacharydów z sacharozy
C. S. mutans i S. sanguis wytwarzają z sacharozy rozgałęzione glukany — rozpuszczalne dekstrany i nierozpuszczalne mutany, a S. mutans, S. salivarius i Actinomyces viscosus wytwarzają z fruktozy rozpuszczalny fruktan (lewan)
D. glukany i fruktan są wytwarzane wyłącznie z laktozy, niezależnie od gatunku bakterii, ponieważ to jedyny dwucukier zdolny do polimeryzacji w warunkach panujących w płytce
E. S. mutans i S. sanguis wytwarzają nierozpuszczalne dekstrany i rozpuszczalne mutany, a S. mutans, S. salivarius i Actinomyces viscosus wytwarzają z glukozy rozpuszczalny fruktan (lewan)

KLUCZ: c

WYJAŚNIENIE:
**S. mutans i S. sanguis** wytwarzają z sacharozy rozgałęzione **glukany** — rozpuszczalne dekstrany i nierozpuszczalne mutany — a **S. mutans, S. salivarius i Actinomyces viscosus** wytwarzają z **fruktozy** rozpuszczalny fruktan (lewan). Zamiana cukrów miejscami (fruktoza zamiast sacharozy jako substrat dla glukanów), zamiana rozpuszczalności dekstranów i mutanów, czy fałszywe ograniczenie syntezy wyłącznie do S. mutans lub wyłącznie do laktozy nie odpowiadają rzeczywistemu mechanizmowi opisanemu w materiale.

PROJEKT:
encja: przyporządkowanie zewnątrzkomórkowych polisacharydów sacharozowych do bakterii je syntetyzujących
dowód: [10.3] "Niektóre bakterie, takie jak S. mutans i S. sanguis, wytwarzają także polisacharydy z sacharozy. Energia uwalniana z rozkładu sacharozy (na glukozę i fruktozę) wykorzystywana jest do polimeryzacji glukozy w rozgałęzione glukany (rozpuszczalne dekstrany i nierozpuszczalne mutany). Bakterie S. mutans, S. salivarius i Actinomyces viscosus wytwarzają z fruktozy rozpuszczalny zewnątrzkomórkowy polisacharyd fruktan (lewan)."
A: mutacja=kierunek, zamiana cukrów substratowych dla glukanów i fruktanu | kotwica=fruktoza i glukoza są realnymi produktami rozkładu sacharozy | granica=[10.3] "polimeryzacji glukozy w rozgałęzione glukany" — to glukoza, nie fruktoza, jest substratem dla glukanów
B: mutacja=kryterium, fałszywe ograniczenie syntezy wyłącznie do S. mutans | kotwica=S. mutans jest realnie wymieniony jako jeden z producentów | granica=[10.3] "S. mutans i S. sanguis" oraz "S. mutans, S. salivarius i Actinomyces viscosus" — kilka gatunków uczestniczy w syntezie, nie tylko S. mutans
C: KLUCZ
D: mutacja=fabrykacja, fałszywe podstawienie laktozy jako jedynego substratu | kotwica=laktoza jest realnym dwucukrem wymienionym w materiale w innym kontekście | granica=[10.3] substratem dla glukanów i fruktanu jest sacharoza (rozkładana na glukozę i fruktozę), nie laktoza
E: mutacja=kierunek, zamiana rozpuszczalności dekstranów i mutanów oraz cukru substratowego dla fruktanu | kotwica=dekstrany, mutany i fruktan są realnymi związkami z materiału | granica=[10.3] "rozpuszczalne dekstrany i nierozpuszczalne mutany" — to dekstrany są rozpuszczalne, a mutany nierozpuszczalne, nie odwrotnie

---

ID: ZAC10-030
TEMAT: ZAC-10
TYP: T-ZEST
POZIOM: średnie

PYTANIE:
Oceń poprawność stwierdzeń dotyczących właściwości bakterii próchnicotwórczych:

1) Są kwasotwórcze i obniżają pH poniżej 5,5, odwapniając szkliwo.
2) Przeżywają i wytwarzają kwasy przy niskim pH środowiska.
3) Ulegają adhezji do gładkich powierzchni zęba.
4) Wytwarzają nierozpuszczalne polisacharydy.
5) Streptococcus mutans potrafi żyć w środowisku o pH nawet 4,2.

A. 2, 4 i 5
B. wszystkie wymienione
C. 1, 3, 4 i 5
D. 2, 3, 4 i 5
E. 1 i 3

KLUCZ: b

WYJAŚNIENIE:
Wszystkie pięć stwierdzeń jest prawdziwych: bakterie próchnicotwórcze są **kwasotwórcze** i obniżają pH poniżej **5,5**, odwapniając szkliwo, **przeżywają i wytwarzają kwasy** przy niskim pH, **ulegają adhezji** do gładkich powierzchni zęba oraz **wytwarzają nierozpuszczalne polisacharydy**, a Streptococcus mutans wyróżnia się zdolnością do przeżycia nawet w środowisku o pH **4,2**. Każda z opcji pomijających którekolwiek z tych stwierdzeń zaniża prawidłowy wynik, ponieważ wszystkie pięć cech jest udokumentowane jako prawdziwe.

PROJEKT:
encja: właściwości bakterii próchnicotwórczych
dowód: [10.3] "Właściwości bakterii próchnicotwórczych: są kwasotwórcze, obniżają pH poniżej 5,5, odwapniając szkliwo, przeżywają i wytwarzają kwasy przy niskim pH środowiska, ulegają adhezji do gładkich powierzchni zęba, wytwarzają nierozpuszczalne polisacharydy."
prawda: 1, 2, 3, 4, 5
A: mutacja=usunięcie pozycji 1, 3 | kotwica=pozostałe trzy stwierdzenia są realnie prawdziwe | granica=stwierdzenia 1 i 3 są również prawdziwe, więc ich pominięcie zaniża wynik
B: KLUCZ
C: mutacja=usunięcie pozycji 2 | kotwica=pozostałe cztery stwierdzenia są realnie prawdziwe | granica=stwierdzenie 2 jest również prawdziwe, więc jego pominięcie zaniża wynik
D: mutacja=usunięcie pozycji 1 | kotwica=pozostałe cztery stwierdzenia są realnie prawdziwe | granica=stwierdzenie 1 jest również prawdziwe, więc jego pominięcie zaniża wynik
E: mutacja=usunięcie pozycji 2, 4, 5 | kotwica=stwierdzenia 1 i 3 same w sobie są prawdziwe | granica=stwierdzenia 2, 4 i 5 są również prawdziwe, więc ich pominięcie mocno zaniża wynik
długości opcji: [2, 3, 4, 4, 5]

---

ID: ZAC10-031
TEMAT: ZAC-10
TYP: T-OCEN
POZIOM: średnie

PYTANIE:
Wskaż prawidłową wartość pH, przy której Streptococcus mutans zachowuje zdolność do przeżycia i wytwarzania kwasów:

A. 5,5
B. 4,2
C. 6,0
D. 6,8
E. 3,0

KLUCZ: b

WYJAŚNIENIE:
Streptococcus mutans jest bakterią wyjątkowo kwasoodporną — zachowuje zdolność do przeżycia i wytwarzania kwasów nawet w środowisku o pH tak niskim jak **4,2**. Wartości 5,5, 6,0 czy 6,8 odpowiadają warunkom znacznie mniej kwaśnym, w których większość bakterii jamy ustnej radzi sobie bez trudu, więc nie oddają wyjątkowej kwasoodporności tego gatunku. Wartość 3,0 jest z kolei niższa niż jakakolwiek podana w materiale w odniesieniu do przeżywalności S. mutans.

PROJEKT:
encja: graniczna wartość pH przeżywalności Streptococcus mutans
dowód: [10.3] "Kariogenne właściwości bakterii S. mutans: rozkładają cukry do kwasów (zwłaszcza kwasu mlekowego), mogą żyć w niskim pH (4,2)"
A: mutacja=granica, sąsiad numeryczny 5,5 | kotwica=5,5 to realna wartość krytyczna wymieniona w materiale, ale w innym kontekście (próg dla hydroksyapatytu) | granica=[10.3] "mogą żyć w niskim pH (4,2)" — to wartość niższa niż 5,5
C: mutacja=granica, sąsiad numeryczny 6,0 | kotwica=6,0 to realna wartość z materiału (próg dla zębiny), ale w innym kontekście | granica=[10.3] "mogą żyć w niskim pH (4,2)" — to wartość znacznie niższa niż 6,0
D: mutacja=granica, sąsiad numeryczny 6,8 | kotwica=wartość zbliżona do neutralnego pH śliny brzmi wiarygodnie jako "typowa" | granica=[10.3] "mogą żyć w niskim pH (4,2)" — to wartość znacznie niższa niż 6,8
B: KLUCZ
E: mutacja=granica, sąsiad numeryczny 3,0 (poniżej realnej wartości) | kotwica=bardzo niska wartość brzmi wiarygodnie jako "ekstremalna kwasoodporność" | granica=[10.3] materiał podaje wartość 4,2, nie 3,0, jako graniczne pH przeżywalności S. mutans

---

ID: ZAC10-032
TEMAT: ZAC-10
TYP: T-ZEST
POZIOM: trudne

PYTANIE:
Oceń poprawność stwierdzeń dotyczących mechanizmów ochrony bakterii przed toksycznym nadmiarem cukru dietetycznego:

1) Streptokoki chronią się przed toksycznym nadmiarem cukru głównie przez natychmiastowe wydalanie jego nadmiaru poza komórkę.
2) Regulują szybkość glikolizy.
3) Przemieniają pirogronian do produktów pośrednich.
4) Syntetyzują wewnątrzkomórkowe polisacharydy.
5) Hamują transport cukru drogą systemu PEP–PTS przez tworzenie zależnego od ATP niespecyficznego białka transportowego (Hpr).

A. 2, 3 i 5
B. 1, 2, 4 i 5
C. tylko 1
D. 2, 3, 4 i 5
E. 1, 2, 3 i 5

KLUCZ: d

WYJAŚNIENIE:
Drobnoustroje, głównie streptokoki, chronią się przed toksycznym nadmiarem cukru przez cztery mechanizmy: **regulację szybkości glikolizy**, **przemianę pirogronianu** do produktów pośrednich, **syntezę wewnątrzkomórkowych polisacharydów** oraz **hamowanie transportu cukru** drogą systemu PEP–PTS przez tworzenie zależnego od ATP niespecyficznego białka transportowego (Hpr). Nieprawdą jest natomiast, że głównym mechanizmem ochronnym jest natychmiastowe wydalanie nadmiaru cukru poza komórkę — taki mechanizm nie jest opisany, a opisane cztery mechanizmy działają wewnątrz komórki, nie przez usuwanie substratu.

PROJEKT:
encja: mechanizmy ochrony bakterii przed toksycznym nadmiarem cukru dietetycznego
dowód: [10.3] "Drobnoustroje, głównie streptokoki, chronią się przed tym przez: 1) regulację szybkości glikolizy, 2) przemianę pirogronianu do produktów pośrednich, 3) syntezę wewnątrzkomórkowych polisacharydów i 4) hamowanie transportu cukru drogą systemu PEP–PTS przez tworzenie zależnego od ATP niespecyficznego białka transportowego (Hpr)."
prawda: 2, 3, 4, 5
fałsz: 1 — [10.3] "Drobnoustroje, głównie streptokoki, chronią się przed tym przez: 1) regulację szybkości glikolizy, 2) przemianę pirogronianu do produktów pośrednich, 3) syntezę wewnątrzkomórkowych polisacharydów i 4) hamowanie transportu cukru" — wydalanie nadmiaru cukru poza komórkę nie jest wymienione
A: mutacja=usunięcie pozycji 4 | kotwica=pozostałe trzy mechanizmy są realnie prawdziwe | granica=stwierdzenie 4 (synteza wewnątrzkomórkowych polisacharydów) jest również prawdziwe, więc jego pominięcie zaniża wynik
B: mutacja=podmiana pozycji 3 na 1 | kotwica=stwierdzenie 1 brzmi wiarygodnie jako intuicyjny mechanizm obronny | granica=[10.3] wydalanie cukru poza komórkę nie jest jednym z czterech wymienionych mechanizmów
C: mutacja=podmiana pozycji 2, 3, 4, 5 na 1 | kotwica=stwierdzenie 1 brzmi jak prosty, intuicyjny mechanizm ochronny | granica=stwierdzenie 1 jest fałszywe, a cztery prawdziwe mechanizmy zostały pominięte
D: KLUCZ
E: mutacja=podmiana pozycji 4 na 1 | kotwica=stwierdzenie 1 brzmi wiarygodnie obok trzech prawdziwych mechanizmów | granica=stwierdzenie 4 (nie 1) jest czwartym prawdziwym mechanizmem z listy
długości opcji: [3, 4, 1, 4, 4]

---

ID: ZAC10-033
TEMAT: ZAC-10
TYP: T-UZUP
POZIOM: trudne

PYTANIE:
Pacjent często podjada słodycze między posiłkami, utrzymując w jamie ustnej wysokie i częste stężenia sacharozy. Zgodnie z opisanym mechanizmem, taki sposób odżywiania sprzyja rozwojowi próchnicy przede wszystkim przez:

A. częstą indukcję syntezy zewnątrzkomórkowych i wewnątrzkomórkowych polisacharydów bakteryjnych oraz utrzymywanie niskiego pH płytki wskutek powtarzającej się produkcji kwasów
B. wyłącznie mechaniczne ścieranie szkliwa przez twarde cząstki słodyczy, niezależnie od aktywności metabolicznej bakterii płytki
C. zmniejszenie liczebności bakterii kwasoodpornych, które przy częstym dowozie cukru ustępują miejsca florze wrażliwej na niskie pH
D. wyłącznie zwiększone wydzielanie śliny stymulowanej, które w tym przypadku przyspiesza demineralizację szkliwa zamiast jej zapobiegać
E. całkowite zahamowanie aktywnego transportu cukru do wnętrza komórek bakteryjnych, co zgodnie z mechanizmem katabolicznej represji trwale unieczynnia większość enzymów glikolitycznych niezbędnych do dalszego metabolizowania jakichkolwiek węglowodanów przez bakterie płytki

KLUCZ: a

WYJAŚNIENIE:
Częste, wysokie stężenia sacharozy sprzyjają **częstej indukcji syntezy polisacharydów** — zarówno zewnątrzkomórkowych, jak i zapasowych wewnątrzkomórkowych — oraz utrzymywaniu **niskiego pH** płytki wskutek powtarzającej się produkcji kwasów przez bakterie kwasotwórcze i kwasoodporne. Nie chodzi tu o mechaniczne ścieranie szkliwa ani o zwiększone wydzielanie śliny — te mechanizmy nie są opisywane jako główny efekt częstego spożycia cukru. Nieprawdą jest też, że częsty dowóz cukru zmniejsza liczebność bakterii kwasoodpornych — wręcz przeciwnie, przy wysokim i ciągłym dowozie cukrów dominują właśnie kwasoodporne Lactobacillus i S. mutans. Fałszywe jest wreszcie twierdzenie o całkowitym i trwałym zahamowaniu transportu cukru — częsty dowóz sacharozy sprzyja aktywności metabolicznej bakterii, a nie jej trwałemu zablokowaniu.

PROJEKT:
encja: wpływ częstego spożywania sacharozy na aktywność metaboliczną bakterii płytki
dowód: [10.3] "przy częstym spożywaniu dietetycznych węglowodanów zmienia się aktywność metaboliczna bakterii. Rozkład cukrów generuje powstanie kwasowych produktów końcowych, zakwaszając środowisko płytki."
A: KLUCZ
B: mutacja=fabrykacja, fałszywy mechanizm mechanicznego ścierania | kotwica=twarde słodycze i kontakt z zębami to realny element diety | granica=[10.3] materiał opisuje mechanizm biochemiczny (metabolizm bakteryjny), nie mechaniczne ścieranie szkliwa
C: mutacja=kierunek, odwrócenie wpływu częstego cukru na bakterie kwasoodporne | kotwica=bakterie kwasoodporne są realnie opisane w materiale | granica=[10.3] "przy wysokim i ciągłym dowozie cukrów do jamy ustnej dominują kwasoodporne bakterie Lactobacillus i Streptococcus mutans" — częsty cukier ZWIĘKSZA, nie zmniejsza ich liczebność
D: mutacja=fabrykacja, fałszywe przypisanie głównego efektu wydzielaniu śliny | kotwica=wydzielanie śliny jest realnym czynnikiem modyfikującym próchnicę opisanym w innych częściach materiału | granica=[10.3] opisany mechanizm dotyczy metabolizmu bakteryjnego cukru, nie wydzielania śliny
E: mutacja=fabrykacja, wiarygodnie brzmiący, ale odwrócony mechanizm katabolicznej represji (długa pułapka) | kotwica=kataboliczna represja to realne pojęcie z materiału | granica=[10.3] kataboliczna represja dotyczy hamowania enzymów dla INNYCH cukrów przez glukozę, nie trwałego unieczynnienia całego metabolizmu węglowodanowego bakterii

---

```

_[Claude used Bash]_

_[Claude used Bash]_

Now fixing each of these reguła-zero violations by rephrasing without meta-references to "materiał".

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Bash]_

_[Claude used Edit]_

_[Claude used Bash]_

_[Claude used Edit]_

_[Claude used Bash]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Bash]_

_[Claude used Edit]_

_[Claude used Bash]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Bash]_

_[Claude used Edit]_

_[Claude used Bash]_

_[Claude used Edit]_

_[Claude used Edit]_

Now re-running the audit to catch remaining issues.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Edit]_

_[Claude used Bash]_

Good — 0 hard errors, remaining warnings are contextual/expected (długa-pułapka lengths, legitimate absolute-quantifier language). Now source verification and gate checks.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Good, exact text confirmed. Fixing both quote formatting issues by removing trailing commentary outside quote marks.

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Bash]_

All citations confirmed. Now gate + registry checks, and completeness check of PROJEKT letter blocks before permuting.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Edit]_

Now applying the plan-based permutation and re-verifying everything.

_[Claude used Bash]_

_[Claude used Bash]_

All clean — 0 hard errors post-permutation, all citations confirmed, gate and registry clean. Let's spot-check ZAC10-021's letter remapping worked correctly, then generate validate/SQL/blind review.

_[Claude used Bash]_

Correctly remapped. Now validate, generate SQL, and blind review sheet.

_[Claude used Bash]_

Quick formatting sanity-check on the SQL (no stray newlines in prose, blank line before T-ZEST lists).

_[Claude used Bash]_

22 questions × 2 ($S$ blocks = stems+options) = 44, with exactly 7 stems containing newlines (matching the 7 T-ZEST questions), and zero explanations with stray newlines. Tura 2 complete. Updating the project doc before moving to Tura 3.

_[Claude used Projects]_

Continuing to Tura 3 (subsections 10.4 + 10.5, ~21 questions).

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `zac10-t3-batch01.txt`**

```
ID: ZAC10-034
TEMAT: ZAC-10
TYP: T-UZUP
POZIOM: trudne

PYTANIE:
Nieprawidłowo podaną wartością dotyczącą krzywej Stephana jest:

A. spoczynkowe pH płytki waha się w przedziale 6,5–7
B. po płukaniu jamy ustnej 10% roztworem glukozy pH płytki spada gwałtownie w ciągu ok. 5 minut
C. powrót pH płytki do wartości wyjściowej po ekspozycji na glukozę trwa 30–60 minut
D. wartość „pH krytycznego” związanego z krzywą Stephana wynosi 7,0, ponieważ dopiero powrót do obojętnego odczynu środowiska płytki oznacza pełne ustanie ryzyka demineralizacji szkliwa w danym cyklu zakwaszenia
E. stężenie roztworu glukozy użytego w klasycznym doświadczeniu Stephana wynosiło 10%

KLUCZ: d

WYJAŚNIENIE:
Wszystkie wartości opisujące krzywą Stephana są prawdziwe poza jedną: spoczynkowe pH płytki mieści się w przedziale **6,5–7**, po płukaniu **10%** roztworem glukozy spada gwałtownie w ciągu **ok. 5 minut**, a powrót do wartości wyjściowej trwa **30–60 minut**. Nieprawidłowa jest natomiast podana wartość „pH krytycznego” — wynosi ono **5,5**, a nie 7,0. Wartość 7,0 odpowiada w przybliżeniu spoczynkowemu pH płytki, a nie granicznej wartości, poniżej której rozpoczyna się rozpuszczanie szkliwa.

PROJEKT:
encja: parametry liczbowe krzywej Stephana i pojęcia pH krytycznego
dowód: [10.4] "W 1940 roku Stephan wykazał, że spoczynkowe pH płytki waha się w przedziale 6,5–7, ale po płukaniu jamy ustnej 10% roztworem glukozy spada gwałtownie w ciągu ok. 5 minut. Powolny powrót do wartości pH wyjściowego trwa 30–60 minut (...) Wiąże się z nią koncepcja „krytycznego pH”, którego wartość wynosi 5,5."
A: mutacja=brak, stwierdzenie prawdziwe | kotwica=wierne przywołanie spoczynkowego pH płytki | granica=[10.4] "spoczynkowe pH płytki waha się w przedziale 6,5–7"
B: mutacja=brak, stwierdzenie prawdziwe | kotwica=wierne przywołanie czasu spadku pH | granica=[10.4] "po płukaniu jamy ustnej 10% roztworem glukozy spada gwałtownie w ciągu ok. 5 minut"
C: mutacja=brak, stwierdzenie prawdziwe | kotwica=wierne przywołanie czasu powrotu pH | granica=[10.4] "Powolny powrót do wartości pH wyjściowego trwa 30–60 minut"
D: KLUCZ (sąsiad numeryczny — pH krytyczne to 5,5, nie 7,0, dodatkowo fabrykowane uzasadnienie, długa pułapka)
E: mutacja=brak, stwierdzenie prawdziwe | kotwica=wierne przywołanie stężenia roztworu | granica=[10.4] "po płukaniu jamy ustnej 10% roztworem glukozy"

---

ID: ZAC10-035
TEMAT: ZAC-10
TYP: T-OCEN
POZIOM: trudne

PYTANIE:
Zależność między sposobem podania kariogennej diety a rozwojem próchnicy w doświadczeniu Kite’a i wsp. (1950) na szczurach polega na tym, że:

A. podanie diety przez sondę żołądkową, z ominięciem jamy ustnej, nie prowadziło do rozwoju próchnicy, natomiast podanie tej samej diety w sposób naturalny, przez jamę ustną, prowadziło do powstania ubytków próchnicowych
B. podanie diety przez sondę żołądkową prowadziło do rozwoju próchnicy, a podanie jej przez jamę ustną skutecznie temu zapobiegało
C. sposób podania diety nie miał żadnego wpływu na rozwój próchnicy — decydujący był wyłącznie skład diety
D. obie drogi podania diety, żołądkowa i doustna, prowadziły do jednakowo nasilonej próchnicy, niezależnie od kontaktu cukru z zębami
E. podanie diety przez sondę żołądkową prowadziło do znacznie cięższej postaci próchnicy niż podanie doustne, ponieważ ominięcie mechanizmów obronnych jamy ustnej, takich jak ślina, pozbawiało zwierzę wszelkiej ochrony przed działaniem kwasów wytwarzanych przez bakterie jelitowe

KLUCZ: a

WYJAŚNIENIE:
Eksperyment Kite’a i wsp. dowiódł **miejscowego**, a nie ogólnoustrojowego, próchnicotwórczego działania cukrów: u szczurów karmionych kariogenną dietą **przez sondę żołądkową**, z ominięciem jamy ustnej, próchnica **nie powstała**, natomiast u zwierząt karmionych tą samą dietą w sposób naturalny, przez jamę ustną, rozwinęły się ubytki próchnicowe. Odwrócenie tej zależności, zaprzeczenie jakiegokolwiek znaczenia sposobu podania czy twierdzenie o jednakowym nasileniu próchnicy w obu grupach nie odpowiada wynikom doświadczenia. Fałszywy jest też fabrykowany mechanizm z „bakteriami jelitowymi” — próchnica jest procesem zachodzącym na powierzchni zęba w jamie ustnej, nie w przewodzie pokarmowym.

PROJEKT:
encja: eksperyment Kite'a i wsp. (1950) na miejscowe działanie cukrów
dowód: [10.4] "W eksperymencie tym u szczurów, u których zastosowano dietę próchnicotwórczą i karmiono przez sondę żołądkową (z ominięciem jamy ustnej), nie powstała próchnica. Natomiast ubytki próchnicowe rozwinęły się u zwierząt karmionych pożywieniem kariogennym w sposób naturalny, tj. przez jamę ustną, gdy cukier kontaktował się z zębami."
A: KLUCZ
B: mutacja=kierunek, pełne odwrócenie wyniku eksperymentu | kotwica=obie drogi podania są realnie opisane w materiale | granica=[10.4] karmienie przez sondę żołądkową NIE prowadziło do próchnicy — to karmienie doustne ją wywoływało
C: mutacja=kryterium, fałszywe zaprzeczenie znaczenia sposobu podania | kotwica=skład diety jest realnym czynnikiem opisanym w materiale | granica=[10.4] sposób podania (kontakt cukru z zębami) był kluczowy dla wyniku eksperymentu, nie tylko sam skład diety
D: mutacja=kryterium, fałszywe zrównanie wyników obu grup | kotwica=obie grupy zwierząt są realnie opisane w eksperymencie | granica=[10.4] wyniki grup różniły się diametralnie — próchnica powstała tylko przy podaniu doustnym
E: mutacja=fabrykacja, wiarygodnie brzmiący, ale zmyślony mechanizm z bakteriami jelitowymi (długa pułapka) | kotwica=ślina jako czynnik ochronny jest realnym elementem materiału | granica=[10.4] eksperyment dotyczy miejscowego kontaktu cukru z zębami w jamie ustnej, nie mechanizmów jelitowych

---

ID: ZAC10-036
TEMAT: ZAC-10
TYP: T-UZUP
POZIOM: trudne

PYTANIE:
W badaniu przeprowadzonym w sierocińcu Hopewood House w Australii (1947–1962) dzieci od urodzenia do 12. roku życia stosowały dietę laktowegetariańską, ubogą w cukier i produkty z białej mąki, przy niewielkiej podaży fluoru. Zgodnie z wynikami tego badania, częstość występowania próchnicy u tych dzieci, w porównaniu z grupą kontrolną, wynosiła:

A. 99% wobec 54% w grupie kontrolnej
B. 20% wobec 80% w grupie kontrolnej, przy czym różnica ta utrzymała się trwale nawet po zmianie diety
C. taka sama jak w grupie kontrolnej, ponieważ sam rodzaj diety nie miał znaczenia dla rozwoju próchnicy
D. 54% wobec 99% w grupie kontrolnej, a po zmianie warunków odżywiania nastąpił podobny rozwój próchnicy jak w grupie porównawczej
E. 54% wobec 99% w grupie kontrolnej, przy czym ochronny efekt diety utrzymał się trwale przez całe dorosłe życie badanych, niezależnie od dalszego sposobu odżywiania

KLUCZ: d

WYJAŚNIENIE:
U dzieci z Hopewood House częstość występowania próchnicy wynosiła **54%**, wobec **99%** w grupie kontrolnej. Efekt ten nie był jednak trwały — po zmianie warunków odżywiania nastąpił u nich **podobny rozwój próchnicy** jak w grupie porównawczej, co pokazuje, że ochronne działanie diety wymagało jej ciągłego utrzymywania. Odwrócenie wartości procentowych, podanie innych liczb czy zaprzeczenie znaczeniu diety nie odpowiada wynikom badania — podobnie jak twierdzenie o trwałości efektu ochronnego niezależnie od dalszej diety, które wprost przeczy opisanej obserwacji.

PROJEKT:
encja: badanie Hopewood House — wpływ diety laktowegetariańskiej na częstość próchnicy
dowód: [10.4] "Częstość występowania próchnicy wynosiła u nich 54%, a w grupie kontrolnej – 99%. Po zmianie warunków odżywiania nastąpił podobny rozwój próchnicy jak w grupie porównawczej."
A: mutacja=kierunek, zamiana miejscami wartości procentowych | kotwica=obie wartości (54% i 99%) są realne, ale przypisane odwrotnie | granica=[10.4] "54%, a w grupie kontrolnej – 99%" — kolejność jest odwrotna niż w opcji A
B: mutacja=granica, sąsiad numeryczny 20%/80% i fałszywa trwałość efektu | kotwica=wartości procentowe w podobnym rzędzie wielkości brzmią wiarygodnie | granica=[10.4] rzeczywiste wartości to 54% i 99%, a efekt NIE utrzymał się trwale
C: mutacja=kryterium, fałszywe zaprzeczenie znaczenia diety | kotwica=obie grupy są realnie porównane w materiale | granica=[10.4] "Częstość występowania próchnicy wynosiła u nich 54%, a w grupie kontrolnej – 99%" — dieta miała wyraźny wpływ
D: KLUCZ
E: mutacja=fabrykacja, poprawne liczby, ale fałszywa trwałość efektu (długa pułapka) | kotwica=54% i 99% to realne wartości z materiału | granica=[10.4] "Po zmianie warunków odżywiania nastąpił podobny rozwój próchnicy jak w grupie porównawczej" — efekt ochronny NIE utrzymał się trwale

---

ID: ZAC10-037
TEMAT: ZAC-10
TYP: T-OCEN
POZIOM: średnie

PYTANIE:
Wskaż prawidłową zależność między zawartością laktozy a zawartością wapnia i fosforanów w mleku kobiecym i mleku krowim:

A. mleko kobiece zawiera więcej laktozy (7 g/100 g) niż mleko krowie (4,8 g/100 g), natomiast mleko krowie zawiera kilkakrotnie więcej wapnia i fosforanów
B. mleko krowie zawiera więcej laktozy niż mleko kobiece, a mleko kobiece zawiera więcej wapnia i fosforanów
C. oba rodzaje mleka zawierają identyczną ilość laktozy, wapnia i fosforanów
D. mleko kobiece zawiera zarówno więcej laktozy, jak i więcej wapnia oraz fosforanów niż mleko krowie
E. mleko krowie zawiera więcej laktozy niż mleko kobiece, ale to właśnie ta różnica odpowiada za mniejszą próchnicotwórczość mleka krowiego, ponieważ laktoza w wyższym stężeniu ulega szybszej neutralizacji przez bakterie niepróchnicotwórcze zasiedlające przewód pokarmowy cieląt

KLUCZ: a

WYJAŚNIENIE:
**Mleko kobiece** zawiera więcej laktozy (**7 g/100 g**) niż mleko krowie (**4,8 g/100 g**), natomiast **mleko krowie** zawiera kilkakrotnie więcej **wapnia i fosforanów**, które zapobiegają kwasowemu rozpuszczaniu szkliwa. Odwrócenie tej zależności, zrównanie wartości czy przypisanie mleku kobiecemu przewagi w obu parametrach jednocześnie nie odpowiada rzeczywistym proporcjom. Fałszywy jest też fabrykowany mechanizm z bakteriami jelitowymi cieląt — mniejsza próchnicotwórczość mleka krowiego wynika z jego wyższej zawartości wapnia i fosforanów, a nie z rzekomej neutralizacji laktozy w przewodzie pokarmowym zwierząt.

PROJEKT:
encja: zawartość laktozy, wapnia i fosforanów w mleku kobiecym i krowim
dowód: [10.4] "W mleku kobiecym zawartość laktozy jest wyższa (7 g/100 g) niż w mleku krowim (4,8 g/100 g), które ponadto zawiera kilkakrotnie więcej wapnia i fosforanów zapobiegających kwasowemu rozpuszczaniu szkliwa."
A: KLUCZ
B: mutacja=kierunek, pełne odwrócenie obu zależności | kotwica=oba parametry (laktoza, wapń/fosforany) są realnie opisane w materiale | granica=[10.4] to mleko kobiece ma więcej laktozy, a mleko krowie więcej wapnia i fosforanów — nie odwrotnie
C: mutacja=kryterium, fałszywe zrównanie obu rodzajów mleka | kotwica=oba rodzaje mleka są realnie porównane w materiale | granica=[10.4] wartości laktozy, wapnia i fosforanów wyraźnie się różnią między mlekiem kobiecym a krowim
D: mutacja=kierunek, fałszywe przypisanie przewagi w obu parametrach mleku kobiecemu | kotwica=mleko kobiece rzeczywiście przewyższa krowie zawartością laktozy | granica=[10.4] to mleko krowie, nie kobiece, zawiera więcej wapnia i fosforanów
E: mutacja=fabrykacja, wiarygodnie brzmiący, zmyślony mechanizm neutralizacji przez bakterie jelitowe cieląt (długa pułapka) | kotwica=różnica w próchnicotwórczości obu rodzajów mleka jest realnym faktem z materiału | granica=[10.4] mniejsza próchnicotwórczość mleka krowiego wynika z zawartości wapnia i fosforanów, nie z neutralizacji laktozy w przewodzie pokarmowym zwierząt

---

ID: ZAC10-038
TEMAT: ZAC-10
TYP: T-ZEST
POZIOM: trudne

PYTANIE:
Oceń poprawność stwierdzeń dotyczących badania Vipeholm (Szwecja, 1945–1953):

1) Konsumpcja cukrów, nawet w dużych ilościach, powoduje niewielki wzrost nasilenia próchnicy, pod warunkiem że są spożywane podczas głównych posiłków, do 4 razy dziennie.
2) Osoby ze złą higieną jamy ustnej, spożywające cukry między posiłkami lub w trakcie głównych posiłków, cechuje wzrost nasilenia próchnicy.
3) Przy tym samym schemacie podaży węglowodanów wzrost nasilenia próchnicy jest zróżnicowany indywidualnie.
4) Aktywność próchnicy obniża się po eliminacji z diety pożywienia bogatego w cukry.
5) Badanie to przeprowadzono wśród pacjentów psychiatrycznych w Vipeholm w Szwecji, w latach 1945–1953.

A. 3 i 5
B. 1, 2, 3 i 5
C. wszystkie wymienione
D. 1, 2, 4 i 5
E. 1, 2 i 3

KLUCZ: c

WYJAŚNIENIE:
Wszystkie pięć stwierdzeń jest prawdziwych. Badanie Vipeholm wykazało, że **duże ilości cukru** spożywane wyłącznie podczas głównych posiłków (do 4 razy dziennie) powodują tylko **niewielki** wzrost nasilenia próchnicy, natomiast spożywanie cukrów **między posiłkami** przy złej higienie jamy ustnej wyraźnie **zwiększa** to nasilenie. Przy identycznym schemacie podaży węglowodanów odpowiedź osobnicza jest **zróżnicowana**, a eliminacja cukrów z diety **obniża** aktywność próchnicy. Badanie to przeprowadzono właśnie wśród pacjentów psychiatrycznych w Vipeholm w Szwecji, w podanych latach — pominięcie któregokolwiek z tych pięciu, udokumentowanych faktów zaniża prawidłowy wynik.

PROJEKT:
encja: wyniki i okoliczności badania Vipeholm nad częstością spożycia cukrów a próchnicą
dowód: [10.4] "Zależność między częstością spożywania kariogennych węglowodanów a intensywnością próchnicy oceniono u pacjentów psychiatrycznych w Vipelholm w Szwecji (1945–1953). Wykazano, że: 1) konsumpcja cukrów nawet w dużych ilościach powoduje niewielki wzrost nasilenia próchnicy pod warunkiem, że są spożywane podczas głównych posiłków do 4 razy dziennie"
prawda: 1, 2, 3, 4, 5
A: mutacja=usunięcie pozycji 1, 2, 4 | kotwica=pozostałe dwa stwierdzenia są realnie prawdziwe | granica=stwierdzenia 1, 2 i 4 są również prawdziwe, więc ich pominięcie zaniża wynik
B: mutacja=usunięcie pozycji 4 | kotwica=pozostałe cztery stwierdzenia są realnie prawdziwe | granica=stwierdzenie 4 jest również prawdziwe, więc jego pominięcie zaniża wynik
C: KLUCZ
D: mutacja=usunięcie pozycji 3 | kotwica=pozostałe cztery stwierdzenia są realnie prawdziwe | granica=stwierdzenie 3 jest również prawdziwe, więc jego pominięcie zaniża wynik
E: mutacja=usunięcie pozycji 4, 5 | kotwica=pozostałe trzy stwierdzenia są realnie prawdziwe | granica=stwierdzenia 4 i 5 są również prawdziwe, więc ich pominięcie zaniża wynik
długości opcji: [2, 4, 1, 4, 3]

---

ID: ZAC10-039
TEMAT: ZAC-10
TYP: T-ZEST
POZIOM: trudne

PYTANIE:
Oceń poprawność stwierdzeń dotyczących węglowodanów ulegających fermentacji i prób modyfikowania ich działania:

1) Do węglowodanów ulegających fermentacji należą wyłącznie monosacharydy, z wykluczeniem disacharydów i polisacharydów.
2) Próby dodawania fosforanów do sacharozy w celu zahamowania próchnicy zakończyły się sukcesem, ponieważ fosforany akumulują się w płytce równie skutecznie jak cukry.
3) Skrobia, mimo że jest polisacharydem, należy do węglowodanów ulegających fermentacji, metabolizowanych przez bakterie płytki.
4) Wszystkie mono- i dwucukry pochodzące z diety są jednakowo trudne do metabolizowania przez bakterie płytki.
5) Laktoza powoduje taki sam spadek pH w płytce jak glukoza, fruktoza, maltoza i sacharoza.

A. tylko 4
B. tylko 5
C. tylko 3
D. wszystkie wymienione
E. 1, 3 i 5

KLUCZ: c

WYJAŚNIENIE:
Prawdziwe jest wyłącznie stwierdzenie, że **skrobia**, choć jest **polisacharydem**, należy do węglowodanów ulegających fermentacji. Nieprawdą jest, że do tej grupy należą wyłącznie monosacharydy — obejmuje ona również disacharydy (sacharozę, maltozę, laktozę) i polisacharydy (glukan, fruktan, mutan, skrobię). Fałszywe jest też, że próby dodawania fosforanów do sacharozy zakończyły się sukcesem — zakończyły się niepowodzeniem, bo fosforany są usuwane z jamy ustnej szybciej niż cukry. Nieprawdą jest wreszcie, że wszystkie mono- i dwucukry są jednakowo trudne do metabolizowania — są łatwo metabolizowane, oraz że laktoza powoduje taki sam spadek pH jak pozostałe cukry — jej wpływ jest nieco mniejszy.

PROJEKT:
encja: klasyfikacja węglowodanów ulegających fermentacji i próby modyfikowania ich działania fosforanami
dowód: [10.4] "Do cukrów (węglowodanów) ulegających fermentacji (tj. takich, które są metabolizowane przez bakterie płytki) należą: monosacharydy – glukoza i fruktoza, disacharydy (dwucukry) – sacharoza, maltoza i laktoza oraz polisacharydy – glukan, fruktan, mutan i skrobia."
prawda: 3
fałsz: 1 — [10.4] "należą: monosacharydy – glukoza i fruktoza, disacharydy (dwucukry) – sacharoza, maltoza i laktoza oraz polisacharydy – glukan, fruktan, mutan i skrobia"; 2 — [10.4] "próby dodawania fosforanów do sacharozy zakończyły się niepowodzeniem, gdyż fosforany są szybciej usuwane z jamy ustnej niż cukry i nie dochodzi do akumulacji fosforanów w płytce"; 4 — [10.4] "Wszystkie mono- i dwucukry pochodzące z diety są łatwo metabolizowane do kwasów przez bakterie płytki"; 5 — [10.4] "Glukoza, fruktoza, maltoza i sacharoza powodują jednakowe spadki pH w płytce, podczas gdy laktoza nieco mniejszy"
A: mutacja=podmiana pozycji 3 na 4 | kotwica=stwierdzenie 4 brzmi wiarygodnie, bo dotyczy tempa metabolizowania cukrów | granica=[10.4] mono- i dwucukry są ŁATWO metabolizowane, nie jednakowo trudno
B: mutacja=podmiana pozycji 3 na 5 | kotwica=stwierdzenie 5 brzmi wiarygodnie, bo poprawnie przywołuje temat spadku pH | granica=[10.4] laktoza powoduje nieco MNIEJSZY spadek pH, nie taki sam
C: KLUCZ
D: mutacja=dodanie pozycji 1, 2, 4, 5 | kotwica=wszystkie cztery dodatkowe stwierdzenia dotyczą tego samego wątku tematycznego | granica=stwierdzenia 1, 2, 4 i 5 są fałszywe co do treści
E: mutacja=dodanie pozycji 1, 5 | kotwica=stwierdzenia 1 i 5 brzmią wiarygodnie przez podobieństwo tematyczne | granica=stwierdzenia 1 i 5 są fałszywe co do treści
długości opcji: [1, 1, 1, 3, 5]

---

ID: ZAC10-040
TEMAT: ZAC-10
TYP: T-ZEST
POZIOM: trudne

PYTANIE:
Oceń poprawność stwierdzeń dotyczących czynników determinujących próchnicotwórczość sacharozy:

1) Sacharoza stanowi ok. 1/3 zawartości węglowodanów w diecie.
2) Sacharoza sprzyja kolonizacji zębów przez streptokoki.
3) Sacharoza jest metabolizowana przez bakterie płytki wolniej niż pozostałe dwucukry, takie jak maltoza czy laktoza.
4) Ze względu na dużą wielkość cząsteczki sacharoza dyfunduje do płytki wolniej niż inne cukry.
5) Przerwanie wiązania glukozy i fruktozy w cząsteczce sacharozy dostarcza energii wykorzystywanej m.in. do tworzenia zewnątrzkomórkowych glikanów.

A. wszystkie wymienione
B. 2, 3 i 4
C. 1, 2, 4 i 5
D. 1, 4 i 5
E. 1, 2 i 5

KLUCZ: e

WYJAŚNIENIE:
Sacharoza stanowi ok. **1/3** zawartości węglowodanów w diecie, sprzyja **kolonizacji zębów przez streptokoki**, a przerwanie wiązania glukozy i fruktozy w jej cząsteczce dostarcza energii wykorzystywanej m.in. do tworzenia **zewnątrzkomórkowych glikanów**. Nieprawdą jest, że sacharoza jest metabolizowana wolniej niż inne dwucukry — jest metabolizowana **szybko**. Fałszywe jest też, że ze względu na dużą wielkość cząsteczki dyfunduje wolniej do płytki — przeciwnie, ze względu na **małą wielkość cząsteczki** łatwo do niej dyfunduje.

PROJEKT:
encja: czynniki determinujące próchnicotwórczość sacharozy
dowód: [10.4] "Czynniki determinujące próchnicotwórczość sacharozy: sacharoza stanowi ok. 1/3 zawartości węglowodanów w diecie, sacharoza sprzyja kolonizacji zębów przez streptokoki, przerwanie wiązania glukozy i fruktozy w cząsteczce sacharozy dostarcza energii dla innych przemian (np. tworzenia zewnątrzkomórkowych glikanów)"
prawda: 1, 2, 5
fałsz: 3 — [10.4] "sacharoza jest szybko metabolizowana przez bakterie"; 4 — [10.4] "ze względu na małą wielkość cząsteczki sacharoza łatwo dyfunduje do płytki"
A: mutacja=dodanie pozycji 3, 4 | kotwica=oba dodatkowe stwierdzenia dotyczą realnych właściwości sacharozy | granica=stwierdzenia 3 i 4 są fałszywe co do treści
B: mutacja=podmiana pozycji 1, 5 na 3, 4 | kotwica=stwierdzenia 3 i 4 brzmią wiarygodnie przez podobieństwo tematyczne | granica=stwierdzenia 3 i 4 są fałszywe co do treści
C: mutacja=podmiana pozycji 2 na 4 | kotwica=stwierdzenie 4 brzmi wiarygodnie, bo dotyczy dyfuzji do płytki | granica=[10.4] sacharoza dyfunduje do płytki ŁATWO, ze względu na małą wielkość cząsteczki, nie wolno
D: mutacja=podmiana pozycji 2 na 4 | kotwica=stwierdzenie 4 brzmi wiarygodnie przez podobieństwo do prawdziwych właściwości sacharozy | granica=stwierdzenie 4 jest fałszywe, w przeciwieństwie do prawdziwego stwierdzenia 2
E: KLUCZ

---

ID: ZAC10-041
TEMAT: ZAC-10
TYP: T-OCEN
POZIOM: średnie

PYTANIE:
Zależność między próchnicotwórczością surowej skrobi a próchnicotwórczością skrobi poddanej obróbce termicznej (gotowaniu, pieczeniu) polega na tym, że:

A. surowa skrobia jest bardziej próchnicotwórcza niż skrobia poddana obróbce termicznej
B. obróbka termiczna nie zmienia próchnicotwórczości skrobi w żaden sposób
C. zarówno surowa, jak i gotowana skrobia są całkowicie niepróchnicotwórcze, niezależnie od obecności innych cukrów w diecie
D. próchnicotwórczość skrobi, niezależnie od obróbki termicznej, jest zawsze wyższa niż próchnicotwórczość sacharozy
E. surowa skrobia jest tylko nieznacznie próchnicotwórcza, natomiast obróbka termiczna zwiększa jej próchnicotwórczość, gdyż powstała rozpuszczalna forma jest dalej rozkładana do związków metabolizowanych przez bakterie

KLUCZ: e

WYJAŚNIENIE:
Spożycie **surowej skrobi** tylko nieznacznie zmienia pH płytki, natomiast **obróbka termiczna** (gotowanie, pieczenie) prowadzi do jej częściowej degradacji do formy **rozpuszczalnej**, dalej rozkładanej przez amylazę ślinową i bakteryjną do maltozy, maltotriozy, dekstryn i glukozy — form już metabolizowanych przez bakterie płytki. Odwrócenie tej zależności czy zaprzeczenie jakiegokolwiek wpływu obróbki termicznej nie odpowiada opisanemu mechanizmowi. Nieprawdą jest też, że próchnicotwórczość skrobi zawsze przewyższa próchnicotwórczość sacharozy — nawet gotowana skrobia wykazuje jedynie ułamek jej potencjału próchnicotwórczego.

PROJEKT:
encja: wpływ obróbki termicznej na próchnicotwórczość skrobi
dowód: [10.4] "Podczas gdy spożycie surowej skrobi tylko nieznacznie zmienia pH płytki, pożywienie zawierające rozpuszczalną skrobię (chleb, herbatniki) spowoduje obniżenie wartości pH do zawartych w przedziale 5,5–6,0"
A: mutacja=kierunek, odwrócenie zależności | kotwica=oba stany skrobi (surowa, gotowana) są realnie porównane w materiale | granica=[10.4] to obróbka termiczna, nie surowa forma, zwiększa próchnicotwórczość skrobi
B: mutacja=kryterium, fałszywe zaprzeczenie wpływu obróbki termicznej | kotwica=obróbka termiczna jest realnie opisanym procesem w materiale | granica=[10.4] "gotowanie i pieczenie powoduje częściową jej degradację do formy rozpuszczalnej" — obróbka termiczna wyraźnie zmienia właściwości skrobi
C: mutacja=kryterium, fałszywe zaprzeczenie próchnicotwórczości obu form | kotwica=oba stany skrobi są realnie opisane w materiale | granica=[10.4] "skrobia zawarta np. w ziemniakach, chlebie, ryżu i makaronie wykazuje tylko 1/3 potencjału próchnicotwórczego sacharozy" — skrobia NIE jest całkowicie niepróchnicotwórcza
D: mutacja=kierunek, fałszywe przewyższenie próchnicotwórczości sacharozy | kotwica=porównanie skrobi z sacharozą jest realnym wątkiem z materiału | granica=[10.4] "wykazuje tylko 1/3 potencjału próchnicotwórczego sacharozy" — skrobia jest MNIEJ, nie bardziej próchnicotwórcza
E: KLUCZ

---

ID: ZAC10-042
TEMAT: ZAC-10
TYP: T-ZEST
POZIOM: trudne

PYTANIE:
Oceń poprawność stwierdzeń dotyczących klasyfikacji cukrów w diecie:

1) Cukry wewnętrzne (intrinsic sugars) wchodzą w skład naturalnej struktury całych owoców i warzyw.
2) Cukry dodawane, niemleczne cukry zewnętrzne (non-milk extrinsic sugars, NME), obejmujące m.in. sacharozę, są odpowiedzialne za epidemię próchnicy w XX wieku.
3) Laktoza, jako cukier mleczny, stanowi istotne zagrożenie próchnicowe porównywalne z cukrami wolnymi.
4) U dzieci i młodzieży cukry dodawane, takie jak słodycze, słodzone napoje i cukier stołowy, stanowią ok. 2/3 zawartości spożywanych węglowodanów.
5) U małych dzieci głównym czynnikiem próchnicotwórczym jest wyłącznie cukier stołowy dodawany bezpośrednio do potraw, z pominięciem słodzonych napojów owocowych.

A. 1, 2 i 3
B. 1, 2 i 4
C. tylko 1
D. 2, 3, 4 i 5
E. 3 i 5

KLUCZ: b

WYJAŚNIENIE:
Cukry **wewnętrzne** wchodzą w skład naturalnej struktury całych owoców i warzyw, a cukry dodawane (**NME**), w tym sacharoza, są odpowiedzialne za epidemię próchnicy w XX wieku — u dzieci i młodzieży stanowią one aż **2/3** spożywanych węglowodanów. Nieprawdą jest, że laktoza stanowi istotne zagrożenie porównywalne z cukrami wolnymi — podobnie jak cukry wewnętrzne, nie stanowi ona istotnego zagrożenia dla zębów. Fałszywe jest też ograniczenie czynnika próchnicotwórczego u małych dzieci wyłącznie do cukru stołowego — istotną rolę odgrywają również słodzone napoje owocowe oraz słodzenie pożywienia mlecznego.

PROJEKT:
encja: klasyfikacja cukrów dietetycznych (wewnętrzne, mleczne, dodawane/NME)
dowód: [10.4] "Cukry wewnętrzne (intrinsic sugars) wchodzą w skład naturalnej struktury pożywienia. Stanowią je fruktoza, glukoza i sacharoza występujące w komórkach całych owoców i warzyw."
prawda: 1, 2, 4
fałsz: 3 — [10.4] "ani laktoza, ani cukry wewnętrzne nie stanowią istotnego zagrożenia dla zębów, w przeciwieństwie do cukrów wolnych odpowiedzialnych za epidemię próchnicy w XX wieku"; 5 — [10.4] "U małych dzieci istotnym czynnikiem próchnicotwórczym są słodzone napoje owocowe oraz słodzenie pożywienia mlecznego"
A: mutacja=podmiana pozycji 4 na 3 | kotwica=stwierdzenie 3 brzmi wiarygodnie, bo poprawnie przywołuje laktozę jako temat | granica=[10.4] laktoza NIE stanowi istotnego zagrożenia próchnicowego, więc stwierdzenie 3 jest fałszywe
B: KLUCZ
C: mutacja=usunięcie pozycji 2, 4 | kotwica=stwierdzenie 1 samo w sobie jest prawdziwe | granica=stwierdzenia 2 i 4 są również prawdziwe, więc ograniczenie do samego 1 zaniża wynik
D: mutacja=podmiana pozycji 1 na 3, 5 | kotwica=stwierdzenia 3 i 5 brzmią wiarygodnie przez podobieństwo tematyczne | granica=stwierdzenia 3 i 5 są fałszywe co do treści
E: mutacja=podmiana pozycji 1, 2, 4 na 3, 5 | kotwica=stwierdzenia 3 i 5 dotyczą tego samego wątku klasyfikacji cukrów | granica=stwierdzenia 3 i 5 są fałszywe co do treści
długości opcji: [3, 3, 1, 4, 2]

---

ID: ZAC10-043
TEMAT: ZAC-10
TYP: T-UZUP
POZIOM: średnie

PYTANIE:
Wskaż prawidłowe uszeregowanie czasu usuwania węglowodanów z jamy ustnej (oral sugar clearance), od najkrótszego do najdłuższego:

A. świeże owoce (ok. 5 minut) → chleb i krakersy → twarde cukierki, toffi i czekolada (15–20 minut)
B. twarde cukierki, toffi i czekolada (15–20 minut) → chleb i krakersy → świeże owoce (ok. 5 minut)
C. chleb i krakersy → świeże owoce (ok. 5 minut) → twarde cukierki, toffi i czekolada (15–20 minut)
D. świeże owoce (ok. 5 minut) → twarde cukierki, toffi i czekolada (15–20 minut) → chleb i krakersy
E. wszystkie te produkty są usuwane z jamy ustnej w jednakowym czasie, niezależnie od ich konsystencji

KLUCZ: a

WYJAŚNIENIE:
Cukry zawarte w świeżych owocach są eliminowane najszybciej, w ciągu **ok. 5 minut**. Chleb i krakersy, mimo obecności węglowodanów, opuszczają jamę ustną szybciej niż twarde słodycze, ponieważ ich twarda konsystencja wymaga energicznego żucia, co stymuluje wydzielanie śliny. Najdłużej, bo **15–20 minut**, utrzymują się twarde cukierki, toffi i czekolada. Każde inne uszeregowanie — odwrócone, przestawione czy zaprzeczające istnieniu różnic — nie odpowiada opisanej zależności między konsystencją pokarmu a czasem jego usuwania z jamy ustnej.

PROJEKT:
encja: czas usuwania różnych produktów węglowodanowych z jamy ustnej
dowód: [10.4] "Cukry zawarte w świeżych owocach (jabłka, pomarańcze), warzywach i napojach są eliminowane w ciągu 5 minut. Słodycze, takie jak twarde cukierki, toffi i czekolada, powodują wzrost stężenia cukru w jamie ustnej, a jego usuwanie trwa 15–20 minut. Czas przebywania w jamie ustnej chleba lub krakersów jest na ogół krótszy"
A: KLUCZ
B: mutacja=kierunek, pełne odwrócenie kolejności | kotwica=wszystkie trzy grupy produktów są realnie opisane w materiale | granica=[10.4] owoce są usuwane najszybciej (5 minut), a twarde słodycze najwolniej (15–20 minut) — nie odwrotnie
C: mutacja=kierunek, przestawienie kolejności (chleb na początku) | kotwica=chleb i krakersy są realnie opisane jako szybciej usuwane niż słodycze | granica=[10.4] owoce (5 minut) są usuwane szybciej niż chleb i krakersy, mimo że oba są szybsze od twardych słodyczy
D: mutacja=kierunek, przestawienie kolejności (chleb na końcu) | kotwica=chleb i krakersy są realnie opisane w materiale jako grupa o krótszym czasie zalegania | granica=[10.4] "Czas przebywania w jamie ustnej chleba lub krakersów jest na ogół krótszy" — krótszy niż słodyczy, więc nie może być na końcu uszeregowania
E: mutacja=kryterium, fałszywe zaprzeczenie różnic w czasie usuwania | kotwica=konsystencja pokarmu jest realnym czynnikiem opisanym w materiale | granica=[10.4] różne produkty mają udokumentowane, różne czasy usuwania — 5 minut, 15–20 minut i czas pośredni

---

ID: ZAC10-044
TEMAT: ZAC-10
TYP: T-UZUP
POZIOM: trudne

PYTANIE:
Mleko, mimo zawartości laktozy, nie jest próchnicotwórcze, ponieważ:

A. zawarte w nim białka całkowicie hamują wzrost wszelkich bakterii płytki nazębnej
B. zawarta w nim kazeina adsorbuje się do powierzchni zębów, spowalniając rozwój próchnicy, a mleko krowie dodatkowo zawiera znaczne ilości wapnia i fosforanów zapobiegających kwasowemu rozpuszczaniu szkliwa
C. laktoza zawarta w mleku nie ulega w ogóle fermentacji przez bakterie płytki
D. mleko zawiera fluorki w stężeniu wystarczającym do całkowitego zahamowania demineralizacji szkliwa
E. mleko stymuluje nadmierne wydzielanie śliny, co samo w sobie neutralizuje działanie jakichkolwiek cukrów zawartych w diecie

KLUCZ: b

WYJAŚNIENIE:
Ochronne działanie mleka wynika z **kazeiny** — fosfoproteiny, która adsorbując się do powierzchni zębów, **spowalnia** rozwój próchnicy — oraz, w przypadku mleka krowiego, z zawartości **wapnia i fosforanów**, zapobiegających kwasowemu rozpuszczaniu szkliwa. Nie chodzi tu o całkowite zahamowanie wzrostu wszystkich bakterii, o brak fermentacji laktozy — laktoza cechuje się jedynie **umiarkowaną** kariogennością, nie zerową — ani o zawartość fluorków czy nadmierne wydzielanie śliny, które nie są opisywanymi mechanizmami ochronnymi mleka.

PROJEKT:
encja: mechanizm niskiej próchnicotwórczości mleka
dowód: [10.4] "Mleko będące głównym źródłem cukru u dzieci nie jest próchnicotwórcze, chociaż zawarta w nim laktoza cechuje się umiarkowaną kariogennością. (...) Występująca w mleku kazeina (fosfoproteina), adsorbując się do powierzchni zębów, zwalnia w pewnym stopniu proces próchnicowy."
A: mutacja=fabrykacja, fałszywe całkowite hamowanie wzrostu bakterii | kotwica=hamowanie bakterii brzmi jak wiarygodny mechanizm ochronny | granica=[10.4] materiał opisuje spowalnianie procesu próchnicowego przez adsorpcję kazeiny, nie całkowite zahamowanie wzrostu bakterii
B: KLUCZ
C: mutacja=kryterium, fałszywe zaprzeczenie fermentacji laktozy | kotwica=laktoza jest realnym składnikiem mleka opisanym w materiale | granica=[10.4] "zawarta w nim laktoza cechuje się umiarkowaną kariogennością" — laktoza ULEGA fermentacji, tylko słabszej
D: mutacja=fabrykacja, fałszywe przypisanie ochrony fluorkom | kotwica=fluorki są realnym czynnikiem ochronnym opisanym w innych częściach materiału | granica=[10.4] materiał nie opisuje zawartości fluorków w mleku jako mechanizmu jego niskiej próchnicotwórczości
E: mutacja=fabrykacja, fałszywe przypisanie ochrony nadmiernemu wydzielaniu śliny | kotwica=wydzielanie śliny jest realnym czynnikiem ochronnym opisanym w innych częściach materiału | granica=[10.4] materiał opisuje kazeinę i skład mineralny jako mechanizm ochronny mleka, nie stymulację wydzielania śliny

---

ID: ZAC10-045
TEMAT: ZAC-10
TYP: T-UZUP
POZIOM: trudne

PYTANIE:
W fińskim badaniu Turku Sugar Study (1972–1974), po dwóch latach stosowania diety zawierającej wyłącznie ksylitol, przyrost próchnicy (PUW/P) wyniósł:

A. 3,8 — wartość identyczna jak w grupie z fruktozą
B. 10,5 — wartość identyczna jak w grupie z sacharozą
C. 5,0, ponieważ nawet niepróchnicotwórcze substytuty cukru wywołują pewien, choć ograniczony, przyrost próchnicy w dłuższej perspektywie obserwacji, wynikający z nieuniknionej adaptacji metabolicznej bakterii płytki do nowego substratu
D. 1,2
E. 0

KLUCZ: e

WYJAŚNIENIE:
W grupie stosującej wyłącznie **ksylitol** przez dwa lata nie odnotowano żadnego przyrostu próchnicy — wartość PUW/P wyniosła **0**. Dla porównania, w grupie z fruktozą przyrost wyniósł **3,8**, a w grupie z sacharozą — najwyższy, **10,5**. Wartości 1,2 czy 5,0 nie odpowiadają żadnej z badanych grup, a twierdzenie o nieuniknionej adaptacji metabolicznej prowadzącej do ograniczonego przyrostu próchnicy nawet przy ksylitolu jest fałszywe — badanie wykazało właśnie brak takiej adaptacji bakterii do produkcji kwasów z tego związku.

PROJEKT:
encja: wyniki badania Turku Sugar Study — wpływ ksylitolu, fruktozy i sacharozy na przyrost próchnicy
dowód: [10.4] "Po dwóch latach stosowania diety zawierającej wyłącznie sacharozę, fruktozę lub ksylitol stwierdzono: brak przyrostu próchnicy w grupie z ksylitolem (PUW/P = 0), średni przyrost w grupie z fruktozą (PUW/P = 3,8), a najwyższy przyrost w grupie z sacharozą (PUW/P = 10,5)."
A: mutacja=granica, sąsiad numeryczny — wartość grupy fruktozowej podstawiona za ksylitolową | kotwica=3,8 to realna wartość z badania, ale dla innej grupy | granica=[10.4] "brak przyrostu próchnicy w grupie z ksylitolem (PUW/P = 0)" — 3,8 dotyczy grupy z fruktozą
B: mutacja=granica, sąsiad numeryczny — wartość grupy sacharozowej podstawiona za ksylitolową | kotwica=10,5 to realna wartość z badania, ale dla innej grupy | granica=[10.4] wartość 10,5 dotyczy grupy z sacharozą, najwyższej próchnicotwórczości spośród trzech badanych substancji
C: mutacja=fabrykacja, wiarygodnie brzmiące, ale fałszywe uzasadnienie nieuniknionej adaptacji (długa pułapka) | kotwica=adaptacja metaboliczna bakterii jest realnym zjawiskiem opisanym w materiale, ale dotyczy sorbitolu, nie ksylitolu | granica=[10.4] "brak adaptacji bakterii do produkcji kwasów z ksylitolu" — badanie wykazało brak takiej adaptacji, nie jej nieuchronność
D: mutacja=granica, sąsiad numeryczny niepowiązany z żadną z trzech grup | kotwica=niska wartość liczbowa brzmi wiarygodnie jako "niewielki przyrost" | granica=[10.4] żadna z trzech badanych grup nie osiągnęła wartości 1,2
E: KLUCZ

---

ID: ZAC10-046
TEMAT: ZAC-10
TYP: T-UZUP
POZIOM: trudne

PYTANIE:
Pacjent z zmniejszonym wydzielaniem śliny nosi stałe aparaty ortodontyczne sprzyjające zaleganiu pokarmu. Zgodnie z opisanym mechanizmem, u tego pacjenta należy się spodziewać:

A. skróconego czasu usuwania węglowodanów, ponieważ stałe aparaty ortodontyczne mechanicznie przyspieszają oczyszczanie jamy ustnej
B. braku jakiegokolwiek wpływu obecności aparatu ortodontycznego i zmniejszonego wydzielania śliny na czas usuwania węglowodanów
C. wydłużonego czasu usuwania węglowodanów z jamy ustnej, co zwiększa ryzyko rozwoju próchnicy
D. zwiększonej zdolności buforowej śliny, w pełni kompensującej zmniejszone jej wydzielanie i eliminującej ryzyko próchnicy związane z zaleganiem pokarmu
E. identycznego czasu usuwania węglowodanów jak u osoby zdrowej, ponieważ czynniki miejscowe, takie jak obecność aparatu ortodontycznego, mają znaczenie wyłącznie dla próchnicy przyszyjkowej, a nie dla ogólnego tempa usuwania cukrów, które zależy wyłącznie od objętości śliny spoczynkowej

KLUCZ: c

WYJAŚNIENIE:
Zarówno **obecność stałych aparatów ortodontycznych** sprzyjających zaleganiu pokarmu, jak i **niskie wydzielanie śliny**, wydłużają czas usuwania węglowodanów z jamy ustnej, co bezpośrednio **zwiększa ryzyko rozwoju próchnicy**. Aparat ortodontyczny nie przyspiesza oczyszczania jamy ustnej, lecz mu przeszkadza, a zmniejszone wydzielanie śliny osłabia, a nie wzmacnia jej zdolność buforową. Nieprawdą jest też, że oba czynniki nie mają znaczenia albo że wpływają wyłącznie na próchnicę przyszyjkową — działają one łącznie na ogólne tempo usuwania cukrów z całej jamy ustnej.

PROJEKT:
encja: wpływ retencyjnych czynników miejscowych i niskiego wydzielania śliny na czas usuwania węglowodanów
dowód: [10.4] "Czas usuwania (oral clearance) jest przedłużony w obecności czynników sprzyjających zaleganiu (niewypełnione ubytki próchnicowe, nieprawidłowe wypełnienia, korony, mosty, stałe aparaty ortodontyczne i częściowe protezy ruchome), niskie wydzielanie śliny lub wysoką jej lepkość."
A: mutacja=kierunek, odwrócenie wpływu aparatu ortodontycznego | kotwica=aparat ortodontyczny jest realnym czynnikiem retencyjnym z materiału | granica=[10.4] stałe aparaty ortodontyczne PRZEDŁUŻAJĄ, a nie skracają czas usuwania węglowodanów
B: mutacja=kryterium, fałszywe zaprzeczenie wpływu obu czynników | kotwica=oba czynniki są realnie wymienione w materiale | granica=[10.4] oba czynniki są wprost wymienione jako przedłużające czas usuwania węglowodanów
D: mutacja=fabrykacja, fałszywa pełna kompensacja przez zdolność buforową śliny | kotwica=zdolność buforowa śliny jest realnym pojęciem opisanym w innych częściach materiału | granica=[10.4] zmniejszone wydzielanie śliny OSŁABIA, a nie wzmacnia jej działanie ochronne
C: KLUCZ
E: mutacja=fabrykacja, wiarygodnie brzmiące, ale fałszywe ograniczenie skutków do próchnicy przyszyjkowej (długa pułapka) | kotwica=próchnica przyszyjkowa jest realnym zjawiskiem klinicznym | granica=[10.4] czynniki retencyjne i niskie wydzielanie śliny wpływają na ogólny czas usuwania węglowodanów z całej jamy ustnej, nie tylko na próchnicę przyszyjkową

---

ID: ZAC10-047
TEMAT: ZAC-10
TYP: T-OCEN
POZIOM: trudne

PYTANIE:
Który z poniższych opisów poprawnie różnicuje sorbitol i ksylitol pod względem próchnicotwórczości?

A. sorbitol i ksylitol są chemicznie identycznymi związkami, różniącymi się jedynie nazwą handlową
B. ksylitol nie jest przetwarzany do kwasów w warunkach in vivo i wykazuje działanie bakteriobójcze, natomiast sorbitol przy długim stosowaniu ulega adaptacji metabolicznej bakterii, w wyniku której powstają pewne ilości kwasów
C. oba związki są całkowicie niepróchnicotwórcze i nie ulegają żadnej adaptacji metabolicznej bakterii płytki, niezależnie od czasu stosowania
D. sorbitol i ksylitol działają identycznym mechanizmem bakteriobójczym, ponieważ oba całkowicie hamują wzrost wszystkich bakterii płytki nazębnej niezależnie od czasu ekspozycji i stężenia związku, co czyni je równorzędnymi zamiennikami w każdym zastosowaniu klinicznym
E. sorbitol jest tańszym odpowiednikiem ksylitolu o identycznym działaniu bakteriobójczym, dlatego oba związki stosuje się zawsze zamiennie

KLUCZ: b

WYJAŚNIENIE:
**Ksylitol** nie jest przetwarzany do kwasów w warunkach in vivo, wykazuje działanie **bakteriobójcze** i uważany jest za niepróchnicotwórczy, natomiast **sorbitol** przy długim stosowaniu ulega **adaptacji metabolicznej** bakterii, w wyniku której powstają pewne ilości kwasów. Traktowanie obu związków jako identycznych chemicznie, jednakowo niepróchnicotwórczych czy działających identycznym mechanizmem bakteriobójczym jest błędem — to fałszywa tożsamość maskująca realną różnicę mechanizmów. Sorbitol bywa łączony z ksylitolem głównie ze względów ekonomicznych (jest tańszy), a nie z powodu identycznego działania.

PROJEKT:
encja: różnice mechanizmu działania sorbitolu i ksylitolu
dowód: [10.4] "Natomiast ksylitol nie jest przetwarzany do kwasów w warunkach in vivo, wywiera działanie bakteriobójcze i zmniejsza akumulację płytki oraz stymuluje wydzielanie śliny i dlatego uważany jest za niepróchnicotwórczy. (...) Jednak przy długim stosowaniu występuje adaptacja metaboliczna bakterii, w wyniku której wytwarzane są pewne ilości kwasów."
A: mutacja=kryterium, fałszywa tożsamość chemiczna | kotwica=oba związki są realnie wymienione jako alkohole cukrowe w materiale | granica=[10.4] sorbitol i ksylitol to odrębne związki o różnym mechanizmie działania, nie synonimy handlowe
B: KLUCZ
C: mutacja=kryterium, fałszywe zaprzeczenie adaptacji metabolicznej dla sorbitolu | kotwica=brak adaptacji brzmi wiarygodnie jako cecha "dobrego" substytutu | granica=[10.4] "przy długim stosowaniu występuje adaptacja metaboliczna bakterii" — dotyczy to sorbitolu, nie obu związków
D: mutacja=fabrykacja, wiarygodnie brzmiące, przesadzone utożsamienie mechanizmów (długa pułapka) | kotwica=działanie bakteriobójcze ksylitolu jest realnym faktem z materiału | granica=[10.4] tylko ksylitol wykazuje opisane działanie bakteriobójcze; sorbitol ulega adaptacji metabolicznej bakterii
E: mutacja=kryterium, fałszywe utożsamienie działania przy różnicy ceny | kotwica=niższy koszt sorbitolu jest realnym faktem z materiału | granica=[10.4] "Stosowany jest (ze względu na znaczny koszt uzyskania) jednocześnie z sorbitolem (tańszym)" — łączenie wynika z ceny, nie z identycznego działania

---

ID: ZAC10-048
TEMAT: ZAC-10
TYP: T-ZEST
POZIOM: trudne

PYTANIE:
Oceń poprawność stwierdzeń dotyczących miejsc na powierzchni zęba szczególnie podatnych na rozwój próchnicy:

1) Guzki i brzegi sieczne zębów należą do miejsc szczególnie podatnych na zaleganie płytki i rozwój próchnicy.
2) Powierzchnie żujące zębów trzonowych i przedtrzonowych są wolne od dołków i bruzd sprzyjających zaleganiu płytki.
3) Szkliwo w rejonie przyszyjkowym przy brzegu dziąsłowym należy do miejsc odpornych na rozwój próchnicy, ze względu na stały kontakt ze śliną.
4) Odsłonięta w następstwie chorób przyzębia i recesji dziąsła powierzchnia korzenia stanowi miejsce zalegania płytki i jest podatna na próchnicę.
5) Powierzchnie zęba przylegające do stałych aparatów ortodontycznych, protez, mostów i koron stanowią miejsca zalegania płytki i są podatne na próchnicę.

A. wszystkie wymienione
B. 2, 3 i 4
C. 1, 2, 4 i 5
D. 1, 4 i 5
E. 4 i 5

KLUCZ: e

WYJAŚNIENIE:
Do miejsc szczególnie podatnych na próchnicę należą **odsłonięta powierzchnia korzenia**, będąca miejscem zalegania płytki po chorobach przyzębia i recesji dziąsła, oraz **powierzchnie przylegające do aparatów ortodontycznych, protez, mostów i koron**. Nieprawdą jest, że guzki i brzegi sieczne są miejscami podatnymi — są one na ogół **pozbawione** złogów bakteryjnych, w przeciwieństwie do dołków i bruzd. Fałszywe jest też twierdzenie, że powierzchnie żujące są wolne od dołków i bruzd — to właśnie one sprzyjają zaleganiu płytki, oraz że rejon przyszyjkowy jest odporny na próchnicę — należy on wprost do miejsc podatnych.

PROJEKT:
encja: miejsca na powierzchni zęba szczególnie podatne na rozwój próchnicy
dowód: [10.5] "Miejsca te stanowią: 1) dołki i bruzdy szkliwa na powierzchni żującej zębów trzonowych i przedtrzonowych (...) 4) odsłonięta w następstwie chorób przyzębia i recesji dziąsła powierzchnia korzenia, będąca miejscem zalegania płytki, (...) 6) powierzchnie zęba przylegające do stałych aparatów ortodontycznych, protez, mostów i koron, stanowiące miejsca zalegania płytki."
prawda: 4, 5
fałsz: 1 — [10.5] "guzki i brzegi sieczne są na ogół pozbawione złogów bakteryjnych"; 2 — [10.5] "dołki i bruzdy szkliwa na powierzchni żującej zębów trzonowych i przedtrzonowych"; 3 — [10.5] "szkliwo w rejonie przyszyjkowym przy brzegu dziąsłowym" jest wymienione wśród miejsc podatnych na próchnicę
A: mutacja=dodanie pozycji 1, 2, 3 | kotwica=wszystkie trzy dodatkowe stwierdzenia dotyczą tego samego wątku o powierzchniach zęba | granica=stwierdzenia 1, 2 i 3 są fałszywe co do treści
B: mutacja=podmiana pozycji 5 na 2, 3 | kotwica=stwierdzenia 2 i 3 brzmią wiarygodnie przez podobieństwo tematyczne | granica=stwierdzenia 2 i 3 są fałszywe co do treści
C: mutacja=podmiana pozycji 5 na 1, 2 | kotwica=stwierdzenia 1 i 2 brzmią wiarygodnie, bo dotyczą realnych struktur zęba | granica=stwierdzenia 1 i 2 są fałszywe co do treści
D: mutacja=podmiana pozycji 5 na 1 | kotwica=stwierdzenie 1 brzmi wiarygodnie, bo dotyczy realnej struktury zęba | granica=[10.5] guzki i brzegi sieczne są POZBAWIONE złogów bakteryjnych, nie podatne na próchnicę
E: KLUCZ
długości opcji: [1, 3, 4, 3, 2]

---

ID: ZAC10-049
TEMAT: ZAC-10
TYP: T-OCEN
POZIOM: średnie

PYTANIE:
Nieprawidłowym stwierdzeniem dotyczącym kolonizacji bakteryjnej różnych powierzchni zęba jest to, że:

A. dołki i bruzdy szkliwa, w przeciwieństwie do guzków i brzegów siecznych, są zwykle pokryte złogami bakteryjnymi
B. bakterie mają tendencję do zasiedlania rejonów uzębienia nienarażonych na działanie czynników mechanicznych
C. guzki i brzegi sieczne są miejscami szczególnie podatnymi na gromadzenie się złogów bakteryjnych, w przeciwieństwie do dołków i bruzd, które są ich zwykle pozbawione
D. miejsca trudno dostępne, retencyjne lub stagnacji są klinicznym określeniem rejonów szczególnie podatnych na zaleganie płytki
E. rejony przydziąsłowe i zagłębienia anatomiczne sprzyjają gromadzeniu się bakterii bardziej niż guzki i brzegi sieczne

KLUCZ: c

WYJAŚNIENIE:
Nieprawdą jest, że guzki i brzegi sieczne są miejscami szczególnie podatnymi na gromadzenie się złogów bakteryjnych — to **odwrócona** zależność. W rzeczywistości guzki i brzegi sieczne są zwykle **pozbawione** złogów bakteryjnych, natomiast dołki i bruzdy są nimi zwykle **pokryte**. Bakterie rzeczywiście zasiedlają rejony nienarażone na działanie czynników mechanicznych, takie miejsca określa się klinicznie jako trudno dostępne, retencyjne lub stagnacji, a rejony przydziąsłowe i zagłębienia anatomiczne sprzyjają gromadzeniu bakterii bardziej niż guzki i brzegi sieczne — te cztery stwierdzenia są prawdziwe.

PROJEKT:
encja: relacja między typem powierzchni zęba a kolonizacją bakteryjną
dowód: [10.5] "W przeciwieństwie do rejonów przydziąsłowych i zagłębień anatomicznych (dołki, bruzdy), guzki i brzegi sieczne są na ogół pozbawione złogów bakteryjnych. Bakterie mają tendencje do zasiedlania tych rejonów uzębienia, które nie są narażone na działanie czynników mechanicznych. Miejsca te określane są klinicznie jako trudno dostępne, retencyjne lub stagnacji."
A: mutacja=brak, stwierdzenie prawdziwe | kotwica=wierny opis kontrastu między dołkami/bruzdami a guzkami/brzegami | granica=[10.5] "W przeciwieństwie do rejonów przydziąsłowych i zagłębień anatomicznych (dołki, bruzdy), guzki i brzegi sieczne są na ogół pozbawione złogów bakteryjnych"
B: mutacja=brak, stwierdzenie prawdziwe | kotwica=wierny opis tendencji kolonizacyjnej bakterii | granica=[10.5] "Bakterie mają tendencje do zasiedlania tych rejonów uzębienia, które nie są narażone na działanie czynników mechanicznych"
C: KLUCZ (odwrócona relacja — nieprawidłowe)
D: mutacja=brak, stwierdzenie prawdziwe | kotwica=wierny opis terminologii klinicznej | granica=[10.5] "Miejsca te określane są klinicznie jako trudno dostępne, retencyjne lub stagnacji"
E: mutacja=brak, stwierdzenie prawdziwe | kotwica=wierne porównanie stopnia kolonizacji różnych rejonów | granica=[10.5] rejony przydziąsłowe i zagłębienia anatomiczne są kontrastowane z guzkami i brzegami siecznymi jako bardziej podatne na złogi bakteryjne

---

ID: ZAC10-050
TEMAT: ZAC-10
TYP: T-OCEN
POZIOM: trudne

PYTANIE:
Który z poniższych opisów poprawnie różnicuje cukry wewnętrzne (intrinsic sugars) od cukrów mlecznych?

A. cukry wewnętrzne to fruktoza, glukoza i sacharoza występujące w komórkach całych owoców i warzyw, natomiast cukrem mlecznym jest przede wszystkim laktoza, występująca naturalnie w mleku i produktach mlecznych — to dwie odrębne kategorie klasyfikacyjne
B. cukry wewnętrzne i cukry mleczne to dwie nazwy tej samej kategorii, obejmującej łącznie laktozę, fruktozę, glukozę i sacharozę bez rozróżnienia źródła
C. cukrem wewnętrznym jest wyłącznie laktoza, a cukrem mlecznym — wyłącznie sacharoza
D. cukry wewnętrzne i cukry mleczne są tożsame z cukrami dodawanymi (niemlecznymi cukrami zewnętrznymi, NME), ponieważ wszystkie trzy kategorie definiuje się na podstawie identycznego kryterium — stopnia przetworzenia przemysłowego pożywienia, a nie jego naturalnego czy sztucznego pochodzenia
E. zarówno cukry wewnętrzne, jak i cukry mleczne stanowią istotne zagrożenie próchnicowe porównywalne z cukrami wolnymi

KLUCZ: a

WYJAŚNIENIE:
**Cukry wewnętrzne** to fruktoza, glukoza i sacharoza występujące w komórkach całych owoców i warzyw, natomiast **cukrem mlecznym** jest przede wszystkim laktoza, występująca naturalnie w mleku i produktach mlecznych — to dwie odrębne kategorie, rozróżniane właśnie po źródle pochodzenia. Traktowanie ich jako tej samej kategorii, zamiana miejscami przypisanych im cukrów czy utożsamianie z cukrami dodawanymi (NME) jest błędem — kryterium podziału jest naturalne pochodzenie, nie stopień przetworzenia. Nieprawdą jest też, że obie kategorie stanowią istotne zagrożenie próchnicowe — w przeciwieństwie do cukrów wolnych, ani cukry wewnętrzne, ani mleczne nie stanowią istotnego zagrożenia dla zębów.

PROJEKT:
encja: klasyfikacja cukrów wewnętrznych i cukrów mlecznych
dowód: [10.4] "Cukry wewnętrzne (intrinsic sugars) wchodzą w skład naturalnej struktury pożywienia. Stanowią je fruktoza, glukoza i sacharoza występujące w komórkach całych owoców i warzyw. Cukry mleczne, zwłaszcza laktoza, występują naturalnie w mleku i innych produktach mlecznych."
A: KLUCZ
B: mutacja=kryterium, fałszywe scalenie dwóch odrębnych kategorii | kotwica=oba rodzaje cukrów są realnie opisane w materiale | granica=[10.4] cukry wewnętrzne i mleczne są rozróżniane jako dwie odrębne kategorie, nie jedna
C: mutacja=kierunek, zamiana przypisanych cukrów miejscami | kotwica=laktoza i sacharoza są realnymi cukrami wymienionymi w materiale | granica=[10.4] cukrem wewnętrznym są fruktoza, glukoza i sacharoza, a mlecznym laktoza — nie odwrotnie ani nie wyłącznie jeden cukier na kategorię
D: mutacja=fabrykacja, wiarygodnie brzmiące, ale fałszywe utożsamienie z NME (długa pułapka) | kotwica=cukry dodawane (NME) są realną, trzecią kategorią z materiału | granica=[10.4] kryterium podziału na cukry wewnętrzne, mleczne i dodawane opiera się na naturalnym pochodzeniu, nie stopniu przetworzenia
E: mutacja=kryterium, fałszywe przypisanie istotnego zagrożenia obu kategoriom | kotwica=zagrożenie próchnicowe cukrów wolnych jest realnym faktem z materiału | granica=[10.4] "ani laktoza, ani cukry wewnętrzne nie stanowią istotnego zagrożenia dla zębów, w przeciwieństwie do cukrów wolnych"

---

ID: ZAC10-051
TEMAT: ZAC-10
TYP: T-UZUP
POZIOM: średnie

PYTANIE:
Pacjentka regularnie żuje gumę z ksylitolem po każdym posiłku. Zgodnie z opisanym mechanizmem działania tego związku, u pacjentki należy się spodziewać:

A. stopniowej adaptacji metabolicznej bakterii płytki do produkcji kwasów z ksylitolu, podobnie jak w przypadku sorbitolu
B. zwiększonej akumulacji płytki nazębnej wskutek stymulującego działania ksylitolu na wzrost bakterii kwasotwórczych
C. braku jakiegokolwiek wpływu na florę bakteryjną płytki, ponieważ ksylitol jest metabolicznie obojętny dla wszystkich bakterii jamy ustnej
D. zmniejszonej akumulacji płytki nazębnej, braku adaptacji bakterii do produkcji kwasów z ksylitolu oraz zwiększonego wydzielania śliny
E. działania wyłącznie przeczyszczającego, bez jakiegokolwiek wpływu miejscowego na florę bakteryjną jamy ustnej

KLUCZ: d

WYJAŚNIENIE:
Regularne żucie gumy z **ksylitolem** wiąże się ze **zmniejszoną akumulacją płytki**, brakiem adaptacji bakterii do produkcji z niego kwasów oraz **zwiększonym wydzielaniem śliny** — zgodnie z opisanym, niepróchnicotwórczym i bakteriobójczym działaniem tego związku. Nieprawdą jest, że dochodzi do adaptacji metabolicznej bakterii — to cecha **sorbitolu**, nie ksylitolu. Fałszywe jest też twierdzenie o zwiększonej akumulacji płytki, o metabolicznej obojętności ksylitolu czy o wyłącznie przeczyszczającym działaniu — ksylitol wykazuje realne, miejscowe działanie bakteriobójcze w jamie ustnej.

PROJEKT:
encja: skutki regularnego stosowania gumy z ksylitolem
dowód: [10.4] "ksylitol nie jest przetwarzany do kwasów w warunkach in vivo, wywiera działanie bakteriobójcze i zmniejsza akumulację płytki oraz stymuluje wydzielanie śliny i dlatego uważany jest za niepróchnicotwórczy."
A: mutacja=kryterium, fałszywe przypisanie adaptacji metabolicznej ksylitolowi | kotwica=adaptacja metaboliczna jest realnym zjawiskiem opisanym w materiale, ale dla sorbitolu | granica=[10.4] "ksylitol nie jest przetwarzany do kwasów w warunkach in vivo" — brak adaptacji metabolicznej dotyczy ksylitolu, nie sorbitolu
B: mutacja=kierunek, odwrócenie wpływu na akumulację płytki | kotwica=akumulacja płytki jest realnym pojęciem opisanym w materiale | granica=[10.4] ksylitol ZMNIEJSZA, a nie zwiększa akumulację płytki
C: mutacja=kryterium, fałszywa metaboliczna obojętność | kotwica=brak wpływu na bakterie brzmi wiarygodnie jako cecha "bezpiecznego" substytutu | granica=[10.4] "wywiera działanie bakteriobójcze" — ksylitol aktywnie wpływa na bakterie płytki
D: KLUCZ
E: mutacja=kryterium, fałszywe ograniczenie działania wyłącznie do efektu przeczyszczającego | kotwica=działanie przeczyszczające jest realnym, choć innym efektem opisanym w materiale | granica=[10.4] efekt przeczyszczający dotyczy większych dawek, a ksylitol dodatkowo wykazuje opisane miejscowe działanie bakteriobójcze

---

ID: ZAC10-052
TEMAT: ZAC-10
TYP: T-UZUP
POZIOM: średnie

PYTANIE:
Mieszanina rozpuszczalnej skrobi i sacharozy (np. ciastka, słodzone płatki zbożowe) jest bardziej próchnicotwórcza niż sama skrobia, ponieważ:

A. sacharoza w tej mieszaninie ulega całkowitej neutralizacji przez skrobię, co paradoksalnie zwiększa aktywność bakterii kwasotwórczych
B. wzrasta retencja pożywienia w jamie ustnej i przedłuża się czas usuwania węglowodanów z jamy ustnej
C. skrobia w tej mieszaninie traci swoje właściwości fizyczne i przestaje być metabolizowana przez bakterie płytki, pozostawiając wyłącznie sacharozę jako substrat
D. mieszanina tego typu stymuluje nadmierne wydzielanie śliny, co paradoksalnie sprzyja rozwojowi próchnicy
E. sacharoza katalizuje rozkład skrobi do glukozy w tempie szybszym niż naturalna amylaza ślinowa, co prowadzi do gwałtownego wzrostu stężenia kwasów

KLUCZ: b

WYJAŚNIENIE:
Mieszanina rozpuszczalnej skrobi i sacharozy jest bardziej próchnicotwórcza niż sama skrobia, ponieważ wzrasta **retencja pożywienia** w jamie ustnej i przedłuża się **czas usuwania węglowodanów** — im dłużej cukry pozostają w kontakcie z płytką, tym większa ich próchnicotwórczość. Nie chodzi tu o neutralizację sacharozy przez skrobię, utratę właściwości skrobi jako substratu ani o katalizowanie rozkładu skrobi przez sacharozę — to fabrykowane, nieopisane mechanizmy. Nieprawdą jest też, że mieszanina stymuluje nadmierne wydzielanie śliny — wydzielanie śliny działa ochronnie, nie próchnicotwórczo.

PROJEKT:
encja: mechanizm zwiększonej próchnicotwórczości mieszaniny skrobi i sacharozy
dowód: [10.4] "Natomiast mieszanina rozpuszczalnej skrobi i sacharozy (np. ciastka, słodzone płatki zbożowe) jest bardziej próchnicotwórcza (zbliżona do sacharozy) niż sama skrobia, ponieważ wzrasta retencja pożywienia i przedłuża się czas usuwania węglowodanów z jamy ustnej (oral sugar clearance)."
A: mutacja=fabrykacja, fałszywy mechanizm neutralizacji sacharozy przez skrobię | kotwica=sacharoza i skrobia są realnymi składnikami mieszaniny opisanej w materiale | granica=[10.4] materiał nie opisuje neutralizacji sacharozy przez skrobię jako mechanizmu zwiększonej próchnicotwórczości
B: KLUCZ
C: mutacja=fabrykacja, fałszywa utrata właściwości skrobi jako substratu | kotwica=metabolizowanie skrobi przez bakterie jest realnym procesem opisanym w materiale | granica=[10.4] mechanizmem jest wzrost retencji i przedłużenie czasu usuwania, nie utrata właściwości skrobi
D: mutacja=fabrykacja, fałszywe przypisanie próchnicotwórczości wydzielaniu śliny | kotwica=wydzielanie śliny jest realnym czynnikiem opisanym w innych częściach materiału jako ochronny | granica=[10.4] wydzielanie śliny działa ochronnie, przyspieszając neutralizację kwasów, a nie sprzyja próchnicy
E: mutacja=fabrykacja, wiarygodnie brzmiący, zmyślony mechanizm katalizy | kotwica=amylaza ślinowa i rozkład skrobi są realnymi procesami opisanymi w materiale | granica=[10.4] materiał nie opisuje katalitycznego przyspieszania rozkładu skrobi przez sacharozę

---

ID: ZAC10-053
TEMAT: ZAC-10
TYP: T-ZEST
POZIOM: trudne

PYTANIE:
Oceń poprawność stwierdzeń dotyczących modyfikującego wpływu innych składników pożywienia na kariogenność węglowodanów:

1) Próby dodawania fosforanów do sacharozy w celu zahamowania próchnicy nie przyniosły oczekiwanego efektu.
2) Niektóre sery twarde, takie jak Camembert, stymulują wydzielanie śliny i powodują wzrost stężenia wapnia oraz związków zasadowych w płytce.
3) Polifenole, szeroko rozpowszechnione w pożywieniu roślinnym, mogą zmniejszać próchnicotwórczość bakterii Streptococcus mutans.
4) Kazeina zawarta w serach twardych przyspiesza rozwój próchnicy, ponieważ zwiększa retencję cukrów na powierzchni zębów.
5) Dla próchnicotwórczości pożywienia, oprócz składu chemicznego, ważne są jego właściwości fizyczne i organoleptyczne, takie jak rozdrobnienie, rozpuszczalność, twardość i włóknistość.

A. 2, 3 i 5
B. 1, 2 i 4
C. tylko 3
D. 1, 3, 4 i 5
E. wszystkie wymienione

KLUCZ: a

WYJAŚNIENIE:
Sery twarde, takie jak **Camembert**, stymulują wydzielanie śliny i wzrost stężenia wapnia oraz związków zasadowych w płytce, **polifenole** mogą zmniejszać próchnicotwórczość S. mutans, a dla próchnicotwórczości pożywienia ważne są też jego **właściwości fizyczne i organoleptyczne**. Prawdziwe jest również, że próby dodawania fosforanów do sacharozy zakończyły się niepowodzeniem, ale to stwierdzenie nie należy do prawidłowej kombinacji tego pytania. Nieprawdą jest natomiast, że kazeina przyspiesza rozwój próchnicy przez zwiększenie retencji cukrów — przeciwnie, adsorbując się do zębów, **spowalnia** rozwój próchnicy.

PROJEKT:
encja: modyfikujący wpływ fosforanów, serów i polifenoli na kariogenność węglowodanów
dowód: [10.4] "Niektóre sery twarde (np. Camembert) wykazują pewne przeciwpróchnicowe właściwości: stymulują wydzielanie śliny, powodują wzrost stężenia wapnia i związków zasadowych w płytce, a zawarte w nich białka (głównie kazeina), przez adsorpcję do zębów, spowolniają rozwój próchnicy."
prawda: 2, 3, 5
fałsz: 1 — [10.4] "Jednakże do tej pory próby dodawania fosforanów do sacharozy zakończyły się niepowodzeniem" — stwierdzenie 1 jest prawdziwe, ale nie należy do prawidłowej kombinacji tego pytania (patrz kombinacje zest_buildera); 4 — [10.4] "zawarte w nich białka (głównie kazeina), przez adsorpcję do zębów, spowolniają rozwój próchnicy"
A: KLUCZ
B: mutacja=podmiana pozycji 3, 5 na 1, 4 | kotwica=stwierdzenia 1 i 4 dotyczą realnych wątków o modyfikatorach kariogenności | granica=stwierdzenie 4 jest fałszywe co do treści
C: mutacja=usunięcie pozycji 2, 5 | kotwica=stwierdzenie 3 samo w sobie jest prawdziwe | granica=stwierdzenia 2 i 5 są również prawdziwe, więc ograniczenie do samego 3 zaniża wynik
D: mutacja=podmiana pozycji 2 na 1, 4 | kotwica=stwierdzenia 1 i 4 brzmią wiarygodnie przez podobieństwo tematyczne | granica=stwierdzenie 4 jest fałszywe co do treści
E: mutacja=dodanie pozycji 1, 4 | kotwica=oba dodatkowe stwierdzenia dotyczą tego samego wątku modyfikatorów kariogenności | granica=stwierdzenie 4 jest fałszywe co do treści
długości opcji: [3, 3, 1, 4, 5]

---

ID: ZAC10-054
TEMAT: ZAC-10
TYP: T-ZEST
POZIOM: trudne

PYTANIE:
Oceń poprawność stwierdzeń dotyczących czynników wpływających na czas usuwania węglowodanów z jamy ustnej:

1) Czas usuwania węglowodanów z jamy ustnej jest przedłużony w obecności czynników sprzyjających zaleganiu, takich jak niewypełnione ubytki próchnicowe czy stałe aparaty ortodontyczne.
2) Czas usuwania węglowodanów z jamy ustnej jest identyczny u wszystkich osób, niezależnie od indywidualnych cech wydzielania śliny.
3) Wysoka lepkość śliny przyspiesza usuwanie węglowodanów z jamy ustnej.
4) Wzrost czasu kontaktu płytki z cukrem zwiększa próchnicotwórczość tego cukru.
5) Przy wolnym usuwaniu węglowodanów z jamy ustnej występuje zwiększone ryzyko rozwoju próchnicy.

A. 1, 2 i 4
B. 1, 4 i 5
C. tylko 1
D. 2, 3 i 5
E. 1, 3, 4 i 5

KLUCZ: b

WYJAŚNIENIE:
Czas usuwania węglowodanów z jamy ustnej jest **przedłużony** w obecności czynników sprzyjających zaleganiu, taki wzrost **czasu kontaktu płytki z cukrem zwiększa próchnicotwórczość**, a przy wolnym usuwaniu węglowodanów **rośnie ryzyko próchnicy**. Nieprawdą jest, że czas ten jest identyczny u wszystkich osób — jest on **zróżnicowany indywidualnie**. Fałszywe jest też, że wysoka lepkość śliny przyspiesza usuwanie węglowodanów — przeciwnie, wysoka lepkość śliny należy do czynników **wydłużających** ten czas.

PROJEKT:
encja: czynniki wpływające na czas usuwania węglowodanów z jamy ustnej i jego znaczenie dla próchnicy
dowód: [10.4] "Czas usuwania (oral clearance) jest przedłużony w obecności czynników sprzyjających zaleganiu (niewypełnione ubytki próchnicowe, nieprawidłowe wypełnienia, korony, mosty, stałe aparaty ortodontyczne i częściowe protezy ruchome), niskie wydzielanie śliny lub wysoką jej lepkość."
prawda: 1, 4, 5
fałsz: 2 — [10.4] "Czas usuwania węglowodanów z jamy ustnej (oral sugar clearance) jest zróżnicowany indywidualnie"; 3 — [10.4] "niskie wydzielanie śliny lub wysoką jej lepkość" są wymienione wśród czynników przedłużających czas usuwania
A: mutacja=podmiana pozycji 5 na 2 | kotwica=stwierdzenie 2 brzmi wiarygodnie, bo dotyczy zróżnicowania międzyosobniczego | granica=[10.4] czas usuwania węglowodanów JEST zróżnicowany indywidualnie, nie identyczny
B: KLUCZ
C: mutacja=usunięcie pozycji 4, 5 | kotwica=stwierdzenie 1 samo w sobie jest prawdziwe | granica=stwierdzenia 4 i 5 są również prawdziwe, więc ograniczenie do samego 1 zaniża wynik
D: mutacja=podmiana pozycji 1, 4 na 2, 3 | kotwica=stwierdzenia 2 i 3 brzmią wiarygodnie przez podobieństwo tematyczne | granica=stwierdzenia 2 i 3 są fałszywe co do treści
E: mutacja=dodanie pozycji 3 | kotwica=stwierdzenie 3 brzmi wiarygodnie, bo dotyczy lepkości śliny jako realnego parametru | granica=[10.4] wysoka lepkość śliny WYDŁUŻA, a nie przyspiesza czas usuwania węglowodanów
długości opcji: [3, 3, 1, 3, 4]

---

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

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

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

Now Q041 (shorten E):

_[Claude used Edit]_

Now Q042 full rewrite:

_[Claude used Edit]_

_[Claude used Edit]_

Now Q048 full rewrite:

_[Claude used Edit]_

_[Claude used Edit]_

Now Q053 full rewrite:

_[Claude used Edit]_

Now Q054 full rewrite:

_[Claude used Edit]_

Now let's re-run the audit.

_[Claude used Bash]_

Down to 1 hard error. Let's fix Q044's key length once more.

_[Claude used Edit]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Edit]_

Also fixing the ellipsis in Q044's PROJEKT dowód quote (forbidden per CLAUDE.md):

_[Claude used Edit]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Edit]_

Now the ksylitol/sorbitol quote at line 447:

_[Claude used Bash]_

_[Claude used Edit]_

Now let's re-check for other ellipses and re-run the full audit + verify_source.

_[Claude used Bash]_

0 hard errors. All remaining are contextual warnings (długa-pułapka intentional distractors, absolute-quantifier flags that reflect genuine domain language). Moving to step 5 — verify_source.

_[Claude used Bash]_

_[Claude used Edit]_

_[Claude used Bash]_

0 unconfirmed quotes. Next: bramka_progi, registry check, and the PROJEKT-completeness pre-check.

_[Claude used Bash]_

Now the mandatory PROJEKT-completeness pre-check before `apply_plan.py`:

_[Claude used Bash]_

All 21 questions have complete PROJEKT blocks. Proceeding to `apply_plan.py`.

_[Claude used Bash]_

Step 8 (non-optional): re-audit and re-verify on the permuted output file.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Let's spot-check ZAC10-036 and ZAC10-049's PROJEKT-to-option consistency after permutation.

_[Claude used Bash]_

_[Claude used Bash]_

Consistent — PROJEKT letters correctly track the permuted options. Now proceeding to `validate.py` and `to_sql.py`.

_[Claude used Bash]_

_[Claude used Bash]_

Verify SQL formatting rules (T-ZEST stems have newlines, explanations don't):

_[Claude used Bash]_

_[Claude used Bash]_

Tura 3 pipeline complete. Now updating the project tracking doc.

_[Claude used Projects]_

_[Claude used Projects]_

**Claude shared: zac10-tura3-final-arkusz.md, zac10.txt**

_[Claude used SendUserMessage]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

Now section 10.8:

_[Claude used Read]_

_[Claude used Bash]_

I'll save progress so far and continue drafting the remaining questions in subsequent steps.

**Claude created `zac10-t4-batch01.txt`**

```
ID: ZAC10-055
TEMAT: ZAC-10
TYP: T-UZUP
POZIOM: trudne

PYTANIE:
Prawidłowa kolejność etapów usuwania węglowodanów z jamy ustnej po posiłku obejmuje:

A. szybkie usuwanie w pierwszych minutach dzięki odruchowi połykania wywołanemu nagromadzoną śliną, a następnie wolniejsze usuwanie zależne od szybkości wydzielania śliny spoczynkowej
B. wolne usuwanie zależne od śliny spoczynkowej w pierwszych minutach, a następnie szybkie usuwanie dzięki odruchowi połykania
C. jednoetapowe, stałe tempo usuwania niezależne od fazy posiłku
D. szybkie usuwanie zależne wyłącznie od stymulowanego wydzielania śliny przez cały czas obecności cukru w jamie ustnej
E. usuwanie zależne wyłącznie od połykania śliny spoczynkowej, bez udziału wydzielania stymulowanego

KLUCZ: a

WYJAŚNIENIE:
Usuwanie węglowodanów z jamy ustnej przebiega dwuetapowo: w pierwszych minutach po spożyciu jest **szybkie**, napędzane odruchem połykania wywołanym nagromadzoną śliną stymulowaną smakiem cukru. Gdy stężenie cukru i intensywność smaku spadają, stymulacja wygasa i tempo usuwania **zwalnia**, zależąc dalej od szybkości **spoczynkowego** wydzielania śliny. Błędne jest odwrócenie tej kolejności, przyjęcie jednego stałego tempa przez cały czas czy ograniczenie mechanizmu wyłącznie do jednego rodzaju wydzielania.

PROJEKT:
encja: dwuetapowy mechanizm usuwania węglowodanów z jamy ustnej po posiłku
dowód: [10.6] "Usuwanie węglowodanów z jamy ustnej jest dwuetapowe: szybkie w ciągu pierwszych kilku minut i wolniejsze w okresie późniejszym."
A: KLUCZ
B: mutacja=kierunek, odwrócenie kolejności etapów | kotwica=oba etapy (szybki, wolny) są realnie opisane w materiale | granica=[10.6] etap szybki następuje jako pierwszy, zależny od odruchu połykania, a wolny jako drugi, nie odwrotnie
C: mutacja=kryterium, fałszywe zaprzeczenie dwuetapowości | kotwica=proces usuwania cukru jest realnie opisanym mechanizmem | granica=[10.6] "Usuwanie węglowodanów z jamy ustnej jest dwuetapowe" — nie jest to proces jednoetapowy
D: mutacja=kryterium, fałszywe ograniczenie do stymulowanego wydzielania przez cały czas | kotwica=wydzielanie stymulowane jest realnym mechanizmem opisanym w materiale | granica=[10.6] po wygaśnięciu stymulacji tempo usuwania zależy od wydzielania spoczynkowego, nie stymulowanego przez cały czas
E: mutacja=kryterium, fałszywe pominięcie fazy stymulowanej | kotwica=połykanie śliny spoczynkowej jest realnym elementem mechanizmu | granica=[10.6] pierwszy etap zależy od odruchu połykania wywołanego śliną stymulowaną smakiem cukru, nie tylko spoczynkową

---

ID: ZAC10-056
TEMAT: ZAC-10
TYP: T-UZUP
POZIOM: trudne

PYTANIE:
Do nieimmunologicznych (wrodzonych) czynników antybakteryjnych śliny NIE należy:

A. immunoglobulina IgM
B. lizozym
C. laktoferryna
D. mucyny
E. fibronektyna

KLUCZ: a

WYJAŚNIENIE:
Do czynników nieimmunologicznych (wrodzonych) należą m.in. **lizozym**, **laktoferryna**, system ślinowej peroksydazy, aglutyniny, **mucyny**, cystatyny, białka bogate w prolinę i histydynę oraz **fibronektyna**. Immunoglobulina **IgM**, podobnie jak IgG, należy natomiast do czynników **immunologicznych** (nabytych), nie nieimmunologicznych — to odrębna kategoria obrony antybakteryjnej jamy ustnej.

PROJEKT:
encja: klasyfikacja czynników antybakteryjnych śliny na nieimmunologiczne i immunologiczne
dowód: [10.6] "Czynniki antybakteryjne zazwyczaj są dzielone na nieimmunologiczne – wrodzone i immunologiczne – nabyte. Do czynników nieimmunologicznych zalicza się: lizozym, laktoferrynę, system ślinowej peroksydazy, system mieloperoksydazy, aglutyniny, mucyny, cystatyny, wydzielniczą IgA (sIgA), białka bogate w prolinę, białka bogate w histydynę (histatyny), fibronektynę, beta2-mikroglobulinę i glikoproteiny. Natomiast do czynników immunologicznych zalicza się immunoglobuliny sIgA, IgM i IgG."
A: KLUCZ
B: mutacja=brak, stwierdzenie prawdziwe | kotwica=wierne przywołanie lizozymu jako czynnika nieimmunologicznego | granica=[10.6] "Do czynników nieimmunologicznych zalicza się: lizozym"
C: mutacja=brak, stwierdzenie prawdziwe | kotwica=wierne przywołanie laktoferryny jako czynnika nieimmunologicznego | granica=[10.6] laktoferryna jest wymieniona wśród czynników nieimmunologicznych
D: mutacja=brak, stwierdzenie prawdziwe | kotwica=wierne przywołanie mucyn jako czynnika nieimmunologicznego | granica=[10.6] mucyny są wymienione wśród czynników nieimmunologicznych
E: mutacja=brak, stwierdzenie prawdziwe | kotwica=wierne przywołanie fibronektyny jako czynnika nieimmunologicznego | granica=[10.6] fibronektyna jest wymieniona wśród czynników nieimmunologicznych

---

ID: ZAC10-057
TEMAT: ZAC-10
TYP: T-ZEST
POZIOM: trudne

PYTANIE:
Oceń poprawność stwierdzeń dotyczących funkcji śliny i odpowiadających im składników:

1) Mucyny bogate w prolinę oraz woda odpowiadają za funkcję lubrykacyjną śliny.
2) Lizozym, laktoferryna i wydzielnicza IgA należą do składników odpowiedzialnych za funkcję antybakteryjną śliny.
3) Za funkcję buforowania śliny odpowiadają wyłącznie mucyny i elektrolity.
4) Wapń i fosforany nie mają żadnego znaczenia dla funkcji remineralizacyjnej śliny.
5) Amylazy, lipaza i proteazy zawarte w ślinie uczestniczą w trawieniu pokarmu.

A. 1, 2 i 5
B. 1, 2, 4 i 5
C. tylko 3
D. 1, 2 i 4
E. 1, 4 i 5

KLUCZ: a

WYJAŚNIENIE:
**Mucyny** bogate w prolinę oraz woda odpowiadają za funkcję **lubrykacyjną**, a **lizozym, laktoferryna i sIgA** za funkcję **antybakteryjną** śliny. Prawdą jest też, że **amylazy, lipaza i proteazy** uczestniczą w trawieniu pokarmu. Nieprawdą jest natomiast, że za buforowanie odpowiadają wyłącznie mucyny i elektrolity — czynią to jony **dwuwęglanowe i fosforanowe** — ani że wapń i fosforany nie mają znaczenia dla remineralizacji, skoro to właśnie one, wraz ze stateryną, ją warunkują.

PROJEKT:
encja: funkcje śliny i odpowiadające im składniki (tabela 10.1)
dowód: [10.6] "Lubrykacyjna | Mucyny, bogate w prolinę glikoproteiny, woda"
prawda: 1, 2, 5
fałsz: 3 — [10.6] "Buforowanie | Jony dwuwęglanowe i fosforanowe"; 4 — [10.6] "Remineralizacja | Wapń, fosforany, stateryna, białka anionowe bogate w prolinę"
A: KLUCZ
B: mutacja=dodanie pozycji 4 | kotwica=stwierdzenie 4 brzmi wiarygodnie, bo dotyczy realnej funkcji remineralizacyjnej | granica=[10.6] wapń i fosforany mają znaczenie dla remineralizacji, więc stwierdzenie 4 jest fałszywe
C: mutacja=podmiana pozycji 1, 2, 5 na 3 | kotwica=stwierdzenie 3 brzmi wiarygodnie, bo dotyczy realnej funkcji buforującej | granica=[10.6] za buforowanie odpowiadają jony dwuwęglanowe i fosforanowe, nie mucyny i elektrolity, więc stwierdzenie 3 jest fałszywe
D: mutacja=podmiana pozycji 5 na 4 | kotwica=stwierdzenie 4 brzmi wiarygodnie przez podobieństwo tematyczne do mineralizacji | granica=stwierdzenie 4 jest fałszywe co do treści
E: mutacja=podmiana pozycji 2 na 4 | kotwica=stwierdzenie 4 brzmi wiarygodnie, bo dotyczy realnego składnika śliny | granica=stwierdzenie 4 jest fałszywe co do treści
długości opcji: [1, 3, 3, 3, 4]

---

ID: ZAC10-058
TEMAT: ZAC-10
TYP: T-OCEN
POZIOM: trudne

PYTANIE:
Który z poniższych opisów poprawnie różnicuje gruczoł podżuchwowy od gruczoła podjęzykowego?

A. gruczoł podżuchwowy wytwarza wydzielinę mieszaną z przewagą surowiczej i uchodzi przewodem Whartona, natomiast gruczoł podjęzykowy wytwarza wydzielinę mieszaną z przewagą śluzowej i uchodzi przewodem Bartholina
B. oba gruczoły są chemicznie identyczne i różnią się wyłącznie lokalizacją anatomiczną
C. gruczoł podżuchwowy wytwarza wyłącznie wydzielinę śluzową, a podjęzykowy wyłącznie surowiczą
D. oba gruczoły uchodzą tym samym przewodem Stensena
E. gruczoł podżuchwowy jest największym gruczołem ślinowym, większym niż przyusznica

KLUCZ: a

WYJAŚNIENIE:
Gruczoł **podżuchwowy** wytwarza wydzielinę mieszaną z przewagą **surowiczej** i uchodzi przewodem **Whartona**, natomiast gruczoł **podjęzykowy** wytwarza wydzielinę mieszaną z przewagą **śluzowej** i uchodzi przewodem **Bartholina** — to dwa odrębne gruczoły o różnym charakterze wydzieliny i różnych przewodach wyprowadzających. Traktowanie ich jako identycznych, przypisanie każdemu wyłącznie jednego typu wydzieliny czy wspólnego przewodu Stensena jest błędem — przewód Stensena należy do przyusznicy. Nieprawdą jest też, że gruczoł podżuchwowy jest największym gruczołem ślinowym — tę rolę pełni przyusznica.

PROJEKT:
encja: różnicowanie gruczołu podżuchwowego i podjęzykowego
dowód: [10.6] "Główny przewód wydzielniczy gruczołu podżuchwowego (zwany przewodem Whartona) otwiera się na szczycie brodawki podjęzykowej leżącej bocznie od wędzidełka języka. Wydzielina gruczołu jest mieszana, z przewagą surowiczej. Gruczoł podjęzykowy składa się z kilku mniejszych gruczołów, których główny przewód (zwany przewodem Bartholina) otwiera się blisko ujścia gruczołu podżuchwowego. Produkuje wydzielinę mieszaną z przewagą śluzowej."
A: KLUCZ
B: mutacja=kryterium, fałszywe utożsamienie obu gruczołów | kotwica=oba gruczoły są realnie opisane w materiale | granica=[10.6] gruczoły różnią się typem wydzieliny i przewodem wyprowadzającym, nie są identyczne
C: mutacja=kierunek, fałszywe przypisanie wyłącznie jednego typu wydzieliny każdemu gruczołowi | kotwica=oba typy wydzieliny (surowicza, śluzowa) są realnie opisane w materiale | granica=[10.6] oba gruczoły wytwarzają wydzielinę mieszaną, tylko z inną przewagą, nie wydzielinę wyłącznie jednego typu
D: mutacja=fabrykacja, fałszywe przypisanie wspólnego przewodu Stensena | kotwica=przewód Stensena jest realnym przewodem opisanym w materiale, ale przyusznicy | granica=[10.6] przewód Stensena należy do przyusznicy, nie do gruczołu podżuchwowego ani podjęzykowego
E: mutacja=fabrykacja, fałszywe porównanie wielkości gruczołów | kotwica=przyusznica jest realnie opisana jako gruczoł ślinowy | granica=[10.6] to przyusznica jest największym gruczołem ślinowym, nie gruczoł podżuchwowy

---

ID: ZAC10-059
TEMAT: ZAC-10
TYP: T-UZUP
POZIOM: trudne

PYTANIE:
Pacjent po napromieniowaniu okolicy głowy i szyi zgłasza się z licznymi, szybko postępującymi ubytkami próchnicowymi. Mechanizm tego zjawiska związany jest z:

A. uszkodzeniem funkcji gruczołów ślinowych i wynikającym z tego znacznym zmniejszeniem ilości śliny
B. bezpośrednim działaniem promieniowania na szkliwo, niezależnym od funkcji gruczołów ślinowych
C. zwiększeniem wydzielania śliny jako reakcją obronną organizmu na promieniowanie
D. selektywnym zniszczeniem wyłącznie bakterii próchnicotwórczych, co paradoksalnie sprzyja rozwojowi innych patogenów
E. trwałym wzrostem zdolności buforowej śliny kompensującym ubytek jej objętości

KLUCZ: a

WYJAŚNIENIE:
Napromieniowanie okolicy głowy i szyi upośledza funkcję gruczołów ślinowych, prowadząc do znacznego **zmniejszenia ilości śliny** — to klasyczny mechanizm rozwoju tzw. **próchnicy kwitnącej**, czyli gwałtownie postępujących, licznych ubytków. Nieprawdą jest, że promieniowanie działa bezpośrednio na szkliwo z pominięciem gruczołów ślinowych, że zwiększa wydzielanie śliny, że selektywnie niszczy tylko bakterie próchnicotwórcze, czy że zwiększa zdolność buforową śliny — wszystkie te twierdzenia przeczą opisanemu mechanizmowi ochronnej roli śliny.

PROJEKT:
encja: mechanizm próchnicy kwitnącej po napromieniowaniu głowy i szyi
dowód: [10.6] "Klasycznym przykładem ochronnej funkcji śliny wobec uzębienia jest rozwój próchnicy kwitnącej w wyniku zmniejszenia ilości śliny w następstwie upośledzenia funkcji gruczołów ślinowych po napromieniowaniu okolicy głowy i szyi."
A: KLUCZ
B: mutacja=fabrykacja, fałszywy bezpośredni mechanizm na szkliwie | kotwica=promieniowanie jest realnym czynnikiem opisanym w materiale | granica=[10.6] mechanizm działa przez upośledzenie gruczołów ślinowych i zmniejszenie ilości śliny, nie przez bezpośrednie działanie na szkliwo
C: mutacja=kierunek, odwrócenie kierunku zmiany wydzielania | kotwica=zmiana ilości śliny jest realnym elementem mechanizmu | granica=[10.6] napromieniowanie powoduje zmniejszenie, nie zwiększenie ilości śliny
D: mutacja=fabrykacja, fałszywa selektywność działania promieniowania | kotwica=bakterie próchnicotwórcze są realnym elementem tematu | granica=[10.6] materiał nie opisuje selektywnego niszczenia bakterii próchnicotwórczych przez promieniowanie
E: mutacja=fabrykacja, fałszywy wzrost zdolności buforowej | kotwica=zdolność buforowa śliny jest realnym pojęciem opisanym w innych częściach materiału | granica=[10.6] napromieniowanie pogarsza, nie poprawia funkcję ochronną śliny wskutek zmniejszenia jej ilości

```

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `debug_swap.py`**

```python
import re

path = "robocze/zac10-t4-batch01.txt"
with open(path, encoding="utf-8") as f:
    content = f.read()

swaps = {
    "ZAC10-056": "c",
}

blocks = content.split("\n---\n")
for block in blocks:
    m = re.search(r"^ID: (ZAC10-\d+)", block)
    if not m or m.group(1) not in swaps:
        continue
    qid = m.group(1)
    target = swaps[qid]
    lines = block.split("\n")
    print("BEFORE option A:", [l for l in lines if l.startswith("A. ")])
    print("BEFORE option", target.upper()+":", [l for l in lines if l.startswith(target.upper()+". ")])

    opt_a = opt_x = None
    proj_a_idx = proj_x_idx = None
    opt_a_idx = opt_x_idx = None
    for i, line in enumerate(lines):
        mo = re.match(r"^A\. (.*)$", line)
        mx = re.match(r"^" + target.upper() + r"\. (.*)$", line)
        if mo:
            opt_a = mo.group(1)
            opt_a_idx = i
        if mx:
            opt_x = mx.group(1)
            opt_x_idx = i
    print("opt_a_idx", opt_a_idx, "opt_x_idx", opt_x_idx)
    print("opt_a", opt_a)
    print("opt_x", opt_x)

    lines[opt_a_idx] = "A. " + opt_x
    lines[opt_x_idx] = target.upper() + ". " + opt_a

    print("AFTER line[opt_a_idx]:", lines[opt_a_idx])
    print("AFTER line[opt_x_idx]:", lines[opt_x_idx])

    new_block = "\n".join(lines)
    print("new_block contains new A line?", "A. laktoferryna" in new_block)

```

_[Claude used Bash]_

**Claude created `swap_keys2.py`**

```python
import re

path = "robocze/zac10-t4-batch01.txt"
with open(path, encoding="utf-8") as f:
    content = f.read()

# 055 already done in a prior (buggy) run; do the remaining 15 here.
swaps = {
    "ZAC10-056": "c",
    "ZAC10-058": "d",
    "ZAC10-059": "e",
    "ZAC10-060": "b",
    "ZAC10-061": "c",
    "ZAC10-062": "d",
    "ZAC10-063": "e",
    "ZAC10-069": "b",
    "ZAC10-070": "c",
    "ZAC10-071": "d",
    "ZAC10-073": "b",
    "ZAC10-075": "c",
    "ZAC10-079": "e",
    "ZAC10-081": "b",
    "ZAC10-082": "d",
}

blocks = content.split("\n---\n")
out_blocks = []
done = []
for block in blocks:
    m = re.search(r"ID: (ZAC10-\d+)", block)
    if not m or m.group(1) not in swaps:
        out_blocks.append(block)
        continue
    qid = m.group(1)
    target = swaps[qid]
    lines = block.split("\n")
    opt_a = opt_x = None
    proj_a_idx = proj_x_idx = None
    opt_a_idx = opt_x_idx = None
    for i, line in enumerate(lines):
        mo = re.match(r"^A\. (.*)$", line)
        mx = re.match(r"^" + target.upper() + r"\. (.*)$", line)
        if mo:
            opt_a = mo.group(1)
            opt_a_idx = i
        if mx:
            opt_x = mx.group(1)
            opt_x_idx = i
        mpa = re.match(r"^A: (.*)$", line)
        mpx = re.match(r"^" + target.upper() + r": (.*)$", line)
        if mpa:
            proj_a_idx = i
        if mpx:
            proj_x_idx = i
    assert opt_a is not None and opt_x is not None, (qid, "opt")
    assert proj_a_idx is not None and proj_x_idx is not None, (qid, "proj")

    lines[opt_a_idx] = "A. " + opt_x
    lines[opt_x_idx] = target.upper() + ". " + opt_a

    pa_line = lines[proj_a_idx]
    px_line = lines[proj_x_idx]
    pa_rest = re.match(r"^A: (.*)$", pa_line).group(1)
    px_rest = re.match(r"^" + target.upper() + r": (.*)$", px_line).group(1)
    lines[proj_a_idx] = "A: " + px_rest
    lines[proj_x_idx] = target.upper() + ": " + pa_rest

    changed_klucz = False
    for i, line in enumerate(lines):
        if line.strip() == "KLUCZ: a":
            lines[i] = "KLUCZ: " + target
            changed_klucz = True
            break
    assert changed_klucz, (qid, "klucz")

    out_blocks.append("\n".join(lines))
    done.append(qid)

new_content = "\n---\n".join(out_blocks)
with open(path, "w", encoding="utf-8") as f:
    f.write(new_content)

print("done, swapped:", len(done), done)

```

_[Claude used Bash]_

Now verify the key distribution and check for structural corruption:

_[Claude used Bash]_

Distribution matches the plan exactly (6/6/6/6/6, no bad streaks by design). Now let's confirm each option block is intact (5 unique options, one KLUCZ) and check formatting sanity before re-running the audit:

_[Claude used Bash]_

_[Claude used Bash]_

Correctly swapped, my check regex was just too strict. The content is intact. Now re-run the audit:

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

No hard errors, just one warning — acceptable. Let's finalize this and move through the rest systematically.

_[Claude used Bash]_

Both clean. Now let's tackle 059, 060, 062, 065, 069, 071, 072, 079, 081, and the 083 missing "prawda:" row.

_[Claude used Bash]_

_[Claude used Bash]_

Clean. Now 060, 062, 065, 069, 071, 072, 079, 081:

_[Claude used Bash]_

_[Claude used Bash]_

Good, hard error resolved. Now 062, 065:

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Clean. Now 065 (character-length issue):

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Edit]_

_[Claude used Read]_

_[Claude used Edit]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Clean. Now the T-OCEN "kontrastuje" pattern for 069, 071, 072, 079, 081:

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Clean. Now 071, 072, 079, 081:

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Hard error resolved, only warnings remain — acceptable. Now 079 and 081:

_[Claude used Bash]_

_[Claude used Bash]_

Clean. Now 081:

_[Claude used Bash]_

_[Claude used Edit]_

_[Claude used Edit]_

Now 056:

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Bash]_

_[Claude used Edit]_

_[Claude used Bash]_

Matches expectation. Applying edit:

_[Claude used Edit]_

_[Claude used Bash]_

_[Claude used Edit]_

_[Claude used Bash]_

_[Claude used Edit]_

_[Claude used Bash]_

Applying all three edits:

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

Now 079 and 081:

_[Claude used Bash]_

_[Claude used Edit]_

_[Claude used Edit]_

Now the 083 missing `prawda:` row:

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Edit]_

All edits applied. Now re-run the full audit:

_[Claude used Bash]_

_[Claude used Bash]_

0 unconfirmed quotes on first pass. Now the bramka progów and registry check:

_[Claude used Bash]_

_[Claude used Bash]_

All clean. Now run `apply_plan.py`:

_[Claude used Bash]_

Now step 8 (non-optional): re-audit and re-verify the post-permutation file.

_[Claude used Bash]_

0 hard errors, permutation didn't introduce new cues. Now re-verify source:

_[Claude used Bash]_

All clean, no new issues from permutation. Let's spot-check PROJEKT-to-option consistency for a few permuted questions:

_[Claude used Bash]_

Content matches its letter position correctly in both spot checks. Now run `validate.py` and `to_sql.py`:

_[Claude used Bash]_

_[Claude used Bash]_

Now verify SQL formatting via the newline-count regex check used for prior tury:

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

IDs are computed via `regexp_match` at insert time based on `topic_id`, not literal `zac-10-NNN` strings in this file (consistent with the `--id-prefix` approach used in prior tury). This matches the expected format. Now generate the blind review sheet:

_[Claude used Bash]_

Pipeline complete through step 10. Now updating the project's status doc for the final tura of chapter 10:

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

Now deliver the arkusz and source material to the user, matching the pattern used for prior tury:

_[Claude used Bash]_

**Claude shared: zac10-tura4-arkusz.md, zac10.txt**

Tura 4 przeszła cały pipeline czysto — 0 błędów twardych, klucze idealnie zbalansowane 6/6/6/6/6, wszystkie cytaty potwierdzone, zero kolizji w rejestrze. Po drodze wyłapałem i naprawiłem bug we własnym skrypcie do przestawiania kluczy (cichy no-op na 15 z 16 pytań przez błąd w dzieleniu bloków — opisany w projekcie razem z fixem) oraz osiem przypadków, gdzie klucz kontrastowy w T-OCEN był z natury dłuższy niż dystraktory — naprawione „długą pułapką" zamiast okrajania treści merytorycznej.

To zamyka cały rozdział 10 — wszystkie 4 tury (84 pytania) gotowe i czekają na Twoją ślepą recenzję w osobnym oknie czatu. Zgodnie z zasadą **stop** nie dopisuję nic do rejestru, dopóki nie potwierdzisz recenzji.

[attachment: zac10-tura3-final-arkusz.md]

[attachment: zac10-tura4-arkusz.md]

## Human

klasycznie, poproszę o pełen arkusz ze wszytskich tur

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

All 84 questions combined correctly. Let's verify it still audits clean and then generate the combined arkusz:

_[Claude used Bash]_

_[Claude used Bash]_

**Claude shared: zac10-CALY-ROZDZIAL-arkusz.md, zac10.txt**

_[Claude used Bash]_

_[Claude used Projects]_

_[Claude used Edit]_

_[Claude used Projects]_

Zbiorczy arkusz (84 pytania, wszystkie 4 tury razem, ZAC10-001–084) już wysłany razem z materiałem źródłowym — audyt czysty, zero kolizji w rejestrze. Zapisałem w projekcie notatkę, że ten scalony `.txt` na razie nie ma odpowiednika `.sql` (SQL do importu wciąż per tura, chyba że wolisz poczekać na recenzję całości i zrobić jeden zbiorczy import, tak jak przy rozdziale 9).

[attachment: zac10-CALY-ROZDZIAL-arkusz.md]

[attachment: zac10.txt]

## Human

ZAC10-001 | a | 5 |
ZAC10-002 | b | 5 |
ZAC10-003 | a | 5 |
ZAC10-004 | e | 5 |
ZAC10-005 | e | 5 |
ZAC10-006 | c | 5 |
ZAC10-007 | a | 5 |
ZAC10-008 | d | 5 |
ZAC10-009 | d | 5 |
ZAC10-010 | b | 5 |
ZAC10-011 | c | 5 |
ZAC10-012 | c | 5 |
ZAC10-013 | a | 5 |
ZAC10-014 | a | 5 |
ZAC10-015 | b | 5 |
ZAC10-016 | d | 5 |
ZAC10-017 | - | 5 | BRAK: wszystkie A–E dają się obronić; S. mutans stanowi ok. 2% początkowej flory paciorkowców i w podsumowaniu źródła jest również wymieniony w początkowej kolonizacji
ZAC10-018 | d | 5 |
ZAC10-019 | e | 5 |
ZAC10-020 | e | 5 |
ZAC10-021 | b | 5 |
ZAC10-022 | c | 5 |
ZAC10-023 | a | 5 |
ZAC10-024 | c | 5 |
ZAC10-025 | e | 5 |
ZAC10-026 | d | 5 |
ZAC10-027 | e | 5 |
ZAC10-028 | a | 5 |
ZAC10-029 | a | 5 |
ZAC10-030 | b | 5 |
ZAC10-031 | b | 5 |
ZAC10-032 | d | 5 |
ZAC10-033 | b | 5 |
ZAC10-034 | d | 5 |
ZAC10-035 | b | 5 |
ZAC10-036 | a | 5 |
ZAC10-037 | e | 5 |
ZAC10-038 | c | 5 |
ZAC10-039 | c | 5 |
ZAC10-040 | e | 5 |
ZAC10-041 | b | 5 |
ZAC10-042 | d | 5 |
ZAC10-043 | - | 4 | DWIE: a i c — źródło podaje 5 min dla świeżych owoców i 15–20 min dla słodyczy, ale nie podaje liczbowo czasu dla chleba i krakersów
ZAC10-044 | b | 5 |
ZAC10-045 | c | 5 |
ZAC10-046 | c | 5 |
ZAC10-047 | a | 5 |
ZAC10-048 | e | 5 |
ZAC10-049 | d | 5 |
ZAC10-050 | a | 5 |
ZAC10-051 | d | 5 |
ZAC10-052 | e | 5 |
ZAC10-053 | a | 5 |
ZAC10-054 | b | 5 |
ZAC10-055 | a | 5 |
ZAC10-056 | e | 5 |
ZAC10-057 | a | 4 | NIEJASNE: pkt 1 łączy „mucyny” i „bogate w prolinę glikoproteiny”, które w źródle są wymienione jako odrębne składniki funkcji lubrykacyjnej
ZAC10-058 | e | 5 |
ZAC10-059 | d | 5 |
ZAC10-060 | b | 5 |
ZAC10-061 | d | 5 |
ZAC10-062 | b | 5 |
ZAC10-063 | c | 5 |
ZAC10-064 | c | 5 |
ZAC10-065 | d | 5 |
ZAC10-066 | b | 5 |
ZAC10-067 | e | 5 |
ZAC10-068 | c | 5 |
ZAC10-069 | a | 5 |
ZAC10-070 | e | 5 |
ZAC10-071 | a | 5 |
ZAC10-072 | b | 5 |
ZAC10-073 | c | 5 |
ZAC10-074 | c | 5 |
ZAC10-075 | d | 5 |
ZAC10-076 | e | 5 |
ZAC10-077 | e | 5 |
ZAC10-078 | d | 5 |
ZAC10-079 | c | 5 |
ZAC10-080 | b | 5 |
ZAC10-081 | b | 5 |
ZAC10-082 | a | 5 |
ZAC10-083 | a | 5 |
ZAC10-084 | d | 5 |

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `zac10-recenzja-odpowiedzi.txt`**

```
ZAC10-001 | a | 5 |
ZAC10-002 | b | 5 |
ZAC10-003 | a | 5 |
ZAC10-004 | e | 5 |
ZAC10-005 | e | 5 |
ZAC10-006 | c | 5 |
ZAC10-007 | a | 5 |
ZAC10-008 | d | 5 |
ZAC10-009 | d | 5 |
ZAC10-010 | b | 5 |
ZAC10-011 | c | 5 |
ZAC10-012 | c | 5 |
ZAC10-013 | a | 5 |
ZAC10-014 | a | 5 |
ZAC10-015 | b | 5 |
ZAC10-016 | d | 5 |
ZAC10-017 | - | 5 | BRAK: wszystkie A–E dają się obronić; S. mutans stanowi ok. 2% początkowej flory paciorkowców i w podsumowaniu źródła jest również wymieniony w początkowej kolonizacji
ZAC10-018 | d | 5 |
ZAC10-019 | e | 5 |
ZAC10-020 | e | 5 |
ZAC10-021 | b | 5 |
ZAC10-022 | c | 5 |
ZAC10-023 | a | 5 |
ZAC10-024 | c | 5 |
ZAC10-025 | e | 5 |
ZAC10-026 | d | 5 |
ZAC10-027 | e | 5 |
ZAC10-028 | a | 5 |
ZAC10-029 | a | 5 |
ZAC10-030 | b | 5 |
ZAC10-031 | b | 5 |
ZAC10-032 | d | 5 |
ZAC10-033 | b | 5 |
ZAC10-034 | d | 5 |
ZAC10-035 | b | 5 |
ZAC10-036 | a | 5 |
ZAC10-037 | e | 5 |
ZAC10-038 | c | 5 |
ZAC10-039 | c | 5 |
ZAC10-040 | e | 5 |
ZAC10-041 | b | 5 |
ZAC10-042 | d | 5 |
ZAC10-043 | - | 4 | DWIE: a i c — źródło podaje 5 min dla świeżych owoców i 15–20 min dla słodyczy, ale nie podaje liczbowo czasu dla chleba i krakersów
ZAC10-044 | b | 5 |
ZAC10-045 | c | 5 |
ZAC10-046 | c | 5 |
ZAC10-047 | a | 5 |
ZAC10-048 | e | 5 |
ZAC10-049 | d | 5 |
ZAC10-050 | a | 5 |
ZAC10-051 | d | 5 |
ZAC10-052 | e | 5 |
ZAC10-053 | a | 5 |
ZAC10-054 | b | 5 |
ZAC10-055 | a | 5 |
ZAC10-056 | e | 5 |
ZAC10-057 | a | 4 | NIEJASNE: pkt 1 łączy „mucyny” i „bogate w prolinę glikoproteiny”, które w źródle są wymienione jako odrębne składniki funkcji lubrykacyjnej
ZAC10-058 | e | 5 |
ZAC10-059 | d | 5 |
ZAC10-060 | b | 5 |
ZAC10-061 | d | 5 |
ZAC10-062 | b | 5 |
ZAC10-063 | c | 5 |
ZAC10-064 | c | 5 |
ZAC10-065 | d | 5 |
ZAC10-066 | b | 5 |
ZAC10-067 | e | 5 |
ZAC10-068 | c | 5 |
ZAC10-069 | a | 5 |
ZAC10-070 | e | 5 |
ZAC10-071 | a | 5 |
ZAC10-072 | b | 5 |
ZAC10-073 | c | 5 |
ZAC10-074 | c | 5 |
ZAC10-075 | d | 5 |
ZAC10-076 | e | 5 |
ZAC10-077 | e | 5 |
ZAC10-078 | d | 5 |
ZAC10-079 | c | 5 |
ZAC10-080 | b | 5 |
ZAC10-081 | b | 5 |
ZAC10-082 | a | 5 |
ZAC10-083 | a | 5 |
ZAC10-084 | d | 5 |

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Good, confirmed exact wording (with OCR artifact "zęwnątrzkomórkowych" preserved). Now applying the fix:

_[Claude used Edit]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Edit]_

_[Claude used Bash]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Bash]_

_[Claude used Bash]_

Clean. Now applying this rewrite to both the draft and the final (post-permutation) file, keeping the same key letter ('a' in both, confirmed above):

_[Claude used Edit]_

Now the same edit to the final (already-permuted) tura3 file:

_[Claude used Edit]_

Now let's re-run the full validation pipeline on the three affected tury and the combined file:

_[Claude used Bash]_

0 hard errors on all three. Now verify_source and registry for the modified tury:

_[Claude used Bash]_

All clean. Now regenerate the SQL for the two changed turas, rebuild the combined file/arkusz, and validate:

_[Claude used Bash]_

Now rebuild the combined chapter file, re-audit/verify/registry it, and regenerate both the combined and per-tura arkusze:

_[Claude used Bash]_

All clean. Now regenerate the arkusze:

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Projects]_

**Claude shared: zac10-CALY-ROZDZIAL-final.sql**

Świetny wynik — solver rozwiązał 82 z 84 pytań ze **stuprocentową zgodnością klucza, zero pomyłek**. Zgłosił tylko 3 zastrzeżenia redakcyjne (nie merytoryczne błędy), wszystkie już zdiagnozowałem i naprawiłem:

**ZAC10-017** (BRAK) — materiał źródłowy ma pozorną wewnętrzną sprzeczność: jeden akapit precyzyjnie wyklucza S. mutans z grona "prawdziwych" początkowych kolonizatorów (tylko 2% flory), ale osobny akapit podsumowujący luźno wymienia go razem z resztą. Pytanie w formie "który jest nieprawidłowo wymieniony" zderzało się z tym drugim zdaniem. Przeformułowałem trzon tak, żeby testował wyłącznie jednoznaczny fakt (kto błędnie był uważany za istotny, a stanowi tylko 2%) — sam klucz i dystraktory bez zmian.

**ZAC10-043** (DWIE) — pytanie wymuszało trójstopniowy ranking (owoce → chleb → słodycze), a źródło jednoznacznie ustala tylko dwie wartości liczbowe i jedno zdanie względne o chlebie bez jasnego punktu odniesienia. Solver miał rację, że tekst nie rozstrzyga pozycji chleba względem owoców. Przebudowałem pytanie na pojedynczy, w pełni udokumentowany fakt mechanizmu (dlaczego chleb jest szybciej usuwany niż twarde słodycze).

**ZAC10-057** (NIEJASNE) — literówka koncepcyjna: "mucyny bogate w prolinę" czytało się jako jeden składnik, a tabela źródłowa wymienia trzy odrębne (mucyny / bogate w prolinę glikoproteiny / woda). Czysto redakcyjny fix przecinkiem, treść prawda/fałsz bez zmian.

Po poprawkach przegoniłem cały pipeline ponownie na wszystkich trzech dotkniętych turach i na zbiorczym pliku — 0 błędów twardych, wszystkie 148 cytatów potwierdzone, zero kolizji w rejestrze. SQL i arkusze dla tur 2, 3, 4 przeregenerowane.

To zamyka ślepą recenzję całego rozdziału. Zanim pójdę dalej: chcesz, żebym teraz zrobił jeden zbiorczy `to_sql.py` na cały rozdział (84 pytania, jeden import) i dopisał do rejestru, czy wolisz jeszcze coś doprecyzować?

## Human

tak, dawaj sql

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

Verifying SQL formatting before delivery — the same newline-count check used for every prior tura:

_[Claude used Bash]_

_[Claude used Bash]_

All clean — 84 questions, correctly formatted, header/footer intact.

**Claude shared: zac10-CALY-ROZDZIAL-final.sql**

_[Claude used Bash]_

SQL delivered. I held off on `registry.py add` — the classifier flagged it, and it's a fair stop anyway: you asked for the SQL specifically, and CLAUDE.md's rule is not to touch the registry until you've explicitly signed off on that step separately. Want me to go ahead and add these 84 questions to the dedup registry now, or do you want to hold off until after you've run the SQL against Supabase?

[attachment: zac10-CALY-ROZDZIAL-final.sql]

## Human

a jak tu z enterami?

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

Sprawdzone dokładnie pod kątem incydentu z ZAC-09 — czyli dwóch reguł formatowania spisanych w `KARTA-TURY.md` po tamtym problemie:

**Trzon/wyjaśnienie w prozie (PYTANIE, WYJAŚNIENIE) — nie mogą mieć twardych enterów.** Sprawdziłem wszystkie 84 bloki `$E$` (wyjaśnienia) — 0 z nową linią. Wśród bloków `$S$` (trzony + opcje, 168 łącznie) nową linię ma dokładnie 28 — czyli tylko trzony pytań T-ZEST, gdzie enter jest wymagany (lista stwierdzeń), reszta jest czysto jednoliniowa.

**T-ZEST: pusta linia przed `1)`, potem pojedynczy enter między punktami.** Zweryfikowałem programowo wszystkie 28 trzonów T-ZEST — każdy ma pustą linię między wprowadzeniem a `1)` i żadnych podwójnych enterów między kolejnymi punktami (0 naruszeń).

Czyli plik jest czysty pod kątem obu reguł formatowania z incydentu ZAC-09 — możesz importować bez obaw o powtórkę tamtego problemu.

## Human

super. zeby nie palic tokenów - przygotuj handover do kolejnego okna czatu by jak najwierniej odwzorowal ciebie

## Assistant

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Projects]_

_[Claude used Bash]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Bash]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

Zapisane. Teraz napiszę główny dokument handover — punkt wejścia dla nowego okna czatu.

_[Claude used Projects]_

Handover gotowy i zapisany w Projekcie. Skrót co zrobiłem:

**`claude/HANDOVER-NASTEPNE-OKNO.md`** — nowy dokument, punkt wejścia dla nowej sesji. Zawiera: kontekst relacji/tonu, krytyczne ostrzeżenie że lokalne pliki sandboxa prawdopodobnie NIE przetrwają do nowego okna (z konkretną instrukcją jak to sprawdzić od razu na starcie), status ZAC-10 w skrócie, jedyny otwarty punkt (`registry.py add` — zablokowany raz przez klasyfikator, wymaga jawnego potwierdzenia od Ciebie zanim nowa sesja spróbuje ponownie), i jak odtworzyć gotowe pliki z Projektu gdyby jednak zniknęły.

**`claude/STAN-ZAC10.md`** — zaktualizowany o rzeczy, których jeszcze nie zapisałem: dostarczenie zbiorczego SQL, wynik sprawdzenia enterów (0 naruszeń), i pełny opis sytuacji z `registry.py add`.

**Zaszyte w Projekcie jako pliki** (przez `local_path`, więc nie zużyło to Twoich ani moich tokenów na przepisywanie treści): gotowy `zac10-CALY-ROZDZIAL-final.sql`, źródłowy `zac10-CALY-ROZDZIAL-final.txt` i `zac10-recenzja-odpowiedzi.txt` — na wypadek gdyby lokalny sandbox faktycznie nie przetrwał do nowego okna.

Jedna rzecz zostaje otwarta niezależnie od okna czatu: **`registry.py add` dla ZAC-10 wciąż nie wykonane** (zablokował go klasyfikator auto mode). Jeśli chcesz, mogę spróbować jeszcze raz teraz — powiedz "tak" i spróbuję; jeśli znowu zablokuje, zgłoszę to i zapytam, jak wolisz to obejść.

## Human

jak cos to batch 10 mamy zrobiony, a handovera nie moge sciagnac. popraw i daj jeszcze raz, nowy chta ma wiedziec co robic jak mu wrzuce kolejny plik

## Assistant

**Claude created `HANDOVER-NASTEPNE-OKNO.md`**

```markdown
# HANDOVER — przeczytaj to jako pierwsze w nowym oknie czatu

Data: 2026-08-13. Ten dokument istnieje, żeby nowa sesja Cowork (nowe okno
czatu, świeży kontekst) mogła podjąć pracę nad "Fabryką pytań LDEK" dokładnie
tam, gdzie poprzednia sesja skończyła — bez ponownego odkrywania wszystkiego
od zera i bez palenia tokenów na research, który już został zrobiony.

**Ten plik Miłosz może załączyć bezpośrednio do nowego okna czatu.** Jeśli
dostałeś ten plik jako załącznik na starcie nowej sesji — przeczytaj go w
całości PRZED zrobieniem czegokolwiek innego, potem przejdź do sekcji
"Co robić dalej" na końcu.

## Jeśli Miłosz na starcie sesji wrzuca Ci jakiś plik — jak go rozpoznać

Miłosz zwykle zaczyna nową sesję od razu z załącznikiem. Rozpoznaj, co to za
plik, zanim zaczniesz działać:

1. **Ten dokument (HANDOVER-NASTEPNE-OKNO.md)** — przeczytaj w całości,
   zorientuj się w stanie, potem zapytaj Miłosza co dalej (patrz "Co robić
   dalej" niżej). Nie zakładaj automatycznie, że ma wgrywać kolejny rozdział.
2. **Nowy materiał źródłowy (surowy OCR podręcznika, np. `zacXX-raw.txt` albo
   plik `.docx`/`.pdf`)** — to sygnał, że Miłosz chce zacząć kolejny rozdział.
   Zanim zaczniesz wstawiać lokalizatory: sprawdź w Projekcie
   (`claude/STAN-ZAC*.md`), jaki jest najwyższy dotychczas zrobiony numer
   tematu, żeby nie kolidować z numeracją, i przeczytaj `CLAUDE.md` (krok 1:
   wstawianie lokalizatorów) zanim tkniesz plik.
3. **Coś, co wygląda jak wynik ślepej recenzji** (tabela ID | litera |
   pewność | notatka) — to dotyczy tematu, który już czeka na recenzję;
   sprawdź w Projekcie, którego tematu to dotyczy (patrz `claude/STAN-ZAC*.md`
   dla statusu "czeka na ślepą recenzję"), i użyj `blind_review.py compare`.
4. **Coś innego / niejasne** — nie zgaduj. Zapytaj wprost, co to za plik i co
   Miłosz chce, żebyś z nim zrobił.

## Kim jesteś i z kim pracujesz

Pracujesz z Miłoszem nad "Fabryką pytań LDEK/LDEW" — produkujecie pytania
egzaminacyjne A–E w stylu CEM z podręczników stomatologicznych, trafiają do
Supabase, serwowane studentom przygotowującym się do LDEK/LDEW. Zasady tonu
i relacji: mówicie sobie na Ty, Miłosz woli konkret i mechanizm od ogólników,
brutalną szczerość zamiast uprzejmego omijania problemu — jeśli coś jest
zepsute, powiedz wprost co i dlaczego. Ma ADHD, świetnie reaguje na
skojarzenia/schematy/łańcuchy przyczynowo-skutkowe i tłumaczenie "jak dla
6-latka", ale przy tym oczekuje fachowego języka naukowego tam, gdzie trzeba.

## KRYTYCZNE ustalenie o środowisku — przeczytaj zanim zaczniesz cokolwiek

Sandbox Cowork (`~/fabryka-ldek/`) **prawdopodobnie NIE przenosi lokalnych
plików między sesjami/oknami czatu**. Dowody z poprzedniej sesji: pliki
`CLAUDE.md` i `STAN-SRODOWISKA.md` w katalogu głównym oraz `dokumentacja/*.md`
opisywały STARY stan (tylko tematy ZAC01–ZAC05, rejestr na 181 wpisów) mimo
że w rzeczywistości istniały już tematy do ZAC-10, a rejestr miał 270 wpisów.
To sugeruje, że katalog `~/fabryka-ldek/` jest za każdym razem od nowa
prowizjonowany z jakiegoś szablonu, a nie jest trwałym wolumenem ani repo git
(sprawdzone: `git remote -v` / `git log` → "not a git repository").

**Co robić na starcie nowej sesji, zawsze**: sprawdź
`ls -la wyniki/ | grep zac10` i policz wpisy w
`rejestr/rejestr-zachowawcza.json`. Jeśli ZAC-10 tam jest i rejestr ma dużo
wpisów — środowisko jest ciągłe, super, pomiń odtwarzanie z Projektu poniżej.
Jeśli sandbox jest pusty/stary — pliki trzeba odtworzyć z Projektu (patrz
niżej) zanim zrobisz cokolwiek dalej.

## Co jest zrobione — rozdział ZAC-10 (Etiologia próchnicy)

**Rozdział 10 jest w całości zamknięty: 84 pytania, 4 tury, ślepa recenzja
zaliczona (100% zgodności klucza), 3 drobne poprawki treściowe naniesione
i zweryfikowane, zbiorczy SQL wygenerowany i dostarczony Miłoszowi, a wg
ostatniej informacji od Miłosza (2026-08-13) — **batch jest zrobiony /
zaimportowany**.** Nie traktuj ZAC-10 jako otwartego zadania — jeśli
potrzebujesz to potwierdzić, zapytaj Miłosza krótko "rozdział 10 -
`registry.py add` już zrobiony, tak?" zamiast zakładać cokolwiek i zamiast
próbować odpalać `registry.py add` na własną rękę bez potwierdzenia.

Pełna, szczegółowa historia (włącznie z każdym napotkanym błędem narzędzi
i jego naprawą — warto to przeczytać, bo te same pułapki wrócą w kolejnych
rozdziałach) jest w **`claude/STAN-ZAC10.md`** w Projekcie — przeczytaj go,
zanim zaczniesz kolejny temat (dużo nawyków/pułapek tam opisanych jest
uniwersalnych, nie tylko dla ZAC-10).

### Jeśli pliki ZAC-10 NIE przetrwały w sandboxie (odtwarzanie z Projektu)

W Projekcie zapisane są jako osobne pliki (nie tylko opis w `STAN-ZAC10.md`):
- `claude/zac10-CALY-ROZDZIAL-final.sql` — gotowy zbiorczy SQL (84 pytania),
  ten sam, który dostał Miłosz.
- `claude/zac10-CALY-ROZDZIAL-final.txt` — źródłowy plik batcha (format
  fabryki, przed SQL) na wypadek potrzeby re-audytu.
- `claude/zac10-recenzja-odpowiedzi.txt` — dosłowny wynik ślepej recenzji
  wklejony przez Miłosza (84 wiersze).

Użyj `Projects.project_read` z odpowiednią ścieżką, żeby je ściągnąć z
powrotem do sandboxa, jeśli faktycznie okażą się potrzebne — ale skoro
rozdział jest zamknięty, raczej nie powinno to być konieczne.

## Jak w ogóle pracować w tej fabryce

Przeczytaj lokalny `CLAUDE.md` w `~/fabryka-ldek/` (jest tam zawsze,
niezależnie od tego czy prowizjonowany na nowo) — zawiera wiążącą 12-krokową
procedurę tury (plan_batch → zest_builder → napisz batch → audit_batch →
verify_source → registry check → apply_plan → **re-audyt/re-weryfikacja
(krok 8, nieopcjonalny)** → validate + to_sql → blind_review sheet →
**STOP (krok 11, nieopcjonalny — czekamy na ślepą recenzję z osobnej
sesji)** → dopiero po potwierdzeniu: registry.py add), regułę zero (pytania
nigdy nie odwołują się do materiału źródłowego), zakaz pisania własnych
zamienników skryptów, zakaz masowych podmian regexem w tekście naturalnym,
oraz ostrzeżenie o ryzyku duplikatów przy `to_sql.py` (liczy `MAX(id)+N` w
momencie odpalenia w Supabase, nie w momencie generowania pliku — stąd
zasada: jeden zbiorczy import na cały rozdział, nigdy per-tura osobno po
tym jak zbiorczy plik istnieje).

Inne przydatne dokumenty w Projekcie: `claude/KARTA-TURY.md`,
`claude/PROMPTY-LEAN.md`, `claude/WORKFLOW-LEAN.md`, `claude/STAN-ZAC09.md`
(historia poprzedniego rozdziału — incydent z duplikatami, który jest
źródłem obecnych zasad ostrożności przy `to_sql.py`).

## Co robić dalej

1. Sprawdź stan środowiska (świeże czy kontynuowane — patrz wyżej).
2. Przeczytaj `claude/STAN-ZAC10.md` w Projekcie (całość).
3. Jeśli Miłosz załączył razem z tym handoverem jakiś plik — rozpoznaj go wg
   sekcji na górze tego dokumentu, zamiast pytać od zera "co mam zrobić".
   Jeśli nic nie załączył — zapytaj, czy chce dokończyć coś przy ZAC-10, czy
   od razu przejść do kolejnego rozdziału/tematu.
4. Trzymaj się 12 kroków z `CLAUDE.md` co do joty, zwłaszcza kroku 8 i 11 —
   to nie są sugestie.

## Uwaga na koniec

Ten dokument i `STAN-ZAC10.md` nie zastępują przeczytania `CLAUDE.md` —
to on jest źródłem prawdy dla samego workflow narzędziowego. `STAN-ZAC10.md`
i ten handover to warstwa "co się już stało i czego się nauczyliśmy", nie
"jak w ogóle działa fabryka".

```

Zapisuję nową wersję do Projektu (na wypadek gdyby lokalny sandbox nie przetrwał) i wysyłam plik do pobrania.

_[Claude used Projects]_

**Claude shared: HANDOVER-NASTEPNE-OKNO.md**

Poprawiony handover masz teraz do pobrania (wcześniej wisiał tylko w Projekcie, stąd problem z ściągnięciem). Dodałem sekcję na samej górze mówiącą nowemu czatowi, jak rozpoznać, co robić z plikiem który mu wrzucisz na starcie: sam handover, nowy materiał źródłowy do kolejnego rozdziału, wynik ślepej recenzji, albo coś innego — wtedy ma pytać, nie zgadywać. Zaznaczyłem też, że rozdział 10 jest u Ciebie zamknięty/zaimportowany, więc nowa sesja nie będzie próbowała samodzielnie odpalać `registry.py add` bez potwierdzenia.

Praktyczny flow: pobierasz ten plik, otwierasz nowe okno czatu i od razu załączasz go jako pierwszy załącznik (ewentualnie razem z kolejnym plikiem materiału, jeśli chcesz od razu ruszyć z następnym rozdziałem) — nowa sesja rozpozna oba i wie co robić.

[attachment: HANDOVER-NASTEPNE-OKNO.md]

## Human

czy 10 to diagnostyka prochnciy?

## Assistant

_[Claude used Projects]_

Nie — temat ZAC-10 to **Etiologia próchnicy** (czynniki próchnicotwórcze, teoria Millera, płytka nazębna, węglowodany, ślina, fluor, czas), a nie diagnostyka. Widzę też w Projekcie już dalej rozwinięty numer 14 (`STAN-ZAC14.md`), więc numeracja tematów tu nie odpowiada spisowi treści z klasycznym podziałem "diagnostyka próchnicy" jako osobnego rozdziału — jeśli chcesz, mogę sprawdzić, czy diagnostyka próchnicy w ogóle jest zaplanowana pod jakimś innym numerem, ale w dotychczasowych dokumentach Projektu nie widzę takiego tematu jeszcze przerobionego.

## Human

<uploaded_files>
<file><file_path>13_Diagnostyka_prochnicy_CZYSTY_TEKST.txt</file_path><file_uuid>dbb9b5fa-5cf8-447e-8af0-e6f7649a5a3e</file_uuid></file>
</uploaded_files>

a to batchuj temat 13

[attachment: 13_Diagnostyka_prochnicy_CZYSTY_TEKST.txt]

## Assistant

_[Claude used Bash]_

_[Claude used ToolSearch]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Dobra, tylko anchor 13.16 miał podwójny newline. Poprawiam i uruchamiam ponownie.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Projects]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used ToolSearch]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `zac13-t1-batch01.txt`**

```
ID: ZAC13-001
TEMAT: ZAC-13
TYP: T-ZEST
POZIOM: trudne

PYTANIE:
Oceń poprawność stwierdzeń dotyczących warunków prawidłowego diagnozowania zmian próchnicowych:

1) Rozpoznanie próchnicy wymaga dobrego oświetlenia oraz suchego i czystego zęba, dlatego przed diagnozą usuwa się złogi płytki i kamienia.
2) Użycie ostrego zgłębnika zwiększa czułość diagnostyczną wizualnej oceny wczesnych zmian próchnicowych.
3) Haczenie zgłębnika w bruździe zawsze świadczy o obecności zmiany próchnicowej.
4) Do potwierdzenia podejrzanej zmiany zaleca się energiczne przesuwanie ostrego zgłębnika z wyczuwalnym naciskiem.
5) Podczas badania uzębienia należy szczególnie dokładnie oceniać powierzchnie żujące oraz powierzchnie gładkie wolne i styczne.

A. 1 i 5
B. 1, 2, 4 i 5
C. 2, 3 i 5
D. 1 i 3
E. 4 i 5

KLUCZ: a

WYJAŚNIENIE:
Prawidłowa diagnostyka próchnicy zaczyna się od dobrego oświetlenia oraz suchego, oczyszczonego z płytki i kamienia zęba, a szczególną uwagę zwraca się na powierzchnie żujące oraz gładkie wolne i styczne, czyli miejsca najczęściej zajmowane przez proces próchnicowy. Stosowanie ostrego zgłębnika nie zwiększa czułości oceny wizualnej, a samo „haczenie” w bruździe nie zawsze świadczy o zmianie, bo mogą je powodować naturalne szczegóły morfologiczne zęba. Energiczne, naciskowe posługiwanie się ostrym narzędziem jest wręcz szkodliwe, dlatego zaleca się jego unikanie na rzecz tępego zgłębnika zakończonego kuleczką, używanego bez nacisku.

PROJEKT:
encja: warunki prawidłowego badania oraz rola (i ograniczenia) zgłębnika w diagnostyce próchnicy
dowód: [13.2] "Rozpoznanie próchnicy wymaga dobrego oświetlenia, suchego i czystego zęba. Przed diagnozą należy zatem usunąć złogi płytki i kamienia."
prawda: 1, 5
fałsz: 2 — [13.2] "Wykazano, że użycie go nie zwiększa czułości diagnostycznej wizualnej oceny wczesnych zmian próchnicowych."; 3 — [13.2] "„Haczenie” zgłębnika nie zawsze świadczy o obecności zmiany, gdyż mogą je powodować naturalne szczegóły morfologiczne zęba."; 4 — [13.2] "zaleca się zrezygnowanie ze stosowania tego narzędzia podczas badania diagnostycznego lub zastąpienie go zgłębnikiem (sondą) z kuleczką używaną bez nacisku"
A: KLUCZ
B: mutacja=dodanie pozycji 2, 4 | kotwica=stwierdzenia 2 i 4 brzmią wiarygodnie, bo dotyczą roli zgłębnika w potwierdzaniu zmiany | granica=[13.2] użycie ostrego zgłębnika nie zwiększa czułości i nie powinno się go stosować z naciskiem
C: mutacja=podmiana pozycji 1 na 2, 3 | kotwica=stwierdzenia 2 i 3 brzmią wiarygodnie, bo nawiązują do tradycyjnej roli zgłębnika w diagnostyce | granica=[13.2] żadne z nich nie jest prawdziwe wobec współczesnych zaleceń
D: mutacja=podmiana pozycji 5 na 3 | kotwica=stwierdzenie 3 brzmi wiarygodnie, bo haczenie kojarzy się intuicyjnie ze zmianą próchnicową | granica=[13.2] haczenie nie zawsze świadczy o zmianie
E: mutacja=podmiana pozycji 1 na 4 | kotwica=stwierdzenie 4 brzmi wiarygodnie, bo sugeruje dokładniejsze badanie | granica=[13.2] energiczne, naciskowe stosowanie ostrego zgłębnika jest szkodliwe, nie zalecane

---
ID: ZAC13-002
TEMAT: ZAC-13
TYP: T-UZUP
POZIOM: średnie

PYTANIE:
Głównym mechanizmem, przez który użycie ostrego zgłębnika z naciskiem szkodzi początkowej zmianie próchnicowej, jest to, że:

A. nieodwracalnie niszczy warstwę powierzchniową zmiany, przekształcając ją w zmianę z nieodwracalnym ubytkiem szkliwa
B. przejściowo odwapnia warstwę powierzchniową, którą ślina samoistnie remineralizuje w ciągu kilku godzin
C. powoduje wyłącznie subiektywny dyskomfort pacjenta, bez żadnego wpływu na strukturę szkliwa
D. przyspiesza wytwarzanie warstwy wtórnej, ochronnej zębiny pod badaną powierzchnią
E. zwiększa miejscowe wydzielanie śliny, co maskuje rzeczywisty zasięg zmiany

KLUCZ: a

WYJAŚNIENIE:
Ostry zgłębnik użyty nawet z niewielką siłą może odłamać porowatą, ale wciąż zmineralizowaną warstwę powierzchniową początkowej zmiany, zamieniając odwracalną jeszcze demineralizację w trwały ubytek szkliwa. Dodatkowo to samo narzędzie przenosi kariogenne bakterie między badanymi powierzchniami, przyczyniając się do rozszerzania procesu próchnicowego. Uszkodzenie ma charakter mechaniczny i strukturalny, a nie tylko subiektywny czy odwracalny w krótkim czasie.

PROJEKT:
encja: mechanizm szkodliwości ostrego zgłębnika stosowanego z naciskiem wobec początkowej zmiany próchnicowej
dowód: [13.2] "Użyty nawet z niewielką siłą może zniszczyć warstwę powierzchniową w początkowej zmianie próchnicowej i przekształcić ją w zmianę z nieodwracalnym ubytkiem szkliwa."
A: KLUCZ
B: mutacja=podmiana mechanizmu na odwracalne odwapnienie | kotwica=odwapnienie brzmi wiarygodnie, bo próchnica rzeczywiście zaczyna się od demineralizacji | granica=[13.2] efekt zgłębnikowania jest opisany jako nieodwracalny ubytek szkliwa, nie przejściowe odwapnienie
C: mutacja=zaprzeczenie wpływu strukturalnego | kotwica=ograniczenie skutku do dyskomfortu brzmi ostrożnie i bezpiecznie | granica=[13.2] narzędzie fizycznie niszczy warstwę powierzchniową zmiany
D: mutacja=podmiana skutku na wytwarzanie zębiny ochronnej | kotwica=zębina wtórna jest realnym mechanizmem obronnym zęba, więc brzmi wiarygodnie w innym kontekście | granica=[13.2] opisany skutek to zniszczenie warstwy powierzchniowej, nie stymulacja odontoblastów
E: mutacja=podmiana skutku na wydzielanie śliny | kotwica=ślina rzeczywiście odgrywa rolę ochronną w jamie ustnej | granica=[13.2] mechanizm szkodliwości dotyczy bezpośredniego uszkodzenia szkliwa, nie wydzielania śliny

---
ID: ZAC13-003
TEMAT: ZAC-13
TYP: T-UZUP
POZIOM: średnie

PYTANIE:
Grubość warstwy szkliwa w obrębie dołków i bruzd, przyjmowana w kryteriach ICDAS II przy interpretacji wyniku badania zgłębnikiem zakończonym kuleczką, wynosi:

A. 0,1–0,3 mm
B. 1,5–2 mm
C. 0,5–1 mm
D. 2–3 mm
E. mniej niż 0,1 mm, co odpowiada głębokości wyłącznie podpowierzchniowej strefy demineralizacji, nieobjętej jeszcze żadnym ubytkiem struktury szkliwa

KLUCZ: c

WYJAŚNIENIE:
Kryteria ICDAS II dla kodu 5 wiążą wynik badania zgłębnikiem z kuleczką z rzeczywistą grubością szkliwa w dołkach i bruzdach — jeśli kuleczka wchodzi w ubytek, który w opinii badającego sięga zębiny, ma to znaczenie diagnostyczne właśnie dlatego, że warstwa szkliwa w tym miejscu jest stosunkowo cienka. Przyjęty zakres pozwala odróżnić ubytek ograniczony do szkliwa od ubytku sięgającego już do zębiny.

PROJEKT:
encja: przyjęta w ICDAS II grubość szkliwa w dołkach i bruzdach jako punkt odniesienia przy interpretacji badania zgłębnikiem
dowód: [13.5] "w dołkach i szczelinach grubość szkliwa wynosi 0,5–1 mm"
A: mutacja=podmiana wartości na mniejszy zakres sąsiedni | kotwica=wartość rzędu dziesiątych milimetra brzmi wiarygodnie jako „cienka” warstwa szkliwa | granica=[13.5] przyjęty zakres to 0,5–1 mm, nie 0,1–0,3 mm
B: mutacja=podmiana wartości na większy zakres sąsiedni | kotwica=wartość rzędu 1,5–2 mm mieści się w intuicyjnym wyobrażeniu grubości szkliwa na powierzchni żującej | granica=[13.5] przyjęty zakres to 0,5–1 mm, nie 1,5–2 mm
C: KLUCZ
D: mutacja=podmiana wartości na jeszcze większy zakres | kotwica=2–3 mm bywa podawane jako maksymalna grubość szkliwa na guzkach zębów trzonowych, więc brzmi znajomo | granica=[13.5] w kontekście dołków i bruzd przyjęty zakres to 0,5–1 mm
E: mutacja=podmiana wartości na skrajnie małą, z rozbudowanym uzasadnieniem | kotwica=powiązanie z demineralizacją podpowierzchniową brzmi fachowo i wiarygodnie | granica=[13.5] przyjęty zakres to 0,5–1 mm, nie ułamek dziesiątej milimetra

---
ID: ZAC13-004
TEMAT: ZAC-13
TYP: T-OCEN
POZIOM: trudne

PYTANIE:
Nieprawidłowym zestawieniem kontrastującym rozpoznanie jakościowe i ilościowe zmian próchnicowych jest stwierdzenie, że:

A. rozpoznanie jakościowe opiera się na subiektywnej ocenie barwy, tekstury i głębokości zmiany, natomiast rozpoznanie ilościowe opiera się na wartości liczbowej wyrażającej ciężkość choroby
B. rozpoznanie ilościowe zapewnia obiektywny pomiar, podczas gdy samo rozpoznanie jakościowe go nie zapewnia
C. rozpoznanie jakościowe wykorzystuje wyłącznie metody elektryczne, a rozpoznanie ilościowe wyłącznie metody radiologiczne
D. rozpoznanie jakościowe szacuje ciężkość objawów w sposób opisowy, a rozpoznanie ilościowe wyraża ją liczbowo
E. to, czy uzyskane rozpoznanie będzie miało charakter jakościowy czy ilościowy, zależy od zastosowanej metody diagnostycznej

KLUCZ: c

WYJAŚNIENIE:
Rozpoznanie jakościowe jest oparte na subiektywnej ocenie wizualnej barwy, tekstury powierzchni i głębokości zmiany — szacuje ciężkość objawów opisowo, ale nie zapewnia obiektywnego pomiaru. Rozpoznanie ilościowe opiera się natomiast na wartości liczbowej wyrażającej ciężkość choroby, a o tym, który typ rozpoznania zostanie uzyskany, decyduje zastosowana metoda diagnostyczna. Przypisanie metod elektrycznych wyłącznie do rozpoznania jakościowego, a radiologicznych wyłącznie do ilościowego, odwraca faktyczny podział — metody elektryczne (np. pomiar oporności czy impedancji) należą do metod ilościowych, a metoda radiologiczna konwencjonalna jest metodą jakościową.

PROJEKT:
encja: kontrast między rozpoznaniem jakościowym a ilościowym zmian próchnicowych oraz przynależność poszczególnych metod do obu kategorii
dowód: [13.3] "Rozpoznanie jakościowe, które jest oparte subiektywnej wizualnej ocenie barwy, tekstury powierzchni i głębokości zmiany, szacuje ciężkość objawów, lecz nie zapewnia obiektywnego pomiaru, natomiast rozpoznanie ilościowe jest oparte na wartości liczbowej (pomiarze) wyrażającej ciężkość choroby."
A: mutacja=poprawny opis podstawowego kontrastu | kotwica=zgodny z definicją obu typów rozpoznania | granica=to zdanie jest prawdziwe, więc nie jest szukanym nieprawidłowym zestawieniem
B: mutacja=poprawny opis obiektywności pomiaru | kotwica=zgodny z definicją, brzmi jak naturalna konsekwencja różnicy jakościowe/ilościowe | granica=to zdanie jest prawdziwe, więc nie jest szukanym nieprawidłowym zestawieniem
C: KLUCZ
D: mutacja=poprawna parafraza kontrastu opisowe/liczbowe | kotwica=zgodny z definicją, tylko innymi słowami niż A | granica=to zdanie jest prawdziwe, więc nie jest szukanym nieprawidłowym zestawieniem
E: mutacja=poprawny opis zależności typu rozpoznania od metody | kotwica=zgodny z faktem, że to metoda determinuje charakter rozpoznania | granica=to zdanie jest prawdziwe, więc nie jest szukanym nieprawidłowym zestawieniem

---
ID: ZAC13-005
TEMAT: ZAC-13
TYP: T-UZUP
POZIOM: trudne

PYTANIE:
Podczas przeglądu stomatolog ocenia bruzdę żującą zęba trzonowego: po dokładnym osuszeniu przez 5 sekund widoczna jest wyraźna, biała nieprzezierność wyraźnie szersza niż naturalna bruzda, natomiast delikatne przesunięcie zgłębnika zakończonego kuleczką wzdłuż bruzdy nie powoduje wpadnięcia kuleczki w żaden ubytek. Zgodnie z kryteriami ICDAS II opisany obraz odpowiada:

A. kodowi 1, ponieważ zmiana jest dostrzegalna wyłącznie po odpowiednio długim osuszeniu powierzchni
B. kodowi 0, ponieważ obraz nie wykracza poza naturalną zmienność zdrowego, translucentnego szkliwa
C. kodowi 3, ponieważ zgłębnik zakończony kuleczką wpada w ubytek ograniczony do szkliwa
D. kodowi 2, ponieważ nieprzezierność jest szersza niż naturalna bruzda, a zgłębnik nie napotyka żadnego ubytku szkliwa
E. kodowi 4, ponieważ pod miejscowo odłamanym lub nienaruszonym szkliwem prześwieca ciemne, szare, niebieskie lub brązowe zabarwienie leżącej głębiej zmienionej próchnicowo zębiny, które jest łatwiej dostrzegalne, gdy badany ząb pozostaje wilgotny, a nie całkowicie osuszony

KLUCZ: d

WYJAŚNIENIE:
Opisany obraz spełnia jednocześnie dwa warunki kodu 2: nieprzezierność jest szersza niż naturalna bruzda lub dołek oraz zmiana jest widoczna na osuszonym szkliwie. Brak wpadnięcia zgłębnika w ubytek wyklucza kod 3, który wymaga potwierdzonego zgłębnikiem zlokalizowanego odłamania szkliwa. Brak ciemnego cienia zębiny przeświecającego przez szkliwo wyklucza kod 4, a sam fakt, że zmiana wymaga osuszenia do ujawnienia w pełnej rozciągłości, wyklucza kod 0.

PROJEKT:
encja: rozpoznanie kodu 2 systemu ICDAS II dla dołków i bruzd na podstawie jednoczesnego spełnienia kryterium szerokości zmiany i wyniku badania zgłębnikiem
dowód: [13.5] "Kod 2 – wyraźnie dostrzegalna zmiana w szkliwie: ząb oceniany bez osuszenia wykazuje nieprzezierność (biała plama próchnicowa) i/lub brązowe przebarwienie próchnicowe, które jest szersze niż naturalna bruzda/dołek i niezgodne z klinicznym wyglądem zdrowego szkliwa; zmiana musi być widoczna na osuszonym szkliwie."
A: mutacja=podmiana kodu na 1 | kotwica=osuszanie jako warunek ujawnienia zmiany kojarzy się z kodem 1 | granica=[13.5] kod 1 nie wymaga poszerzenia zmiany względem naturalnej bruzdy, a opisana zmiana jest już wyraźnie szersza
B: mutacja=podmiana kodu na 0 | kotwica=brak ubytku w badaniu zgłębnikiem może sugerować zdrowe szkliwo | granica=[13.5] kod 0 wymaga braku jakiejkolwiek zmiany translucencji, a w opisie widoczna jest wyraźna, poszerzona nieprzezierność
C: mutacja=podmiana kodu na 3 | kotwica=badanie zgłębnikiem zakończonym kuleczką kojarzy się z potwierdzaniem ubytku, co sugeruje kod 3 | granica=[13.5] kod 3 wymaga, by kuleczka wpadała w ubytek szkliwa, a w opisie tego nie stwierdzono
D: KLUCZ
E: mutacja=podmiana kodu na 4, z rozbudowanym opisem cienia zębiny | kotwica=opis cienia zębiny brzmi fachowo i szczegółowo, sugerując bardziej zaawansowaną zmianę | granica=[13.5] kod 4 wymaga dostrzegalnego przez szkliwo cienia zębiny, którego w opisanym obrazie nie stwierdzono

---
ID: ZAC13-006
TEMAT: ZAC-13
TYP: T-UZUP
POZIOM: trudne

PYTANIE:
Podczas badania powierzchni stycznej zęba przedtrzonowego stomatolog stwierdza na wilgotnej powierzchni widoczną, nieco poszerzoną nieprzezierność barwy białawej. Przy oglądaniu od strony powierzchni żującej pod krawędzią brzeżną widoczny jest ograniczony do szkliwa cień. Zgodnie z kryteriami ICDAS II opisany obraz odpowiada:

A. kodowi 1, ponieważ zmiana ujawnia się wyłącznie po osuszeniu powierzchni stycznej i jest niewidoczna na wilgotnym zębie
B. kodowi 2, ponieważ zmiana jest widoczna już na wilgotnej powierzchni, a od strony okluzyjnej odpowiada jej cień ograniczony do szkliwa pod krawędzią brzeżną
C. kodowi 3, ponieważ dochodzi do załamania ciągłości szkliwa, potwierdzonego przesunięciem zgłębnika zakończonego kuleczką
D. kodowi 0, ponieważ obraz translucencji szkliwa nie zmienia się po pięciosekundowym osuszaniu powietrzem
E. kodowi 4, ponieważ przez nienaruszoną krawędź brzeżną, powierzchnię policzkową lub językową prześwieca ciemny cień leżącej głębiej zębiny zabarwionej na szaro, niebiesko lub brązowo, co jest łatwiej dostrzegalne na wilgotnym zębie niż po jego osuszeniu

KLUCZ: b

WYJAŚNIENIE:
Kod 2 na powierzchni stycznej różni się od kodu 1 tym, że zmiana jest widoczna już na wilgotnej powierzchni, a nie dopiero po osuszeniu. Charakterystyczny dla tego kodu jest też obraz uzyskiwany przy oglądaniu od strony okluzyjnej — zmiana ograniczona do szkliwa daje wtedy cień widoczny pod krawędzią brzeżną. Brak informacji o załamaniu ciągłości szkliwa wyklucza kod 3, a brak ciemnego cienia zębiny przeświecającego przez nienaruszone szkliwo wyklucza kod 4.

PROJEKT:
encja: rozpoznanie kodu 2 systemu ICDAS II dla powierzchni stycznych na podstawie widoczności na wilgotnej powierzchni i obrazu od strony okluzyjnej
dowód: [13.6] "Kod 2 – wyraźna zmiana w szkliwie widoczna na wilgotnej powierzchni; próchnicowa nieprzezierność lub przebarwienie (białe lub brązowe), które jest jeszcze bardziej widoczne po osuszeniu powierzchni zęba; zmianę widać przy bezpośrednim oglądaniu powierzchni policzkowej lub językowej, natomiast przy oglądaniu z kierunku okluzyjnego widoczna jest jako ograniczony do szkliwa cień znajdujący się pod krawędzią brzeżną."
A: mutacja=podmiana kodu na 1 | kotwica=wymóg osuszania jako warunku ujawnienia zmiany kojarzy się z wcześniejszym, mniej zaawansowanym kodem | granica=[13.6] kod 2 jest widoczny już na wilgotnej powierzchni, w przeciwieństwie do kodu 1
C: mutacja=podmiana kodu na 3 | kotwica=potwierdzenie zgłębnikiem sugeruje bardziej zaawansowaną, potwierdzoną instrumentalnie zmianę | granica=[13.6] w opisie nie stwierdzono załamania ciągłości szkliwa ani wyniku badania zgłębnikiem
D: mutacja=podmiana kodu na 0 | kotwica=brak zmiany po osuszeniu bywa mylnie kojarzony ze zdrowym szkliwem | granica=[13.6] w opisie zmiana jest widoczna już na wilgotnej powierzchni, co wyklucza obraz zdrowy
E: mutacja=podmiana kodu na 4, z rozbudowanym opisem cienia zębiny | kotwica=szczegółowy opis przeświecającej zębiny brzmi jak bardziej zaawansowane, więc wiarygodne rozpoznanie | granica=[13.6] w opisie nie stwierdzono cienia zębiny przez nienaruszone szkliwo
B: KLUCZ

---
ID: ZAC13-007
TEMAT: ZAC-13
TYP: T-ZEST
POZIOM: trudne

PYTANIE:
Oceń poprawność stwierdzeń dotyczących podziału metod diagnozowania wczesnych zmian próchnicowych na jakościowe i ilościowe:

1) Metoda radiologiczna konwencjonalna i cyfrowa zaliczana jest do metod ilościowych.
2) Do metod jakościowych zalicza się metodę wizualno-dotykową.
3) Pomiar oporności elektrycznej (np. ECM) jest zaliczany do metod jakościowych.
4) Do metod ilościowych zalicza się pomiar wzbudzonej fluorescencji (Diagnodent, QLF).
5) Rozpoznanie ilościowe jest oparte na wartości liczbowej wyrażającej ciężkość choroby.

A. 2, 4 i 5
B. 1, 4 i 5
C. 1 i 2
D. 1, 2, 4 i 5
E. 3, 4 i 5

KLUCZ: a

WYJAŚNIENIE:
Metoda wizualno-dotykowa oraz metoda radiologiczna (konwencjonalna i cyfrowa) należą do metod jakościowych, opartych na subiektywnej ocenie. Do metod ilościowych zalicza się natomiast pomiar wzbudzonej fluorescencji oraz metody elektryczne, takie jak pomiar oporności czy impedancji elektrycznej — wszystkie one dostarczają wartości liczbowej wyrażającej ciężkość zmiany. Zaliczenie metody radiologicznej do metod ilościowych albo pomiaru oporności elektrycznej do metod jakościowych odwraca faktyczny podział przedstawiony w klasyfikacji metod diagnostycznych.

PROJEKT:
encja: przyporządkowanie poszczególnych metod diagnostycznych do kategorii jakościowych i ilościowych
dowód: [13.3] "Do metod jakościowych – subiektywnych – zalicza się: metodę wizualno-dotykową, metodę radiologiczną (radiografia konwencjonalna i cyfrowa), metody optyczne (transiluminacja przy użyciu włókien optycznych – FOTI, DI-FOTI), a do metod ilościowych: pomiar wzbudzonej fluorescencji (Diagnodent, QLF), metody elektryczne (pomiar oporności ECM IV lub impedancji elektrycznej, CarieScan, CarieScan Plus) oraz cyfrową radiografię subtrakcyjną."
prawda: 2, 4, 5
fałsz: 1 — [13.3] "metodę radiologiczną (radiografia konwencjonalna i cyfrowa)" wymienioną wśród metod jakościowych; 3 — [13.3] "metody elektryczne (pomiar oporności ECM IV lub impedancji elektrycznej...)" wymienione wśród metod ilościowych
A: KLUCZ
B: mutacja=podmiana pozycji 2 na 1 | kotwica=stwierdzenie 1 brzmi wiarygodnie, bo radiologia kojarzy się z obiektywnym, technicznym pomiarem | granica=[13.3] metoda radiologiczna jest wymieniona wśród metod jakościowych, nie ilościowych
C: mutacja=podmiana pozycji 4, 5 na 1 | kotwica=stwierdzenie 1 brzmi wiarygodnie z tego samego powodu | granica=[13.3] metoda radiologiczna należy do metod jakościowych
D: mutacja=dodanie pozycji 1 | kotwica=stwierdzenie 1 brzmi wiarygodnie i dodaje pozorną kompletność do prawdziwego zestawu | granica=[13.3] metoda radiologiczna należy do metod jakościowych, nie ilościowych
E: mutacja=podmiana pozycji 2 na 3 | kotwica=stwierdzenie 3 brzmi wiarygodnie, bo pomiar oporności elektrycznej jest metodą techniczną, instrumentalną | granica=[13.3] metody elektryczne są wymienione wśród metod ilościowych, nie jakościowych

---
ID: ZAC13-008
TEMAT: ZAC-13
TYP: T-OCEN
POZIOM: trudne

PYTANIE:
Nieprawidłowym określeniem charakterystyki diagnostycznej samej oceny wizualnej próchnicy jest przypisanie jej:

A. niskiej czułości
B. wysokiej specyficzności
C. zdolności do wykrywania aktywnej i nieaktywnej próchnicy korzenia, z ubytkiem lub bez ubytku tkanek
D. zdolności do wykrywania zmian obejmujących szkliwo lub szkliwo i zębinę na wolnych powierzchniach gładkich zęba, a więc na powierzchniach wargowych, policzkowych, podniebiennych i językowych wszystkich zębów, pod warunkiem że są one dokładnie oczyszczone i osuszone
E. wysokiej czułości połączonej z niską specyficznością

KLUCZ: e

WYJAŚNIENIE:
Sama ocena wizualna cechuje się niską czułością, a wysoką specyficznością — czyli rzadko fałszywie rozpoznaje zmianę tam, gdzie jej nie ma, ale też pomija część rzeczywistych zmian. Przypisanie jej odwrotnej relacji, czyli wysokiej czułości połączonej z niską specyficznością, jest sprzeczne z opisaną charakterystyką metody. Wykrywa ona zmiany w szkliwie i zębinie na wolnych powierzchniach gładkich oraz aktywną i nieaktywną próchnicę korzenia, co pozostaje prawdziwe niezależnie od kierunku relacji czułość–specyficzność.

PROJEKT:
encja: charakterystyka czułości i specyficzności metody wizualnej w diagnostyce próchnicy
dowód: [13.4] "Czułość samej oceny wizualnej jest niska, natomiast specyficzność wysoka."
A: mutacja=poprawne przypisanie niskiej czułości | kotwica=zgodne z opisaną charakterystyką | granica=to zdanie jest prawdziwe, więc nie jest szukanym nieprawidłowym przypisaniem
B: mutacja=poprawne przypisanie wysokiej specyficzności | kotwica=zgodne z opisaną charakterystyką | granica=to zdanie jest prawdziwe, więc nie jest szukanym nieprawidłowym przypisaniem
C: mutacja=poprawny opis zakresu wykrywalności dla próchnicy korzenia | kotwica=zgodny z opisem zakresu metody wizualnej | granica=to zdanie jest prawdziwe, więc nie jest szukanym nieprawidłowym przypisaniem
D: mutacja=poprawny, rozbudowany opis zakresu wykrywalności na wolnych powierzchniach gładkich | kotwica=zgodny z opisem zakresu metody wizualnej, brzmi szczegółowo i wiarygodnie | granica=to zdanie jest prawdziwe, więc nie jest szukanym nieprawidłowym przypisaniem
E: KLUCZ

---
ID: ZAC13-009
TEMAT: ZAC-13
TYP: T-ZEST
POZIOM: trudne

PYTANIE:
Oceń poprawność stwierdzeń dotyczących cech, jakimi powinna charakteryzować się idealna metoda diagnozowania wczesnych zmian próchnicowych:

1) Powinna być nieinwazyjna.
2) Powinna cechować się 100% czułością, czyli zdolnością do wykrycia wszystkich rzeczywistych zmian próchnicowych.
3) Powinna cechować się 100% swoistością, czyli całkowitym brakiem fałszywie pozytywnych rozpoznań.
4) Powinna cechować się 100% powtarzalnością diagnozy dla tej samej osoby oceniającej w kolejnych badaniach.
5) Powinna cechować się 100% zgodnością diagnozy między różnymi osobami oceniającymi.

A. 1, 2 i 5
B. 2 i 3
C. 1, 3, 4 i 5
D. 1, 2, 4 i 5
E. wszystkie wymienione

KLUCZ: e

WYJAŚNIENIE:
Idealna metoda diagnostyczna powinna łączyć nieinwazyjność z czterema cechami metrologicznymi: pełną czułością, pełną swoistością, pełną powtarzalnością u tej samej osoby badającej oraz pełną zgodnością między różnymi osobami oceniającymi. Żadna z dotychczas dostępnych metod klinicznych nie spełnia jednocześnie wszystkich tych warunków, ale to właśnie ten komplet pięciu cech definiuje punkt odniesienia, do którego porównuje się realne metody diagnostyczne.

PROJEKT:
encja: komplet cech, jakimi powinna charakteryzować się idealna, wzorcowa metoda diagnozowania próchnicy
dowód: [13.3] "Idealna metoda diagnostyczna powinna być nieinwazyjna oraz powinna dostarczać wiarygodnych, swoistych i czułych informacji o rozmiarze i aktywności zmiany opartych na procesach biologicznych związanych bezpośrednio z procesem próchnicowym. Zatem powinna cechować się: 100% czułością (sensitivity), czyli zdolnością do wykrycia wszystkich rzeczywistych zmian próchnicowych, 100% swoistością (specificity), czyli wykazywać całkowity brak fałszywie pozytywnych rozpoznań wskazujących na obecność zmiany przy faktycznym jej braku, 100% powtarzalnością diagnozy dla tej samej osoby oceniającej w trakcie kolejnych badań, 100% zgodnością diagnozy między różnymi osobami oceniającymi, czyli brak subiektywnej zależności diagnozy."
A: mutacja=usunięcie pozycji 3, 4 | kotwica=pozostawione pozycje 1, 2 i 5 same w sobie brzmią kompletnie i wiarygodnie | granica=pominięte pozycje 3 i 4 są równie prawdziwe, więc ich pominięcie zaniża wynik
B: mutacja=usunięcie pozycji 1, 4, 5 | kotwica=pozycje 2 i 3 dotyczą najbardziej znanych miar diagnostycznych (czułość, swoistość), więc brzmią jak wystarczający zestaw | granica=pominięte pozycje są równie prawdziwe wobec źródła
C: mutacja=usunięcie pozycji 2 | kotwica=pozostałe cztery pozycje same w sobie tworzą spójną, wiarygodną listę | granica=pominięta pozycja 2 (100% czułość) jest równie prawdziwa wobec źródła
D: mutacja=usunięcie pozycji 3 | kotwica=pozostałe cztery pozycje same w sobie tworzą spójną, wiarygodną listę | granica=pominięta pozycja 3 (100% swoistość) jest równie prawdziwa wobec źródła
E: KLUCZ

---
ID: ZAC13-010
TEMAT: ZAC-13
TYP: T-OCEN
POZIOM: średnie

PYTANIE:
Który z poniższych opisów poprawnie oddaje zależność między zasięgiem zmiany próchnicowej a możliwością jej odwrócenia?

A. zmiana ograniczona do zębiny jest odwracalna, natomiast zmiana obejmująca wyłącznie szkliwo jest nieodwracalna i wymaga wypełnienia
B. zasięg zmiany nie ma związku z możliwością jej odwrócenia, decyduje wyłącznie aktywność zmiany
C. każda zmiana próchnicowa, niezależnie od zasięgu, jest nieodwracalna od chwili jej klinicznego rozpoznania
D. zmiana ograniczona do szkliwa jest odwracalna, natomiast zmiana obejmująca zębinę stanowi uszkodzenie nieodwracalne i wymaga wypełnienia
E. odwracalność zmiany zależy wyłącznie od zastosowanej metody diagnostycznej, a nie od jej rzeczywistego zasięgu w tkankach zęba

KLUCZ: d

WYJAŚNIENIE:
Dla klinicysty kluczowe jest ustalenie, czy zmiana ogranicza się do szkliwa — wtedy jest jeszcze odwracalna — czy też obejmuje już zębinę, co oznacza uszkodzenie nieodwracalne, wymagające opracowania ubytku i wypełnienia. Zależność ta wynika z rzeczywistego zasięgu zmiany w tkankach zęba, a nie z zastosowanej metody diagnostycznej ani z samej aktywności zmiany, choć aktywność ma znaczenie dla dalszego postępowania.

PROJEKT:
encja: zależność między zasięgiem zmiany próchnicowej (szkliwo vs zębina) a jej odwracalnością
dowód: [13.3] "istotne jest określenie jej zasięgu, czyli stwierdzenie, czy ogranicza się tylko do szkliwa, a zatem jest odwracalna, czy też obejmuje zębinę, stanowiąc uszkodzenie nieodwracalne i wymagające wypełnienia"
A: mutacja=odwrócenie relacji szkliwo/zębina | kotwica=brzmi jak przestawiona, ale wciąż uporządkowana wersja prawdziwej zależności | granica=[13.3] to zmiana ograniczona do szkliwa jest odwracalna, nie zmiana ograniczona do zębiny
B: mutacja=zaprzeczenie związku zasięgu z odwracalnością | kotwica=aktywność zmiany jest realnym pojęciem klinicznym, więc brzmi wiarygodnie jako czynnik decydujący | granica=[13.3] o odwracalności decyduje właśnie zasięg zmiany (szkliwo vs zębina)
C: mutacja=uogólnienie do „zawsze nieodwracalne” | kotwica=brzmi jak ostrożne, bezpieczne uogólnienie kliniczne | granica=[13.3] zmiana ograniczona do szkliwa jest wprost określona jako odwracalna
D: KLUCZ
E: mutacja=podmiana czynnika decydującego na metodę diagnostyczną | kotwica=metoda diagnostyczna rzeczywiście wpływa na to, co zostanie wykryte, więc brzmi wiarygodnie | granica=[13.3] o odwracalności decyduje zasięg zmiany w tkankach, nie sama metoda jej wykrycia

---
ID: ZAC13-011
TEMAT: ZAC-13
TYP: T-UZUP
POZIOM: trudne

PYTANIE:
U pacjenta po dokładnym osuszeniu powietrzem przez 5 sekund powierzchni policzkowej zęba siecznego stwierdzono białawą nieprzezierność, niewidoczną wcześniej na wilgotnym zębie. Nie stwierdzono odłamania szkliwa ani przebarwienia wskazującego na leżącą głębiej zębinę. Zgodnie z kryteriami ICDAS II opisany obraz odpowiada:

A. kodowi 3
B. kodowi 0
C. kodowi 2
D. kodowi 4, ponieważ przez nienaruszone lub w niewielkim stopniu naruszone szkliwo prześwieca ciemna, szara, niebieska lub brązowa zabarwiona zębina, która jest łatwiej dostrzegalna na wilgotnym zębie niż po jego osuszeniu, a stan taki należy różnicować z przebarwieniem wynikającym z obecności sąsiedniego wypełnienia amalgamatowego
E. kodowi 1

KLUCZ: e

WYJAŚNIENIE:
Zmiana widoczna wyłącznie po przedłużonym osuszaniu, a niewidoczna na wilgotnej powierzchni, bez cech odłamania szkliwa czy przeświecającej zębiny, odpowiada najwcześniejszej, pierwszej dostrzegalnej wizualnie zmianie w szkliwie na wolnej powierzchni gładkiej. Brak jakiejkolwiek zmiany widocznej na wilgotno wyklucza kod 2, a brak odłamania i przeświecającej zębiny wyklucza odpowiednio kody 3 i 4.

PROJEKT:
encja: rozpoznanie kodu 1 systemu ICDAS II dla wolnych powierzchni gładkich na podstawie zmiany widocznej wyłącznie po osuszeniu
dowód: [13.7] "Kod 1 – pierwsza dostrzegalna wizualnie zmiana w szkliwie: nieprzezierność próchnicowa (biała lub brązowa) jest widoczna tylko po przedłużonym osuszaniu na powierzchni policzkowej lub językowej; zmiana jest niewidoczna na wilgotnej powierzchni."
A: mutacja=podmiana kodu na 3 | kotwica=brak dodatkowego opisu sprawia, że sama nazwa kodu może brzmieć jak kolejny logiczny krok | granica=[13.7] kod 3 wymaga wyraźnej utraty integralności szkliwa, niestwierdzonej w opisie
B: mutacja=podmiana kodu na 0 | kotwica=krótka opcja bez uzasadnienia może być mylona ze zdrowym obrazem | granica=[13.7] w opisie stwierdzono nieprzezierność ujawnioną po osuszeniu, co wyklucza obraz zdrowy
C: mutacja=podmiana kodu na 2 | kotwica=krótka opcja sugeruje kolejny, bardziej zaawansowany kod w naturalnej kolejności numeracji | granica=[13.7] kod 2 wymaga widoczności zmiany już na wilgotnej powierzchni, czego w opisie nie stwierdzono
D: mutacja=podmiana kodu na 4, z rozbudowanym opisem przeświecającej zębiny | kotwica=szczegółowy, fachowo brzmiący opis sugeruje bardziej zaawansowaną, wiarygodną zmianę | granica=[13.7] w opisie nie stwierdzono przeświecającej przez szkliwo zębiny
E: KLUCZ

---
ID: ZAC13-012
TEMAT: ZAC-13
TYP: T-UZUP
POZIOM: średnie

PYTANIE:
Zastosowanie czasowej separacji zębów przed oceną wzrokową powierzchni stycznych poprawia wykrywanie wczesnych zmian próchnicowych przede wszystkim dlatego, że:

A. trwale poszerza przestrzeń międzyzębową, eliminując konieczność jakiejkolwiek dalszej kontroli tej powierzchni
B. zwiększa miejscowe wydzielanie śliny w obrębie separowanych zębów, co ułatwia naturalne oczyszczanie powierzchni stycznej
C. zastępuje konieczność wykonania zdjęcia skrzydłowo-zgryzowego we wszystkich przypadkach podejrzenia zmiany na powierzchni stycznej, ponieważ dostarcza dokładnie tych samych informacji o głębokości zmiany w obrębie zębiny co standardowe badanie radiologiczne
D. umożliwia bezpośrednią ocenę wzrokową rozseparowanej powierzchni stycznej i wykrycie początkowych uszkodzeń szkliwa, które wcześniej były zasłonięte przez sąsiedni ząb
E. zmienia skład chemiczny szkliwa na powierzchni stycznej, przyspieszając jego remineralizację niezależnie od dalszego postępowania

KLUCZ: d

WYJAŚNIENIE:
Ograniczenia metody wizualnej przy wykrywaniu zmian bez ubytku tkanek na powierzchniach stycznych wynikają głównie z utrudnionego dostępu wzrokowego przez sąsiedni ząb. Czasowa separacja usuwa tę przeszkodę i umożliwia bezpośrednią ocenę wzrokową rozseparowanej powierzchni, dzięki czemu można wykryć początkowe uszkodzenia szkliwa niewidoczne wcześniej. Metoda ta nie zastępuje badania radiologicznego ani nie zmienia trwale anatomii przestrzeni międzyzębowej czy składu chemicznego szkliwa.

PROJEKT:
encja: mechanizm, dzięki któremu czasowa separacja zębów poprawia wykrywanie wczesnych zmian próchnicowych na powierzchniach stycznych
dowód: [13.4] "Dzięki takiemu postępowaniu możliwa jest bezpośrednia ocena wzrokowa powierzchni stycznych zębów i wykrycie początkowych uszkodzeń szkliwa."
A: mutacja=podmiana skutku na trwałe poszerzenie przestrzeni | kotwica=separacja rzeczywiście chwilowo poszerza przestrzeń międzyzębową, więc brzmi jak logiczne rozwinięcie | granica=[13.4] separacja jest czasowa i nie eliminuje potrzeby dalszej kontroli
B: mutacja=podmiana mechanizmu na wydzielanie śliny | kotwica=ślina ma realną rolę ochronną, więc mechanizm brzmi wiarygodnie w innym kontekście | granica=[13.4] opisany mechanizm dotyczy umożliwienia bezpośredniej oceny wzrokowej, nie wydzielania śliny
C: mutacja=podmiana skutku na zastąpienie zdjęcia RTG, z rozbudowanym uzasadnieniem | kotwica=separacja i radiografia rzeczywiście bywają wymieniane razem jako uzupełniające się metody, co brzmi wiarygodnie | granica=[13.4] separacja umożliwia ocenę wzrokową, a nie dostarcza informacji radiologicznych o głębokości w zębinie
D: KLUCZ
E: mutacja=podmiana mechanizmu na zmianę składu chemicznego szkliwa | kotwica=remineralizacja szkliwa jest realnym procesem, więc brzmi znajomo w kontekście próchnicy | granica=[13.4] opisany efekt separacji to umożliwienie oceny wzrokowej, nie zmiana chemizmu szkliwa

---
ID: ZAC13-013
TEMAT: ZAC-13
TYP: T-ZEST
POZIOM: trudne

PYTANIE:
Oceń poprawność stwierdzeń dotyczących Międzynarodowego Systemu Wykrywania i Oceny Próchnicy (ICDAS II):

1) System ten został opracowany w 1990 roku.
2) System ten jest oparty przede wszystkim na rozpoznaniu radiologicznym, a nie wizualno-dotykowym.
3) System ten służy standaryzacji i poprawie diagnozowania, prognozowania oraz postępowania terapeutycznego.
4) System ten zawiera opisowe kryteria rozpoznania pierwotnej próchnicy korony i korzenia.
5) System ten zawiera kryteria oceny aktywności zmiany próchnicowej.

A. tylko 5
B. 1, 2 i 3
C. 3, 4 i 5
D. 1, 4 i 5
E. wszystkie wymienione

KLUCZ: c

WYJAŚNIENIE:
System ICDAS II powstał w 2007 roku i jest oparty na rozpoznaniu wizualno-dotykowym, nie radiologicznym. Jego celem jest standaryzacja i poprawa diagnozowania, prognozowania oraz postępowania terapeutycznego zarówno na poziomie pojedynczego pacjenta, jak i całej populacji, a zawarte w nim kryteria opisują rozpoznanie pierwotnej próchnicy korony i korzenia, próchnicy związanej z wypełnieniami i lakami szczelinowymi oraz aktywność zmiany.

PROJEKT:
encja: geneza, podstawa metodyczna i zakres kryteriów systemu ICDAS II
dowód: [13.4] "Na rozpoznaniu wizualno-dotykowym oparty jest Międzynarodowy System Wykrywania i Oceny Próchnicy – ICDAS II (International Caries Detection and Assessment System, 2007). Został on opracowany w celu standaryzacji i poprawy diagnozowania i prognozowania oraz postępowania terapeutycznego na poziomie pacjenta i społeczeństwa. Zawiera opisowe kryteria dotyczące rozpoznania pierwotnej próchnicy korony i korzenia, próchnicy związanej z wypełnieniem i lakami szczelinowymi oraz aktywności zmiany."
prawda: 3, 4, 5
fałsz: 1 — [13.4] "ICDAS II (International Caries Detection and Assessment System, 2007)" — system opracowano w 2007 roku, nie w 1990; 2 — [13.4] "Na rozpoznaniu wizualno-dotykowym oparty jest Międzynarodowy System Wykrywania i Oceny Próchnicy – ICDAS II"
A: mutacja=usunięcie pozycji 3, 4 | kotwica=pozostawiona pozycja 5 sama w sobie brzmi wiarygodnie jako element systemu | granica=pominięte pozycje 3 i 4 są równie prawdziwe wobec źródła
B: mutacja=podmiana pozycji 4, 5 na 1, 2 | kotwica=stwierdzenia 1 i 2 brzmią wiarygodnie, bo odnoszą się do genezy i podstawy metodycznej systemu | granica=[13.4] system opracowano w 2007 roku i oparto na rozpoznaniu wizualno-dotykowym, nie radiologicznym
C: KLUCZ
D: mutacja=podmiana pozycji 3 na 1 | kotwica=stwierdzenie 1 brzmi wiarygodnie jako informacja o genezie systemu | granica=[13.4] system opracowano w 2007 roku, nie w 1990
E: mutacja=dodanie pozycji 1, 2 | kotwica=stwierdzenia 1 i 2 brzmią wiarygodnie i dodają pozorną kompletność | granica=[13.4] system opracowano w 2007 roku na podstawie rozpoznania wizualno-dotykowego, nie radiologicznego

---
ID: ZAC13-014
TEMAT: ZAC-13
TYP: T-ZEST
POZIOM: średnie

PYTANIE:
Oceń poprawność stwierdzeń dotyczących współczesnych zaleceń wobec stosowania ostrego zgłębnika w diagnostyce próchnicy:

1) Ostry zgłębnik zwiększa czułość diagnostyczną wizualnej oceny wczesnych zmian próchnicowych.
2) „Haczenie” ostrego zgłębnika zawsze świadczy o obecności zmiany próchnicowej.
3) Użycie ostrego zgłębnika połączone z naciskiem jest bezpieczne dla nienaruszonej powierzchni początkowej zmiany.
4) Tępy zgłębnik zakończony kuleczką powinien być stosowany z wyraźnym, wyczuwalnym naciskiem.
5) Ostry zgłębnik, dotykając kolejno różnych powierzchni zębów, nie przenosi bakterii między nimi.

A. wszystkie wymienione
B. żadne z wymienionych
C. 1 i 4
D. tylko 5
E. tylko 1

KLUCZ: b

WYJAŚNIENIE:
Żadne z podanych stwierdzeń nie jest prawdziwe. Ostry zgłębnik nie zwiększa czułości oceny wizualnej, a jego „haczenie” w bruździe nie zawsze świadczy o obecności zmiany, bo mogą je powodować naturalne szczegóły morfologiczne zęba. Użycie go z naciskiem uszkadza nieodwracalnie powierzchnię początkowej zmiany, a dotykając kolejno różnych powierzchni, przenosi kariogenne bakterie z zainfekowanych miejsc na jeszcze zdrowe. Zalecany tępy zgłębnik z kuleczką powinien być natomiast używany bez nacisku.

PROJEKT:
encja: zweryfikowane, aktualne zalecenia dotyczące stosowania ostrego i tępego zgłębnika w diagnostyce próchnicy
dowód: [13.4] "Wykazano, że użycie go nie zwiększa czułości diagnostycznej wizualnej oceny wczesnych zmian próchnicowych."
prawda: żadne
fałsz: 1 — [13.4] "Wykazano, że użycie go nie zwiększa czułości diagnostycznej wizualnej oceny wczesnych zmian próchnicowych."; 2 — [13.4] "„Haczenie” zgłębnika nie zawsze świadczy o obecności zmiany, gdyż mogą je powodować naturalne szczegóły morfologiczne zęba."; 3 — [13.4] "Użycie ostrego zgłębnika połączone z naciskiem łatwo uszkadza nieodwracalnie (odłamuje) powierzchnię szkliwa z podpowierzchniową demineralizacją."; 4 — [13.2] "zastąpienie go zgłębnikiem (sondą) z kuleczką używaną bez nacisku"; 5 — [13.4] "za jego pośrednictwem możliwe jest przeniesienie kariogennych bakterii z zainfekowanej powierzchni zęba na niezainfekowaną"
A: mutacja=dodanie pozycji 1, 2, 3, 4, 5 | kotwica=każde ze stwierdzeń z osobna brzmi jak wiarygodny, znajomy fragment wiedzy o narzędziach diagnostycznych | granica=żadne z pięciu stwierdzeń nie jest prawdziwe wobec aktualnych zaleceń
B: KLUCZ
C: mutacja=dodanie pozycji 1, 4 | kotwica=stwierdzenia 1 i 4 brzmią wiarygodnie, bo dotyczą praktycznego stosowania zgłębników | granica=oba stwierdzenia są fałszywe wobec aktualnych zaleceń
D: mutacja=dodanie pozycji 5 | kotwica=stwierdzenie 5 brzmi wiarygodnie, bo sugeruje ostrożne, higieniczne postępowanie | granica=ostry zgłębnik rzeczywiście przenosi bakterie między powierzchniami
E: mutacja=dodanie pozycji 1 | kotwica=stwierdzenie 1 brzmi wiarygodnie, bo intuicyjnie ostrzejsze narzędzie kojarzy się z dokładniejszym badaniem | granica=[13.4] wykazano, że ostry zgłębnik nie zwiększa czułości diagnostycznej

---
ID: ZAC13-015
TEMAT: ZAC-13
TYP: T-UZUP
POZIOM: łatwe

PYTANIE:
Tępy zgłębnik zakończony kuleczką, zalecany obecnie zamiast ostrego zgłębnika w diagnostyce próchnicy, określany jest również jako:

A. skaler periodontologiczny
B. zgłębnik CPI, zwany też zgłębnikiem WHO 621
C. ekskawator ręczny
D. sonda parodontologiczna Williamsa
E. zgłębnik ostry typu explorer

KLUCZ: b

WYJAŚNIENIE:
Zamiast ostrego zgłębnika zaleca się stosowanie do usuwania płytki z zagłębień oraz oceny struktury powierzchni zmiany tępego zgłębnika zakończonego kuleczką, znanego jako zgłębnik WHO 621 lub sonda CPI. Pozostałe wymienione narzędzia — skaler periodontologiczny, ekskawator ręczny czy sonda Williamsa — służą innym celom w praktyce stomatologicznej i nie są tożsame z zalecanym zgłębnikiem diagnostycznym.

PROJEKT:
encja: nazewnictwo tępego zgłębnika zakończonego kuleczką zalecanego w diagnostyce próchnicy
dowód: [13.2] "Zamiast ostrego zgłębnika do usunięcia płytki z zagłębień na powierzchni zęba i oceny struktury powierzchni zmiany należy stosować tępy, zakończony kuleczką zgłębnik – sondę (zgłębnik WHO 621, sondę CPI)."
A: mutacja=podmiana nazwy na inne narzędzie periodontologiczne | kotwica=skaler periodontologiczny to realne narzędzie stomatologiczne, więc nazwa brzmi wiarygodnie | granica=[13.2] zalecane narzędzie to zgłębnik WHO 621 / sonda CPI, nie skaler periodontologiczny
B: KLUCZ
C: mutacja=podmiana nazwy na inne narzędzie zachowawcze | kotwica=ekskawator ręczny to realne, często używane narzędzie w stomatologii zachowawczej | granica=[13.2] zalecane narzędzie diagnostyczne to zgłębnik WHO 621 / sonda CPI, nie ekskawator
D: mutacja=podmiana nazwy na inne realne narzędzie periodontologiczne | kotwica=sonda Williamsa jest rzeczywistym, dobrze znanym narzędziem periodontologicznym, więc nazwa brzmi swojsko | granica=[13.2] zalecane narzędzie to zgłębnik WHO 621 / sonda CPI, nie sonda Williamsa
E: mutacja=podmiana na przeciwieństwo (zgłębnik ostry) | kotwica=nazwa „zgłębnik” jest wspólna z prawidłową odpowiedzią, co może mylić | granica=[13.2] zalecany jest zgłębnik tępy, zakończony kuleczką, nie ostry

---
ID: ZAC13-016
TEMAT: ZAC-13
TYP: T-UZUP
POZIOM: średnie

PYTANIE:
Do metod ilościowych oceny zmian próchnicowych, w odróżnieniu od metod jakościowych, nie należy:

A. pomiar wzbudzonej fluorescencji (Diagnodent, QLF)
B. cyfrowa radiografia subtrakcyjna
C. pomiar oporności elektrycznej (ECM) lub impedancji elektrycznej
D. metoda wizualno-dotykowa oparta na ocenie barwy, tekstury i głębokości zmiany
E. metody elektryczne wykorzystujące urządzenia typu CarieScan lub CarieScan Plus, które wykrywają wzrost porowatości zdemineralizowanego szkliwa poprzez pomiar zmniejszającego się wraz z postępem procesu próchnicowego oporu elektrycznego badanej powierzchni

KLUCZ: d

WYJAŚNIENIE:
Metoda wizualno-dotykowa, oparta na subiektywnej ocenie barwy, tekstury i głębokości zmiany, należy do metod jakościowych, nie ilościowych. Do metod ilościowych zalicza się natomiast pomiar wzbudzonej fluorescencji, metody elektryczne (w tym urządzenia typu CarieScan) oraz cyfrową radiografię subtrakcyjną — wszystkie one dostarczają wyniku w postaci liczbowej.

PROJEKT:
encja: przynależność poszczególnych metod diagnostycznych do kategorii metod ilościowych, z metodą wizualno-dotykową jako elementem nienależącym do tej grupy
dowód: [13.3] "a do metod ilościowych: pomiar wzbudzonej fluorescencji (Diagnodent, QLF), metody elektryczne (pomiar oporności ECM IV lub impedancji elektrycznej, CarieScan, CarieScan Plus) oraz cyfrową radiografię subtrakcyjną"
A: mutacja=poprawny element zbioru metod ilościowych | kotwica=zgodny ze źródłem, więc poprawnie należy do metod ilościowych | granica=to stwierdzenie jest prawdziwe, nie jest szukanym wyjątkiem
B: mutacja=poprawny element zbioru metod ilościowych | kotwica=zgodny ze źródłem, więc poprawnie należy do metod ilościowych | granica=to stwierdzenie jest prawdziwe, nie jest szukanym wyjątkiem
C: mutacja=poprawny element zbioru metod ilościowych | kotwica=zgodny ze źródłem, więc poprawnie należy do metod ilościowych | granica=to stwierdzenie jest prawdziwe, nie jest szukanym wyjątkiem
D: KLUCZ
E: mutacja=poprawny, rozbudowany element zbioru metod ilościowych | kotwica=szczegółowy opis mechanizmu brzmi fachowo i wiarygodnie jako element metod ilościowych | granica=to stwierdzenie jest prawdziwe, nie jest szukanym wyjątkiem

---
ID: ZAC13-017
TEMAT: ZAC-13
TYP: T-ZEST
POZIOM: trudne

PYTANIE:
Oceń poprawność stwierdzeń dotyczących zakresu wykrywalności samej metody wizualnej w diagnostyce próchnicy:

1) Metoda wizualna cechuje się wysoką czułością i niską specyficznością.
2) Za jej pomocą wykrywa się zmiany w szkliwie lub szkliwie i zębinie występujące na wolnych powierzchniach gładkich.
3) Tylko niektóre zmiany na powierzchniach stycznych i żujących są wykrywalne tą metodą.
4) Metoda ta pozwala wykryć aktywną i nieaktywną próchnicę korzenia, z ubytkiem lub bez ubytku tkanek.
5) Czasowa separacja zębów pogarsza możliwość oceny powierzchni stycznych tą metodą.

A. 2, 3 i 4
B. 1 i 5
C. tylko 2
D. 2, 4 i 5
E. wszystkie wymienione

KLUCZ: a

WYJAŚNIENIE:
Sama metoda wizualna wykrywa zmiany w szkliwie lub szkliwie i zębinie na wolnych powierzchniach gładkich, tylko niektóre zmiany na powierzchniach stycznych i żujących, a także aktywną i nieaktywną próchnicę korzenia. Jej czułość jest niska, a nie wysoka, przy wysokiej, a nie niskiej specyficzności — to odwrotna relacja niż podana w stwierdzeniu pierwszym. Czasowa separacja zębów nie pogarsza, lecz poprawia możliwość oceny powierzchni stycznych, eliminując ograniczenia wynikające z zasłonięcia tej powierzchni przez sąsiedni ząb.

PROJEKT:
encja: rzeczywisty zakres wykrywalności samej metody wizualnej w zależności od typu powierzchni i lokalizacji zmiany
dowód: [13.4] "Za jej pomocą wykrywa się zmiany w obrębie szkliwa lub szkliwa i zębiny występujące na wolnych powierzchniach gładkich, a tylko niektóre zmiany występujące na powierzchniach stycznych i żujących, próchnicę wtórną połączoną z ubytkiem tkanek oraz aktywną i nieaktywną próchnicę korzenia z ubytkiem lub bez ubytku tkanek."
prawda: 2, 3, 4
fałsz: 1 — [13.4] "Czułość samej oceny wizualnej jest niska, natomiast specyficzność wysoka."; 5 — [13.4] "Dzięki takiemu postępowaniu możliwa jest bezpośrednia ocena wzrokowa powierzchni stycznych zębów i wykrycie początkowych uszkodzeń szkliwa."
A: KLUCZ
B: mutacja=podmiana pozycji 2, 3, 4 na 1, 5 | kotwica=stwierdzenia 1 i 5 brzmią wiarygodnie, bo dotyczą ograniczeń metody wizualnej, co pasuje do ostrożnego, sceptycznego tonu | granica=[13.4] czułość jest niska (nie wysoka), a separacja poprawia (nie pogarsza) ocenę powierzchni stycznych
C: mutacja=usunięcie pozycji 3, 4 | kotwica=pozostawiona pozycja 2 sama w sobie brzmi jak wystarczający, precyzyjny opis zakresu metody | granica=pominięte pozycje 3 i 4 są równie prawdziwe wobec źródła
D: mutacja=podmiana pozycji 3 na 5 | kotwica=stwierdzenie 5 brzmi wiarygodnie, bo separacja i powierzchnie styczne są tematycznie powiązane | granica=[13.4] separacja poprawia, a nie pogarsza możliwość oceny powierzchni stycznych
E: mutacja=dodanie pozycji 1, 5 | kotwica=stwierdzenia 1 i 5 brzmią wiarygodnie i dodają pozorną kompletność do prawdziwego zestawu | granica=[13.4] czułość metody wizualnej jest niska, a separacja zębów poprawia ocenę powierzchni stycznych

---
ID: ZAC13-018
TEMAT: ZAC-13
TYP: T-OCEN
POZIOM: trudne

PYTANIE:
Który z poniższych opisów poprawnie definiuje umowną granicę „bez odwrotu” w rozwoju zmiany próchnicowej?

A. przekroczenie połączenia szkliwno-zębinowego, po którym zniszczone tkanki wymagają odbudowy materiałem
B. pojawienie się pierwszej widocznej klinicznie plamy próchnicowej na powierzchni szkliwa
C. przekroczenie zewnętrznej, najbardziej powierzchownej warstwy szkliwa, jeszcze przed dotarciem zmiany do jego głębszych warstw
D. moment wykrycia zmiany dowolną metodą diagnostyczną — wizualną, radiologiczną lub instrumentalną — niezależnie od jej rzeczywistego zasięgu w tkankach zęba i niezależnie od tego, czy zmiana obejmuje wyłącznie szkliwo, czy sięga już do zębiny
E. utrata połysku i szorstkość powierzchni szkliwa w obrębie zmiany początkowej

KLUCZ: a

WYJAŚNIENIE:
Za punkt „bez odwrotu” w rozwoju próchnicy przyjmuje się przekroczenie połączenia szkliwno-zębinowego — dopiero wtedy destrukcji nie można już zatrzymać, a zniszczone tkanki wymagają odbudowy materiałem. Samo pojawienie się plamy próchnicowej na etapie zmiany ograniczonej do szkliwa jest jeszcze odwracalne, podobnie jak przekroczenie tylko zewnętrznej warstwy szkliwa. Moment wykrycia zmiany zależy od zastosowanej metody diagnostycznej i sam w sobie nie decyduje o nieodwracalności procesu.

PROJEKT:
encja: definicja umownej granicy „bez odwrotu” w rozwoju zmiany próchnicowej jako przekroczenia połączenia szkliwno-zębinowego
dowód: [13.1] "Za punkt „bez odwrotu”, tj. zaawansowanie, w którym nie można już zatrzymać destrukcji i zniszczone tkanki wymagają odbudowy materiałem, przyjmuje się przekroczenie połączenia szkliwno-zębinowego."
A: KLUCZ
B: mutacja=podmiana granicy na pojawienie się plamy próchnicowej | kotwica=plama próchnicowa jest pierwszym klinicznie widocznym objawem, więc brzmi jak naturalny punkt odniesienia | granica=[13.1] na etapie plamy próchnicowej można jeszcze stworzyć warunki sprzyjające jej zatrzymaniu, więc to nie jest granica bez odwrotu
C: mutacja=podmiana granicy na przekroczenie zewnętrznej warstwy szkliwa | kotwica=przekroczenie jakiejkolwiek warstwy szkliwa brzmi jak wiarygodny kandydat na granicę nieodwracalności | granica=[13.1] granicą bez odwrotu jest przekroczenie połączenia szkliwno-zębinowego, nie samej zewnętrznej warstwy szkliwa
D: mutacja=podmiana granicy na moment wykrycia zmiany dowolną metodą, z rozbudowanym uzasadnieniem | kotwica=powiązanie wykrycia zmiany z decyzją terapeutyczną brzmi klinicznie praktyczne i wiarygodne | granica=[13.1] granica bez odwrotu zależy od rzeczywistego zasięgu zmiany w tkankach, nie od faktu jej wykrycia
E: mutacja=podmiana granicy na cechę morfologiczną szkliwa | kotwica=utrata połysku i szorstkość to realne cechy opisujące aktywność zmiany, więc brzmią wiarygodnie w sąsiednim kontekście | granica=[13.1] granicą bez odwrotu jest przekroczenie połączenia szkliwno-zębinowego, nie cecha wyglądu powierzchni szkliwa

---
ID: ZAC13-019
TEMAT: ZAC-13
TYP: T-OCEN
POZIOM: średnie

PYTANIE:
Wskaż stwierdzenie prawdziwe dotyczące celu diagnostyki próchnicy z perspektywy klinicysty:

A. samo wykrycie zmiany próchnicowej jest równoznaczne z pełną diagnozą kliniczną, niezależną od dalszej oceny jej zasięgu
B. wyłącznym celem badania jest ustalenie, czy pacjent wymaga leczenia inwazyjnego, bez konieczności różnicowania zasięgu zmiany
C. oprócz wykrycia zmiany klinicysta musi określić jej zasięg, czyli rozstrzygnąć, czy ogranicza się do szkliwa, czy obejmuje już zębinę
D. rozpoznanie jakościowe i ilościowe zmiany są względem siebie tożsame i stosowane wymiennie w praktyce klinicznej
E. ocena zasięgu zmiany ma znaczenie wyłącznie w badaniach naukowych i nie wpływa na wybór postępowania klinicznego

KLUCZ: c

WYJAŚNIENIE:
Dla klinicysty samo wykrycie zmiany próchnicowej to za mało — konieczne jest też określenie jej zasięgu, czyli rozstrzygnięcie, czy ogranicza się do szkliwa (zmiana odwracalna), czy obejmuje już zębinę (uszkodzenie nieodwracalne, wymagające wypełnienia). Utożsamianie samego wykrycia z pełną diagnozą, ograniczanie celu badania wyłącznie do kwalifikacji do leczenia inwazyjnego czy traktowanie rozpoznania jakościowego i ilościowego jako tożsamych pomija to rozróżnienie, które ma bezpośrednie znaczenie dla wyboru dalszego postępowania.

PROJEKT:
encja: cel diagnostyki próchnicy z perspektywy klinicysty, obejmujący zarówno wykrycie zmiany, jak i określenie jej zasięgu
dowód: [13.3] "Dla klinicysty oprócz wykrycia zmiany próchnicowej istotne jest określenie jej zasięgu, czyli stwierdzenie, czy ogranicza się tylko do szkliwa, a zatem jest odwracalna, czy też obejmuje zębinę, stanowiąc uszkodzenie nieodwracalne i wymagające wypełnienia."
A: mutacja=fałszywe utożsamienie wykrycia z pełną diagnozą | kotwica=brzmi jak uproszczenie, które mogłoby wydawać się logiczne dla osoby spoza zawodu | granica=[13.3] klinicysta musi dodatkowo określić zasięg zmiany, więc samo wykrycie nie wystarcza
B: mutacja=zawężenie celu do kwalifikacji do leczenia inwazyjnego | kotwica=decyzja o leczeniu inwazyjnym jest realnym elementem postępowania, więc brzmi wiarygodnie jako jedyny cel | granica=[13.3] ustalenie zasięgu (szkliwo vs zębina) jest odrębnym, wprost wymienionym celem badania
C: KLUCZ
D: mutacja=fałszywe utożsamienie rozpoznania jakościowego i ilościowego | kotwica=oba pojęcia dotyczą tego samego procesu diagnostycznego, więc łatwo je pomylić jako tożsame | granica=[13.3] rozpoznanie jakościowe i ilościowe są opisane jako odrębne, kontrastowe podejścia, nie jako tożsame
E: mutacja=ograniczenie znaczenia oceny zasięgu do badań naukowych | kotwica=brzmi jak ostrożne zawężenie zastosowania praktycznego do kontekstu akademickiego | granica=[13.3] ocena zasięgu zmiany jest wprost powiązana z wyborem postępowania klinicznego (odwracalne vs wymagające wypełnienia)

---

```

Teraz audyt.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Edit]_

_[Claude used Edit]_

Teraz ZAC13-015 (klucz za długi) i ZAC13-017 (zły zestaw kombinacji T-ZEST — muszę podmienić na dosłowny wynik z zest_buildera).

_[Claude used Edit]_

_[Claude used Edit]_

Teraz naprawiam ZAC13-017 — całkowicie zły zestaw opcji T-ZEST, muszę podmienić na dosłowną kombinację nr 6 z generatora.

_[Claude used Edit]_

_[Claude used Edit]_

Teraz ponowny audyt, żeby sprawdzić błędy twarde i zobaczyć co zostało z ostrzeżeń.

_[Claude used Bash]_

_[Claude used Edit]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

Kontynuuję dla pytań 006-011.

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

Kontynuuję dla pytań 011-015.

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

Ostatnia partia dla pytań 016-019.

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

Jeszcze brakujące pytania (004, 007, 012, 017) bez pogrubień.

_[Claude used Edit]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

All already bolded. Teraz sprawdzam brakujące (001, 002, 003, 013, 014, 016, 018 - upewniam się, że wszystkie mają pogrubienia) i uruchamiam pełny audyt ponownie.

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

_[Claude used Bash]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Bash]_

_[Claude used Edit]_

Teraz ponowny audyt i weryfikacja źródła.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Wszystkie kompletne. Teraz `apply_plan.py`.

_[Claude used Bash]_

Krok 8 — ponowny audyt i weryfikacja po permutacji (nieopcjonalny).

_[Claude used Bash]_

Nadal 0 błędów twardych po permutacji (letters przestawione, ale flagi konsekwentnie na tych samych, celowych dystraktorach). Weryfikacja źródła i rejestr jeszcze raz na pliku finalnym.

_[Claude used Bash]_

Czysto. Krok 9 — walidacja i eksport SQL, potem arkusz ślepej recenzji.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Tura 1 gotowa i czysta. Przechodzę do Tury 2.

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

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

_[Claude used Bash]_

All confirmed exact. Continuing to verify remaining quotes for rows 10–23.

_[Claude used Bash]_

All confirmed. Continuing with remaining rows' quotes.

_[Claude used Bash]_

All confirmed. Now checking remaining quotes for rows 7, 11, 14, 15, 16, 20, 22, 23.

_[Claude used Bash]_

_[Claude used Bash]_

Capital "Ma" not "ma" — noted. Now checking remaining rows 16, 20, 22, 23 quotes.

_[Claude used Bash]_

All confirmed. Now checking rows 22 and 23 quotes.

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

_[Claude used Bash]_

**Claude created `zac13-t2-batch01.txt`**

```
ID: ZAC13-020
TEMAT: ZAC-13
TYP: T-OCEN
POZIOM: średnie

PYTANIE:
Który z wymienionych aparatów diagnostycznych emituje czerwone światło lasera diodowego o długości fali 655 nm i przedstawia wynik pomiaru jako niemianowaną wartość liczbową od 0 do 99?

A. Aparat QLF
B. Elektroniczny miernik ECM
C. Aparat Diagnodent
D. Urządzenie CarieScan Pro
E. Aparat wykorzystujący cyfrową radiografię subtrakcyjną

KLUCZ: c

WYJAŚNIENIE:
**Diagnodent** wykorzystuje czerwone światło lasera diodowego o długości fali **655 nm**, kierowane na ząb za pomocą sondy dobranej do badanej powierzchni, a wynik pomiaru przedstawiany jest cyfrowo jako niemianowana wartość od 0 do 99, obejmująca zarówno odczyt bieżący, jak i wartość maksymalną. Aparat **QLF** działa na innej zasadzie fluorescencyjnej — wykorzystuje niebieskie światło o długości fali 488 nm, natomiast **ECM** i **CarieScan** opierają się na pomiarze elektrycznym, a nie optycznym, więc żaden z nich nie odpowiada opisanym parametrom.

PROJEKT:
encja: identyfikacja aparatu Diagnodent na podstawie parametrów technicznych (długość fali światła, sposób prezentacji wyniku)
dowód: [13.10] "Emitowane przez urządzenie czerwone światło lasera diodowego (655 nm) jest kierowane na ząb za pomocą odpowiedniej dla danej powierzchni sondy."
A: mutacja=podmiana identyfikowanego aparatu na QLF | kotwica=QLF jest też metodą fluorescencyjną, więc łatwo pomylić oba aparaty | granica=[13.10] QLF wykorzystuje niebieskie światło 488 nm, nie czerwone 655 nm
B: mutacja=podmiana identyfikowanego aparatu na ECM | kotwica=ECM jest równie znanym urządzeniem diagnostycznym z tego rozdziału | granica=[13.11] ECM wykorzystuje pomiar elektryczny, nie światło lasera
C: KLUCZ
D: mutacja=podmiana identyfikowanego aparatu na CarieScan Pro | kotwica=CarieScan Pro jest opisany jako nowoczesne urządzenie diagnostyczne o wysokiej dokładności | granica=[13.11] CarieScan opiera się na pomiarze impedancji elektrycznej, nie na świetle lasera
E: mutacja=podmiana identyfikowanego aparatu na metodę radiografii subtrakcyjnej | kotwica=obie metody dają wynik w postaci cyfrowej, co brzmi podobnie | granica=[13.11] radiografia subtrakcyjna porównuje piksele dwóch radiogramów, nie emituje światła lasera

---
ID: ZAC13-021
TEMAT: ZAC-13
TYP: T-UZUP
POZIOM: średnie

PYTANIE:
Wskaż prawidłowo dobraną parę metoda diagnostyczna – parametr techniczny:

A. ECM – prąd o natężeniu poniżej 0,3 μA i częstotliwości 23,3 Hz
B. EIS – prąd stały o natężeniu poniżej 0,3 μA
C. QLF – czerwone światło lasera o długości fali 655 nm
D. Diagnodent – niebieskie światło o długości fali 488 nm
E. FOTI – światłowód o średnicy 2 mm i światło o natężeniu ok. 500 luksów, a więc parametry wyraźnie odbiegające od wartości standardowo stosowanych w klasycznej metodzie transiluminacji światłowodowej

KLUCZ: a

WYJAŚNIENIE:
Aparat **ECM (Electronic Caries Monitor)** pracuje przy ściśle określonych parametrach prądu — natężeniu poniżej **0,3 μA** i częstotliwości **23,3 Hz**. Metoda **EIS** opiera się na prądzie zmiennym o zmiennej częstotliwości, a nie na prądzie stałym, natomiast długości fal 655 nm i 488 nm są przypisane odpowiednio do **Diagnodentu** i **QLF** — w opcjach C i D wartości te zostały celowo zamienione miejscami. Parametry światłowodu w metodzie **FOTI** (średnica 0,5 mm, ok. 2000 luksów) również nie odpowiadają wartościom podanym w dystraktorze E.

PROJEKT:
encja: dopasowanie metody diagnostycznej do jej rzeczywistego parametru technicznego (prąd, długość fali światła, parametry światłowodu)
dowód: [13.11] "wykorzystujący prąd o natężeniu < 0,3 μA i częstotliwości 23,3 Hz"
A: KLUCZ
B: mutacja=podmiana EIS na prąd stały o tym samym natężeniu co ECM | kotwica=natężenie 0,3 μA rzeczywiście pojawia się w tym rozdziale, więc brzmi znajomo | granica=[13.11] EIS opiera się na prądzie zmiennym o zmiennej częstotliwości, nie na prądzie stałym, a wartość 0,3 μA dotyczy aparatu ECM
C: mutacja=zamiana długości fali między QLF a Diagnodentem | kotwica=obie wartości (655 nm, 488 nm) pochodzą z tego samego akapitu, więc łatwo je pomylić | granica=[13.10] 655 nm jest parametrem Diagnodentu, nie QLF
D: mutacja=zamiana długości fali między Diagnodentem a QLF | kotwica=jak wyżej, odwrotne przypisanie tej samej pary wartości | granica=[13.10] 488 nm jest parametrem QLF, nie Diagnodentu
E: mutacja=podmiana parametrów FOTI na inne liczby | kotwica=światłowód i luksy to rzeczywiste parametry FOTI, więc konkretne liczby brzmią wiarygodnie | granica=[13.10] FOTI wykorzystuje światłowód o średnicy 0,5 mm i światło ok. 2000 luksów, nie wartości podane w opcji E

---
ID: ZAC13-022
TEMAT: ZAC-13
TYP: T-OCEN
POZIOM: trudne

PYTANIE:
Cecha, która błędnie opisuje różnicę między aktywną a zatrzymaną próchnicą korzenia, to stwierdzenie, że:

A. barwa zmiany decyduje o jej aktywności

B. aktywna próchnica korzenia ma szorstką, matową powierzchnię

C. aktywna zmiana cechuje się umiejscowieniem przydziąsłowym

D. zatrzymana próchnica korzenia ma gładką, błyszczącą powierzchnię

E. tekstura aktywnej zmiany bywa skórzasta lub miękka, co odróżnia ją od zmiany zatrzymanej niezależnie od jej umiejscowienia względem brzegu dziąsłowego

KLUCZ: a

WYJAŚNIENIE:
O aktywności próchnicy korzenia rozstrzygają cechy **teksturalne i lokalizacyjne** powierzchni — szorstkość, matowość, konsystencja skórzasta lub miękka oraz umiejscowienie przydziąsłowe, a nie sama **barwa** zmiany, która może być identyczna w obu stanach. Zmiana zatrzymana ma natomiast **gładką, błyszczącą** powierzchnię. Dlatego przypisywanie barwie roli wyznacznika aktywności jest błędem klinicznym — kolor pomaga opisać zmianę, ale nie rozstrzyga o jej stanie.

PROJEKT:
encja: cechy różnicujące aktywną i zatrzymaną próchnicę korzenia, w tym błędne przypisanie roli rozstrzygającej barwie zmiany
dowód: [13.9] "Kolor zmiany nie decyduje o jej aktywności."
A: KLUCZ
B: mutacja=brak, stwierdzenie prawdziwe wprost | kotwica=(nie dotyczy — stwierdzenie prawdziwe) | granica=(nie dotyczy)
C: mutacja=brak, stwierdzenie prawdziwe wprost | kotwica=(nie dotyczy — stwierdzenie prawdziwe) | granica=(nie dotyczy)
D: mutacja=brak, stwierdzenie prawdziwe wprost | kotwica=(nie dotyczy — stwierdzenie prawdziwe) | granica=(nie dotyczy)
E: mutacja=brak, stwierdzenie prawdziwe wprost, rozbudowane o kontrast z lokalizacją | kotwica=(nie dotyczy — stwierdzenie prawdziwe) | granica=(nie dotyczy)

---
ID: ZAC13-023
TEMAT: ZAC-13
TYP: T-OCEN
POZIOM: średnie

PYTANIE:
Wskaż minimalny ubytek substancji mineralnej szkliwa, jaki musi wystąpić, aby zmiana próchnicowa była dostrzegalna na radiogramie:

A. 5–10%, czyli poziom odpowiadający dopiero najwcześniejszej, przedklinicznej fazie demineralizacji podpowierzchniowej niewidocznej żadną inną metodą diagnostyczną
B. 10–15%
C. 15–20%
D. 20–30%
E. 30–50%

KLUCZ: d

WYJAŚNIENIE:
Zmiana demineralizacyjna staje się widoczna na zdjęciu rentgenowskim dopiero, gdy utrata substancji mineralnych sięgnie co najmniej **20–30%** — dopiero wówczas zwiększona przepuszczalność promieni rentgenowskich daje dostrzegalne zaciemnienie na filmie. Oznacza to, że rzeczywisty zasięg zmiany stwierdzanej radiologicznie jest w praktyce **większy**, niż sugeruje sam obraz, ponieważ wcześniejsze, mniej zaawansowane stadia demineralizacji pozostają radiologicznie nieme.

PROJEKT:
encja: minimalny procentowy ubytek substancji mineralnej wymagany do radiologicznej widoczności zmiany próchnicowej
dowód: [13.10] "aby zmiana była dostrzegalna radiologicznie, utrata substancji mineralnych musi wynosić przynajmniej 20–30%"
A: mutacja=podmiana wartości na znacznie niższy zakres | kotwica=niska wartość brzmi wiarygodnie jako próg „wczesnego wykrycia” | granica=[13.10] przyjęty próg to 20–30%, nie 5–10%
B: mutacja=podmiana wartości na sąsiedni niższy zakres | kotwica=wartość bliska poprawnej, więc łatwa do pomylenia | granica=[13.10] przyjęty próg to 20–30%, nie 10–15%
C: mutacja=podmiana wartości na sąsiedni niższy zakres | kotwica=wartość bezpośrednio sąsiadująca z poprawną | granica=[13.10] przyjęty próg to 20–30%, nie 15–20%
D: KLUCZ
E: mutacja=podmiana wartości na sąsiedni wyższy zakres | kotwica=wartość bezpośrednio sąsiadująca z poprawną od góry | granica=[13.10] przyjęty próg to 20–30%, nie 30–50%

---
ID: ZAC13-024
TEMAT: ZAC-13
TYP: T-UZUP
POZIOM: trudne

PYTANIE:
Który z poniższych ciągów poprawnie opisuje kolejność weryfikacji, czy przejaśnienie widoczne na radiogramie w okolicy szyjkowej zęba jest artefaktem pasma Macha, czy rzeczywistą zmianą próchnicową?

1) zauważenie przejaśnienia przy połączeniu szkliwno-zębinowym
2) zakrycie szkliwa, np. palcem
3) ocena, czy przepuszczalność zniknęła, czy się utrzymała
4) rozpoznanie: zniknięcie oznacza pasmo Macha, utrzymanie się — zmianę próchnicową

A. 2 → 1 → 3 → 4
B. 1 → 3 → 2 → 4
C. 3 → 2 → 1 → 4
D. 2 → 3 → 1 → 4, ponieważ zakrycie szkliwa powinno zgodnie z procedurą różnicowania poprzedzać samo zauważenie przejaśnienia, aby wyeliminować błąd obserwatora już na etapie wstępnej oceny radiogramu
E. 1 → 2 → 3 → 4

KLUCZ: e

WYJAŚNIENIE:
Różnicowanie pasma Macha od rzeczywistej zmiany próchnicowej zaczyna się od **zauważenia przejaśnienia** na radiogramie, po czym zakrywa się szkliwo (np. palcem) i obserwuje, czy złudzenie **zniknie** — co świadczy o artefakcie — czy się **utrzyma**, co wskazuje na prawdziwą zmianę. Kolejność jest logiczna i nieodwracalna: nie można ocenić zaniku przepuszczalności (krok 3), zanim się jej nie zasłoni (krok 2), a zasłonięcia nie da się wykonać, zanim przejaśnienia się w ogóle nie zauważy (krok 1).

PROJEKT:
encja: kolejność postępowania różnicującego artefakt pasma Macha od rzeczywistej zmiany próchnicowej na radiogramie
dowód: [13.10] "Jeśli po zakryciu szkliwa (np. za pomocą palca) ta przepuszczalność zniknie, znaczy to, że jest wywołana efektem pasma Macha, a gdy pozostanie – że jej przyczyną jest zmiana próchnicowa."
A: mutacja=przestawienie kroku 2 przed 1 | kotwica=brzmi jak logiczna, uporządkowana sekwencja czterech kroków | granica=[13.10] zakrycie szkliwa jest reakcją na zauważone przejaśnienie, więc musi je poprzedzać zauważenie, nie odwrotnie
B: mutacja=przestawienie kroku 3 przed 2 | kotwica=ocena i zakrycie brzmią jak czynności bliskie sobie w czasie | granica=[13.10] ocenić zanik przepuszczalności można dopiero po zakryciu szkliwa, nie przed nim
C: mutacja=rozpoczęcie od kroku 3 | kotwica=brzmi jak wersja zaczynająca się od razu od oceny wyniku | granica=[13.10] ocena (krok 3) wymaga wcześniejszego zakrycia szkliwa (krok 2) i zauważenia przejaśnienia (krok 1)
D: mutacja=przestawienie kroku 2 przed 3 z dodanym uzasadnieniem odwracającym logikę procedury | kotwica=dodane uzasadnienie brzmi na pierwszy rzut oka fachowo i metodycznie | granica=[13.10] zakrycie szkliwa jest reakcją na zauważone przejaśnienie, nie krokiem poprzedzającym jego zauważenie
E: KLUCZ

---
ID: ZAC13-025
TEMAT: ZAC-13
TYP: T-UZUP
POZIOM: łatwe

PYTANIE:
W jakiej dekadzie XX wieku podjęto pierwsze próby wykorzystania pomiarów elektrycznych w diagnostyce próchnicy, korzystając wówczas z prądu stałego, który powodował artefakty polaryzacyjne?

A. lata 30.
B. lata 40.
C. lata 60.
D. lata 70.
E. lata 50.

KLUCZ: e

WYJAŚNIENIE:
Pierwsze próby zastosowania pomiarów **elektrycznych** w diagnostyce próchnicy sięgają **lat 50. XX wieku**, jednak stosowany wówczas prąd stały powodował powstawanie **artefaktów polaryzacyjnych**, co uniemożliwiało wykorzystanie wyników w praktyce klinicznej. Dopiero zastosowanie prądu **zmiennego** przyniosło wiarygodne rezultaty, a w latach 80. powstały pierwsze urządzenia oparte na stałym przedziale częstotliwości, z których wywodzi się późniejszy aparat ECM.

PROJEKT:
encja: dekada, w której podjęto pierwsze próby elektrycznej diagnostyki próchnicy prądem stałym
dowód: [13.11] "Pierwsze próby wykorzystania pomiarów elektrycznych w diagnostyce próchnicy datują się na lata 50. XX wieku."
A: mutacja=podmiana dekady na wcześniejszą | kotwica=brzmi jak wiarygodna, wczesna dekada rozwoju techniki medycznej | granica=[13.11] pierwsze próby datuje się na lata 50., nie lata 30.
B: mutacja=podmiana dekady na wcześniejszą, bliższą poprawnej | kotwica=dekada bezpośrednio sąsiadująca z poprawną | granica=[13.11] pierwsze próby datuje się na lata 50., nie lata 40.
C: mutacja=podmiana dekady na późniejszą, bliższą poprawnej | kotwica=dekada bezpośrednio sąsiadująca z poprawną | granica=[13.11] pierwsze próby datuje się na lata 50., nie lata 60.
D: mutacja=podmiana dekady na późniejszą | kotwica=dekada myląca z okresem powstania urządzeń opartych na stałej częstotliwości (lata 80.) | granica=[13.11] pierwsze próby datuje się na lata 50., a nie na lata 70.
E: KLUCZ

---
ID: ZAC13-026
TEMAT: ZAC-13
TYP: T-UZUP
POZIOM: trudne

PYTANIE:
Do gabinetu zgłasza się ciężarna pacjentka ze stłoczeniem zębów przednich w szczęce. Lekarz chce ocenić powierzchnie styczne pod kątem wczesnej próchnicy, chce uniknąć promieniowania rentgenowskiego, a jednocześnie zdjęcia skrzydłowo-zgryzowe u tej pacjentki dawałyby obraz zachodzących na siebie koron zębów stłoczonych. Którą metodę powinien zastosować?

A. Zdjęcie skrzydłowo-zgryzowe wykonane techniką kąta prostego
B. Elektroniczny pomiar oporności (ECM)
C. Metodę transiluminacji światłowodowej (FOTI)
D. Cyfrową radiografię subtrakcyjną
E. Separator ortodontyczny z oceną wzrokową wycisku po kilku dniach

KLUCZ: c

WYJAŚNIENIE:
Metoda **FOTI** (transiluminacja światłowodowa) ma szczególne zastosowanie właśnie przy **stłoczeniach zębów**, ponieważ zdjęcia skrzydłowo-zgryzowe dają w takich przypadkach obraz zachodzących na siebie koron, oraz u **kobiet w ciąży**, gdzie zależy nam na uniknięciu promieniowania rentgenowskiego. Pozostałe metody albo nadal wykorzystują promieniowanie (A, D), albo nie są dedykowane ocenie powierzchni stycznych w tym kontekście klinicznym (B), albo są znacznie wolniejsze i mniej praktyczne niż transiluminacja (E).

PROJEKT:
encja: dobór metody diagnostycznej powierzchni stycznych u pacjentki w ciąży ze stłoczeniem zębów przednich, z wykluczeniem promieniowania rentgenowskiego
dowód: [13.12] "Ma szczególne zastosowanie przy stłoczeniach zębów, gdyż zdjęcia skrzydłowo-zgryzowe dają obraz zachodzących na siebie koron zębów, oraz u kobiet w ciąży."
A: mutacja=podmiana metody na inny wariant radiogramu | kotwica=technika kąta prostego brzmi jak metoda precyzyjniejsza od standardowego zdjęcia | granica=[13.12] każde zdjęcie rentgenowskie wiąże się z promieniowaniem, którego u ciężarnej należy unikać
B: mutacja=podmiana metody na pomiar elektryczny | kotwica=ECM jest metodą nieinwazyjną, więc brzmi jak rozsądna alternatywa | granica=[13.11] ECM nie jest dedykowany ocenie powierzchni stycznych ani sytuacjom ze stłoczeniem zębów
C: KLUCZ
D: mutacja=podmiana metody na radiografię subtrakcyjną | kotwica=metoda cyfrowa brzmi nowocześnie i bezpiecznie | granica=[13.11] radiografia subtrakcyjna nadal wykorzystuje promieniowanie rentgenowskie
E: mutacja=podmiana metody na separator ortodontyczny | kotwica=separacja zębów jest realną metodą oceny powierzchni stycznych opisaną w tym rozdziale | granica=[13.12] separacja wymaga kilku dni oczekiwania, co nie odpowiada potrzebie szybkiej oceny bez promieniowania

---
ID: ZAC13-027
TEMAT: ZAC-13
TYP: T-ZEST
POZIOM: trudne

PYTANIE:
Oceń poprawność stwierdzeń dotyczących aktywności próchnicy w koronie (kody CARS) oraz próchnicy korzenia:

1) Zmiany próchnicowe w koronie z kodami 1, 2 lub 3 są uznawane za aktywne, gdy szkliwo jest nieprzezierne, białawe/żółtawe, matowe i szorstkie, a zmiana znajduje się w miejscu zalegania płytki.
2) Zmiana z kodem 4 jest na ogół zawsze aktywna.
3) Aktywna próchnica korzenia cechuje się szorstką, matową powierzchnią o teksturze skórzastej lub miękkiej i umiejscowieniem przydziąsłowym.
4) O aktywności zmiany próchnicowej korzenia nie decyduje jej barwa.
5) Zatrzymana próchnica korzenia ma matową, szorstką powierzchnię podobną do zmiany aktywnej.

A. 2, 4 i 5
B. 2, 3, 4 i 5
C. 3 i 4
D. 1, 2, 3 i 4
E. 1, 2, 3 i 5

KLUCZ: d

WYJAŚNIENIE:
Aktywność zmiany próchnicowej — czy to w **koronie**, czy w **korzeniu** — rozpoznaje się po zestawie cech wizualnych i teksturalnych: nieprzezierność, matowość i szorstkość szkliwa dla kodów 1–3, niemal stała aktywność kodu 4, a dla korzenia szorstka, skórzasta lub miękka powierzchnia przy dziąśle. Kluczowe jest to, że **barwa** zmiany nie rozstrzyga o jej aktywności, w przeciwieństwie do tekstury i błyszczenia powierzchni. Zmiana zatrzymana ma powierzchnię **gładką i błyszczącą**, a nie matową, dlatego stwierdzenie 5 jest fałszywe.

PROJEKT:
encja: cechy różnicujące aktywną i nieaktywną (zatrzymaną) próchnicę w koronie (kody CARS) i w korzeniu
dowód: [13.8] "Zmiany próchnicowe w koronie z kodami 1, 2 lub 3 są aktywne, gdy szkliwo jest nieprzezierne, białawe/żółtawe, z utratą połysku i szorstkie, i gdy zmiany znajdują się w miejscu zalegania płytki."
prawda: 1, 2, 3, 4
fałsz: 5 — [13.9] "Natomiast zatrzymana ma gładką, błyszczącą powierzchnię."
A: mutacja=usunięcie pozycji 1, 3 i dodanie pozycji 5 | kotwica=pozostawione pozycje 2 i 4 same w sobie brzmią wiarygodnie i kompletnie | granica=[13.8] pominięte pozycje 1 i 3 są równie prawdziwe, a dodana pozycja 5 jest fałszywa
B: mutacja=usunięcie pozycji 1 i dodanie pozycji 5 | kotwica=cztery z pięciu pozycji tworzą pozornie spójny, obszerny zestaw | granica=[13.8] pominięta pozycja 1 jest równie prawdziwa, a dodana pozycja 5 jest fałszywa
C: mutacja=usunięcie pozycji 1, 2 | kotwica=pozostałe dwie pozycje dotyczą korzenia i brzmią spójnie razem | granica=[13.8] pominięte pozycje 1 i 2 są równie prawdziwe wobec źródła
D: KLUCZ
E: mutacja=podmiana pozycji 4 na 5 | kotwica=pozycja 5 brzmi wiarygodnie, bo opisuje próchnicę korzenia podobnym językiem co pozycja 3 | granica=[13.9] zatrzymana zmiana ma powierzchnię gładką i błyszczącą, nie matową i szorstką

---
ID: ZAC13-028
TEMAT: ZAC-13
TYP: T-ZEST
POZIOM: trudne

PYTANIE:
Oceń poprawność stwierdzeń dotyczących interpretacji radiogramów w diagnostyce próchnicy:

1) Przejaśnienie przyszyjkowe jest zawsze objawem rzeczywistej próchnicy korzenia i nie ustępuje przy zmianie kąta ekspozycji zdjęcia.
2) Pasmo Macha jest złudzeniem optycznym powstającym na granicy tkanek o różnej gęstości, np. szkliwa i zębiny, mogącym imitować próchnicę.
3) Radiografia cyfrowa zwiększa dawkę napromieniowania pacjenta w porównaniu z klasycznym zdjęciem RTG.
4) W systemach radiografii cyfrowej, takich jak Digora czy Denoptix, tradycyjny film zastępuje się fotoczułymi płytkami fosforowymi lub przyrządami ze sprzężeniem ładunkowym.
5) Aby zmiana próchnicowa była dostrzegalna radiologicznie, utrata substancji mineralnych musi wynosić co najmniej 20–30%.

A. 1 i 2
B. 1, 4 i 5
C. 2 i 5
D. 2 i 3
E. 1, 2, 4 i 5

KLUCZ: c

WYJAŚNIENIE:
Interpretację radiogramu komplikują dwa zjawiska: **przejaśnienie przyszyjkowe**, będące artefaktem eliminowanym przez zmianę kąta ekspozycji, oraz **pasmo Macha** — złudzenie optyczne na granicy tkanek o różnej gęstości, które może imitować próchnicę. Do widoczności zmiany radiologicznie potrzeba co najmniej **20–30%** utraty substancji mineralnej. Radiografia cyfrowa nie zwiększa, lecz **zmniejsza** dawkę napromieniowania, dlatego stwierdzenie 3 jest fałszywe, mimo że opis systemów Digora i Denoptix (stwierdzenie 4) jest prawdziwy.

PROJEKT:
encja: interpretacja artefaktów radiologicznych (pasmo Macha, przejaśnienie przyszyjkowe) oraz cechy radiografii cyfrowej i progu widoczności zmiany
dowód: [13.10] "Pasmo Macha jest optyczną iluzją dającą wrażenie wzrostu przepuszczalności na promieniowanie przy połączeniu tkanek o różnej gęstości, takich jak szkliwo i zębina."
prawda: 2, 5
fałsz: 1 — [13.10] "Wykonanie zdjęcia RTG pod innym kątem eliminuje to zjawisko."; 3 — [13.10] "została zmniejszona dawka napromieniowania i zniknęły błędy wynikające z technicznej obróbki filmu"
A: mutacja=usunięcie pozycji 5 | kotwica=pozycje 1 i 2 dotyczą tych samych dwóch artefaktów radiologicznych, więc brzmią jak spójna para | granica=[13.10] pozycja 1 jest fałszywa, a pominięta pozycja 5 jest prawdziwa
B: mutacja=podmiana pozycji 2 na 1, dodanie pozycji 4 | kotwica=pozycje 1, 4 i 5 wszystkie dotyczą techniki radiologicznej, więc brzmią spójnie razem | granica=[13.10] pozycja 1 jest fałszywa, a pozycja 4, choć prawdziwa, nie jest częścią poprawnego zestawu
C: KLUCZ
D: mutacja=podmiana pozycji 5 na 3 | kotwica=pozycje 2 i 3 obie dotyczą technicznych aspektów radiografii, więc brzmią spójnie | granica=[13.10] pozycja 3 jest fałszywa — radiografia cyfrowa zmniejsza, nie zwiększa dawkę
E: mutacja=dodanie pozycji 1 i 4 do prawdziwej pary | kotwica=cztery z pięciu pozycji tworzą pozornie obszerny, wiarygodny zestaw | granica=[13.10] pozycja 1 jest fałszywa, a pozycja 4, choć prawdziwa, nie należy do poprawnego zestawu

---
ID: ZAC13-029
TEMAT: ZAC-13
TYP: T-ZEST
POZIOM: trudne

PYTANIE:
Oceń poprawność stwierdzeń dotyczących metod FOTI, DI-FOTI, QLF i Diagnodent:

1) Metoda FOTI wykorzystuje światłowód o średnicy 0,5 mm i światło o natężeniu ok. 2000 luksów.
2) W metodzie DI-FOTI brak jest oceny ilościowej obrazu, dlatego ocena pozostaje subiektywna.
3) Aparat QLF wykorzystuje czerwone światło lasera diodowego o długości fali 655 nm.
4) Diagnodent wykrywa zmiany próchnicowe na głębokości do 400 μm.
5) Wykrycie zmiany próchnicowej metodą DI-FOTI sięga 92% na powierzchni żującej i 80% na powierzchni stycznej, sygnalizowane sygnałem dźwiękowym i wizualnym.

A. 3, 4 i 5
B. tylko 1
C. 1 i 5
D. 2, 3 i 5
E. 1, 2 i 5

KLUCZ: e

WYJAŚNIENIE:
Metoda **FOTI** wykorzystuje cienki światłowód (0,5 mm) i światło o natężeniu ok. 2000 luksów, a jej cyfrowa odmiana **DI-FOTI** nie daje oceny ilościowej, więc pozostaje subiektywna, choć skutecznie sygnalizuje zmianę dźwiękiem i obrazem z czułością 92% na powierzchni żującej i 80% na stycznej. Parametry światła bywają jednak mylone między aparatami fluorescencyjnymi: to **QLF** korzysta z niebieskiego światła 488 nm, a nie czerwonego 655 nm, które jest domeną **Diagnodentu**, natomiast to właśnie QLF, a nie Diagnodent, sięga głębokości 400 μm.

PROJEKT:
encja: parametry techniczne i skuteczność diagnostyczna metod transiluminacyjnych (FOTI, DI-FOTI) oraz fluorescencyjnych (QLF, Diagnodent)
dowód: [13.10] "W metodzie FOTI wykorzystuje się światłowód o średnicy 0,5 mm i światło o natężeniu ok. 2000 luksów."
prawda: 1, 2, 5
fałsz: 3 — [13.10] "niebieskie światło o długości fali 488 nm"; 4 — [13.10] "Wykrywa się początkowe zmiany próchnicowe (o głębokości do 400 μm)"
A: mutacja=usunięcie pozycji 1, 2, dodanie pozycji 3, 4 | kotwica=pozycje 3, 4 i 5 wszystkie dotyczą aparatów fluorescencyjnych, więc brzmią spójnie razem | granica=[13.10] pozycje 3 i 4 są fałszywe wobec przypisania parametrów innym aparatom
B: mutacja=usunięcie pozycji 2, 5 | kotwica=pozostawiona pojedyncza pozycja o parametrach FOTI brzmi jak bezpiecznie ograniczony wybór | granica=[13.10] pominięte pozycje 2 i 5 są równie prawdziwe wobec źródła
C: mutacja=usunięcie pozycji 2 | kotwica=pozycje 1 i 5 obie dotyczą skuteczności metody FOTI/DI-FOTI, więc brzmią spójnie | granica=[13.10] pominięta pozycja 2 jest równie prawdziwa wobec źródła
D: mutacja=usunięcie pozycji 1, dodanie pozycji 3 | kotwica=pozycja 3 brzmi wiarygodnie, bo dotyczy realnego parametru technicznego, tylko przypisanego złemu aparatowi | granica=[13.10] pozycja 3 jest fałszywa, a pominięta pozycja 1 jest prawdziwa
E: KLUCZ

---
ID: ZAC13-030
TEMAT: ZAC-13
TYP: T-UZUP
POZIOM: średnie

PYTANIE:
Dlaczego zastosowanie prądu stałego w pierwszych próbach elektrycznej diagnostyki próchnicy nie znalazło zastosowania w praktyce klinicznej?

A. Ponieważ prąd stały powodował powstawanie artefaktów polaryzacyjnych
B. Ponieważ prąd stały nie przenikał przez zmineralizowane szkliwo
C. Ponieważ prąd stały wymagał zastosowania częstotliwości powyżej 100 Hz, niedostępnej ówcześnie technicznie
D. Ponieważ prąd stały uszkadzał elektrody pomiarowe już po pojedynczym badaniu
E. Ponieważ prąd stały dawał wynik identyczny niezależnie od stopnia demineralizacji szkliwa

KLUCZ: a

WYJAŚNIENIE:
Wczesne próby elektrycznej diagnostyki próchnicy wykorzystywały **prąd stały**, który powodował powstawanie **artefaktów polaryzacyjnych**, uniemożliwiając wiarygodne wykorzystanie wyników w praktyce klinicznej. Dopiero zastosowanie **prądu zmiennego** dało dobre rezultaty, co doprowadziło w latach 80. do powstania pierwszych urządzeń o stałej częstotliwości, a następnie aparatu ECM. Problem leżał więc w samej naturze zastosowanego prądu, nie w rzekomym braku przenikania przez szkliwo czy w niedostępności odpowiedniej częstotliwości.

PROJEKT:
encja: przyczyna nieprzydatności klinicznej prądu stałego w pierwszych elektrycznych próbach diagnostyki próchnicy
dowód: [13.11] "Stosowany w nich prąd stały powodował powstanie artefaktów polaryzacyjnych i uniemożliwiał wykorzystanie wyników w praktyce klinicznej."
A: KLUCZ
B: mutacja=podmiana przyczyny na brak przenikania przez szkliwo | kotwica=szkliwo jako dobry izolator elektryczny brzmi jak wiarygodne uzasadnienie problemów pomiarowych | granica=[13.11] rzeczywistą przyczyną były artefakty polaryzacyjne, nie brak przenikania prądu
C: mutacja=podmiana przyczyny na wymóg wysokiej częstotliwości | kotwica=konkretna liczba (100 Hz) brzmi technicznie wiarygodnie | granica=[13.11] rzeczywistą przyczyną były artefakty polaryzacyjne, nie ograniczenia częstotliwości
D: mutacja=podmiana przyczyny na uszkodzenie elektrod | kotwica=uszkodzenie sprzętu brzmi jak praktyczny, łatwo wyobrażalny problem techniczny | granica=[13.11] źródło opisuje artefakty polaryzacyjne, nie uszkodzenia elektrod
E: mutacja=podmiana przyczyny na brak czułości pomiaru | kotwica=brak różnicowania wyniku brzmi jak typowy problem wczesnych urządzeń diagnostycznych | granica=[13.11] rzeczywistą przyczyną były artefakty polaryzacyjne, nie brak czułości na demineralizację

---
ID: ZAC13-031
TEMAT: ZAC-13
TYP: T-OCEN
POZIOM: średnie

PYTANIE:
Wskaż zdanie poprawnie opisujące zależność między demineralizacją szkliwa a jego oporem elektrycznym, wykorzystywaną w elektrycznych metodach diagnostyki próchnicy:

A. Wzrost porowatości szkliwa na skutek demineralizacji powoduje wzrost jego oporu elektrycznego
B. Wzrost porowatości szkliwa na skutek demineralizacji powoduje zmniejszenie jego oporu elektrycznego
C. Zmniejszenie porowatości szkliwa na skutek remineralizacji powoduje zmniejszenie jego oporu elektrycznego
D. Opór elektryczny szkliwa jest niezależny od stopnia jego porowatości
E. Wzrost oporu elektrycznego szkliwa świadczy o toczącym się procesie demineralizacji

KLUCZ: b

WYJAŚNIENIE:
Szkliwo jest dobrym **izolatorem elektrycznym**, ale w miarę **demineralizacji** rośnie jego porowatość, co prowadzi do **zmniejszenia oporu elektrycznego** — właśnie na tej zależności opierają się aparaty takie jak ECM czy CarieScan. Odwrócenie tej relacji (opcje A, C, E) albo zaprzeczenie jej istnienia (opcja D) prowadzi do wniosków sprzecznych z zasadą działania elektrycznych metod diagnostycznych, bo to spadek, a nie wzrost oporu, jest sygnałem demineralizacji.

PROJEKT:
encja: kierunek zależności między demineralizacją (porowatością) szkliwa a jego oporem elektrycznym, będący podstawą elektrycznych metod diagnostycznych
dowód: [13.11] "W następstwie demineralizacji dochodzi do wzrostu porowatości szkliwa i zmniejszenia oporu elektrycznego."
A: mutacja=odwrócenie kierunku zależności | kotwica=brzmi jak logiczna, uporządkowana zależność przyczynowo-skutkowa | granica=[13.11] demineralizacja zmniejsza, a nie zwiększa opór elektryczny szkliwa
B: KLUCZ
C: mutacja=podmiana demineralizacji na remineralizację przy zachowaniu błędnego kierunku | kotwica=remineralizacja jest realnym procesem klinicznym, więc brzmi wiarygodnie w innym kontekście | granica=[13.11] to demineralizacja, a nie remineralizacja, jest procesem opisanym jako zmniejszający opór elektryczny szkliwa
D: mutacja=zaprzeczenie istnienia zależności | kotwica=brzmi jak ostrożne, sceptyczne stwierdzenie unikające jednoznacznego związku | granica=[13.11] zależność między porowatością a oporem elektrycznym jest podstawą działania elektrycznych metod diagnostycznych
E: mutacja=odwrócenie kierunku wnioskowania | kotwica=brzmi jak logiczna interpretacja wyniku pomiaru w kontekście diagnostyki | granica=[13.11] to spadek, a nie wzrost oporu elektrycznego świadczy o demineralizacji

---
ID: ZAC13-032
TEMAT: ZAC-13
TYP: T-UZUP
POZIOM: średnie

PYTANIE:
Wskaż prawidłowo dobraną parę system radiografii cyfrowej – producent:

A. Digora – Soredex
B. Digora – Gendex
C. Denoptix – Soredex
D. Denoptix – Dentsply Sirona
E. Digora – Kodak, przy czym Kodak był opisywany jako jeden z pierwszych producentów radiografii cyfrowej stosowanej powszechnie w stomatologii zachowawczej

KLUCZ: a

WYJAŚNIENIE:
Wśród systemów radiografii cyfrowej wymienia się **Digorę** produkowaną przez firmę **Soredex** oraz **Denoptix** produkowany przez firmę **Gendex** — obie pary są przypisane sobie jednoznacznie i nie powinny być mylone ani zamieniane miejscami. Pozostałe kombinacje (B, C) zamieniają te przypisania, a opcje D i E wprowadzają producentów, którzy w tym kontekście w ogóle nie zostali wymienieni.

PROJEKT:
encja: prawidłowe przyporządkowanie systemu radiografii cyfrowej do jego producenta
dowód: [13.10] "takich jak Digora (Soredex) i Denoptix (Gendex)"
A: KLUCZ
B: mutacja=zamiana producenta Digory na producenta Denoptix | kotwica=obaj producenci pojawiają się w tym samym zdaniu, więc łatwo ich pomylić | granica=[13.10] Digora jest przypisana firmie Soredex, nie Gendex
C: mutacja=zamiana producenta Denoptix na producenta Digory | kotwica=jak wyżej, odwrotne przypisanie tej samej pary | granica=[13.10] Denoptix jest przypisany firmie Gendex, nie Soredex
D: mutacja=podmiana producenta na firmę spoza źródła | kotwica=Dentsply Sirona to realna, znana firma stomatologiczna, więc brzmi wiarygodnie | granica=[13.10] producentem Denoptix jest Gendex, nie Dentsply Sirona
E: mutacja=podmiana producenta na firmę spoza źródła, z rozbudowanym uzasadnieniem historycznym | kotwica=Kodak kojarzy się powszechnie z fotografią i obrazowaniem, więc brzmi wiarygodnie w kontekście radiografii | granica=[13.10] producentem Digory jest Soredex, nie Kodak

---
ID: ZAC13-033
TEMAT: ZAC-13
TYP: T-UZUP
POZIOM: trudne

PYTANIE:
Który z poniższych ciągów poprawnie opisuje kolejność postępowania podczas czasowej separacji zębów materiałem elastomerowym w diagnostyce próchnicy powierzchni stycznej?

1) wstrzyknięcie niewielkiej ilości materiału elastomerowego między zęby
2) stwardnienie materiału po kilku minutach
3) usunięcie stwardniałego materiału
4) obejrzenie wycisku pod kątem nierówności wskazującej na ubytek

A. 1 → 3 → 2 → 4
B. 2 → 1 → 3 → 4
C. 1 → 4 → 2 → 3
D. 1 → 2 → 3 → 4
E. 3 → 1 → 2 → 4, gdyż przed wstrzyknięciem nowej porcji materiału elastomerowego należy najpierw usunąć poprzednio założony separator ortodontyczny, jeśli był wcześniej zastosowany u tego samego pacjenta

KLUCZ: d

WYJAŚNIENIE:
Czasowa separacja materiałem elastomerowym przebiega w naturalnej, nieodwracalnej kolejności: najpierw **wstrzykuje się** niewielką ilość materiału między zęby, następnie odczekuje się, aż **stwardnieje** (kilka minut), potem się go **usuwa**, a na końcu **ogląda się wycisk** pod kątem nierówności wskazującej na ubytek. Żadnego z tych kroków nie da się wykonać przed poprzednim — nie można usunąć materiału, który jeszcze nie stwardniał, ani ocenić wycisku, którego jeszcze nie usunięto.

PROJEKT:
encja: kolejność postępowania podczas czasowej separacji zębów materiałem elastomerowym w diagnostyce powierzchni stycznych
dowód: [13.12] "Po kilku minutach stwardniały materiał usuwa się i ogląda wycisk pod kątem nierówności wskazującej na ubytek."
A: mutacja=przestawienie kroku 3 przed 2 | kotwica=brzmi jak logiczna, czterokrokowa sekwencja czynności | granica=[13.12] materiał musi najpierw stwardnieć (krok 2), zanim zostanie usunięty (krok 3)
B: mutacja=przestawienie kroku 2 przed 1 | kotwica=brzmi jak wersja zaczynająca się od etapu oczekiwania | granica=[13.12] materiał musi zostać najpierw wstrzyknięty (krok 1), zanim zacznie twardnieć (krok 2)
C: mutacja=przestawienie kroku 4 przed 2 i 3 | kotwica=brzmi jak wersja skracająca procedurę o etap oczekiwania | granica=[13.12] wycisk można ocenić (krok 4) dopiero po usunięciu stwardniałego materiału (krok 3)
D: KLUCZ
E: mutacja=rozpoczęcie od kroku 3 z dodanym fałszywym uzasadnieniem dotyczącym separatora ortodontycznego | kotwica=dodane uzasadnienie brzmi na pierwszy rzut oka fachowo i proceduralnie | granica=[13.12] procedura opisana w źródle zaczyna się od wstrzyknięcia materiału elastomerowego, nie od usuwania wcześniejszego separatora

---
ID: ZAC13-034
TEMAT: ZAC-13
TYP: T-ZEST
POZIOM: trudne

PYTANIE:
Oceń poprawność stwierdzeń dotyczących diagnostyki próchnicy na powierzchniach stycznych:

1) Wczesna zmiana próchnicowa na powierzchni stycznej rozwija się przyszyjkowo, w pobliżu punktu stycznego, a dostęp wzrokowy do niej utrudnia sąsiedni ząb.
2) Wizualnie zmianę na powierzchni stycznej wykrywa się dopiero w późniejszym stadium, gdy doszło już do progresji do zębiny, widoczną jako różowawoszare pole przeświecające przez krawędź brzeżną.
3) Przed oceną wzrokową powierzchni stycznych zęby należy oczyścić, odizolować od dostępu śliny i osuszyć.
4) Zastosowanie zdjęć skrzydłowo-zgryzowych pozwala wykryć wszystkie wczesne, podpowierzchniowe zmiany demineralizacyjne na powierzchniach stycznych.
5) Zastosowanie czasowej separacji zębów przed oceną wzrokową zwiększa dokładność rozpoznania zmiany na powierzchni stycznej.

A. 2, 3, 4 i 5
B. 1, 2, 3 i 5
C. 3 i 5
D. 1, 2, 4 i 5
E. tylko 1

KLUCZ: b

WYJAŚNIENIE:
Wczesna próchnica powierzchni stycznej rozwija się **przyszyjkowo**, jest trudno dostępna wzrokowo z powodu sąsiedniego zęba i ujawnia się dopiero w zaawansowanym stadium jako **różowawoszare pole** przeświecające przez krawędź brzeżną. Prawidłowa ocena wzrokowa wymaga wcześniejszego **oczyszczenia, izolacji od śliny i osuszenia** zęba, a jej dokładność zwiększa dodatkowo **czasowa separacja zębów**. Zdjęcia skrzydłowo-zgryzowe, mimo swojej użyteczności, mają ograniczenia i **nie wykrywają** wczesnej, podpowierzchniowej demineralizacji, dlatego stwierdzenie 4 jest fałszywe.

PROJEKT:
encja: charakterystyka wczesnej próchnicy powierzchni stycznej oraz warunki i metody zwiększające dokładność jej rozpoznania
dowód: [13.12] "Spowodowane jest to rozwijaniem się zmiany przyszyjkowo, tuż przy punkcie stycznym, i utrudnionym dostępem wzrokowym przez sąsiedni ząb."
prawda: 1, 2, 3, 5
fałsz: 4 — [13.12] "mają one pewne ograniczenia, np. nie wykryją wczesnej podpowierzchniowej demineralizacji"
A: mutacja=usunięcie pozycji 1, dodanie pozycji 4 | kotwica=pozycje 2, 3, 4 i 5 wszystkie dotyczą procedury oceny powierzchni stycznej, więc brzmią spójnie razem | granica=[13.12] pominięta pozycja 1 jest prawdziwa, a dodana pozycja 4 jest fałszywa
B: KLUCZ
C: mutacja=usunięcie pozycji 1, 2 | kotwica=pozostałe dwie pozycje dotyczą warunków badania i brzmią spójnie razem | granica=[13.12] pominięte pozycje 1 i 2 są równie prawdziwe wobec źródła
D: mutacja=podmiana pozycji 3 na 4 | kotwica=pozycja 4 brzmi wiarygodnie, bo dotyczy realnej, powszechnie stosowanej metody obrazowej | granica=[13.12] zdjęcia skrzydłowo-zgryzowe nie wykrywają wczesnej podpowierzchniowej demineralizacji, więc pozycja 4 jest fałszywa
E: mutacja=usunięcie pozycji 2, 3, 5 | kotwica=pozostawiona pojedyncza pozycja o mechanizmie rozwoju zmiany brzmi jak bezpiecznie ograniczony wybór | granica=[13.12] pominięte pozycje 2, 3 i 5 są równie prawdziwe wobec źródła

---
ID: ZAC13-035
TEMAT: ZAC-13
TYP: T-ZEST
POZIOM: trudne

PYTANIE:
Oceń poprawność stwierdzeń dotyczących diagnostyki próchnicy powierzchni żującej:

1) Bruzda, która klinicznie wygląda na wolną od próchnicy, histologicznie może wykazywać różnego stopnia demineralizację.
2) Zahaczanie zgłębnika w bruździe zawsze świadczy o obecności histologicznej zmiany próchnicowej.
3) Zdjęcia skrzydłowo-zgryzowe są niedokładne w ocenie zmian próchnicowych powierzchni żującej sięgających do granicy szkliwno-zębinowej.
4) Aparaty takie jak Diagnodent, QLF, ECM i CarieScan nie nadają się do powtarzania pomiarów na kolejnych wizytach kontrolnych.
5) Zmiana próchnicowa powierzchni żującej widoczna radiologicznie ma postać ciemnego, rozlanego obszaru umiejscowionego centralnie pod bruzdą.

A. tylko 5
B. 1, 3 i 5
C. 1, 2 i 5
D. 1 i 3
E. 1, 3 i 4

KLUCZ: b

WYJAŚNIENIE:
Bruzda klinicznie oceniana jako zdrowa może **histologicznie** kryć demineralizację, a samo **zahaczanie zgłębnika** nie jest wiarygodnym dowodem próchnicy, bo może wynikać z kształtu bruzdy lub nacisku narzędzia. Zdjęcia skrzydłowo-zgryzowe są **niedokładne** przy zmianach sięgających granicy szkliwno-zębinowej, choć zmiana widoczna radiologicznie ma charakterystyczną postać ciemnego, rozlanego obszaru pod bruzdą. Aparaty takie jak Diagnodent czy CarieScan wręcz **umożliwiają** powtarzanie pomiarów na kolejnych wizytach, więc stwierdzenie 4 jest fałszywe.

PROJEKT:
encja: ograniczenia klinicznej i radiologicznej oceny próchnicy powierzchni żującej oraz wartość powtarzalnych pomiarów instrumentalnych
dowód: [13.13] "Bruzda, która wygląda klinicznie na wolną od próchnicy, histologicznie może wykazywać różnego stopnia demineralizację."
prawda: 1, 3, 5
fałsz: 2 — [13.13] "Zahaczanie może być spowodowane kształtem bruzdy lub wywieraniem nacisku, a nie próchnicą"; 4 — [13.13] "które dają możliwość powtarzania pomiarów na kolejnych wizytach i ich porównanie"
A: mutacja=usunięcie pozycji 1, 3 | kotwica=pozostawiona pojedyncza pozycja o obrazie radiologicznym brzmi jak bezpiecznie ograniczony wybór | granica=[13.13] pominięte pozycje 1 i 3 są równie prawdziwe wobec źródła
B: KLUCZ
C: mutacja=podmiana pozycji 3 na 2 | kotwica=pozycja 2 brzmi wiarygodnie, bo nawiązuje do tradycyjnej, intuicyjnej roli zgłębnika w diagnostyce | granica=[13.13] zahaczanie zgłębnika nie zawsze świadczy o zmianie, więc pozycja 2 jest fałszywa
D: mutacja=usunięcie pozycji 5 | kotwica=pozycje 1 i 3 obie dotyczą ograniczeń metod klasycznych, więc brzmią spójnie razem | granica=[13.13] pominięta pozycja 5 jest równie prawdziwa wobec źródła
E: mutacja=podmiana pozycji 5 na 4 | kotwica=pozycja 4 brzmi wiarygodnie, bo dotyczy realnych aparatów wymienionych w tym samym akapicie | granica=[13.13] aparaty te wręcz umożliwiają powtarzanie pomiarów, więc pozycja 4 jest fałszywa

---
ID: ZAC13-036
TEMAT: ZAC-13
TYP: T-UZUP
POZIOM: trudne

PYTANIE:
Lekarz prowadzi obserwację pacjenta z licznymi ogniskami wczesnej demineralizacji na powierzchniach korzeni i chce w trakcie kolejnych wizyt kontrolnych porównywać dwa zdjęcia rentgenowskie wykonane w odstępie czasu, aby ocenić, czy zmiany ulegają progresji czy gojeniu. Którą metodę powinien zastosować?

A. Metodę DI-FOTI
B. Aparat Diagnodent Pen
C. Cyfrową radiografię subtrakcyjną
D. Ultradźwiękowy detektor próchnicy
E. Elektryczny pomiar impedancji spektroskopowej za pomocą aparatu CarieScan Pro

KLUCZ: c

WYJAŚNIENIE:
**Cyfrowa radiografia subtrakcyjna** opiera się dokładnie na porównaniu wartości pikseli **dwóch radiogramów** wykonanych w odstępie czasu, co dostarcza informacji o **progresji lub gojeniu** zmiany — to jedyna z wymienionych metod zaprojektowana specyficznie do takiego porównania kolejnych zdjęć rentgenowskich. DI-FOTI, Diagnodent Pen, ultradźwiękowy detektor i CarieScan Pro są użytecznymi metodami monitorowania, ale żadna z nich nie opiera się na subtrakcji pikseli dwóch radiogramów.

PROJEKT:
encja: dobór metody do porównania dwóch radiogramów wykonanych w odstępie czasu w celu oceny progresji lub gojenia zmiany próchnicowej korzenia
dowód: [13.11] "Cyfrowa radiografia subtrakcyjna oparta jest na porównaniu wartości pikseli dwóch radiogramów, które wykonane w odstępie czasu dają informacje o progresji lub gojeniu zmiany."
A: mutacja=podmiana metody na DI-FOTI | kotwica=DI-FOTI też jest metodą obrazową wykorzystującą archiwizację i porównanie obrazów | granica=[13.10] DI-FOTI wykorzystuje transiluminację, nie porównanie pikseli dwóch radiogramów
B: mutacja=podmiana metody na Diagnodent Pen | kotwica=Diagnodent umożliwia powtarzanie pomiarów, więc brzmi jak metoda monitorująca | granica=[13.10] Diagnodent Pen mierzy fluorescencję, nie porównuje radiogramów
C: KLUCZ
D: mutacja=podmiana metody na ultradźwiękowy detektor próchnicy | kotwica=detektor ultradźwiękowy jest realną metodą porównawczą wymienioną w tym samym akapicie | granica=[13.11] detektor ultradźwiękowy nie opiera się na subtrakcji dwóch radiogramów
E: mutacja=podmiana metody na EIS (CarieScan Pro) | kotwica=CarieScan Pro cechuje się wysoką dokładnością, więc brzmi jak metoda odpowiednia do monitorowania | granica=[13.11] CarieScan Pro opiera się na pomiarze impedancji elektrycznej, nie na porównaniu dwóch radiogramów

---
ID: ZAC13-037
TEMAT: ZAC-13
TYP: T-OCEN
POZIOM: średnie

PYTANIE:
Wskaż prawidłową wartość czułości metody impedancji spektroskopowej (EIS) przy użyciu aparatu CarieScan w wykrywaniu początkowych zmian próchnicowych w szkliwie (poziom D1):

A. 81,3%, wartość zbliżona do czułości metod czysto wizualnych stosowanych w rutynowej praktyce klinicznej bez wspomagania instrumentalnego
B. 85,7%
C. 88,4%
D. 90,1%
E. 91,3%

KLUCZ: e

WYJAŚNIENIE:
Aparaty z rodziny **CarieScan**, wykorzystujące metodę impedancji spektroskopowej (**EIS**), cechują się wysoką dokładnością wykrywania początkowych zmian próchnicowych — dla szkliwa na poziomie D1 czułość wynosi **91,3%**, a swoistość 93,4%. Wartości sąsiednie, wyraźnie niższe, mogłyby sugerować metodę mniej dokładną, co nie odpowiada rzeczywistym parametrom tego urządzenia opisanym w rozdziale.

PROJEKT:
encja: dokładna wartość czułości metody EIS (CarieScan) dla początkowych zmian szkliwnych na poziomie D1
dowód: [13.11] "w szkliwie na poziomie D1 czułość wynosi 91,3%, a specyficzność – 93,4%"
A: mutacja=podmiana wartości na znacznie niższą, z dodanym fałszywym porównaniem do metody wizualnej | kotwica=dodane porównanie do metody wizualnej brzmi na pierwszy rzut oka fachowo | granica=[13.11] rzeczywista czułość CarieScan na poziomie D1 wynosi 91,3%, nie 81,3%, a metody wizualne mają znacznie niższą czułość niż 81,3%
B: mutacja=podmiana wartości na sąsiednią niższą | kotwica=wartość zbliżona liczbowo do poprawnej, więc łatwa do pomylenia | granica=[13.11] rzeczywista czułość wynosi 91,3%, nie 85,7%
C: mutacja=podmiana wartości na sąsiednią niższą | kotwica=wartość bezpośrednio sąsiadująca z poprawną | granica=[13.11] rzeczywista czułość wynosi 91,3%, nie 88,4%
D: mutacja=podmiana wartości na sąsiednią niższą | kotwica=wartość najbliższa poprawnej, więc najtrudniejsza do odróżnienia | granica=[13.11] rzeczywista czułość wynosi 91,3%, nie 90,1%
E: KLUCZ

---
ID: ZAC13-038
TEMAT: ZAC-13
TYP: T-ZEST
POZIOM: trudne

PYTANIE:
Oceń poprawność stwierdzeń dotyczących pomiarów elektrycznych w diagnostyce próchnicy:

1) Metoda ECM wykorzystuje prąd stały o natężeniu poniżej 0,3 μA.
2) Metodą ECM można wykonać pomiar miejsca za pomocą sondy punktowej w bruździe lub pomiar powierzchni poprzez jej skanowanie.
3) Metoda EIS opiera się na prądzie stałym o zmiennym natężeniu.
4) Ultradźwiękowy detektor próchnicy cechuje się większą swoistością, ale mniejszą czułością niż zdjęcie RTG.
5) Za pomocą urządzeń elektrycznych można rozpoznać w szkliwie próchnicę początkową oraz sięgającą do granicy szkliwno-zębinowej, odróżniając ją od zmiany obejmującej zewnętrzną część zębiny.

A. 1 i 2
B. 1, 4 i 5
C. 2 i 5
D. 2 i 3
E. 1, 2, 4 i 5

KLUCZ: c

WYJAŚNIENIE:
Aparat **ECM** umożliwia dwa rodzaje pomiaru — punktowy (sondą w bruździe) i powierzchniowy (przez skanowanie) — i pozwala rozpoznać w szkliwie próchnicę początkową oraz sięgającą do granicy szkliwno-zębinowej. ECM pracuje jednak na prądzie **zmiennym**, nie stałym, a metoda **EIS** opiera się na prądzie zmiennym o **zmiennej częstotliwości**, nie na prądzie stałym. Ultradźwiękowy detektor próchnicy ma odwrotny profil, niż sugeruje stwierdzenie 4 — cechuje się większą **czułością**, ale mniejszą **swoistością** niż zdjęcie RTG.

PROJEKT:
encja: parametry techniczne i możliwości diagnostyczne metod elektrycznych (ECM, EIS) oraz profil czułości/swoistości ultradźwiękowego detektora próchnicy
dowód: [13.11] "Wykonuje się dwa rodzaje pomiarów – miejsca (stosuje się sondę – elektrodę punktowo w bruździe) i powierzchni (przez jej skanowanie)."
prawda: 2, 5
fałsz: 1 — [13.11] "Dobre rezultaty uzyskano dopiero przy zastosowaniu prądu zmiennego"; 3 — [13.11] "metoda impedancji spektroskopowej wykorzystująca prąd zmienny o zmiennej częstotliwości"; 4 — [13.11] "cechuje się większą czułością, ale mniejszą specyficznością wykrywania zmian próchnicowych niż zdjęcie RTG"
A: mutacja=usunięcie pozycji 5 | kotwica=pozycje 1 i 2 dotyczą tego samego aparatu ECM, więc brzmią jak spójna para | granica=[13.11] pozycja 1 jest fałszywa — ECM opiera się na prądzie zmiennym, nie stałym
B: mutacja=podmiana pozycji 2 na 1, dodanie pozycji 4 | kotwica=pozycje 1, 4 i 5 wszystkie dotyczą parametrów i skuteczności metod elektrycznych, więc brzmią spójnie | granica=[13.11] pozycje 1 i 4 są fałszywe wobec rzeczywistych parametrów opisanych w źródle
C: KLUCZ
D: mutacja=podmiana pozycji 5 na 3 | kotwica=pozycje 2 i 3 obie dotyczą technicznych aspektów metod elektrycznych, więc brzmią spójnie | granica=[13.11] pozycja 3 jest fałszywa — EIS opiera się na prądzie zmiennym, nie stałym
E: mutacja=dodanie pozycji 1 i 4 do prawdziwej pary | kotwica=cztery z pięciu pozycji tworzą pozornie obszerny, wiarygodny zestaw | granica=[13.11] pozycje 1 i 4 są fałszywe wobec rzeczywistych parametrów opisanych w źródle

---
ID: ZAC13-039
TEMAT: ZAC-13
TYP: T-UZUP
POZIOM: trudne

PYTANIE:
Podczas badania powierzchni żującej zęba trzonowego lekarz zauważa, że zgłębnik „zahacza” w bruździe. Pacjent nie zgłasza dolegliwości, a badanie wzrokowe po oczyszczeniu bruzdy nie wykazuje przebarwienia ani ubytku tkanki. Jak należy zinterpretować to zahaczanie zgłębnika?

A. Jako jednoznaczny dowód obecności próchnicy zębiny pod bruzdą, wymagający natychmiastowego opracowania ubytku
B. Jako objaw, który nie musi świadczyć o próchnicy, ponieważ może wynikać z kształtu bruzdy lub nacisku zgłębnika
C. Jako wskazanie do wykonania zdjęcia skrzydłowo-zgryzowego w trybie pilnym, bez dalszej oceny wzrokowej
D. Jako dowód na to, że próchnica na pewno już objęła zębinę, niezależnie od wyniku badania wzrokowego
E. Jako sygnał do natychmiastowego zastosowania ostrego zgłębnika z większym naciskiem w celu potwierdzenia rozpoznania, co zgodnie z klasycznymi zaleceniami diagnostycznymi miało dawniej ułatwiać różnicowanie zmian aktywnych od nieaktywnych

KLUCZ: b

WYJAŚNIENIE:
Samo **zahaczanie zgłębnika** w bruździe nie jest wiarygodnym dowodem próchnicy — może wynikać z **kształtu bruzdy** lub **nacisku** wywieranego przez badającego, a nie z rzeczywistej zmiany histologicznej. Przy braku przebarwienia i ubytku po oczyszczeniu bruzdy nie ma podstaw do rozpoznania próchnicy zębiny ani do pilnej interwencji. Co więcej, energiczne stosowanie ostrego zgłębnika z naciskiem jest wręcz **szkodliwe** dla wczesnych zmian, więc nie powinno być stosowane jako metoda potwierdzająca.

PROJEKT:
encja: interpretacja kliniczna zahaczania zgłębnika w bruździe przy braku innych klinicznych oznak próchnicy
dowód: [13.13] "bruzda, w której „haczy” zgłębnik, może nie mieć zmian histologicznych. Zahaczanie może być spowodowane kształtem bruzdy lub wywieraniem nacisku, a nie próchnicą albo uszkodzeniem powierzchni początkowej zmiany w trakcie zgłębnikowania."
A: mutacja=nadinterpretacja objawu jako jednoznacznego dowodu próchnicy zębiny | kotwica=zahaczanie zgłębnika intuicyjnie kojarzy się z ubytkiem, więc brzmi wiarygodnie jako pewny objaw | granica=[13.13] zahaczanie nie musi świadczyć o zmianie histologicznej
B: KLUCZ
C: mutacja=podmiana interpretacji na wskazanie do pilnego zdjęcia rentgenowskiego z pominięciem oceny wzrokowej | kotwica=zdjęcie rentgenowskie brzmi jak rozsądny, obiektywny krok diagnostyczny | granica=[13.13] samo zahaczanie bez innych objawów nie uzasadnia pominięcia dalszej oceny wzrokowej na rzecz natychmiastowego napromieniowania
D: mutacja=nadinterpretacja objawu jako pewnego dowodu zajęcia zębiny | kotwica=brzmi jak stanowcze, jednoznaczne rozpoznanie kliniczne | granica=[13.13] zahaczanie może być spowodowane kształtem bruzdy lub naciskiem, a nie próchnicą sięgającą zębiny
E: mutacja=podmiana zalecenia na szkodliwe postępowanie z ostrym zgłębnikiem, z dodanym fałszywym uzasadnieniem historycznym | kotwica=dodane uzasadnienie brzmi na pierwszy rzut oka fachowo i tradycyjnie | granica=[13.4] energiczne stosowanie ostrego zgłębnika z naciskiem jest szkodliwe dla wczesnej zmiany i nie jest zalecane

---
ID: ZAC13-040
TEMAT: ZAC-13
TYP: T-OCEN
POZIOM: średnie

PYTANIE:
Który z poniższych opisów poprawnie identyfikuje aparat QLF?

A. Urządzenie wykorzystujące niebieskie światło o długości fali 488 nm emitowane przez ksenonową mikrolampę, dające zieloną fluorescencję zęba i ciemną plamę w miejscu demineralizacji
B. Urządzenie emitujące czerwone światło lasera diodowego o długości fali 655 nm i przedstawiające wynik jako wartość liczbową od 0 do 99
C. Urządzenie wykorzystujące światłowód o średnicy 0,5 mm i światło o natężeniu ok. 2000 luksów do oceny transmisji światła przez powierzchnię styczną
D. Urządzenie mierzące opór elektryczny szkliwa za pomocą prądu o natężeniu poniżej 0,3 μA i częstotliwości 23,3 Hz
E. Urządzenie porównujące wartości pikseli dwóch radiogramów wykonanych w odstępie czasu w celu oceny progresji lub gojenia zmiany, stosowane zarówno w diagnostyce próchnicy pierwotnej, jak i wtórnej

KLUCZ: a

WYJAŚNIENIE:
Aparat **QLF** wykorzystuje niebieskie światło o długości fali **488 nm**, emitowane przez ksenonową mikrolampę wyładowczą, dając zdrowemu zębowi zieloną fluorescencję, a miejscu demineralizacji — ciemną plamę widoczną w analizie komputerowej obrazu. Pozostałe opisy odpowiadają innym aparatom: **Diagnodentowi** (B), metodzie **FOTI** (C), aparatowi **ECM** (D) oraz **cyfrowej radiografii subtrakcyjnej** (E) — żaden z nich nie wykorzystuje niebieskiego światła i zielonej fluorescencji.

PROJEKT:
encja: identyfikacja aparatu QLF na podstawie parametrów technicznych (długość fali światła, rodzaj fluorescencji)
dowód: [13.10] "niebieskie światło o długości fali 488 nm"
A: KLUCZ
B: mutacja=podmiana identyfikowanego aparatu na Diagnodent | kotwica=Diagnodent jest też opisany w tym rozdziale jako aparat fluorescencyjny, więc łatwo go pomylić z QLF | granica=[13.10] Diagnodent wykorzystuje czerwone światło lasera 655 nm, nie niebieskie 488 nm
C: mutacja=podmiana identyfikowanego aparatu na FOTI | kotwica=FOTI też jest metodą świetlną opisaną w tym samym akapicie | granica=[13.10] FOTI wykorzystuje transiluminację światłowodową, nie fluorescencję
D: mutacja=podmiana identyfikowanego aparatu na ECM | kotwica=ECM jest równie znanym urządzeniem diagnostycznym z tego rozdziału | granica=[13.11] ECM opiera się na pomiarze elektrycznym, nie na świetle fluorescencyjnym
E: mutacja=podmiana identyfikowanego aparatu na radiografię subtrakcyjną, z rozbudowanym opisem zastosowania | kotwica=rozbudowany opis zastosowania brzmi na pierwszy rzut oka precyzyjnie i fachowo | granica=[13.11] radiografia subtrakcyjna porównuje piksele dwóch radiogramów, nie emituje światła fluorescencyjnego

---
ID: ZAC13-041
TEMAT: ZAC-13
TYP: T-ZEST
POZIOM: trudne

PYTANIE:
Oceń poprawność stwierdzeń dotyczących radiografii cyfrowej i metod komputerowo wspomaganych w diagnostyce próchnicy:

1) Obraz uzyskany w systemach radiografii cyfrowej nie może być poddany dalszej obróbce, takiej jak obracanie czy rozjaśnianie.
2) W radiowizjografii obraz z jamy ustnej jest najpierw zapisywany na płytce fosforowej, a dopiero potem przekazywany na ekran monitora.
3) Metoda radiograficzna wspomagana komputerowo nie pozwala na wizualizację rozmiaru ani progresji zmiany próchnicowej.
4) Metoda DI-FOTI w porównaniu z badaniem radiologicznym wykazuje ponad dwukrotnie wyższą czułość w wykrywaniu zmian na powierzchniach stycznych i żujących, przy nieco niższej swoistości.
5) Zdrowa powierzchnia zęba jest bardziej translucentna niż powierzchnia odwapniona, która silniej rozprasza światło.

A. 1,2,4 i 5
B. 4 i 5
C. 3,4 i 5
D. 2 i 5
E. 1 i 4

KLUCZ: b

WYJAŚNIENIE:
Metoda **DI-FOTI** wykazuje ponad dwukrotnie wyższą czułość niż badanie radiologiczne, przy nieco niższej swoistości, a zdrowa powierzchnia zęba jest bardziej **translucentna** niż powierzchnia odwapniona, która silniej rozprasza światło — te dwa fakty są prawdziwe. Obraz radiografii cyfrowej **może** być przetwarzany (obracany, rozjaśniany, wybarwiany), radiowizjografia przekazuje obraz **bezpośrednio** na ekran monitora bez pośredniej płytki fosforowej, a metoda komputerowo wspomagana **umożliwia** wizualizację rozmiaru i progresji zmiany — dlatego stwierdzenia 1, 2 i 3 są fałszywe.

PROJEKT:
encja: możliwości przetwarzania obrazu w radiografii cyfrowej, sposób przekazywania obrazu w radiowizjografii oraz porównanie czułości metody DI-FOTI z badaniem radiologicznym
dowód: [13.10] "W porównaniu z badaniem radiologicznym wykazuje ponad 2-krotnie wyższą czułość w wykrywaniu zmian na powierzchniach stycznych i żujących przy nieco niższej swoistości."
prawda: 4, 5
fałsz: 1 — [13.10] "może być przetwarzany (np. obracany, ściemniany, rozjaśniany, wybarwiany, przedstawiany w formie przestrzennej)"; 2 — [13.10] "obraz z jamy ustnej za pomocą specjalnego czujnika jest przekazywany bezpośrednio na ekran monitora"; 3 — [13.10] "pozwala na wizualizację rozmiaru i progresji zmiany"
A: mutacja=dodanie pozycji 1 i 2 do prawdziwej pary | kotwica=cztery z pięciu pozycji tworzą pozornie obszerny, wiarygodny zestaw dotyczący radiografii cyfrowej | granica=[13.10] pozycje 1 i 2 są fałszywe wobec rzeczywistych możliwości opisanych w źródle
B: KLUCZ
C: mutacja=podmiana pozycji 1, 2 na 3, przy zachowaniu prawdziwej pary | kotwica=pozycja 3 brzmi wiarygodnie, bo dotyczy realnej, zaawansowanej metody komputerowej | granica=[13.10] metoda komputerowo wspomagana pozwala na wizualizację rozmiaru i progresji zmiany, więc pozycja 3 jest fałszywa
D: mutacja=usunięcie pozycji 4, dodanie pozycji 2 | kotwica=pozycja 2 dotyczy realnej techniki radiowizjografii, więc brzmi wiarygodnie w tym kontekście | granica=[13.10] pozycja 2 jest fałszywa, a pominięta pozycja 4 jest prawdziwa
E: mutacja=usunięcie pozycji 5, dodanie pozycji 1 | kotwica=pozycja 1 dotyczy realnej cechy technicznej radiografii cyfrowej, więc brzmi wiarygodnie | granica=[13.10] pozycja 1 jest fałszywa, a pominięta pozycja 5 jest prawdziwa

---
ID: ZAC13-042
TEMAT: ZAC-13
TYP: T-ZEST
POZIOM: trudne

PYTANIE:
Oceń poprawność stwierdzeń dotyczących kodów ICDAS II próchnicy związanej z wypełnieniami/lakami (CARS) oraz próchnicy korzenia:

1) Kod E w klasyfikacji próchnicy korzenia oznacza powierzchnię korzenia niewykazującą żadnego przebarwienia ani ubytku.
2) Kod 1 w klasyfikacji CARS próchnicy związanej z wypełnieniami oznacza rozległy ubytek z dostrzegalną wizualnie zębiną.
3) Kod 2 w klasyfikacji próchnicy korzenia oznacza wyraźnie odgraniczone, przebarwione pole przy połączeniu szkliwno-cementowym z ubytkiem ≥ 0,5 mm.
4) Radiologiczne zaawansowanie zmian próchnicowych ocenia się według kryteriów wskaźnika radiologicznego opracowanego przez Grondahla i współpracowników w 1977 roku.
5) Zdjęcia przywierzchołkowe wykonywane techniką kąta prostego są głównym, najczęściej stosowanym narzędziem radiologicznym w diagnostyce próchnicy.

A. 4 i 5
B. wszystkie wymienione
C. 1 i 3
D. 3 i 4
E. 2,3 i 4

KLUCZ: d

WYJAŚNIENIE:
Kod **2** w klasyfikacji próchnicy korzenia oznacza wyraźnie odgraniczone, przebarwione pole przy połączeniu szkliwno-cementowym z ubytkiem co najmniej 0,5 mm, a radiologiczne zaawansowanie zmian ocenia się według kryteriów wskaźnika opracowanego przez **Grondahla i współpracowników w 1977 roku** — oba stwierdzenia są prawdziwe. Kod **E** oznacza natomiast powierzchnię **wykluczoną** z badania z powodu kamienia nazębnego, a nie brak zmian, kod **1** w skali CARS to dopiero pierwsza, najwcześniejsza zmiana w szkliwie, nie rozległy ubytek, a głównym narzędziem radiologicznym są zdjęcia **skrzydłowo-zgryzowe**, nie przywierzchołkowe.

PROJEKT:
encja: prawidłowe znaczenie kodów granicznych ICDAS II (kod E i kod 2 dla korzenia, kod 1 dla CARS) oraz fakty dotyczące wskaźnika radiologicznego i podstawowego narzędzia radiologicznego
dowód: [13.9] "Kod 2 – wyraźnie odgraniczone pole na powierzchni korzenia lub przy połączeniu szkliwno-cementowym (CEJ), które jest przebarwione na kolor jasno- lub ciemnobrązowy albo czarny z ubytkiem ≥ 0,5 mm."
prawda: 3, 4
fałsz: 1 — [13.9] "Kod E – powierzchnia wykluczona z badania; gdy nie można jej ocenić bezpośrednio z powodu obecności kamienia nazębnego"; 2 — [13.8] "Kod 1 – pierwsza dostrzegalna wizualnie zmiana w szkliwie:"; 5 — [13.10] "rzadziej zdjęcia przywierzchołkowe wykonywane techniką kąta prostego"
A: mutacja=usunięcie pozycji 3, dodanie pozycji 5 | kotwica=pozycje 4 i 5 obie dotyczą metod radiologicznych, więc brzmią spójnie razem | granica=[13.10] główną, częściej stosowaną metodą są zdjęcia skrzydłowo-zgryzowe, nie przywierzchołkowe, więc pozycja 5 jest fałszywa
B: mutacja=uznanie wszystkich pięciu pozycji za prawdziwe | kotwica=pełny zestaw brzmi jak bezpieczny, kompletny wybór obejmujący wszystkie kody | granica=[13.9] pozycje 1 i 2 błędnie przypisują znaczenie kodom E i 1, a pozycja 5 błędnie wskazuje główne narzędzie radiologiczne
C: mutacja=podmiana pozycji 4 na 1 | kotwica=pozycja 1 dotyczy realnego kodu ICDAS II, więc brzmi wiarygodnie, mimo błędnego opisu | granica=[13.9] kod E oznacza powierzchnię wykluczoną z badania, nie powierzchnię bez zmian, więc pozycja 1 jest fałszywa
D: KLUCZ
E: mutacja=dodanie pozycji 2 do prawdziwej pary | kotwica=pozycja 2 dotyczy realnego kodu CARS, więc brzmi wiarygodnie, mimo błędnego opisu | granica=[13.8] kod 1 w skali CARS oznacza pierwszą, najwcześniejszą zmianę w szkliwie, nie rozległy ubytek, więc pozycja 2 jest fałszywa

```

Now running the audit pipeline on this Tura 2 batch.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Edit]_

_[Claude used Bash]_

_[Claude used Edit]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Edit]_

_[Claude used Bash]_

_[Claude used Bash]_

Fixing row034 option A's mutation syntax:

_[Claude used Edit]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Edit]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Edit]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Edit]_

_[Claude used Bash]_

_[Claude used Bash]_

Now fixing all these letter/source references.

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Bash]_

_[Claude used Edit]_

Now re-running the audit to confirm zero hard errors and check the remaining warnings.

_[Claude used Bash]_

Hard errors resolved (0/11 warnings, all contextual/intentional). Now running verify_source.py.

_[Claude used Bash]_

Perfect — 0 unconfirmed, 0 warnings. Now running the registry check.

_[Claude used Bash]_

Clean. Now applying the permutation plan (step 7) and running the mandatory step-8 re-audit/re-verify/re-registry.

_[Claude used Bash]_

_[Claude used Bash]_

Step 8 clean: 0 hard errors, 40/40 confirmed citations, 0 registry collisions. Proceeding to validate + SQL export + blind-review sheet.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Tura 2 complete through all pipeline steps (audit 0 errors, verify 40/40 confirmed, registry clean, SQL + blind-review sheet generated). Continuing to Tura 3.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Now checking remaining quotes for rows 5-16.

_[Claude used Bash]_

All confirmed. Checking row10 (secondary caries) and remaining quotes.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Now writing the Tura 3 batch file.

**Claude created `zac13-t3-batch01.txt`**

```
ID: ZAC13-043
TEMAT: ZAC-13
TYP: T-OCEN
POZIOM: średnie

PYTANIE:
Który z poniższych opisów poprawnie oddaje zależność między konsystencją a aktywnością próchnicy korzenia?

A. aktywna zmiana ma konsystencję miękką lub skórzastą, a zatrzymana jest twarda
B. aktywna zmiana jest twarda, a zatrzymana ma konsystencję miękką lub skórzastą
C. konsystencja nie ma związku z aktywnością zmiany, decyduje wyłącznie barwa
D. obie postacie mają identyczną, pośrednią konsystencję, różnicowaną wyłącznie umiejscowieniem względem brzegu dziąsłowego
E. aktywność zmiany zależy wyłącznie od głębokości ubytku, niezależnie od jej konsystencji

KLUCZ: a

WYJAŚNIENIE:
**Aktywna** próchnica korzenia ma konsystencję **miękką lub skórzastą** i może wykazywać minimalne ubytki, natomiast zmiana **zatrzymana** jest **twarda** i najczęściej umiejscowiona w obszarze wolnym od płytki. To właśnie konsystencja, a nie sama barwa czy głębokość ubytku, jest głównym klinicznym wyznacznikiem aktywności zmiany. Barwa bywa myląca, ponieważ zmiana ulega przebarwieniu barwnikami z pożywienia i leków, niezależnie od tego, czy jest aktywna, czy zatrzymana.

PROJEKT:
encja: zależność między konsystencją a aktywnością próchnicy korzenia
dowód: [13.14] "Aktywne zmiany mają miękką lub skórzastą konsystencję i mogą wykazywać minimalne ubytki. Zatrzymane zmiany są twarde i najczęściej umiejscowione w obszarze wolnym od płytki, mogą wykazywać ubytek tkanki."
A: KLUCZ
B: mutacja=odwrócenie relacji konsystencja/aktywność | kotwica=brzmi jak przestawiona, ale wciąż uporządkowana wersja prawdziwej zależności | granica=[13.14] to aktywna zmiana jest miękka lub skórzasta, nie twarda
C: mutacja=zaprzeczenie związku konsystencji z aktywnością, podmiana na barwę | kotwica=barwa jest realną cechą opisywaną w tym samym akapicie, więc brzmi wiarygodnie jako czynnik decydujący | granica=[13.14] kolor nie jest dobrym wskaźnikiem aktywności zmiany, o aktywności decyduje konsystencja
D: mutacja=zaprzeczenie istnienia różnicy konsystencji, podmiana na umiejscowienie | kotwica=umiejscowienie względem dziąsła jest realną cechą opisywaną w źródle, więc brzmi wiarygodnie | granica=[13.14] aktywna i zatrzymana zmiana różnią się właśnie konsystencją, nie tylko umiejscowieniem
E: mutacja=podmiana czynnika decydującego na głębokość ubytku | kotwica=głębokość ubytku brzmi jak intuicyjny wskaźnik zaawansowania zmiany | granica=[13.14] o aktywności decyduje konsystencja zmiany, nie jej głębokość

---
ID: ZAC13-044
TEMAT: ZAC-13
TYP: T-ZEST
POZIOM: trudne

PYTANIE:
Oceń poprawność stwierdzeń dotyczących diagnostyki próchnicy korzenia:

1) Aktywne zmiany próchnicy korzenia mają miękką lub skórzastą konsystencję i mogą wykazywać minimalne ubytki.
2) Kolor nie jest dobrym wskaźnikiem aktywności zmiany, ponieważ ulega ona przebarwieniu barwnikami z pożywienia i lekami, takimi jak kawa, herbata, tytoń czy chlorheksydyna.
3) Używanie ostrego zgłębnika jest zalecaną metodą oceny aktywności próchnicy korzenia, ponieważ nie stwarza żadnego ryzyka dla powierzchni zęba.
4) Nowe zmiany próchnicy korzenia pojawiają się wyłącznie w miejscu istniejącej już zmiany zatrzymanej, nigdy niezależnie od niej.
5) Przy recesji dziąsła zmiana próchnicowa korzenia szerzy się w kierunku wierzchołkowym.

A. 1, 2 i 5
B. 1, 2, 3 i 5
C. 2 i 4
D. 1, 3 i 5
E. 1, 4 i 5

KLUCZ: a

WYJAŚNIENIE:
Aktywna próchnica korzenia ma konsystencję **miękką lub skórzastą**, a jej barwa jest zwodnicza, bo ulega przebarwieniu **barwnikami z pożywienia i leków**. Przy **recesji dziąsła** zmiana szerzy się w kierunku wierzchołkowym, a nowe zmiany mogą pojawiać się **niezależnie** od istniejącej już zmiany zatrzymanej, więc stwierdzenie 4 jest fałszywe. Ostry zgłębnik jest wręcz **przeciwwskazany** do rutynowej oceny — może wytworzyć małe otwory, w których gromadzi się płytka, dlatego bezpieczniejszy jest zgłębnik z kuleczką lub ekskawator.

PROJEKT:
encja: cechy diagnostyczne aktywnej próchnicy korzenia oraz ograniczenia stosowania ostrego zgłębnika i mechanizm powstawania nowych zmian
dowód: [13.14] "Aktywne zmiany mają miękką lub skórzastą konsystencję i mogą wykazywać minimalne ubytki."
prawda: 1, 2, 5
fałsz: 3 — [13.14] "Ostry zgłębnik może spowodować powstanie małych otworów, w których będzie gromadzić się płytka"; 4 — [13.14] "Nowe zmiany mogą pojawiać się niezależnie od istniejącej już zatrzymanej zmiany"
A: KLUCZ
B: mutacja=dodanie pozycji 3 | kotwica=pozycja 3 brzmi wiarygodnie, bo dotyczy powszechnie znanego narzędzia diagnostycznego | granica=[13.14] ostry zgłębnik jest wręcz niezalecany do oceny próchnicy korzenia, więc pozycja 3 jest fałszywa
C: mutacja=podmiana pozycji 1, 5 na 4 | kotwica=pozycja 4 brzmi wiarygodnie, bo dotyczy realnego mechanizmu rozwoju zmian | granica=[13.14] nowe zmiany mogą powstawać niezależnie od istniejącej zmiany zatrzymanej, więc pozycja 4 jest fałszywa
D: mutacja=podmiana pozycji 2 na 3 | kotwica=pozycja 3 brzmi wiarygodnie w kontekście narzędzi diagnostycznych wymienionych w tym samym akapicie | granica=[13.14] pozycja 3 jest fałszywa, a pominięta pozycja 2 jest prawdziwa
E: mutacja=podmiana pozycji 2 na 4 | kotwica=pozycja 4 brzmi wiarygodnie, bo dotyczy realnego mechanizmu opisanego w tym samym akapicie | granica=[13.14] pozycja 4 jest fałszywa, a pominięta pozycja 2 jest prawdziwa

---
ID: ZAC13-045
TEMAT: ZAC-13
TYP: T-OCEN
POZIOM: trudne

PYTANIE:
Narzędzie do oceny ryzyka próchnicy w postaci bezpłatnego, interaktywnego programu komputerowego, dostępnego pod adresem www.mah.se, wizualizującego procentowy udział poszczególnych czynników ryzyka, to:

A. Kwestionariusz CAMBRA zaakceptowany przez ADA
B. Wskaźnik RCI (root caries index) według Katza
C. Test bakteryjny Dentobuff
D. Test CRT-bacteria, oceniający liczbę kolonii bakterii S. mutans i Lactobacillus spp. w próbce śliny pobranej od pacjenta w warunkach ambulatoryjnych, bez konieczności hodowli laboratoryjnej
E. Program komputerowy opracowany przez D. Bratthalla i współpracowników

KLUCZ: e

WYJAŚNIENIE:
**Program Bratthalla i współpracowników** (2004) jest bezpłatnym, interaktywnym narzędziem edukacyjnym dostępnym w internecie, które po wprowadzeniu danych wizualizuje procentowy udział poszczególnych **czynników ryzyka** próchnicy oraz aktualne szanse na uniknięcie jej przyrostu. Kwestionariusz **CAMBRA** i wskaźnik **RCI** to odrębne narzędzia oceny ryzyka i intensywności próchnicy korzenia, a testy **Dentobuff** i **CRT-bacteria** służą do oceny parametrów śliny i flory bakteryjnej, nie do wizualizacji procentowego udziału czynników ryzyka.

PROJEKT:
encja: identyfikacja programu komputerowego Bratthalla na podstawie jego funkcji i sposobu udostępnienia
dowód: [13.15] "Od kilku lat dostępny jest edukacyjny interaktywny program komputerowy opracowany przez D. Bratthalla i wsp. (2004) do oceny ryzyka próchnicy u pacjenta. Po wprowadzeniu danych wizualizuje on procentowy udział poszczególnych czynników ryzyka próchnicy."
A: mutacja=podmiana identyfikowanego narzędzia na CAMBRA | kotwica=CAMBRA jest też narzędziem oceny ryzyka próchnicy opisanym w tym samym akapicie | granica=[13.15] CAMBRA jest kwestionariuszem kwalifikującym do grup ryzyka, nie programem wizualizującym procentowy udział czynników
B: mutacja=podmiana identyfikowanego narzędzia na RCI | kotwica=RCI jest też wskaźnikiem liczbowym związanym z ryzykiem, więc brzmi wiarygodnie | granica=[13.15] RCI ocenia intensywność próchnicy korzenia jako proporcję powierzchni, nie wizualizuje procentowego udziału czynników ryzyka
C: mutacja=podmiana identyfikowanego narzędzia na test Dentobuff | kotwica=Dentobuff jest realnym testem wymienionym w tym samym akapicie | granica=[13.15] Dentobuff ocenia parametry śliny, nie jest programem komputerowym wizualizującym czynniki ryzyka
D: mutacja=podmiana identyfikowanego narzędzia na test CRT-bacteria, z rozbudowanym opisem | kotwica=rozbudowany opis brzmi na pierwszy rzut oka precyzyjnie i fachowo | granica=[13.15] CRT-bacteria ocenia liczbę kolonii bakteryjnych w ślinie, nie jest programem komputerowym
E: KLUCZ

---
ID: ZAC13-046
TEMAT: ZAC-13
TYP: T-UZUP
POZIOM: średnie

PYTANIE:
Po jakim czasie należy ponownie ocenić zmianę próchnicową na wolnej powierzchni gładkiej, oszacowaną wstępnie jako trudną do jednoznacznego zakwalifikowania (aktywna czy przewlekła)?

A. po 1 miesiącu
B. po 3 miesiącach
C. po 6 miesiącach
D. po 12 miesiącach
E. po 24 miesiącach, co odpowiada górnej granicy przedziału czasowego opisywanego dla progresji zmian ograniczonych do szkliwa aż do ich uwidocznienia w obrazie radiologicznym powierzchni stycznych

KLUCZ: c

WYJAŚNIENIE:
Zmianę na wolnej powierzchni gładkiej, której trudno jednoznacznie ocenić aktywność, należy powtórnie skontrolować po upływie **6 miesięcy**, a w przypadku stwierdzonej progresji podjąć leczenie inwazyjne. Ten sam interwał (6 miesięcy) obowiązuje również przy kontroli pacjentów o niskim ryzyku próchnicy leczonych nieinwazyjnie. Krótsze odstępy nie dają czasu na uwidocznienie realnej zmiany, a znacznie dłuższe (rzędu lat) dotyczą całkowicie innego zjawiska — powolnej progresji zmian szkliwnych do zębiny, a nie rutynowej kontroli klinicznej.

PROJEKT:
encja: odstęp czasowy do ponownej oceny trudnej do jednoznacznego zakwalifikowania zmiany na wolnej powierzchni gładkiej
dowód: [13.17] "Zmianę należy powtórnie ocenić po upływie 6 miesięcy i w przypadku progresji podjąć leczenie inwazyjne."
A: mutacja=podmiana wartości na znacznie krótszy okres | kotwica=krótki okres brzmi jak ostrożne, częste monitorowanie | granica=[13.17] przyjęty interwał kontroli to 6 miesięcy, nie 1 miesiąc
B: mutacja=podmiana wartości na sąsiedni krótszy okres | kotwica=wartość bliska poprawnej, więc łatwa do pomylenia | granica=[13.17] przyjęty interwał kontroli to 6 miesięcy, nie 3 miesiące
C: KLUCZ
D: mutacja=podmiana wartości na sąsiedni dłuższy okres | kotwica=roczna kontrola brzmi jak typowy, standardowy interwał w stomatologii zachowawczej | granica=[13.17] przyjęty interwał kontroli to 6 miesięcy, nie 12 miesięcy
E: mutacja=podmiana wartości na znacznie dłuższy okres, z fałszywym uzasadnieniem odwołującym się do innego zjawiska | kotwica=przywołany fakt o progresji zmian szkliwnych (2–6 lat) jest prawdziwy, ale dotyczy innego zagadnienia | granica=[13.17] interwał kontroli klinicznej wynosi 6 miesięcy, a nie lata — to osobna kwestia od tempa progresji zmiany nieleczonej

---
ID: ZAC13-047
TEMAT: ZAC-13
TYP: T-ZEST
POZIOM: trudne

PYTANIE:
Oceń poprawność stwierdzeń dotyczących decyzji terapeutycznych przy zmianach próchnicowych powierzchni stycznej ograniczonych do szkliwa lub zaczynających obejmować zębinę:

1) Zmiana ograniczona do szkliwa na powierzchni stycznej powinna być zawsze leczona inwazyjnie, niezależnie od poziomu ryzyka próchnicy pacjenta.
2) Progresja zmiany w obrębie szkliwa jest szybka — zmiany w zębinie stają się widoczne na radiogramach już po kilku tygodniach.
3) U pacjentów z wysokim lub umiarkowanym ryzykiem próchnicy zmianę obejmującą całe szkliwo i zaczynającą obejmować zębinę należy leczyć operacyjnie.
4) Zęby z ubytkami twardych tkanek widocznymi na radiogramach powinny być leczone chirurgicznie, czyli wypełnione.
5) Decyzję o leczeniu zmiany na powierzchni stycznej podejmuje się wyłącznie na podstawie badania histologicznego pobranej tkanki.

A. 3 i 5
B. 2 i 4
C. 1, 3, 4 i 5
D. 3 i 4
E. tylko 2

KLUCZ: d

WYJAŚNIENIE:
U pacjentów młodych lub z **wysokim bądź umiarkowanym ryzykiem** próchnicy zmianę obejmującą całe szkliwo i zaczynającą obejmować zębinę należy leczyć **operacyjnie**, a zęby z ubytkami twardych tkanek widocznymi na radiogramach — leczyć chirurgicznie, czyli wypełnić. Zmiana ograniczona wyłącznie do szkliwa nie jest jednak leczona zawsze inwazyjnie — u pacjentów o niskim ryzyku stosuje się postępowanie zapobiegawcze z kontrolą po 6 miesiącach. Progresja zmiany w szkliwie jest przy tym **powolna** (2–6 lat), a decyzję terapeutyczną podejmuje się na podstawie obrazu **radiologicznego**, a nie badania histologicznego.

PROJEKT:
encja: kryteria decyzji terapeutycznej (inwazyjne vs nieinwazyjne) przy zmianach próchnicowych powierzchni stycznej w zależności od zasięgu zmiany i poziomu ryzyka pacjenta
dowód: [13.17] "u młodych pacjentów lub pacjentów z wysokim bądź umiarkowanym ryzykiem próchnicy należy leczyć taką zmianę operacyjnie. W przypadku pacjentów o niskim ryzyku postępuje się nieinwazyjnie (zapobiegawczo) z następczą kontrolą zmiany po 6 miesiącach. Zęby z ubytkami twardych tkanek widocznymi na radiogramach powinny być leczone chirurgicznie, tj. wypełnione."
prawda: 3, 4
fałsz: 1 — [13.17] "W przypadku pacjentów o niskim ryzyku postępuje się nieinwazyjnie (zapobiegawczo) z następczą kontrolą zmiany po 6 miesiącach"; 2 — [13.17] "progresja zmiany w obrębie szkliwa jest powolna: upływa 2–6 lat, zanim zmiany w zębinie będą widoczne na radiogramach"; 5 — [13.17] "decyzję podejmuje się jedynie na podstawie radiologicznego obrazu zmiany"
A: mutacja=podmiana pozycji 4 na 5 | kotwica=pozycja 5 brzmi wiarygodnie, bo histologia kojarzy się z metodą obiektywną i dokładną | granica=[13.17] decyzję podejmuje się na podstawie obrazu radiologicznego, nie badania histologicznego
B: mutacja=podmiana pozycji 3 na 2 | kotwica=pozycja 2 brzmi wiarygodnie, bo dotyczy tempa progresji zmiany, tematu poruszanego w tym samym akapicie | granica=[13.17] progresja zmiany w szkliwie jest powolna (2–6 lat), nie szybka, więc pozycja 2 jest fałszywa
C: mutacja=dodanie pozycji 1, 5 | kotwica=pozycje 1 i 5 brzmią wiarygodnie, bo dotyczą tego samego zagadnienia decyzji terapeutycznej | granica=[13.17] pozycje 1 i 5 są fałszywe wobec rzeczywistych kryteriów decyzji opisanych w źródle
D: KLUCZ
E: mutacja=podmiana pozycji 3, 4 na 2 | kotwica=pozycja 2 brzmi wiarygodnie, bo dotyczy tempa progresji zmiany | granica=[13.17] pozycja 2 jest fałszywa, a pominięte pozycje 3 i 4 są prawdziwe

---
ID: ZAC13-048
TEMAT: ZAC-13
TYP: T-UZUP
POZIOM: trudne

PYTANIE:
Do gabinetu zgłasza się dorosły pacjent o niskim ryzyku próchnicy (dobra higiena, prawidłowa dieta, brak innych czynników ryzyka). W obrazie radiologicznym stwierdzono u niego zmianę ograniczoną do szkliwa na powierzchni stycznej, bez cech zajęcia zębiny. Jakie postępowanie jest wskazane?

A. Natychmiastowe opracowanie ubytku i wypełnienie
B. Postępowanie nieinwazyjne (zapobiegawcze) z kontrolą zmiany po 6 miesiącach
C. Ekstrakcja zęba jako metoda najbardziej radykalna
D. Leczenie kanałowe w celu ochrony miazgi
E. Natychmiastowe leczenie operacyjne, niezależnie od poziomu ryzyka pacjenta

KLUCZ: b

WYJAŚNIENIE:
U pacjenta o **niskim ryzyku** próchnicy zmianę ograniczoną do szkliwa leczy się **nieinwazyjnie** (zapobiegawczo), z następczą kontrolą po **6 miesiącach** — dopiero stwierdzona progresja uzasadnia leczenie inwazyjne. Natychmiastowe opracowanie ubytku, ekstrakcja czy leczenie kanałowe byłyby nieproporcjonalnie inwazyjne wobec zmiany ograniczonej wyłącznie do szkliwa. Leczenie operacyjne niezależnie od ryzyka jest zarezerwowane dla pacjentów młodych lub z wysokim bądź umiarkowanym ryzykiem, nie dla tego przypadku.

PROJEKT:
encja: dobór postępowania terapeutycznego dla zmiany ograniczonej do szkliwa u dorosłego pacjenta o niskim ryzyku próchnicy
dowód: [13.17] "W przypadku pacjentów o niskim ryzyku postępuje się nieinwazyjnie (zapobiegawczo) z następczą kontrolą zmiany po 6 miesiącach."
A: mutacja=podmiana postępowania na natychmiastowe wypełnienie | kotwica=natychmiastowe działanie brzmi jak ostrożne, „bezpieczne” podejście kliniczne | granica=[13.17] zmiana ograniczona do szkliwa u pacjenta niskiego ryzyka jest leczona nieinwazyjnie, nie przez natychmiastowe wypełnienie
B: KLUCZ
C: mutacja=podmiana postępowania na ekstrakcję | kotwica=brzmi jak celowo skrajna, łatwa do odrzucenia opcja | granica=[13.17] zmiana ograniczona do szkliwa nie uzasadnia żadnego zabiegu radykalnego, tym bardziej ekstrakcji
D: mutacja=podmiana postępowania na leczenie kanałowe | kotwica=ochrona miazgi brzmi jak uzasadniony cel kliniczny w ogólnym sensie | granica=[13.17] zmiana ograniczona do szkliwa nie zagraża miazdze i nie wymaga leczenia kanałowego
E: mutacja=zaprzeczenie roli poziomu ryzyka w decyzji terapeutycznej | kotwica=leczenie operacyjne rzeczywiście bywa wskazane przy innym poziomie ryzyka, więc brzmi wiarygodnie w oderwaniu od kontekstu | granica=[13.17] leczenie operacyjne niezależnie od ryzyka dotyczy pacjentów młodych lub z wysokim/umiarkowanym ryzykiem, nie tego przypadku niskiego ryzyka

---
ID: ZAC13-049
TEMAT: ZAC-13
TYP: T-OCEN
POZIOM: średnie

PYTANIE:
Który wskaźnik oceny intensywności próchnicy korzenia oblicza się według wzoru (RD + RF)/(RD + RF + RN) × 100?

A. Wskaźnik RCI (root caries index) według Katza
B. Kwestionariusz CAMBRA
C. Program komputerowy Bratthalla
D. Test bakteryjny CRT-bacteria
E. Wskaźnik radiologiczny opracowany przez Grondahla i współpracowników w 1977 roku, wykorzystywany do oceny zaawansowania zmian próchnicowych widocznych na radiogramie

KLUCZ: a

WYJAŚNIENIE:
**Wskaźnik RCI** (root caries index) według Katza określa liczbę zmian próchnicowych korzenia jako proporcję **odsłoniętych powierzchni korzenia**, obliczaną według wzoru uwzględniającego liczbę powierzchni ze zmianami (RD), wypełnionych (RF) i odsłoniętych (RN). Kwestionariusz **CAMBRA** i program **Bratthalla** służą do ogólnej kwalifikacji ryzyka próchnicy, nie do obliczania konkretnego wzoru procentowego, a wskaźnik **Grondahla** dotyczy zupełnie innego zagadnienia — oceny zaawansowania zmian na radiogramie, nie intensywności próchnicy korzenia.

PROJEKT:
encja: identyfikacja wskaźnika RCI na podstawie jego wzoru obliczeniowego
dowód: [13.15] "W ocenie intensywności próchnicy korzenia można zastosować wskaźnik próchnicy korzenia według Katza (root caries index – RCI)... Wskaźnik, wyrażany w procentach, oblicza się według wzoru: (RD + RF)/(RD + RF + RN) × 100."
A: KLUCZ
B: mutacja=podmiana identyfikowanego narzędzia na CAMBRA | kotwica=CAMBRA jest też narzędziem oceny ryzyka próchnicy korzenia opisanym w tym samym akapicie | granica=[13.15] CAMBRA jest kwestionariuszem kwalifikującym do grup ryzyka, nie wzorem liczbowym
C: mutacja=podmiana identyfikowanego narzędzia na program Bratthalla | kotwica=program Bratthalla jest też narzędziem liczbowym ocenianym procentowo, więc brzmi wiarygodnie | granica=[13.15] program Bratthalla wizualizuje udział czynników ryzyka, nie oblicza proporcji powierzchni korzenia wg podanego wzoru
D: mutacja=podmiana identyfikowanego narzędzia na test CRT-bacteria | kotwica=CRT-bacteria jest realnym testem wymienionym w tym rozdziale | granica=[13.15] CRT-bacteria ocenia liczbę kolonii bakteryjnych, nie jest wzorem opartym na powierzchniach korzenia
E: mutacja=podmiana identyfikowanego narzędzia na wskaźnik Grondahla, z rozbudowanym opisem | kotwica=przywołany fakt o Grondahlu i roku 1977 jest prawdziwy, tylko dotyczy innego wskaźnika | granica=[13.10] wskaźnik Grondahla dotyczy oceny radiologicznego zaawansowania zmian, nie proporcji powierzchni korzenia wg wzoru RCI

---
ID: ZAC13-050
TEMAT: ZAC-13
TYP: T-UZUP
POZIOM: trudne

PYTANIE:
Dlaczego stwierdzenie szaroniebieskiego zabarwienia tkanek zęba wokół wypełnienia amalgamatowego nie jest jednoznacznym dowodem próchnicy wtórnej?

A. Ponieważ takie samo zabarwienie mogą powodować także produkty korozji amalgamatu wnikające w kanaliki zębinowe lub odbicie światła od wypełnienia
B. Ponieważ zabarwienie amalgamatowe zawsze ustępuje samoistnie po kilku miesiącach, niezależnie od jego przyczyny
C. Ponieważ próchnica wtórna przy wypełnieniach amalgamatowych w ogóle nie powoduje żadnej zmiany zabarwienia tkanek
D. Ponieważ zabarwienie to jest wyłącznie efektem starzenia się materiału wypełniającego, niezwiązanym z żadnym procesem patologicznym
E. Ponieważ ocena zabarwienia wymaga zastosowania metod histologicznych, niedostępnych w warunkach klinicznych

KLUCZ: a

WYJAŚNIENIE:
Szaroniebieskie zabarwienie tkanek wokół wypełnienia amalgamatowego jest **niejednoznaczne diagnostycznie**, ponieważ może wynikać zarówno z próchnicy wtórnej, jak i z **korozji amalgamatu** wnikającej w kanaliki zębinowe, albo po prostu z **odbicia światła** od samego wypełnienia. To właśnie ta wieloznaczność przyczynowa — a nie brak zmiany zabarwienia czy konieczność badania histologicznego — sprawia, że amalgamat jest szczególnie trudnym materiałem w diagnostyce próchnicy wtórnej. Dodatkowym utrudnieniem jest sama cecha materiału, jaką jest naturalne występowanie rowka wokół wypełnienia, niebędącego automatycznie miejscem rozwoju próchnicy.

PROJEKT:
encja: przyczyna niejednoznaczności diagnostycznej szaroniebieskiego zabarwienia tkanek wokół wypełnień amalgamatowych
dowód: [13.20] "Występujące wokół wypełnień amalgamatowych szaroniebieskie zabarwienie tkanek zęba może być następstwem próchnicy wtórnej, wniknięcia produktów korozji amalgamatu w kanaliki zębinowe lub odbicia światła od wypełnienia."
A: KLUCZ
B: mutacja=podmiana przyczyny na samoistne ustępowanie zabarwienia | kotwica=samoistne ustępowanie brzmi jak uspokajający, łatwy do zapamiętania mechanizm | granica=[13.20] źródło nie wskazuje samoistnego ustępowania zabarwienia jako przyczyny niejednoznaczności diagnostycznej
C: mutacja=zaprzeczenie związku próchnicy wtórnej z zabarwieniem | kotwica=brzmi jak stanowcze, uspokajające zaprzeczenie problemu | granica=[13.20] próchnica wtórna jest jedną z realnych przyczyn tego zabarwienia, więc nie można jej wykluczyć
D: mutacja=podmiana przyczyny na starzenie się materiału | kotwica=starzenie się materiału stomatologicznego brzmi jak wiarygodny, neutralny proces | granica=[13.20] źródło wskazuje korozję i odbicie światła, nie ogólne starzenie się materiału, jako przyczyny niejednoznaczności
E: mutacja=podmiana przyczyny na konieczność badania histologicznego | kotwica=badanie histologiczne brzmi jak metoda obiektywna, więc jego konieczność brzmi wiarygodnie | granica=[13.20] źródło nie wymaga badania histologicznego — problemem jest wieloznaczność przyczynowa samego zabarwienia klinicznego

---
ID: ZAC13-051
TEMAT: ZAC-13
TYP: T-ZEST
POZIOM: trudne

PYTANIE:
Oceń poprawność stwierdzeń dotyczących próchnicy powierzchni żującej oraz próchnicy korzenia:

1) Próchnica w dołkach i bruzdach na powierzchni żującej jest łatwa do zdiagnozowania we wczesnym stadium.
2) Nawet rozległa, zaawansowana zmiana próchnicy korzenia jest zazwyczaj głęboka, sięgająca blisko miazgi.
3) Energiczne zgłębnikowanie zmiany próchnicy korzenia jest zalecaną metodą potwierdzenia jej aktywności.
4) Dostrzegalne na radiogramach zmiany demineralizacyjne powierzchni żującej powinny być leczone chirurgicznie.
5) Zlewające się zmiany próchnicy korzenia nigdy nie prowadzą do odłamania korony zęba.

A. tylko 1
B. tylko 4
C. 2, 4 i 5
D. 1, 3, 4 i 5
E. tylko 3

KLUCZ: b

WYJAŚNIENIE:
Próchnica w dołkach i bruzdach jest **trudna**, a nie łatwa, do zdiagnozowania we wczesnym stadium, dlatego te miejsca są szczególnie podatne na rozwój zmiany — dopiero **dostrzegalne na radiogramach** zmiany demineralizacyjne powierzchni żującej kwalifikują się do leczenia chirurgicznego. Nawet rozległa zmiana próchnicy korzenia jest zazwyczaj **płytka**, a nie głęboka, a energiczne zgłębnikowanie jest wręcz **przeciwwskazane**, bo może uszkodzić powierzchnię zęba. Zlewające się zmiany korzenia mogą natomiast okrążyć szyjkę zęba i doprowadzić do **odłamania korony**, więc stwierdzenie 5 jest fałszywe.

PROJEKT:
encja: trudność wczesnej diagnostyki próchnicy powierzchni żującej oraz cechy zaawansowanej próchnicy korzenia (głębokość, ryzyko zgłębnikowania, ryzyko odłamania korony)
dowód: [13.18] "Próchnica w dołkach i bruzdach występujących na powierzchni żującej jest trudna do zdiagnozowania we wczesnym stadium i dlatego są one szczególnie podatnymi na próchnicę miejscami. Dostrzegalne na radiogramach zmiany demineralizacyjne powinny być leczone chirurgicznie."
prawda: 4
fałsz: 1 — [13.18] "Próchnica w dołkach i bruzdach występujących na powierzchni żującej jest trudna do zdiagnozowania we wczesnym stadium"; 2 — [13.19] "Nawet rozległa zmiana jest płytka"; 3 — [13.19] "Należy unikać energicznego zgłębnikowania zmiany, aby nie uszkodzić powierzchni zęba"; 5 — [13.19] "Zlewające się zmiany próchnicowe mogą okrążyć szyjkę zęba i w dalszej konsekwencji doprowadzić do odłamania korony zęba"
A: mutacja=podmiana pozycji 4 na 1 | kotwica=pozycja 1 brzmi wiarygodnie, bo dotyczy tego samego tematu co pozycja 4 (diagnostyka powierzchni żującej) | granica=[13.18] próchnica w dołkach i bruzdach jest trudna, nie łatwa, do zdiagnozowania we wczesnym stadium
B: KLUCZ
C: mutacja=dodanie pozycji 2, 5 | kotwica=pozycje 2 i 5 dotyczą próchnicy korzenia i brzmią spójnie razem z pozycją 4 | granica=[13.19] pozycje 2 i 5 są fałszywe wobec rzeczywistych cech opisanych w źródle
D: mutacja=dodanie pozycji 1, 3, 5 | kotwica=cztery z pięciu pozycji tworzą pozornie obszerny, wiarygodny zestaw | granica=[13.18] [13.19] pozycje 1, 3 i 5 są fałszywe wobec rzeczywistych faktów opisanych w źródle
E: mutacja=podmiana pozycji 4 na 3 | kotwica=pozycja 3 brzmi wiarygodnie, bo dotyczy realnego narzędzia diagnostycznego (zgłębnika) | granica=[13.19] energiczne zgłębnikowanie jest niezalecane, nie jest metodą potwierdzania aktywności zmiany

---
ID: ZAC13-052
TEMAT: ZAC-13
TYP: T-ZEST
POZIOM: trudne

PYTANIE:
Oceń poprawność stwierdzeń dotyczących diagnostyki próchnicy wtórnej:

1) Nie istnieją metody jednoznacznie odróżniające aktywną postać próchnicy wtórnej od nieaktywnej.
2) Diagnoza próchnicy wtórnej opiera się na badaniu wizualnym, zgłębnikowaniu i badaniu radiologicznym.
3) Do objawów próchnicy wtórnej należą plama próchnicowa wokół wypełnienia, szczelina brzeżna oraz przebarwienie tkanek wokół wypełnienia.
4) Jeśli zmiana próchnicy wtórnej nie ulega progresji, może nie wymagać interwencji.
5) Próchnica wtórna występuje wyłącznie na koronie zęba i nigdy nie obejmuje korzenia.

A. 1 i 4
B. 2, 3 i 4
C. 1, 2, 3 i 5
D. 1, 3, 4 i 5
E. 1, 2, 3 i 4

KLUCZ: e

WYJAŚNIENIE:
Brak jest metod jednoznacznie odróżniających **aktywną** postać próchnicy wtórnej od nieaktywnej, a jej diagnoza opiera się na badaniu **wizualnym, zgłębnikowaniu i badaniu radiologicznym**. Do typowych objawów należą plama próchnicowa wokół wypełnienia, szczelina brzeżna i przebarwienie tkanek, a jeśli zmiana nie ulega **progresji**, może wcale nie wymagać interwencji. Próchnica wtórna występuje jednak zarówno na **koronie, jak i na korzeniu**, często wzdłuż połączenia szkliwno-cementowego, więc stwierdzenie 5 jest fałszywe.

PROJEKT:
encja: cechy diagnostyczne próchnicy wtórnej (brak metod różnicujących aktywność, metody diagnostyczne, objawy, kryterium interwencji) oraz lokalizacja zmiany
dowód: [13.20] "Diagnoza jest oparta na badaniu wizualnym, zgłębnikowaniu i badaniu radiologicznym. Brak jest metod odróżniających postać aktywną od nieaktywnej."
prawda: 1, 2, 3, 4
fałsz: 5 — [13.20] "Występuje na koronie i korzeniu, często wzdłuż połączenia szkliwno-cementowego"
A: mutacja=usunięcie pozycji 2, 3 | kotwica=pozostawione pozycje 1 i 4 same w sobie brzmią wiarygodnie i kompletnie | granica=[13.20] pominięte pozycje 2 i 3 są równie prawdziwe wobec źródła
B: mutacja=usunięcie pozycji 1 | kotwica=trzy z pięciu pozycji tworzą pozornie spójny zestaw dotyczący diagnostyki i objawów | granica=[13.20] pominięta pozycja 1 jest równie prawdziwa wobec źródła
C: mutacja=podmiana pozycji 4 na 5 | kotwica=pozycja 5 brzmi wiarygodnie, bo dotyczy lokalizacji zmiany, tematu poruszanego w tym samym akapicie | granica=[13.20] próchnica wtórna występuje zarówno na koronie, jak i na korzeniu, więc pozycja 5 jest fałszywa
D: mutacja=podmiana pozycji 2 na 5 | kotwica=pozycja 5 brzmi wiarygodnie, bo dotyczy lokalizacji zmiany | granica=[13.20] pozycja 5 jest fałszywa, a pominięta pozycja 2 jest prawdziwa
E: KLUCZ

---
ID: ZAC13-053
TEMAT: ZAC-13
TYP: T-UZUP
POZIOM: trudne

PYTANIE:
W ciągu ilu lat następuje progresja zmiany próchnicowej ograniczonej do szkliwa powierzchni stycznej, zanim zmiany w zębinie staną się widoczne na radiogramach?

A. 0,5–1 roku
B. 1–2 lat
C. 2–6 lat
D. 6–10 lat
E. ponad 10 lat, co współgra z ogólną obserwacją, że zmiany ograniczone wyłącznie do szkliwa cechują się bardzo powolną, wieloletnią dynamiką progresji niezależnie od poziomu higieny jamy ustnej pacjenta

KLUCZ: c

WYJAŚNIENIE:
Progresja zmiany próchnicowej ograniczonej do **szkliwa** powierzchni stycznej jest **powolna** — upływa **2–6 lat**, zanim zmiany w zębinie staną się widoczne na radiogramach. Ta długa dynamika tłumaczy, dlaczego zmiany ograniczone do szkliwa mogą być leczone nieinwazyjnie z kontrolą co 6 miesięcy, a nie natychmiastowo. Zmiana nie ulegnie jednak zatrzymaniu samoistnie — konieczna jest poprawa poziomu higieny i całkowita eliminacja płytki, niezależnie od upływu czasu.

PROJEKT:
encja: czas progresji zmiany próchnicowej ograniczonej do szkliwa powierzchni stycznej do momentu uwidocznienia zmian w zębinie na radiogramie
dowód: [13.17] "progresja zmiany w obrębie szkliwa jest powolna: upływa 2–6 lat, zanim zmiany w zębinie będą widoczne na radiogramach"
A: mutacja=podmiana wartości na znacznie krótszy zakres | kotwica=krótki zakres brzmi jak intuicyjne, „bezpieczne” tempo progresji zmiany nieleczonej | granica=[13.17] przyjęty zakres to 2–6 lat, nie 0,5–1 roku
B: mutacja=podmiana wartości na sąsiedni krótszy zakres | kotwica=wartość zbliżona do poprawnej, łatwa do pomylenia | granica=[13.17] przyjęty zakres to 2–6 lat, nie 1–2 lata
C: KLUCZ
D: mutacja=podmiana wartości na sąsiedni dłuższy zakres | kotwica=wartość bezpośrednio sąsiadująca z górną granicą poprawnego zakresu | granica=[13.17] przyjęty zakres to 2–6 lat, nie 6–10 lat
E: mutacja=podmiana wartości na znacznie dłuższy zakres, z rozbudowanym fałszywym uzasadnieniem | kotwica=rozbudowane uzasadnienie brzmi na pierwszy rzut oka spójnie i fachowo | granica=[13.17] przyjęty zakres progresji to 2–6 lat, nie ponad 10 lat, a tempo progresji nie jest niezależne od higieny — bez poprawy higieny zmiana się nie zatrzyma

---
ID: ZAC13-054
TEMAT: ZAC-13
TYP: T-OCEN
POZIOM: średnie

PYTANIE:
Wskaż liczbę naturalnych zębów, poniżej której posiadanie mniejszej ich liczby uznaje się za czynnik ryzyka rozwoju próchnicy korzenia:

A. 5
B. 7
C. 8
D. 9
E. 12

KLUCZ: d

WYJAŚNIENIE:
Za czynnik ryzyka rozwoju próchnicy korzenia uznaje się posiadanie **mniej niż 9 naturalnych zębów**, obok takich czynników jak odsłonięte korzenie, kieszonki przyzębne powyżej 3 mm czy uprzedni rozwój próchnicy korzenia. Wartości sąsiednie mogłyby sugerować inny, niepotwierdzony próg liczbowy, dlatego istotne jest zapamiętanie dokładnej granicy, a nie jedynie ogólnego kierunku zależności (mniej zębów = wyższe ryzyko). Ten czynnik jest jednym z kilku ocenianych łącznie przy kwalifikacji pacjenta do grupy ryzyka próchnicy korzenia.

PROJEKT:
encja: dokładny próg liczby naturalnych zębów uznawany za czynnik ryzyka rozwoju próchnicy korzenia
dowód: [13.15] "posiadanie mniej niż 9 naturalnych zębów, uprzedni rozwój próchnicy korzenia"
A: mutacja=podmiana wartości na znacznie niższą | kotwica=niska wartość brzmi wiarygodnie jako próg „poważnego” ubytku uzębienia | granica=[13.15] przyjęty próg to mniej niż 9 zębów, nie 5
B: mutacja=podmiana wartości na sąsiednią niższą | kotwica=wartość bliska poprawnej, więc łatwa do pomylenia | granica=[13.15] przyjęty próg to mniej niż 9 zębów, nie 7
C: mutacja=podmiana wartości na sąsiednią niższą | kotwica=wartość bezpośrednio sąsiadująca z poprawną | granica=[13.15] przyjęty próg to mniej niż 9 zębów, nie 8
D: KLUCZ
E: mutacja=podmiana wartości na sąsiednią wyższą | kotwica=wartość bezpośrednio sąsiadująca z poprawną od góry | granica=[13.15] przyjęty próg to mniej niż 9 zębów, nie 12

---
ID: ZAC13-055
TEMAT: ZAC-13
TYP: T-ZEST
POZIOM: trudne

PYTANIE:
Oceń poprawność stwierdzeń dotyczących oceny ryzyka próchnicy:

1) Ocena ryzyka próchnicy opiera się na wywiadzie, badaniu klinicznym oraz specjalnych testach, takich jak ocena szybkości wydzielania i pojemności buforowej śliny.
2) Kwestionariusz CAMBRA kwalifikuje pacjenta do jednej z czterech grup ryzyka: niskiego, umiarkowanego, wysokiego lub bardzo wysokiego.
3) Wskaźnik RCI według Katza wyraża liczbę zmian próchnicowych korzenia jako proporcję zębów bezzębnych w jamie ustnej pacjenta.
4) Program komputerowy opracowany przez Bratthalla i współpracowników jest dostępny wyłącznie odpłatnie, w wersji papierowej.
5) Kwestionariusz CAMBRA jest przeznaczony wyłącznie dla dzieci w wieku 0–6 lat.

A. 2 i 4
B. 1 i 2
C. 1 i 3
D. 2, 4 i 5
E. 1, 2, 3 i 5

KLUCZ: b

WYJAŚNIENIE:
Ocena ryzyka próchnicy opiera się na **wywiadzie**, **badaniu klinicznym** i **specjalnych testach**, takich jak ocena szybkości wydzielania i pojemności buforowej śliny, a kwestionariusz **CAMBRA** kwalifikuje pacjenta do jednej z **czterech grup ryzyka**. Wskaźnik **RCI** wyraża proporcję **odsłoniętych powierzchni korzenia** ze zmianami próchnicowymi, a nie zębów bezzębnych, a program **Bratthalla** jest dostępny **bezpłatnie w internecie**, nie odpłatnie w wersji papierowej. Kwestionariusz CAMBRA obejmuje ponadto nie tylko małe dzieci, ale też dzieci starsze i osoby dorosłe, więc stwierdzenie 5 jest fałszywe.

PROJEKT:
encja: podstawy oceny ryzyka próchnicy (wywiad, badanie kliniczne, testy specjalne) oraz zakres stosowania kwestionariusza CAMBRA, w kontraście z błędnymi opisami wskaźnika RCI, programu Bratthalla i zakresu wiekowego CAMBRA
dowód: [13.15] "Opiera się na wywiadzie (status społeczny, choroby ogólne, nawyki dietetyczne, nawyki higieniczne, podaż fluorków), badaniu klinicznym (liczba i lokalizacja zmian próchnicy pierwotnej i wtórnej, liczba wypełnień w obrębie korony i korzenia oraz miejsca zalegania płytki) i specjalnych testach (szybkość wydzielania i pojemność buforowa śliny...)."
prawda: 1, 2
fałsz: 3 — [13.15] "Określa on liczbę zmian próchnicowych korzenia jako proporcję odsłoniętych powierzchni korzenia"; 4 — [13.15] "dostępny bezpłatnie w internecie do instalacji na komputerze wraz z podręcznikiem pod adresem www.mah.se"; 5 — [13.15] "dla dzieci w wieku 0– 6 lat oraz dla dzieci powyżej 6. roku życia i osób dorosłych"
A: mutacja=podmiana pozycji 1 na 4 | kotwica=pozycja 4 brzmi wiarygodnie, bo dostępność odpłatna jest typowa dla profesjonalnych narzędzi klinicznych | granica=[13.15] program Bratthalla jest dostępny bezpłatnie, nie odpłatnie, więc pozycja 4 jest fałszywa
B: KLUCZ
C: mutacja=podmiana pozycji 2 na 3 | kotwica=pozycja 3 brzmi wiarygodnie, bo dotyczy realnego wskaźnika liczbowego wymienionego w tym samym akapicie | granica=[13.15] RCI wyraża proporcję odsłoniętych powierzchni korzenia, nie zębów bezzębnych, więc pozycja 3 jest fałszywa
D: mutacja=podmiana pozycji 1 na 4, 5 | kotwica=pozycje 4 i 5 brzmią wiarygodnie, bo dotyczą realnych narzędzi opisanych w tym samym akapicie | granica=[13.15] pozycje 4 i 5 są fałszywe wobec rzeczywistych faktów opisanych w źródle
E: mutacja=dodanie pozycji 3, 5 | kotwica=cztery z pięciu pozycji tworzą pozornie obszerny, wiarygodny zestaw | granica=[13.15] pozycje 3 i 5 są fałszywe wobec rzeczywistych faktów opisanych w źródle

---
ID: ZAC13-056
TEMAT: ZAC-13
TYP: T-UZUP
POZIOM: trudne

PYTANIE:
Pacjent zgłasza się z odsłoniętymi korzeniami zębów, kieszonkami przyzębnymi o głębokości powyżej 3 mm, mniej niż 9 naturalnymi zębami oraz przebytą wcześniej próchnicą korzenia. Które z poniższych narzędzi zostało opracowane specjalnie do oceny intensywności próchnicy korzenia, wykorzystując proporcję odsłoniętych powierzchni korzenia?

A. Kwestionariusz CAMBRA
B. Program komputerowy Bratthalla
C. Wskaźnik RCI według Katza
D. Test bakteryjny CRT-bacteria
E. Wskaźnik radiologiczny Grondahla

KLUCZ: c

WYJAŚNIENIE:
Wszystkie wymienione u pacjenta cechy — odsłonięte korzenie, głębokie kieszonki, mało zębów naturalnych, przebyta próchnica korzenia — są uznanymi **czynnikami ryzyka** próchnicy korzenia, a narzędziem służącym do liczbowej oceny jej **intensywności** jest właśnie **wskaźnik RCI** według Katza, wyrażający proporcję odsłoniętych powierzchni korzenia objętych zmianą lub wypełnieniem. CAMBRA i program Bratthalla służą do ogólnej **kategoryzacji ryzyka**, a nie do obliczania konkretnej proporcji powierzchni korzenia, a wskaźnik Grondahla dotyczy zupełnie innego zagadnienia — oceny radiologicznego zaawansowania zmian.

PROJEKT:
encja: dobór narzędzia diagnostycznego (RCI) do ilościowej oceny intensywności próchnicy korzenia u pacjenta z wieloma czynnikami ryzyka tej choroby
dowód: [13.15] "za czynniki ryzyka rozwoju próchnicy korzenia uznaje się: występowanie zębów z odsłoniętymi korzeniami, z kieszonkami głębokości >3 mm, posiadanie mniej niż 9 naturalnych zębów, uprzedni rozwój próchnicy korzenia... W ocenie intensywności próchnicy korzenia można zastosować wskaźnik próchnicy korzenia według Katza (root caries index – RCI)... Określa on liczbę zmian próchnicowych korzenia jako proporcję odsłoniętych powierzchni korzenia."
A: mutacja=podmiana narzędzia na CAMBRA | kotwica=CAMBRA jest też narzędziem związanym z ryzykiem próchnicy korzenia, wymienionym w tym samym akapicie | granica=[13.15] CAMBRA kategoryzuje ryzyko do czterech grup, nie oblicza proporcji powierzchni korzenia
B: mutacja=podmiana narzędzia na program Bratthalla | kotwica=program Bratthalla jest też narzędziem liczbowym oceniającym ryzyko próchnicy | granica=[13.15] program Bratthalla wizualizuje udział czynników ryzyka, nie oblicza proporcji powierzchni korzenia
C: KLUCZ
D: mutacja=podmiana narzędzia na test CRT-bacteria | kotwica=CRT-bacteria jest realnym testem powiązanym z oceną ryzyka próchnicy | granica=[13.15] CRT-bacteria ocenia liczbę kolonii bakteryjnych w ślinie, nie proporcję powierzchni korzenia
E: mutacja=podmiana narzędzia na wskaźnik Grondahla | kotwica=przywołany wskaźnik radiologiczny jest prawdziwym narzędziem z tego rozdziału, tylko dotyczy innego zagadnienia | granica=[13.10] wskaźnik Grondahla ocenia zaawansowanie zmian na radiogramie, nie intensywność próchnicy korzenia wg proporcji powierzchni

---
ID: ZAC13-057
TEMAT: ZAC-13
TYP: T-UZUP
POZIOM: trudne

PYTANIE:
W którym roku D. Bratthall wraz ze współpracownikami opracował edukacyjny program komputerowy do oceny ryzyka próchnicy?

A. 1977, rok przypisywany zupełnie innemu narzędziu — wskaźnikowi radiologicznemu oceny zaawansowania zmian próchnicowych, opracowanemu przez zespół Grondahla, niezwiązanemu z oceną ryzyka próchnicy u pacjenta
B. 1998
C. 2001
D. 2010
E. 2004

KLUCZ: e

WYJAŚNIENIE:
Program komputerowy do oceny ryzyka próchnicy został opracowany przez **D. Bratthalla i współpracowników w 2004 roku** i od tego czasu jest dostępny bezpłatnie w internecie. Rok 1977 kojarzy się z tym rozdziałem, ale dotyczy zupełnie innego narzędzia — **wskaźnika radiologicznego Grondahla**, służącego do oceny zaawansowania zmian widocznych na radiogramie, a nie do szacowania ryzyka próchnicy u pacjenta. Pozostałe lata (1998, 2001, 2010) nie są w rozdziale przypisane żadnemu z omawianych narzędzi diagnostycznych.

PROJEKT:
encja: rok opracowania programu komputerowego Bratthalla do oceny ryzyka próchnicy, w kontraście z rokiem 1977 przypisanym innemu narzędziu (wskaźnikowi Grondahla)
dowód: [13.15] "opracowany przez D. Bratthalla i wsp. (2004) do oceny ryzyka próchnicy u pacjenta"
A: mutacja=podmiana roku na 1977, z rozbudowanym prawdziwym, ale niezwiązanym uzasadnieniem | kotwica=przywołany fakt o wskaźniku Grondahla i roku 1977 jest prawdziwy, tylko dotyczy zupełnie innego narzędzia | granica=[13.10] rok 1977 jest przypisany wskaźnikowi radiologicznemu Grondahla, nie programowi Bratthalla do oceny ryzyka
B: mutacja=podmiana roku na wartość niezwiązaną z żadnym narzędziem z rozdziału | kotwica=rok pod koniec lat 90. brzmi wiarygodnie jako początek informatyzacji narzędzi medycznych | granica=[13.15] program Bratthalla powstał w 2004 roku, nie w 1998
C: mutacja=podmiana roku na wartość niezwiązaną z żadnym narzędziem z rozdziału | kotwica=rok bliski poprawnemu, więc łatwy do pomylenia | granica=[13.15] program Bratthalla powstał w 2004 roku, nie w 2001
D: mutacja=podmiana roku na wartość niezwiązaną z żadnym narzędziem z rozdziału | kotwica=rok brzmi wiarygodnie jako stosunkowo współczesna aktualizacja narzędzia komputerowego | granica=[13.15] program Bratthalla powstał w 2004 roku, nie w 2010
E: KLUCZ

---
ID: ZAC13-058
TEMAT: ZAC-13
TYP: T-OCEN
POZIOM: średnie

PYTANIE:
Głębokość, na jaką sięgają najczęściej zmiany próchnicowe korzenia, wynosi:

A. 0,25–1 mm
B. 1–2 mm
C. 2–3 mm
D. 3–4 mm
E. ponad 4 mm, co odpowiada zaawansowanym, głębokim ubytkom sięgającym blisko komory miazgi i wymagającym rutynowo leczenia endodontycznego przed jakąkolwiek odbudową protetyczną

KLUCZ: a

WYJAŚNIENIE:
Zmiany próchnicowe korzenia są zazwyczaj **płytkie**, o głębokości **0,25–1 mm** — nawet zmiana rozległa obwodowo pozostaje płytka w wymiarze głębokości. To dlatego próchnicę korzenia można zwykle leczyć zachowawczo, bez rutynowego zagrożenia dla miazgi, a leczenie kanałowe bywa konieczne dopiero przy zmianach wyjątkowo głębokich. Płytki charakter zmiany nie oznacza jednak, że jest ona mało istotna klinicznie — zlewające się zmiany mogą mimo to okrążyć szyjkę zęba i doprowadzić do odłamania korony.

PROJEKT:
encja: typowa głębokość zmian próchnicowych korzenia
dowód: [13.14] "Na ogół zmiany są płytkie, o głębokości 0,25–1 mm."
A: KLUCZ
B: mutacja=podmiana wartości na sąsiedni wyższy zakres | kotwica=wartość bezpośrednio sąsiadująca z poprawną | granica=[13.14] przyjęta typowa głębokość to 0,25–1 mm, nie 1–2 mm
C: mutacja=podmiana wartości na wyższy zakres | kotwica=wartość rzędu kilku milimetrów brzmi wiarygodnie jako „typowy” ubytek próchnicowy | granica=[13.14] przyjęta typowa głębokość to 0,25–1 mm, nie 2–3 mm
D: mutacja=podmiana wartości na wyższy zakres | kotwica=wartość sugeruje zmianę zaawansowaną, co brzmi klinicznie wiarygodnie | granica=[13.14] przyjęta typowa głębokość to 0,25–1 mm, nie 3–4 mm
E: mutacja=podmiana wartości na znacznie wyższy zakres, z rozbudowanym fałszywym uzasadnieniem klinicznym | kotwica=rozbudowane uzasadnienie o zagrożeniu miazgi brzmi na pierwszy rzut oka fachowo i ostrożnie | granica=[13.14] zmiany próchnicy korzenia są zazwyczaj płytkie (0,25–1 mm), a nie głębokie, więc rutynowe leczenie kanałowe nie jest tu uzasadnione

```

Now running the audit pipeline on Tura 3.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Edit]_

_[Claude used Bash]_

_[Claude used Edit]_

_[Claude used Bash]_

_[Claude used Edit]_

_[Claude used Edit]_

Now re-running the audit to confirm hard errors are resolved.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Bash]_

_[Claude used Bash]_

29/29 confirmed, 0 unconfirmed, 0 warnings. Running the registry check.

_[Claude used Bash]_

Clean. Now applying the permutation plan and running the mandatory step-8 re-checks.

_[Claude used Bash]_

_[Claude used Bash]_

Step 8 clean. Now validate + SQL export + blind-review sheet for Tura 3.

_[Claude used Bash]_

Verifying the SQL formatting integrity.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

58 questions, 57 separators (correct for 58 items). Now re-auditing, re-verifying, and re-checking the registry on the combined chapter file.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Matches the known cosmetic limitation from Tura 1 (long ICDAS bilingual titles). Now generating combined SQL and blind-review arkusz.

_[Claude used Bash]_

Verifying final SQL formatting integrity for the combined chapter file.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Now writing the STAN-ZAC13.md documentation to the project.

_[Claude used Projects]_

Now sending the completed deliverables to the user.

**Claude shared: zac13-CALY-ROZDZIAL-arkusz.md, zac13-CALY-ROZDZIAL-final.sql**

Temat 13 (Diagnostyka próchnicy, Kaczmarek) jest zbatchowany w całości — 58 pytań w 3 turach, wszystkie przeszły pełny 10-krokowy pipeline z zerem błędów twardych.

Rozkład: Tura 1 (13.1–13.7, 19q), Tura 2 (13.8–13.13, 23q), Tura 3 (13.14–13.20, 16q) — złożone w jeden plik, ponownie zaudytowane i zweryfikowane jako całość. Audyt zbiorczy: 0 błędów, 33 ostrzeżenia i wszystkie kontekstowe (celowe długie dystraktory-pułapki, kwantyfikatory absolutne wynikające z wiążących kombinacji T-ZEST). Weryfikacja źródła: 100/100 cytatów potwierdzonych, 2 kosmetyczne ostrzeżenia o znanym już z Tury 1 ograniczeniu narzędzia (za długie dwujęzyczne tytuły ICDAS II nie łapią się w regex nagłówka — sam cytat i tak się zgadza). Rejestr: zero kolizji z 270 wcześniej wydanymi pytaniami, ID sekwencyjne 001–058 bez dziur i duplikatów.

Po drodze złapałem i naprawiłem powtórkę błędu z poprzedniej sesji (ZAC13-017) — w Turze 2 raz przypisałem pytaniu złą kombinację z `zest_builder.py` (skopiowaną z innego wiersza planu). Warto, żebyś wiedział: w Turze 3 przeszedłem na tryb, w którym `zest_builder.py` sam generuje gotowe opisy „mutacja=" do PROJEKT-u — to całkowicie wyeliminowało tę klasę błędów, więc od teraz tak będę robił zawsze. Pełna historia (błędy, poprawki, nowo odkryte pułapki narzędziowe) jest zapisana w `claude/STAN-ZAC13.md` w Projekcie.

Zgodnie z zasadą — **stop przed `registry.py add`**. Wysłałem Ci zbiorczy arkusz do ślepej recenzji (osobne okno czatu + materiał źródłowy) oraz gotowy SQL, żeby czekał na potwierdzenie. Daj znać, jak recenzja wyjdzie, to dokończymy import.

[attachment: zac13-CALY-ROZDZIAL-arkusz.md]

## Human

ZAC13-001 | a | 5 |
ZAC13-002 | e | 5 |
ZAC13-003 | b | 5 |
ZAC13-004 | d | 5 |
ZAC13-005 | - | 3 | NIEJASNE: brak informacji, czy zmiana była widoczna na wilgotnej powierzchni; bez tego nie da się jednoznacznie rozróżnić kodu 1 od kodu 2 ICDAS II
ZAC13-006 | a | 5 |
ZAC13-007 | a | 5 |
ZAC13-008 | c | 5 |
ZAC13-009 | e | 5 |
ZAC13-010 | a | 5 |
ZAC13-011 | c | 5 |
ZAC13-012 | e | 5 |
ZAC13-013 | c | 5 |
ZAC13-014 | b | 5 |
ZAC13-015 | d | 5 |
ZAC13-016 | d | 5 |
ZAC13-017 | b | 5 |
ZAC13-018 | c | 5 |
ZAC13-019 | b | 5 |
ZAC13-020 | b | 5 |
ZAC13-021 | e | 5 |
ZAC13-022 | - | 4 | DWIE: a i e — barwa nie decyduje o aktywności, a źródło wiąże aktywną zmianę także z umiejscowieniem przydziąsłowym, więc „niezależnie od umiejscowienia” w E również jest nieprawidłowe
ZAC13-023 | c | 5 |
ZAC13-024 | e | 5 |
ZAC13-025 | a | 5 |
ZAC13-026 | e | 5 |
ZAC13-027 | d | 5 |
ZAC13-028 | c | 5 |
ZAC13-029 | e | 5 |
ZAC13-030 | c | 5 |
ZAC13-031 | a | 5 |
ZAC13-032 | c | 5 |
ZAC13-033 | d | 5 |
ZAC13-034 | b | 5 |
ZAC13-035 | b | 5 |
ZAC13-036 | a | 5 |
ZAC13-037 | a | 5 |
ZAC13-038 | c | 5 |
ZAC13-039 | b | 5 |
ZAC13-040 | d | 5 |
ZAC13-041 | b | 5 |
ZAC13-042 | d | 5 |
ZAC13-043 | e | 5 |
ZAC13-044 | a | 5 |
ZAC13-045 | a | 5 |
ZAC13-046 | d | 5 |
ZAC13-047 | d | 5 |
ZAC13-048 | b | 5 |
ZAC13-049 | c | 5 |
ZAC13-050 | d | 5 |
ZAC13-051 | b | 5 |
ZAC13-052 | e | 5 |
ZAC13-053 | e | 5 |
ZAC13-054 | a | 5 |
ZAC13-055 | b | 5 |
ZAC13-056 | c | 5 |
ZAC13-057 | a | 5 |
ZAC13-058 | c | 5 |

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `zac13-recenzja-odpowiedzi.txt`**

```
ZAC13-001 | a | 5 |
ZAC13-002 | e | 5 |
ZAC13-003 | b | 5 |
ZAC13-004 | d | 5 |
ZAC13-005 | - | 3 | NIEJASNE: brak informacji, czy zmiana była widoczna na wilgotnej powierzchni; bez tego nie da się jednoznacznie rozróżnić kodu 1 od kodu 2 ICDAS II
ZAC13-006 | a | 5 |
ZAC13-007 | a | 5 |
ZAC13-008 | c | 5 |
ZAC13-009 | e | 5 |
ZAC13-010 | a | 5 |
ZAC13-011 | c | 5 |
ZAC13-012 | e | 5 |
ZAC13-013 | c | 5 |
ZAC13-014 | b | 5 |
ZAC13-015 | d | 5 |
ZAC13-016 | d | 5 |
ZAC13-017 | b | 5 |
ZAC13-018 | c | 5 |
ZAC13-019 | b | 5 |
ZAC13-020 | b | 5 |
ZAC13-021 | e | 5 |
ZAC13-022 | - | 4 | DWIE: a i e — barwa nie decyduje o aktywności, a źródło wiąże aktywną zmianę także z umiejscowieniem przydziąsłowym, więc „niezależnie od umiejscowienia” w E również jest nieprawidłowe
ZAC13-023 | c | 5 |
ZAC13-024 | e | 5 |
ZAC13-025 | a | 5 |
ZAC13-026 | e | 5 |
ZAC13-027 | d | 5 |
ZAC13-028 | c | 5 |
ZAC13-029 | e | 5 |
ZAC13-030 | c | 5 |
ZAC13-031 | a | 5 |
ZAC13-032 | c | 5 |
ZAC13-033 | d | 5 |
ZAC13-034 | b | 5 |
ZAC13-035 | b | 5 |
ZAC13-036 | a | 5 |
ZAC13-037 | a | 5 |
ZAC13-038 | c | 5 |
ZAC13-039 | b | 5 |
ZAC13-040 | d | 5 |
ZAC13-041 | b | 5 |
ZAC13-042 | d | 5 |
ZAC13-043 | e | 5 |
ZAC13-044 | a | 5 |
ZAC13-045 | a | 5 |
ZAC13-046 | d | 5 |
ZAC13-047 | d | 5 |
ZAC13-048 | b | 5 |
ZAC13-049 | c | 5 |
ZAC13-050 | d | 5 |
ZAC13-051 | b | 5 |
ZAC13-052 | e | 5 |
ZAC13-053 | e | 5 |
ZAC13-054 | a | 5 |
ZAC13-055 | b | 5 |
ZAC13-056 | c | 5 |
ZAC13-057 | a | 5 |
ZAC13-058 | c | 5 |

```

_[Claude used Bash]_

56/56 zgodność klucza — świetny wynik. Sprawdzam teraz dwie flagowane wątpliwości (005 i 022).

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

Applying the fix to both files identically.

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

Both fixes applied. Now re-running the mandatory pipeline (audit → verify → registry check) on the affected tura files and the combined file.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

0 hard errors in tura1 (same 14 warnings as before, previously reviewed). Now tura2, tura3, and the combined file.

_[Claude used Bash]_

0 hard errors on tura2 too. Now verify_source and registry check on tura1/tura2, then the combined file.

_[Claude used Bash]_

Both confirmed, 0 unconfirmed. Now the registry check and then the combined file's full re-audit/verify/registry.

_[Claude used Bash]_

Clean. Now the combined 58-question file: full re-audit, verify, and registry check.

_[Claude used Bash]_

0 hard errors, 33 warnings (matches the previously-reviewed baseline). Now verify_source and registry check on the combined file.

_[Claude used Bash]_

All clean — 100/100 confirmed citations, 2 known cosmetic warnings (13.6/13.7 title-length limitation), no registry collisions. Now regenerate validate.py + to_sql.py + blind_review sheet on the corrected combined file.

_[Claude used Bash]_

_[Claude used Bash]_

Now re-verify SQL formatting integrity (same checks as before) and regenerate the arkusz for archival consistency.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

SQL structurally verified: 58 rows, sequential ord 1–58, 116 $S$ blocks, 58 $E$ blocks, 21 stems with internal newlines (matching expected T-ZEST + sequence-question count), 0 explanation newlines, transaction properly closed. Now regenerating the blind-review arkusz for archival consistency, then updating STAN-ZAC13.md and proceeding to registry.py add.

_[Claude used Bash]_

_[Claude used Bash]_

Registry updated: 270 → 328 questions. Now updating STAN-ZAC13.md in the Project with the blind-review outcome and the two fixes.

_[Claude used Projects]_

_[Claude used Projects]_

Now delivering the final SQL file to the user.

**Claude shared: zac13-CALY-ROZDZIAL-final.sql**

Ślepa recenzja zaliczona — 56/56 (100%) zgodności klucza, dwie oflagowane wątpliwości (ZAC13-005, ZAC13-022) okazały się realnymi niejednoznacznościami, nie fałszywymi alarmami.

Co zrobiłem po Twoim wklejeniu wyników:

**ZAC13-005** — recenzent słusznie zauważył, że trzon nie mówił, czy zmiana była widoczna na mokrym zębie, a to właśnie różnicuje kod 1 od kodu 2 ICDAS II. Dopisałem tę informację do pytania, opcji D, wyjaśnienia i notatek projektowych. Klucz bez zmian (d).

**ZAC13-022** — opcja E miała dopisany fragment "niezależnie od umiejscowienia", który realnie kolidował z faktem, że aktywna zmiana jest wiązana z lokalizacją przydziąsłową — czyli powstawały dwie poprawne odpowiedzi. Uprościłem opcję E do bezpośredniego kontrastu tekstury, bez tej klauzuli. Klucz bez zmian (a).

Po obu poprawkach przeszedłem cały krok 8 od nowa (audit + verify_source + registry check) na plikach tury 1, tury 2 i pliku zbiorczym — 0 błędów twardych, 100/100 cytatów potwierdzonych, zero kolizji rejestru. Zregenerowałem SQL i arkusz, zweryfikowałem strukturę SQL (58 wierszy, poprawna liczba bloków $S$/$E$, transakcja kompletna) i uruchomiłem `registry.py add` — rejestr urósł z 270 do 328 pytań. Temat 13 jest zamknięty i w produkcji.

Zaktualizowałem też `STAN-ZAC13.md` w projekcie o wynik recenzji i obie poprawki. Finalny SQL leci w załączniku — gotowy do importu.

[attachment: zac13-CALY-ROZDZIAL-final.sql]
