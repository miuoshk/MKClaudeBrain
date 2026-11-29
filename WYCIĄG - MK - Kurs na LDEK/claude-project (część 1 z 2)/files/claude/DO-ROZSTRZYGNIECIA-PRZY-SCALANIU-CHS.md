# DO ROZSTRZYGNIĘCIA PRZY SCALANIU — chirurgia

Lista zgłoszeń agentów turowych, które **muszą** zostać przejrzane po `scal_czesci.py chs`,
zanim batch pójdzie do eksportu SQL. Agenci pracowali równolegle, więc część z nich nie
widziała plików sąsiadów w chwili pisania.

## A. Pary pozornie sprzeczne — ROZSUNĄĆ w kolejności albo doprecyzować trzon

| pytania | na czym polega pozorna sprzeczność | rozstrzygnięcie |
|---|---|---|
| `CHS14-011` vs `CHS14-038` | strop oczodołu: wszczep alloplastyczny lepszy · dno oczodołu: przeszczep autogenny złotym standardem | dwa różne podrozdziały; dopisać rozróżnienie **strop/dno** do trzonu albo rozsunąć |
| `CHS14-048`/`CHS14-049` vs `CHS14-038` | obok siebie czytają się jak spór o tworzywo z wyboru | rozsunąć |
| `CHS14-154` vs `CHS14-160` | intruzja zęba **stałego** kontra **mlecznego** | rozsunąć; trzon musi mówić, o który ząb chodzi |
| `CHS15-028` vs `CHS14-035` | oczodół dorosłego kontra pediatryczny | sprawdzić, rozsunąć |
| `CHS15-033` vs T-ZEST z `chs15a` o obrazowaniu | ta sama oś | sprawdzić |
| `CHS14-080`/`CHS14-087` | ten sam próg milimetrowy, **przeciwny stan wierzchołka** — para CELOWO kontrastowa | **NIE rozsuwać daleko** (prośba agenta chs14e) |

## B. Konflikt merytoryczny do rozstrzygnięcia przy źródle

- **`CHS14-016`** (część A) ma zdanie „wyrostki kłykciowe są głównym źródłem wzrostu żuchwy"
  jako **obalony dystraktor**, a `[s.305]` (część D) podaje je jako **fakt**. Agent chs14d
  świadomie nie budował na tym pytania. **Trzeba zdecydować, która wersja zostaje.**

## C. Ryzyko bliźniaków zgłoszone bez możliwości sprawdzenia

- `chs14h` nie widział plików D/E: progi czasowe replantacji (`CHS14-133/134/135/147`),
  środowiska transportu (`141`), przykrycie bezpośrednie (`132/140`), klasyfikacje
  Ellisa/Andreasena (`138/139`).
- `chs14i` nie widział C–H: sprawdzić `CHS14-158` i `CHS14-160`.
- `chs14j` nie widział I: styk na `[s.383]` (ogon 11.14.10).
- `chs14f` nie widział C/D/E: szew chs14e→chs14f.
- `chs13k` nie widział D–J: wstrząs hipowolemiczny wg ATLS (`CHS13-192`, `CHS13-203`).
- `chs13g` → `chs13f`: `[s.189]` kontynuuje akapit z `[s.188]`; porównać `CHS13-117`
  z ostatnim pytaniem części F.
- `chs13i` → `chs13h`: rany kąsane twarzy (`CHS13-165`).
- `chs13h` → `chs13g`: algorytm DAS po urazie twarzowo-czaszkowym (`CHS13-134`).

## D. Wymaga oka recenzenta przy źródle

- `CHS13-123` i `CHS13-132` opierają się na listach wypunktowanych, w których każdy myślnik
  jest osobnym wierszem — **cytat potwierdza nagłówek grupy, a nie przypisanie pozycji.**
- Każdy trzon o **czasie szynowania** musi wprost mówić, czy zwichnięciu towarzyszy złamanie
  kości wyrostka — bez tego „2 tygodnie" i „4 tygodnie" są obie obronne (zgłosił chs14h).

## E. Luki w pokryciu — świadome, do ewentualnego dobicia

| gdzie | co zostało nietknięte | dlaczego |
|---|---|---|
| `chs13` `[s.141]` | klasyfikacja Ondika I–V (typy złamań nosa) | tabela nieczytelna po OCR |
| `chs13` `[s.186]` | tab. 11.6 dorośli kontra dzieci | przeplot + prosty cudzysłów |
| `chs14` `[s.304]` | styk 11.12.3/11.12.4 | proza uszkodzona, część C pominęła, część D startuje od `[s.305]` |
| `chs14` `[s.307]` | technika Champy'ego, płytki kąta żuchwy | jedyne proste cudzysłowy w zakresie → niecytowalne |
| `chs14` `[s.324]` | szyna Tigerstedta, osteosynteza stabilna, śruby bikortykalne | zabrakło N |
| `chs14` `[s.339]`, `[s.341]`–`[s.342]` | zasada kieszeniowa dla oderwanego ucha; przewód ślinianki przyusznej (~900 sł.) | zabrakło N |
| `chs14` `[s.397]` | powikłania późne NOE | zabrakło N |
| `chs14` `[s.294]` | rozwój zatok | duplikat części B |
| `chs15` `[s.400]`/`[s.402]`/`[s.412]` | definicje enoftalmii i hipoftalmii | **materiał podaje je ODWROTNIE w dwóch miejscach i trzeci raz inaczej** — zakaz pytań |

## F. Maski T-ZEST — wyczerpanie puli

Pula **A** ma 9 masek. W rozdziale 14 `chs14a` zużył 7, więc `chs14j` musiał powtórzyć trzy
(`3,4` · `1,2` · `2,3,5`). **Audyt zbiorczy zgłosi miękkie ostrzeżenie o powtórzeniu masek
w obrębie rozdziału — to jest oczekiwane, nie błąd.** Przy rozdziałach dzielonych na ≥10 części
pula nieuchronnie się zapętla; rozłączność puli A/B/C między SĄSIEDNIMI częściami jest
zachowana i to jest właściwość, o którą chodzi.

---

# Uzupełnienie po falach 10

## A2. Kolejne pary do rozsunięcia

| pytania | powód | zgłosił |
|---|---|---|
| `CHS15-170` vs `CHS15-169` | sąsiadujące treści o płycie rekonstrukcyjnej | chs15j |
| `CHS15-177` vs `CHS15-168` | złamanie otwarte | chs15j |
| `CHS15-193` vs pytanie chs14d o ankylozie SSŻ u dzieci | ankyloza prawdziwa/pozorna kontra ujęcie pediatryczne | chs15k |
| `CHS15-066` vs pytanie chs14 o teście pociągania | test biernej ruchomości kontra moment badania | chs15d |
| szew `chs15i`→`chs15j` | seria dwóch kluczy „b" | chs15j |

## B2. Odczyt do ujednolicenia

- **`chs15.txt` `[s.496]`** — nagłówek „Przeciwwskazania do leczenia złamań" ma oderwane słowo
  „ortopedycznego". Część H przyjęła odczyt **„przeciwwskazania do leczenia ORTOPEDYCZNEGO"**.
  Jeśli inna część zbuduje pytanie na tej liście z innym odczytem, dwa pytania rozdziału będą
  się wykluczać. **Sprawdzić przy scalaniu.**

## C2. Świadome luki dopisane w fali 10

| gdzie | co | dlaczego |
|---|---|---|
| `chs15` `[s.523]`–`[s.526]` | cała tab. 11.44 (4 strony) | nierekonstruowalna po OCR — luka nieusuwalna bez powrotu do PDF |
| `chs15` `[s.452]`, `[s.453]`, `[s.459]` | bez cytatu | uzasadnienie w `chs15e-RAPORT.md` §5 |
| `chs15` `[s.550]`, `[s.554]` | wykaz technik CAM, tab. 11.45 | materiał na 3–4 pytania, zabrakło N |
| `chs15` `[s.433]` | optymalny termin zabiegu | materiał podaje **dwa sprzeczne stanowiska obok siebie** |
| `chs15` `[s.429]` | objętość oczodołu | zgubiony wykładnik („0,5—1 cm»") |
| `chs15` `[s.479]`–`[s.492]` | progi czasowe unieruchomienia międzyszczękowego | **ich tam po prostu NIE MA** — jedyny próg to 3–4 dni na ręczną repozycję |

## D2. Naprawione po drodze

- **`wyniki/chs15d-arkusz-slepy.txt`** — `blind_review.py sheet` został zablokowany
  u agenta przez klasyfikator uprawnień; arkusz **wygenerowany przez sesję główną**
  (248 wierszy). Nic do zrobienia.
- **`pro-12-013`** — kwantyfikator „wyłącznie" w jednej opcji, znaleziony po naprawie
  buga `fold()`. Poprawka w `wyniki/sql/poprawki/2026-08-26-pro-12-013.sql`
  **do wykonania na produkcji przy najbliższym imporcie.**
