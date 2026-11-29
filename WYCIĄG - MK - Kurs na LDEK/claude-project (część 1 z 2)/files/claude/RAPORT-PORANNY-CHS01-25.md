# RAPORT PORANNY — CHIRURGIA (CHS-01…CHS-25)

**Batch `e_chs_2026/1` · 2349 pytań · 25 tematów · gotowe do importu.**

## Liczby

| | |
|---|---|
| Pytania | **2349** (dokładnie tyle, ile przewidywał plan gęstościowy) |
| Tematy | 25 (`CHS-01` … `CHS-25`) |
| Agenci turowi | 130, w 13 falach |
| Solwery ślepej recenzji | 72 (haiku), po dwie części każdy |
| Arbitrzy | 8, na mocnym modelu |
| Materiał źródłowy | 25 plików, ~555 tys. słów prozy |

**Typy:** T-UZUP 939 (40%) · T-ZEST 768 (33%) · T-OCEN 642 (27%)
**Klucze:** a 516 (22,0%) · b 499 (21,2%) · c 477 (20,3%) · d 443 (18,9%) · e 414 (17,6%)

## Bramki — stan końcowy

| bramka | wynik |
|---|---|
| `kontrola_zbiorcza.py chs` | **0 błędów** na 25 rozdziałach |
| `audyt_wyjasnien.py` | **PASS 2349 / FAIL 0** |
| `verify_source.py` | wszystkie cytaty potwierdzone w materiale |
| `weryfikuj_sql.py` | 2349 pytań w SQL = 2349 w plikach fabryki, **znak w znak**, składnia potwierdzona parserem Postgresa |
| proste cudzysłowy | 0 w całym korpusie |
| homoglify cyrylicy | 0 |
| rejestr duplikatów | 2349 unikatów, **zero kolizji z protetyką** |

## Ślepa recenzja

Każde z 2349 pytań rozwiązał model, który **nie widział klucza** — dostał wyłącznie trzon,
opcje i wycinek materiału źródłowego.

- **Zgodność z kluczem: 97,6%** (2293 / 2349)
- Rozbieżności: 56 · flagi (DWIE / BRAK / NIEJASNE / SPRZECZNE): 33 · **81 unikalnych spornych**
- Ośmiu arbitrów rozstrzygnęło każdy spór wracając do źródła: **71 × KLUCZ_OK**, 10 poprawek

**Dziesięć naniesionych poprawek** (klucza nie zmieniono w żadnej — autorzy mieli rację co do
odpowiedzi, mylili się co do szczelności pytania):

| pytanie | co było nie tak |
|---|---|
| `CHS04-134` | słowo „planowego" w trzonie czyniło opcję D drugą obronną odpowiedzią |
| `CHS05-196` | klucz był jedyną opcją odstającą formalnie — cue „odd man out" |
| `CHS06-061` | „bezpośrednio po zabiegu" mieściło się w definicji krwawienia wczesnego (pułapka podzbioru) |
| `CHS09-174` | fałsz stwierdzenia opierał się na niekonsensualnym przypisaniu gatunku promieniowca |
| `CHS09-210` | dystraktor zawężał trzyelementowy zakres do jednego elementu |
| `CHS13-068` | odsetek, na którym stał dystraktor, materiał podaje w dwóch miejscach różnie |
| `CHS13-116` | test biernej ruchomości dawał się częściowo obronić |
| `CHS14-112` | zwrot „przed zabiegiem" wypychał opcję poza fazę opisaną w źródle |
| `CHS15-065` | trzon pytał o „zasady", a trzy opcje były następstwami, nie zasadami |
| `CHS15-174` | „kąt żuchwy → tętnica zębodołowa dolna" jest obronne anatomicznie, choć spoza listy źródła |

## Bugi narzędzi znalezione i naprawione po drodze

Wszystkie zgłoszone przez agentów turowych albo arbitrów, wszystkie naprawione i zweryfikowane
regresyjnie na całym korpusie (chirurgia + protetyka):

1. **`scal_czesci.py` gubił części I, J, K.** Glob miał zakres `[a-h]`, bo w protetyce żaden
   rozdział nie miał więcej niż 8 części. W chirurgii siedem rozdziałów ma 9–11 części i scalanie
   **wyrzucało 290 pytań bez żadnego ostrzeżenia**. To był najgroźniejszy bug tej tury.
2. **`kontrola_czesci.py` / `kontrola_zbiorcza.py`: `fold()` nie rozkładała `ł`** (U+0142 nie ma
   rozkładu kanonicznego w NFD), więc kwantyfikator „wyłącznie" umykał tej bramce — a `check_absolutes`
   jest ślepy na polskie znaki z osobnego powodu, czyli słowo umykało **obu**. Po naprawie
   przeskanowano 3388 pytań: jedno trafienie, `pro-12-013`, na produkcji. Poprawka w dostawie.
3. **Dopasowanie bez granicy wyrazu** — `ryc.` łapało `przykryć.`, dając fałszywe błędy.
4. **Powtórzone tokeny w liście kwantyfikatorów** liczyły ten sam wyraz dwukrotnie.
5. **`kontrola_czesci.py` czytała słowo `ID:` z nagłówka pliku** jako identyfikator pytania.
6. **Opcje potrafiły zostać w kolejności A, D, C, B, E** po ręcznej zamianie. Parser mapuje po
   literze, więc żadna bramka tego nie widziała — ale zdający czyta od góry. Dwa pytania wyszły
   tak z fabryki (moja własna zamiana przy rozbrajaniu szwów), oba naprawione, **dopisano bramkę**.
7. **`wytnij_zakres.py` wymagał czwartego argumentu** i przy `> plik` oddawał sam komunikat statusu.
   Kosztowało to unieważnienie pierwszej fali 18 solverów. Argument jest teraz opcjonalny.

## Mapy rozdziałów — sześć razy tytuł mylił

Domysł na podstawie tytułu rozdziału **mylił się przy każdym pliku, który ktoś sprawdził**:

- **CHS-12** `[s.21]`–`[s.31]` to nie onkologia, tylko guzy zębopochodne wg WHO 2017.
- **CHS-14** to nie „traumatologia cz. II", tylko podrozdział **11.12 Urazy u dzieci**.
- **CHS-16** to nie ortognatyka, tylko **kraniosynostozy** izolowane i syndromiczne.
- **CHS-18** to nie rozszczepy, tylko **dystrakcja wyrostka** i **surgery first**.
- **CHS-19 i CHS-20** to rozdział 13 o SSŻ — **klasyfikacji Wilkesa nie ma tam ani razu**,
  choć pola minowe kazały na niej budować.
- **CHS-21** to rozdział **fizjoterapeutyczny**, bez ani jednego podrozdziału.

Wszystkie mapy są teraz zmierzone i zapisane w `POLA-MINOWE-CHS.md`.

## Co zostaje otwarte

- **`DO-ROZSTRZYGNIECIA-PRZY-SCALANIU.md`** — pary pytań, które obok siebie czytają się jak
  sprzeczne (rozstrzyga je grupa wiekowa albo lokalizacja podana w trzonie), oraz jeden realny
  konflikt merytoryczny: `CHS14-016` traktuje wzrost żuchwy z wyrostków kłykciowych jako
  **obalony dystraktor**, a `[s.305]` podaje to jako fakt. **Trzeba zdecydować, która wersja zostaje.**
- **Luki w pokryciu** — kilkanaście miejsc, gdzie materiał jest nieczytelny po OCR i świadomie
  nie zbudowano na nim pytań (m.in. klasyfikacja Ondika, tab. 11.44 na czterech stronach,
  progi dysplazji WHO 2017).
- **Pole `POZIOM`** ma pięć wartości zamiast dwóch (`podstawowy`, `trudny`, `średni`, `rozszerzony`,
  `zaawansowany`) — tak samo jak w protetyce. Do bazy nie trafia, więc to kosmetyka, ale warto
  kiedyś ujednolicić.
- **Migracja 3358 starych wyjaśnień** (protetyka, pedodoncja, endodoncja, perio, śluzówka)
  na `STANDARD WYJAŚNIEŃ` §9 — nadal niezaplanowana.

## Bezpieczeństwo

Hasło do produkcyjnej bazy pojawiło się w czacie przy imporcie protetyki. **Zresetuj je**
w Supabase → Project Settings → Database → Reset database password, jeśli jeszcze tego nie zrobiłeś.
