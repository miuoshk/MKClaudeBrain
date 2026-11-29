# Subskrypcje studentów stomatologii

## Human

sprawdź, ile osób z mojego roku (3 rok stomatologia) ma aktywna subskrypcje albo wygasła w ostatnich dniach

## Assistant

Sprawdzam w bazie kursnaldek.pl — najpierw ustalę, jak w schemacie da się rozpoznać ludzi z Twojego roku.

_[Claude used mcp__memory__memory_read]_

_[Claude used ToolSearch]_

_[Claude used mcp__Supabase__list_projects]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

Twój rok = profile z `current_track='stomatologia'` i `current_year=3`. Liczę po dacie końca dostępu.

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

Krótko: nikt z Twojego roku nie wygasł w ostatnich dniach. Za to prawie cały rok traci dostęp w ciągu najbliższych 4 dni.

Liczyłem studentów, którzy w bazie mają ustawioną stomatologię, 3. rok. Takich kont jest 157, do tego 4 konta admina, które policzyłem osobno.

**Aktywna subskrypcja: 107 osób**
- **97** ma 45-dniowy dostęp z oferty `knnp-stomatologia-3`, kupiony 11–14 października. Wszystkie te dostępy kończą się w tym tygodniu:
  - 25.11 (jutro): **44**
  - 26.11: **34**
  - 27.11: **15**
  - 28.11: **4**
- **4** ma opłacony cały rok, bez daty końca.
- **6** ma w profilu status „active”, ale nie ma ani opłaconego dostępu do 3. roku, ani daty końca. Wygląda to na ręcznie nadany dostęp albo stary błąd w danych. Warto sprawdzić, kto to jest.

**Wygasło w ostatnich 14 dniach: 0 studentów**
- Jedynie konto admina straciło dostęp 22.11. Admini mają mieć wszystkie lata bez kupowania, więc to wygląda na błąd po stronie dostępu admina.

**Wygasło dawno: 7 osób**
- Ich dostęp skończył się między 18.09 a 18.10, czyli to zostało jeszcze z poprzedniego roku akademickiego.
- **3** z nich nadal ma w profilu status „active”, mimo że data już minęła. Nie blokuje to dostępu, ale zawyża ich liczbę w statystykach.

**Nigdy nie kupili dostępu do 3. roku: 43 osoby**

**Co z tego wynika:** od jutra do soboty kończy się dostęp 97 ze 107 aktywnych osób z Twojego roku, czyli około 90%. Jeśli chcesz, żeby przedłużyli, przypomnienie przez Resend albo ogłoszenie na grupie roku trzeba wysłać dziś, bo 44 osoby tracą dostęp już jutro. Mogę przygotować listę maili i dat końca dla tych 97 osób albo napisać treść maila z przypomnieniem.

## Human

sprawdz mi te 6 osób

## Assistant

_[Claude used mcp__Supabase__execute_sql]_

Sprawdziłem tę szóstkę. Żadna z tych osób nie ma dostępu do 3. roku. Status „active” bierze się u nich ze starego dostępu do 1. roku, kupionego na wiosnę.

| Osoba | E-mail | Skąd „active” | Ostatnio w apce | Odpowiedzi |
|---|---|---|---|---|
| Michał Malinowski | mechmalina@gmail.com | lekarski 1 (10.06) | 30.09 | 4 005 |
| Eliza Mucha | elizamucha006@gmail.com | lekarski 1 (25.05) | 11.09 | 10 310 |
| Amelia Maćkowiak | bananafish2137@gmail.com | lekarski 1 (25.05) | 28.09 | 5 383 |
| Emilia Wystup | emiliawystup@gmail.com | stomatologia 1 (17.05) | 23.08 | 11 492 |
| Emilia Pawlik | emiliapawlik00@gmail.com | stomatologia 1 (18.05) | 03.09 | 6 922 |
| Wiktoria K. | kaczmar.wiktoria@gmail.com | lekarski 1 (06.06) | 04.08 | 1 112 |

**Co się z nimi dzieje:**
- **Wszystkie sześć wygląda tak samo:**
  - w maju–czerwcu dostały pełny dostęp do 1. roku, bez daty końca;
  - latem włączyły sobie darmowy test 2. roku stomatologii, który już się skończył;
  - w październiku system przesunął je na 3. rok, ale dostępu do 3. roku nigdy nie kupiły.
- **Nie płaciły przez Stripe.** Żadna nie ma płatności ani konta klienta w Stripe. Ten dostęp do 1. roku był więc albo nadany ręcznie, albo zaimportowany, albo opłacony poza Stripe. Z bazy nie da się tego rozstrzygnąć.
- **Od 30.09 żadna się nie logowała.** Odkąd są na 3. roku, nikt z nich nie zajrzał do apki.
- **To nie są przypadkowe konta.** Eliza i Emilia W. zrobiły po ponad 10 tys. pytań, a razem cała szóstka prawie 40 tys. To aktywne osoby z zeszłego roku, które po prostu nie przedłużyły.
- **Czterem z nich dostęp nadano na lekarski 1, choć są na stomatologii.** Pewnie dlatego, że przedmioty 1. roku się pokrywają, ale warto to wiedzieć.

**Poprawione liczby:** realnie aktywnych na Twoim roku jest **101**, a nie 107: 97 osób na 45 dni i 4 z całym rokiem. Pozostałe sześć osób to byli użytkownicy, którzy nie przedłużyli dostępu.

Do poprawienia w kodzie: `profiles.subscription_status` zalicza dostęp do dowolnego roku, a nie do roku, na którym ktoś teraz jest. Przez to statystyki aktywnych są zawyżone. Te same 3 osoby z poprzedniej odpowiedzi, którym dostęp skończył się dawno, a nadal mają „active”, to prawdopodobnie ten sam problem.

Jeśli chcesz, mogę:
- poprawić ten status, żeby liczył się tylko bieżący rok;
- dopisać tę szóstkę do listy osób do przypomnienia o kupnie dostępu, razem z tymi 97.

## Human

a to chuj z nimi. to nie moje

## Assistant

Dobra, pomijam ich. Pewnie to ludzie z innej uczelni albo innego rocznika, których październikowa zmiana roku po prostu wrzuciła na stomatologię 3.

To samo może dotyczyć części innych kont, więc z bazy nie da się wiarygodnie wyciągnąć „Twojego roku”. Najbliżej jest grupa **97 osób**, które w dniach 11–14.10 kupiły ofertę `knnp-stomatologia-3`. To wygląda na Twoich ludzi, a ich dostęp kończy się 25–28.11, z czego 44 osobom już jutro.

Jeśli chcesz dokładną liczbę dla SUM, podeślij listę roku (np. maile albo nazwiska z arkusza grupy), a zestawię ją z bazą.

## Human

ale mojemu rocznikowi - przedluzmy dostęp do 31.12

## Assistant

Przedłużę dostęp tym 97 osobom. Najpierw sprawdzam, skąd apka bierze datę końca dostępu, żeby zmienić ją we wszystkich potrzebnych miejscach.

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

Dostęp przedłużony do 31.12 dla wszystkich 97 osób z Twojego rocznika (oferta `knnp-stomatologia-3`). Nikomu nic jutro nie wygaśnie.

- **Profil:** każdy ma teraz jako koniec dostępu 31.12.2026, 23:59:59 i status „active”.
- **Uprawnienie do 3. roku:** liczba dni wzrosła z 45 do 79–82, zależnie od dnia zakupu.

Jedna drobna różnica: liczba dni w uprawnieniu musi być pełna. Dlatego jeśli apka liczy koniec dostępu z daty nadania plus dni, ludzie zachowają go jeszcze kilka do kilkunastu godzin 1 stycznia. Jeśli wolisz, żeby wszystko kończyło się równo o północy, mogę to wyrównać.

Pozostałych kont na 3. roku (admini, roczne dostępy, tamta szóstka) nie zmieniałem. Jeśli chcesz dać znać ludziom na grupie roku, mogę napisać krótką wiadomość, że mają dostęp do końca grudnia.

## Human

super. 1) przeaudytuj mi panel admina. tam. moge np przescrollować i się cala strona rozjezdza XD Na całej stronie jest git. 
2) Choroby zakaźne i farmakologia - zrób wielkość ikonek przedmiotu na karcie wielkosci jakiejs ryciny z kursu na ldek. 
3) Arkusze LDEK niech się pojawiają też na kursie na LDEW

[attachment: Zrzut ekranu 2026-11-24 o 13.07.11.png]

## Assistant

Biorę się za trzy rzeczy w kodzie kursnaldek.pl: rozjeżdżający się panel admina przy scrollu, większe ikony dla Chorób zakaźnych i Farmakologii oraz Arkusze LDEK widoczne też w Kursie na LDEW. Najpierw ściągam repo.

_[Claude used mcp__claude-code-remote__list_repos]_

_[Claude used mcp__claude-code-remote__add_repo]_

_[Claude used Bash]_

_[Claude used mcp__claude-code-remote__register_repo_root]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

## Human

nie wieksze ikony. ryciny troche zmniejszyc. tak jak ma np. nie wiem, zachowawcza. w podreczniku do farmy też się rozjezdza, w sensie jest jakias stara rycina

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

Teraz ryciny na kartach przedmiotów.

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

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

Wyszły trochę mniejsze od zęba, więc lekko je powiększam:

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

Teraz Arkusze LDEK w Kursie na LDEW.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Klientowe komponenty już importują `lib/products`, więc import jest bezpieczny. Sprawdzam typy i lint:

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Wszystko przechodzi. Wrzucam to na osobny branch i otwieram PR:

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Zrobione i wrzucone jako PR #254: https://github.com/miuoshk/KursNaLDEK/pull/254. Typy, lint i testy przechodzą. Nie klikałem jeszcze tego na żywej stronie: ryciny sprawdziłem tylko na renderach obok siebie, a scroll panelu admina dopiero po wdrożeniu.

**1) Panel admina się rozjeżdżał.** Na Przeglądzie są ukryte etykiety dla czytników ekranu. Mają pozycję absolutną, ale nic nad nimi nie miało ustawionego pozycjonowania, więc liczyły się względem całej strony i ją wydłużały. Przez to przewijała się cała strona razem z sidebarem. Teraz przewija się tylko treść, a sidebar stoi w miejscu. Poprawka jest w layoucie admina, więc działa na wszystkich jego zakładkach.

**2) Ryciny Farmakologii i Chorób zakaźnych.** Naczynia laboratoryjne i zdżumiony były narysowane do samych krawędzi, a ząb z zachowawczej ma wokół siebie margines. Dodałem im margines w samych plikach SVG, więc są w tej samej skali co zachowawcza, na kartach i w podręczniku.
- **Stara rycina w podręczniku do farmy:** okładka nadal brała stary mak. Teraz są tam naczynia laboratoryjne, tak jak na karcie przedmiotu.
- **Choroby zakaźne:** okładka podręcznika miała domyślny ząb, teraz ma zdżumionego.

**3) Arkusze LDEK w Kursie na LDEW.** Odblokowałem link w sidebarze i stronę `/arkusze` dla LDEW. Baza już wcześniej pozwalała kursantom LDEW korzystać z arkuszy LDEK, więc w niej nic nie zmieniałem.

Po zmergowaniu zrób twarde odświeżenie (Cmd+Shift+R), bo Safari może trzymać stare pliki SVG z rycinami w cache. Mam zmergować PR od razu?

## Human

tak jest. merguj piekny kawalerze

## Assistant

_[Claude used Bash]_

Testy i audyt CI jeszcze lecą. Czekam na wynik i dopiero wtedy merguję.

_[Claude used Bash]_

Sporo czerwonego. Najpierw sprawdzam, czy main ma te same błędy, czy to coś mojego:

_[Claude used Bash]_

Audyt, baza i strażnicy są czerwone też na mainie, więc to nie przez moje zmiany. Testy jednostkowe na mainie przechodzą, a u mnie nie. Sprawdzam dlaczego:

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

To mój błąd. Repo ma test-kontrakt: `hasCemExams()` ma dostawać produkt przedmiotu, a nie produkt z profilu. Dla sidebara i strony `/arkusze` dodaję osobny helper oparty na kursie użytkownika:

_[Claude used Bash]_

_[Claude used Bash]_

Do tego idealnie pasuje istniejące `isClinicalProduct` (ldek/ldew z profilu). Podmieniam:

_[Claude used Bash]_

Zielono. Puszczam jeszcze pełne testy jednostkowe lokalnie i porównuję log strażników z mainem:

_[Claude used Bash]_

_[Claude used Bash]_

Lokalnie przechodzi wszystkie 1447 testów. Strażnicy mają na mainie i na moim branchu identyczne błędy. Pushuję poprawkę:

_[Claude used Bash]_

Zielono. Merguję:

_[Claude used Bash]_

_[Claude used Bash]_

Zmergowane i już na produkcji, Vercel wdrożył bez błędów.

Przed mergem musiałem poprawić jedną rzecz. Repo ma test, który pilnuje, żeby bramka arkuszy brała produkt przedmiotu, a nie kurs z profilu. Mój pierwszy kod to łamał, więc sidebar i `/arkusze` sprawdzają teraz kurs użytkownika przez istniejący `isClinicalProduct`: LDEK i LDEW widzą arkusze, KNNP nie. Po poprawce wszystkie testy jednostkowe przechodzą.

Na mainie nadal są czerwone trzy sprawdzenia CI: audyt, testy bazy i strażnicy (ESLint, i18n, marka). Były czerwone już przed moim PR, a strażnicy dają na obu branchach te same błędy. Jeśli chcesz, mogę się nimi zająć osobno.

U siebie zrób twarde odświeżenie (Cmd+Shift+R), żeby Safari pobrał nowe ryciny.
