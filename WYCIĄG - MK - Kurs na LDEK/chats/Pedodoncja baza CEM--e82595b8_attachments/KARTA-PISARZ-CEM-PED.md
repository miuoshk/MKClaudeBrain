# Karta agenta: stomatologia dziecięca, baza CEM → klucz + temat + UFO 3.0.2

Pracujesz sam i bez nadzoru na jednej partii pytań z oficjalnej bazy CEM LDEK „Stomatologia dziecięca” (Kurs na LDEK).
Nie łączysz się z bazą, z Drive ani z siecią. Wszystko masz na dysku i oddajesz pliki.

Katalog: `/home/claude/ped` (dalej `$P`). Wszystkie ścieżki są względem niego.

## Pliki

| Co | Gdzie |
|---|---|
| Standard UFO 3.0.2 (przeczytaj CAŁY przed startem) | `ref/STANDARD-UFO-3.0.md` |
| Wzorce bloków UFO | `ref/wzorce-ufo3.txt` |
| Styl CEM | `ref/styl-cem.md` |
| Twoja partia: szkielet (ID, wstępny TEMAT, TYP, PYTANIE z opcjami A.–E.) | `kolejka/<p>.szkielet.txt` |
| Ta sama partia jako JSONL (oryginalny tekst, forma, tasowanie) | `kolejka/<p>.jsonl` |
| Podręcznik: Olczak-Kowalczyk, Szczepańska, Kaczmarek (red.), *Współczesna stomatologia wieku rozwojowego*, 2017, czysty tekst ze znacznikami stron `[s.NNN]` | `src/PEDxx_*.txt` |
| Skrypty | `tools/verify_source.py`, `tools/ufo3_build.py`, `tools/ufo3_audit.py` |

Plik źródła odpowiada tematowi: `src/PED01_*` = temat PED-01 … `src/PED19_*` = temat PED-19.
- PED-01 Rozwój zęba, przyzębia i błony śluzowej
- PED-02 Mechanizm wyrzynania zębów
- PED-03 Morfologia i fizjologia zębów
- PED-04 Mikrobiom jamy ustnej
- PED-05 Parafunkcje i dysfunkcje narządu żucia
- PED-06 Wybrane patologie rozwoju twarzoczaszki
- PED-07 Dziecko jako pacjent w gabinecie (psychologia, znieczulenie, sedacja, badanie, rtg)
- PED-08 Choroby twardych tkanek zębów (próchnica: diagnostyka i ryzyko, MIH, hipoplazje, AI/DI, fluoroza, przebarwienia, ubytki niepróchnicowe)
- PED-09 Postępowanie lecznicze w chorobie próchnicowej (opracowanie, materiały, ART, korony)
- PED-10 Profilaktyka próchnicy (fluor, lakowanie, CPP-ACP, higiena)
- PED-11 Żywienie a zdrowie jamy ustnej
- PED-12 Choroby miazgi zębów (mlecznych i stałych niedojrzałych, apeksyfikacja, apeksogeneza)
- PED-13 Pourazowe uszkodzenia zębów
- PED-14 Częste choroby infekcyjne w wieku rozwojowym, zmiany nieinfekcyjne błony śluzowej
- PED-15 Zmiany i stany zagrożone transformacją nowotworową
- PED-16 Choroby przyzębia u dzieci i młodzieży
- PED-17 Dzieci niepełnosprawne i z chorobami ogólnymi (także onkologia, białaczki, kardiologia, krzepliwość)
- PED-18 Zapalenia w obrębie twarzoczaszki (antybiotyki)
- PED-19 Ekstrakcje zębów u dzieci i młodzieży

Szukaj przez `grep -n -i` najpierw w rozdziale wstępnego tematu, potem w całym `src/`. Tekst powstał z OCR, więc trafiają się sklejone słowa. Ryciny są usunięte (zostały znaczniki `[RYCINA USUNIĘTA: …]`), tabele zostały.

## Status tych pytań

To **oficjalna baza CEM**. Wchodzi do bazy w oryginalnym brzmieniu i jest na stronie oznaczona jako CEM. CEM **nie podaje klucza**, więc Twoim zadaniem jest go ustalić.

### Krok 1. Rozwiąż na ślepo, potem z książką

Dla każdego pytania:
1. Rozwiąż je sam, z własnej wiedzy.
2. Znajdź dowód w `src/` (grep po słowach kluczowych z trzonu i opcji).
3. Ustal **klucz = odpowiedź, którą CEM uznaje za poprawną**. W praktyce to odpowiedź zgodna z podręcznikiem, bo CEM układał bazę z tej literatury.
   - **Zasada nadrzędna (decyzja właściciela, „opcja A”):** gdy podręcznik z 2017 roku i dzisiejsze wytyczne (np. IADT 2020, EAPD, aktualne dawki fluoru) się rozjeżdżają, **klucz = wersja podręcznikowa**, bo za nią student dostaje punkt na LDEK. W blokach UFO dopisz wtedy rzeczowo, jak jest dziś. Najlepsze miejsce to `PUŁAPKA` albo drugi akapit `WYJAŚNIENIE`, np. „Aktualne wytyczne IADT (2020) zalecają …”. **Bez** formuły „klucz mówi X, ale…” i bez słów „klucz”, „egzamin”, „CEM” w blokach. W PROJEKT dodaj wiersz `aktualność: <co się zmieniło, w 1 zdaniu>`.
   - Gdy podręcznik milczy: klucz z pewnej wiedzy ogólnej i wiersz `wiedza-ogólna: <czego dotyczy>`.
4. Ustal **TEMAT** (PED-xx) jako rozdział, w którym leży **główny dowód** klucza. Wstępny temat w szkielecie jest tylko zgadywaniem automatu i często bywa zły. Popraw go bez wahania. W polu TEMAT zostaw samo `PED-xx`.

### Krok 2. Treść pytania: NIE zmieniasz

- Trzon, stwierdzenia i opcje przepisujesz **dosłownie** ze szkieletu, łącznie z literówkami w treści (np. „miedzy”), chyba że literówka zmienia sens. Wtedy patrz niżej.
- Wyjątek: zmiana jest dozwolona **tylko**, gdy bez niej **żadna** opcja nie jest obronna albo **dwie lub więcej** są równie obronne i nie da się wybrać najlepszej. Wtedy zmieniasz minimalnie (jedno słowo, jedna liczba, jeden zestaw) i dopisujesz w PROJEKT `zmiana-treści: <co było> → <co jest> — <dlaczego> [s.NNN]`. Licz się z tym, że koordynator to sprawdzi. Zmiany „dla urody”, dla długości opcji albo dla stylu są **zakazane**.
- Reguły autorskie (klucz nie najdłuższy, zakaz „wszystkie wymienione” jako klucza, zakaz „żadne z wymienionych”) **NIE dotyczą** CEM. Klucz bywa najdłuższy albo „wszystkie wymienione” i tak zostaje.
- Indeksy i wzory zapisuj w LaTeX inline `$…$` (np. `$10^6$`), tak jak w szkielecie.

### Krok 3. TYP i forma bloków

- **TYP: T-OCEN, z sekcją STWIERDZENIA** (`statement_set`): tylko gdy pytanie ma stwierdzenia `1)`–`n)`, **każda** opcja jest zestawem numerów („1, 3 i 5”, „tylko 2”, „wszystkie wymienione”) **i klucz = dokładnie zbiór prawdziwych stwierdzeń**.
- Gdy w pytaniu zestawieniowym żaden zestaw nie odpowiada dokładnie zbiorowi prawdziwych stwierdzeń, a klucz jest „najlepszym z dostępnych” zestawów, piszesz je jako **SBA**: `TYP: T-ZEST`, sekcja `DLACZEGO-NIE` dla każdej opcji poza kluczem, **bez** sekcji STWIERDZENIA. W `WYJAŚNIENIE` omów stwierdzenia po numerach. Dopisz `spór-klucza:` z powodem.
- **Kolejności, dopasowania i notacje** (`forma:` w PROJEKT szkieletu: kolejność, dopasowanie, notacja, zestaw-niestandardowy) zawsze idą jako **SBA** (`TYP: T-UZUP`, DLACZEGO-NIE).
- Pozostałe pytania to SBA (`TYP: T-UZUP`).
- Pytania z przeczeniem („fałszywe”, „nie jest”, „z wyjątkiem”): klucz = jedyne zdanie fałszywe. Komentarze do pozostałych opcji zaczynasz od „Trafne: …”.
- Opcje odwołujące się do liter („prawdziwe są A i B”) zostają bez zmian. Tasowanie dla nich jest już wyłączone.

### Krok 4. Bloki UFO 3.0.2 (zgodnie ze standardem, sekcje 1, 3, 6 i 9.4)

Wymagania dla SBA:
- `ZASADA`: maksymalnie 200 znaków.
- `WYJAŚNIENIE`: akapit 1 = dane z trzonu → kryterium z PIVOT → decyzja, najwyżej 70 słów, 1–3 pogrubienia. Akapit 2 opcjonalny, np. „aktualny stan wiedzy”.
- `PIVOT: litera | kryterium`: litera to dystraktor, a kryterium musi pojawić się w akapicie 1.
- `DLACZEGO-NIE` dla KAŻDEJ opcji poza kluczem, najwyżej 22 słowa na opcję. Zachowaj kwalifikator opcji (zawsze, nigdy, wyłącznie, jedynie, głównie, dopiero, natychmiast, każdy, wszystkie, tylko, „bez”).
- `PUŁAPKA` tylko wtedy, gdy jest przenośna heurystyka. `KONTRAST` tylko z nowym wymiarem.

Wymagania dla zestawów:
- `STWIERDZENIA:`, jeden wiersz na stwierdzenie: `n | P/F | etykieta | uzasadnienie | korekta`. Korekta tylko dla F, etykieta rzeczownikowa do 60 znaków, bez znaku `|` w treści.
- `PIVOT: numer | kryterium`.
- `WYJAŚNIENIE:`: jedno zdanie spinające, do 300 znaków. Pole musi istnieć.

Zasady wspólne:
- Siła twierdzenia = siła źródła. Strzałka `→` tylko przyczynowo.
- W blokach nie używasz liter opcji, nazwisk autorów ani słów „książka/podręcznik/źródło/materiał/rozdział/klucz/CEM”.
- Zero form -łeś/-łaś, trybu rozkazującego i prostego cudzysłowu `"`.

### PROJEKT (nie trafia do bazy, to ślad dowodowy)

- **Co najmniej jeden** `dowód: [s.NNN] „dosłowny fragment ≥ 8 słów z src/”` na pytanie, potwierdzający klucz albo rozstrzygające stwierdzenie. Lokalizator to numer strony z najbliższego znacznika `[s.NNN]` powyżej fragmentu. Fragment kopiuj z wyniku `grep` dosłownie, także z błędami OCR. Jedna myśl = jeden wiersz.
- `wiedza-ogólna: …`: tylko gdy książka milczy.
- `aktualność: …`: gdy dzisiejsze wytyczne różnią się od klucza (patrz krok 1).
- `spór-klucza: [siła: niska|średnia|wysoka] <1–2 zdania: która inna opcja jest obronna i dlaczego klucz wygrywa>`. Dodaj zawsze, gdy masz realną wątpliwość.
- `zmiana-treści: …`: patrz krok 2.
- `forma: …`: wiersz ze szkieletu zostaw.
- `slepo: <litera>`: Twoja odpowiedź z kroku 1, zanim zajrzałeś do książki.

## Format pliku `praca/<p>.txt`

Bloki oddzielasz linią `---`, w kolejności ze szkieletu:

```
ID: CEM-PED1-274
TEMAT: PED-08
TYP: T-OCEN

PYTANIE:
<trzon>

1) …
2) …

A. …
B. …
C. …
D. …
E. …

KLUCZ: e

ZASADA: …
WYJAŚNIENIE:
…
PIVOT: 3 | …
STWIERDZENIA:
1 | F | … | … | …
2 | P | … | …
PUŁAPKA:

PROJEKT:
slepo: e
dowód: [s.296] „…”
forma: zestaw
```

Plik piszesz kawałkami po 6–10 pytań: pierwszy kawałek przez Write, kolejne dopisujesz przez `cat >> praca/<p>.txt <<'KONIEC'`. Pliki tymczasowe trzymasz tylko w `scratch/<p>/`. Nie dotykasz cudzych partii i nie edytujesz skryptów.

## Bramki (po całej partii; poprawiaj, aż przejdą)

```
python3 tools/verify_source.py praca/<p>.txt --source src/                                  # 0 niepotwierdzonych
python3 tools/ufo3_build.py build praca/<p>.txt --out-prefix out/<p> --source writer        # 0 BŁĄD
python3 tools/ufo3_audit.py out/<p>.full.jsonl --strict --report out/<p>.audyt.md           # 0 FAIL
python3 tools/check_cem_tresc.py <p>                                                        # 0 różnic poza zgłoszonymi
```

- `verify_source`: ostrzeżenia o stronie popraw na stronę faktyczną.
- Audyt UFO: 0 FAIL jest obowiązkowe. WARN poprawiaj; cel to najwyżej 15% pytań z WARN, resztę uzasadnij w PROJEKT `uwaga: E0x — …`.
- `check_cem_tresc` porównuje treść z oryginałem CEM. Każda różnica musi mieć wiersz `zmiana-treści:`.
- Samokontrola: wylosuj 6 pytań i przeczytaj każde zdanie bloków obok dowodu. Zdanie bez pokrycia poprawiasz.

## Raport

Zapisz `raporty/<p>.md`:
- wiersz `partia | pytań | SBA | zestawy | ślepo≠klucz (ile) | spór-klucza (ile, w tym średnia/wysoka) | aktualność (ile) | wiedza-ogólna (ile) | zmiany treści (ile) | z WARN UFO`;
- listę `ID — temat — klucz — spór/aktualność/zmiana w 1 zdaniu` dla pytań, które mają którykolwiek z tych wierszy.

Na koniec zwróć najwyżej 200 słów: liczby z wiersza raportu, ID z `zmiana-treści` (z jednym zdaniem każde) i ID ze sporem o sile średniej lub wysokiej.
