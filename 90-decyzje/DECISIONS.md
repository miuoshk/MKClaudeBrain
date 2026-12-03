# Log decyzji

Format: `RRRR-MM-DD | domena | decyzja | (zastępuje: …)`
Najnowsze na górze. Dopisuj przy każdej trwałej decyzji.

| Data | Domena | Decyzja | Zastępuje |
|---|---|---|---|
| 2026-12-03 | LDEK/histologia | Źródła rozstrzygające histologii: Junqueira (główna) i Zabel (główna dla HIST-14 pokarmowy, HIST-15 oddechowy, HIST-21 rozwój zęba); embriologia częściowo na wiedzy ogólnej. UFO 3.0 ze źródłem, najwyższy standard, ślepa recenzja każdego pytania (Sonnet) | |
| 2026-12-03 | LDEK/histologia | Spory klucza rozstrzyga Claude według książek (zmiana klucza/opcji/trzonu z wpisem w question_edits); pytania z 4 opcjami dostają mocny piąty dystraktor; pary prawie identyczne HIST-06-007 i HIST-21-080 wyłączone jako duplikaty | |
| 2026-12-03 | LDEK/meta | Agenci fabryki łączą się z bazą wyłącznie przez MCP execute_sql; zakaz używania kluczy z .env (service role, REST, psql) | |
| 2026-12-03 | LDEK/anatomia | Ryciny z Nettera bierzemy z wydania łacińskiego (Atlas of Human Anatomy: Latin Terminology, wyd. 7, Elsevier 2019), a łacińskie napisy przykrywamy estetycznymi kontenerkami z polskimi nazwami (Hanken Grotesk, styl marki; narzędzie i zasady: `25-ryciny-i-schematy-svg/kontenerki/`). Na rycinach Bochenka przykrywamy tylko łacinę, reszta bez zmian. Podpis źródła: „…; polskie nazwy: opracowanie własne” | wycinki z polskiego wydania Nettera (29.11.2026) |
| 2026-12-03 | LDEK/fizjo | Fizjologia lekarska ma 9 osobnych kolokwiów (po jednym na serię zbiorczych), nie 5 łączonych jak stoma; format P/F identyczny jak stoma. Wsad LEK na prod jako ukryty, publikacja osobną decyzją | |
| 2026-11-30 | LDEK/podręcznik | BCH-07 czyta testowo „Olusia” (ID `oj58D8aicnaDFgiaxJFW`, eleven_v4): klon głosu konkretnej osoby. Jej zgodę na klonowanie i użycie w płatnym kursie potwierdził Miłosz 30.11.2026 (była obok niego; pisemnej zgody nie ma w repo, warto ją zebrać razem z zasadami wycofania). Pozostałe rozdziały: „Piotr”. Nagrany rozdział zostaje przy głosie z manifestu. Klon innej osoby tylko po potwierdzeniu jej zgody | |
| 2026-11-30 | LDEK/podręcznik | Przed nagraniem rozdziału: przegląd merytoryczny sprawdzony w książkach bazowych, poprawki na produkcję, dopiero potem lektor (poprawka po nagraniu = ponowne nagranie sekcji) | |
| 2026-11-30 | LDEK/biochemia | Antymycyna A: cytochrom b → c (kompleks III), jak Bańkowski s. 77, Lippincott s. 86 i klucz bchl-1468. Centrum Fe-S między cytochromami b i c₁ zostaje. Peroksydazy: „katalaza i większość peroksydaz mają hem, peroksydaza glutationowa selen”; klucze uznające peroksydazę za hemoproteinę bez zmian | „cytochrom b → c₁” dla antymycyny w BCH-07, hasłach i fiszkach |
| 2026-11-30 | LDEK/podręcznik | Czytnik i lektor (DECYZJE 81–85 w repo aplikacji, w `main` z PR-ami #349, #355 i #356): odtwarzacz pomija „Sprawdź się” z odpowiedzią bez zmiany MP3, a `SPOKEN_VERSION` i treść nagranych sekcji zostają (żadne nagranie nie znika); reguła „nie nagrywać tych ramek” tylko dla nowych rozdziałów; łańcuch sam się odsłania; „przeczytana” = koniec sekcji + 5–30 s; tabele na telefonie jako karty albo z nieruchomą pierwszą kolumną; ustawienia tekstu i miejsce odsłuchu na urządzeniu. PR-y z kodem czytnika Miłosz ogląda przed merge (jednorazowy wyjątek z nocy 30.11.2026: zgoda na merge #355 i #356 po zielonym CI) | zawijanie tabel do szerokości ekranu z 17.11 (tylko rozdziały na telefonie) |
| 2026-11-30 | LDEK/biochemia | W BCH-08 ADP hamuje kinazę PDH; nie piszemy, że aktywuje fosfatazę (Bańkowski s. 101 podaje oba efekty, Lippincott s. 127 jako aktywator fosfatazy podaje tylko Ca²⁺). Węgle acetylo-CoA opisujemy jako bilans (dwa wchodzą, dwa odchodzą jako CO₂). Dawcą CO₂ dla karboksylazy pirogronianowej jest HCO₃⁻; klucze z „CO₂, ATP i biotyna” zostają | zdanie o aktywacji fosfatazy przez ADP w BCH-08 1.1.4 |
| 2026-11-30 | LDEK/immunologia | Rycina przedmiotu = trzy granulocyty (`imm-granulocyty`), wszędzie tam, gdzie przedmiot ma swoją rycinę (karta przedmiotu, Podręcznik itd.) | `anat-thorax` i zapasowy przekrój zęba na okładce Podręcznika |
| 2026-11-30 | LDEK/podręcznik | Nowe nagrania lektora robimy na **eleven_v4** (głos „Piotr”, zaakceptowany przez Miłosza po próbce z BCH-08). ZAC-10, ZAC-11, ZAC-13 i BCH-09 zostają na eleven_v3; skrypt bierze model z manifestu rozdziału | „eleven_v3” w decyzji o odsłuchu z 29.11.2026 |
| 2026-11-30 | LDEK/podręcznik | PR-y z nagraniami lektora (pliki `.audio/<TEMAT>.json` i związane z nimi poprawki odsłuchu) Claude merguje sam, gdy nagranie jest gotowe i całe CI zielone | dla tych PR-ów: „merge dopiero, jak Miłosz zobaczy zmianę” (reguła 10 w `20-kurs-na-ldek/CLAUDE.md`) |
| 2026-11-29 | LDEK/podręcznik | Odsłuch rozdziału z nagrań lektora ElevenLabs (głos „Piotr”, eleven_v3, studencki plan Creator na 6 mies., licencja komercyjna), nagrywanych przez redakcję skryptem `npm run podrecznik:audio`. Jednostka = sekcja (MP3 + znaczniki zdań w prywatnym buckecie `podrecznik-audio`); tabele czytane w wersji mówionej z `.audio/<TEMAT>.json`; pytania, ryciny, „Wytłumacz prościej”, „Pogłębienie” pomijane; zmieniona sekcja wypada do ponownego nagrania. Po końcu promocji nowe sekcje: VoxCPM2 lokalnie (Apache 2.0) albo płatny plan | odsłuch ukryty, bo synteza przeglądarki czyta źle (DECYZJE 67 w repo aplikacji) |
| 2026-11-29 | LDEK/fizjo | Podręcznik fizjologii bez odwołań do książek w prozie: zero „(Traczyk, s. N)”, „wg Górskiego”, tabel „Traczyk vs Górski” i meta o źródłach. Rozbieżności rozstrzygamy wg aktualnej fizjologii; wersja książkowa najwyżej jako jedno zdanie „Starsze ujęcie: …”. W CX wartość z instrukcji zostaje, chyba że jest błędna, wtedy „Na zaliczeniu ćwiczeń przyjmuje się: …”. Książki tylko we frontmatterze `zrodlo` i podpisach rycin `quote` | „(s. N)” przy każdym akapicie (kontrakt §ref) dla fizjologii |
| 2026-11-29 | LDEK/meta | Raporty, ustalenia i dziennik prac z projektu „Kurs na LDEK” (oba konta) idą do tego repo (`20-kurs-na-ldek/DZIENNIK.md`, `raporty/`, pliki domeny), a nie do Dysku „00_Baza Wiedzy” (przeniesiona do `drive-00-baza-wiedzy/` jako archiwum). Przed każdym nowym zadaniem skan repo (`git pull` + nowości od ostatniego wpisu dziennika). Materiały źródłowe zostają na Dysku | „baza wiedzy w 00_Baza Wiedzy” (10.2026), „rezultaty zapisuj do Drive 00_Baza Wiedzy” (onboarding) |
| 2026-11-29 | LDEK/immunologia | Ryciny immunologii jak w fizjologii: wycinki z Gołąba (plan 104 z limitu 120) + 14 schematów `zsvg` v2 tam, gdzie książka nie ma ryciny; nowy `::szlak` eikozanoidy z warstwą leków. Hasła we wszystkich tematach (zgoda Miłosza) | |
| 2026-11-29 | LDEK/immunologia | Immunologia tylko lekarski (kanon `immunologia` + powłoka `lek-immunologia`), wszystko a–e bez kolokwiów P/F, UFO 3.0, wspominki naprawiane fabryką | |
| 2026-11-29 | LDEK/anatomia | Oprócz wycinków z Nettera (topografia) w anatomii wchodzą nasze schematy SVG `zsvg` v2 tam, gdzie schemat tłumaczy lepiej: sploty (ramienny, lędźwiowy, krzyżowy), drzewa gałęzi nerwów i naczyń, unerwienie, drogi. Nigdy przerysowana tablica | „nic nie rysujemy od zera” (28.11) |
| 2026-11-29 | LDEK/anatomia | Ryciny anatomii: główne źródło = atlas Nettera (polskie mianownictwo, wyd. 7), Bochenek tylko tam, gdzie Netter nie ma czytelnej ryciny. Licencja `quote`, cała tablica/rycina bez przeróbek, limit startowy 120 na przedmiot. Wgrane 116 (106 Netter, 10 Bochenek) | Bochenek jako pierwsze źródło (prompt 29.11) |
| 2026-11-29 | LDEK/ryciny | Jedna gramatyka schematów w całym kursie (INSTRUKCJA kursu §8 = kit_v2 `KIND` = `::schemat` w aplikacji = `zsvg.py` v2). Kolejność: `::schemat` → `::szlak` → `::algorytm` → KaTeX → własny SVG `zsvg` v2 (Hanken, kolory z gramatyki, bez bursztynu). Szlak metaboliczny zawsze `::szlak` (także z lekami); nowy schemat kliniczny zawsze slajd `schemat` w `part*.mjs` (wyjątek: punkty uchwytu leków); `zsvg` dla farmakologii, biochemii poza szlakami i punktów uchwytu leków; linia przerywana = sprzężenie zwrotne / droga opcjonalna, ujemne z „(−)”; stare ryciny farmakologii tylko v1 | zsvg v1 (Carlito, granat/turkus) jako wzór; rozjazd stylów biochemia/kliniczne |
| 2026-11-29 | meta | Skrypty pipeline'u (`make_update_sql`, `skan_meta_odwolan`, `fix_meta`, runner `fabryka.py`) i cała fabryka haseł przeniesione do repo; kopie na Macu są historyczne | rozrzucone kopie w Documents/Downloads/Desktop |
| 2026-11-29 | meta | Mózg podpięty do Claude Code na Macu: `~/.claude/CLAUDE.md` importuje repo, skille przez symlinki, auto-pull na starcie sesji (`onboarding/podepnij-mozg.sh`); wspólne dla obu kont Desktop | sklonuj i otwieraj folder ręcznie |
| 2026-11-29 | LDEK/fizjo | Doprecyzowanie: "duplikaty usuwamy" = wyłączamy (`is_active=false`), nigdy `DELETE` | brzmienie z 28.11 |
| 2026-11-29 | meta | Mózg ma być kompletny: lustro wiedzy projektu claude.ai w `20-kurs-na-ldek/wiedza-projektu/`, mapa źródeł `gdzie-co-lezy.md`, wszystkie skille konta w `skills/` (+ `diagram-design`, `anatomia-konstrukcji`). Źródło prawdy podręcznika = repo KursNaLDEK `docs/podrecznik/` | |
| 2026-11-29 | meta | Założony `MKClaudeBrain` jako jedyne źródło prawdy dla wszystkich kont Claude | |
| 2026-11-28 | LDEK/anatomia | ANA-OGL zlikwidowany → ANA-KON; podręcznik tylko z Bochenka, bez "Uzupełnień"; ryciny wycinane, nic od zera | |
| 2026-11-28 | LDEK | Dedup: wyłączamy tylko duplikaty toczka w toczkę | |
| 2026-11-28 | LDEK | Karty haseł bez cytatów/bibliografii | |
| 2026-11-28 | LDEK/fizjo | Spory rozstrzygane wg wiedzy medycznej; duplikaty usuwamy | |
| 2026-11-27 | LDEK | Głos autorów ("X podaje") → wiedza wprost | |
| 2026-11-27 | LDEW | Hero "Przygotowania do LDEW i nostryfikacji"; zero em dashy w copy | |
| 2026-11-26 | ZENIT | Kurs na LDEK = wzór wdrożenia marki na webie; stara paleta i brandbook usunięte | stary BRANDBOOK / GRAFIKA.md |
| 2026-11-26 | LDEW | Rejestracja LDEW na kursnaldew.pl; podglądy bez słowa "CEM" | |
| 2026-11-26 | LDEK | Usunięty /kalkulator | |
| 2026-11-25 | LDEK | Zgłoszenia: kopiuj-wklej do czatu z Claude | autonomia ticketów w API (odłożona) |
| 2026-11-25 | LDEW | kursnaldew.pl: host-based rewrite, własna indeksowalna strona | zwykły redirect |
| 2026-11-24 | LDEK | Ujednolicenie post factum wszystkich podręczników (poprawiamy, nie przepisujemy) | |
| 2026-11-21 | LDEK/biochemia | Ścisła hierarchia źródeł: Lippincott → Bańkowski → Harper → skrypt | |
| 2026-11-17 | LDEK | Skany książek do podręcznika w pełnej jakości (prawo cytatu), podpis: co to + książka | |
| 2026-11-16 | LDEK | Hasła krótkie, pisane z rozdziałów | pełna fabryka ~80k tok./hasło |
| 2026-11-16 | LDEK | Zero AI dla studentów (brak "Zapytaj podręcznik") | |
| 2026-11-16 | LDEK | Podręcznik na 100% użytkowników, bez A/B | |
| 2026-11-15 | LDEK | GPT jako ilustrator wg reguł prawnych (70+ lat / własny opis, znak wodny); nie do technik klinicznych | "bez modelu AI" z 13.11 |
| 2026-11-15 | LDEK | Rebrand wdraża Claude bezpośrednio na repo | prompty do Cursora |
| 2026-11-14 | LDEK | Wordmark z wielkim K | |
| 2026-11-13 | ZENIT | Kurs na LDEK i Zenit Labs mogą wejść pod branding zenit.stomatologia | osobna marka wizualna |
| 2026-11-13 | LDEK | Jednostka pojęciowa = "Hasła" w "Atlasie"; perio = pilot | |
| 2026-10 | LDEK | Wyjaśnienia bez "klucz mówi X, ale…": poprawiamy pytanie | "nigdy nie zmieniaj klucza katedry" |
| 2026-10 | LDEK | Pliki na Drive w formatach natywnych Google, ~~baza wiedzy w "00_Baza Wiedzy"~~ (zastąpione 29.11.2026: baza wiedzy = repo) | |
| 2026-10 | LDEK/farma | Nazwy leków wg Olszaneckiego, nie ChPL | |
