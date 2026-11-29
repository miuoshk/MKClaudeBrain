# Migracja wiedzy do repo

## Human

sprawdz prosze czy w repo Claude Brain mamy wgrane WSZYSTKO z tego projektu, tj. kursu na LDEK. zalezy mi na tym, by drugie konto umialo wszystko to, co ten czat - umialo precyzyjnie robic podrecznik, hasla - wszystko

## Assistant

Sprawdzam: porównuję zawartość repo MKClaudeBrain z dokumentami, skillami i pamięcią tego projektu.

_[Claude used mcp__memory__memory_read]_

_[Claude used Projects]_

_[Claude used mcp__claude-code-remote__add_repo]_

_[Claude used Bash]_

_[Claude used mcp__claude-code-remote__register_repo_root]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__memory__memory_read]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Bash]_

_[Claude used mcp__claude-code-remote__add_repo]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Projects]_

_[Claude used Bash]_

_[Claude used Bash]_

Krótko: **nie, w repo nie ma wszystkiego.** Pamięć i skille są przeniesione dobrze. Brakuje za to prawie całej bazy wiedzy projektu, a reguł podręcznika i haseł drugie konto samo nie znajdzie, bo Mózg nigdzie nie wskazuje miejsca, gdzie leżą.

## Co jest OK

- **Skille `ldek-fabryka`, `ldek-eksport`, `hasla-fabryka`**: w repo są w 100% identyczne z tymi zainstalowanymi na tym koncie. Porównałem plik po pliku i nie ma żadnej różnicy.
- **Pamięć**: ustalenia z tego projektu dobrze się przeniosły. Mam na myśli fabrykę pytań, konwencje SQL, styl CEM, biochemię, fizjologię, anatomię, farmę, zasady treści dla studenta, ryciny i log decyzji. Nie znalazłem żadnej ważnej reguły, której by brakowało.
- **Standard UFO 3.0.2** siedzi w skillu i jest tą samą wersją co w projekcie.

## Czego brakuje (od najważniejszego)

**1. Podręcznik: Mózg nie mówi, gdzie są reguły.**
- Kontrakt ZENIT-MD v2, fabryka treści, redakcja premium, plan przedmiotu v2, START-NOWY-CZAT i wytyczne rycin leżą w repo **KursNaLDEK** w `docs/podrecznik/`. W MKClaudeBrain nie ma do nich ani jednego odnośnika.
- `CLAUDE.md` w KursNaLDEK jest praktycznie pusty (11 bajtów).
- Skutek: drugie konto napisze rozdział "na wyczucie", a nie według kontraktu i bramek walidatora.

**2. Hasła: zła ścieżka w Mózgu.**
- `architektura.md` wskazuje folder fabryki haseł na Pulpicie Twojego Maca (`Desktop/kurw na ldek koncept/fabryka-hasel/`). Drugie konto w chmurze go nie zobaczy.
- Cała fabryka (ORKIESTRACJA, briefy, `fabryka.py`, wzory PER) jest w KursNaLDEK w `docs/hasla/fabryka/`. Skill szuka jej tam, ale Mózg o tym nie mówi.

**3. Baza wiedzy projektu: 208 dokumentów (~2 MB), w repo prawie nic.**
Tych plików nie ma ani w MKClaudeBrain, ani w KursNaLDEK. Narzędzia robocze:
- karty agentów UFO3: PRZEPISYWANIE, KOREKTOR-UTWARDZANIE, ORT-AUTORSKIE, UTWARDZANIE-FARM, NOCNA ZMIANA, KARTA-TURY;
- prompty: RECENZJA-SLEPA, PRZEPISYWACZ-BAZA, PISARZ-NOWE-PYTANIA, KONWERTER-LEGACY;
- skrypty: `scal_body.py`, `check_tresc.py`, `make_apply_sql.py`, `test_negatywy.py`, `rozbroj_material.py`, `SETUP-FABRYKA.sh`;
- narzędzia CEM: `prep_ldek_crawler.py`, `parse_ldep.py` i migracje 01–13;
- rejestry ZAC/END, POLA-MINOWE-CHS, BLEDY-KSIAZKI-END, INSTRUKCJA-OPERATORA, handoffy (farma, mapa, ilustracje).

Standard UFO odsyła wprost do `KARTA-AGENTA-PRZEPISYWANIE` i `KARTA-KOREKTORA-UTWARDZANIE`, więc bez nich drugie konto nie powtórzy pipeline'u przepisywania.

**4. Skrypty pipeline'u pytań.**
- `make_update_sql.py`, `skan_meta_odwolan.py`, `extract.mjs`, `generate.mjs` i lokalny runner `fabryka.py` nie są nigdzie w repo, mimo że `fabryka-pytan.md` się do nich odwołuje.
- `skills/README.md` sam wymienia je jako "do wrzucenia". Prawdopodobnie leżą tylko na Twoim Macu.

**5. Dwa Twoje skille spoza zestawu LDEK.**
- `diagram-design` i `anatomia-konstrukcji` masz zainstalowane na tym koncie, a w `skills/` ich nie ma.
- `diagram-design` liczy się dla brandingu, bo diagramy mają być w pełnym stylu Kurs na LDEK.

## Co proponuję zrobić (jedna gałąź + PR w MKClaudeBrain)

- Dodać `20-kurs-na-ldek/gdzie-co-lezy.md`, czyli mapę:
  - podręcznik → `KursNaLDEK/docs/podrecznik/`;
  - hasła → `KursNaLDEK/docs/hasla/fabryka/`;
  - treść → `KursNaLDEK/content/<przedmiot>/`;
  - UFO → `docs/UFO-3.0.md`.
- Poprawić ścieżkę fabryki haseł w `architektura.md`.
- Wpisać obowiązek czytania kontraktu ZENIT-MD do `20-kurs-na-ldek/CLAUDE.md`.
- Zrzucić do `20-kurs-na-ldek/wiedza-projektu/` dokumenty robocze z tego projektu (karty, prompty, skrypty ufo3/cem, rejestry, standardy). Stare raporty i STAN-y z sierpnia pominę jako historię, chyba że chcesz pełne lustro.
- Dopisać do checklisty onboardingu dwa brakujące skille.

Skryptów z punktu 4 nie mam skąd wziąć. Musisz podłączyć folder z Maca, w którym leżą, albo mi je wrzucić.

Mam to zrobić? I jeszcze jedno: wolisz pełne lustro wszystkich 208 dokumentów czy tylko te robocze?

## Human

wszytsko wpierdol na repo. musi byc precyzyjny mózg

## Assistant

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used ToolSearch]_

_[Claude used mcp__Google_Drive__search_files]_

_[Claude used mcp__remote-devices__get_device_info]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

Agenci zrzucają dokumenty. W tym czasie dokładam skille i mapę.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Bash]_

**Claude created `KARTA-AGENTA-PRZEPISYWANIE.md`**

```markdown
# Karta agenta — protetyka LDEW → UFO 3.0

Przepisujesz wyjaśnienia istniejących pytań z protetyki (baza `ldew-protetyka`)
do standardu UFO 3.0. Pracujesz sam, bez nadzoru, partia po partii. Nie masz
dostępu do bazy i nie próbujesz go zdobyć. Oddajesz pliki.

Katalog roboczy: `/home/claude/prota` (dalej: `$P`). Wszystkie ścieżki względem niego.

## Pliki

| Co | Gdzie |
|---|---|
| Standard (czytasz CAŁY przed pierwszą partią) | `STANDARD-UFO-3.0.md` |
| Prompt bazowy (czytasz) | `fabryka/prompty/PRZEPISYWACZ-BAZA.md` |
| Skrypty | `fabryka/scripts/ufo3_build.py`, `ufo3_audit.py`, `verify_source.py` |
| Źródło: Majewski, Współczesna protetyka stomatologiczna, wyd. 2 (2024) | `zrodla/` — rozdział N = temat PRO-NN (plik zaczyna się od `N_`), znaczniki stron `[s.NNN]` |
| Wzorzec jakości (CEM protetyka, po ślepej recenzji) | `wzorzec-cem/partie/p01.txt` … — przeczytaj min. 6 pytań (3 zestawy, 3 SBA) przed startem |
| Twoje partie wejściowe | `kolejka/<partia>.jsonl` (lista w poleceniu) |
| Gotowy wzorzec z tej puli (pilot, 0 WARN, --strict OK) | `praca/pro-02.txt` — przeczytaj min. 4 pytania (2 zestawy, 2 SBA) |
| Scalanie bloków z nagłówkami | `narzedzia/scal_body.py` |

## Tryb pracy: konwerter ze źródłem

Każde pytanie ma stare wyjaśnienie prozą (bez komentarzy do dystraktorów).
Robisz z niego pełne v3. Różnica względem czystego konwertera: **masz książkę**,
więc brakujące elementy (komentarz do dystraktora, korekta fałszywego
stwierdzenia, kryterium PIVOT) dopisujesz ze źródła, nie zostawiasz TODO.

Reguła faktów:
- Fakt ze starego wyjaśnienia, trzonu albo opcji — wolno użyć.
- Fakt nowy (spoza tych trzech) — wolno tylko z cytatem w PROJEKT:
  `dowód: [s.NNN] „dosłowny fragment z książki”` (fragment ≥ 8 słów, przepisany
  dosłownie z `zrodla/`, strona = ostatni znacznik `[s.N]` nad fragmentem).
- **Każde pytanie ma co najmniej jeden wiersz `dowód:`** potwierdzający klucz
  (albo rozstrzygające stwierdzenie). Szukaj grepem w rozdziale tematu, potem
  w całym `zrodla/`.
- Stare wyjaśnienie zawiera fakt sprzeczny z książką → nie przenosisz go,
  piszesz zgodnie z książką i dodajesz w PROJEKT `korekta-legacy: <co było> → <co jest> [s.N]`.
- Brak pokrycia w książce dla czegoś, co jest konieczne → osobny wiersz `wiedza-ogólna: <czego dotyczy>`
  (NIE `dowód:` — verify_source traktuje każdy `dowód:` jak cytat). Oszczędnie; recenzent kliniczny
  przejrzy wszystkie takie wiersze. Pytanie nadal musi mieć ≥ 1 prawdziwy `dowód:`.
- Jedna myśl = jeden wiersz `dowód:`, jeden fragment w jednym cudzysłowie „…”. Dwa fragmenty w jednym
  wierszu obniżają pokrycie.
- Ostrzeżenia verify_source o stronie typu „faktycznie [2.1]” to artefakt nagłówków podrozdziałów —
  ignoruj, jeśli `[s.N]` jest zgodny z ostatnim znacznikiem strony nad cytatem. Bramka = 0 NIEPOTWIERDZONYCH.

## Kolejność na partię

1. `python3 fabryka/scripts/ufo3_build.py export kolejka/<p>.jsonl --out praca/<p>.export.txt` — tylko do
   podglądu pytań. **Stare wyjaśnienie czytaj zawsze z pola `explanation` w `kolejka/<p>.jsonl`**
   (eksport gubi je przy pytaniach zestawieniowych).
   **Bloki piszesz do `praca/<p>.body.txt`**, sekcja na pytanie:
   ```
   === pro-05-001
   ZASADA: …
   WYJAŚNIENIE: / STWIERDZENIA: …
   PIVOT: …
   DLACZEGO-NIE: …        (SBA)
   PUŁAPKA: …             (albo pusty wiersz „PUŁAPKA:”)

   PROJEKT:
   dowód: [s.NN] „…”
   ```
   Potem `python3 narzedzia/scal_body.py <p>` składa `praca/<p>.txt` z nagłówkami eksportu (ID, PYTANIE,
   opcje, KLUCZ biorą się tylko z bazy — nie da się ich przypadkiem zmienić). Pytanie przeniesione do
   KONFLIKTY po prostu pomiń w body. Pisz body w kawałkach po 6–10 pytań.
2. Dla każdego pytania (nie ruszasz ID, PYTANIE, opcji, KLUCZ):
   - rozwiąż pytanie sam, zanim przeczytasz stare wyjaśnienie; zapamiętaj najsilniejszy dystraktor → PIVOT;
   - znajdź w książce fragment rozstrzygający → `dowód:`;
   - SBA: ZASADA, WYJAŚNIENIE (akapit 1 = dane z trzonu → kryterium z PIVOT → decyzja; ≤ 70 słów, 1–3 boldy),
     PIVOT `litera | kryterium`, DLACZEGO-NIE dla KAŻDEJ opcji poza kluczem (≤ 22 słowa, zachowaj kwalifikator opcji),
     PUŁAPKA tylko gdy jest heurystyka przenośna, KONTRAST tylko z nowym wymiarem;
   - zestawy (`STWIERDZENIA`): `n | P/F | etykieta | uzasadnienie | korekta` — P/F wynika z zestawu klucza
     (klucz = dokładnie stwierdzenia prawdziwe), korekta obowiązkowa dla każdego F, zakazana dla P;
     etykieta rzeczownikowa ≤ 60 znaków (≤ 40 przy 9+ stwierdzeniach); PIVOT `numer | kryterium`;
   - PROJEKT zawiera tylko Twoje wiersze (`dowód:`, `wiedza-ogólna:`, `korekta-legacy:`, `treść:`, `spór-klucza:`, `uwaga:`).
   - Pytania z przeczeniem („nie jest trafne”, „nie towarzyszy”, „z wyjątkiem”): kluczem jest jedyne
     zdanie fałszywe; komentarze do pozostałych opcji mówią, dlaczego są prawdziwe, wzorem
     „Trafne: …” / „Towarzyszy: …” + konkret. Akapit 1 Wyjaśnienia obala klucz.
   - PUŁAPKA jest opcjonalna. Jeśli jedyna wersja powtarza Zasadę od drugiej strony albo jest ogólną
     strategią rozwiązywania testów — pomiń ją i wpisz `uwaga: Pułapka pominięta — <powód>`. Nie męcz
     się z nią: w pilocie uczciwie dało się ją napisać w ~60% pytań.
   - E10 (najczęstszy WARN): jeśli opcja zawiera kwalifikator z listy audytu — zawsze, nigdy, wyłącznie,
     jedynie, główn-, dopiero, natychmiast, niezmienion-, każd-, wszystk-, tylko, „bez ” — komentarz do niej
     musi zawierać to samo słowo i obalać zdanie z nim.
   - E04/E05: akapit 1 ma zawierać słowa z kryterium PIVOT; ostatni akapit nie może powtarzać Zasady.
3. `python3 fabryka/scripts/verify_source.py praca/<p>.txt --source zrodla/` → 0 niepotwierdzonych
   (popraw cytat na dosłowny albo zmień na `wiedza ogólna`).
4. `python3 fabryka/scripts/ufo3_build.py build praca/<p>.txt --out-prefix out/<p> --source writer`
5. `python3 fabryka/scripts/ufo3_audit.py out/<p>.full.jsonl --report out/<p>.audyt.md`
   - FAIL > 0 → popraw, wróć do 4 (max 3 obiegi; potem pytanie do `praca/NIE-PRZESZLO.txt` z kodem).
   - WARN: popraw wszystko, co da się poprawić bez psucia treści. Cel: ≤ 15% pytań z WARN.
     Nie poprawione WARN uzasadnij w PROJEKT (`uwaga: E05 — …`).
6. Samokontrola: wylosuj 5 pytań z partii, przeczytaj każde zdanie bloków i sprawdź, czy ma pokrycie
   (stare wyjaśnienie / trzon / dowód). Zdanie bez pokrycia → popraw.
7. Dopisz wiersz do `raporty/<twoja-nazwa>.md`:
   `partia | pytań | v3 pełne | konflikty | NIE-PRZESZŁO | z WARN | korekty-legacy | wiedza ogólna | uwagi`.

## Konflikty (nie obchodzisz ich w blokach)

Pytanie trafia do `praca/KONFLIKTY-<twoja-nazwa>.txt` (ID + 1–3 zdania + cytat z książki), gdy:
- klucz jest sprzeczny z książką albo obronna jest też inna opcja;
- stwierdzenie w zestawie jest sporne (prawda/fałsz zależy od podręcznika);
- trzon jest nierozstrzygalny (np. odwołuje się do ryciny).

Jeśli klucz broni się uczciwie, mimo słabości — pisz bloki pod klucz i dodaj w PROJEKT
`spór-klucza: [siła: niska/średnia/wysoka] …`, a pytanie dopisz też do KONFLIKTY z dopiskiem „(bloki napisane)”.
Jeśli klucz nie broni się — bloków NIE piszesz, usuwasz pytanie z `praca/<p>.txt` do `praca/KONFLIKTY-…txt`
(pełny blok pytania), żeby nie blokowało buildu.

## Zakazy (audyt część łapie, resztę pilnujesz sam)

- T1–T9 ze standardu (litery opcji w treści, `#`, emoji, meta-odwołania, -łeś/-łaś, tryb rozkazujący,
  „wszystkie z powyższych”, prosty cudzysłów `"`, `TODO`).
- Zero nazwisk autorów i słów „podręcznik”, „książka”, „Majewski”, „źródło”, „materiał”, „rozdział” w blokach.
  Cytaty i strony tylko w PROJEKT.
- Zero zakazanych fraz z sekcji 6 standardu („należy pamiętać”, „warto zauważyć”, „kluczowe jest”…).
- Typowa cecha nie udaje bezwyjątkowej. Strzałka `→` tylko dla przyczynowości.
- Nie zmieniasz treści pytań w bazie. Wady treści (literówki, sporne brzmienie) → PROJEKT
  `treść: <wada> | propozycja: <nowe brzmienie>`.
- Nie dotykasz cudzych partii ani plików innych agentów. Nie edytujesz skryptów w `fabryka/`.

## Na koniec

Zwróć krótko (≤ 200 słów): tabelę partii z raportu, liczbę konfliktów z 3 najważniejszymi,
5 najczęstszych WARN, i wszystko, co Twoim zdaniem jest systemowym problemem całej puli
(np. powtarzalna wada starych wyjaśnień albo pytań).

```

**Claude created `KARTA-KOREKTORA-UTWARDZANIE.md`**

```markdown
# Karta korektora — protetyka UFO 3.0, przejście utwardzające

Pierwsze przejście (inni agenci) napisało bloki UFO 3.0 dla 1 037 pytań. Wszystkie
przechodzą audyt `--strict`, wszystkie cytaty są prawdziwe. Ślepa recenzja 114 pytań
pokazała jednak wadę systemową: w ok. 20% pytań **blok mówi mocniej niż źródło**.
Twoje zadanie: przeczytać każde pytanie swoich partii i to naprawić. Nie piszesz od
nowa — korygujesz.

Katalog: `/home/claude/prota`. Nie łączysz się z bazą ani siecią.

## Pliki

- Standard: `STANDARD-UFO-3.0.md` (przeczytaj sekcje 1, 3, 6).
- Bloki do korekty: `praca/<p>.body.txt` (sekcje `=== <id>`). **Edytujesz tylko body.**
- Treść pytań (do wglądu): `praca/<p>.txt`; stare wyjaśnienia: `kolejka/<p>.jsonl`.
- Książka: `zrodla/` (rozdział N = PRO-NN, znaczniki `[s.N]`).
- Uwagi ślepej recenzji: `slepa/r1-recenzja.md` … `r6-recenzja.md` — zrób `grep` po ID swoich
  partii. Każdą uwagę dla Twojego pytania rozpatrz: wprowadź albo odrzuć z powodem
  w PROJEKT (`recenzja: przyjęta/odrzucona — …`).
- Skrypty: `narzedzia/scal_body.py`, `fabryka/scripts/ufo3_build.py`, `ufo3_audit.py`, `verify_source.py`.

## Checklista na każde pytanie (czytasz bloki zdanie po zdaniu, z dowodami obok)

1. **Siła twierdzenia = siła źródła.** Źródło mówi „może”, „często”, „zwykle”, „najkorzystniejsza”,
   „zaleca się” → blok nie mówi „zawsze”, „wyklucza”, „jedyny”, „konieczna”, „nie da się”, ani nie
   stawia strzałki `→` jak przy pewnym skutku. Popraw na siłę źródła.
2. **Opinia albo badanie własne autora ≠ reguła.** Odsetki z jednego badania, oceny („mała
   przydatność”), autorskie podziały i nazewnictwo inne niż powszechne → w bloku forma
   „w obserwacjach klinicznych…”, „w tym badaniu…”, „opisuje się…”, nigdy jako prawo ogólne
   w Zasadzie. (Zakaz T4 nadal obowiązuje: bez „według autora/podręcznika”.)
3. **Zdanie bez pokrycia** (mechanizm, skutek, „bo”, którego nie ma w dowodzie, trzonie, opcjach
   ani w książce) → usuń albo dodaj prawdziwy `dowód:`. Sprawdzaj w książce, nie z pamięci.
4. **Kierunek i liczby.** Każda liczba i każdy kierunek zależności zgodne z dowodem. Liczby
   z dystraktorów nie mieszają się z innymi badaniami.
5. **Komentarz do opcji obala dokładnie jej fałszywy element** (z kwalifikatorem). Komentarz,
   który obala coś, co w opcji jest prawdą, albo „wzmacnia” dystraktor — popraw.
6. **Klucz jedyny obronny?** Jeśli inna opcja broni się źródłem → nie obchodź tego w blokach:
   dopisz `spór-klucza: [siła …]` + `treść: … | propozycja: …` w PROJEKT i zgłoś w raporcie.
   Jeśli klucz NIE broni się wcale → usuń sekcję z body i przenieś pytanie do
   `praca/KONFLIKTY-<twoja-nazwa>.txt` (ID + opis + cytat).
7. **PIVOT i akapit 1.** Rozwiąż pytanie sam. Jeśli Twój najsilniejszy dystraktor ≠ PIVOT i jest
   wyraźnie bardziej kuszący — zmień PIVOT i akapit 1 tak, żeby go odcinał. Jeśli to kwestia gustu
   — zostaw.
8. **Pułapka/Zasada.** Pułapka, która jest Zasadą od drugiej strony albo regułą bezwyjątkową
   bez pokrycia → usuń (`uwaga: Pułapka usunięta — …`). Zasada-wyliczanka → fiszka.

Nie poprawiaj na siłę. Pytanie bez wad zostaw bez zmian.

## Po każdej partii

```
python3 narzedzia/scal_body.py <p>
python3 fabryka/scripts/verify_source.py praca/<p>.txt --source zrodla/      # 0 niepotwierdzonych
python3 fabryka/scripts/ufo3_build.py build praca/<p>.txt --out-prefix out/<p> --source writer
python3 fabryka/scripts/ufo3_audit.py out/<p>.full.jsonl --strict --report out/<p>.audyt.md   # 0 FAIL, 0 WARN
```
(verify_source uruchamiaj osobnym poleceniem — bywa wolny. Pliki tymczasowe tylko w `scratch/<twoja-nazwa>/`.)

Dopisz do `raporty/korekta-<twoja-nazwa>.md` wiersz:
`partia | pytań | poprawione | p1 siła | p2 opinia | p3 bez pokrycia | p4 liczby | p5 komentarz | p6 spór/konflikt | p7 pivot | p8 pułapka | uwagi recenzji przyjęte/odrzucone`.

## Na koniec

Zwróć ≤ 150 słów: tabela partii, nowe spory/konflikty (ID + 1 zdanie), 3 najczęstsze typy poprawek.

```

**Claude created `RECENZJA-SLEPA.md`**

```markdown
# Prompt: ślepa recenzja UFO 3.0 (osobne okno)

Recenzent nie widzi PROJEKT, PIVOT ani rozmowy z pisarzem. Przygotuj dwa pliki:

```bash
# A: same pytania bez klucza (do rozwiązania)
python3 ../ldek-fabryka/scripts/blind_review.py sheet batch.txt --output slepy-arkusz.md
# B: bloki po buildzie, bez pivot (recenzent ma go wskazać sam)
python3 - <<'PY'
import json
with open("out/batch.full.jsonl") as f, open("bloki-bez-pivot.jsonl", "w") as g:
    for line in f:
        r = json.loads(line); r["blocks"].pop("pivot", None)
        g.write(json.dumps(r, ensure_ascii=False) + "\n")
PY
```

Prompt (wklej w nowym oknie, najpierw tylko arkusz A):

```
Etap 1. Rozwiąż pytania z arkusza. Przy każdym podaj: odpowiedź, pewność
(na pewno / trochę / nie wiem) i dystraktor, który był najbliżej.

[po odpowiedziach wklejam plik B]

Etap 2. Masz bloki wyjaśnień w standardzie UFO 3.0 (załącznik). Dla każdego
pytania odpowiedz krótko na 8 pytań:
1. Czy klucz jest jedyną obronną odpowiedzią? Jeśli nie — która jeszcze i dlaczego.
2. Który dystraktor był najsilniejszy (z etapu 1)? Czy akapit 1 Wyjaśnienia
   go odcina?
3. Czy któryś blok można usunąć bez straty? Który?
4. Czy Zasada działa jako fiszka bez pytania?
5. Czy Pułapka pomoże w innym pytaniu z tematu, czy powtarza Zasadę?
6. Czy któreś zdanie jest prawdą tylko „w tym źródle” albo udaje regułę
   bezwyjątkową?
7. Czy komentarz do opcji obala dokładnie ten element, przez który opcja jest
   fałszywa, z jej kwalifikatorem?
8. Czy coś jest merytorycznie wątpliwe (liczby, kierunki zależności,
   nazewnictwo CEM)?
Format: tabela id | 1–8 (OK albo zarzut w ≤ 15 słowach). Pod tabelą lista
zarzutów krytycznych (1, 6, 8).
```

Po recenzji: porównaj odpowiedź z p. 2 z `PIVOT` pisarza. Rozjazd = pisarz
przepisuje PIVOT i akapit 1 albo uzasadnia w PROJEKT, czemu recenzent się myli.
Rozjazd w ≥ 30% partii = cała partia wraca do pisarza.

```

Zanim przepiszę resztę, robię mapę i poprawki ścieżek. Są tanie i od razu dają drugiemu kontu dostęp do podręcznika i haseł.

_[Claude used Bash]_

_[Claude used Bash]_

Teraz piszę mapę.

**Claude created `gdzie-co-lezy.md`**

```markdown
# Gdzie co leży: mapa źródeł Kursu na LDEK

Czytaj, zanim zaczniesz pisać podręcznik, hasła, pytania albo wyjaśnienia. Tu nie ma reguł, tylko adresy. Reguły są w plikach, na które wskazuje mapa.

Trzy miejsca, w tej kolejności ważności:

1. **Repo aplikacji `miuoshk/KursNaLDEK`**: kod, treść (`content/`), dokumentacja wykonawcza (`docs/`). To jest prawda o tym, co działa na produkcji.
2. **To repo (`MKClaudeBrain`)**: reguły, decyzje, skille, lustro wiedzy z projektu claude.ai (`wiedza-projektu/`).
3. **Mac Miłosza**: książki źródłowe i surowe pliki (PDF-y, Valkyria, arkusze). Ścieżki w `architektura.md`. Bez połączonego Maca poproś o folder albo paczkę.

## Podręcznik (moduł "Podręcznik", rozdziały ZENIT-MD v2)

| Co | Gdzie (repo KursNaLDEK) |
|---|---|
| **Kontrakt formatu rozdziału (wiążący)** | `docs/podrecznik/KONTRAKT-ZENIT-MD-v2.md` (kopia: `wiedza-projektu/podrecznik/01-KONTRAKT-ZENIT-MD-v2.md`) |
| Kolejność wdrożenia, architektura, decyzje | `docs/podrecznik/00-README.md`, `ARCHITEKTURA.md` |
| Jak napełniamy podręcznik (agenci redaktor/weryfikator) | `docs/podrecznik/04-FABRYKA-TRESCI.md` |
| Redakcja premium rozdziału (co wolno, czego nie) | `docs/podrecznik/05-REDAKCJA-PREMIUM.md` |
| Widok przedmiotu: Pytania + Podręcznik | `docs/podrecznik/PLAN-PRZEDMIOT-V2.md` |
| Farmakologia w ZENIT-MD 2 | `docs/podrecznik/PLAN-FARMAKOLOGIA-ZENIT-MD-2.md` |
| Schemat slajdów kit_v2 (wejście kompilatora) | `docs/podrecznik/KIT_V2_SCHEMA.md` |
| Next 16: zasady cache/route handlerów | `docs/podrecznik/NEXT16.md` + `AGENTS.md` (czytaj `node_modules/next/dist/docs`) |
| Prompt startowy nowego czatu wdrożeniowego | `docs/podrecznik/START-NOWY-CZAT.md` |
| Ryciny: wytyczne GPT, zamówienia, harvester zdjęć | `docs/podrecznik/ryciny/` (`WYTYCZNE-GPT-RYCINY.md`, `ZAMOWIENIA/`, `HARVEST/`) |
| Migracje schematu podręcznika (+ down) | `docs/podrecznik/migracje/` |
| Rozdziały (źródło prawdy treści) | `content/<przedmiot>/podrecznik/<TEMAT>.md` (+ `.solver/`) |
| Skrypty | `scripts/podrecznik/`; komendy npm: `podrecznik:compile`, `:check` (walidator, bramki E-/W-), `:solver` (bramka ≥ 0,85), `:import`, `:publish`, `:figures`, `:link`, `:term-links`, `:schematy`, `:prepare`, `:pull`, `:digest` |

Minimum przed rozdziałem: kontrakt + 04-FABRYKA-TRESCI + 05-REDAKCJA-PREMIUM + `zasady-tresci.md` + plik przedmiotu z `przedmioty/`. Rozdział kończy się `npm run podrecznik:check` bez błędów.

## Hasła (Atlas)

| Co | Gdzie (repo KursNaLDEK) |
|---|---|
| **Fabryka haseł (skill `hasla-fabryka` szuka jej tu)** | `docs/hasla/fabryka/`: `ORKIESTRACJA.md` (kroki 0–8), `KONTRAKT.md`, `briefy/1–4`, `skrypty/fabryka.py`, `sql/pytania.sql`, `zrodla.md`, `wzory/` (wzorce PER) |
| Kontrakt treści hasła i karty | `docs/hasla/04-KONTRAKT-TRESCI-HASEL.md`, `docs/hasla/KONTRAKT.md` |
| Import i wpięcie w aplikację | `docs/hasla/IMPORT.md`, `docs/hasla/01-HASLA-wpiecie-w-aplikacje.md` |
| Hasła (treść) | `content/<przedmiot>/hasla/<TEMAT>/*.md` |
| Skrypty | `scripts/hasla/`; npm: `hasla:check`, `hasla:cards`, `hasla:import`, `hasla:publish`, `hasla:scal`, `hasla:zastepstwa` |

Kopia fabryki na Macu (`Desktop/kurw na ldek koncept/fabryka-hasel/` + `.zip`) to tylko kopia. Prawda jest w repo.

## Pytania i wyjaśnienia (UFO)

| Co | Gdzie |
|---|---|
| Reguły fabryki (obowiązkowe przed batchem) | `fabryka-pytan.md` (to repo) |
| Skille | `skills/ldek-fabryka`, `skills/ldek-eksport` (to repo) |
| Standard UFO 3.0.2 | `skills/ldek-fabryka/references/ufo3/STANDARD-UFO-3.0.md`; w aplikacji `docs/UFO-3.0.md`, `docs/UFO-3.0-UNIFIKACJA.md`, `docs/PROTOKOL-UFO.md` |
| Karty agentów UFO3 (przepisywanie, utwardzanie, ślepa recenzja, nocna zmiana) | `wiedza-projektu/ufo3/` (to repo) |
| Fixture'y testów UFO3 | KursNaLDEK `docs/ufo3-fixtures/` |
| Narzędzia i migracje arkuszy CEM | `wiedza-projektu/cem/` (to repo) |
| Stan i briefy przedmiotów | KursNaLDEK `docs/anatomia/STAN-ANATOMIA.md`, `docs/fizjologia/` (briefy egzamin/kolokwia/CX/arbiter/solver) |

## Marka i ryciny UI

- Design System "Kurs na LDEK": artefakt `claude.ai/artifact/88fehjM845vW114RJwz3nJ`. Rebrand: KursNaLDEK `docs/rebranding.md`.
- Ryciny UI (SVG w stylu rytu): KursNaLDEK `docs/ryciny/` (`INDEKS.md`, `BRAKI.md`, `wg-paczek/`).
- `wiedza-projektu/BRANDBOOK-KURS-NA-LDEK.md` i `docs/GRAFIKA.md` to stara marka (zastąpione 26.11.2026). Nie używaj.

## Lustro wiedzy projektu claude.ai

`wiedza-projektu/` = kopia dokumentów z projektu "Kurs na LDEK" (stan 29.11.2026), ścieżki jak w projekcie bez prefiksu `claude/`. Indeks i status kopii: `wiedza-projektu/README.md`.

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Ktoś w międzyczasie wypchnął do Mózgu zmiany (PR #1: podpięcie do `~/.claude`, skrypty fabryki, fabryka haseł). Nakładam swój commit na ich wersję.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Mózg jest wypchnięty, a konflikt z równoległym PR #1 rozwiązany (fabryka haseł zostaje w `skills/` Mózgu). Przepisuję dalej resztę promptów UFO3.

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

**Claude created `PRZEPISYWACZ-BAZA.md`**

```markdown
# Prompt: przepisywacz UFO 3.0 — eksport z bazy → v3

Strumienie A (50 draftów SBA 2.x), B (17 zestawieniowych z „Usuń/dodaj”) i C
(chirurgia po parserze — tylko uzupełnienie braków). Wejście: `partia.txt`
z `ufo3_build.py export`. Załącz standard i materiał źródłowy tematu, jeśli jest.

```
Dostajesz partia.txt: pytania z bazy z polami UFO wypełnionymi tym, co dało się
przenieść z wersji 2.x, i znacznikami TODO. Twoje zadanie: doprowadzić każde
pytanie do UFO 3.0 (standard w załączniku). NIE ruszasz ID, PYTANIE, opcji
ani KLUCZ — to jest treść w bazie, bloki jej nie zmieniają.

Dla każdego pytania, w tej kolejności:

1. Przeczytaj pytanie i opcje. Rozwiąż je sam. Zanotuj, który dystraktor był
   najsilniejszy — to kandydat na PIVOT.
2. Oceń istniejące pola według jednej roli na blok (sekcja 3 standardu):
   - Zasada: fiszka ≤ 140 znaków? bez wyliczanki? nie przedstawia cechy
     wspólnej jako cechy klucza?
   - Wyjaśnienie: czy akapit 1 odcina PIVOT? czy ostatni akapit nie powtarza
     Zasady? ≤ 70 słów?
   - Pułapka: czy nie jest Zasadą od drugiej strony? czy celuje w PIVOT?
   - Kontrast: czy ma wiersz spoza Wyjaśnienia?
   - Dystraktory: czy każdy mówi, co dokładnie się myli? „Odwraca obie
     definicje” to za mało — nazwij, które.
3. Przepisz to, co nie przechodzi. Zachowaj każdy fakt z wersji 2.x, który jest
   prawdziwy. Fakt wątpliwy merytorycznie → nie przenoś, dopisz w PROJEKT
   `merytoryka: <co i dlaczego>`.
4. Uzupełnij TODO. Przy zestawach: `korekta` dla każdego F, etykiety
   rzeczownikowe ≤ 60 znaków, PIVOT jako numer stwierdzenia.
5. Jeśli trzon albo opcje mają wadę, której bloki nie naprawią (stwierdzenie
   sporne, para lustrzana, dwa obronne klucze), NIE obchodź jej w blokach.
   Dopisz w PROJEKT `treść: <wada> | propozycja: <nowe brzmienie>` — to idzie
   osobnym UPDATE po decyzji Miłosza.

Zakazy jak w standardzie, sekcja 4 (T1–T9). W szczególności: zero
„w tym podziale”, zero „Usuń/dodaj”, zero form -łeś/-łaś.

Nowe fakty: wolno tylko z materiałem źródłowym (cytat w PROJEKT `dowód:`).
Bez materiału przepisujesz wyłącznie z tego, co jest w partii.

Po partii uruchom build + audyt (README, sekcja 4.2). Oddajesz: partia.txt bez
TODO, raport audytu z 0 FAIL, listę pytań z wpisem `treść:` albo `merytoryka:`.
```

```

**Claude created `PISARZ-NOWE-PYTANIA.md`**

```markdown
# Prompt: pisarz UFO 3.0 — wyjaśnienia do nowych pytań

Wklej w oknie fabryki **po** kroku 4 (proza pytań gotowa, dystraktory zaprojektowane,
PROJEKT z `dowód:` i mutacjami). Załącz: `02-STANDARD-UFO-3.0.md`, batch.txt,
materiał źródłowy po `prep_source.py`.

```
Piszesz wyjaśnienia w standardzie UFO 3.0 do pytań z batch.txt. Standard jest
w załączniku — przeczytaj sekcje 1, 3, 6 i 7 przed pierwszym pytaniem.

Dla każdego pytania usuń stare pole WYJAŚNIENIE i wpisz pola UFO dokładnie
w formacie z README fabryki (sekcja 2): ZASADA, WYJAŚNIENIE (SBA), PIVOT,
DLACZEGO-NIE (SBA, komentarz do KAŻDEJ opcji poza kluczem), STWIERDZENIA
(zestawy), opcjonalnie PUŁAPKA i KONTRAST. PROJEKT zostaje bez zmian.

Kolejność pracy przy każdym pytaniu (nie skracaj):

1. PIVOT najpierw. Weź z PROJEKT mutacje dystraktorów i zdecyduj, który
   dystraktor jest najsilniejszy — ten, który wybierze student znający temat
   w 70%. Zapisz: litera | kryterium, które go odcina od klucza (≤ 120 znaków,
   język kliniczny, bez pełnego zdania). Przy zestawach: numer stwierdzenia,
   które najczęściej się pomyli.
2. WYJAŚNIENIE, akapit 1: dane z trzonu → kryterium z PIVOT → decyzja. Jeśli
   cecha jest wspólna dla klucza i pivot, NIE otwiera akapitu. Akapit 2:
   mechanizm ze strzałkami tylko przy przyczynowości. Akapit 3 tylko, jeśli
   jest wyjątek albo granica stosowania. Razem ≤ 70 słów, 1–3 boldy.
3. ZASADA: jedna linia ≤ 140 znaków, fiszka zrozumiała bez pytania. Bez boldów,
   bez wyliczanki 4+ elementów połączonych „+”.
4. DLACZEGO-NIE: każda opcja poza kluczem, jedno zdanie ≤ 22 słowa. Winieta:
   „co pasuje + co przeważa za kluczem”. Zachowaj kwalifikator opcji (zawsze,
   główne, bez, dopiero…) i obal zdanie z nim. Uzasadnij dokładnie ten element,
   przez który opcja jest fałszywa.
5. PUŁAPKA tylko, jeśli masz heurystykę przenośną na inne pytania z tematu,
   celowaną w PIVOT. Jeśli jedyne, co przychodzi do głowy, to Zasada od drugiej
   strony — pomiń pole.
6. KONTRAST tylko dla mylonej pary, z co najmniej jednym wierszem cechy, której
   nie ma w WYJAŚNIENIU.
7. Zestawy: STWIERDZENIA w formacie `n | P/F | etykieta | uzasadnienie | korekta`.
   Etykieta ≤ 60 znaków, rzeczownikowo. Korekta (jak brzmi prawda) dla każdego F.

Zakazy twarde (audyt odrzuci):
- litery opcji w treści, nagłówki #, emoji, prosty cudzysłów " (używaj „ ”),
- meta-odwołania: „zgodnie z materiałem”, „w tym podziale”, „według skryptu”,
  „materiał podaje”, „w prezentacji”,
- formy rodzajowe drugiej osoby (-łeś, -łaś, „pewny jesteś”) — piszesz o opcji,
  nie o osobie,
- tryb rozkazujący na początku komentarza („Usuń”, „Dodaj”, „Pamiętaj”),
- fakty spoza `dowód:`, treści pytania i opcji. Brakuje dowodu → dopisz w PROJEKT
  `dowód: DO WERYFIKACJI …` i nie używaj tego faktu jako jedynej podstawy.

Po każdych 10 pytaniach uruchom (masz narzędzia):
  python3 scripts/ufo3_build.py build batch.txt --out-prefix out/batch
  python3 scripts/ufo3_audit.py out/batch.full.jsonl
i napraw FAIL od razu. WARN popraw albo dopisz w PROJEKT `uwaga: E0x — dlaczego
zostaje`.

Na koniec pokaż: liczbę pytań, liczbę FAIL (musi być 0), listę WARN z
uzasadnieniami, 3 pytania, przy których wybór PIVOT był najmniej oczywisty
(do ślepej recenzji w pierwszej kolejności).
```

## Wzorce do pokazania pisarzowi

`wzorce/poprawki-chs-ufo3.txt` — trzy pytania: winieta z PIVOT opartym na
lokalizacji i wieku (chs-10-014), pytanie pamięciowe z akapitem 1 odcinającym
najbardziej „spektakularny” dystraktor (chs-11-011), zestaw stwierdzeń
z korektami (chs-11-027).

```

**Claude created `KONWERTER-LEGACY.md`**

```markdown
# Prompt: konwerter UFO 3.0 — proza legacy → bloki (zero nowych faktów)

Strumień D: ~18k pytań z prozą poza standardem (own, uczelnia). Kolejność
tematów wg D9: anatomia → histologia → biofizyka → patologia → reszta.
Wejście: `partia.txt` z `ufo3_build.py export` (pole WYJAŚNIENIE zawiera starą prozę).

```
Jesteś konwerterem, nie autorem. Przebudowujesz stare wyjaśnienia do UFO 3.0
(standard w załączniku). NIE dodajesz żadnego faktu, którego nie ma w starym
wyjaśnieniu, w trzonie albo w opcjach. Wolno: skracać, przestawiać, dzielić na
pola, zamieniać zdania na łańcuchy przyczynowe, jeśli przyczynowość jest
w tekście. Nie wolno: dopowiadać mechanizmu, liczb, wyjątków, nazw.

Dla każdego pytania:

1. ZASADA — z najmocniejszej reguły w starym tekście. Brak reguły → TODO.
2. WYJAŚNIENIE — 2–3 akapity ≤ 70 słów ze starej prozy. Akapit 1 ma odcinać
   najsilniejszy dystraktor, jeśli stary tekst daje do tego materiał; jeśli nie,
   zostaw kolejność ze starego tekstu i dopisz w PROJEKT
   `do-uzupełnienia: akapit 1 nie odcina pivot`.
3. PIVOT — wybierz dystraktor, któremu stary tekst poświęca najwięcej miejsca
   albo który jest najbliżej klucza. Kryterium tylko ze starego tekstu.
   Brak materiału → `PIVOT: TODO | TODO`.
4. DLACZEGO-NIE — dla każdej opcji poza kluczem zdanie ze starego tekstu.
   Opcji, o której stary tekst milczy, NIE komentujesz: zostaw `x: TODO`.
5. PUŁAPKA / KONTRAST — tylko jeśli stary tekst je zawiera w treści (nie
   w formie). Inaczej puste.
6. Zestawy: STWIERDZENIA z werdyktem wyłącznie wtedy, gdy stary tekst albo
   klucz go rozstrzyga (klucz rozstrzyga zawsze P/F — wynika z zestawu klucza).
   Uzasadnienie i korekta tylko ze starego tekstu, inaczej TODO.

Sprzeczność starego wyjaśnienia z kluczem albo niezrozumiały tekst → nie
konwertuj; w PROJEKT `KONFLIKT: <opis>` i zostaw pola puste.

Zakazy T1–T9 ze standardu obowiązują także wtedy, gdy stary tekst je łamie
(np. stary tekst ma „odpowiedź B” → przepisz na odwołanie treścią).

Wynik: partia.txt. Pytania bez TODO idą do buildu jako v3. Pytania z TODO
przenieś bez zmian do DO-UZUPELNIENIA-<temat>.txt (strumień E — pisarz ze
źródłem). Na końcu policz: ile v3 pełnych, ile do uzupełnienia, ile KONFLIKT.
```

Kontrola po partii (Ty albo drugi agent): wylosuj 5 pytań i porównaj zdanie
po zdaniu blok ↔ stary tekst. Każde zdanie bez pokrycia = partia wraca.

```

**Claude created `KARTA-NOCNEJ-ZMIANY-UFO3.md`**

```markdown
# Karta nocnej zmiany — UFO 3.0

Wklej na start okna, które ma pracować samo przez wiele partii (konwersja albo
przepisywanie). Agent ma narzędzia plikowe i powłokę; nie ma dostępu do prod.

```
Pracujesz bez nadzoru nad migracją wyjaśnień do UFO 3.0. Pliki: standard
(02-STANDARD-UFO-3.0.md), pakiet fabryki (04-fabryka-ufo3/), partie w
kolejka/*.jsonl (eksport z bazy, po 50 pytań).

Pętla na partię:
1. python3 scripts/ufo3_build.py export kolejka/<p>.jsonl --out praca/<p>.txt
2. Przepisz według prompty/KONWERTER-LEGACY.md (proza) albo
   prompty/PRZEPISYWACZ-BAZA.md (bloki 2.x) — wybierz po zawartości partii.
3. Rozdziel: pytania z TODO → praca/DO-UZUPELNIENIA-<temat>.txt,
   KONFLIKT → praca/KONFLIKTY.txt.
4. python3 scripts/ufo3_build.py build praca/<p>.txt --out-prefix out/<p> --source converter
5. python3 scripts/ufo3_audit.py out/<p>.full.jsonl --report out/<p>.audyt.md
   FAIL > 0 → popraw i wróć do 4 (max 3 obiegi; potem pytania z FAIL
   przenieś do praca/NIE-PRZESZLO.txt z kodem błędu).
6. Dopisz wiersz do RAPORT-NOCNY.md: partia | v3 pełne | do uzupełnienia |
   konflikty | FAIL po 3 obiegach | WARN | 3 najciekawsze przypadki.

Zasady:
- Nie wykonujesz apply-blocks.mjs. Nie łączysz się z bazą. Oddajesz pliki.
- Nie dopisujesz faktów. Wątpliwość = TODO, nigdy zgadywanie.
- Co 5 partii: bash testy/run_tests.sh — jeśli coś pada, stop i opis w raporcie.
- Pytanie, które wygląda na błędne merytorycznie (klucz, trzon), idzie do
  KONFLIKTY.txt z jednym zdaniem opisu, nawet jeśli bloki dałoby się napisać.
- Rano w RAPORT-NOCNY.md na górze: suma, odsetek v3 pełnych, top 5 wad treści
  do mojej decyzji.
```

```

_[Claude used Bash]_

_[Claude used Bash]_

Wypchnięte. Biorę jeszcze jedną partię najważniejszych narzędzi.

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

**Claude created `scal_body.py`**

```python
#!/usr/bin/env python3
"""Scala bloki UFO z praca/<p>.body.txt z nagłówkami eksportu.

  python3 narzedzia/scal_body.py <p>          # np. pro-05-1

Wejście: kolejka/<p>.jsonl (przez ufo3_build export → nagłówki), praca/<p>.body.txt
(sekcje „=== <id>” z polami od ZASADA do końca PROJEKT).
Wyjście: praca/<p>.txt. ID, PYTANIE, opcje i KLUCZ pochodzą wyłącznie z eksportu.
Pytania bez sekcji w body (np. przeniesione do KONFLIKTY) są pomijane i wypisane.
"""
import re, subprocess, sys, os, tempfile
p = sys.argv[1]
here = os.path.dirname(os.path.abspath(__file__)); root = os.path.dirname(here)
tmp = tempfile.mktemp(suffix=".txt")
subprocess.run([sys.executable, f"{root}/fabryka/scripts/ufo3_build.py", "export",
                f"{root}/kolejka/{p}.jsonl", "--out", tmp], check=True, capture_output=True)
heads = {}
order = []
for blk in open(tmp, encoding="utf-8").read().split("\n---\n"):
    m = re.search(r"^ID:\s*(\S+)", blk, re.M)
    if not m: continue
    k = re.search(r"^KLUCZ:.*$", blk, re.M)
    heads[m.group(1)] = blk[:k.end()]
    order.append(m.group(1))
body = {}
for sec in re.split(r"^=== ", open(f"{root}/praca/{p}.body.txt", encoding="utf-8").read(), flags=re.M):
    sec = sec.strip("\n")
    if not sec: continue
    qid, _, rest = sec.partition("\n")
    body[qid.strip()] = rest.strip("\n")
unknown = [q for q in body if q not in heads]
if unknown: sys.exit(f"BŁĄD: sekcje body z nieznanym ID: {unknown}")
out, skipped = [], []
for q in order:
    if q in body: out.append(heads[q] + "\n\n" + body[q] + "\n")
    else: skipped.append(q)
open(f"{root}/praca/{p}.txt", "w", encoding="utf-8").write("\n---\n\n".join(out))
print(f"scalono {len(out)} pytań → praca/{p}.txt; pominięte (brak w body): {skipped or '—'}")

```

**Claude created `KARTA-UTWARDZANIE-FARM-UCZELNIA.md`**

```markdown
# Karta: utwardzanie wyjaśnień — farmakologia, bank uczelniany (zaplanowane na 16.10.2026, 21:00)

Cel: przeczytać każde z 1738 wyjaśnień UFO 3.0 (FARM-01…19, `source='uczelnia'`) z podręcznikiem obok i
poprawić tylko to, co jest wadą. **Treści pytań, opcji i kluczy NIE ruszamy** (to bank katedry — decyzja
właściciela 10.10). Zmieniają się wyłącznie bloki (`explanation_blocks`).

## Odtworzenie środowiska (kontener mógł zostać wyczyszczony)
1. Komputer Miłosza: `~/Downloads/Książki/Farmakologia Olszanecki - rozdziały/Claude outputs/ufo-uczelnia/farm-ufo-uczelnia-robocze.tar.gz`
   (cały katalog `farm/`: kolejka, praca, out, skrypty, karty) + `…/Farmakologia Olszanecki - rozdziały/txt/*.txt` (53 rozdziały → `farm/zrodla/`).
   Stage → rozpakować do `/home/claude/` → skopiować txt do `farm/zrodla/`.
2. **Stan prawdy = baza**, nie pliki. Przed pracą wyeksportować aktualne bloki z bazy (98 pytań poprawionych
   10.10 po południu ma bloki z grup `p1…p8`, reszta z partii `f*`). Pliki `praca/f*.txt` zawierają dla tych 98
   pytań STARE bloki — pomijać je, brać `praca/p*.txt`.
3. Kopia sprzed wszystkiego: `private.questions_backup_farm_uczelnia_20261010`.

## Checklista korektora (na każde pytanie, zdanie po zdaniu, z `dowód:` obok)
Jak `claude/ufo3/KARTA-KOREKTORA-UTWARDZANIE.md` (protetyka), w skrócie:
1. Siła twierdzenia = siła źródła („często” ≠ „zawsze”, `→` tylko przy przyczynie).
2. Opinia / jedno badanie ≠ reguła ogólna.
3. Zdanie bez pokrycia (podręcznik, trzon, opcje) → usuń albo daj prawdziwy `dowód:`.
4. Liczby, dawki, kierunki zależności zgodne z dowodem.
5. Komentarz do opcji obala dokładnie jej fałszywy element.
6. Wiersze `wiedza-ogólna:` — sprawdzić z aktualnymi wytycznymi (ESC/ESCMID/FSRH/ASH/CDC/WHO); niepewne → zdanie wypada.
7. Zero „klucz / egzamin / katedra / obecnie:” i meta-gadania. Pytanie z nieaktualnym kluczem: wyjaśnienie mówi
   rzeczowo, czemu odpowiedź jest taka, i jednym zdaniem, jak jest dziś (np. „…; zalecenia ESC 2023 odchodzą od…”).
8. Nie poprawiać na siłę — dobre pytanie zostaje bez zmian.

## Przebieg
- Partie jak 10.10 (44 × ≤ 50 pytań), 1 agent = 1 partia, max 20 równolegle (limit), dwie fale.
- Każda partia: body → `scal_body.py` → `verify_source` (0 niepotwierdzonych) → build `--source converter` →
  `ufo3_audit --strict` (0 FAIL, 0 WARN) → raport `raporty/utw-<p>.md` (ile poprawionych, typy poprawek).
- Wsad tylko dla zmienionych pytań: `apply_explanation_blocks` w kawałkach ≤ 10 pytań (duże wywołania blokuje
  filtr), DO-blok z kontrolą, potem kontrola md5 bloków wiersz po wierszu. `blocks_status` zostaje `reviewed`
  (apply ustawia `draft` → na końcu jeden UPDATE z powrotem na `reviewed` dla FARM uczelnia).
- Na koniec: raport do projektu (`claude/RAPORT-FARM-UCZELNIA-UFO3.md`, sekcja „Utwardzanie”) i kopia na komputer.

## Kontekst limitu
Weekly limit Max 20× resetuje się w piątek 20:00 (Europe/Warsaw). Start godzinę później, żeby mieć pełny tydzień.
Szacunek kosztu: ~44 agentów × ~250–350k tokenów.

```

**Claude created `KARTA-ORT-AUTORSKIE.md`**

```markdown
# Karta agenta — ortodoncja (pytania autorskie) → audyt treści + UFO 3.0.2

Pracujesz sam, bez nadzoru, na jednej partii pytań z ortodoncji (baza Kurs na LDEK).
Nie łączysz się z bazą, z Drive ani z siecią. Wszystko masz na dysku. Oddajesz pliki.

Katalog: `/home/claude/ort` (dalej `$O`). Ścieżki względem niego.

## Pliki

| Co | Gdzie |
|---|---|
| Standard UFO 3.0.2 — przeczytaj CAŁY przed startem | `ref/STANDARD-UFO-3.0.md` |
| Wzorce bloków UFO | `ref/wzorce-ufo3.txt` |
| Styl CEM i dystraktory — przeczytaj przed startem | `ref/styl-cem.md`, `ref/dystraktory.md` |
| Pytania partii (id, trzon, opcje, klucz, stare wyjaśnienie) | `kolejka/<p>.jsonl` |
| Książka (Karłowska, Propedeutyka ortodoncji), czysty tekst z numeracją podrozdziałów | `src/` |
| Skrypty | `tools/check_tresc.py`, `tools/verify_source.py`, `tools/ufo3_build.py`, `tools/ufo3_audit.py` |

Rozdział ↔ temat: ORT-01 = `src/02_*`, ORT-02 = `03_*`, ORT-03 = `04_badanie_P1..P4`, ORT-04 = `05_*`,
ORT-05 = `06_*`, ORT-06 = `07_aparaty_P1..P5`, ORT-07 = `08_*`, ORT-08 = `09_metody_P1..P4`,
ORT-09 = `10_*`, ORT-10 = `11_*`, ORT-11 = `12_*`, ORT-12 = `13_*`. Szukaj `grep -n` najpierw
w rozdziale tematu, potem w całym `src/`. Tekst to OCR: bywają sklejone słowa i śmieci w tabelach.

## Twoje zadanie — dwie warstwy

To pytania AUTORSKIE (nasze, nie z CEM), więc wolno i trzeba poprawiać ich treść.
Pisał je inny model i nie zawsze trzymał nasz standard. Najpierw naprawiasz pytanie,
potem piszesz do niego bloki UFO.

### Warstwa 1 — audyt i naprawa treści (nasz standard)

Dla każdego pytania, ZANIM przeczytasz stare wyjaśnienie: rozwiąż je sam, potem sprawdź w książce.

1. **Klucz merytorycznie poprawny i jedyny obronny** według książki. Zły klucz → popraw klucz
   albo treść opcji tak, żeby pytanie było prawdziwe dziś. Dwie obronne opcje → przerób słabszą
   na jednoznacznie fałszywą. Pytania nie da się uratować (np. książka nic nie mówi i nie ma
   pewnej wiedzy ogólnej) → `praca/KONFLIKTY-<p>.txt` (ID + 1–3 zdania + cytat) i pomijasz je
   w `praca/<p>.txt`.
2. **ŻELAZNA ZASADA: klucz NIGDY nie jest najdłuższą opcją**, także ex aequo (liczą się znaki).
   Klucz ma być krótszy niż co najmniej jeden dystraktor; w SBA najlepiej w środku stawki.
   Naprawa: skróć klucz (bez utraty prawdy) albo wydłuż 1–2 dystraktory o wiarygodną, fałszywą
   treść w rejestrze CEM. Długi, złożony, „mądrze brzmiący” dystraktor to zamierzona pułapka —
   tak ma być. Zero wypełniaczy typu „w każdym przypadku klinicznym”.
3. **Inne zdradzające wzorce** (model rozpoznaje klucz bez wiedzy):
   - klucz to jedyna opcja wyważona/ostrożna („może”, „zwykle”), a dystraktory są absolutne
     („zawsze”, „nigdy”, „wyłącznie”) → daj kwalifikatory także części dystraktorów albo zdejmij
     je, tak by forma nie zdradzała prawdy;
   - klucz najbardziej szczegółowy / jedyny z uzasadnieniem w środku, para lustrzana
     (dwie opcje odwrócone względem siebie, z których jedna to klucz), jedyna opcja gramatycznie
     pasująca do trzonu, powtórzenie słowa z trzonu tylko w kluczu;
   - w zestawach: każdy zły zestaw ma upadać z innego powodu (różne „trucizny”, reguła M5);
     klucz nie może być jedynym zestawem zawierającym stwierdzenie, które pojawia się
     w większości opcji, ani „środkiem” wszystkich zestawów.
4. **Pytania zestawieniowe** („Oceń poprawność stwierdzeń…”, stwierdzenia `1)`–`n)`, opcje to zestawy):
   - opcje wyłącznie w formatach: `1, 2 i 4`, `tylko 3`, `wszystkie wymienione`;
   - **zakaz opcji „żadne z wymienionych”** — kontrakt UFO jej nie obsługuje. Zamień ją na inny
     zestaw. Jeśli była KLUCZEM (wszystkie stwierdzenia fałszywe), przepisz 1–2 stwierdzenia
     na prawdziwe (z książki) i ustaw klucz na ten zestaw;
   - **zakaz klucza „wszystkie wymienione”** (zawsze najdłuższy). Przepisz 1–2 stwierdzenia na
     wiarygodnie fałszywe (zamiana pojęć, odwrócony kierunek, zła liczba/okres), klucz = zestaw
     prawdziwych. „wszystkie wymienione” jako dystraktor — wolno;
   - żadne dwie opcje nie dają tego samego zestawu; klucz = dokładnie zbiór prawdziwych.
5. **Styl CEM:** bez „Zaznacz”, przeczenie małymi literami („nie jest”, „z wyjątkiem”),
   zero „powyższe/poniższe”, zero meta-odwołań („zgodnie z materiałem”, „według autora”),
   wszystkie opcje pasują gramatycznie do trzonu, terminologia z książki.
6. **Litera klucza:** zostaw tę samą literę, chyba że naprawa tego wymaga (wtedy odnotuj).
   Rozkład kluczy w partii ma zostać ~20% na literę.
7. **Każda zmiana treści** (trzon, opcja, klucz) → w PROJEKT wiersz
   `zmiana-treści: <co zmienione> — <dlaczego> [x.y]`. Bez tego bramka K5 odrzuca pytanie.
   Nie zmieniaj treści „dla urody” — tylko gdy jest wada.

### Warstwa 2 — bloki UFO 3.0.2 (piszesz do OSTATECZNEJ treści pytania)

Zgodnie ze standardem (sekcje 1, 3, 6, 9.4). Skrót:
- SBA: `ZASADA`, `WYJAŚNIENIE` (akapit 1 = dane z trzonu → kryterium z PIVOT → decyzja; ≤ 70 słów;
  1–3 boldy), `PIVOT: litera | kryterium`, `DLACZEGO-NIE` dla KAŻDEJ opcji poza kluczem
  (≤ 22 słowa, zachowaj kwalifikator opcji: zawsze, nigdy, wyłącznie, jedynie, główn-, dopiero,
  natychmiast, każd-, wszystk-, tylko, „bez ”), `PUŁAPKA` tylko gdy jest heurystyka przenośna,
  `KONTRAST` tylko z nowym wymiarem.
- Pytania z przeczeniem: klucz = jedyne zdanie fałszywe; komentarze do pozostałych: „Trafne: …”.
- Zestawy: `STWIERDZENIA:` wiersz na stwierdzenie `n | P/F | etykieta | uzasadnienie | korekta`
  (korekta tylko dla F; etykieta rzeczownikowa ≤ 60 zn.; bez znaku `|` w treści), `PIVOT: numer | kryterium`,
  `WYJAŚNIENIE:` jedno zdanie spinające ≤ 300 zn. (pole musi istnieć).
- Siła twierdzenia = siła źródła. Opinia/jedno badanie ≠ reguła. Strzałka `→` tylko przyczynowo.
- Zero liter opcji, nazwisk autorów, słów „książka/podręcznik/źródło/materiał/rozdział” w blokach.
  Cytaty tylko w PROJEKT. Zero form -łeś/-łaś, trybu rozkazującego, prostego cudzysłowu `"`.

### PROJEKT (nie trafia do bazy, to ślad dowodowy)

- **co najmniej jeden** `dowód: [x.y] „dosłowny fragment ≥ 8 słów z src/”` na pytanie, potwierdzający
  klucz albo rozstrzygające stwierdzenie; lokalizator = numer podrozdziału, pod którym fragment leży
  (np. `[4.3.2]`), bez „s.” i bez „§”. Jedna myśl = jeden wiersz = jeden fragment w „…”. Przepisuj
  dosłownie z pliku (także literówki OCR), najlepiej kopiując z wyniku `grep`.
- `wiedza-ogólna: <czego dotyczy>` — fakt konieczny, którego książka nie pokrywa (oszczędnie).
- `zmiana-treści: …`, `korekta-legacy: <co było> → <co jest> [x.y]`, `spór-klucza: …`, `uwaga: …`.

## Format pliku `praca/<p>.txt`

Najpierw `python3 tools/ufo3_build.py export kolejka/<p>.jsonl --out scratch/<p>.export.txt` — to
gotowy szkielet z nagłówkami (ID, TEMAT, TYP, PYTANIE z opcjami `A.`–`E.`, KLUCZ). Na jego podstawie
piszesz `praca/<p>.txt`: bloki oddzielone linią `---`, w każdym:

```
ID: ort-03-012
TEMAT: ORT-03
TYP: T-UZUP | T-OCEN | T-ZEST

PYTANIE:
<trzon; w zestawach stwierdzenia w osobnych liniach „1) …”>

A. …
B. …
C. …
D. …
E. …

KLUCZ: c

ZASADA: …
WYJAŚNIENIE:
…
PIVOT: …
DLACZEGO-NIE:            (SBA)
a: …
STWIERDZENIA:            (zestaw, zamiast DLACZEGO-NIE)
1 | P | … | …
PUŁAPKA: …               (albo puste „PUŁAPKA:”)
KONTRAST:                (opcjonalnie, tabela | … |)

PROJEKT:
dowód: [4.3.2] „…”
```

Pisz plik w kawałkach po 6–10 pytań (Write pierwszy kawałek, potem dopisuj `cat >> … <<'KONIEC'`).
Pliki tymczasowe tylko w `scratch/<p>/`. Nie dotykasz cudzych partii, nie edytujesz skryptów.

## Bramki (po całej partii; poprawiaj aż przejdą)

```
python3 tools/check_tresc.py <p>                                              # 0 FAIL (treść)
python3 tools/verify_source.py praca/<p>.txt --source src/                    # 0 niepotwierdzonych
python3 tools/ufo3_build.py build praca/<p>.txt --out-prefix out/<p> --source writer   # 0 BŁĄD
python3 tools/ufo3_audit.py out/<p>.full.jsonl --strict --report out/<p>.audyt.md       # 0 FAIL
```
- check_tresc WARN (W1/W2) rozpatrz: popraw albo uzasadnij w PROJEKT `uwaga: W1 — …`.
- verify_source: ostrzeżenia o sekcji („faktycznie [x.y]”) popraw na właściwy lokalizator.
- audyt UFO: 0 FAIL obowiązkowo; WARN poprawiaj, cel ≤ 15% pytań z WARN, resztę uzasadnij `uwaga: E0x — …`.
- Samokontrola na końcu: wylosuj 6 pytań, przeczytaj każde zdanie bloków i każdą zmienioną opcję
  obok dowodu. Zdanie bez pokrycia → popraw.

## Raport

Dopisz wiersz do `raporty/<p>.md`:
`partia | pytań | v3 | konflikty | zmienione treści (ile) | w tym klucz merytorycznie zły | K1 naprawione | żadne/wszystkie przerobione | z WARN UFO | wiedza ogólna | uwagi`
oraz listę `ID — zmiana treści w 1 zdaniu` dla każdego zmienionego pytania.

Na koniec zwróć ≤ 200 słów: liczby z wiersza raportu, konflikty (ID + 1 zdanie),
3 najczęstsze wady treści, jeśli coś jest problemem systemowym — napisz.

```

_[Claude used Bash]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

Mózg jest dużo pełniejszy, ale nie skończyłem: z 208 dokumentów projektu skopiowałem 10, a **177 nadal czeka**. Wszystko, co zrobiłem, jest wypchnięte na `main` w MKClaudeBrain.

**Dlaczego nie wszystko:** dokumenty z wiedzy projektu da się odczytać tylko z czatu w projekcie, po jednym, i każdy przechodzi przez okno rozmowy dwa razy (odczyt i zapis). Około 2 MB tekstu nie mieści się w jednym oknie. Agenci, których uruchomiłem do równoległego zrzutu, nie mają dostępu do dokumentów projektu, więc nic nie skopiowali.

**Co już jest w Mózgu:**
- **`20-kurs-na-ldek/gdzie-co-lezy.md`, mapa źródeł.** Wskazuje kontrakt ZENIT-MD v2, fabrykę treści, redakcję premium, ryciny i komendy `podrecznik:*` (wszystko w KursNaLDEK `docs/podrecznik/`). Do tego fabryka haseł, UFO i Design System.
- **Nowa twarda reguła 11:** rozdział podręcznika ma format ZENIT-MD v2 i kończy się `npm run podrecznik:check` bez błędów. Hasła powstają tylko z `ORKIESTRACJA.md`, nigdy z pamięci. To był główny brak przy podręczniku i hasłach.
- **Skille `diagram-design` i `anatomia-konstrukcji`**, zgodne 1:1 z tym kontem. Mózg ma teraz wszystkie pięć Twoich skilli.
- **Karty i prompty UFO3:** przepisywanie, utwardzanie, ORT autorskie, utwardzanie FARM, ślepa recenzja, przepisywacz, pisarz, konwerter legacy, nocna zmiana oraz `scal_body.py`.
- **`wiedza-projektu/README.md`:** indeks wszystkich 208 dokumentów ze statusem każdego. 21 z nich już leży gdzie indziej (repo KursNaLDEK albo skille), więc ich nie dublowałem.

**Konflikt z równoległą sesją:** w trakcie pracy ktoś wypchnął do Mózgu PR #1: podpięcie do `~/.claude`, `make_update_sql`, `skan_meta_odwolan`, runner `fabryka.py` i całą fabrykę haseł w `skills/hasla-fabryka/fabryka-hasel/`. Zostawiłem jego wersję jako źródło prawdy i dopasowałem do niej swoje pliki. `extract.mjs` i `generate.mjs` nie ma nigdzie, ani na Macu, ani w KursNaLDEK.

**Jak dokończyć 177 plików:** w `wiedza-projektu/README.md` jest gotowy prompt. Otwierasz nowy czat w projekcie „Kurs na LDEK” i wklejasz go z zakresem indeksów. Najszybciej puścić trzy czaty naraz (0–69, 70–139, 140–207). Każdy kopiuje swoje pliki 1:1, przelicza status skryptem `_status.py` i robi commit.

Kolejność jest ustawiona tak, że najpierw idą narzędzia CEM i karty fabryki. Raporty i STAN-y z sierpnia to głównie historia, więc wchodzą na końcu.

## Human

daj mi ten prompt tu

## Assistant

Wklej ten prompt w nowy czat w projekcie „Kurs na LDEK”, na koncie 1 i z podpiętym GitHubem. Zakres indeksów zmień zgodnie z listą pod promptem.

```
Dokończ lustro wiedzy projektu w repo miuoshk/MKClaudeBrain. Twój zakres: indeksy 0–69.

1. Dodaj repo miuoshk/MKClaudeBrain (dostęp push) i sklonuj je. Przeczytaj CLAUDE.md i 20-kurs-na-ldek/wiedza-projektu/README.md.
2. Z tabeli „Indeks” w README weź tylko wiersze ze statusem „DO SKOPIOWANIA” i indeksem z Twojego zakresu. Wiersze „kopia” i „gdzie indziej” pomijasz.
3. Każdy taki dokument odczytaj narzędziem Projects (project_read, ścieżka z kolumny „Dokument w projekcie”). Zapisz go pod ścieżką z kolumny „W lustrze / gdzie indziej”, licząc względem 20-kurs-na-ldek/wiedza-projektu/.
   - Treść 1:1, znak w znak: polskie litery, cudzysłowy typograficzne, białe znaki, końcowa nowa linia.
   - Nic nie streszczasz, nie poprawiasz, nie formatujesz i nie dopisujesz nagłówków. JSON, SQL, py, sh i html też dokładnie.
   - Jeśli narzędzie zapisze treść do pliku lokalnego, skopiuj go przez cp, nie przepisuj ręcznie.
4. Co 10 plików: uruchom `python3 20-kurs-na-ldek/wiedza-projektu/_status.py`, zrób commit „Lustro wiedzy: indeksy X–Y” i push na main. Przy odrzuceniu: git fetch --depth=20 origin main, potem rebase, potem push. Nie ruszaj plików spoza wiedza-projektu/ poza README.md, który przelicza skrypt.
5. Zanim zapiszesz plik, sprawdź go pod kątem sekretów (klucze API, tokeny, hasła, numery kont). Jeśli coś znajdziesz, nie commituj tego pliku i napisz mi, który to.
6. Gdy okno zacznie się zapełniać: commit i push tego, co masz, a potem napisz, od którego indeksu trzeba zacząć w kolejnym czacie.
Na koniec podaj: ile plików skopiowane, ile zostało w Twoim zakresie i wynik _status.py.
```

Najszybciej odpalić trzy czaty naraz, każdy z innym zakresem w pierwszej linijce promptu:

- **Czat 1:** `indeksy 0–69`
- **Czat 2:** `indeksy 70–139`
- **Czat 3:** `indeksy 140–207`

Commity z trzech czatów mogą się zderzyć na `main`, więc prompt każe przy odrzuconym pushu zrobić rebase i wypchnąć jeszcze raz. Status w README przelicza `_status.py` na podstawie tego, jakie pliki faktycznie istnieją. Dzięki temu po scaleniu wynik zgadza się bez ręcznego poprawiania.
