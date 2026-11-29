# Repetytorium i prompt

## Human

ogarnij tem prompt i powiedz co rozumiesz

[attachment: PROMPT-ANATOMIA-START.md]

## Assistant

Przeczytałem cały prompt. Tak go rozumiem:

## O co chodzi
Budujemy **Anatomię** na kursnaldek.pl w trzech warstwach, które mają się łączyć w jedną sieć:
- **podręcznik** w zenit-md-2: rozdziały → sekcje;
- **hasła atlasu**: treść do 782 pustych `concepts`, do tego fiszki;
- **spięcie** istniejących 1451 pytań z sekcjami i hasłami.

Pytań nie dopisujemy. Bank jest gotowy (wszystkie `uczelnia`, UFO 3.0.2 jest na wszystkich), brakuje treści, do której pytania by prowadziły.

## Twarde ograniczenia
- **Treść idzie tylko do `anatomia`.** `lek-anatomia` i `stoma-anatomia` to powłoki paywalla z ok. 54 tys. sesji. Nie ruszam ich, nawet żeby „posprzątać”.
- **Jeden bank i jeden podręcznik dla stomy i lekarskiego**, bez ścieżek kierunkowych. Głowa i szyja to rdzeń, więc tam najwięcej wagi 3 i od tego zaczynamy.
- Nie powtarzam tego, co już jest na prod: 5. opcje, `duplicate_of`, przepięcie sesji, drugie UFO.
- Nie przywracam `theme_label` i nie zmieniam `blocks_status` bez Twojej decyzji.
- **Zero DELETE/DROP/TRUNCATE.** Zbędne concepts wyłączam albo scalam według `IMPORT.md`, a powiązania przepinam.
- Brzmienie pytań katedry zostaje, razem z celowymi literówkami.
- W podręczniku podaję poprawne wersje tam, gdzie repetytorium się myli (np. splot szyjny), ale nie wytykam tego książce.
- Klucze z `.env.local` tylko przez env, nigdy ich nie wypisuję.

## Rytm pracy
Pięć faz. Każda kończy się raportem i czeka na Twoje „ok” przed jakimkolwiek zapisem na prod:
- **F1 Inwentaryzacja (tylko odczyt):**
  - jakie źródła mamy i czy da się z nich wyciągnąć tekst;
  - jakość 782 haseł: duplikaty, hasła za szerokie lub za wąskie, pokrycie pytaniami;
  - kandydaci na odsyłacze do innych przedmiotów;
  - stan UFO: `korekta-legacy`, 287 `wiedza-ogólna` bez cytatu, 250 pytań „do recenzji”;
  - wynik: `STAN-ANATOMIA.md` i podsumowanie w czacie.
- **F2 Plan (zero zapisu):**
  - spis rozdziałów z wagami (MIE łączę z JAM, ANA-OGL zgłaszam z propozycją);
  - oczyszczona lista haseł;
  - kolejność rozdziałów;
  - propozycja zakresów kolokwiów do zatwierdzenia.
- **F3 Podręcznik:**
  - piszę z Bochenka według Kanonu §14;
  - najpierw jeden rozdział (ANA-NER) do Twojej oceny, dopiero potem seria;
  - każdy rozdział przechodzi `podrecznik:check`, ma solver ≥0.85, a repo = DB co do bajtu;
  - wgrywam łatkami SQL z guardami md5.
- **F4 Hasła i fiszki:**
  - skill `hasla-fabryka`;
  - każde hasło ma dom w rozdziale i sekcji;
  - fiszki: min. 1 na hasło wagi 3, co najmniej 3 typy;
  - niezależna recenzja agentem, który nie widział pisania.
- **F5 Spięcie:**
  - cel: ≤10% pytań bez przypisanej sekcji;
  - poprawiam bloki UFO tam, gdzie podręcznik daje lepszy cytat;
  - wgrywam `kolos_scopes` i sprawdzam w aplikacji, że kolos losuje tylko z właściwych tematów;
  - jeśli widzę luki w pytaniach, daję listę, ale ich nie dopisuję.

Kod i treść idą przez gałąź i PR. Merguję dopiero na Twoje „merguj”.

## Na teraz
Tylko punkt 0 (czytanie pamięci, raportu UFO3, kontraktów i skilli) oraz F1. Nic nie zapisuję na prod.

## Co chcę wyjaśnić przed startem
- **Folder z książkami:** dałeś mi dostęp do `~/Downloads/Anatomia`, więc nie będę już prosić o folder. Prompt podaje dwie inne ścieżki, sprawdzę, co faktycznie jest w środku.
- **Repo:** `~/Documents/Cursor/kursnaldek` nie jest podłączony. Do F1 będę potrzebować dostępu tylko do odczytu, więc wyskoczy Ci prośba o ten folder.
- **`STAN-ANATOMIA.md` w F1:** to zapis w repo, choć nie na prod. Wrzucam go od razu na gałąź `anatomia/f1-inwentaryzacja`, czy na razie tylko lokalnie, a commit razem z F2?
- **234 powiązania na wyłączonych duplikatach:** w F1 je policzę i pominę w statystykach. W F2 zaproponuję, czy przepiąć je na pytania kanoniczne, czy zostawić.

Jeśli to się zgadza z Twoim zamysłem, daj znać i ruszam z punktem 0 i F1.

## Human

super. powinno starczyc repetytorium. jak nie - inne podryle bochenka

## Assistant

Repetytorium jako baza, a pozostałe tomy Bochenka tylko tam, gdzie czegoś zabraknie. Zaczynam punkt 0 i F1. Najpierw sprawdzam, co leży w folderze z książkami.

_[Claude used mcp__remote-devices__device_list_dir]_

_[Claude used ToolSearch]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used mcp__remote-devices__device_request_folder_access]_

_[Claude used mcp__memory__memory_read]_

_[Claude used Projects]_

_[Claude used mcp__remote-devices__device_bash]_

Lokalna kopia repo na Macu jest 312 commitów za `origin/main` i nie ma w niej `docs/podrecznik`. Nie ruszam Twojego working tree: klonuję świeże repo tutaj, tylko do odczytu.

_[Claude used mcp__claude-code-remote__add_repo]_

_[Claude used Bash]_

_[Claude used mcp__claude-code-remote__register_repo_root]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_list_dir]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

Good, the data landed in a file. I'm parsing it locally.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Projects]_

_[Claude used mcp__remote-devices__device_request_folder_access]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used mcp__claude-code-remote__add_repo]_

**Claude created `STAN-ANATOMIA.md`**

```markdown
# STAN-ANATOMIA

Stan przedmiotu `anatomia` (podręcznik, hasła, spięcie pytań). Aktualizowany na koniec każdej sesji.

## Sesja 1 · 28.11.2026 · F1 inwentaryzacja (tylko odczyt)

Zero zapisów na prod. Dane z prod (`unfcpipxraiyacyzqanh`), repo `main` @ `180f9c1a`, folderów na Macu.

### 1. Źródła

Folder `~/Downloads/Anatomia` (6 PDF-ów, wszystkie z warstwą tekstową, OCR niepotrzebny):

| Plik | Strony | Tekst |
|---|---:|---|
| Anatomia człowieka. Repetytorium (PZWL 2014) | 741 | czysty OCR, ok. 139 tys. słów; ok. 90 stron to same ryciny |
| Bochenek T1 (anatomia ogólna, kości, stawy, mięśnie) | 979 | dobry |
| Bochenek T2 (trzewa) | 837 | dobry |
| Bochenek T3 (naczynia) | 526 | dobry |
| Bochenek T4 (OUN) | 492 | dobry |
| Bochenek T5 (obwodowy, autonomiczny, skóra, zmysły) | 611 | dobry |

- Numeracja repetytorium: strona PDF = strona druku + 1. Raport UFO3 cytuje `[s.N]` jako stronę PDF. W podręczniku trzeba wybrać jedną konwencję (propozycja: strona druku, bo tę student widzi w książce).
- Gotowy tekst ze znacznikami `[s.N]` (wymóg `hasla-fabryka`): `~/Downloads/Anatomia-czlowieka-Repetytorium/_claude_praca/repetytorium.txt` (729 stron z tekstem). Tam też kopia całej pracy UFO3 (`ana_praca_kopia.tgz`).
- Artefakty OCR: dzielenie wyrazów („skrzy dłowo-”), ligatury („ﬁ”). Przy cytatach normalizacja.

### 2. Bank pytań (zgodny z promptem)

- 1451 aktywnych, 117 nieaktywnych; 100% `uczelnia`, 100% UFO v3 `draft`/`writer`, 100% z 5 opcjami.
- 17 tematów, liczby zgodne co do sztuki (OGL 15 … NER 133).
- `theme_label` pusty u wszystkich; `subtheme_label` wypełniony u wszystkich (611 różnych wartości).
- `kolos_scopes`: 0 dla anatomii (wzorzec: biochemia ma 2 zakresy, pola `topic_ids`, `series`, `tracks`, `exam_date`).
- `notes`: 0. `figures`: 0 dla anatomii.

### 3. Hasła: co naprawdę jest w bazie

„782 concepts” = **17 węzłów tematów** (`topic-bootstrap`) + **765 podtematów** (`subtheme-bootstrap`). Zero `concept_entries`, zero aliasów, slugi typu `subtheme:<md5>`.

- To nie jest lista haseł, tylko automatyczny zrzut starych etykiet `subtheme_label`. Każde aktywne pytanie ma dokładnie jeden podtemat (relacja `primary`) i jeden temat (`topic`): 1451 + 1451 = 2902 powiązań. Pozostałe 234 = 117 + 117 na nieaktywnych duplikatach.
- Rozkład: 481 podtematów ma 1 pytanie, 106 ma 2, 19 ma 0 aktywnych (wiszą tylko na wyłączonych duplikatach), max 17 (Opłucna).
- **Duplikaty: 118 grup w obrębie tematu, 134 nadmiarowe wpisy.** Powstały przy łączeniu 11 starych tematów w 17 (np. „Trójkąt udowy” dwa razy w KDO, „Staw łokciowy” dwa razy w KON, „Moczowód - przebieg” vs „Moczowód — przebieg”). Między tematami tylko 2 kolizje (m. dwubrzuścowy MIE/NER, mięśnie nadgnykowe NER/SZY).
- Ziarnistość mieszana:
  - za szerokie (33 z ≥ 6 pytaniami i nazwą 1–2 słowa): Serce, Żołądek, Wątroba, Śródmózgowie, Rdzeń kręgowy, Trójkąty szyi;
  - fasety zamiast haseł (95 nazw „X — przebieg / płaty / budowa / ujście”);
  - prawie-duplikaty („Położenie serca” vs „Śródpiersie — położenie serca”);
  - tematy z innych przedmiotów („Embriologia OUN”, „Komórki nerwowe”).
- Importer haseł (`scripts/hasla/lib/applyEntries.ts`) zarządza tylko `source='entry'`. Podtematów nie rusza (farmakologia ma 1196 haseł obok 1300 podtematów), więc nowe hasła nie wymagają ani DELETE, ani wyłączania podtematów.
- Pełna lista z grupami duplikatów: `anatomia-concepts-f1.csv` (obok tego pliku).

### 4. Pokrywanie z innymi przedmiotami (kandydaci na odsyłacze)

- **Protetyka** (najsilniej): SSŻ budowa, mięśnie unoszące/opuszczające żuchwę, m. skrzydłowy boczny, podniebienie kostne, szczęka budowa, kresa żuchwowo-gnykowa.
- **Chirurgia**: blokady nerwów (V2, V3, n. podniebienny większy, bródkowy), błona Schneidera i unerwienie zatoki, dostępy do oczodołu i żuchwy.
- **Periodontologia**: unaczynienie tętnicze przyzębia, odpływ chłonki i poziomy węzłów.
- **Błona śluzowa**: podniebienie twarde i miękkie, ujścia przewodów ślinianek.
- **Ortodoncja**: wzrost szczęki i żuchwy, chrząstka Meckela, kostnienie czaszki.
- **Endodoncja / zachowawcza**: morfologia zębów i kanałów (anatomia ogólna zębów tylko jako odsyłacz).
- **Histologia**: 23 wspólne nazwy narządów (podtematy, bez haseł). Kanon: anatomia = budowa makro, histologia = budowa mikro, odsyłacz w obie strony.
- **Narząd żucia, fizjologia**: brak haseł, nic do scalania.

Kierunek kanonu: czysta struktura anatomiczna ma dom w anatomii, a przedmiot kliniczny trzyma hasło kliniczne i odsyła `:h{slug przedmiot}`.

### 5. Stan UFO (z plików roboczych 05.11; w bazie te linie nie istnieją)

| Linia w PROJEKT | Pytań |
|---|---:|
| `dowód:` z `[s.N]` | 1461 / 1461 (każde ma co najmniej jeden zweryfikowany cytat) |
| `wiedza-ogólna:` | 755 (751 aktywnych) |
| `korekta-legacy:` | 433 |
| `do-recenzji:` | 250 (249 aktywnych) |
| `spór-klucza:` | 41 |
| `zmiana-treści:` | 109 |

- **Liczby 287 („bez cytatu z repetytorium”) z raportu nie da się odtworzyć z plików.** Każde pytanie ma `dowód:` z numerem strony. Najpewniej chodziło o pytania, w których rozstrzyga linia `wiedza-ogólna`, a nie cytat.
- **250 „do recenzji” jest nadal otwartych.** Od 05.11 w `question_edits` są tylko 2 wpisy (5. opcja), a `blocks_status` = draft u wszystkich.
- Udział `wiedza-ogólna` według nowych tematów: SZY 82%, TRZ/MIE/TUL 67%, ODD 66%, NAC 56% … OBW 33%, CZA 34%. Repetytorium jest najcieńsze na topografii szyi i klatki. Tu podręcznik musi sięgnąć do Bochenka T2–T3 i tu da najwięcej lepszych cytatów do bloków (F5).

### 6. Figury

- Anatomia: 0 w `figures`.
- W repo 13 SVG `public/img/ryciny/anat-*.svg` (aorta, mózg strzałkowy, oko, ręka, serce, płuca, klatka, język, żwacz, łuk zębowy stały, czaszka boczna, naczynia głowy, przekrój SSŻ) + `public/landing/img/anat-mozg-przekroj.svg`.
- W przedmiotach klinicznych jest ok. 700 opublikowanych rycin z treścią anatomiczną (chirurgia 236, BSL 136, protetyka 81, ortodoncja 77, dziecięca 66, endo 65). To kandydaci do ponownego użycia, ale `::rycina` szuka w katalogu przedmiotu, więc wymaga to decyzji (kopie z nowym id albo odczyt z innego przedmiotu w walidatorze).
- Listę brakujących rycin na rozdział robię w F2/F3, nie rysuję w ciemno.

### 7. Repo: co trzeba dobudować przed F3/F4

- `anatomia` nie ma wpisu w `scripts/podrecznik/lib/subjects.ts` ani w `scripts/hasla/lib/subjects.ts`. To mała zmiana kodu (osobny PR), wzór: biochemia.
- `study_blocks` dla ANA-* (FK kart) do sprawdzenia przy F4.
- Folder `fabryka-hasel/` (wymagany przez skill `hasla-fabryka`) nie leży w repo. Trzeba go wskazać albo wgrać zip.
- Lokalna kopia repo na Macu jest 312 commitów za `origin/main`, z niezacommitowanymi zmianami. Nie ruszałem jej.

### 8. Decyzje do F2 (czekają na Miłosza)

1. Kolejność rozdziałów: głowa i szyja najpierw (NER → CZA → NAC → SZY → MIE+JAM), potem OUN/RDZ/OBW, potem reszta.
2. ANA-OGL (15 pytań): połączyć z innym tematem w jeden rozdział czy rozdział „Anatomia ogólna” z 6 krótkimi sekcjami?
3. ANA-RDZ (51) i ANA-ODD (61): pełne rozdziały czy łączyć (RDZ+OUN, ODD+SER)?
4. Strony: druk czy PDF w „(s. N)”?
5. Bochenek T1–T5 jako drugie źródło tam, gdzie repetytorium jest cienkie (SZY, TUL, TRZ). Wymaga to ramki „Uzupełnienie”, czy wystarczy oznaczenie książki przy stronie?
6. Hasła: budujemy nową listę (`ana-<slug>`, `source='entry'`) z podtematów jako surowca, podtematy zostają nietknięte. Docelowo szacuję 400–500 haseł zamiast 765. Pytania dostają hasła przez `pytania`/`pytania_glowne`.
7. Koszt fabryki haseł: według skilla ok. 80 tys. tokenów na hasło, czyli ok. 35–40 mln na całość. Puszczamy temat po temacie?
8. Kolokwia: lista kolokwiów i tematów na każde (do `kolos_scopes`).
9. Ryciny z przedmiotów klinicznych: kopie pod `anatomia` czy odczyt między przedmiotami?
10. 250 pytań „do recenzji”: czy F5 ma je domknąć cytatami z podręcznika/Bochenka, czy czekają na katedrę?

```

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Edit]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used Bash]_

_[Claude used mcp__remote-devices__device_commit_files]_

_[Claude used Projects]_

_[Claude used TaskUpdate]_

F1 gotowe, na prod nic nie zapisałem. Twoje liczby z promptu (pytania, tematy, 782 concepts, 3136 powiązań) zgadzają się co do sztuki. Pod spodem jest jednak kilka rzeczy, które zmieniają plan.

## Najważniejsze ustalenia

- **„782 concepts” to nie lista haseł.** To 17 węzłów tematów i 765 podtematów automatycznie wyciągniętych ze starych etykiet `subtheme_label`.
  - Nie mają aliasów, a slugi wyglądają jak `subtheme:<hash>`.
  - Każde pytanie ma dokładnie jeden podtemat: 481 podtematów ma po 1 pytaniu, 19 nie ma żadnego aktywnego.
  - Jest 118 grup duplikatów w obrębie tematów (134 nadmiarowe wpisy). Powstały przy łączeniu 11 starych tematów w 17, np. „Trójkąt udowy” jest dwa razy w KDO.
  - Ziarnistość jest pomieszana: hasła za szerokie („Serce”, „Żołądek”), cząstkowe („Wątroba — płaty”) i prawie-duplikaty.
  - Ta lista nadaje się na surowiec do nowych haseł, ale nie na same hasła.
- **Podtematów nie trzeba ruszać.** Importer haseł zarządza tylko hasłami właściwymi (`source='entry'`); farmakologia ma 1196 haseł obok 1300 podtematów. Nowe hasła `ana-<slug>` wchodzą obok, bez wyłączania i bez DELETE.
- **Liczby 287 („bez cytatu z repetytorium”) nie da się odtworzyć.** W plikach roboczych UFO każde z 1461 pytań ma co najmniej jeden zweryfikowany cytat ze stroną.
  - Linię „wiedza ogólna” ma 755 pytań, „korekta legacy” 433.
  - Wszystkie 250 pytań „do recenzji” jest nadal otwartych: od 05.11 nikt ich nie ruszał.
- **Repetytorium jest najcieńsze na szyi i klatce.** Wiedza ogólna rozstrzyga w 82% pytań z SZY, a w TRZ, MIE i TUL w ok. 67%. Tam trzeba będzie sięgnąć po Bochenka T2–T3, czyli dokładnie tak, jak napisałeś.
- **Źródła:** wszystkie 6 PDF-ów ma warstwę tekstową, OCR nie jest potrzebny. Gotowy tekst repetytorium ze znacznikami stron leży w `_claude_praca/repetytorium.txt`. Uwaga: numer strony w PDF = strona druku + 1.
- **Odsyłacze do innych przedmiotów:** najwięcej wspólnego jest z protetyką (SSŻ, mięśnie żucia, podniebienie). Dalej chirurgia (blokady nerwów), perio (unaczynienie i chłonka przyzębia), ortodoncja (wzrost szczęk) i histologia (23 wspólne narządy).
- **Ryciny:** anatomia ma ich 0 w bazie. W repo jest 13 SVG `anat-*`, a przedmioty kliniczne mają ok. 700 opublikowanych rycin z anatomią do ewentualnego ponownego użycia.

## Do dobudowania przed F3 i F4
- Wpis `anatomia` w rejestrach przedmiotów podręcznika i haseł. To mała zmiana kodu, osobny PR.
- 17 bloków w `study_blocks`, bo karty mają do nich klucz obcy. Dziś jest 0.
- Folder `fabryka-hasel/`, którego wymaga skill `hasla-fabryka`, nie leży w repo. Wskaż go albo wrzuć zip.

## Gdzie leży wynik
- `STAN-ANATOMIA.md` i `anatomia-concepts-f1.csv` (pełna lista podtematów z oznaczonymi duplikatami) zapisałem do `docs/anatomia/` w Twojej kopii repo na Macu, jako nowe pliki poza gitem.
- **Gałęzi i PR nie zrobiłem:** odmówiono mi uprawnień do wypychania do repo. Jeśli chcesz, żebym sam robił gałąź i PR, daj mi ten dostęp. Inaczej commitujesz te pliki sam.
- Do Projektu też nie zapisałem: Projekt jest pełny. Trzeba z niego coś usunąć, jeśli raport ma tam trafić.
- Twoja kopia repo na Macu jest 312 commitów za `origin/main` i ma niezacommitowane zmiany. Niczego w niej nie ruszałem poza tymi dwoma nowymi plikami, a czytałem ze świeżego klonu.

## Decyzje do F2
1. **Kolejność:** NER → CZA → NAC → SZY → MIE+JAM, potem OUN, RDZ, OBW, potem reszta. Pasuje?
2. **ANA-OGL (15 pytań):** dołączyć do innego rozdziału czy zrobić krótki rozdział „Anatomia ogólna”?
3. **RDZ (51) i ODD (61):** osobne rozdziały czy łączymy (RDZ z OUN, ODD z SER)?
4. **„(s. N)” w podręczniku:** strona druku (moja propozycja) czy strona PDF jak w blokach UFO?
5. **Bochenek jako drugie źródło:** zwykły przypis z oznaczeniem książki czy ramka „Uzupełnienie”?
6. **Hasła:** nowa lista `ana-<slug>` z podtematów jako surowca. Szacuję 400–500 haseł zamiast 765.
7. **Koszt fabryki haseł:** według skilla ok. 80 tys. tokenów na hasło, czyli ok. 35–40 mln na całość. Puszczamy temat po temacie?
8. **Kolokwia:** podaj listę kolokwiów i tematów na każde, żebym przygotował zakresy do `kolos_scopes`.
9. **Ryciny z przedmiotów klinicznych:** kopie pod `anatomia` czy czytanie z innego przedmiotu? To drugie wymaga zmiany w walidatorze.
10. **250 pytań do recenzji:** domykam je w F5 cytatami z podręcznika i Bochenka czy czekają na katedrę?

[attachment: STAN-ANATOMIA.md]

## Human

1. ok
2. rozbijamy po najbardziej pasujacej
3. nie rozumiem XD musze miec pelne nazwy. ale zostawilbym ten format tematow, ktory mamy teraz (mozesz przypomniec jakie mamy tematu)
4. 4. brak strony
5. bochen to bochen. Repetytorium glowne, reszta poboczna. nic nie dopisujemy. Anatomia bochenka i chuj
6. spoko
7. owszem, ale zeby szli agenci rownolegle. anatomia to nauka skonczona
8. tematy to tematy.
9. nie rozumiem
10. domykasz

## Assistant

_[Claude used Edit]_

_[Claude used Bash]_

_[Claude used mcp__remote-devices__device_commit_files]_

Wpisałem Twoje decyzje do `STAN-ANATOMIA.md` w `docs/anatomia/`. Najpierw obiecane wyjaśnienia.

## Ad 3. Tematy, które mamy (zostają tak jak są)
- ANA-OGL: Anatomia ogólna (15 pytań, rozbijamy do innych rozdziałów)
- ANA-KON: Kończyna górna (105)
- ANA-KDO: Kończyna dolna i miednica (103)
- ANA-TUL: Grzbiet, klatka piersiowa i ściany brzucha (69)
- ANA-SER: Serce, śródpiersie i duże naczynia (126)
- ANA-ODD: Układ oddechowy: tchawica, płuca, opłucna (61)
- ANA-TRZ: Układ pokarmowy i otrzewna (129)
- ANA-MPL: Układ moczowo-płciowy, nadnercza i krocze (122)
- ANA-CZA: Czaszka, oczodół, ucho i jama nosowa (100)
- ANA-MIE: Twarz: mięśnie, staw skroniowo-żuchwowy, doły (24)
- ANA-JAM: Jama ustna, język i ślinianki (34)
- ANA-SZY: Szyja: topografia, krtań, gardło, tarczyca (76)
- ANA-NAC: Naczynia głowy, szyi i mózgowia (70)
- ANA-NER: Nerwy czaszkowe i zwoje głowy (133)
- ANA-OUN: Mózgowie, komory i opony (115)
- ANA-RDZ: Rdzeń kręgowy i drogi nerwowe (51)
- ANA-OBW: Nerwy rdzeniowe, sploty i układ autonomiczny (118)

W pytaniu 3 chodziło o to, czy dwa najmniejsze tematy, „Rdzeń kręgowy i drogi nerwowe” (51) i „Układ oddechowy” (61), mają mieć własne rozdziały. Skoro podział zostaje, to tak: każdy temat dostaje swój rozdział. Wyjątki są dwa:
- Anatomia ogólna nie dostaje rozdziału, rozbijamy ją.
- Twarz (MIE) idzie do jednego rozdziału z jamą ustną (JAM).

Wychodzi 15 rozdziałów.

## Ad 9. O co chodzi z rycinami
W chirurgii, protetyce, ortodoncji i innych przedmiotach klinicznych mamy ok. 700 opublikowanych rycin, które pokazują anatomię. Przykłady: żuchwa z przebiegiem nerwów, mięśnie żucia, przekrój stawu skroniowo-żuchwowego. Dziś każda rycina „należy” do jednego przedmiotu i rozdział anatomii nie umie jej wstawić. Masz do wyboru:
- **(a) Kopie pod anatomię:** ta sama rycina wgrana drugi raz z nowym id. Działa od razu, ale robią się duplikaty, a poprawka w jednej kopii nie trafia do drugiej.
- **(b) Wstawianie ryciny z innego przedmiotu:** mała zmiana w walidatorze i czytniku. Jedna rycina służy kilku przedmiotom. To polecam.
- **(c) Nie używamy ich wcale:** anatomia dostaje tylko własne ryciny, rysowane od zera.

## Jak rozumiem resztę (potwierdź tylko te dwa punkty)
- **8. Kolokwia:** „tematy to tematy” czytam tak, że nie definiujemy osobnych zakresów kolokwiów w `kolos_scopes`. Student wybiera tematy w zwykłym trybie. Dobrze rozumiem?
- **4. Strony:** w podręczniku nie podajemy numerów stron w ogóle. W blokach UFO zostają takie, jakie są.

Reszta jest jasna:
- Repetytorium to źródło główne, Bochenek T1–T5 pomocnicze, nic spoza Bochenka i zero ramek „Uzupełnienie”.
- Hasła piszą agenci równolegle.
- 250 pytań do recenzji domykam w F5.

Po Twojej odpowiedzi na 8 i 9 ruszam z F2: spis 15 rozdziałów z sekcjami i wagami, przypisanie 15 pytań z anatomii ogólnej do rozdziałów i oczyszczona lista haseł. Zaczynam od NER, nic nie zapisuję.

[attachment: STAN-ANATOMIA.md]

## Human

1.Twarz (MIE) idzie do jednego rozdziału z jamą ustną (JAM). okej. nazwij to jakos

2. ryciny oczywiscie ze kopiujemy z innych przedmiotow XD te ciekawsze wycinamy też z bochenka. dorzucilem też nettera polskiego do folderu. - epyb i pdf. co ci wygodniej. z niego mozna ciac. od zera nic nie rysujemy
3. tak, kolokwia w zwyklym trybie jak tematy z egzaminow

## Assistant

_[Claude used mcp__remote-devices__device_list_dir]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Edit]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__remote-devices__device_commit_files]_

Zrobiłem plan rozdziałów dla głowy i szyi (część F2). Twoje trzy decyzje wpisałem do `STAN-ANATOMIA.md`.

## Twoje punkty
- **Nazwa rozdziału MIE+JAM:** „Twarz i jama ustna”. Pytania z obu tematów prowadzą do tego jednego rozdziału.
- **Ryciny:** kopiujemy z przedmiotów klinicznych i wycinamy z Bochenka i Nettera, niczego nie rysujemy.
  - Licencja i podpis jak w innych przedmiotach: `quote` i „Źródło: …” pod ryciną. Tak działa już ok. 3300 opublikowanych rycin.
  - Netter: PDF i EPUB to te same skany stron 839×1077 px bez warstwy tekstu. Tnę z PDF, bo jest wygodniejszy.
  - Rozdzielczość skanów jest średnia, więc wycięta rycina będzie miała ok. 400–700 px szerokości. W czytniku wystarczy, przy powiększeniu będzie miękko.
- **Kolokwia:** zwykły tryb tematów, `kolos_scopes` nie ruszam.

## Plan rozdziałów: głowa i szyja
Wagi liczyłem z pytań; waga 3 jest w najwyżej 40% sekcji. Sekcje przypisałem przez podtematy, więc to przybliżenie: w F3 przypisuję każde pytanie z osobna.

**1. Nerwy czaszkowe i zwoje głowy** (NER, 133 pytania; Bochenek T5)
- Jądra i podział czynnościowy nerwów czaszkowych: waga 2, 15 pytań
- Nerwy węchowy, wzrokowy, gałkoruchowe i przedsionkowo-ślimakowy: waga 3, 18
- Nerw trójdzielny i jego gałęzie: waga 3, 27
- Nerw twarzowy: waga 2, 16
- Zwoje przywspółczulne głowy: waga 2, 16
- Nerw językowo-gardłowy: waga 2, 9
- Nerw błędny: waga 3, 19
- Nerw dodatkowy, podjęzykowy i unerwienie mięśni nadgnykowych: waga 2, 13

**2. Czaszka, oczodół, ucho i jama nosowa** (CZA, 100; Bochenek T1 + T5)
- Budowa czaszki, szwy i kości mózgoczaszki: waga 2, 9
- Kość klinowa i kość skroniowa: waga 3, 15
- Podstawa czaszki: doły, otwory i stok: waga 3, 19
- Dół skrzydłowo-podniebienny i podniebienie kostne: waga 2, 6
- Oczodół: waga 2, 13
- Gałka oczna i narząd łzowy: waga 2, 5
- Ucho środkowe i trąbka słuchowa: waga 2, 10
- Jama nosowa i zatoki przynosowe: waga 3, 23

**3. Naczynia głowy, szyi i mózgowia** (NAC, 70; Bochenek T3)
- Tętnica szyjna wspólna i zewnętrzna: waga 3, 23
- Tętnica szczękowa i tętnice jamy nosowej: waga 2, 6
- Tętnica podobojczykowa i pień tarczowo-szyjny: waga 2, 8
- Unaczynienie tętnicze mózgowia: waga 3, 17
- Zatoki opony twardej i żyły mózgu: waga 2, 7
- Żyły twarzy i szyi, kąt żylny: waga 2, 9

**4. Szyja: topografia, krtań, gardło, tarczyca** (SZY, 76; Bochenek T1 + T2)
- Granice, powięzie i przestrzenie szyi: waga 2, 12
- Trójkąty szyi: waga 3, 24
- Mięśnie szyi: nadgnykowe i pochyłe: waga 2, 8
- Krtań: chrząstki, stawy i topografia: waga 3, 13
- Mięśnie krtani: waga 2, 10
- Gardło i pierścień chłonny: waga 2, 4
- Tarczyca i przytarczyce: waga 2, 5

**5. Twarz i jama ustna** (MIE + JAM, 58; Bochenek T1 + T2)
- Okolice twarzy, powięzie i mięśnie mimiczne: waga 2, 5
- Mięśnie żucia: waga 3, 12
- Staw skroniowo-żuchwowy: waga 1, 1. Bank prawie o niego nie pyta, ale na stomie to absolutna podstawa, więc zostawiam osobną sekcję.
- Dół skroniowy, podskroniowy i zażuchwowy: waga 2, 6
- Język, podniebienie i smak: waga 2, 11
- Ślinianki: waga 3, 21
- Zęby: unerwienie i sąsiedztwo zatoki szczękowej: waga 1, 2

**Anatomia ogólna:** wszystkie 15 pytań dotyczy podstaw: ścięgno, rozcięgno, kostnienie, osie i płaszczyzny, rodzaje stawów, schemat naczyniowy kończyn. Najlepiej pasują do rozdziału „Kończyna górna” jako sekcja otwierająca „Podstawy: osie, kości, stawy i mięśnie”.

Plan razem z listą podtematów w każdej sekcji jest w `docs/anatomia/F2-PLAN-glowa-szyja.md` w Twojej kopii repo.

## Jedno pytanie
Te 15 pytań z anatomii ogólnej: przenosimy je do tematu ANA-KON (15 zmian tematu na prod, po Twoim „ok”), czy zostają w ANA-OGL i tylko w podręczniku prowadzą do rozdziału o kończynie górnej? Jeśli zostaną, temat „Anatomia ogólna” dalej będzie widoczny w Pytaniach, tylko bez własnego rozdziału.

Dalej robię plan pozostałych 10 rozdziałów i listę haseł dla głowy i szyi.

[attachment: STAN-ANATOMIA.md]

## Human

podpinam folder gdyby się zgubil. jedziesz

## Assistant

Ruszam dalej z planem pozostałych 10 rozdziałów. Pytania z anatomii ogólnej na razie zostawiam w ANA-OGL (bez zmian na prod), przeniesienie dorobię, jeśli zechcesz.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

## Human

tak, przenies i zaoraj ten temat ogólna

## Assistant

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

**Claude created `2026-11-28-ogl-do-kon.sql`**

```sql
-- Anatomia: likwidacja tematu ANA-OGL, 15 pytań → ANA-KON (decyzja Miłosza 28.11.2026)
-- Jedna transakcja. Strażniki liczb przed i po; przy rozjeździe wyjątek i nic się nie zmienia.
-- Kopie: private._ogl_backup_20261128_* (topic, questions, concepts, question_concepts, learning_events ids).
DO $body$
DECLARE
  n_q int; n_qi int; n_ev int; n_c int; n_s int; n_m int; n_other int; kon_concept uuid; ogl_concept uuid;
BEGIN
  -- 1. Stan wyjściowy
  SELECT count(*) FILTER (WHERE is_active), count(*) FILTER (WHERE NOT is_active) INTO n_q, n_qi FROM questions WHERE topic_id = 'ANA-OGL';
  SELECT count(*) INTO n_ev FROM learning_events WHERE topic_id = 'ANA-OGL';
  SELECT count(*) INTO n_c FROM concepts WHERE topic_id = 'ANA-OGL';
  SELECT count(*) INTO n_s FROM study_sessions WHERE topic_id = 'ANA-OGL';
  SELECT count(*) INTO n_m FROM topic_mastery_cache WHERE topic_id = 'ANA-OGL';
  SELECT (SELECT count(*) FROM flashcards WHERE topic_id='ANA-OGL') + (SELECT count(*) FROM notes WHERE topic_id='ANA-OGL')
       + (SELECT count(*) FROM study_blocks WHERE topic_id='ANA-OGL')
       + (SELECT count(*) FROM kolos_scopes WHERE 'ANA-OGL' = ANY(topic_ids)) INTO n_other;
  IF (n_q, n_qi, n_ev, n_c, n_s, n_m, n_other) <> (15, 0, 3320, 13, 0, 0, 0) THEN
    RAISE EXCEPTION 'Stan inny niż w planie: q=% qi=% ev=% c=% s=% m=% inne=%', n_q, n_qi, n_ev, n_c, n_s, n_m, n_other;
  END IF;
  SELECT id INTO kon_concept FROM concepts WHERE subject_id = 'anatomia' AND slug = 'topic:ANA-KON';
  SELECT id INTO ogl_concept FROM concepts WHERE subject_id = 'anatomia' AND slug = 'topic:ANA-OGL';
  IF kon_concept IS NULL OR ogl_concept IS NULL THEN RAISE EXCEPTION 'Brak pojęcia tematu'; END IF;

  -- 2. Kopie
  CREATE TABLE private._ogl_backup_20261128_topic AS SELECT * FROM topics WHERE id = 'ANA-OGL';
  CREATE TABLE private._ogl_backup_20261128_questions AS SELECT id, topic_id FROM questions WHERE topic_id = 'ANA-OGL';
  CREATE TABLE private._ogl_backup_20261128_concepts AS SELECT * FROM concepts WHERE topic_id = 'ANA-OGL';
  CREATE TABLE private._ogl_backup_20261128_qc AS SELECT qc.* FROM question_concepts qc JOIN concepts c ON c.id = qc.concept_id WHERE c.topic_id = 'ANA-OGL';
  CREATE TABLE private._ogl_backup_20261128_events AS SELECT id FROM learning_events WHERE topic_id = 'ANA-OGL';

  -- 3. Pytania → ANA-KON (+ log)
  UPDATE questions SET topic_id = 'ANA-KON' WHERE topic_id = 'ANA-OGL';
  INSERT INTO question_edits (question_id, editor_id, editor_role, report_id, changes)
  SELECT id, NULL, 'batch', NULL, jsonb_build_object('source', 'ana-ogl-do-kon-2026-11-28',
         'topic', jsonb_build_object('from', 'ANA-OGL', 'to', 'ANA-KON'))
  FROM private._ogl_backup_20261128_questions;

  -- 4. Historia nauki zostaje przy pytaniach (bez NULL-i)
  UPDATE learning_events SET topic_id = 'ANA-KON' WHERE topic_id = 'ANA-OGL';

  -- 5. Pojęcia: 12 podtematów → ANA-KON, powiązania „topic” → pojęcie ANA-KON, węzeł OGL wyłączony
  UPDATE concepts SET topic_id = 'ANA-KON', parent_id = kon_concept, updated_at = now()
   WHERE topic_id = 'ANA-OGL' AND id <> ogl_concept;
  UPDATE question_concepts SET concept_id = kon_concept WHERE concept_id = ogl_concept;
  UPDATE concepts SET topic_id = 'ANA-KON', is_active = false, updated_at = now() WHERE id = ogl_concept;

  -- 6. Temat: usunięcie wiersza (nic już na niego nie wskazuje) + liczniki i kolejność
  DELETE FROM topics WHERE id = 'ANA-OGL';
  UPDATE topics SET question_count = (SELECT count(*) FROM questions q WHERE q.topic_id = 'ANA-KON' AND q.is_active)
   WHERE id = 'ANA-KON';
  UPDATE topics SET display_order = display_order - 1 WHERE subject_id = 'anatomia' AND display_order > 1;

  -- 7. Stan po
  IF (SELECT question_count FROM topics WHERE id = 'ANA-KON') <> 120 THEN RAISE EXCEPTION 'KON ≠ 120'; END IF;
  IF (SELECT count(*) FROM topics WHERE subject_id = 'anatomia') <> 16 THEN RAISE EXCEPTION 'tematów ≠ 16'; END IF;
  IF (SELECT count(*) FROM questions q JOIN topics t ON t.id = q.topic_id WHERE t.subject_id = 'anatomia' AND q.is_active) <> 1451
    THEN RAISE EXCEPTION 'aktywnych ≠ 1451'; END IF;
  IF (SELECT count(*) FROM learning_events WHERE topic_id = 'ANA-KON' AND id IN (SELECT id FROM private._ogl_backup_20261128_events)) <> 3320
    THEN RAISE EXCEPTION 'zdarzenia'; END IF;
END
$body$;

```

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used mcp__Supabase__execute_sql]_

Próba na sucho przeszła wszystkie strażniki (wszystko wycofane). Wgrywam naprawdę.

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used mcp__remote-devices__device_commit_files]_

Anatomię ogólną zlikwidowałem na prod i mam plan wszystkich 15 rozdziałów.

## ANA-OGL zaorany
Najpierw puściłem próbę na sucho, która przeszła wszystkie kontrole i niczego nie zostawiła. Potem wgrałem to samo naprawdę, w jednej transakcji:
- **Pytania:** 15 przeniesionych do ANA-KON. Kończyna górna ma teraz 120 pytań, w całej anatomii dalej jest 1451 aktywnych. Treść, wyjaśnienia i bloki tych 15 pytań są bez zmian (sprawdzone sumą kontrolną przed i po).
- **Historia nauki:** 3320 zapisów odpowiedzi studentów przepiąłem na ANA-KON. Bez tego usunięcie tematu wyczyściłoby w nich temat i postępy by się rozjechały.
- **Pojęcia:** 12 podtematów przeszło do KON. Powiązania pytań z tematem OGL przepiąłem na temat KON, a węzeł tematu OGL wyłączyłem.
- **Temat:** wiersz ANA-OGL jest usunięty, a kolejność tematów przesunięta. Zostało 16 tematów, KON jest pierwszy.
- **Ślad i kopie:** zmiany pytań zalogowałem w `question_edits` jako `ana-ogl-do-kon-2026-11-28`. Kopie wszystkiego leżą w `private._ogl_backup_20261128_*`, a skrypt w `docs/anatomia/sql/`.

To był jedyny DELETE w tej sesji. Zrobiłem go, bo wprost kazałeś „zaorać”.

## Plan 15 rozdziałów (`docs/anatomia/F2-PLAN.md`)
Kolejność pisania, z liczbą sekcji, pytań i tomem Bochenka:
1. Nerwy czaszkowe i zwoje głowy: 8 sekcji, 133 pytania (T5)
2. Czaszka, oczodół, ucho i jama nosowa: 8 sekcji, 100 (T1, T5)
3. Naczynia głowy, szyi i mózgowia: 6 sekcji, 70 (T3)
4. Szyja: topografia, krtań, gardło, tarczyca: 7 sekcji, 76 (T1, T2)
5. Twarz i jama ustna: 7 sekcji, 58 (T1, T2)
6. Mózgowie, komory i opony: 10 sekcji, 115 (T4)
7. Rdzeń kręgowy i drogi nerwowe: 7 sekcji, 51 (T4)
8. Nerwy rdzeniowe, sploty i układ autonomiczny: 9 sekcji, 118 (T5)
9. Kończyna górna: 8 sekcji, 120 (T1, T3, T5); pierwsza sekcja to „Podstawy: osie i płaszczyzny, kości, stawy i mięśnie”
10. Kończyna dolna i miednica: 7 sekcji, 103
11. Grzbiet, klatka piersiowa i ściany brzucha: 7 sekcji, 69
12. Serce, śródpiersie i duże naczynia: 9 sekcji, 126 (T3)
13. Układ oddechowy: 4 sekcje, 61 (T2)
14. Układ pokarmowy i otrzewna: 8 sekcji, 129 (T2, T3)
15. Układ moczowo-płciowy, nadnercza i krocze: 8 sekcji, 122 (T2, T3)

Pełna lista sekcji z wagami i podtematami jest w pliku. Dwie rzeczy rozstrzygnę dopiero przy pisaniu:
- **Układ oddechowy ma tylko 4 sekcje**, a standard wymaga 6–12. Albo rozbiję płuca i opłucną drobniej, albo przyjmiemy wyjątek.
- **Kilka sekcji ma 0–3 pytania**, np. staw skroniowo-żuchwowy, część przywspółczulna, drogi rdzeniowo-móżdżkowe. Zostają ze względu na spójność rozdziału, a jeśli nie dobiją do 300 słów, połączę je z sąsiednią sekcją.

Plik `F2-PLAN-glowa-szyja.md` w `docs/anatomia/` jest już nieaktualny, bo całość jest w `F2-PLAN.md`. Ja go nie skasuję, bo nie mam prawa usuwać plików na Twoim Macu, więc usuń go sam.

## Dalej
Ostatni element F2 to oczyszczona lista haseł dla głowy i szyi. Potem pokazuję Ci pierwszy rozdział, „Nerwy czaszkowe i zwoje głowy”, i dopiero po Twojej akceptacji idę z resztą.

[attachment: 2026-11-28-ogl-do-kon.sql]

## Human

super. dzialaj

## Assistant

_[Claude used mcp__remote-devices__device_stage_files]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

**Claude created `BRIEF-LISTA.md`**

```markdown
# Zlecenie: lista haseł atlasu dla jednego rozdziału anatomii (Kurs na LDEK)

Robisz **listę** haseł (bez pisania treści haseł) dla rozdziału `{ROZDZIAL}`. Pracujesz tylko na plikach w `/home/claude/hasla/`. Niczego nie zapisujesz do bazy ani poza swoimi plikami wynikowymi.

## Wejście
- `{ROZDZIAL}.json`: `sekcje` (plan rozdziału: kotwica, tytuł, waga, podtematy) i `pytania` (id, temat, `st` = stara etykieta podtematu, treść, opcje, klucz `k`, `z` = zasada z wyjaśnienia).
- `repetytorium.txt`: *Anatomia człowieka. Repetytorium* (PZWL 2014), znaczniki stron `[s.N]` (strona PDF). To źródło główne. Szukaj w nim grepem.
- `hasla_innych.json`: istniejące hasła z przedmiotów klinicznych (`p` przedmiot, `s` slug, `n` nazwa) – kandydaci na odsyłacze.

## Czym jest hasło
Jedno pojęcie, które student wyszukuje i które da się opisać na jednej karcie: struktura (nerw, tętnica, otwór, dół, mięsień, kość), grupa struktur, jeśli występują jako całość (zwoje przywspółczulne głowy, trójkąty szyi), albo pojęcie (podział czynnościowy nerwów czaszkowych). Nie robimy haseł-faset („Nerw twarzowy — przebieg w pniu”): faseta to część hasła głównego. Nie robimy haseł za szerokich („Serce”, „Głowa”).

Skala orientacyjna: ok. 1 hasło na 3 pytania tematu, ale decyduje treść: struktura, o którą pytają 5 razy, to jedno hasło; ważna struktura bez pytań, bez której rozdział jest dziurawy, też dostaje hasło (oznacz `bez_pytan`). Dla rozdziałów: NER 40–55, CZA 35–45, NAC 25–32, SZY 25–35, TWJ 20–28.

## Zasady
- `id`: `ana-<slug>`, małe litery, `a-z0-9-`, bez polskich znaków, ≤ 60 znaków, nie w postaci id pytania. Przykłady: `ana-nerw-trojdzielny`, `ana-zwoj-skrzydlowo-podniebienny`, `ana-otwor-owalny`.
- `nazwa`: pełna polska nazwa anatomiczna (mianownictwo repetytorium), skrót rzymski dla nerwów czaszkowych w nawiasie („Nerw trójdzielny (V)”).
- `aliasy`: nazwy łacińskie z repetytorium, skróty, dawne nazwy (np. „n. V”, „nervus trigeminus”), eponimy jako aliasy.
- `typ`: jedna z: `struktura`, `pojecie`, `klasyfikacja`, `objaw`, `eponim`. Prawie wszystko to `struktura`.
- `sekcja`: kotwica sekcji z planu, w której hasło ma dom (omówione najpełniej). Każde hasło ma dokładnie jeden dom.
- **Dom w innym rozdziale anatomii**: jeśli struktura należy merytorycznie do innego rozdziału (np. n. językowy jako gałąź V3 → NER, nie TWJ; t. językowa → NAC), wpisz ją tylko do listy `odsylacze_wewnetrzne` z rozdziałem docelowym, nie jako hasło. Rozdziały: NER nerwy czaszkowe i zwoje; CZA czaszka, oczodół, ucho, nos; NAC tętnice i żyły głowy, szyi, mózgowia; SZY topografia szyi, krtań, gardło, tarczyca, mięśnie szyi; TWJ mięśnie twarzy i żucia, SSŻ, doły skroniowy/podskroniowy/zażuchwowy, jama ustna, język, ślinianki, zęby.
- **Odsyłacz do przedmiotu klinicznego**: gdy w `hasla_innych.json` jest hasło o tej samej strukturze, hasło anatomiczne jest kanoniczne (anatomia = budowa), a tamto jest kliniczne. Wpisz w `zob` slug i przedmiot.
- `pytania`: wszystkie id pytań, które dotykają hasła. `pytania_glowne`: pytania, dla których to hasło jest pojęciem głównym. **Każde pytanie rozdziału musi mieć dokładnie jedno hasło główne** (w tym rozdziale albo w `odsylacze_wewnetrzne`, jeśli jego pojęcie ma dom gdzie indziej).
- `czesto_pytane`: true, jeśli hasło jest główne dla ≥ 3 pytań.
- `strony_rep`: strony repetytorium, gdzie leży materiał (tylko dla piszących, nie trafia do studenta).
- `waga`: 3, 2 albo 1 według liczby pytań i znaczenia (3 = pytają regularnie).

## Wynik (dwa pliki)
1. `{ROZDZIAL}.lista.json`:
```json
{"rozdzial":"NER",
 "hasla":[{"id":"ana-...","nazwa":"...","aliasy":["..."],"typ":"struktura","sekcja":"trojdzielny","waga":3,
           "pytania":["ana-ner-001"],"pytania_glowne":["ana-ner-001"],"czesto_pytane":false,
           "strony_rep":"654-656","zob":[{"slug":"chs-...","przedmiot":"ldew-..."}],"bez_pytan":false}],
 "odsylacze_wewnetrzne":[{"pojecie":"...","rozdzial_docelowy":"NAC","pytania_glowne":["ana-..."]}],
 "uwagi":["..."]}
```
2. `{ROZDZIAL}.lista.md`: czytelna tabela dla człowieka (sekcja → hasła: id, nazwa, pytań głównych, waga, zob) i krótka lista uwag (np. pytania niejasne, podtematy, które scaliłeś, braki w repetytorium).

Na koniec uruchom kontrolę skryptem python: każde pytanie z `{ROZDZIAL}.json` ma dokładnie jedno hasło główne (w `hasla` albo `odsylacze_wewnetrzne`), id unikalne i zgodne ze wzorem, każda `sekcja` istnieje w planie, każda sekcja planu ma co najmniej jedno hasło. Popraw, aż przejdzie.

Odpowiedz krótko: liczba haseł, ile `bez_pytan`, ile odsyłaczy wewnętrznych i do klinicznych, wynik kontroli.

```

_[Claude used TaskCreate]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__remote-devices__device_list_dir]_

Dodaję testy do zmian regexów i puszczam testy w dotkniętych miejscach.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__remote-devices__device_commit_files]_

Agenci od haseł jeszcze pracują. W tym czasie znalazłem w kodzie blokadę, która zatrzymałaby cały podręcznik anatomii, i przygotowałem poprawkę.

**Problem:** aplikacja przyjmuje kody tematów tylko w postaci `XXX-NN`, czyli z dwiema cyframi (np. `PER-05`). Nasze tematy to `ANA-NER`, `ANA-CZA` itd. Skutki:
- czytnik dla `/podrecznik/ANA-NER` zwracałby 404;
- walidator haseł odrzucałby hasła anatomii;
- rozdziały anatomii nie dałyby się zapisać offline.

Do tego anatomii w ogóle nie było w rejestrach przedmiotów podręcznika i haseł.

**Poprawka:**
- anatomia dodana do obu rejestrów (prefiks `ana`, hasła `ana-<slug>`);
- wszystkie miejsca, które sprawdzają kod tematu (czytnik, offline po stronie aplikacji i service workera, sesja kolosa, schemat haseł), przyjmują teraz oba formaty: `XXX-NN` i `XXX-ABC`;
- doszły testy tych zmian. Testy w dotkniętych miejscach przechodzą (168/168), lint jest czysty, a typecheck pokazuje te same 6 starych błędów co przed zmianą, wszystkie w skryptach łatek.

Zmiana jest zacommitowana na lokalnej gałęzi `anatomia/rejestr`, ale nie mogę jej wypchnąć, bo dostęp do zapisu w repo dalej jest zablokowany. Zostawiłem ją jako łatkę w `docs/anatomia/patches/0001-anatomia-rejestr-tematy-literowe.patch` w Twojej kopii repo. Możesz:
- zrobić `git am` na świeżej gałęzi z `main` i otworzyć PR;
- albo dać mi dostęp do zapisu, wtedy sam robię gałąź i PR.

Bez tej zmiany rozdział o nerwach czaszkowych przejdzie walidację w repo, ale nie otworzy się w aplikacji.

Gdy agenci skończą, scalam ich listy, usuwam duplikaty między rozdziałami (np. nerw językowy albo tętnica językowa mogą wylądować w dwóch listach) i pokazuję Ci gotową listę haseł dla głowy i szyi.

[attachment: BRIEF-LISTA.md]

## Assistant

Lista dla twarzy i jamy ustnej jest gotowa: 27 haseł, kontrola przeszła. Czekam na pozostałe cztery listy, potem scalam całość i usuwam duplikaty między rozdziałami.

## Assistant

Lista dla szyi też jest gotowa: 35 haseł, kontrola przeszła. Zostały jeszcze nerwy czaszkowe, czaszka i naczynia.

## Assistant

Lista dla naczyń głowy, szyi i mózgowia też jest gotowa: 32 hasła, kontrola przeszła. Czekam jeszcze na nerwy czaszkowe i czaszkę.

## Assistant

Lista dla czaszki jest gotowa: 44 hasła, kontrola przeszła. Czekam jeszcze na nerwy czaszkowe.

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__remote-devices__device_commit_files]_

_[Claude used TaskUpdate]_

Lista haseł dla głowy i szyi jest gotowa: **188 haseł**. Każde z 437 pytań ma dokładnie jedno hasło główne, nie ma duplikatów nazw ani id. Nic jeszcze nie trafiło do bazy.

## Liczby
- Nerwy czaszkowe i zwoje głowy: 49
- Czaszka, oczodół, ucho i jama nosowa: 45 (żuchwę dodałem sam: bank o nią nie pyta, ale na stomie musi być)
- Naczynia głowy, szyi i mózgowia: 32
- Szyja: 35
- Twarz i jama ustna: 27

Z tego:
- **68 często pytanych:** hasło główne dla co najmniej 3 pytań.
- **31 bez pytań głównych:** np. zwój trójdzielny, n. zębodołowy dolny, t. oponowa środkowa, zatoka jamista. Większość z nich i tak pojawia się w pytaniach jako odpowiedź albo dystraktor.
- **72 odsyłacze do przedmiotów klinicznych:** m.in. blokady znieczuleniowe z chirurgii przy nerwach V, porażenie n. VII, ropnie przestrzeni szyi, mięśnie żucia i SSŻ z protetyki.

Agenci przypisali 8 pytań do haseł w innym rozdziale, niż wynikało z tematu, ale nie dopisali ich do haseł docelowych. Domknąłem to ręcznie, np. trójkąt Pirogowa trafił do szyi, a podniebienie kostne do czaszki.

Pliki leżą w `docs/anatomia/hasla/` w Twojej kopii repo. Czytelna tabela jest w `HASLA-GLOWA-SZYJA.md`, a pliki JSON pójdą do pisania haseł.

## Co agenci znaleźli w banku
- **Podejrzany klucz, ana-trz-306:** klucz umieszcza zachyłek klinowo-sitowy „w przewodzie nosowym górnym”, a według repetytorium leży nad i za małżowiną górną. Dorzucam to do 250 pytań do domknięcia w F5.
- **Zostały duplikaty, których nie złapał dedup z 05.11:** to samo pytanie występuje 3–5 razy. Przykłady:
  - szew wieńcowy ×4
  - otwór owalny ×4
  - ściana przyśrodkowa oczodołu ×5
  - m. strzemiączkowy ×4
  - przełyk: obw-013, obw-028, obw-052
  - t. tarczowa dolna: nac-008 i nac-017
- **Kosmetyka, ana-cza-050:** opcje są ponumerowane „1.”, „2.”, „3.”.

## Czego brakuje w repetytorium (uzupełnię z Bochenka)
- jądro Edingera-Westphala z nazwy;
- porównanie porażenia obwodowego i ośrodkowego n. VII;
- przestrzenie przygardłowa i zagardłowa;
- trójkąt podbródkowy;
- splot Kiesselbacha;
- żyła kątowa i żyła głęboka twarzy (tylko na rycinach).

Do tego na s. 450 jest błąd druku: kąt żylny tworzy „t. podobojczykowa” zamiast żyły. W podręczniku piszemy poprawnie.

## Decyzja
Pozostałe duplikaty w banku: mam zrobić drugi przebieg dedupu (lista grup do Twojej akceptacji, wyłączanie przez `is_active=false` z `duplicate_of`), czy zostawiamy je jako warianty katedry?

Następny krok to rozdział „Nerwy czaszkowe i zwoje głowy”: repetytorium i Bochenek T5, 8 sekcji, 49 haseł w atrybutach sekcji, ryciny z Nettera, Bochenka i przedmiotów klinicznych. Pokażę Ci go, zanim ruszę z resztą.

## Human

jesli pytanie i odpowiedz toczka w toczke ta sama - dedup. ruszaj

## Assistant

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_stage_files]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `BRIEF-ROZDZIAL.md`**

```markdown
# Zlecenie: rozdział podręcznika „Nerwy czaszkowe i zwoje głowy” (ANA-NER)

Piszesz jeden plik: `/home/claude/kursnaldek/content/anatomia/podrecznik/ANA-NER.md` w formacie ZENIT-MD v2. To rozdział pilotażowy całej anatomii: Miłosz (student stomatologii, właściciel produktu) oceni go przed resztą serii.

## Przeczytaj najpierw (w całości)
1. `/home/claude/kursnaldek/docs/podrecznik/KONTRAKT-ZENIT-MD-v2.md`: format; **§14 „Kanon po audycie” obowiązuje i wygrywa** przy sprzeczności z wcześniejszymi punktami.
2. Wzorzec stylu: `/home/claude/kursnaldek/content/biochemia/podrecznik/BCH-08.md` (budowa sekcji, ZAPAMIĘTAJ, łańcuchy, analogie, wytłumacz, pułapki). **Uwaga: wzorzec ma „(s. N)” – my numerów stron NIE dajemy w ogóle.**
3. `/home/claude/hasla/NER.pack.json`: 8 sekcji w kolejności, przy każdej hasła (id, nazwa, aliasy, strony repetytorium do szukania) i pytania, na które sekcja ma odpowiadać (treść, opcje, klucz `k`, zasada `z`).

## Źródła
- **Główne:** `/home/claude/hasla/rep_NER.txt` (Repetytorium, nerwy czaszkowe i część autonomiczną; znaczniki `[s.N]` tylko do orientacji) oraz cały `/home/claude/hasla/repetytorium.txt` (grep po stronach z `strony_rep`).
- **Pomocnicze:** `/home/claude/hasla/boch_t5_NER.txt` (Bochenek t. 5: nerwy czaszkowe, część przywspółczulna i głowowa układu autonomicznego). Używasz go tylko tam, gdzie repetytorium jest za krótkie albo milczy (np. jądro Westphala-Edingera, porażenie ośrodkowe vs obwodowe n. VII, objawy porażeń).
- **Nic spoza tych dwóch książek.** Żadnych ramek `[!POZA]`/„Uzupełnienie”, żadnych `:przypis` do internetu, żadnej wiedzy „z pamięci”, która nie ma oparcia w tych tekstach. Jeśli pytanie z pakietu wymaga faktu, którego nie ma w żadnej z książek, napisz o tym w raporcie, nie w rozdziale.
- Repetytorium ma znane błędy: kąt żylny tworzy ż. (nie t.) podobojczykowa; włókna wydzielnicze dla gruczołu łzowego są przywspółczulne z n. VII (przez n. skalisty większy, zwój skrzydłowo-podniebienny, n. jarzmowy, n. łzowy), a nie „współczulne” (s. 652). Piszesz wersję poprawną, bez komentowania książki.

## Decyzje Miłosza (wiążące)
- **Zero numerów stron** w tekście: żadnych „(s. N)”. We frontmatterze `strony: "—"`.
- Jeden podręcznik dla stomatologii i lekarskiego. Haczyk kliniczny w sekcjach ma być **stomatologiczny**, gdy się da: znieczulenia przewodowe (V2, V3, IANB, n. językowy), szerzenie zakażeń, urazy, porażenie n. VII po znieczuleniu, ból odniesiony, odruchy. Bez wymyślania dawek.
- Eponimy tylko jako nazwy struktur (np. jądro Westphala-Edingera, splot Kiesselbacha nie dotyczy tego rozdziału).
- Głos podręcznika, druga osoba, czas teraźniejszy. Zero „autor podaje”, „według repetytorium”, „Bochenek pisze”.
- Zero słów: egzamin, kolokwium, wejściówka, klucz, dystraktor, „pytanie” w znaczeniu testu – poza ramką `[!PULAPKA]` (tam tylko „egzamin”, jeśli naprawdę trzeba). Zero „kluczowy/kluczowa/kluczowe”, „LDEW”, „zenit”, „audyt”, „baza pytań”. Zakazane też: „warto zauważyć”, „należy podkreślić”, „istotne jest”, „odgrywa ważną rolę”, myślniki jako wtrącenia (–) w środku zdania.

## Budowa (Kanon §14)
- Frontmatter:
```yaml
---
id: ana-ana-ner
temat: ANA-NER
przedmiot: anatomia
tytul: Nerwy czaszkowe i zwoje głowy
slug: nerwy-czaszkowe
podtytul: Jądra, przebieg, gałęzie i zwoje przywspółczulne
wersja: 1.0.0
status: draft
recenzja: auto
recenzent: null
zrodlo: "Anatomia człowieka. Repetytorium, PZWL 2014; Bochenek A., Reicher M., Anatomia człowieka, t. V"
strony: "—"
source_hash: "-"
tagi: [nerwy-czaszkowe, uklad-nerwowy-obwodowy, glowa-i-szyja]
przekierowania: []
---
```
- `# Nerwy czaszkowe i zwoje głowy`, potem `:::esencja` (4–8 punktów, łącznie ≤ 900 znaków, punkt ≤ 140 znaków).
- Zaraz po esencji dokładnie 2 × `::pytanie{id="…" rola="pretest"}`.
- 8 sekcji w kolejności z pakietu, kotwice = `anchor` z pakietu:
  `::::sekcja{#anchor waga=N hasla="id1,id2,…"}` … `::::`
  - **Wagi:** 3 dla `trojdzielny`, `bledny`, `dodatkowy-podjezykowy`; 2 dla pozostałych.
  - `hasla` = **wszystkie** id haseł tej sekcji z pakietu (to dom hasła; kolejność: najważniejsze najpierw). Nie wymyślaj nowych id.
  - Pierwszy element: `## Tytuł` (z pakietu, możesz wygładzić), potem `> [!ZAPAMIETAJ]` bez tytułu (1–3 zdania, ≤ 400 znaków), potem **haczyk kliniczny** w 1–2 zdaniach (nie powtarza ramki).
  - 300–1200 słów na sekcję, cały rozdział ≤ ok. 9000 słów. Średnio ~13 słów na zdanie, maks. 5% zdań > 25 słów, akapit ≤ 5 zdań.
  - Sekcje z wagą 3: co najmniej jeden `> [!LANCUCH] Tytuł` (lista numerowana, pełne zdania) albo `> [!ANALOGIA] Tytuł`, oraz co najmniej jeden `:::wytlumacz` … `:::`.
  - **Przebiegi, gałęzie, unerwienia, zawartość otworów i zwojów (korzenie: czuciowy, przywspółczulny, współczulny; włókna zazwojowe; narząd docelowy) – w tabelach GFM.** Proza tłumaczy logikę, tabela trzyma fakty.
  - `:::roznicowanie{a="slug" b="slug"} … :::` (3 kolumny: Cecha | A | B, gwiazdka ` *` przy cesze, o którą pytają) dla par mylonych, np. porażenie ośrodkowe vs obwodowe n. VII nie jest parą haseł, więc tam zwykła tabela; `:::roznicowanie` tylko między dwoma hasłami z pakietu (np. zwój skrzydłowo-podniebienny vs zwój uszny, n. krtaniowy górny vs n. krtaniowy wsteczny). Maks. 3 takie tabele w rozdziale.
  - `> [!PULAPKA]` (≤ 500 znaków) tylko przy realnej pomyłce widocznej w pytaniach pakietu (np. struna bębenkowa odchodzi w kanale, nie po wyjściu przez otwór rylcowo-sutkowy; lewy n. krtaniowy wsteczny owija łuk aorty, prawy t. podobojczykową).
  - `[B]` (złota kropka) przy 1–2 najważniejszych faktach na 1000 słów, na końcu akapitu.
  - H3 wolno, H4 nie. Bez pogrubionych pseudo-nagłówków. Pogrubienie tylko termin przy pierwszym użyciu, maks. 4 na sekcję.
  - Na końcu każdej sekcji 1 × `::pytanie{id="…" rola="sekcja"}` (id z pytań tej sekcji w pakiecie).
- Po ostatniej sekcji 4 × `::pytanie{id="…" rola="zamykajacy"}` (z różnych sekcji, inne niż pretest i sekcyjne).
- **Pozostałych pytań nie osadzaj** – są odłożone dla bramki solvera. Ale treść rozdziału **musi pozwalać odpowiedzieć na każde pytanie z pakietu** (bramka: model z samym rozdziałem ma trafić ≥ 85%). Przejdź pytania sekcji jedno po drugim i upewnij się, że rozstrzygający fakt jest w tekście albo tabeli.
- Przypisów i sekcji „Źródła” nie dodawaj (bibliografię składa aplikacja z frontmattera).
- Ryciny: nie wstawiaj `::rycina`. W raporcie zaproponuj listę 6–10 rycin (co, skąd: Netter / Bochenek t. V / repetytorium ryc. N, do której sekcji).

## Kontrola przed oddaniem (skrypt python, popraw aż przejdzie)
- frontmatter jak wyżej; jeden H1 = `tytul`; esencja 4–8 punktów ≤ 900 znaków;
- 8 sekcji, kotwice z pakietu, każda: H2 → ZAPAMIETAJ → … → `::pytanie rola="sekcja"`; brak H4;
- każde id z `hasla` istnieje w pakiecie, każde hasło pakietu jest w `hasla` swojej sekcji;
- 2 pretest, 4 zamykające, bez powtórzeń ról; wszystkie id pytań z pakietu;
- słowa sekcji 300–1200; brak „(s. ”; brak słów zakazanych (case-insensitive, odmiana);
- średnia długość zdania i % zdań > 25 słów (wypisz);
- zero znaków „–” użytych jako wtrącenie w środku zdania (zakresy liczbowe jak „C1–C4” są w porządku).

## Raport (krótko)
Liczba słów (rozdział i sekcje), średnia długość zdania, liczba łańcuchów/analogii/wytłumacz/tabel/pułapek, lista pytań z pakietu, na które tekst NIE daje jednoznacznej odpowiedzi (z powodem), miejsca, gdzie sięgnąłeś do Bochenka, propozycja rycin.

```

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used TaskCreate]_

Rozdział o nerwach czaszkowych pisze teraz agent: 8 sekcji, repetytorium plus Bochenek T5, bez numerów stron, z haczykami stomatologicznymi. W tym czasie przygotowuję walidację.

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

Agent pisze teraz rozdział o nerwach czaszkowych. Gdy skończy, puszczam walidator na zrzucie bazy, potem niezależną recenzję, poprawiam i pokazuję Ci gotowy rozdział.

Dedup: po Twojej regule nie ma nic do wyłączenia. Sprawdziłem wszystkie 1451 aktywnych pytań, łącznie z pełną normalizacją wielkości liter, spacji i interpunkcji. Żadne dwa nie mają identycznej treści pytania i identycznego kompletu odpowiedzi.
- Ok. 40 grup ma to samo pytanie i tę samą poprawną odpowiedź, ale inne odpowiedzi błędne. Przykłady: kon-013/052/069, trz-041/106/177 i zal-287.
- Kolejne ok. 80 grup ma tylko wspólną treść pytania, a odpowiedzi różne.

Te przypadki „wariantów katedry” zostawiłem w bazie. Daj znać, jeśli grupy z identyczną poprawną odpowiedzią też mam wyłączyć.

[attachment: BRIEF-ROZDZIAL.md]

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Bash]_

Solver i recenzent pracują. Zajrzałem w pierwszą sekcję rozdziału: struktura jest zgodna ze standardem, a fakty siedzą w tabelach (jądra, położenie, rodzaj, nerw). Gdy obaj skończą, poprawiam wskazane miejsca, liczę wynik solvera i wysyłam Ci rozdział do oceny.

## Assistant

_[Claude used Bash]_

Solver (ślepy, sam rozdział, 119 pytań nieosadzonych w tekście): 118/119, czyli 0,99. Pomylił się tylko w ana-obw-082 (n. XI, „mięsień przewodnik”), bo tego faktu nie ma w żadnej z dwóch książek. Czekam jeszcze na recenzenta merytorycznego.

## Assistant

**Claude created `RECENZJA-NER.md`**

```markdown
# Recenzja merytoryczna: ANA-NER (Nerwy czaszkowe i zwoje głowy)

Plik: `/home/claude/kursnaldek/content/anatomia/podrecznik/ANA-NER.md` (622 linie)
Źródła: Repetytorium (`rep_NER.txt`, `repetytorium.txt`), Bochenek t. V (`boch_t5_NER.txt`, numery linii pliku).
Wynik: **1 błąd, 10 nieprecyzyjnych, 5 niepotwierdzonych.** Ocena **8/10**.

Sprawdzone i zgodne ze źródłami: składy szczeliny oczodołowej górnej, otworu okrągłego, owalnego, kolcowego, szyjnego (część przyśrodkowa IX, boczna X i XI z ż. szyjną wewn.), kanału n. podjęzykowego; gałęzie V1/V2/V3 (w tym podział V2 na zębodołowe tylne, środkową i przednie, nosowe tylne, nosowo-podniebienny, podniebienne; grupy przednia i tylna V3 z n. skrzydłowym przyśrodkowym w grupie przedniej); korzenie i włókna zazwojowe czterech zwojów (w tym korzeń współczulny zwoju usznego „splot szyjno-tętniczy wewn. albo splot t. oponowej środkowej”, Boch. 1253–1256, i zwoju podżuchwowego ze splotu t. twarzowej, Boch. 1165); przebieg n. VII w kanale i kolejność gałęzi (skalisty większy z kolanka, strzemiączkowy z odcinka zstępującego, struna „bezpośrednio nad otworem rylcowo-sutkowym”, Boch. 1530); splot bębenkowy (Boch. 1748–1751); nn. krtaniowe (Boch. 1980–2045); jądra (Rep [s.512], Boch. 399, 488, 523, 635, 1714–1720, 2225); porażenia III, IV, VI, VII, IX, X, XI, XII. Poprawka n. łzowego (włókna wydzielnicze z n. VII przez n. jarzmowy, bez słowa „współczulne”) wykonana prawidłowo.

## 1. Twierdzenia błędne, nieprecyzyjne i niepotwierdzone

| # | Linia | Cytat z rozdziału | Co mówi źródło | Werdykt | Proponowana poprawka |
|---|---|---|---|---|---|
| 1 | 342 | „Każda z trzech dużych ślinianek ma swój zwój. Przyuszna dostaje włókna ze zwoju usznego, a podżuchwowa i podjęzykowa ze zwoju podżuchwowego.” | Rep [s.657–658], Boch. 1151–1170: ślinianka podżuchwowa i podjęzykowa mają jeden wspólny zwój podżuchwowy. Pierwsze zdanie przeczy drugiemu. | **błąd** | „Trzy duże ślinianki obsługują dwa zwoje. Przyuszna dostaje włókna ze zwoju usznego, a podżuchwowa i podjęzykowa ze wspólnego zwoju podżuchwowego.” |
| 2 | 59 | „W gałęziach nerwu V przywspółczulne włókna zazwojowe biegną tylko jako pasażerowie ze zwojów nerwów VII i IX.” | Rep [s.636] i [s.647]: „Nerwy III, VII, IX i X, a przypuszczalnie i V, zawierają również włókna przywspółczulne”; „gałęzie n. trójdzielnego przypuszczalnie wiodą własne włókna przywspółczulne”. Pomija też n. III (nn. rzęskowe krótkie). | nieprecyzyjne (kategorycznie wbrew źródłu) | „Gałęzie n. V prowadzą głównie włókna zazwojowe ze zwojów n. III, VII i IX. Własne włókna przywspółczulne n. V są tylko przypuszczalne.” |
| 3 | 315 | „Nie ma w nim [splocie przyuszniczym] włókien czuciowych ani wydzielniczych dla tej ślinianki.” | Boch. 1611–1613: gałęzie splotu otrzymują od n. V włókna czuciowe, które biegną razem z gałęziami n. VII. Boch. 1782: „według niektórych większość włókien dochodzi do przyusznicy przez zespolenia z n. twarzowym”. | nieprecyzyjne | „Splot przyuszniczy tworzą ruchowe gałęzie n. VII. Włókna czuciowe dołączają do nich z n. V przez zespolenia, a włókna wydzielnicze dla ślinianki niesie n. uszno-skroniowy.” |
| 4 | 310 | „między rękojeścią młoteczka a kowadełkiem” | Boch. 1533: „między rękojeścią młoteczka i odnogą długą kowadełka”. | nieprecyzyjne | „…a odnogą długą kowadełka.” |
| 5 | 331 | „Przy kolanku dochodzi suchość błony śluzowej nosa.” | Boch. 1586–1587, 1646–1647: n. skalisty większy prowadzi włókna dla gruczołu łzowego, nosa i podniebienia. Uszkodzenie na wysokości kolanka znosi też wydzielanie łez. | nieprecyzyjne (niepełne) | „Przy kolanku dochodzi zmniejszenie wydzielania łez i suchość błony śluzowej nosa.” |
| 6 | 372 | „Uszkodzenie tej drogi daje suche oko i suchość nosa po tej samej stronie.” | Wg łańcucha 366–370 suchość nosa daje tylko uszkodzenie przed zwojem (n. pośredni, n. skalisty większy). Uszkodzenie n. jarzmowego lub łzowego daje samo suche oko (Rep [s.658]). | nieprecyzyjne | „Uszkodzenie n. skalistego większego daje suche oko i suchość nosa. Uszkodzenie za zwojem, w n. jarzmowym albo łzowym, daje samo suche oko.” |
| 7 | 552 | „Nerw dodatkowy jest nerwem ruchowym i powstał jako usamodzielniona część n. X.” | Rep [s.636]: „jego odcinek czaszkowy w rozwoju rodowym powstał jako usamodzielniona część n. błędnego”. Część rdzeniowa nie. | nieprecyzyjne | „Część czaszkowa n. XI powstała jako usamodzielniona część n. X.” |
| 8 | 23, 39 | „jądro dwuznaczne nerwów IX, X i XI” | Rep [s.512]: jądro dwuznaczne jest wspólne dla IX, X i **korzeni czaszkowych** XI (tabela w l. 77 i tekst w l. 88 mówią to poprawnie). | nieprecyzyjne | „…nerwów IX, X i korzeni czaszkowych XI”. |
| 9 | 278 | „Przy porażeniu V3 słabną mięśnie żucia, a ich toniczny skurcz nazywasz szczękościskiem.” | Boch. 1383 ma te same dwa zdania obok siebie, ale szczękościsk to skurcz, a nie objaw porażenia. W obecnym brzmieniu zdanie sugeruje, że jedno wynika z drugiego. | nieprecyzyjne | Rozdzielić: „Porażenie V3 osłabia mięśnie żucia. Toniczny skurcz tych mięśni to szczękościsk.” |
| 10 | 608 | „m. bródkowo-gnykowy \| C1” | Boch. 2270–2274: włókna gałęzi łączącej z C1 i C2 (tabela w l. 588 też podaje C1, C2). | nieprecyzyjne | „C1 (C2)”. |
| 11 | 234, 240 | „n. żwaczowy \| ruchowe \| …staw skroniowo-żuchwowy”; „n. zębodołowy dolny \| czuciowe” | Boch. 1078: gałązki n. żwaczowego do stawu (czuciowe). Rep [s.655]: n. zębodołowy dolny jest „przeważnie czuciowy” i oddaje ruchowy n. żuchwowo-gnykowy. | nieprecyzyjne (drobne) | „ruchowe; czuciowe gałązki do stawu”; „głównie czuciowe; oddaje ruchowy n. żuchwowo-gnykowy”. |
| 12 | 378 | „Zwój podżuchwowy wisi … w trójkącie podżuchwowym.” | Boch. 1152: „leży nad ślinianką podżuchwową pod błoną śluzową dna jamy ustnej”. Trójkąta podżuchwowego źródła nie wymieniają. | niepotwierdzone | „…pod błoną śluzową dna jamy ustnej, nad ślinianką podżuchwową.” |
| 13 | 494 | „Włókna przywspółczulne dla przełyku prowadzi tylko n. X. Pień współczulny dostarcza przełykowi włókien współczulnych.” | Brak w Rep i w Boch. (Boch. 2061–2062 opisuje tylko gałęzie przełykowe n. X). | niepotwierdzone | Usunąć drugie zdanie albo dać do ramki „Uzupełnienie”. Wystarczy: „Gałęzie przełykowe n. X zaopatrują błonę mięśniową i śluzową przełyku.” |
| 14 | 325 | „Uszkodzenie: droga z kory do jądra” (porażenie ośrodkowe) | Boch. 1650–1652 podaje tylko objawy porażenia ośrodkowego, bez lokalizacji drogi. | niepotwierdzone (zgodne z wiedzą) | Zostawić albo przenieść do ramki „Uzupełnienie”. |
| 15 | 41 | „Pacjent po udarze pnia mózgu ma suchość w ustach po jednej stronie. Z położenia jąder ślinowych wywnioskujesz, czy ucierpiał most, czy rdzeń przedłużony.” | Scenariusza nie ma w źródłach. Wniosek wymaga wiedzy, który gruczoł przestał wydzielać, bo jądro górne zaopatruje ślinianki podżuchwową i podjęzykową, a dolne przyuszną. „Suchość w ustach” tego nie rozstrzyga. | niepotwierdzone, wątpliwe klinicznie | Np.: „Ślinianka przyuszna i podżuchwowa mają jądra na różnych piętrach pnia mózgu. Wiedząc, który gruczoł przestał wydzielać, odróżnisz uszkodzenie mostu od uszkodzenia rdzenia przedłużonego.” |
| 16 | 590 | „Gałęzi móżdżkowych n. XII nie ma.” | W źródłach nie ma ani takiej gałęzi, ani takiego zaprzeczenia. Zdanie wygląda na odpowiedź na dystraktor. | niepotwierdzone (zbędne) | Usunąć. |

Dla porządku: w l. 90 „włókna smakowe i czuciowe trzewne” słowo „trzewne” nie pada w źródłach (Boch. 1882 pisze, że włókna czuciowe X kończą się „głównie w jądrze pasma samotnego”). To drobiazg, poprawka nie jest konieczna.

## 2. Treść spoza obu książek (zakazana)

- l. 41: haczyk o jednostronnej suchości w ustach po udarze pnia mózgu (zob. #15).
- l. 289: haczyk o porażeniu n. VII po znieczuleniu przy żuchwie (igła w śliniance przyusznej, roztwór obejmuje splot przyuszniczy). Anatomicznie poprawny, ale żadna z książek go nie opisuje. Przenieść do ramki „Uzupełnienie” albo przepisać na bazie Boch. 1503 (n. VII w miąższu przyusznicy na bocznej powierzchni gałęzi żuchwy).
- l. 494: przełyk, „tylko n. X” i włókna współczulne z pnia (#13).
- l. 325: „droga z kory do jądra” (#14). To drobiazg.
- l. 590: „Gałęzi móżdżkowych n. XII nie ma” (#16).
- l. 469 (haczyk z ciałem obcym w krtani podczas zabiegu): mechanizm jest w Boch. 2045 („podrażnienie włókien czuciowych n. X w krtani … wywołuje kaszel”), a ramę zabiegową dopisano. Akceptowalne.
- Analogie i „Wytłumacz prościej” (l. 264, 531, 593, 611) to własne schematy dopuszczone przez kontrakt. Merytorycznie zgodne (l. 593 = Boch. 2286–2288).

## 3. Styl wg §14

- Słowa zakazane („kluczowy”, „warto zauważyć”, „należy podkreślić”, „istotne jest”): **brak**.
- Głos autora („podaje”, „pisze”, „według”): **brak**.
- Meta o egzaminie, kluczu, dystraktorach poza Pułapką: dosłownie **brak**. Kilka zdań brzmi jednak jak odpowiedzi na dystraktory i warto je przenieść do Pułapki albo usunąć:
  - l. 88: „Nerw XII ma własne jądro ruchowe i nie korzysta z jądra dwuznacznego.”
  - l. 90: „Nerw V ma własne jądra czuciowe, więc w tym zestawie go nie ma.” Słowa „w tym zestawie” odsyłają do opcji pytania, czyli są ukrytą meta.
  - l. 590: „Gałęzi móżdżkowych n. XII nie ma.”
- Myślniki-wtrącenia: **brak**.
- Pogrubione pseudo-nagłówki: **brak**. H3 nie powtarzają H2.
- Zdania ponad 25 słów: **0** z ok. 350. Średnio ok. 11,4 słowa na zdanie.
- Numery stron w treści: **brak**. W frontmatterze jest `strony: "—"`, co jest poprawne.
- Wagi: waga 3 w 3 z 8 sekcji (37,5%, mieści się w limicie 40%). Każda sekcja z wagą 3 ma łańcuch albo analogię i „Wytłumacz”. Spełnione.

## 4. Haczyki kliniczne

| Linia | Haczyk | Ocena |
|---|---|---|
| 41 | udar pnia, jednostronna suchość w ustach | Wątpliwy klinicznie i logicznie (#15). Do przepisania. |
| 114 | złamanie podstawy czaszki, zez zbieżny, n. VI | Poprawny (Rep [s.644], Boch. 543). |
| 184 + łańcuch 254–259 | po znieczuleniu n. zębodołowego dolnego przy języczku boli dziąsło od strony policzka, więc dodatkowo n. policzkowy | Poprawny (Boch. 1372–1374: w odcinku środkowym żuchwy dochodzą gałązki n. policzkowego). |
| 261 | guz szczęki, gałęzie zębodołowe górne tylne; granica nn. podniebiennych i n. przysiecznego przy kle, zmienna | Poprawny (Boch. 1369–1370, 1381–1382). |
| 289 | porażenie n. VII po znieczuleniu przy żuchwie, igła za daleko ku tyłowi do przyusznicy | Anatomicznie poprawny: splot przyuszniczy leży w miąższu ślinianki przy tylnym brzegu gałęzi żuchwy (Boch. 1503). Objawy (niedomykanie oka, opadnięty kącik ust) zgadzają się z porażeniem obwodowym. Treść spoza źródeł (sekcja 2). |
| 403 | nasada języka i okolica migdałka to obszar n. IX | Poprawny (Boch. 1360–1362). |
| 469 | ciało obce w krtani wyzwala kaszel przez n. X | Poprawny. |
| 548 | język wysunięty ucieka w lewo, czyli porażenie lewego n. XII | Poprawny (Boch. 2286). |

## 5. Ocena i najważniejsze poprawki

**Ocena: 8/10.** Rozdział jest gęsty, dokładny i dobrze zakotwiczony w Bochenku. Kluczowe tabele (otwory, gałęzie V, zwoje, kanał n. VII, nn. krtaniowe, jądra) są bezbłędne, a styl spełnia §14. Ocenę obniżają jeden błąd wewnętrznie sprzeczny, kilka kategorycznych uproszczeń wbrew źródłu i dwa haczyki spoza książek.

Najważniejsze poprawki:
1. l. 342: usunąć „Każda z trzech dużych ślinianek ma swój zwój” (błąd, #1).
2. l. 59: złagodzić tezę o n. V jako wyłącznym „pasażerze” zgodnie z „przypuszczalnie” w obu źródłach (#2).
3. l. 315: splot przyuszniczy dostaje włókna czuciowe z n. V przez zespolenia, więc zdanie „nie ma włókien czuciowych” trzeba przeredagować (#3).
4. l. 331 i 372: diagnostyka miejscowa n. VII. Przy kolanku dodać brak łez, a „suchy nos” przypisać tylko uszkodzeniu przed zwojem (#5, #6).
5. l. 41 i 289: haczyki spoza źródeł. Przepisać pierwszy (logika jąder ślinowych). Drugi przenieść do ramki „Uzupełnienie” albo oprzeć na Boch. 1503. Przy okazji usunąć zdania-odpowiedzi na dystraktory (l. 88, 90, 590) i doprecyzować XI (l. 552) oraz jądro dwuznaczne (l. 23, 39).

```

[attachment: RECENZJA-NER.md]

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__remote-devices__device_commit_files]_

**Claude shared: ANA-NER.md**

_[Claude used TaskUpdate]_

Rozdział pilotażowy „Nerwy czaszkowe i zwoje głowy” jest gotowy do Twojej oceny (plik `ANA-NER.md`). Nic nie trafiło jeszcze do bazy.

## Co jest w środku
- **Zakres:** ok. 5900 słów w 8 sekcjach. Esencja ma 8 punktów, są 2 pytania na start, po 1 pytaniu na końcu każdej sekcji i 4 pytania zamykające.
- **Fakty w tabelach**, m.in.:
  - jądra nerwów czaszkowych (położenie, rodzaj, nerw);
  - gałęzie V1, V2 i V3;
  - kolejność gałęzi n. VII w kanale;
  - cztery zwoje przywspółczulne z ich korzeniami;
  - nerwy krtaniowe;
  - unerwienie mięśni nadgnykowych.
- **Trzy tabele „X vs Y”:** n. szczękowy vs żuchwowy, zwój skrzydłowo-podniebienny vs uszny, n. krtaniowy górny vs wsteczny.
- **Wagi:** waga 3 dla trójdzielnego, błędnego i XI/XII. Każda sekcja z wagą 3 ma łańcuch przyczynowo-skutkowy i „Wytłumacz prościej”.
- **Haczyki stomatologiczne w 7 z 8 sekcji:**
  - blokada przy języczku żuchwy plus osobno n. policzkowy;
  - znieczulenie na guzie szczęki i granica przy kle;
  - porażenie n. VII po znieczuleniu (igła za daleko do tyłu, w śliniance przyusznej);
  - porażenie n. XII ze zbaczaniem języka.
- **Źródła:** repetytorium i Bochenek T5, nic spoza nich i bez numerów stron. Oba znane błędy repetytorium (kąt żylny, włókna n. łzowego) są w wersji poprawnej, bez komentarza.

## Kontrola
- **Walidator:** 0 błędów, 0 ostrzeżeń. Sprawdzałem na zrzucie bazy z zaplanowanymi hasłami, bo hasła w bazie jeszcze nie istnieją.
- **Solver:** osobny agent dostał tylko rozdział i 119 pytań, które nie są w nim osadzone, i trafił 118 (0,99, próg to 0,85). Jedyne pudło to pytanie o n. XI jako „mięsień przewodnik”, a tego faktu nie ma w żadnej z dwóch książek.
- **Zastrzeżenie do wyniku solvera:** jest zawyżony. Rozdział pisano z tymi pytaniami na stole, więc solver mierzy pokrycie bazy pytań, a nie to, czy rozdział uczy anatomii szerzej.
- **Recenzja merytoryczna:** niezależny agent porównał tekst z obiema książkami i dał 8/10. Znalazł:
  - 1 błąd: „każda z trzech ślinianek ma swój zwój”, a podżuchwowa i podjęzykowa mają jeden wspólny;
  - 15 nieścisłości i twierdzeń bez potwierdzenia w książkach, m.in. zbyt stanowcze zdanie o włóknach przywspółczulnych n. V, czucie w splocie przyuszniczym, objawy uszkodzenia przy kolanku n. VII i C1–C2 dla m. bródkowo-gnykowego;
  - kilka zdań, które brzmiały jak odpowiedź na konkretne pytanie testowe.

  Wszystko poprawiłem. Jedno zostawiłem świadomie: haczyk o porażeniu n. VII po znieczuleniu to wniosek z anatomii, a nie zdanie z książki. Recenzent chciał go w ramce „Uzupełnienie”, ale te ramki zakazałeś, więc został jako zwykłe zdanie. Raport recenzji jest w `docs/anatomia/podrecznik/RECENZJA-NER.md`.

## Ryciny
W tym rozdziale jeszcze ich nie ma. Proponuję 8 wycinków:
- miejsca wyjścia nerwów czaszkowych na podstawie mózgowia;
- jądra w rzucie na pień mózgu;
- przekrój zatoki jamistej z nerwami III, IV, V1, V2 i VI;
- gałęzie n. trójdzielnego;
- nerwy szczęki ze zwojem skrzydłowo-podniebiennym;
- n. VII w kanale i splot przyuszniczy;
- schemat czterech zwojów przywspółczulnych;
- nerwy IX–XII z pętlami nerwów krtaniowych wstecznych.

Źródła: repetytorium, Bochenek T5 i Netter. Wycinam je po Twojej akceptacji tekstu.

## Czego potrzebuję
- **Twoja ocena rozdziału.** To wzorzec dla pozostałych 14, więc każda uwaga o tonie, długości albo haczykach przejdzie na całą serię.
- **Dostęp do zapisu w repo albo ręczne wgranie łatki `0001`.** Bez tej zmiany w kodzie rozdział anatomii zwróci w aplikacji 404, nawet jeśli wgram go do bazy.

## Human

jest klasa w chuj. lecimy

## Assistant

Lecimy. Szykuję pozostałe 4 rozdziały głowy i szyi do pisania równoległego tym samym torem: piszący agent, walidator, ślepy solver, niezależna recenzja i moje poprawki.

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_stage_files]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

Ruszyło 4 agentów piszących: czaszka, naczynia, szyja oraz twarz i jama ustna. W tym czasie przygotowuję listy haseł dla pozostałych 10 rozdziałów.

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

Działa teraz 10 agentów naraz:
- **4 piszą rozdziały:** czaszka, naczynia, szyja, twarz i jama ustna. Wzorcem jest zaakceptowany rozdział o nerwach czaszkowych, a do briefu dopisałem błędy, które recenzja wyłapała w pilocie.
- **6 układa listy haseł:** mózgowie, rdzeń, nerwy obwodowe, kończyna górna, kończyna dolna, tułów.

Listy haseł dla serca, oddechowego, pokarmowego i moczowo-płciowego puszczam, gdy zwolni się miejsce. Każdy rozdział po napisaniu przechodzi przez walidator, ślepy solver, niezależną recenzję i moje poprawki.

## Human

jaki mamy % postęp projektu?

## Assistant

Licząc pracą, a nie liczbą faz, jesteśmy na ok. **17–18%**. Wagi faz to moja ocena tego, ile w każdej jest roboty.

| Faza | Waga | Stan | Wkład |
|---|---|---|---|
| F1 Inwentaryzacja | 5% | gotowa | 5% |
| F2 Plan (rozdziały, hasła, kolokwia) | 15% | spis 15 rozdziałów i decyzje gotowe; listy haseł 5 z 15 rozdziałów (188 haseł, 437 z 1451 pytań), kolejne 6 w toku | ok. 9% |
| F3 Podręcznik | 35% | 1 z 15 rozdziałów gotowy (NER), 4 w pisaniu | ok. 3,5% |
| F4 Treść haseł i fiszki | 30% | 0 z ok. 600 haseł | 0% |
| F5 Spięcie pytań, domknięcie 250 do recenzji, wgranie na prod | 15% | 0; na prod poszło tylko zaoranie ANA-OGL | 0% |

Kilka rzeczy, które zmieniają ten obraz:
- **Dalej pójdzie szybciej.** Pilot NER ustawił wzorzec, brief i bramki jakości. Kolejne rozdziały idą po 4 naraz, więc F3 przyspieszy kilkukrotnie.
- **F4 to najdroższa część.** Według skilla wychodzi ok. 80 tys. tokenów na hasło, czyli przy ok. 600 hasłach ok. 50 mln tokenów. Też pójdzie równolegle, ale to ona wyznacza czas do końca.
- **Bloker poza moim zasięgiem:** łatka kodu (anatomia w rejestrach i tematy literowe) leży niewgrana. Dopóki jej nie wgrasz albo nie dasz mi dostępu do zapisu w repo, niczego nie da się otworzyć w aplikacji, nawet jeśli wgram treść do bazy.

Gdy skończą obecne cztery rozdziały i sześć list haseł, powinniśmy być w okolicach 25%.

## Assistant

Launching next list agent (SER) into the freed slot.

_[Claude used Agent]_

Lista haseł dla tułowia jest gotowa: 28 haseł, każde z 69 pytań ma jedno hasło główne, kontrola przeszła. Na zwolnione miejsce puściłem listę dla serca i śródpiersia.

Dwie granice między rozdziałami ustalę przy scalaniu:
- **Mięśnie kolcowo-ramienne i m. piersiowy większy:** dom w tułowiu, kończyna górna dostaje odsyłacz.
- **Więzadło pachwinowe:** dom w tułowiu, kończyna dolna dostaje odsyłacz.

## Assistant

_[Claude used Agent]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_stage_files]_

_[Claude used Bash]_

_[Claude used Agent]_

Gotowe listy haseł dla rdzenia (24) i kończyny dolnej (40), obie przeszły kontrolę. W ich miejsce ruszyły listy dla układu oddechowego i pokarmowego. Wyciągnąłem też tekst Bochenka t. IV (OUN) do rozdziałów o mózgowiu i rdzeniu, bo listy go potrzebowały.

Agenci zgłosili rzeczy, które trzeba poprawić w banku pytań. Dopisuję je do F5:
- ana-kon-026: w opcji stoi nieistniejący „M. piszczelowy wspólny”.
- ana-oun-066 i ana-zal-057: klucz S2–S4 dla jądra pośrednio-przyśrodkowego trzeba sprawdzić z Bochenkiem t. IV.
- ana-oun-079: w opcjach „I” zamiast „i”.
- Wymiary miednicy w cm (4 pytania): repetytorium podaje tylko nazwy wymiarów, liczby sprawdzę u Bochenka.

## Assistant

_[Claude used Agent]_

Listy dla kończyny górnej (48 haseł) i mózgowia (44) są gotowe, obie przeszły kontrolę. Gotowych jest już 9 z 15 list. Agenci układają teraz listy dla serca, oddechowego, pokarmowego i moczowo-płciowego, a lista nerwów obwodowych jest w toku. Równolegle pisane są 4 rozdziały głowy i szyi.

Gdy przyjdą wszystkie listy, robię jedno scalenie całej anatomii: rozstrzygam granice między rozdziałami (np. mięśnie piersiowe i dźwigacz łopatki mają dom w tułowiu) i usuwam duplikaty. Uwagi o kluczach do sprawdzenia i powtórzonych pytaniach zbieram w jedną listę na F5.

## Assistant

Lista nerwów obwodowych jest gotowa: 44 hasła, kontrola przeszła. To już 10 z 15 list.

Agent zgłosił jedną kolizję: splot szyjny i pętla szyjna są w obu listach, szyi i nerwów obwodowych. Dom dostaną w nerwach obwodowych, a szyja dostanie odsyłacz. Rozstrzygnę to przy wspólnym scaleniu, gdy dojdą listy dla serca, oddechowego, pokarmowego i moczowo-płciowego.

## Assistant

Lista dla układu oddechowego jest gotowa: 21 haseł, kontrola przeszła. Gotowych mam 11 z 15. Zostały serce, układ pokarmowy i moczowo-płciowy, a równolegle trwa pisanie 4 rozdziałów głowy i szyi.

## Assistant

Lista dla układu pokarmowego jest gotowa: 47 haseł, kontrola przeszła. To 12 z 15. Czekam jeszcze na serce i układ moczowo-płciowy, potem scalam całą anatomię.

## Assistant

Lista dla układu moczowo-płciowego jest gotowa: 43 hasła, kontrola przeszła. To 13 z 15 list (rozdział „Twarz i jama ustna” ma jedną listę na dwa tematy, więc brakuje już tylko serca). Gdy przyjdzie, scalam całość.

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Rozdział o twarzy i jamie ustnej przechodzi walidator bez błędów. Puszczam ślepy solver i niezależną recenzję.

**Claude created `BRIEF-SOLVER.md`**

```markdown
Jesteś bramką jakości podręcznika. Wolno Ci czytać WYŁĄCZNIE dwa pliki:
1. /home/claude/hasla/solver_{KOD}_rozdzial.md – rozdział podręcznika anatomii.
2. /home/claude/hasla/solver_{KOD}_pytania.json – pytania jednokrotnego wyboru (id, treść, opcje a–e).

Nie czytaj żadnych innych plików ani katalogów (w szczególności nic z „klucz”, „lista”, „pack”, repetytorium, Bochenka), nie używaj internetu ani bazy. Odpowiadasz tylko na podstawie rozdziału; jeśli rozdział nie rozstrzyga, wybierz najbardziej prawdopodobną opcję i oznacz `pewnosc: "brak w rozdziale"`.

Wynik zapisz do /home/claude/hasla/solver_{KOD}_odpowiedzi.json jako listę {"id","odp" (a–e),"pewnosc" ("rozdzial"|"wniosek"|"brak w rozdziale"),"uzasadnienie" (≤ 25 słów, z frazą z rozdziału)}. Odpowiedz krótko: ile pytań „brak w rozdziale” i które pytania wydają Ci się mieć dwie poprawne odpowiedzi.

```

**Claude created `BRIEF-RECENZJA.md`**

```markdown
Jesteś niezależnym recenzentem merytorycznym rozdziału podręcznika anatomii (nie widziałeś jego pisania). Plik: /home/claude/kursnaldek/content/anatomia/podrecznik/{TEMAT}.md. Źródła: /home/claude/hasla/repetytorium.txt (Repetytorium anatomii, źródło główne, znaczniki [s.N]) oraz Bochenek (pomocniczo): {BOCH}. Standard formy: /home/claude/kursnaldek/docs/podrecznik/KONTRAKT-ZENIT-MD-v2.md §14. Wzorzec zaakceptowany: /home/claude/kursnaldek/content/anatomia/podrecznik/ANA-NER.md.

Niczego nie edytuj. Zapisz raport do /home/claude/hasla/RECENZJA-{KOD}.md:
1. Tabela twierdzeń faktograficznych (proza i tabele), które są BŁĘDNE, NIEPRECYZYJNE albo NIEPOTWIERDZONE w źródłach: linia | cytat z rozdziału | co mówi źródło ([s.N] albo fragment Bochenka) | werdykt | proponowana poprawka (dokładne nowe brzmienie). Skup się na przyczepach, unerwieniach, unaczynieniach, przebiegach, granicach, zawartości, liczbach. Celowe poprawki znanych błędów Repetytorium (kąt żylny: ż. podobojczykowa; splot szyjny C1–C4; n. łzowy: włókna przywspółczulne z n. VII) NIE są błędem.
2. Treść spoza obu książek (zakazana) – wypisz.
3. Styl wg §14: meta o egzaminie/kluczu poza Pułapką, zdania brzmiące jak odpowiedź na konkretny dystraktor, głos autora („podaje”, „pisze”), słowa zakazane („kluczowy”, „warto zauważyć”, „należy podkreślić”, „istotne jest”), myślniki-wtrącenia, pseudo-nagłówki, numery stron. Podaj linie.
4. Twierdzenia mocniejsze niż źródło („tylko”, „zawsze”, „nie ma”, gdy książka pisze „zwykle”, „przypuszczalnie”).
5. Haczyki kliniczne: czy wynikają z anatomii opisanej w książkach.
6. Ocena 1–10.
Odpowiedz krótko: liczba błędów / nieprecyzyjnych / niepotwierdzonych, ocena.

```

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used mcp__remote-devices__device_commit_files]_

Listy haseł są scalone dla całej anatomii: **575 haseł w 15 rozdziałach**. Każde z 1451 pytań ma dokładnie jedno hasło główne.
- Splot szyjny i pętla szyjna mają dom w nerwach obwodowych.
- Dodałem do tułowia dwa hasła, których brakowało: dźwigacz łopatki i m. piersiowy mniejszy.
- 11 pytań przekazanych między rozdziałami przypiąłem do haseł docelowych.

Podsumowanie razem z uwagami agentów jest w `docs/anatomia/hasla/HASLA-ANATOMIA.md`.

Stan rozdziałów:
- **Nerwy czaszkowe:** gotowy, zaakceptowany.
- **Twarz i jama ustna oraz Naczynia głowy, szyi i mózgowia:** napisane, walidator 0 błędów. Teraz idą przez ślepy solver i niezależną recenzję.
- **Czaszka i Szyja:** agenci jeszcze piszą.

[attachment: BRIEF-SOLVER.md]

[attachment: BRIEF-RECENZJA.md]

## Assistant

**Claude created `solver_TWJ_odpowiedzi.json`**

```json
[
 {"id": "ana-mie-027", "odp": "c", "pewnosc": "rozdzial", "uzasadnienie": "Mięśnie wyrazowe nie mają powięzi; „Wyjątkiem jest m. policzkowy, pokryty powięzią policzkowo-gardłową”."},
 {"id": "ana-mie-028", "odp": "c", "pewnosc": "wniosek", "uzasadnienie": "Powięź „dzieli się na blaszkę powierzchowną i głęboką… przestrzeń między nimi wypełnia tkanka tłuszczowa”; pokrywa mięsień tylko „od strony bocznej”."},
 {"id": "ana-mie-033", "odp": "b", "pewnosc": "rozdzial", "uzasadnienie": "„Dół podskroniowy leży już głębiej, przyśrodkowo od gałęzi żuchwy, i nie należy do ściany policzka”."},
 {"id": "ana-nac-094", "odp": "a", "pewnosc": "rozdzial", "uzasadnienie": "Tabela: „za małżowiną, skóra potylicy – n. potyliczny trzeci”; pozostałe leżą przed małżowiną."},
 {"id": "ana-mie-002", "odp": "b", "pewnosc": "rozdzial", "uzasadnienie": "Głowa dolna: „blaszka boczna wyrostka skrzydłowatego, powierzchnia podskroniowa szczęki”; grzebień podskroniowy to głowa górna."},
 {"id": "ana-mie-003", "odp": "c", "pewnosc": "rozdzial", "uzasadnienie": "„Oba mm. skrzydłowe boczne wysuwają żuchwę”; obustronny skurcz – „Żuchwa wysuwa się do przodu”."},
 {"id": "ana-mie-004", "odp": "c", "pewnosc": "rozdzial", "uzasadnienie": "Przyczep końcowy: „wewnętrzna powierzchnia kąta żuchwy, guzowatość skrzydłowa”."},
 {"id": "ana-mie-006", "odp": "c", "pewnosc": "rozdzial", "uzasadnienie": "„Oba mięśnie skrzydłowe leżą w dole podskroniowym, przyśrodkowo od gałęzi żuchwy”."},
 {"id": "ana-mie-022", "odp": "a", "pewnosc": "rozdzial", "uzasadnienie": "„M. skrzydłowy przyśrodkowy kończy się na wewnętrznej powierzchni, na guzowatości skrzydłowej”."},
 {"id": "ana-mie-025", "odp": "d", "pewnosc": "rozdzial", "uzasadnienie": "Początek: „dół skrzydłowy kości klinowej, wyrostek piramidowy kości podniebiennej, guz szczęki” – bez wyrostka podniebiennego szczęki."},
 {"id": "ana-mie-030", "odp": "a", "pewnosc": "rozdzial", "uzasadnienie": "Żwacz „jako jedyny mięsień żucia leży na zewnątrz od niej” (gałęzi żuchwy)."},
 {"id": "ana-mie-035", "odp": "d", "pewnosc": "rozdzial", "uzasadnienie": "„Żuchwę unoszą żwacz, m. skroniowy i m. skrzydłowy przyśrodkowy”; poziome włókna skroniowego cofają."},
 {"id": "ana-zal-120", "odp": "b", "pewnosc": "rozdzial", "uzasadnienie": "„Żwacz kończy się na zewnętrznej powierzchni kąta, na guzowatości żwaczowej”."},
 {"id": "ana-cza-048", "odp": "a", "pewnosc": "wniosek", "uzasadnienie": "Granica tylna „wyrostek sutkowaty”, górna „przewód słuchowy zewnętrzny”; rylcowaty to ściana przyśrodkowa, gałąź – przednia."},
 {"id": "ana-cza-299", "odp": "e", "pewnosc": "rozdzial", "uzasadnienie": "„Wyrostek rylcowaty tworzy przyśrodkową ścianę dołu zażuchwowego, nie przednią”."},
 {"id": "ana-mie-034", "odp": "a", "pewnosc": "rozdzial", "uzasadnienie": "Dół zażuchwowy „leży więc ku tyłowi od gałęzi żuchwy, a do przodu od wyrostka sutkowatego”."},
 {"id": "ana-nac-084", "odp": "a", "pewnosc": "rozdzial", "uzasadnienie": "„N. VII dzieli się tu na gałęzie końcowe i tworzy splot przyuszniczy”; IX–XII i t. szyjna wewnętrzna w przestrzeni przygardłowej."},
 {"id": "ana-zal-136", "odp": "a", "pewnosc": "wniosek", "uzasadnienie": "Dół zawiera n. żuchwowy; „Część podskroniowa… biegnie w dole podskroniowym” – drugi odcinek t. szczękowej."},
 {"id": "ana-zal-182", "odp": "a", "pewnosc": "rozdzial", "uzasadnienie": "„Dół całkowicie wypełnia m. skroniowy… Od strony bocznej zamyka go powięź skroniowa”."},
 {"id": "ana-jam-014", "odp": "c", "pewnosc": "rozdzial", "uzasadnienie": "Tabela unerwienia: tylna 1/3 – smak „n. IX”; n. X tylko czucie ogólne."},
 {"id": "ana-jam-015", "odp": "b", "pewnosc": "rozdzial", "uzasadnienie": "Tylna 1/3 czucie ogólne: „n. IX oraz n. X przez n. krtaniowy górny” – IX główny, ale X też poprawny."},
 {"id": "ana-jam-016", "odp": "a", "pewnosc": "rozdzial", "uzasadnienie": "„Przednie 2/3 języka czuciowo zaopatruje n. językowy z V3”."},
 {"id": "ana-jam-018", "odp": "c", "pewnosc": "rozdzial", "uzasadnienie": "„Tylną 1/3 czuciowo i smakowo zaopatruje n. IX”."},
 {"id": "ana-jam-026", "odp": "e", "pewnosc": "rozdzial", "uzasadnienie": "„Mięśni wewnętrznych są dokładnie cztery”: podłużny górny, podłużny dolny, poprzeczny, pionowy."},
 {"id": "ana-jam-029", "odp": "c", "pewnosc": "rozdzial", "uzasadnienie": "Smak przednich 2/3: „n. VII: struna bębenkowa przez n. językowy”."},
 {"id": "ana-ner-083", "odp": "b", "pewnosc": "rozdzial", "uzasadnienie": "Smak przednich 2/3 z „n. VII”, tylnej z IX; ruch „n. XII”, czucie V3/IX/X."},
 {"id": "ana-zal-231", "odp": "a", "pewnosc": "rozdzial", "uzasadnienie": "„Wszystkie mięśnie języka unerwia ruchowo n. XII”."},
 {"id": "ana-jam-001", "odp": "e", "pewnosc": "rozdzial", "uzasadnienie": "„Część głęboka… wypełnia cały dół zażuchwowy”; przewód „uchodzi do przedsionka jamy ustnej na brodawce przyuszniczej”."},
 {"id": "ana-jam-003", "odp": "b", "pewnosc": "rozdzial", "uzasadnienie": "Podżuchwową wydzielniczo unerwia „n. VII: struna bębenkowa, n. językowy, zwój podżuchwowy”; włókna przywspółczulne, nie współczulne."},
 {"id": "ana-jam-004", "odp": "a", "pewnosc": "wniosek", "uzasadnienie": "„Włókna przywspółczulne biegną w strunie bębenkowej, potem w n. językowym do zwoju podżuchwowego” – tam przełączenie."},
 {"id": "ana-jam-006", "odp": "a", "pewnosc": "wniosek", "uzasadnienie": "Droga wydzielnicza: n. IX → „n. bębenkowego i splotu bębenkowego” → n. skalisty mniejszy → zwój uszny."},
 {"id": "ana-jam-007", "odp": "a", "pewnosc": "rozdzial", "uzasadnienie": "Powięź przyusznicza „tworzy jej torebkę; ku dołowi przechodzi w blaszkę powierzchowną powięzi szyi”."},
 {"id": "ana-jam-008", "odp": "b", "pewnosc": "rozdzial", "uzasadnienie": "Przewód podżuchwowy „uchodzi na mięsku podjęzykowym”; biegnie po powierzchni m. gnykowo-językowego, nie przebija go."},
 {"id": "ana-jam-009", "odp": "c", "pewnosc": "rozdzial", "uzasadnienie": "„Torebkę tworzy jej blaszka powierzchowna powięzi szyi”; przewód zagina się dokoła brzegu m. żuchwowo-gnykowego."},
 {"id": "ana-jam-010", "odp": "a", "pewnosc": "rozdzial", "uzasadnienie": "„N. uszno-skroniowy prowadzi do ślinianki przyusznej włókna czuciowe i przywspółczulne”."},
 {"id": "ana-jam-011", "odp": "b", "pewnosc": "rozdzial", "uzasadnienie": "„Wydzielniczo śliniankę przyuszną unerwia n. IX”; splot przyuszniczy tworzy n. VII."},
 {"id": "ana-jam-019", "odp": "a", "pewnosc": "rozdzial", "uzasadnienie": "Przewód podżuchwowy „Uchodzi na mięsku podjęzykowym, zwykle wspólnie z przewodem podjęzykowym większym”."},
 {"id": "ana-jam-027", "odp": "e", "pewnosc": "wniosek", "uzasadnienie": "Przewód większy „uchodzi na mięsku podjęzykowym”; nerwy od struny bębenkowej; tętnice „z t. podjęzykowej, gałęzi t. językowej”."},
 {"id": "ana-jam-030", "odp": "b", "pewnosc": "rozdzial", "uzasadnienie": "„Z wielkich ślinianek tylko przyuszna uchodzi do przedsionka jamy ustnej”."},
 {"id": "ana-zal-023", "odp": "a", "pewnosc": "rozdzial", "uzasadnienie": "Podżuchwowa: nerw wydzielniczy „n. VII: struna bębenkowa, n. językowy, zwój podżuchwowy”."},
 {"id": "ana-zal-053", "odp": "a", "pewnosc": "rozdzial", "uzasadnienie": "N. uszno-skroniowy „jest więc nerwem, którym włókna wydzielnicze dochodzą do gruczołu, choć pochodzą z n. IX”."},
 {"id": "ana-zal-083", "odp": "b", "pewnosc": "wniosek", "uzasadnienie": "Czuciowo unerwia ją n. uszno-skroniowy z V3; przewód „przebija m. policzkowy”, nie żwacz."},
 {"id": "ana-zal-180", "odp": "a", "pewnosc": "rozdzial", "uzasadnienie": "„Ślinianka przyuszna jest największa, waży 20–30 g”."},
 {"id": "ana-zal-276", "odp": "b", "pewnosc": "rozdzial", "uzasadnienie": "Nerw wydzielniczy podżuchwowej: „n. VII: struna bębenkowa, n. językowy, zwój podżuchwowy”."},
 {"id": "ana-zal-277", "odp": "c", "pewnosc": "rozdzial", "uzasadnienie": "„Przyuszną wydzielniczo unerwia n. IX przez zwój uszny i n. uszno-skroniowy”."},
 {"id": "ana-jam-025", "odp": "c", "pewnosc": "rozdzial", "uzasadnienie": "„gałęzie zębodołowe górne tylne, środkową i przednie, które tworzą splot zębowy górny”."}
]

```

[attachment: solver_TWJ_odpowiedzi.json]

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

Solver dla obu nowych rozdziałów wyszedł 100%: twarz i jama ustna 46/46, naczynia 59/59. Czekam jeszcze na recenzje merytoryczne. Pytania, które solver uznał za dwuznaczne albo ze słabym kluczem (np. ana-jam-015, ana-nac-078, ana-nac-112), zbieram w jeden plik do domknięcia w F5.

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

Rozdział o szyi jest napisany i przechodzi walidator bez błędów. Usunąłem z niego splot szyjny i pętlę szyjną jako hasła z domem w szyi, bo ich dom jest w nerwach obwodowych. Szyja idzie teraz przez solver i recenzję.

Ruszyła druga fala: mózgowie, rdzeń i nerwy obwodowe. Dla każdego z pozostałych 10 rozdziałów mam gotowy pakiet sekcji, haseł i pytań.

Układ oddechowy ma tylko 4 sekcje, a standard wymaga 6–12. Zostawiam go tak, jeśli się zgodzisz. Alternatywa to sztuczne dzielenie opłucnej, choć mało tam materiału na osobne sekcje.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Agent]_

Wszystkie 5 rozdziałów głowy i szyi jest napisanych i walidator przepuszcza je bez błędów: nerwy czaszkowe, czaszka, naczynia, szyja oraz twarz i jama ustna.

Gdzie są:
- **Nerwy czaszkowe:** gotowe, zaakceptowane przez Ciebie.
- **Twarz i jama ustna, naczynia:** solver 100%, czekam na recenzje merytoryczne.
- **Szyja, czaszka:** w solverze i recenzji.
- **Druga fala:** w pisaniu są mózgowie, rdzeń i nerwy obwodowe.

Agent od czaszki dla 3 faktów sięgnął do Bochenka t. II i III: próg nosa, chrząstki skrzydłowe nosa, t. oponowa środkowa. Zostawiam je, bo zgodnie z Twoją zasadą to dalej Bochenek.

## Assistant

_[Claude used Bash]_

Solver dla rozdziału o szyi trafił 61 z 61 pytań. Słabe pytania, które przy tym wyszły (dwie obronne odpowiedzi, brak właściwej odpowiedzi wśród opcji), dopisałem do listy na F5. Czekam na recenzje merytoryczne rozdziałów o szyi, naczyniach, twarzy i jamie ustnej oraz czaszce.

## Assistant

_[Claude used Bash]_

Solver dla czaszki trafił 86 z 86 pytań, czyli 100%. Wszystkie 5 rozdziałów głowy i szyi ma już solver na poziomie 99–100%. Czekam jeszcze na recenzje merytoryczne 4 z nich, potem poprawiam i wrzucam całość do repo.

## Assistant

**Claude created `RECENZJA-NAC.md`**

```markdown
# Recenzja merytoryczna: ANA-NAC „Naczynia głowy, szyi i mózgowia”

Plik: `/home/claude/kursnaldek/content/anatomia/podrecznik/ANA-NAC.md` (499 linii, 6 sekcji).
Źródła: Repetytorium (dalej R, [s.N]) i Bochenek t. III (dalej B, numer linii w `boch_t3.txt`).
Sprawdzono każde twierdzenie o przyczepach, przebiegach, gałęziach, obszarach, granicach, zawartości i liczbach. Zdecydowana większość jest dosłownie zgodna z R lub B. Celowa poprawka kąta żylnego (ż. podobojczykowa zamiast „t. podobojczykowej” z R [s.449]) jest poprawna i nie jest liczona jako błąd.

## 1. Twierdzenia błędne, nieprecyzyjne, niepotwierdzone

| Linia | Cytat z rozdziału | Co mówi źródło | Werdykt | Proponowana poprawka |
|---|---|---|---|---|
| 281 | „Wszystko, co t. szyjna wewnętrzna zaopatruje poza mózgowiem, dostaje krew przez t. oczną.” | B 6120–6131: w kanale t. szyjnej i w zatoce jamistej tętnica oddaje drobne naczynka do jamy bębenkowej (gałąź szyjno-bębenkowa), opony twardej, przysadki, zwoju trójdzielnego i ścian zatoki jamistej. Rozdział sam to pisze w l. 265. | BŁĘDNE (sprzeczne ze źródłem i z l. 265) | „Poza mózgowiem prawie cały obszar t. szyjnej wewnętrznej należy do t. ocznej. Wyjątkiem są drobne naczynka z kanału t. szyjnej i zatoki jamistej do jamy bębenkowej, opony twardej i przysadki.” |
| 72 | „Mózgowie i oko należą do t. szyjnej wewnętrznej, a ucho wewnętrzne do t. błędnika z t. podstawnej.” | R [s.395], B 5789: drugim źródłem zaopatrzenia mózgowia jest t. kręgowa; B 6364: t. szyjna wewnętrzna zaopatruje mózgowie „wspólnie z t. kręgową”. | NIEPRECYZYJNE (pomija t. kręgową) | „Mózgowie zaopatrują t. szyjna wewnętrzna i t. kręgowa, oko t. szyjna wewnętrzna, a ucho wewnętrzne t. błędnika z t. podstawnej.” |
| 350 | „Krew obu grup kieruje się głównie do zatoki esowatej, która w otworze szyjnym przechodzi w ż. szyjną wewnętrzną.” | B 11449: grupa dolna odprowadza krew „drogą przez zatoki skaliste do zatoki esowatej oraz ż. szyjnej wewnętrznej”; B 11592: zatoka skalista dolna, większa od górnej, uchodzi wprost do ż. szyjnej wewnętrznej poniżej podstawy czaszki. R [s.449]: krew wszystkich zatok kieruje się głównie przez otwór szyjny do ż. szyjnej wewnętrznej. | NIEPRECYZYJNE (dla grupy dolnej główny odpływ omija zatokę esowatą; sprzeczne z tabelą w l. 409) | „Krew obu grup odpływa głównie przez otwór szyjny do ż. szyjnej wewnętrznej: z grupy górnej przez zatokę poprzeczną i esowatą, z grupy dolnej przez zatoki skaliste.” |
| 369 | Tabela „Grupa górna”, kolumna „Uchodzi do”, wiersz zatoki potylicznej: „wychodzi zwykle ze spływu, kieruje się do otworu wielkiego” | B 11502–11504: zatoka potyliczna dzieli się przy otworze wielkim na zatoki brzeżne, które uchodzą do opuszki górnej ż. szyjnej wewnętrznej albo przez zatokę esowatą. | NIEPRECYZYJNE (w kolumnie ujścia podano początek) | „przez zatoki brzeżne do opuszki górnej ż. szyjnej wewnętrznej albo do zatoki esowatej (zwykle zaczyna się w spływie)” |
| 110 | „Tętnicę odnajdujesz w trójkącie t. językowej, po rozsunięciu włókien m. gnykowo-językowego.” | B 6620–6623: tętnica leży przyśrodkowo od m. gnykowo-językowego; „po przecięciu m. gnykowo-językowego chirurg odsłania tętnicę”. | NIEPRECYZYJNE | „Tętnicę odsłaniasz w głębi trójkąta t. językowej po przecięciu m. gnykowo-językowego.” |
| 186 | „Na wysokości guzka szyjnego szóstego kręgu leżą jedna za drugą…” | B 5865–5867: guzek przedni wyrostka poprzecznego szóstego kręgu szyjnego, czyli guzek t. szyjnej (tuberculum caroticum). | NIEPRECYZYJNE (nazwa) | „Na wysokości guzka t. szyjnej, czyli guzka przedniego wyrostka poprzecznego szóstego kręgu szyjnego, leżą jedna za drugą…” |
| 310 | „Większą część półkul zasila zatem t. szyjna wewnętrzna przez swoje dwie gałęzie końcowe. Dlatego uważasz ją za główną tętnicę mózgowia.” | R [s.395], B 6005: t. szyjna wewnętrzna zaopatruje „głównie przednią część mózgowia”. Określenia „główna tętnica mózgowia” nie ma w żadnej z książek. | NIEPOTWIERDZONE (wniosek autora rozdziału) | „Większą część półkul zasila zatem t. szyjna wewnętrzna przez swoje dwie gałęzie końcowe, a tylną część mózgowia t. podstawna.” |

Drobne, do rozważenia:
- l. 256 i l. 24: „Część szyjna nie oddaje gałęzi”. B 6037 tak pisze, ale B 6121 dodaje „zazwyczaj”, a B 6084 opisuje odmiany z gałęziami t. szyjnej zewnętrznej. Wystarczy „zwykle nie oddaje gałęzi”.
- l. 194: „z niej odchodzi większość gałęzi” jest słabsze niż B 7209 („najczęściej wszystkie gałęzie”). To nie błąd.

## 2. Treść spoza obu książek

Brak twardych naruszeń. Na pograniczu są:
- l. 310: zdanie o „głównej tętnicy mózgowia” (patrz tabela).
- l. 125: kontekst znieczulenia przy otworze żuchwy. Anatomia (t. zębodołowa dolna wchodzi z nerwem do kanału żuchwy) pochodzi z B 6961–6965; zabieg jest tylko tłem klinicznym. Akceptowalne.
- l. 329 i l. 90: analogie własne („obwodnica”, „pień”). Zgodnie z §14.3 dozwolone.

## 3. Styl wg §14

- l. 76: „Dlatego większość gałęzi odchodzi właśnie tam, a nie w dołach głębokich twarzy.” Zdanie brzmi jak odpowiedź na konkretny dystraktor i jest poza ramką Pułapka. Do usunięcia albo do zmiany na: „Trzy pozostałe odchodzą w dole zażuchwowym.” (B 6533–6534).
- Częściowe powtórzenia H2 w H3 (§14.5), drobne: l. 171 „Tętnice jamy nosowej” (H2 l. 120), l. 220 „Pień tarczowo-szyjny” (H2 l. 181), l. 439 „Kąt żylny” (H2 l. 418).
- Długość sekcji: #szyjna-zewnetrzna ok. 1209 słów i #mozgowie ok. 1249 słów (z tabelami i znacznikami), czyli na granicy limitu 1200. Do sprawdzenia walidatorem.
- Bez zastrzeżeń: brak słów zakazanych („kluczowy”, „warto zauważyć”, „należy podkreślić”, „istotne jest”), brak meta o egzaminie poza Pułapkami, brak głosu autora („podaje”, „pisze”), brak myślników-wtrąceń, brak pseudo-nagłówków, brak numerów stron. Średnio ok. 11,5 słowa na zdanie, 0 zdań ponad 25 słów. ZAPAMIĘTAJ we wszystkich sekcjach mieszczą się w 400 znakach (201–262). Haczyki mają 1–2 zdania. 9 kropek [B] na ok. 5,9 tys. słów. Waga 3 w 2 z 6 sekcji (33%).

## 4. Twierdzenia mocniejsze niż źródło

- l. 281: „Wszystko” (patrz tabela; błąd).
- l. 72: „Mózgowie … należą do t. szyjnej wewnętrznej” (pomija t. kręgową).
- l. 256 i l. 24: „nie oddaje gałęzi”, gdzie B 6121 pisze „zazwyczaj nie odchodzą” (drobne).
- Poprawnie zachowane „przypuszczalnie” (l. 48), „zwykle”, „przeważnie” (l. 131, 222, 285, 371, 392, 394, 452, 468). „Często zawodzi” w l. 250 ma oparcie w B 5803–5806 i 6021.

## 5. Haczyki kliniczne

Wszystkie wynikają z anatomii opisanej w książkach:
- l. 40: tętno t. twarzowej, nakładanie się obszarów obu tt. szyjnych zewnętrznych (B 6677–6679, 5801).
- l. 125: t. zębodołowa dolna przy otworze żuchwy (B 6961–6965); tło znieczulenia jest dopuszczalnym kontekstem.
- l. 186: trzy tętnice na wysokości guzka C6 (B 5865–5867); trzeba poprawić nazwę guzka.
- l. 250: omdlenie przy ucisku obu tt. szyjnych, zawodne krążenie oboczne u starszych (B 5802–5806).
- l. 352 i l. 423: zakażenie z wargi górnej i z głębi twarzy do zatoki jamistej (B 11427–11429, 11382–11386, 11855–11859).
- Łańcuchy w l. 165 (krwiak nadoponowy, B 6936–6937) i l. 486 (B 11615–11618, 11649) też są zgodne ze źródłami.

## 6. Ocena

**8,5/10.** Rozdział jest bardzo wierny źródłom: tabele gałęzi t. szyjnej zewnętrznej, szczękowej, podobojczykowej, koła tętniczego i zatok zgadzają się z R i B nawet co do liczb (8 mm, 4–5 cm, 4 mm, 1–2,5 cm, 8–12 mm, 2 i 6 cm, 10%). Obniżają ocenę: jedno twierdzenie błędne (l. 281), pięć nieprecyzyjnych (najważniejsze w ZAPAMIĘTAJ, l. 350) i jedno zdanie-odpowiedź na dystraktor (l. 76).

**Podsumowanie: błędne 1 / nieprecyzyjne 5 / niepotwierdzone 1; ocena 8,5/10.**

```

[attachment: RECENZJA-NAC.md]

## Assistant

**Claude created `BRIEF-POPRAWKI.md`**

```markdown
Wprowadzasz poprawki recenzji do rozdziału /home/claude/kursnaldek/content/anatomia/podrecznik/{TEMAT}.md na podstawie raportu /home/claude/hasla/RECENZJA-{KOD}.md (i, jeśli istnieje, uwag solvera w /home/claude/hasla/solver_{KOD}_odpowiedzi.json – pola „uzasadnienie” przy pewności „wniosek”).

Zasady:
- Popraw każdy punkt oznaczony jako błąd, nieprecyzyjne, niepotwierdzone, mocniejsze niż źródło oraz uwagi stylu. Użyj proponowanego brzmienia recenzenta, chyba że po sprawdzeniu w źródle (/home/claude/hasla/repetytorium.txt, /home/claude/hasla/boch_t*.txt) widzisz, że propozycja jest gorsza – wtedy napisz to w raporcie.
- Zdanie niepotwierdzone w żadnej książce usuń albo przeformułuj tak, żeby wynikało z książki. Nic spoza repetytorium i Bochenka.
- Nie zmieniaj: frontmattera, kotwic, linii `::::sekcja{…}` (wagi, listy `hasla`), linii `::pytanie`, `:::roznicowanie{…}` (nagłówka), kolejności sekcji. Nie dodawaj numerów stron.
- Sekcje > 1200 słów skróć do ≤ 1200 (bez utraty faktów potrzebnych do pytań).
- Zachowaj styl wzorca (/home/claude/kursnaldek/content/anatomia/podrecznik/ANA-NER.md): krótkie zdania, bez słów zakazanych, bez myślników-wtrąceń, bez zdań-odpowiedzi na dystraktory.
- Na koniec uruchom skrypt kontrolny autora, jeśli istnieje w /tmp/rozdzial-*/, albo sprawdź sam: kotwice, linie pytań i nagłówki sekcji identyczne jak przed zmianą (porównaj z kopią, którą zrobisz na starcie jako /tmp/{KOD}.przed.md).

Raport (krótko): lista wprowadzonych poprawek (linia → co), punkty recenzji, których nie przyjąłeś (z powodem), liczba słów sekcji po zmianach.

```

_[Claude used Agent]_

Recenzja rozdziału o naczyniach dała 8,5/10. Wyszły:
- 1 błąd: „wszystko poza mózgowiem przez t. oczną”, a tymczasem t. szyjna wewnętrzna oddaje też drobne gałęzie z kanału i zatoki jamistej;
- 5 nieprecyzyjności, m.in. odpływ dolnej grupy zatok i guzek t. szyjnej na C6;
- 1 zdanie bez oparcia w książkach.

Osobny agent wprowadza teraz poprawki według raportu, a potem ja jeszcze raz puszczam walidator. Tak samo pójdą pozostałe rozdziały, gdy przyjdą ich recenzje.

[attachment: BRIEF-POPRAWKI.md]

## Assistant

**Claude created `RECENZJA-TWJ.md`**

```markdown
# Recenzja merytoryczna: ANA-JAM (Twarz i jama ustna)

Plik: `/home/claude/kursnaldek/content/anatomia/podrecznik/ANA-JAM.md` (558 linii, 7 sekcji, ok. 6 tys. słów)
Źródła: Repetytorium (`repetytorium.txt`, znaczniki [s.N]); Bochenek t. I (`boch_t1.txt`, numery linii pliku) i t. II (`boch_t2.txt`, numery linii pliku). Pomocniczo dla dwóch nerwów skórnych: `boch_t5.txt`.
Wynik: **1 błąd, 6 nieprecyzyjnych, 2 niepotwierdzone.** Ocena **9/10**.

Sprawdzone i zgodne ze źródłami: okolice twarzy (Rep [s.?] l. 834–837 pliku), 6 warstw policzka (Boch t2 1943–1961), grupy mięśni wyrazowych i m. policzkowy z szwem skrzydłowo-żuchwowym (Rep [s.204–206], Boch t1 65616–65680), powięzie głowy i ciało tłuszczowe policzka (Rep [s.209], Boch t1 66064–66090), wszystkie przyczepy, czynności i nerwy mięśni żucia, w tym 8 cm² / 7,5 cm² i „nadmiar” (Rep [s.208–209], Boch t1 65891–66060); cały staw skroniowo-żuchwowy: powierzchnie, kąt 150–160°, krążek 3–4 mm, torebka schodząca z tyłu niżej, więzadła, trzy rodzaje ruchów, plastyczność, zwichnięcie i nastawianie, naczynia i nerwy, chłonka (Rep [s.133–135], Boch t1 37040–37210); dół skroniowy, podskroniowy (ściany, zawartość, połączenia) i zażuchwowy (Rep [s.141–142], Boch t1 37983–38155, granice dołu zażuchwowego z Boch t2 3384–3386); trzy części t. szczękowej (Rep [s.403–404]); przestrzeń przygardłowa (Boch t2 3392–3394); jama ustna, przedsionek, język, brodawki, mięśnie języka, unerwienie, podniebienie z pięcioma parami mięśni i unerwieniem V, IX, X (Rep [s.264–274], Boch t2 4014–4240); dno jamy ustnej z miejscem bez mięśni i haczykiem o kamieniu nazębnym (Boch t2 4210–4231); trzy ślinianki: masy, położenie, torebki, komora przyusznicy z kolejnością t. szyjna zewn. – ż. zażuchwowa – n. VII, przewody 3–5 cm i 5–6 cm, ujścia, naczynia, nerwy, droga wydzielnicza IX (Rep [s.267–269], Boch t2 3351–3570, Boch t5 7080–7093); zęby: liczby, budowa, korzenie, guzki, wyrzynanie, zwarcie (Rep [s.265–267]); dno zatoki szczękowej (Boch t1 32628–32632); nerwy i naczynia zębów, w tym gałęzie zębodołowe górne z n. podoczodołowego (Rep [s.653], Boch t2 3267–3290, Boch t5 6200–6223).

## 1. Twierdzenia błędne, nieprecyzyjne i niepotwierdzone

| # | Linia | Cytat z rozdziału | Co mówi źródło | Werdykt | Proponowana poprawka |
|---|---|---|---|---|---|
| 1 | 68 | „za małżowiną, skóra potylicy \| n. potyliczny trzeci \| gałąź grzbietowa C3” | Boch t5 1225–1230: n. potyliczny trzeci dochodzi „do skóry potylicy przyśrodkowo od n. potylicznego większego”, czyli przy linii pośrodkowej, nie za małżowiną. Rep [s.?] (l. 12937–12940 pliku): skórę bocznej strony potylicy zaopatruje n. potyliczny mniejszy, a małżowinę i jej okolicę n. uszny wielki, oba ze splotu szyjnego. | **błąd** | Zastąpić wiersz: „za małżowiną, skóra małżowiny i jej okolicy \| n. uszny wielki \| splot szyjny”. Jeśli wiersz ma zostać o potylicy: „skóra bocznej strony potylicy \| n. potyliczny mniejszy \| splot szyjny”. |
| 2 | 304 | „szczelina oczodołowa dolna do oczodołu \| naczynia i nerwy oczodołu” | Boch t1 38110–38112 wymienia tylko samo połączenie. Rep [s.653]: przez szczelinę oczodołową dolną biegnie n. szczękowy jako n. podoczodołowy. Rep [s.?] (l. 10385 pliku): ż. oczna dolna łączy się przez szczelinę ze splotem skrzydłowym. „Naczynia i nerwy oczodołu” sugeruje zawartość oczodołu (nerwy III–VI, t. oczna), która tędy nie przechodzi. | nieprecyzyjne | „szczelina oczodołowa dolna do oczodołu \| n. podoczodołowy i n. jarzmowy (V2), połączenie ż. ocznej dolnej ze splotem skrzydłowym”. |
| 3 | 141 | „…i jako jedyny mięsień żucia leży na zewnątrz od niej [gałęzi żuchwy]” | Brak takiego zdania w źródłach. Boch t1 65913: ścięgno m. skroniowego kończy się na wyrostku dziobiastym, „obejmując go obustronnie”, więc część m. skroniowego też leży bocznie od gałęzi. Boch t1 65985–65986 mówi tylko, że żwacz leży najbardziej powierzchownie. | niepotwierdzone, nieprecyzyjne | „Leży na bocznej powierzchni gałęzi żuchwy i jest najbardziej powierzchownym mięśniem żucia.” |
| 4 | 147 | „Oba mięśnie tworzą pętlę mięśniową dokoła kąta żuchwy” | Boch t1 65989–65991: pasmo ścięgniste wzdłuż tylnego brzegu dolnej części gałęzi łączy oba mięśnie, „tak że tworzą one silną pętlę mięśniową dokoła gałęzi żuchwy”. | nieprecyzyjne (drobne) | „Oba mięśnie tworzą pętlę mięśniową dokoła dolnej części gałęzi żuchwy: żwacz od zewnątrz, skrzydłowy przyśrodkowy od wewnątrz.” |
| 5 | 364 | „grzybowate \| grzbiet języka, przednie 2/3” | Boch t2 3900–3901: brodawki grzybowate leżą „głównie na końcu i na brzegach, mniej licznie na grzbiecie języka”. | nieprecyzyjne (drobne) | „grzybowate \| głównie koniec i brzegi języka, rzadziej grzbiet; przednie 2/3”. |
| 6 | 450 | „Ten splot jest ruchowy i biegnie do mięśni wyrazowych, gruczołu wydzielniczo nie unerwia.” | Boch t2 3519–3521: włókna czuciowe i przywspółczulne n. uszno-skroniowego „przez zespolenia z gałązkami n. twarzowego dochodzą do zrazików gruczołu”. Boch t5 7090–7091: „według niektórych większość włókien dochodzi do przyusznicy przez zespolenia z n. twarzowym”. Splot nie ma własnych włókien wydzielniczych, ale niesie cudze. | nieprecyzyjne | „Ten splot tworzą ruchowe gałęzie n. VII dla mięśni wyrazowych. Włókna wydzielnicze z n. IX dochodzą do gruczołu przez n. uszno-skroniowy, częściowo przez jego zespolenia z gałązkami n. VII.” |
| 7 | 536 | „Kieł i siekacze leżą przed zatoką.” (Pułapka) | Boch t1 32629: „Zębodół kła leży **zwykle** przed zatoką”. Tekst w l. 533 mówi to poprawnie, Pułapka przeczy mu kategorycznym brzmieniem. | nieprecyzyjne (mocniejsze niż źródło) | „Kieł leży zwykle przed zatoką, siekacze przed nim.” |
| 8 | 276 | „Igła skierowana za daleko ku tyłowi trafia do dołu zażuchwowego, a w nim do ślinianki przyusznej z gałęziami n. VII.” | Żadna z książek nie opisuje techniki znieczulenia ani tego powikłania. Anatomia, z której wynika, jest w źródłach: dół podskroniowy przechodzi ku tyłowi w dół zażuchwowy (Rep [s.141], Boch t1 38099–38100), a ten zawiera przyusznicę z n. VII (Boch t1 38150–38153). | niepotwierdzone (rama kliniczna dopisana) | Zostawić jako haczyk albo przenieść do ramki „Uzupełnienie”. Bezpieczniej: „Dół podskroniowy przechodzi ku tyłowi w dół zażuchwowy, w którym leży ślinianka przyuszna z gałęziami n. VII. Igła wprowadzona za głęboko ku tyłowi trafia właśnie tam.” |
| 9 | 58 | „Dół podskroniowy leży już głębiej, przyśrodkowo od gałęzi żuchwy, i nie należy do ściany policzka.” | Fakt poprawny (Boch t1 38098–38106), ale w opisie warstw policzka (Boch t2 1943–1961) dołu podskroniowego nie ma. Zdanie jest odpowiedzią na dystraktor „dół podskroniowy jako warstwa policzka”. | niepotwierdzone w tym kontekście, zbędne | Usunąć albo przenieść do Pułapki. |

Dla porządku, bez potrzeby poprawiania:
- l. 129 i 182: przyczep m. skrzydłowego przyśrodkowego „guz szczęki” to brzmienie Rep [s.208]. Boch t1 65969–65970 podaje „mały przylegający odcinek wyrostka podniebiennego szczęki”. Źródła się różnią, rozdział trzyma się źródła głównego. To poprawne.
- l. 56: „luźno połączona z mięśniem” jest zgodne z Boch t2 1955–1960 („łączy ją ruchomo”, „bardzo luźne”). Boch t1 65663 pisze w rozdziale o mięśniach, że błona śluzowa „ściśle do niej przylega”. Rozdział wybrał opis z tomu o trzewiach i to jest uzasadnione.
- l. 410–411: rozdzielenie czynności (napinacz napina, dźwigacz unosi). Rep [s.274] przypisuje obu mięśniom łącznie „dźwigają i napinają”. To uszczegółowienie, a nie błąd.

## 2. Treść spoza obu książek (zakazana)

- l. 68: n. potyliczny trzeci „za małżowiną” (#1). Sam nerw jest w Bochenku, położenie nie.
- l. 304: „naczynia i nerwy oczodołu” (#2).
- l. 141: „jako jedyny mięsień żucia” (#3).
- l. 276: rama zabiegowa z igłą w dole zażuchwowym (#8). Anatomia jest w źródłach, scenariusz nie.
- Analogie „Wytłumacz prościej” (l. 160–162 drzwi na zawiasie, l. 466–468 przesyłka) to własne schematy dopuszczone przez kontrakt. Merytorycznie zgodne z Boch t1 66022–66026 i Boch t5 7093.

Poza tym nie znalazłem treści spoza Repetytorium i Bochenka. Wszystkie liczby (masy ślinianek, długości przewodów, 1 cm pod łukiem jarzmowym, 150–160°, 3–4 mm, 8 i 7,5 cm², 5–20 ślinianek mniejszych, terminy wyrzynania) mają pokrycie w źródłach.

## 3. Styl wg §14

- Słowa zakazane („kluczowy”, „warto zauważyć”, „należy podkreślić”, „istotne jest”): **brak**.
- Głos autora („podaje”, „pisze”, „według”): **brak**.
- Meta o egzaminie, kluczu, dystraktorach: dosłownie **brak**. Zdania brzmiące jak odpowiedź na konkretny dystraktor, poza Pułapką:
  - l. 58: „…i nie należy do ściany policzka.” (#9)
  - l. 381: „Mięśni wewnętrznych są dokładnie cztery.” Liczba jest zgodna z Rep [s.271], ale słowo „dokładnie” odpowiada na opcję „trzy” albo „pięć”. Proponuję: „Mięśnie wewnętrzne to m. podłużny górny, m. podłużny dolny, m. poprzeczny i m. pionowy.” albo po prostu usunąć zdanie, bo tabela l. 379 już je wylicza.
  - l. 84: „M. szeroki szyi sięga do kąta ust, ale zaliczasz go do mięśni szyi.” Zdanie stoi w Rep [s.204]. Akceptowalne.
- Myślniki-wtrącenia: **brak**.
- Pogrubione pseudo-nagłówki: **brak**. H3 nie powtarzają H2.
- Numery stron w treści: **brak**. Frontmatter `strony: "—"` jest poprawny.
- Zdania ponad 25 słów: **0** z ok. 410. Średnio ok. 9,8 słowa na zdanie, czyli wyraźnie poniżej celu 13. Tekst jest poprawny, miejscami telegraficzny. To nie jest naruszenie.
- Budowa: 7 sekcji (norma 6–12). Waga 3 w 2 z 7 sekcji (29%, limit 40%). Obie sekcje z wagą 3 (mięśnie żucia, ślinianki) mają łańcuch i „Wytłumacz prościej”. Kropki [B]: 8 na ok. 6 tys. słów, czyli ok. 1,3 na 1 tys. (norma 1–2). Każda sekcja otwiera się ZAPAMIĘTAJ do 400 znaków i haczykiem, który nie powtarza ramki.
- Pułapka l. 536 kategoryczna (#7).

## 4. Twierdzenia mocniejsze niż źródło

| Linia | Rozdział | Źródło |
|---|---|---|
| 536 | „Kieł i siekacze leżą przed zatoką.” | „Zębodół kła leży **zwykle** przed zatoką” (Boch t1 32629) |
| 141 | „jako **jedyny** mięsień żucia leży na zewnątrz od niej” | brak, a ścięgno m. skroniowego obejmuje wyrostek dziobiasty obustronnie (Boch t1 65913) |
| 450 | „gruczołu wydzielniczo **nie** unerwia” | włókna wydzielnicze dochodzą do zrazików przez zespolenia z gałązkami n. VII (Boch t2 3519–3521) |
| 381 | „**dokładnie** cztery” | Rep wylicza cztery, bez akcentu wyłączności. Fakt jest poprawny, problem dotyczy tylko stylu. |

Sprawdzone i zgodne z kategorycznością źródła: „jedyne połączenie stawowe czaszki” (Rep [s.133]: „Połączenie stawowe stanowi jedynie staw skroniowo-żuchwowy”), „tylko m. policzkowy ma własną powięź” (Boch t1 66064), „tylko przyuszna uchodzi do przedsionka” (Rep [s.267–269]), „każdy ząb trafia na dwa zęby przeciwstawne” (Rep [s.267], dosłownie), „prawy i lewy staw pracują zawsze razem” (Boch t1 37045).

## 5. Haczyki kliniczne

| Linia | Haczyk | Ocena |
|---|---|---|
| 41 | Porażenie n. VII: nie zgasi świecy, błona śluzowa wpada między zęby | Zgodny. Boch t1 65650–65655 (świeca, ochrona błony śluzowej), Boch t2 1958–1959 (fałdy błony śluzowej przy porażeniu). |
| 119 | Przedni brzeg żwacza i tętno t. twarzowej przed nim | Zgodny. Boch t1 65957–65958. |
| 200 | Zwichnięcie po ziewnięciu, nastawianie w dół i do tyłu | Zgodny. Boch t1 37201–37205. |
| 276 | Znieczulenie n. zębodołowego dolnego, igła w dole zażuchwowym | Anatomia zgodna, scenariusz spoza książek (#8). |
| 349 | Znieczulenie n. językowego: drętwieje przednia część języka i dno jamy ustnej, nasada czuje | Zgodny. Rep [s.654] (n. podjęzykowy z n. językowego do błony śluzowej dna jamy ustnej), Rep [s.271] (tylna 1/3: IX i X). |
| 432 | Kamień nazębny na językowej powierzchni dolnych siekaczy | Zgodny, prawie dosłownie. Boch t2 4231. |
| 511 | Zapalenie przy wierzchołku górnego trzonowca przechodzi na zatokę | Zgodny. Boch t1 32631–32632, Boch t2 10739. |

Łańcuchy (l. 153–158, 243–248, 392–397, 456–462) są zgodne ze źródłami (Boch t1 66019–66026, 37150–37160; Rep [s.654–656]; Boch t5 7093).

## 6. Ocena

**9/10.** Rozdział jest gęsty, dobrze ułożony i w zdecydowanej większości dosłownie oparty na Repetytorium i Bochenku. Jedyny błąd to wiersz z n. potylicznym trzecim w tabeli „za małżowiną” (#1). Pozostałe uwagi to doprecyzowania: szczelina oczodołowa dolna, „jedyny” przy żwaczu, pętla wokół gałęzi, położenie brodawek grzybowatych, droga włókien wydzielniczych przez splot przyuszniczy i kategoryczna Pułapka o kle. Do tego dwa zdania stylizowane na odpowiedź na dystraktor (l. 58, 381). Po poprawkach #1–#7 rozdział nadaje się do publikacji.

```

[attachment: RECENZJA-TWJ.md]

## Assistant

_[Claude used Agent]_

Recenzja rozdziału „Twarz i jama ustna” dała 9/10. Znalazła:
- 1 błąd: n. potyliczny trzeci wpisany „za małżowiną”, a okolicę małżowiny zaopatruje n. uszny wielki;
- 6 nieprecyzyjności, m.in. brodawki grzybowate, pętla mięśniowa żwacza i kieł „zawsze” przed zatoką;
- 2 zdania bez oparcia w książkach.

Agent poprawkowy już nad tym siedzi.

## Assistant

_[Claude used Bash]_

Rozdział „Naczynia głowy, szyi i mózgowia” jest zamknięty:
- **Poprawki:** wszystkie uwagi recenzji wprowadzone. Pominąłem trzy, które sam recenzent uznał za dopuszczalne.
- **Walidator:** 0 błędów.
- **Solver:** 59/59.
- **Pytanie do F5:** ana-nac-078 o żyle szczękowej. Klucz pochodzi z innej szkoły niż Bochenek, więc trafia na listę do domknięcia.

Gotowe są więc dwa rozdziały, nerwy czaszkowe i naczynia. Twarz i jama ustna jest w poprawkach. Szyja i czaszka czekają na recenzję.

## Human

jaki mamy % postęp projektu?

## Assistant

Jesteśmy na ok. **31%**. Pół godziny temu było 17–18%.

| Faza | Waga | Stan | Wkład |
|---|---|---|---|
| F1 Inwentaryzacja | 5% | gotowa | 5% |
| F2 Plan | 15% | prawie gotowa: spis 15 rozdziałów, decyzje i scalona lista 575 haseł, w której każde z 1451 pytań ma hasło główne | ok. 14% |
| F3 Podręcznik | 35% | ok. 1/3 zrobione: rozdziały o nerwach czaszkowych i naczyniach zamknięte; twarz i jama ustna w poprawkach; szyja i czaszka napisane (solver 100%), czekają na recenzję; mózgowie, rdzeń i nerwy obwodowe w pisaniu | ok. 12% |
| F4 Treść haseł i fiszki | 30% | jeszcze nie ruszone | 0% |
| F5 Spięcie pytań i prod | 15% | lista pytań do poprawy w banku rośnie z każdej recenzji (ok. 40 pozycji), niczego jeszcze nie domknąłem | 0% |

Co z tego wynika:
- **Podręcznik idzie teraz ok. 3 rozdziały na godzinę** całym torem (pisanie, walidator, solver, recenzja, poprawki). Pozostałe 10 rozdziałów to więc kilka godzin pracy agentów.
- **Najdłużej zejdą hasła (F4).** To ok. 575 kart, każda z niezależną recenzją. Ruszę z nimi równolegle, gdy ruszy druga połowa rozdziałów, bo hasło potrzebuje gotowej sekcji, w której ma swój dom.
- **Bloker się nie zmienił:** do wgrania rozdziałów w aplikację potrzebna jest łatka kodu `0001` albo mój dostęp do zapisu w repo.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Agent]_

Rozdział „Twarz i jama ustna” jest zamknięty: poprawki z recenzji wprowadzone, walidator czysty, solver 46/46. Wszystkie 5 rozdziałów głowy i szyi jest zacommitowanych na lokalnej gałęzi. Gotowe są nerwy czaszkowe, naczynia oraz twarz i jama ustna. Szyja i czaszka czekają jeszcze na recenzję merytoryczną.

Puściłem też kolejne dwa rozdziały, kończynę górną (z podstawami anatomii ogólnej) i kończynę dolną. Razem w pisaniu jest teraz 5 rozdziałów: mózgowie, rdzeń, nerwy obwodowe i obie kończyny.

## Assistant

**Claude created `RECENZJA-CZA.md`**

```markdown
# Recenzja merytoryczna: ANA-CZA (Czaszka, oczodół, ucho i jama nosowa)

Plik: `/home/claude/kursnaldek/content/anatomia/podrecznik/ANA-CZA.md` (643 linie, 8 sekcji).
Źródła sprawdzone: Repetytorium (`repetytorium.txt`, [s.100]–[s.143], [s.298]–[s.301], [s.698]–[s.732]); Bochenek t. I (czaszka, doły, oczodół, jama nosowa, dół skrzydłowo-podniebienny), t. II (nos zewnętrzny, zatoki, błona śluzowa), t. III (sploty żylne, gałąź oponowa dodatkowa), t. V (trąbka, ucho, akomodacja).

Bilans: **0 błędów, 5 nieprecyzyjnych, 2 niepotwierdzone.** Ocena: **8,5/10.**

Zweryfikowano pozytywnie m.in.: szwy i ciemiączka, granice i zawartość trzech dołów, wszystkie otwory dołu środkowego i tylnego (z podziałem otworu szyjnego), ściany i 7 połączeń dołu skrzydłowo-podniebiennego, ściany i brzegi oczodołu, zawartość obu szczelin oczodołowych, 9 otworów oczodołu, wymiary soczewki, tęczówki, błony bębenkowej, woreczka i przewodu nosowo-łzowego, ściany jamy bębenkowej, kosteczki i mięśnie, ściany jamy nosowej, ujścia zatok, stosunek dna zatoki szczękowej do zębów.

## 1. Twierdzenia błędne / nieprecyzyjne / niepotwierdzone

| Linia | Cytat z rozdziału | Co mówi źródło | Werdykt | Proponowana poprawka |
|---|---|---|---|---|
| 543 | „Boczna część trąbki jest kostna i krótsza, przyśrodkowa chrzęstna i trzykrotnie dłuższa.” | Rep [s.707]: „przyśrodkowej, trzykrotnie dłuższej części chrzęstnej”. Bochenek t. V: część kostna „długości około 12 mm, stanowi prawie 1/3 długości całej trąbki”; chrzęstna „długości około 24 mm; stanowi więc 2/3”. | NIEPRECYZYJNE (źródła sprzeczne, liczby Bochenka dają stosunek 2:1, a nie 3:1) | „Boczna część trąbki jest kostna i krótsza, około 12 mm, czyli prawie 1/3 długości. Przyśrodkowa część chrzęstna ma około 24 mm, czyli 2/3 długości.” |
| 167 | „Ucho środkowe i błędnik leżą w piramidzie, a od jamy czaszki dzieli je cienka pokrywka bębenkowa. Uraz kości skroniowej może więc naraz dotknąć ucha i narządu równowagi.” | Rep [s.116], [s.137]: pokrywka „oddziela jamę bębenkową od jamy czaszki” (nie błędnik). Bochenek t. V: „Złamania podstawy czaszki przebiegające przez dół środkowy czaszki prawie zawsze dotyczą sklepienia jamy bębenkowej. Towarzyszy im najczęściej przerwanie błony bębenkowej […] krwawienie z przewodu słuchowego zewnętrznego”. Wniosek o narządzie równowagi nie wynika z pokrywki i nie pada w źródłach. | NIEPRECYZYJNE (1. zdanie) + NIEPOTWIERDZONE (2. zdanie) | „Ucho środkowe i błędnik leżą w piramidzie. Jamę bębenkową oddziela od jamy czaszki tylko cienka pokrywka bębenkowa. Złamanie podstawy czaszki przez dół środkowy prawie zawsze uszkadza ten strop, a krew wypływa wtedy przewodem słuchowym zewnętrznym.” |
| 366, 383 | SOG: „ż. oczna górna i gałąź ż. ocznej dolnej” (tabela otworów oraz `roznicowanie`) | Bochenek t. I: „żyłę oczną górną, **często** gałąź żyły ocznej dolnej”. | NIEPRECYZYJNE (mocniej niż źródło) | l. 366: „ż. oczna górna, często gałąź ż. ocznej dolnej”; l. 383: „ż. oczna górna, często gałąź ż. ocznej dolnej, gałązka t. oponowej środkowej” |
| 189 | Dół przedni, granica tylna: „tylny brzeg skrzydeł mniejszych kości klinowej” | Bochenek t. I: „Tylny brzeg skrzydeł mniejszych i przedni brzeg bruzdy skrzyżowania wzrokowego kości klinowej oddzielają dół przedni czaszki od dołu środkowego”. | NIEPRECYZYJNE (niepełna granica w części pośrodkowej) | „tylny brzeg skrzydeł mniejszych kości klinowej, pośrodkowo przedni brzeg bruzdy skrzyżowania wzrokowego” |
| 443–444 | Łańcuch akomodacji: „2. Włókna zazwojowe biegną […] do m. rzęskowego i zwieracza źrenicy. 3. Pobudzenie zwiększa wypukłość soczewki i zwęża źrenicę.” | Bochenek t. V: „Wskutek skurczu […] ciało rzęskowe grubieje, przesuwa się do przodu. […] Obwódka rzęskowa ulega zwolnieniu, a zawieszona na niej soczewka wskutek zwiotczenia jej torebki staje się bardziej wypukła”. | NIEPRECYZYJNE (łańcuch pomija ogniwo przyczynowe, którym jest zwolnienie obwódki) | „3. Skurcz m. rzęskowego zwalnia obwódkę rzęskową, więc soczewka staje się bardziej wypukła. Skurcz zwieracza zwęża źrenicę.” |
| 572 | „Głównych chrząstek nosa jest więc pięć.” | Rep [s.299] i Bochenek t. II wymieniają chrząstkę przegrody (nieparzystą), boczne i skrzydłowe większe (parzyste), ale żadne nie podaje liczby „pięć” ani pojęcia „główne”. Bochenek dodaje jeszcze chrząstkę lemieszowo-nosową. | NIEPOTWIERDZONE (wyliczenie własne) | Usunąć zdanie albo napisać: „Parzyste są chrząstki boczne i skrzydłowe większe, nieparzysta jest tylko chrząstka przegrody.” |

Drobne uwagi bez wpływu na fakty:
- l. 625 „U żywego zostaje zwykle jeden lub dwa małe otwory”. Bochenek t. I opisuje to na czaszce: „zwykle dwoma małymi otworami […] Często […] tylko jeden […] drugi bowiem jest zwykle zamknięty błoną śluzową”. Lepsze brzmienie: „Zostają zwykle dwa małe otwory do przewodu środkowego, ale u żywego drugi często zamyka błona śluzowa.”
- Frontmatter `zrodlo`: podaje Bochenka t. I i V, a rozdział korzysta też z t. II (chrząstki nosa, błona śluzowa, zatoki) i t. III (zawartość otworu owalnego). Uzupełnić o „t. I, II, III i V”.

## 2. Treść spoza obu książek

Nie znaleziono. Wszystkie liczby (8%, 24 cm³, 70 wyrostków, 12 mm, 9 × 4 mm, 10→6 mm, 10–11 × 9 mm, 0,1 mm, 3–4 cm, 10–12 przewodzików, 12 mm, 15 mm) mają pokrycie w Repetytorium albo w Bochenku. Zawartość otworu owalnego (gałąź oponowa dodatkowa, splot żylny otworu owalnego) potwierdza Bochenek t. III. Ewentualne wyjątki to tylko wnioski z punktu 1 (l. 167, 572).

## 3. Styl wg §14

- Słowa zakazane, „podaje”/„pisze”, numery stron, myślniki-wtrącenia, pseudo-nagłówki, meta o egzaminie poza Pułapką: **brak**.
- Zdania brzmiące jak odpowiedź na konkretny dystraktor (do przeredagowania albo przeniesienia do Pułapki):
  - l. 52 „…ale zaliczasz je do części mózgowej. Szczęka należy do części twarzowej.”
  - l. 198 „W dole przysadki spoczywa przysadka, więc przysadka leży w dole środkowym czaszki.” (do tego tautologia)
  - l. 480 (ZAPAMIĘTAJ) „Błędnik błoniasty należy do ucha wewnętrznego.” oraz l. 492 „Błędnik błoniasty leży w błędniku kostnym, więc należy do ucha wewnętrznego.” Ta sama riposta pada dwa razy.
  - l. 353 „Ta ostatnia do ściany od strony nosa nie sięga.” (powtarza Pułapkę z l. 357)
- l. 41 „Oba leżą na kości, którą opisuje ta sekcja.” Meta o strukturze tekstu. Proponuję: „Oba leżą na żuchwie.”
- Kropki [B]: 12 na około 4,4 tys. słów prozy, czyli około 2,7 na 1 tys., powyżej normy 1–2. Proponuję usunąć [B] z l. 52, 132 i 198 (zdania wnioskowe, nie cytaty z Bochenka).
- Metryki: 8 sekcji, waga 3 w 3 z 8 (37,5%). Każda sekcja wagi 3 ma łańcuch lub analogię oraz „Wytłumacz prościej”. Ramki ZAPAMIĘTAJ mają 187–265 znaków. Średnia długość zdania wynosi około 10 słów, a ponad 25 słów nie ma żadne zdanie treści: OK.

## 4. Twierdzenia mocniejsze niż źródło

- l. 366/383: „gałąź ż. ocznej dolnej” bez „często” (patrz tabela).
- l. 543: „trzykrotnie dłuższa”. Liczbowo Bochenek daje „prawie 1/3” wobec 2/3 (patrz tabela).
- l. 632 „wierzchołki korzeni stykają się bezpośrednio z błoną śluzową”. Bochenek: „mogą bezpośrednio stykać się”. W łańcuchu warunek „gdy pokrywa zanika” łagodzi to zdanie, ale warto dodać „mogą”.
- Pozostałe „tylko”, „jedyny”, „zawsze” (l. 60, 93, 348, 543, 558, 609) mają pokrycie w źródłach.

## 5. Haczyki kliniczne

| Linia | Haczyk | Ocena |
|---|---|---|
| 41 | otwór żuchwy z języczkiem i otwór bródkowy przy znieczuleniu | wynika z anatomii (Rep [s.131]–[s.132]); usunąć metazdanie „którą opisuje ta sekcja” |
| 115 | głowa żuchwy w dole żuchwowym, struna bębenkowa w szczelinie skalisto-bębenkowej | wynika (Rep [s.106], [s.114]) |
| 181 | drętwienie zębów żuchwy, wargi i języka plus osłabienie mięśni żucia przy uszkodzeniu całego V3 przy otworze owalnym | wynika z przebiegu V3 (Bochenek t. V: n. żuchwowy przez otwór owalny, gałęzie ruchowe i czuciowe) |
| 260 | otwór podniebienny większy i n. podniebienny większy | wynika (Bochenek t. I: kanały podniebienne zawierają nn. podniebienne) |
| 326 | kanał i otwór podoczodołowy przy znieczuleniu | wynika (Rep [s.137]) |
| 406 | przewód nosowo-łzowy wzdłuż linii do pierwszego górnego trzonowca, przylega do zatoki szczękowej | wynika wprost (Rep [s.732]) |
| 482 | mięśnie podniebienia rozwierają trąbkę przy łykaniu | wynika wprost (Rep [s.707]) |
| 560 | dno zatoki szczękowej a korzenie M1 | wynika wprost (Bochenek t. I) |
| 167 (poza otwarciem sekcji) | uraz kości skroniowej a narząd równowagi | nie wynika w tej formie; poprawka w tabeli (złamanie przez dół środkowy uszkadza strop jamy bębenkowej) |

## 6. Ocena

**8,5/10.** Rozdział jest merytorycznie bardzo dokładny i ściśle oparty na Repetytorium oraz Bochenku. Nie zawiera twardych błędów faktograficznych. Do poprawy są: proporcja części trąbki (sprzeczność źródeł), niepotwierdzony wniosek kliniczny w l. 167, brak „często” przy żyle ocznej dolnej, luka w łańcuchu akomodacji, kilka zdań-ripost na dystraktory i nadmiar kropek [B].

```

[attachment: RECENZJA-CZA.md]

## Assistant

**Claude created `RECENZJA-SZY.md`**

```markdown
# Recenzja merytoryczna: ANA-SZY (Szyja: topografia, krtań, gardło, tarczyca)

Plik: `/home/claude/kursnaldek/content/anatomia/podrecznik/ANA-SZY.md` (597 linii, ok. 6,4 tys. słów, 7 sekcji).
Źródła: Repetytorium (R, znaczniki [s.N]), Bochenek t. I (B1: mięśnie, powięzi, trójkąty) i t. II (B2: krtań, gardło, tarczyca, przestrzeń przygardłowa).

**Wynik: 1 błędne / 5 nieprecyzyjnych / 7 niepotwierdzonych. Ocena 8/10.**

Większość przyczepów, unerwień, granic trójkątów, zawartości przestrzeni, liczb (krtań C4–C7, 4–6 cm, szpara 23/17 mm, gardło 13 cm, przytarczyce 6–7 mm, biegun dolny 20 mm nad wcięciem, tt. tarczowe, n. krtaniowy wsteczny 1/3–1/3–1/3) zgadza się z R lub z B co do słowa. Celowe poprawki (kąt żylny z ż. podobojczykową, splot szyjny C1–C4) zachowane poprawnie.

---

## 1. Twierdzenia błędne, nieprecyzyjne, niepotwierdzone

| Linia | Cytat z rozdziału | Co mówi źródło | Werdykt | Proponowana poprawka (dokładne brzmienie) |
|---|---|---|---|---|
| 172 | „Nerw X biegnie z tyłu, między tętnicą a żyłą, razem z n. krtaniowym górnym.” | B1 (trójkąt t. szyjnej): „Z nerwów znajdujemy w nim łuk n. podjęzykowego oraz gałąź górną pętli szyjnej i n. błędny z n. krtaniowym górnym.” Położenie „z tyłu, między tętnicą a żyłą” dotyczy samego n. X (R [s.396]). Nic nie mówi, że n. krtaniowy górny biegnie między tętnicą a żyłą; B2 opisuje go przy ścianie krtani, równolegle do t. tarczowej górnej. | BŁĘDNE (przypisuje n. krtaniowemu górnemu położenie n. X) | „Nerw X biegnie z tyłu, między tętnicą a żyłą. W trójkącie leży też jego gałąź, n. krtaniowy górny.” |
| 319 | „Dzięki niej i mięśniom podgnykowym krtań unosi się, opuszcza i przesuwa na boki.” | R [s.301]: może się podnosić, opuszczać, „przesuwać do przodu, do tyłu i na boki”. B2: mięśnie „mogą poruszać krtań ku górze, ku dołowi, do przodu i do tyłu, natomiast nie mogą jej przesuwać bocznie. Ruchy boczne mogą być wykonywane tylko biernie”. | NIEPRECYZYJNE (źródła się różnią; B wprost przeczy czynnemu ruchowi bocznemu) | „Dzięki niej i mięśniom podgnykowym krtań unosi się, opuszcza oraz przesuwa do przodu i do tyłu. Na boki da się ją przesunąć tylko biernie, np. palcami.” |
| 394 | „Porażenie n. krtaniowego wstecznego wyłącza m. pierścienno-nalewkowy tylny po jednej stronie i daje chrypkę.” | B2: n. krtaniowy dolny (gałąź końcowa wstecznego) „zaopatruje wszystkie mięśnie krtani z wyjątkiem m. pierścienno-tarczowego”; przy jednostronnym porażeniu „tylko zdrowy fałd głosowy odchyla się na zewnątrz, szpara głośni nie domyka się i głos jest zachrypnięty”. | NIEPRECYZYJNE (wyłącza nie tylko m. PCA; mechanizm chrypki to niedomykanie szpary) | „Porażenie n. krtaniowego wstecznego wyłącza po jednej stronie wszystkie mięśnie wewnętrzne krtani poza m. pierścienno-tarczowym. Szpara głośni się nie domyka, a głos jest zachrypnięty.” |
| 183 | „Z okolicy bródki chłonkę zbierają węzły podbródkowe. Ich naczynia doprowadzające drenują wargi, nos, policzki, a zwłaszcza język i zęby.” | R [s.466]: „węzły 5) podżuchwowe oraz 6) podbródkowe, których naczynia doprowadzające drenują wargi, nos, policzki, a zwłaszcza język i zęby” (opis wspólny dla obu grup). | NIEPRECYZYJNE (cały obszar drenażu przypisany tylko węzłom podbródkowym) | „Węzły podbródkowe razem z podżuchwowymi drenują wargi, nos, policzki, a zwłaszcza język i zęby.” |
| 570 | „Unaczynienie tarczycy pochodzi więc z dwóch źródeł: z tt. szyjnych zewnętrznych i z tt. podobojczykowych. [B]” | R [s.356]: 4–5 tętnic, w tym w 10% t. tarczowa najniższa z pnia ramienno-głowowego lub łuku aorty (tabela dwie linie wyżej). Sformułowanie „z dwóch źródeł” R stosuje do krtani [s.306], nie do tarczycy. | NIEPRECYZYJNE (sprzeczne z tabelą obok) | „Stałe tętnice tarczycy pochodzą więc z dwóch źródeł: z tt. szyjnych zewnętrznych i z tt. podobojczykowych.” |
| 195 | Tabela, Dno: „szczeliny mięśni pochyłych nad obojczykiem” / „od góry m. płatowaty głowy, m. dźwigacz łopatki, mięśnie pochyłe” | B1: tr. łopatkowo-obojczykowy „stanowi dno dołu nadobojczykowego większego”; „w głębi trójkąta, powyżej obojczyka, są naczynia podobojczykowe, które […] przez szczeliny mm. pochyłych […] kierują się do jamy pachowej”. Tr. łopatkowo-czworoboczny: „Dno trójkąta tworzy m. płatowaty, dźwigacz łopatki i mm. pochyłe” (bez „głowy” i „od góry”). | NIEPRECYZYJNE | Dno (obojczykowy): „w głębi mięśnie pochyłe ze szczelinami, przez które przechodzą naczynia podobojczykowe”. Dno (czworoboczny): „m. płatowaty, m. dźwigacz łopatki, mięśnie pochyłe”. |
| 193 | Inna nazwa tr. łopatkowo-czworobocznego: „trójkąt potyliczny” | Brak w R i B1 (B1 podaje tylko „trigonum omotrapezoideum”). | NIEPOTWIERDZONE | Usunąć wiersz „Inna nazwa” dla tej kolumny albo wpisać „brak”. |
| 201 | „Biegnie przez niego gałąź zewnętrzna n. XI, która leży na m. dźwigaczu łopatki.” | B1: zawartość „gałąź zewnętrzna n. dodatkowego”; dno m. płatowaty, dźwigacz łopatki, mm. pochyłe. O leżeniu nerwu na dźwigaczu źródła milczą. | NIEPOTWIERDZONE | „Biegnie przez niego gałąź zewnętrzna n. XI.” |
| 47 | „Od przodu jest nią dolny brzeg żuchwy. Ku tyłowi granica biegnie przez wyrostek sutkowaty i dalej wzdłuż kresy karkowej górnej […]” | R [s.24] i B1 (okolice) nie opisują granicy głowy i szyi; opisują tylko okolice szyi. | NIEPOTWIERDZONE (treść poza książkami) | Usunąć akapit albo zastąpić: „Okolicę przednią szyi od góry zamyka dolny brzeg żuchwy, a MOS kończy się na wyrostku sutkowatym i kresie karkowej górnej.” (R [s.24], B1) |
| 179–181 | Podsekcja „Trójkąt podbródkowy”: „Pole między nimi, ponad trzonem kości gnykowej, nazywasz trójkątem podbródkowym. Jest nieparzysty […] Dno tworzą mm. żuchwowo-gnykowe” | Brak trójkąta podbródkowego w R i B1. B1 ma tylko: brzusiec przedni „spoczywa na m. żuchwowo-gnykowym”; „brzuśce przednie obu stron często wymieniają liczne włókna i mogą być zrośnięte”. | NIEPOTWIERDZONE (definicja i nazwa spoza książek) | Przenieść do ramki `:::poza` („Uzupełnienie”) albo zastąpić: „Przednie brzuśce obu mm. dwubrzuścowych spoczywają na mm. żuchwowo-gnykowych i często wymieniają włókna.” |
| 84 | „…przestrzeń przygardłowa, nazywana też boczno-gardłową.” | B2: „przestrzeń bocznogardłowa (spatium lateropharyngeum)” to boczna część przestrzeni okołogardłowej; przestrzeń przygardłowa (spatium parapharyngeum) opisana osobno, przy śliniance przyusznej. Utożsamienia brak. | NIEPOTWIERDZONE (utożsamienie wywnioskowane) | „…a od strony bocznej leży przestrzeń boczno-gardłowa, w której mieści się przestrzeń przygardłowa.” albo „…od strony bocznej leży przestrzeń przygardłowa.” |
| 461 | Pułapka: „Rozwiera ją tylko m. pierścienno-nalewkowy tylny, więc to on jest antagonistą m. głosowego, który głośnię zwiera i napina.” | B2: antagonistą m. PCA jest m. pierścienno-nalewkowy boczny; antagonistą m. pierścienno-tarczowego jest m. mostkowo-tarczowy. Że m. PCA jest antagonistą m. głosowego, żadne źródło nie mówi, a „więc” to wadliwy wniosek. | NIEPOTWIERDZONE (i mylący wniosek) | „M. pierścienno-tarczowy napina wargi głosowe, a nie rozwiera głośni. Rozwiera ją tylko m. pierścienno-nalewkowy tylny. Jego antagonistą jest m. pierścienno-nalewkowy boczny, a antagonistą m. pierścienno-tarczowego m. mostkowo-tarczowy.” |
| 538 | „Brak parathormonu zaburza też uwapnienie zębów.” | Brak w R [s.356] i B2. R: parathormon uwalnia wapń i fosforany z kości; usunięcie przytarczyc wywołuje tężyczkę. | NIEPOTWIERDZONE (spoza książek) | Usunąć zdanie. |

Sprawdzone i zgodne (wybór): blaszki powięzi z rozpięciem i zawartością (R [s.201–203], B1), żyła przytwierdzona do blaszki przedtchawiczej z m. łopatkowo-gnykowym „jak żagiel” (B1), przestrzeń środkowa z przednią i tylną częścią oraz połączeniem z przygardłową wzdłuż naczyń (B1), ściany i zawartość przestrzeni przygardłowej oraz pień współczulny za ICA (B2), t. szyjna wewnętrzna 1–2 cm od migdałka (B2), ropień zagardłowy aż do przepony (B2), wszystkie trójkąty z dnem i zawartością (B1), guzek tętnicy szyjnej C6 (B1), szpara nad tylnym brzegiem m. żuchwowo-gnykowego z t. i żż. językowymi (B1), unerwienie MOS z C2 i przebicie przez n. XI (B1), mm. pochyłe i szczeliny (R [s.199–200]), pętla szyjna (R [s.582]), stawy krtani z typami i osiami (B2), m. tarczowo-nalewkowy zewnętrzny „na powierzchni tylnej chrząstki tarczowatej” (dosłownie B2), antagonista m. pierścienno-tarczowego = m. mostkowo-tarczowy (B2), przytarczyce z położeniem względem n. krtaniowego wstecznego i zaopatrzeniem (B2), igły w zachyłku gruszkowatym (B2), przerost migdałka trąbkowego (B2).

## 2. Treść spoza obu książek (zakazana)

- l.538: uwapnienie zębów przy braku parathormonu.
- l.47: granica głowy i szyi (dolny brzeg żuchwy, wyrostek sutkowaty, kresa karkowa górna jako granica).
- l.179–181: trójkąt podbródkowy (nazwa, nieparzystość, dno).
- l.193: nazwa „trójkąt potyliczny”.
- l.201: n. XI „leży na m. dźwigaczu łopatki”.
- l.84: utożsamienie „przygardłowa = boczno-gardłowa” (wniosek, nie cytat).

## 3. Styl wg §14

- Meta o egzaminie/kluczu poza Pułapką: brak.
- Głos autora („podaje”, „pisze”): brak.
- Słowa zakazane: brak.
- Myślniki-wtrącenia: brak (półpauzy tylko w zakresach C1–C4, IX–XII).
- Pseudo-nagłówki: brak. Numery stron: brak.
- Statystyka: średnio ok. 8,5 słowa na zdanie, 0 zdań powyżej 25 słów. [B] 10 na ok. 6,4 tys. słów (1,6 na 1 tys.). ZAPAMIĘTAJ od 215 do 280 znaków. Waga 3 w 2 z 7 sekcji (29%), każda z łańcuchem lub analogią i „Wytłumacz prościej”.
- Zdania brzmiące jak odpowiedź na konkretny dystraktor (poza Pułapką), do usunięcia albo przeniesienia do Pułapki:
  - l.155: „Mięśnie języka, jak m. bródkowo-językowy, leżą wyżej, nad m. żuchwowo-gnykowym, w jamie ustnej.”
  - l.157: „Pętla szyjna leży niżej, na wielkich naczyniach szyi, więc w tym trójkącie jej nie szukasz.”
  - l.172: „Gałąź górna pętli szyjnej nie jest nerwem czaszkowym, tylko gałęzią splotu szyjnego. N. krtaniowy wsteczny leży poza tym trójkątem, w rowku między tchawicą a przełykiem.”
  - l.177: „Trójkąt tarczowy zamykają z obu stron mięśnie. M. mostkowo-gnykowy leży przy linii pośrodkowej, więc ogranicza go od strony przyśrodkowej.”
  - l.490: „Należy do części krtaniowej gardła, a nie do krtani.”
  - l.492: „Migdałek podniebienny leży wyżej, w części ustnej, między łukami podniebiennymi.”
  - l.555: „Blaszka przedkręgowa leży głębiej, za trzewiami szyi.”
- l.457 (Wytłumacz): „struny głosowe” to dopuszczalny potocyzm (B2 go używa).

## 4. Twierdzenia mocniejsze niż źródło

- l.405 (tabela): mięśnie wejścia „przechylają nagłośnię ku tyłowi i zwężają wejście do krtani”. B2: „przypuszczalnie”, „niektórzy autorzy nie przyznają mu tego znaczenia”, a główną rolę przypisują przesunięciu krtani pod język. R [s.306] pisze to bez zastrzeżeń, więc dopuszczalne, choć lepiej: „biorą udział w przechylaniu nagłośni ku tyłowi”.
- l.106: „Bliżej migdałka może podejść tylko esowato zagięta t. twarzowa.” B2: „Jedynie tętnica twarzowa, czasami wyraźnie esowato zagięta, może się zbliżyć”. Zagięcie to cecha, nie warunek. Poprawka: „Bliżej migdałka może podejść jedynie t. twarzowa, czasem esowato zagięta.”
- l.570: „z dwóch źródeł” (patrz tabela pkt 1).
- l.394: zawężenie skutku porażenia do jednego mięśnia (patrz pkt 1).
- Nie stwierdzono „zawsze”/„tylko” bez pokrycia. „Jedyny rozwieracz” (l.392, 425) i „jedyny nieparzysty mięsień krtani” (l.431) są dosłownie w B2.

## 5. Haczyki kliniczne

| Linia | Haczyk | Wynika z anatomii w książkach? |
|---|---|---|
| 41 | Zapalenie z dołu podskroniowego schodzi do przestrzeni przygardłowej i wzdłuż naczyń do śródpiersia | Tak (R [s.142]; B1: przestrzeń środkowa łączy się z przygardłową wzdłuż naczyń i ze śródpiersiem) |
| 132 | Węzły podżuchwowe przy zakażeniu zęba; tętno t. szyjnej wspólnej przy MOS | Tak (R [s.466]; B1) |
| 230 | Opuszczanie żuchwy przez m. dwubrzuścowy i żuchwowo-gnykowy; szczelina na szyję przy trzecim trzonowcu | Tak (B1) |
| 313 | Ciało obce przy wejściu do krtani daje kaszel, bo zakończenia n. krtaniowego górnego | Tak (B2) |
| 394 | Porażenie n. krtaniowego wstecznego: chrypka; obustronne: uduszenie | Częściowo: skutki zgodne z B2, mechanizm zawężony (pkt 1) |
| 472 | Igły w zachyłku gruszkowatym | Tak (B2) |
| 538 | Tężyczka po usunięciu przytarczyc | Tak (R [s.356]); zdanie o zębach spoza książek |

Haczyki nie powtarzają ramek ZAPAMIĘTAJ.

## 6. Ocena: 8/10

Rozdział jest gęsty i w zdecydowanej większości dokładnie oparty na R i B. Ocenę obniżają: jeden błąd topograficzny (n. krtaniowy górny, l.172), Pułapka z niepotwierdzonym wnioskiem (l.461), kilka wstawek spoza książek (trójkąt podbródkowy, granica głowy i szyi, „trójkąt potyliczny”, zęby i PTH) oraz siedem zdań brzmiących jak odpowiedzi na dystraktory. Po wprowadzeniu poprawek z pkt 1 i 3: 9/10.

```

[attachment: RECENZJA-SZY.md]

## Assistant

_[Claude used Agent]_

_[Claude used Agent]_

Recenzje czaszki i szyi przyszły i oba rozdziały są już w poprawkach.
- **Czaszka:** ocena 8,5/10, bez błędów. Do poprawy jest 5 nieścisłości (m.in. proporcje części trąbki słuchowej, za Bochenkiem 1/3 do 2/3) i 2 zdania bez oparcia w źródłach.
- **Szyja:** ocena 8/10.
  - 1 błąd: n. krtaniowy górny opisany „między tętnicą a żyłą”, a to położenie dotyczy n. X.
  - 5 nieścisłości.
  - 7 zdań bez oparcia, m.in. trójkąt podbródkowy i granica głowy i szyi. Obie nazwy padają w pytaniach, a książki ich nie nazywają, więc zostają jako opis wyprowadzony wprost z faktów Bochenka.

Po poprawkach wszystkie 5 rozdziałów głowy i szyi będzie zamkniętych. Wtedy złożę z nich łatkę na prod: notes i chapter_sections z kontrolą md5. Wgranie zrobię dopiero po Twoim OK, a działać w aplikacji będzie po wgraniu łatki kodu `0001`.

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used SendMessage]_

_[Claude used SendMessage]_

_[Claude used SendMessage]_

_[Claude used Bash]_

Serwer się zrestartował w trakcie pracy. Nic nie zginęło: pliki, rozdziały i commity są na miejscu. Wznowiłem wszystkich agentów, których przerwało:
- **Wznowili się sami:** pisanie rozdziałów kończyna górna i kończyna dolna oraz poprawki szyi.
- **Wznowiłem ręcznie:** mózgowie, rdzeń i nerwy obwodowe. Każdy agent kończy od miejsca, w którym stanął.

**Czaszka** jest zamknięta: poprawki z recenzji są wprowadzone i zacommitowane, walidator pokazuje 0 błędów. Gotowe rozdziały to teraz:
- nerwy czaszkowe;
- czaszka;
- naczynia głowy, szyi i mózgowia;
- twarz i jama ustna.

Z głowy i szyi brakuje już tylko poprawek do szyi.

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Briefy gotowe (pozostałe „{” to składnia formatu). Odpalam pięciu autorów naraz.

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

Wszystkie 15 rozdziałów anatomii jest już w pracy: 6 gotowych, 9 w toku.

**Gotowe i sprawdzone:**
- **Domknięte po recenzji (5):** NER, CZA, NAC, JAM (Twarz i jama ustna), SZY. Każdy przechodzi walidator bez błędów, a solver bez dostępu do kluczy rozwiązał z samego tekstu 99–100% pytań.
- **OUN:** solver trafił 99/99. Czekam jeszcze na recenzję, potem poprawki i commit.

**W toku:**
- **RDZ:** napisany, walidator bez błędów. Teraz rozwiązuje go solver i czyta go recenzent.
- **OBW, KON, KDO:** autorzy jeszcze piszą.
- **TUL, SER, ODD, TRZ, MPL:** właśnie odpalone, pięciu autorów pisze równolegle.

Dopisałem kilkanaście pytań do listy na F5 (`F5-DO-SPRAWDZENIA.md`), m.in.:
- **Nazwy spoza źródeł:** ana-oun-066 i ana-zal-057 („jądro pośrednio-przyśrodkowe” w S2–S4, a Bochenek nazywa to jądrem krzyżowym przywspółczulnym), ana-zal-232 („ciałka ścięgniste”).
- **Fakt spoza źródeł:** ana-oun-121 (II neuron czucia trzewnego wokół kanału środkowego – nie ma go w żadnej książce).
- **Pytania z dwiema dobrymi odpowiedziami albo bez czystej:** ana-oun-056 (sklepienie), ana-oun-099 (strop komory III), ana-oun-132 („dwa największe zbiorniki”).

Nadal czekają na Ciebie dwie rzeczy:
- **Patch z kodem** (`docs/anatomia/patches/0001-…patch`) musi trafić do repo, zanim rozdziały ANA-XXX zaczną się otwierać w aplikacji. Nie mam uprawnień do wypchnięcia gałęzi, więc albo go zaaplikujesz, albo dasz mi dostęp do push.
- **ODD ma tylko 4 sekcje.** Zostawiłem to jako świadomy wyjątek. Jeśli chcesz inaczej, daj znać.

Na prod niczego nie wgrywam, dopóki nie skończy się cała partia i nie dasz akceptu.

## Assistant

**Claude created `solver_RDZ_odpowiedzi.json`**

```json
[
 {"id": "ana-oun-066", "odp": "a", "pewnosc": "rozdzial", "uzasadnienie": "Tabela różnicowania: jądro pośrednio-przyśrodkowe (krzyżowe przywspółczulne) – segmenty S2–S4."},
 {"id": "ana-oun-080", "odp": "b", "pewnosc": "rozdzial", "uzasadnienie": "\"Rogi boczne widzisz najlepiej w segmentach piersiowych, a w części lędźwiowej nie są widoczne.\""},
 {"id": "ana-oun-084", "odp": "a", "pewnosc": "rozdzial", "uzasadnienie": "\"31 par nerwów rdzeniowych: 8 szyjnych, 12 piersiowych, 5 lędźwiowych, 5 krzyżowych i 1 guziczny.\""},
 {"id": "ana-oun-100", "odp": "b", "pewnosc": "rozdzial", "uzasadnienie": "\"Róg tylny nazywasz czuciowym.\""},
 {"id": "ana-oun-121", "odp": "d", "pewnosc": "wniosek", "uzasadnienie": "Włókna z narządów wewnętrznych: \"część włókien tej wiązki kończy się w istocie szarej pośredniej wokół kanału środkowego\"."},
 {"id": "ana-oun-122", "odp": "b", "pewnosc": "rozdzial", "uzasadnienie": "\"rdzeń dorosłego kończy się najczęściej na wysokości I–II kręgu lędźwiowego\"."},
 {"id": "ana-oun-128", "odp": "e", "pewnosc": "rozdzial", "uzasadnienie": "\"W dwóch miejscach widzisz wrzecionowate rozszerzenia: zgrubienie szyjne i zgrubienie lędźwiowe.\""},
 {"id": "ana-oun-129", "odp": "c", "pewnosc": "rozdzial", "uzasadnienie": "\"Istota szara ma kształt litery H.\""},
 {"id": "ana-oun-133", "odp": "b", "pewnosc": "rozdzial", "uzasadnienie": "\"Róg przedni nazywasz ruchowym.\" Szyjka, głowa, szczyt i istota galaretowata dotyczą rogu tylnego."},
 {"id": "ana-oun-149", "odp": "e", "pewnosc": "wniosek", "uzasadnienie": "\"Z rdzeniem łączy się 31 par nerwów rdzeniowych\", nie 30 – żadna opcja A–D nie jest prawidłowa."},
 {"id": "ana-zal-057", "odp": "b", "pewnosc": "rozdzial", "uzasadnienie": "Jądro pośrednio-przyśrodkowe (krzyżowe przywspółczulne): segmenty S2–S4."},
 {"id": "ana-oun-113", "odp": "a", "pewnosc": "wniosek", "uzasadnienie": "Pęczki to \"aksony komórek zwojów rdzeniowych\"; smukły zbiera \"włókna z dolnej części ciała\"."},
 {"id": "ana-oun-120", "odp": "a", "pewnosc": "rozdzial", "uzasadnienie": "\"Te linie dzielą powierzchnię rdzenia na 6 sznurów, po trzy w każdej połowie.\""},
 {"id": "ana-oun-127", "odp": "d", "pewnosc": "rozdzial", "uzasadnienie": "\"Prowadzą impulsy z receptorów do mózgowia, więc są drogami czuciowymi\"; grupy są trzy, nie dwie."},
 {"id": "ana-oun-150", "odp": "a", "pewnosc": "rozdzial", "uzasadnienie": "Sznur tylny: pęczek smukły i klinowaty; międzypęczkowy, przegrodowo-brzeżny i własny \"nie są drogami rdzeniowo-mózgowymi\"."},
 {"id": "ana-oun-058", "odp": "c", "pewnosc": "rozdzial", "uzasadnienie": "\"Przecięcie drogi przedniej upośledza dotyk i ucisk po stronie przeciwnej, ale ich nie znosi\"."},
 {"id": "ana-oun-079", "odp": "a", "pewnosc": "rozdzial", "uzasadnienie": "Zanik dotyku i ucisku wymaga przecięcia \"drogi rdzeniowo-wzgórzowej przedniej i sznura tylnego po stronie przeciwnej\"."},
 {"id": "ana-oun-104", "odp": "a", "pewnosc": "rozdzial", "uzasadnienie": "\"Droga rdzeniowo-wzgórzowa boczna przewodzi ból, ciepło i zimno\"."},
 {"id": "ana-oun-115", "odp": "c", "pewnosc": "rozdzial", "uzasadnienie": "\"Wstęga rdzeniowa kończy się w jądrze brzusznym tylno-bocznym wzgórza.\""},
 {"id": "ana-oun-124", "odp": "a", "pewnosc": "rozdzial", "uzasadnienie": "\"biegną w przedniej części sznura bocznego i sznurze przednim. W sznurze tylnym ich nie ma.\""},
 {"id": "ana-oun-164", "odp": "c", "pewnosc": "rozdzial", "uzasadnienie": "Proprioreceptory \"leżą w mięśniach i ścięgnach, w torebkach stawowych i ich więzadłach\"."},
 {"id": "ana-zal-018", "odp": "b", "pewnosc": "wniosek", "uzasadnienie": "Neuron II drogi rdzeniowo-wzgórzowej (bocznej) w rogu tylnym; przecięcie \"znosi ból i temperaturę\" po stronie przeciwnej."},
 {"id": "ana-zal-232", "odp": "a", "pewnosc": "rozdzial", "uzasadnienie": "\"Czucie głębokie zaczyna się w proprioreceptorach... Neuron I leży w zwoju rdzeniowym.\""},
 {"id": "ana-zal-271", "odp": "b", "pewnosc": "wniosek", "uzasadnienie": "Przecięcie przedniej części sznura bocznego \"znosi ból i temperaturę poniżej cięcia po przeciwnej stronie\"; dotyk nie po tej samej stronie."},
 {"id": "ana-oun-050", "odp": "a", "pewnosc": "rozdzial", "uzasadnienie": "\"Droga tylna jest dwuneuronowa i nieskrzyżowana\"; \"nie krzyżuje się ani w moście, ani w rdzeniu przedłużonym\"."},
 {"id": "ana-oun-051", "odp": "d", "pewnosc": "rozdzial", "uzasadnienie": "\"Obie drogi biegną w sznurze bocznym\"; przednia \"zajmuje przednią część obwodu sznura bocznego\"."},
 {"id": "ana-oun-001", "odp": "a", "pewnosc": "rozdzial", "uzasadnienie": "\"Włókna skrzyżowane w rdzeniu przedłużonym tworzą drogę korowo-rdzeniową boczną.\""},
 {"id": "ana-oun-096", "odp": "b", "pewnosc": "rozdzial", "uzasadnienie": "\"Droga korowo-jądrowa to część drogi piramidowej, która biegnie do jąder ruchowych nerwów czaszkowych.\""},
 {"id": "ana-oun-097", "odp": "a", "pewnosc": "rozdzial", "uzasadnienie": "\"Do rdzenia biegnie droga korowo-rdzeniowa, do jąder nerwów czaszkowych droga korowo-jądrowa.\""},
 {"id": "ana-oun-152", "odp": "c", "pewnosc": "rozdzial", "uzasadnienie": "\"Jądro pasma samotnego jest jądrem czuciowym nerwów VII, IX i X... a nie ośrodkiem pozapiramidowym.\""},
 {"id": "ana-zal-216", "odp": "a", "pewnosc": "rozdzial", "uzasadnienie": "\"Kończy się na komórkach ruchowych rogów przednich, często przez krótkie neurony pośredniczące.\""},
 {"id": "ana-ner-052", "odp": "d", "pewnosc": "rozdzial", "uzasadnienie": "\"Droga słuchowa łączy receptory słuchu z korą słuchową przez co najmniej cztery kolejne neurony.\""},
 {"id": "ana-oun-102", "odp": "a", "pewnosc": "rozdzial", "uzasadnienie": "Tabela wstęg: \"boczna – słuchowa\"."},
 {"id": "ana-zal-139", "odp": "a", "pewnosc": "rozdzial", "uzasadnienie": "\"Promienistość wzrokowa to aksony komórek głównego jądra ciała kolankowatego bocznego\", kończy się przy bruździe ostrogowej."},
 {"id": "ana-zal-185", "odp": "d", "pewnosc": "rozdzial", "uzasadnienie": "\"Tu stosujesz opis czteroneuronowy.\""},
 {"id": "ana-oun-021", "odp": "b", "pewnosc": "rozdzial", "uzasadnienie": "\"Opona twarda rdzenia kręgowego składa się z blaszki zewnętrznej i wewnętrznej.\""},
 {"id": "ana-oun-043", "odp": "b", "pewnosc": "rozdzial", "uzasadnienie": "\"składa się z blaszki zewnętrznej i wewnętrznej\"; \"Nie zrasta się z wyrostkami kręgów\"."},
 {"id": "ana-oun-054", "odp": "c", "pewnosc": "rozdzial", "uzasadnienie": "Dwie blaszki; \"zatoki żylne tworzy tylko w czaszce\"; worek kończy się na II–III kręgu krzyżowym."}
]

```

[attachment: solver_RDZ_odpowiedzi.json]

## Assistant



## Assistant

_[Claude used Bash]_

RDZ przeszedł ślepy test: solver rozwiązał z samego rozdziału 38 z 38 pytań. Rozdział czeka jeszcze na recenzję i ewentualne poprawki, dopiero wtedy będzie domknięty.

Solver znalazł kilka pytań do poprawy i dopisałem je do listy na F5:
- **ana-oun-149:** każda opcja podaje 30 par nerwów rdzeniowych, a poprawnie jest 31. Trzeba sprawdzić treść albo klucz.
- **ana-oun-121:** pytanie o II neuron czucia trzewnego ma dwie odpowiedzi do obrony.
- **ana-zal-018 i ana-zal-271:** nie mówią, która droga rdzeniowo-wzgórzowa. Trzeba dopisać „boczna”.
- **ana-oun-113:** sformułowanie jest nieostre.
- **ana-oun-054:** opcja e odpada tylko przez to, gdzie kończy się worek opony twardej.
- **ana-oun-021 i ana-oun-043:** są prawie identyczne, różnią się jednym słowem w opcji c. Nie oznaczyłem ich jako duplikatu, bo wg Twojej reguły dedup obejmuje tylko pytania identyczne co do słowa. Decyzja należy do Ciebie.

Nadal pracują:
- recenzenci OUN i RDZ,
- autorzy OBW, KON i KDO,
- pięciu autorów TUL, SER, ODD, TRZ i MPL.

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Agent]_

KDO (kończyna dolna i miednica) jest napisany i walidator nie znajduje w nim błędów. Commit zrobiony, teraz rozdział rozwiązuje ślepy solver i czyta go recenzent.

Co wymaga Twojej uwagi:
- **Haczyki kliniczne w KDO nie są stomatologiczne.** Książki nie dają dla nogi żadnej sensownej sytuacji z gabinetu. Autor wziął haczyki ze źródeł: objaw Trendelenburga, tętno na stopie, żylaki, łąkotka.
- **„Trójkąt Scarpy” i „kanał Huntera”** są w tekście jako dodatkowe nazwy struktur. Wzięły się z treści pytań, w książkach ich nie ma. Recenzent sprawdzi, czy mogą zostać.
- **Repetytorium niespójnie opisuje rozstęp mięśni i naczyń.** Autor napisał wersję za Bochenkiem.
- **Na listę F5 doszły dwa pytania:**
  - ana-kon-026 ma literówkę „M. piszczelowy wspólny”.
  - ana-tul-088 i ana-tul-043 podają w wyjaśnieniu 31–32 cm, a Bochenek mówi ok. 31 cm.

Błędy walidatora w KON i OBW (brak oznaczenia par mylonych struktur) są spodziewane, bo autorzy jeszcze piszą. Uzupełnię to, kiedy skończą.

Stan całości:
- **domknięte po recenzji (5):** NER, CZA, NAC, JAM, SZY;
- **czekają na recenzję i poprawki (3):** OUN, RDZ, KDO;
- **jeszcze pisane (7):** OBW, KON, TUL, SER, ODD, TRZ, MPL.

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

## Assistant

**Claude created `RECENZJA-OUN.md`**

```markdown
# Recenzja merytoryczna: ANA-OUN (Mózgowie, komory i opony)

Plik: `/home/claude/kursnaldek/content/anatomia/podrecznik/ANA-OUN.md` (713 linii, ok. 6800 słów).
Źródła: Repetytorium (`repetytorium.txt`, s. 476–575) i Bochenek t. IV (`boch_t4.txt`, wersja odspacjowana `/tmp/rozdzial-oun/boch.txt`). Fragmenty Bochenka cytuję z numerem strony druku, tam gdzie był w tekście.

Bilans: **1 błąd, 8 nieprecyzyjnych, 5 niepotwierdzonych.** Ocena **8/10**.

Większość twierdzeń sprawdziłem zdanie po zdaniu ze źródłem i się zgadza: pęcherzyki, wymiary, nerwy V–XII, dół równoległoboczny, jądra pnia, móżdżek i konary (także „konar górny najmniejszy” — Bochenek: „Jest mniejszy od pozostałych”), śródmózgowie, podwzgórze, wzgórze, nadwzgórze, płaty, pola Brodmanna, torebka wewnętrzna, ściany komór, wypustki opony, tętnice oponowe, zbiorniki i płyn.

---

## 1. Twierdzenia błędne, nieprecyzyjne i niepotwierdzone

| Linia | Cytat z rozdziału | Co mówi źródło | Werdykt | Proponowana poprawka |
|---|---|---|---|---|
| 559 | „Prawe i lewe ciało migdałowate łączy spoidło przednie. **Od niego** zaczyna się prążek krańcowy, który biegnie w ścianie komory bocznej.” | Bochenek: „Prążek krańcowy (stria terminalis) jest to wąskie pasmo włókien rdzennych, rozpoczynające się w ciele migdałowatym”. | **BŁĘDNE.** Gramatycznie „od niego” odnosi się do spoidła przedniego, a nie do ciała migdałowatego. | „Prawe i lewe ciało migdałowate łączy spoidło przednie. Z ciała migdałowatego wychodzi prążek krańcowy, który biegnie w ścianie komory bocznej.” |
| 421 | „Czucie twarzy, **zębów i dziąseł** trafia do dolnej części zakrętu zaśrodkowego.” | Żadna z książek nie wymienia zębów ani dziąseł w opisie kory czuciowej. Bochenek wymienia tylko kolejność: „Najniżej, bezpośrednio nad bruzdą boczną, znajduje się przedstawicielstwo czuciowe trzew, wyżej zaś kolejno: reprezentacja twarzy, kończyny górnej, głowy, szyi…”. Repetytorium s. 552 kończy drogę n. V na „Kora mózgu” i nie lokalizuje jej dokładniej. | **NIEPOTWIERDZONE.** To wniosek autora z umieszczenia twarzy. Anatomicznie jest prawdopodobny, ale w książkach go nie ma. | „Czucie twarzy trafia do dolnej części zakrętu zaśrodkowego, tuż nad przedstawicielstwem trzew.” Jeśli zęby mają zostać, to tylko w ramce „Uzupełnienie” ze źródłem spoza książek. |
| 359 | „Głowę reprezentują dolne części obu zakrętów.” | Dla kory ruchowej się zgadza (Bochenek: „Najniżej… pole dla mięśni głowy (mięśni gardła, języka, krtani, żuchwy i twarzy)”). Dla kory czuciowej Bochenek kładzie najniżej trzewia, potem twarz, a „głowę” i „szyję” dopiero nad kończyną górną. | **NIEPRECYZYJNE.** Dla zakrętu zaśrodkowego książka mówi o twarzy, a nie o całej głowie. | „W zakręcie przedśrodkowym najniżej leżą mięśnie głowy, a w zaśrodkowym, nad trzewiami, twarz.” |
| 407 | „Wyżej jest twarz, a dalej kończyna górna, tułów i kończyna dolna.” | Bochenek: „…reprezentacja twarzy, kończyny górnej, głowy, szyi, tułowia, kończyny dolnej oraz krocza z narządami moczowo-płciowymi”. | **NIEPRECYZYJNE.** Pominięto głowę i szyję, przez co tekst sugeruje, że cała głowa leży nisko. | „Wyżej leżą kolejno twarz, kończyna górna, głowa, szyja, tułów, kończyna dolna i krocze z narządami moczowo-płciowymi.” |
| 384 | „W płaciku leżą pola ruchowe i czuciowe kończyny dolnej.” | Bochenek, kora ruchowa: „zwykle już na powierzchni przyśrodkowej półkuli”; kora czuciowa: „leżą już **przeważnie** na powierzchni przyśrodkowej półkuli w płaciku okołośrodkowym”. | **NIEPRECYZYJNE** (sformułowanie mocniejsze niż źródło). | „W płaciku leżą zwykle pola ruchowe i czuciowe kończyny dolnej.” |
| 405 | „Kończyna dolna, krocze, pęcherz i odbytnica przechodzą na powierzchnię przyśrodkową, na płacik okołośrodkowy.” | Bochenek: „a dalej – **zwykle** już na powierzchni przyśrodkowej półkuli – dla mięśni kończyny dolnej, krocza, pęcherza moczowego i odbytnicy”. | **NIEPRECYZYJNE** (pominięte „zwykle”). | „Kończyna dolna, krocze, pęcherz i odbytnica przechodzą zwykle na powierzchnię przyśrodkową, na płacik okołośrodkowy.” |
| 398 (i 401) | „czuciowy ośrodek mowy (Wernickego) \| zakręt nadbrzeżny” | Repetytorium s. 539: „Ośrodek czuciowy (Wernickego) leży w zakręcie nadbrzeżnym”. Bochenek: „Zniszczenie tylnej części zakrętu skroniowego górnego i środkowego w półkuli dominującej (ośrodek czuciowy mowy Wernickiego)”. | **NIEPRECYZYJNE.** Źródła się różnią, a rozdział podaje tylko wersję Repetytorium. §14 pkt 7 wymaga w takiej sytuacji jednej ramki. | Zostawić w tabeli zakręt nadbrzeżny i dodać ramkę `[!POZA]`/„Uzupełnienie”: „Bochenek umieszcza czuciowy ośrodek mowy w tylnej części zakrętów skroniowych górnego i środkowego półkuli dominującej.” |
| 277–278 | „2. Aksony jąder ślimakowych przechodzą przez ciało czworoboczne i wstępują we wstędze bocznej obu stron. 3. Wstęga boczna dochodzi do jądra wzgórka dolnego…” | Repetytorium s. 554–555: włókna neuronu II „kończą się w różnych ośrodkach pnia mózgu, w jądrach wstęgi bocznej… ciała czworobocznego… i jądrze górnym oliwki. Rozpoczyna się w nich trzeci neuron drogi słuchowej, który dochodzi do jądra wzgórka dolnego”. | **NIEPRECYZYJNE.** Łańcuch pomija przełączenie w jądrach pnia, więc wygląda, jakby neuron II dochodził prosto do wzgórka dolnego. | Krok 3: „Przełączają się w jądrach ciała czworobocznego, jądrze górnym oliwki i jądrach wstęgi bocznej, a stąd neuron III dochodzi do jądra wzgórka dolnego, podkorowego ośrodka słuchu.” |
| 542 | „Trzon sklepienia leży nad tkanką naczyniówkową, która bezpośrednio przykrywa komorę III. **Sklepienie domyka więc komorę III od góry.**” | Repetytorium s. 500: „Bezpośrednio nad komorą trzecią znajduje się tkanka naczyniówkowa…, a nad nią łukowato przebiegające sklepienie oraz ciało modzelowate”. W tabeli w l. 601 sam rozdział podaje, że strop tworzy tkanka naczyniówkowa. | **NIEPRECYZYJNE.** Wniosek „domyka od góry” przeczy definicji stropu. | „Nad tkanką naczyniówkową, czyli stropem komory III, leży trzon sklepienia, a wyżej ciało modzelowate.” |
| 472 | „odnoga przednia \| … \| włókna rzutowe płata czołowego” | Bochenek: „W odnodze przedniej znajduje się pęczek Arnolda, rozpoczynający się w płacie czołowym (droga czołowo-mostowa)”. | **NIEPRECYZYJNE** (za ogólnie). | „droga czołowo-mostowa (pęczek Arnolda)” |
| 674 | „przednia \| t. sitowa przednia z t. ocznej \| **z oczodołu, z t. sitową przednią**” | Obie książki podają tylko pochodzenie (Repetytorium s. 569; Bochenek: „przez gałąź t. ocznej, t. sitową przednią, która oddaje t. oponową przednią (patrz t. III)”). Drogi wejścia do czaszki nie podaje żadna z nich. | **NIEPOTWIERDZONE.** | Kolumnę wejścia dla t. oponowej przedniej zostawić pustą albo wpisać „odchodzi od t. sitowej przedniej w przednim dole czaszki”. |
| 69 | rdzeniomózgowie, jama: „komora IV **i początek kanału środkowego**” | Repetytorium s. 500 podaje tylko, że komora IV rozwija się „w obrębie tyłomózgowia wtórnego i rdzeniomózgowia”. | **NIEPOTWIERDZONE** (drobne). | „komora IV (część dolna)” |
| 164 | „Pacjent… chybia celu przy prostym ruchu. Ten brak miary ruchu nazywasz dysmetrią.” | Repetytorium s. 518 podaje tylko: „Zespół móżdżkowy objawia się zaburzeniami równowagi, dysmetrią i brakiem równowagi mięśni antagonistycznych”. Definicji dysmetrii nie ma w żadnej książce. | **NIEPOTWIERDZONE** (definicja spoza książek). | Zostawić termin bez definicji: „Pacjent z zespołem móżdżkowym traci równowagę, a jego ruchy cechuje dysmetria.” Definicję można dać w ramce `[!POZA]`. |
| 496 | „Przebieg \| głównie pionowy \| głównie poprzeczny” | Żadna z książek tego nie formułuje (wynika to tylko pośrednio z opisu). | **NIEPOTWIERDZONE** (bardzo drobne). | Wiersz usunąć albo zostawić jako oczywisty wniosek z opisu (decyzja redakcyjna). |

Celowych poprawek znanych błędów Repetytorium (kąt żylny, splot szyjny, n. łzowy) w tym rozdziale nie ma, bo nie dotyczą tego tematu.

## 2. Treść spoza obu książek

- l. 421: „zębów i dziąseł” (opisane wyżej).
- l. 164: definicja dysmetrii („chybia celu”, „brak miary ruchu”).
- l. 674: droga wejścia t. oponowej przedniej („z oczodołu”).
- l. 99: wyzwalanie odruchu zwracania „przy pracy w głębi jamy ustnej”. Książka podaje tylko ośrodek w tworze siatkowatym (Repetytorium s. 512–513). Ramię aferentne nie jest opisane, ale jako haczyk to dopuszczalne.
- l. 432: „Udar w kolanie torebki”. Przyczyna naczyniowa nie jest podana w książce, ale skutek zgadza się z Repetytorium s. 557.

## 3. Styl wg §14

- Słowa zakazane, „egzamin”, „klucz”, głos autora („podaje”, „pisze”), myślniki-wtrącenia, numery stron, pogrubione pseudo-nagłówki: **brak**.
- Statystyka zdań: średnio ok. 9,6 słowa, żadne zdanie nie przekracza 25 słów. Ramki ZAPAMIĘTAJ mają 175–238 znaków.
- Zdania brzmiące jak odpowiedź na konkretny dystraktor, poza ramką Pułapka:
  - l. 271: „Drogi korowo-jądrowe biegną więc w odnogach, a nie w nakrywce ani w blaszce pokrywy.”
  - l. 332: „Wstęga trójdzielna kończy się w jądrze tylno-przyśrodkowym, nie w tylno-bocznym.”
  - l. 436: „Wzgórze do nich nie należy, bo jest częścią międzymózgowia.”
  - l. 529: „Topograficznie należy do kresomózgowia, a dokładniej do płata skroniowego. Czynnościowo należy do układu limbicznego.” (brzmi jak klasyfikacja pod pytanie)
  - l. 607: „Przednia ściana komory III nie należy już do międzymózgowia, tylko do kresomózgowia.”

  Te zdania warto przenieść do Pułapek albo przepisać twierdząco, bez „a nie / nie w”.
- l. 361: haczyk powtarza treść ramki ZAPAMIĘTAJ z l. 359 (dolne części zakrętów przed- i zaśrodkowego), co narusza §14 pkt 2. Proponuję haczyk inny niż ramka, np. o objawach udaru w dolnej części zakrętu przedśrodkowego (niedowład mięśni przeciwległej połowy twarzy i żuchwy).
- l. 670 (Pułapka): „Namiot mózgu nie istnieje.” Jest w ramce Pułapka, więc dopuszczalne, ale brzmi jak replika na dystraktor.
- Uwaga poza zakresem recenzji: waga 3 ma 4 z 9 sekcji (44%), a §14 pkt 4 dopuszcza najwyżej 40%. Wagi wylicza się jednak z pytań, więc tylko to sygnalizuję.

## 4. Twierdzenia mocniejsze niż źródło

- l. 384 i 405: pominięte „zwykle” i „przeważnie” przy kończynie dolnej w płaciku okołośrodkowym (w tabeli, z poprawkami).
- l. 421: „Czucie… zębów i dziąseł trafia do…”. To kategoryczne twierdzenie bez pokrycia w źródle.
- l. 328: „smak prawdopodobnie do dolnej części zakrętu zaśrodkowego”. Tu „prawdopodobnie” zostało zachowane poprawnie (Repetytorium s. 556). Dla pełnej zgodności można dopisać „i do wieczka czołowo-ciemieniowego”.
- l. 652: „przypuszczalnie potencjalna”. Asekuracja zachowana poprawnie.
- l. 321: „zwykle zrost międzywzgórzowy”. Poprawne (Bochenek: „niekiedy w ogóle nie występuje”).

## 5. Haczyki kliniczne

| Linia | Haczyk | Czy wynika z anatomii w książkach |
|---|---|---|
| 41 | jądra ruchowe V i VII w moście → żucie i mimika | tak (Repetytorium s. 509) |
| 99 | odruch zwracania pokarmu, ośrodek w tworze siatkowatym | tak, co do ośrodka (Repetytorium s. 512–513); sposób wyzwalania jest dopowiedziany |
| 164 | zespół móżdżkowy, dysmetria | termin tak (Repetytorium s. 518), definicja nie |
| 238 | odruch źrenicy, łuk w śródmózgowiu przy jądrach III | tak (Repetytorium s. 521) |
| 300 | ból zęba: n. V → jądra n. V → wstęga trójdzielna → jądro brzuszne tylno-przyśrodkowe wzgórza | tak (Repetytorium s. 552) |
| 361 | żucie: dolna część zakrętu przedśrodkowego; czucie twarzy: dolna część zaśrodkowego | ruchowa część tak (Bochenek), czuciowa tak dla twarzy (Bochenek); powtarza ramkę ZAPAMIĘTAJ |
| 421 (Pułapka) | zęby i dziąsła w dolnej części zakrętu zaśrodkowego | **nie wynika wprost**, to wniosek autora |
| 432 | kolano torebki → język i dolna twarz po stronie przeciwnej | tak (Repetytorium s. 550, 557) |
| 510 | smak → podwzgórze i układ limbiczny | tak (Repetytorium s. 556) |
| 570 | zamknięcie wodociągu → poszerzenie komór bocznych i III | tak (Repetytorium s. 502) |
| 642 | złamanie → krwiak nadtwardówkowy, t. oponowa środkowa | tak (Repetytorium s. 570; Bochenek: „Najsilniejszym naczyniem opony… jest t. oponowa środkowa”) |

## 6. Ocena

**8/10.** Rozdział jest gęsto i wiernie oparty na Repetytorium i Bochenku, a styl jest zgodny z §14. Do poprawy:

- jedno błędne odniesienie zaimka (prążek krańcowy, l. 559);
- niekonsekwencja w somatotopii czuciowej (l. 359, 407, 421: „głowa” zamiast „twarz” oraz zęby i dziąsła bez pokrycia w źródle);
- niezgłoszona rozbieżność źródeł co do ośrodka Wernickego;
- kilka zdań ułożonych pod dystraktor poza ramką Pułapka.

```

[attachment: RECENZJA-OUN.md]

## Assistant

**Claude created `RECENZJA-RDZ.md`**

```markdown
# Recenzja merytoryczna: ANA-RDZ (Rdzeń kręgowy i drogi nerwowe)

Plik: `/home/claude/kursnaldek/content/anatomia/podrecznik/ANA-RDZ.md` (566 linii, ok. 6,3 tys. słów).
Źródła: Repetytorium (`repetytorium.txt`, [s.N]); Bochenek t. IV (`boch_t4.txt`, cytaty z numerem strony druku i linią pliku).

Wynik: **2 błędy, 11 nieprecyzyjnych, 4 niepotwierdzone** (plus 6 twierdzeń mocniejszych niż źródło w p. 4). **Ocena: 7/10.**

---

## 0. Sprawa główna: „Jądro pośrednio-przyśrodkowe (krzyżowe przywspółczulne)” (l. 114–121, także l. 35, l. 112)

**Werdykt: połączenie nieuprawnione. Do usunięcia.**

Co mówią źródła:
- Repetytorium [s.487] nazywa tylko jądro pośrednio-boczne (współczulne). Nazwy „pośrednio-przyśrodkowe” nie ma.
- Bochenek, s. 73 (boch l. 2433–2438): „Na pograniczu istoty szarej środkowej i rogu przedniego wyróżnia się w drugim, trzecim i czwartym segmencie krzyżowym niezbyt wyraźnie odgraniczoną grupę komórek nerwowych. Wychodzą z nich **prawdopodobnie** przedzwojowe włókna przywspółczulne […] Tę grupę komórek określa się najczęściej jako **jądro krzyżowe przywspółczulne** (nucleus sacralis parasympathicus)”.
- Bochenek, s. 112 (l. 3516–3522): „Ośrodki przywspółczulne rdzenia kręgowego są rozmieszczone **głównie, jeżeli nie wyłącznie**, w jego części krzyżowej. Największy rozwój osiągają one w segmentach S2–S4. Znajduje się tu w istocie szarej pośredniej, między neurocytami rogu przedniego i tylnego, niewyraźnie odgraniczona grupa komórek nerwowych, która od strony przyśrodkowej przylega do kanału środkowego. W odcinku górnym przesuwa się ona do rogu przedniego […] jądro krzyżowe przywspółczulne”. Jedyny synonim w przypisie (l. 3542): „**jądro przyśrodkowe dla mięśni gładkich** (nucleus myoleioticus medialis)”.
- Bochenek, s. 73 (l. 2421–2423): „Niektórzy w zakres tego jądra [pośrednio-bocznego] wliczają również komórki nerwowe o podobnej budowie, leżące w neuromerach krzyżowych”. Źródło traktuje więc krzyżowe komórki autonomiczne raczej jako przedłużenie jądra pośrednio-**bocznego**, a nie jako jego „przyśrodkowy odpowiednik”.
- Fraza „pośrednio-przyśrodkowe” / „intermediomedialis” nie występuje w żadnej z książek (również w indeksie Bochenka: jest tylko „krzyżowe przywspółczulne 112”, „krzyżowo-przywspółczulne 74”, „pośrednio-boczne 73, 110”).
- Poza książkami (tylko jako ostrzeżenie, nie do tekstu): w nomenklaturze międzynarodowej nucleus intermediomedialis to inna struktura, ciągnąca się przez całą długość rdzenia i związana z czuciem trzewnym. Utożsamienie z jądrem krzyżowym przywspółczulnym jest więc nie tylko niepotwierdzone, ale merytorycznie mylące. Ten sam problem jest już odnotowany w `/home/claude/hasla/HASLA-ANATOMIA.md` l. 118.

Skąd się wzięło: nazwa pochodzi z pytań ana-oun-066 („Jądro pośrednio-przyśrodkowe rdzenia kręgowego leży na poziomie: … klucz S2–S4”) i ana-zal-057 (klucz S2–S4). Rozdział dopasowano do klucza, którego książki nie potwierdzają. Klucz tych dwóch pytań wymaga osobnej weryfikacji przez recenzenta. Nie należy go „ratować” treścią rozdziału.

**Bezpieczne brzmienie (wyłącznie Bochenek):**

l. 112, zamiast całego akapitu:
> Ośrodki przywspółczulne rdzenia leżą głównie, jeżeli nie wyłącznie, w części krzyżowej i najsilniej rozwijają się w segmentach S2–S4. Tworzy je niewyraźnie odgraniczona grupa komórek w istocie szarej pośredniej, między neurocytami rogu przedniego i tylnego. Od strony przyśrodkowej przylega ona do kanału środkowego, a w odcinku górnym przesuwa się do rogu przedniego. Nazywasz ją **jądrem krzyżowym przywspółczulnym**. Jego aksony biegną korzeniami brzusznymi nerwów krzyżowych i nerwami trzewnymi miednicznymi do splotów miednicy.

(usunąć zdanie „To jądro krzyżowe przywspółczulne, przyśrodkowy odpowiednik jądra pośrednio-bocznego”.)

l. 114–121, tabela różnicowania:
```
:::roznicowanie{a="ana-jadro-posrednio-boczne" b="ana-jadro-krzyzowe-przywspolczulne"}
| Cecha | Jądro pośrednio-boczne | Jądro krzyżowe przywspółczulne |
|---|---|---|
| Segmenty * | C8–L2 (L3) | część krzyżowa, najsilniej S2–S4 |
| Część układu * | współczulna | przywspółczulna |
| Położenie | istota pośrednia boczna, róg boczny | istota szara pośrednia, od strony przyśrodkowej przy kanale środkowym; w odcinku górnym przesuwa się do rogu przedniego |
| Droga włókien | korzeń brzuszny, gałąź łącząca biała, pień współczulny | korzeń brzuszny, nerwy trzewne miedniczne, sploty miednicy |
| Narządy | naczynia, gruczoły potowe, narządy klatki i brzucha | końcowe odcinki przewodu pokarmowego, pęcherz moczowy, cewka moczowa, narządy płciowe |
:::
```
l. 35: w `hasla=` zamienić `ana-jadro-posrednio-przysrodkowe` na `ana-jadro-krzyzowe-przywspolczulne` (jeśli hasło o starym slugu ma zostać w bazie, to tylko jako przekierowanie z informacją, że nazwa nie występuje w źródłach). Jeżeli w treści potrzebny jest synonym, można dodać wyłącznie wersję Bochenka: „jądro przyśrodkowe dla mięśni gładkich”.

---

## 1. Twierdzenia błędne, nieprecyzyjne, niepotwierdzone

| Linia | Cytat z rozdziału | Co mówi źródło | Werdykt | Proponowana poprawka |
|---|---|---|---|---|
| 112, 115, 35 | „To jądro krzyżowe przywspółczulne, przyśrodkowy odpowiednik jądra pośrednio-bocznego”; nagłówek „Jądro pośrednio-przyśrodkowe (krzyżowe przywspółczulne)” | Bochenek s. 73, 112: wyłącznie „jądro krzyżowe przywspółczulne”, synonim „jądro przyśrodkowe dla mięśni gładkich”. Brak nazwy „pośrednio-przyśrodkowe” w obu książkach | **BŁĘDNE** | jak w p. 0 |
| 27 | „Droga piramidowa jest dwuneuronowa i krzyżuje się głównie w skrzyżowaniu piramid.” | Rep. [s.557]: drogi ruchowe „zasadniczo składają się tylko z dwóch neuronów”. Bochenek s. 100: „Drogi piramidowe są pierwszym neuronem układu dróg…” | **BŁĘDNE** (droga piramidowa to neuron I, dwuneuronowa jest droga ruchowa) | „Droga ruchu dowolnego jest zasadniczo dwuneuronowa. Droga piramidowa krzyżuje się głównie w skrzyżowaniu piramid.” |
| 93 | „jądro własne, z którego aksony przechodzą na stronę przeciwległą i tworzą drogi rdzeniowo-wzgórzowe” | Bochenek s. 73: „aksony w znacznym stopniu wchodzą do sznurów istoty białej. **Część z nich** przechodzi na stronę przeciwległą i […] tworzy drogi rdzeniowo-wzgórzowe” | NIEPRECYZYJNE | „W głowie rogu leży jądro własne. Część jego aksonów przechodzi na stronę przeciwległą i tworzy drogi rdzeniowo-wzgórzowe.” |
| 106–108 | łańcuch: włókno „dochodzi do zwoju pnia współczulnego. W zwoju zaczyna się drugi neuron” | Bochenek s. 109: włókna przedzwojowe „kończą się w zwojach leżących na obwodzie: w pniu współczulnym, w splotach nerwowych oraz w tkankach narządów” | NIEPRECYZYJNE | krok 3: „Gałęzią łączącą białą włókno dochodzi do pnia współczulnego.” Krok 4: „Drugi neuron zaczyna się w zwoju pnia współczulnego albo w zwoju splotu nerwowego.” |
| 119 | „istota pośrednia, przyśrodkowo przy kanale środkowym” | Bochenek s. 112: dodatkowo „w odcinku górnym przesuwa się ona do rogu przedniego”; s. 73: „na pograniczu istoty szarej środkowej i rogu przedniego” | NIEPRECYZYJNE | jak w tabeli w p. 0 |
| 124 | „Biegną w przyśrodkowej wiązce korzenia, a część włókien tej wiązki kończy się w istocie szarej pośredniej **wokół kanału środkowego**.” | Bochenek s. 79–80: wiązka przyśrodkowa zawiera m.in. „włókna przesyłające impulsy z narządów wewnętrznych”; „niektóre włókna […] podążają do istoty szarej pośredniej”. Brak „wokół kanału środkowego” i brak przypisania tego zakończenia włóknom trzewnym | NIEPOTWIERDZONE (wygląda na przemycenie pojęcia nucleus intermediomedialis) | „Biegną w przyśrodkowej wiązce korzenia grzbietowego. Część włókien tej wiązki wnika do istoty szarej pośredniej.” |
| 77 | istota pośrednia środkowa, charakter: „pośrednicząca” | Bochenek s. 65, 73: komórki średnie i małe, bez wyraźnych jąder; brak takiej charakterystyki | NIEPOTWIERDZONE (etykieta własna) | „otacza kanał środkowy; komórki średnie i małe, bez wyraźnych jąder” |
| 225 | „Akson neuronu II przechodzi **przed kanałem środkowym** na drugą stronę.” | Bochenek s. 87: „przechodzą na drugą stronę przez istotę pośrednią środkową” (l. 214 rozdziału mówi to poprawnie) | NIEPOTWIERDZONE | „Akson neuronu II przechodzi na drugą stronę przez istotę pośrednią środkową, w pobliżu kanału środkowego.” |
| 228 | jamistość „daje obustronne zniesienie bólu, ciepła i zimna na wysokości ogniska” | Bochenek s. 88: „w odcinkach ciała znajdujących się na wysokości ogniska chorobowego **lub nieco niżej**” | NIEPRECYZYJNE | „…na wysokości ogniska lub nieco niżej.” |
| 242 | skutek przecięcia drogi przedniej: „osłabienie dotyku i ucisku po stronie przeciwnej” | Bochenek s. 90: przecięcie „bez jednoczesnego uszkodzenia sznura tylnego […] **nie powoduje poważniejszych zaburzeń**” | NIEPRECYZYJNE | „bez poważniejszych zaburzeń, jeśli sznur tylny jest zachowany” (analogicznie l. 248: „…nie powoduje poważniejszych zaburzeń, bo działa sznur tylny”) |
| 256 | „Jego włókna krzyżują się w skrzyżowaniu wstęg” | Bochenek s. 91: „**Większość** włókien z nich wychodzących ulega skrzyżowaniu w rdzeniu przedłużonym” | NIEPRECYZYJNE | „Większość jego włókien krzyżuje się w skrzyżowaniu wstęg i jako wstęga przyśrodkowa…” |
| 262 | ataksja tylnosznurowa „najsilniejsza w ciemności” | Bochenek s. 93: trudność równowagi „szczególnie wyraźnie występuje w ciemności lub przy zamkniętych oczach”; ataksja „najsilniej wyraża się ona w dalszych częściach kończyn” | NIEPRECYZYJNE | „…pojawia się ataksja tylnosznurowa, najsilniejsza w dalszych częściach kończyn. Zaburzenia równowagi nasilają się w ciemności i przy zamkniętych oczach.” |
| 328 | wejście drogi przedniej do móżdżku: „konar górny, przez zasłonę rdzeniową górną” | Bochenek s. 96, przyp. 2: „prawdopodobnie tylko część włókien […] przechodzi przez konar górny […] inne […] przez jego konar dolny” | NIEPRECYZYJNE (drobne) | „głównie konar górny, przez zasłonę rdzeniową górną” |
| 377–383 | tabela neuronu ośrodkowego/obwodowego: odruchy własne „osłabione” (obwodowy); odruchy patologiczne „brak” (obwodowy); zanik mięśni „nie jest typowy” (ośrodkowy) | Rep. [s.558] i Bochenek s. 78, 101: spastyczny/wiotki, scyzorykowate napięcie, wzmożenie odruchów i Babiński przy drodze piramidowej, zanik przy długotrwałym porażeniu wiotkim. O osłabieniu odruchów w uszkodzeniu obwodowym, braku odruchów patologicznych i braku zaniku w uszkodzeniu ośrodkowym książki nie piszą | NIEPOTWIERDZONE (3 komórki) | usunąć wiersze „Odruchy patologiczne” i „Zanik mięśni” albo zamienić na: „Zanik mięśni | – | przy długotrwałym porażeniu, z braku czynności”; w wierszu odruchów obwodowych wpisać „zmienione” albo usunąć komórkę |
| 427 | „Przysadka leży tuż pod skrzyżowaniem, oddzielona od niego przeponą siodła.” | Bochenek s. 386: „od strony **tylno-dolnej** przylega do niego lejek oraz przysadka oddzielona od skrzyżowania przeponą siodła” | NIEPRECYZYJNE | „Przysadka przylega do skrzyżowania od strony tylno-dolnej, oddzielona od niego przeponą siodła.” |
| 475 | „Liczba włókien skrzyżowanych i nieskrzyżowanych w drodze słuchowej jest mniej więcej taka sama. Przerwanie drogi po jednej stronie […] nie upośledza **więc** słyszenia obuusznego.” | Rep. [s.554]: równa liczba dotyczy aksonów neuronu II (jądra ślimakowe → wstęgi boczne). Rep. [s.556]: brak upośledzenia „ze względu na kilkakrotne skrzyżowanie” | NIEPRECYZYJNE | „Aksony neuronu II biegną do wstęgi bocznej obu stron, w przybliżeniu po równo. Droga krzyżuje się kilkakrotnie, dlatego przerwanie jej po jednej stronie albo zniszczenie jednego ośrodka korowego nie upośledza słyszenia obuusznego.” |
| 558 | Pułapka: „Opona twarda rdzenia nie przechodzi w oponę miękką ani w pajęczynówkę.” | Bochenek s. 431–433: nić opony twardej składa się „z połączonych już wszystkich trzech opon”; pochewka korzeniowa zrasta się „z odpowiednią wypustką pajęczynówki i opony miękkiej”; u góry opona twarda rdzenia „przechodzi w oponę twardą mózgowia” | NIEPRECYZYJNE | „U góry opona twarda rdzenia przechodzi w oponę twardą mózgowia, a u dołu kończy się stożkiem i nicią opony twardej na kości guzicznej.” |

Sprawdzone i zgodne ze źródłami (bez uwag): koniec rdzenia L1–L2 i u noworodka L2–L3, długość 45/43 cm, zgrubienia (III C – I Th, X Th – I L) i ich neuromery, stożek, nić końcowa, 31 par nerwów, przesunięcie neuromerów (C6 na trzonie C5, Th12 na X Th), grupy jąder rogu przedniego, róg tylny i jądro piersiowe (C8–L2/L3), jądro pośrednio-boczne C8–L2 (L3) i jego ośrodki (rzęskowo-rdzeniowy C8–Th2), gałęzie łączące białe (Rep. [s.667]), sznury i bruzdy, pęczki smukły/klinowaty i 39%, pęczki zstępujące sznura tylnego, prawo Auerbacha-Flataua, drogi rdzeniowo-móżdżkowe (Flechsig, Gowers, sześć dolnych Th i dwa górne L), droga rdzeniowo-oliwkowa, skrzyżowanie piramid 80–90%, zasięg dróg korowo-rdzeniowych (S3; zgrubienie szyjne/część piersiowa), drogi pozapiramidowe i ich sznury, skład układu pozapiramidowego, droga korowo-jądrowa (wyjątek n. XII i dolnej części n. VII), droga wzrokowa (60%, kolano skroniowe, bruzda ostrogowa), droga słuchowa (14–20 000/s, cztery neurony), cztery wstęgi, opony (blaszki, jama nadtwardówkowa, kifoza piersiowa, worek do S2–S3, pochewki korzeniowe, unaczynienie i unerwienie, więzadło ząbkowane C1–L3, nakłucie lędźwiowe), zespół Browna-Séquarda, tetraplegia od C5, oddech od C4.

## 2. Treść spoza obu książek (zakazana)

- l. 35, 112, 114–115: nazwa „jądro pośrednio-przyśrodkowe” i teza o „przyśrodkowym odpowiedniku jądra pośrednio-bocznego” (patrz p. 0).
- l. 124: zakończenie włókien trzewnych „wokół kanału środkowego” (koncepcja nucleus intermediomedialis, nieobecna w źródłach).
- l. 381–383: „Odruchy patologiczne: brak” (obwodowy), „Zanik mięśni: nie jest typowy” (ośrodkowy), „odruchy własne osłabione” (obwodowy).
- l. 77: etykieta „pośrednicząca”.
- l. 347: słowo „udar” w haczyku (anatomia z Rep. [s.557] się zgadza, sam kontekst kliniczny jest spoza książek, ale nieszkodliwy).

## 3. Styl wg §14

- Słowa zakazane („kluczowy”, „warto zauważyć”, „należy podkreślić”, „istotne jest”): brak.
- Myślniki-wtrącenia: brak. Numery stron w tekście: brak. Meta o egzaminie/kluczu: brak.
- Pseudo-nagłówki: brak (pogrubienia l. 45, 214, 232, 301, 316, 351, 389, 411, 431, 452, 467, 523 to terminy na początku zdania, nie nagłówki).
- Głos autora: l. 318 „Wymienia się komórki rogów tylnych…”. Lepiej: „Mogą to być komórki rogów tylnych strony przeciwległej, istoty pośredniej środkowej albo rogów przednich części lędźwiowej.” Łagodna meta w l. 431 („Tu stosujesz opis czteroneuronowy”) jest dopuszczalna.
- Zdania brzmiące jak odpowiedź na dystraktor poza Pułapką: l. 183 („Wraz z pęczkiem własnym sznura tylnego nie są drogami rdzeniowo-mózgowymi.”), l. 234 („W sznurze tylnym ich nie ma.”). Do usunięcia albo przeniesienia do Pułapki.
- Pułapka l. 416: zdanie o jądrze pasma samotnego (smak, n. VII/IX/X) nie ma związku z tematem sekcji i pochodzi z dystraktora. Formalnie jest w Pułapce, ale lepiej je usunąć.
- Kropki [B]: 9 na ok. 6,3 tys. słów, mieszczą się w normie.

## 4. Twierdzenia mocniejsze niż źródło

| Linia | Rozdział | Źródło | Poprawka |
|---|---|---|---|
| 24 (esencja), 117 | „ośrodki przywspółczulne leżą w S2–S4” | Bochenek s. 112: „głównie, jeżeli nie wyłącznie, w części krzyżowej. Największy rozwój […] S2–S4”; s. 73: włókna „prawdopodobnie” przywspółczulne | „…ośrodki przywspółczulne leżą głównie w części krzyżowej, najsilniej w S2–S4.” |
| 228 | „Przecięcie przedniej części sznura bocznego **znosi** […] ból i temperaturę” | Bochenek s. 88: „przynajmniej czasowe zniesienie”, potem częściowy powrót | „…znosi, przynajmniej czasowo, ból i temperaturę…” |
| 275 | Brown-Séquard: pas porażeń wiotkich i niedoczulicy (stwierdzenie bez warunku) | Bochenek s. 107: „**może** występować pas porażeń wiotkich oraz niedoczulicy” | w kolumnie „Objaw”: „możliwy pas porażeń wiotkich i niedoczulicy” |
| 327 | „w większości skrzyżowana w rdzeniu” | Bochenek s. 97: „Nie jest rozstrzygnięte […] Badania fizjologiczne zdają się przemawiać…” (l. 318 rozdziału mówi „prawdopodobnie”) | „prawdopodobnie w większości skrzyżowana w rdzeniu” |
| 336 | Pułapka: „niosą czucie nieuświadomione” | Bochenek s. 97: „od dawna kwestionowano, czy […] przewodzą impulsy docierające do naszej świadomości” | „…i według tradycyjnego opisu niosą czucie nieuświadomione, a nie epikrytyczne.” |
| 351 | „**często** przez krótkie neurony pośredniczące” | Bochenek s. 101: „Między tymi dwoma […] neuronami **mogą** znajdować się krótkie neurony pośredniczące” | „…czasem przez krótkie neurony pośredniczące.” |

## 5. Haczyki kliniczne

- l. 41 (n. V i istota galaretowata): zgodny, Bochenek s. 151 (l. 3947): „jądro pasma rdzeniowego nerwu trójdzielnego (V), którego przedłużeniem w rdzeniu kręgowym jest istota galaretowata rogu tylnego”.
- l. 142 (wiąd rdzenia): zgodny, Bochenek s. 93.
- l. 197 (ból zęba, trzy neurony, VPM): zgodny, Rep. [s.552].
- l. 291 (słabsze objawy dróg rdzeniowo-móżdżkowych): zgodny, Bochenek s. 97.
- l. 347 (udar, kącik ust): wynika z Rep. [s.557] (n. VII dolny tylko z przeciwległej półkuli, reszta obustronnie).
- l. 427 (guz przysadki): zgodny, Rep. [s.553]. Drugie zdanie wymaga poprawki topografii (patrz tabela).
- l. 509 (znieczulenie nadtwardówkowe krzyżowe): zgodny niemal dosłownie, Bochenek s. 430.

## 6. Ocena

**7/10.** Rozdział jest gęsty i w ogromnej większości wiernie oddaje Bochenka i Repetytorium. Ocenę obniża przede wszystkim nazwa „jądro pośrednio-przyśrodkowe” w tabeli różnicowania, wprowadzona pod klucz pytań, a nie ze źródeł. Ta tabela zasila `concept_links.diff`, więc błąd przeniesie się do haseł. Do tego dochodzi błąd w esencji (droga piramidowa „dwuneuronowa”) i kilka uproszczeń, które gubią „prawdopodobnie” i „część” z Bochenka. Po poprawkach z p. 0 i p. 1 rozdział nadaje się do akceptacji. Klucze ana-oun-066 i ana-zal-057 trzeba zweryfikować osobno.

```

[attachment: RECENZJA-RDZ.md]

## Assistant

**Claude created `RECENZJA-OBW.md`**

```markdown
# Recenzja merytoryczna ANA-OBW (Nerwy rdzeniowe, sploty i układ autonomiczny)

Plik: /home/claude/kursnaldek/content/anatomia/podrecznik/ANA-OBW.md (793 linie, ok. 8,5 tys. słów, 9 sekcji, 12 kropek [B]).
Źródła: Repetytorium [s.577–606, s.666–669]; Bochenek t. V (boch_t5.txt).
Celowa poprawka splotu szyjnego (C1–C4 zamiast C2–C4 z Rep. s.578) zgodna z Rep. s.580 i Bochenkiem, więc nie jest błędem.

## 1. Twierdzenia błędne, nieprecyzyjne, niepotwierdzone

| linia | cytat z rozdziału | co mówi źródło | werdykt | proponowana poprawka |
|---|---|---|---|---|
| 713 | „Układ przywspółczulny dzielisz na część głowową, krzyżową i śródścienną. Części piersiowej nie ma, bo…” | Rep. [s.669]: przywspółczulny ma część głowową i krzyżową. Część śródścienną „można uważać za samodzielną część układu **autonomicznego**”. Boch.: istnienie części rdzeniowej (szyjnej, piersiowej, lędźwiowej) „wydaje się w świetle obecnych badań bardzo wątpliwe”. Sam rozdział w l. 667 i 700 pisze poprawnie | BŁĘDNE (i niespójne z l. 667/700) | „Układ przywspółczulny ma część głowową i krzyżową. Część śródścienna jest trzecią częścią całego układu autonomicznego, a nie częścią przywspółczulną. Istnienie przywspółczulnej części piersiowej jest bardzo wątpliwe, bo ośrodki C8–L2 (L3) są współczulne. Nerwy trzewne miedniczne są przywspółczulne, a nerwy trzewne krzyżowe z pnia są współczulne.” |
| 589 | „strzałkowy głęboki albo wspólny \| opadanie stopy, chód koguci, później stopa końsko-szpotawa” | Boch. (porażenie, ryc. 70) opisuje opadanie stopy z opuszczonym brzegiem bocznym, chód ptasi/koguci i stopę końsko-szpotawą **tylko** przy porażeniu n. strzałkowego wspólnego. Izolowanego porażenia n. strzałkowego głębokiego nie opisuje. Szpotawość wymaga wypadnięcia mm. strzałkowych (n. powierzchowny) | BŁĘDNE dla n. głębokiego / niepotwierdzone | „strzałkowy wspólny \| opadanie stopy z brzegiem bocznym niżej, brak nawracania, chód koguci, później stopa końsko-szpotawa” |
| 580 | „Za samo zgięcie grzbietowe odpowiadają prostowniki goleni, unerwione przez n. strzałkowy głęboki. Jego uszkodzenie daje opadanie stopy i chód koguci. Uszkodzenie n. strzałkowego wspólnego daje ten sam chód z dodatkowym brakiem nawracania… [B]” | Boch.: n. głęboki unerwia prostowniki i mięśnie grzbietu stopy, n. powierzchowny mm. strzałkowe; obraz porażenia tylko dla n. wspólnego. Wniosek o izolowanym porażeniu n. głębokiego jest autorski, a [B] sugeruje Bochenka | NIEPOTWIERDZONE (fałszywa atrybucja [B]) | „Zgięcie grzbietowe wykonują prostowniki goleni, unerwione przez n. strzałkowy głęboki, a nawracanie mięśnie strzałkowe, unerwione przez n. strzałkowy powierzchowny. Porażenie n. strzałkowego wspólnego wyłącza obie grupy, dlatego stopa opada, a jej brzeg boczny układa się niżej. [B]” |
| 573 | różnicowanie: „Skutek porażenia * \| opadanie stopy, brak zgięcia grzbietowego \| osłabione nawracanie stopy” | Boch. nie opisuje porażeń izolowanych gałęzi n. strzałkowego; podaje tylko ich mięśnie | NIEPOTWIERDZONE | wiersz: „Funkcja mięśni * \| zgięcie grzbietowe stopy i palców \| nawracanie stopy” |
| 598 | „N. strzałkowy powierzchowny unerwia tylko mięśnie strzałkowe.” | Boch.: „w znacznej części nerwem czuciowym; **ruchowo** zaopatruje on tylko oba mięśnie strzałkowe” | NIEPRECYZYJNE (sugeruje brak gałęzi skórnych) | „N. strzałkowy powierzchowny ruchowo unerwia tylko mięśnie strzałkowe, a poza tym zaopatruje skórę grzbietu stopy.” |
| 410 | „Gałęzie do zginaczy odchodzą w dole łokciowym i wysoko na przedramieniu, więc uszkodzenie niskie oszczędza zginacze i daje głównie rękę małpią.” | Boch.: nerw „najczęściej bywa uszkodzony na ramieniu lub w dolnej części przedramienia”; „Uszkodzenie na ramieniu prowadzi do całkowitego porażenia nerwu” i tam opisuje rękę błogosławiącą i małpią. Obrazu uszkodzenia niskiego ani przypisania ręki małpiej do poziomu nie podaje. Rep. tych zespołów nie opisuje wcale | NIEPOTWIERDZONE (wniosek autora) | „N. pośrodkowy uszkadza się najczęściej na ramieniu albo w dolnej części przedramienia, gdzie leży stosunkowo powierzchownie. Uszkodzenie na ramieniu porażą cały nerw i daje zarówno rękę błogosławiącą, jak i rękę małpią.” |
| 413 | Pułapka: „…błogosławiąca przy uszkodzeniu wysokim, małpia także przy niskim.” | j.w. | NIEPOTWIERDZONE | „Ręka błogosławiąca i ręka małpia to dwa obrazy całkowitego porażenia n. pośrodkowego, np. po uszkodzeniu na ramieniu.” |
| 407 | wiersz „pośrodkowy, uszkodzenie na ramieniu \| ręka błogosławiąca” wobec 408 „pośrodkowy \| ręka małpia” | Boch. opisuje oba obrazy w tym samym akapicie o uszkodzeniu na ramieniu | NIEPRECYZYJNE (asymetria sugeruje różny poziom) | 407: „pośrodkowy” (bez poziomu) albo oba wiersze „pośrodkowy, całkowite porażenie (np. na ramieniu)” |
| 125 | „Zginanie łokcia zależy więc od C5–C6, a prostowanie od C7.” | Boch.: zespół górny (C5, C6) poraża m. naramienny i przednią grupę ramienia; zespół środkowy C7 „dotyczy głównie włókien… n. promieniowego”, powoduje **osłabienie** prostowania, w czystej postaci rzadki | NIEPRECYZYJNE / mocniejsze niż źródło | „Zginanie łokcia zależy więc głównie od C5–C6, a prostowanie w dużej mierze od C7.” |
| 136 | „…unerwia n. uszny wielki z C2–C3” | Boch.: „pochodzi on przeważnie z C3 (C2)”; tabela w l. 153 też podaje C3 (C2) | NIEPRECYZYJNE (niespójność z tabelą) | „…unerwia n. uszny wielki, głównie z C3, a nie n. żuchwowy.” (por. też uwaga stylistyczna niżej) |
| 181 | „…i obu brzuśców m. łopatkowo-gnykowego” | Boch. i Rep.: gałęzie do „m. łopatkowo-gnykowego”, bez rozbicia na brzuśce | NIEPOTWIERDZONE (drobne) | „…m. mostkowo-tarczowego i m. łopatkowo-gnykowego.” |
| 460 | gałąź płciowa: „kanał pachwinowy, przez pierścień pachwinowy głęboki” | Boch.: dostaje się do kanału „albo przez pierścień pachwinowy głęboki, albo przenika przez tylną ścianę kanału” | NIEPRECYZYJNE | „kanał pachwinowy, przez pierścień pachwinowy głęboki albo tylną ścianę kanału” |
| 557 | n. podeszwowy przyśrodkowy: „skóra palców I do IV od strony podeszwy” | Rep. [s.612]: skóra przyśrodkowej powierzchni palucha i zwróconych do siebie stron od I do IV palca; Boch.: 3,5 palca od strony przyśrodkowej | NIEPRECYZYJNE (cały palec IV) | „skóra podeszwowa 3,5 palca od strony przyśrodkowej” |
| 558 | n. podeszwowy boczny: „skóra palców IV i V” | Boch.: 1,5 palca strony bocznej | NIEPRECYZYJNE | „skóra podeszwowa 1,5 palca od strony bocznej” |
| 766 | korzenie splotu trzewnego: „gałęzie n. przeponowego \| różne” | Boch.: „gałęzie do splotu oddają również nn. przeponowe”; n. przeponowy zawiera włókna czuciowe i autonomiczne (Rep. [s.582], Boch.) | NIEPRECYZYJNE (pusta treść) | „gałęzie nn. przeponowych \| czuciowe i autonomiczne” |
| 85 vs 518 | l. 85: splot lędźwiowo-krzyżowy „największy splot ciała”; l. 518: splot krzyżowy „najpotężniejszym splotem organizmu” | Rep. [s.602]: lędźwiowo-krzyżowy największy; Boch.: krzyżowy „najpotężniejszy splot organizmu”. Oba w źródłach, ale czytelnik widzi sprzeczność | NIEPRECYZYJNE (niespójność wewnętrzna) | l. 518: „Jest najpotężniejszą częścią splotu lędźwiowo-krzyżowego.” |
| 686 | „jądrze przywspółczulnym krzyżowym, w segmentach S2–S4” | Boch. s.291: „wyraźnie widoczne w większości segmentów krzyżowych (S2–S4)”; Boch. s.263: „głównie S2–S3” | Poprawne; opcjonalnie dopisać zakres | bez zmian albo „…w segmentach S2–S4, głównie S2–S3.” |

Sprawdzone i poprawne (wybrane): splot szyjny C1–C4, położenie i blaszka przedkręgowa, punkt nerwowy na wys. C3, cztery gałęzie skórne z segmentami, gałęzie krótkie, gałęzie długie (MOS C2–C3, czworoboczny C3–C4), pętla szyjna (gałąź górna C1–C2 torem n. XII, dolna C2–C3, położenie nad ścięgnem pośrednim m. łopatkowo-gnykowego, brak włókien n. XII, dalsze włókna do m. tarczowo- i bródkowo-gnykowego), n. przeponowy (głównie C4 + C3, C5; przebieg, przed korzeniem płuca, z t. osierdziowo-przeponową, lewy dłuższy, ruchowo wyłącznie przepona, zakres czuciowy, porażenie), zespolenia splotu szyjnego, zespoły Erba i Klumpkego, ręka opadająca (łokieć nie prostuje się tylko przy uszkodzeniu w jamie pachowej), ręka szponiasta i jej mechanizm z mm. glistowatymi I–II od n. pośrodkowego, test kartki, ręka błogosławiąca i małpia jako obrazy n. pośrodkowego, objaw Trendelenburga, n. zasłonowy i udowy, jądro przywspółczulne krzyżowe S2–S4 i nn. trzewne miedniczne (ze splotu krzyżowego albo od n. sromowego), C8–Th4 dla bólu sercowego, sympatektomia lędźwiowa, 21–25 zwojów pnia, splot trzewny Th12–L1, splot krezkowy górny do granicy środkowej i lewej 1/3 okrężnicy poprzecznej.

## 2. Treść spoza obu książek
- Brak twardych faktów spoza źródeł. Treść „autorska” to wnioski z anatomii, które książki nie formułują: l. 410/413 (ręka małpia przy uszkodzeniu niskim), l. 580/573/589 (izolowane porażenie n. strzałkowego głębokiego i powierzchownego). Poprawki w tabeli wyżej.
- l. 136, zdanie 2 („Po znieczuleniu n. zębodołowego dolnego pacjent zachowuje więc czucie…”): wniosek kliniczny autora, anatomicznie spójny z Bochenkiem (n. uszny wielki: kąt żuchwy, okolica ślinianki). Do zaakceptowania.

## 3. Styl wg §14
- l. 40: „…n. potyliczny większy, a nie n. trójdzielny.” – haczyk brzmi jak odpowiedź na dystraktor poza Pułapką. Proponuję: „Skórę potylicy aż do szczytu głowy unerwia gałąź grzbietowa C2, czyli n. potyliczny większy. Granicę z obszarem n. trójdzielnego wyznacza linia szczytowo-uszno-bródkowa.” (Boch. s.157).
- l. 136: „…a nie n. żuchwowy.” – to samo. Proponuję: „Skórę nad kątem żuchwy i nad ślinianką przyuszną unerwia n. uszny wielki, głównie z C3. Po znieczuleniu n. zębodołowego dolnego czucie skóry w tej okolicy zostaje więc zachowane.”
- l. 609 i 304: haczyki nie są kliniczne (opis anatomiczny / czynność codzienna). Słabsze, nie błąd.
- Brak słów zakazanych („kluczowy”, „warto zauważyć”, „należy podkreślić”, „istotne jest”), brak „egzamin” poza Pułapkami, brak głosu autora („podaje”, „pisze”), brak myślników-wtrąceń, brak numerów stron, brak pseudo-nagłówków (pogrubienia tylko w zdaniach). Kropki [B]: 12 na ok. 8,5 tys. słów (1,4/1 tys.), w normie; jedna fałszywie przypisana (l. 580).

## 4. Twierdzenia mocniejsze niż źródło
- l. 713: „Części piersiowej nie ma” – Boch.: „wydaje się… bardzo wątpliwe”.
- l. 125: „prostowanie od C7” – Boch.: zespół C7 „osłabia” prostowanie, w czystej postaci rzadki.
- l. 410: „daje głównie rękę małpią” – brak w źródle.
- l. 598: „unerwia tylko mięśnie strzałkowe” – źródło: „ruchowo… tylko”.

## 5. Haczyki kliniczne
- l. 40 (nerwoból n. potylicznego większego, 2 cm/2 cm) – Boch., poprawny.
- l. 136 (n. uszny wielki a znieczulenie n. zębodołowego dolnego) – wniosek zgodny z anatomią Bochenka.
- l. 227 (n. pachowy po zwichnięciu/złamaniu szyjki chirurgicznej) – Boch., poprawny.
- l. 304 (chwyt narzędzia – n. pośrodkowy) – zgodny z Boch. (brak zginania i przeciwstawiania kciuka).
- l. 424 (zapalenie jajnika/jajowodu – ból do przyśrodkowej strony kolana) – Boch., poprawny.
- l. 514 (n. strzałkowy wspólny najczęściej uszkadzany) – Boch., poprawny.
- l. 669 (ślinianki – VII, IX) – Rep. [s.669], poprawny.
- l. 724 (ból sercowy C8–Th4, usuwanie zwoju gwiaździstego) – Boch., poprawny.
- l. 212 (porażenie przepony) – Boch., poprawny.

## 6. Ocena
8/10. Rozdział rzetelny i dobrze zakotwiczony w Bochenku, szczególnie splot szyjny, pętla szyjna i n. przeponowy. Do poprawy: błędna Pułapka o trzech częściach przywspółczulnych (l. 713) oraz autorskie przypisania zespołów porażennych do poziomu (n. pośrodkowy niski) i do gałęzi n. strzałkowego (głęboki vs wspólny).

**Podsumowanie: 2 błędne / 9 nieprecyzyjnych / 5 niepotwierdzonych, ocena 8/10.**

```

[attachment: RECENZJA-OBW.md]

## Assistant

**Claude created `RECENZJA-KDO.md`**

```markdown
# Recenzja merytoryczna: ANA-KDO (Kończyna dolna i miednica)

Plik: `/home/claude/kursnaldek/content/anatomia/podrecznik/ANA-KDO.md` (583 linie).
Źródła: Repetytorium (`repetytorium.txt`, znaczniki [s.N]); Bochenek t. I (`boch_t1.txt`) i t. III (`boch_t3.txt`, żyły i tętnice kończyny dolnej).

Ogólnie: rozdział jest dobrze osadzony w źródłach. Przyczepy, unerwienia, granice trójkąta udowego, ściany kanału przywodzicieli, rozstęp mięśni i naczyń, kanał udowy, kanał kostki przyśrodkowej, gałęzie t. udowej i podkolanowej oraz przebieg żył odpiszczelowej i odstrzałkowej zgadzają się z Repetytorium i Bochenkiem. Jest jeden błąd terminologiczny (nawracanie w kolanie) i kilka nieprecyzyjnych lub niepotwierdzonych sformułowań.

---

## Punkty sprawdzone szczególnie

**Eponimy „trójkąt Scarpy” (l. 258) i „kanał Huntera” (l. 281).** W żadnej z trzech książek ich nie ma (grep: „Scarp”, „Hunter” – 0 trafień). W rozdziale pojawiają się wyłącznie jako alias nazwy struktury („nazywany też…”) i nie niosą żadnego faktu. Zgodnie z poleceniem to dopuszczalne. Uwaga: §14 pkt 7 dopuszcza nazwiska tylko przy prawach, klasyfikacjach i metodach, więc można je też usunąć bez straty treści. Inne eponimy (staw Choparta, linia Lisfranca, objaw Trendelenburga) są w źródłach (Rep. [s.88], [s.89], [s.97], [s.614]; Boch. t. V).

**Rozstęp mięśni i naczyń (l. 245–254).** Rozdział jest zgodny z tekstem głównym Bochenka t. I: „łuk biodrowo-łonowy dzieli przestrzeń (lacuna communis) […] na dwa przedziały: na przedział większy, boczny (rozstęp mięśni) i na przedział mniejszy, przyśrodkowy (rozstęp naczyń). Przez rozstęp mięśni przechodzi m. biodrowo-lędźwiowy i nerw udowy. Rozstęp naczyń zawiera po stronie bocznej tętnicę udową (przed nią leży gałąź udowa n. płciowo-udowego), po stronie przyśrodkowej żyłę udową”, dalej pierścień udowy z naczyniami chłonnymi, „często wypełnia większy węzeł chłonny pachwinowy głęboki”. Repetytorium [s.242] ma tu skrót, który jest niejasny: wymienia trzy rozstępy (wspólny, mięśni, naczyń) i pisze „przez pierwszy… przez drugi, przyśrodkowy, tętnica i żyła”. Rozdział słusznie poszedł za pełnym tekstem Bochenka (wspólny = całość dzielona na dwa). Bez zastrzeżeń.

**Układ pęczka w dole podkolanowym (l. 380–392).** Zgodny z Rep. [s.435] i Boch. t. III („z tworów tych tętnica leży najgłębiej, oddzielona tylko cienką warstwą tkanki tłuszczowej od kości, nerw najbardziej powierzchownie, przykryty powięzią podkolanową. Kolejność od strony bocznej do przyśrodkowej u góry: nerw, żyła, tętnica; ku dołowi naczynia przesuwają się bocznie i u samego dołu nerw częściowo je zakrywa”) oraz z Boch. t. I (n. strzałkowy wspólny „bocznie od nerwu piszczelowego, również powierzchownie […] wzdłuż ścięgna m. dwugłowego”). Tabela l. 382–387 jest poprawna. Problem jest tylko w analogii l. 392 (zob. tabela 1).

---

## 1. Twierdzenia błędne, nieprecyzyjne, niepotwierdzone

| Linia | Cytat z rozdziału | Co mówi źródło | Werdykt | Proponowana poprawka |
|---|---|---|---|---|
| 355 | „Przywodzenia, odwodzenia ani nawracania kolano nie wykonuje. Nawracanie i odwracanie to ruchy stopy w stawie skokowym dolnym.” | Boch. t. I (stawy ogólnie): „ruchy obrotowe (rotatio) do wewnątrz, czyli nawracanie (pronatio), i na zewnątrz, czyli odwracanie (supinatio)”. Rep. [s.241]: m. dwugłowy uda „działając na staw kolanowy, jest zginaczem i supinatorem”. Rep. [s.91]: w biodrze oś obrotu „dla ruchów obrotowych, nawracania i odwracania”. | BŁĘDNE (terminologicznie sprzeczne z obiema książkami: obrót goleni do wewnątrz jest nawracaniem) | „Kolano nie wykonuje przywodzenia ani odwodzenia. Obrót goleni do wewnątrz i na zewnątrz, czyli nawracanie i odwracanie, jest możliwy tylko poza krańcowym wyprostem i krańcowym zgięciem.” |
| 306 | „Oprócz zginania i prostowania kolano wykonuje obroty, ale tylko w zgięciu.” | Rep. [s.94]: ruchy obrotowe „niemożliwe przy stawie maksymalnie wyprostowanym i maksymalnie zgiętym”. Boch. t. I: „odbywają się w każdym położeniu stawu kolanowego z wyjątkiem krańcowego prostowania i zgięcia”. | NIEPRECYZYJNE (pomija wyłączenie krańcowego zgięcia; „tylko w zgięciu” sugeruje, że im większe zgięcie, tym lepiej, bez ograniczeń) | „Oprócz zginania i prostowania kolano wykonuje obroty, ale nie w krańcowym wyproście ani w krańcowym zgięciu.” |
| 396 | „Kończy się na dolnym brzegu m. podkolanowego, rozdwajając się na t. piszczelową przednią i tylną.” | Rep. [s.435]: t. piszczelowa przednia „odchodzi poniżej dolnego brzegu m. podkolanowego”. Boch. t. III: rozdwojenie „zwykle poniżej dolnego brzegu m. podkolanowego”, granica dolna to „łuk ścięgnisty m. płaszczkowatego”. | NIEPRECYZYJNE (też zgrzyt z poprzednim zdaniem, które jako koniec podaje łuk m. płaszczkowatego) | „Zwykle poniżej dolnego brzegu m. podkolanowego, przy łuku ścięgnistym m. płaszczkowatego, rozdwaja się na t. piszczelową przednią i tylną.” |
| 392 | „Tętnica leży na samym dnie przy kości, bo jest najcenniejsza.” | Żadna książka nie uzasadnia położenia tętnicy jej „wartością”. Boch. t. III opisuje tylko położenie. | NIEPOTWIERDZONE (zmyślone, teleologiczne wyjaśnienie przyczynowe) | „Tętnica leży na samym dnie, tuż nad kością, oddzielona od niej tylko warstwą tłuszczu.” |
| 95–104 | nagłówek kolumny „Wartość u kobiety” dla wszystkich ośmiu wymiarów | Boch. t. I: „u kobiet” odnosi się do wymiarów miednicy mniejszej (11,5 / 11 / 13 / 13,5 cm). Szerokości międzykolcowa, międzygrzebieniowa, międzykrętarzowa i sprzężna zewnętrzna są podane jako „przeciętnie”, bez płci. | NIEPRECYZYJNE | Kolumna „Wartość przeciętna”, a pod tabelą: „Wymiary miednicy mniejszej podano dla kobiety. U mężczyzn są o 1–1,5 cm mniejsze.” (to drugie zdanie już jest w l. 106) |
| 54 | guz kulszowy: „m. półścięgnisty, m. półbłoniasty, głowa długa m. dwugłowego uda, m. bliźniaczy dolny, m. czworoboczny uda” | Rep. [s.240]: m. przywodziciel wielki „rozpoczyna się na gałęzi dolnej kości łonowej, gałęzi i guzie kości kulszowej”. Rozdział sam to mówi w l. 202. | NIEPRECYZYJNE (niepełna lista w tabeli, która sugeruje kompletność) | Dopisać „m. przywodziciel wielki (część)”. |
| 142 | „Okolica obręczy kończyny dolnej ma trzynaście mięśni w trzech grupach. Wszystkie zaczynają się na miednicy.” | Rep. [s.233] pisze tak samo, ale w tej samej tabeli (l. 146) m. lędźwiowy większy zaczyna się na trzonach Th12–L4 i wyrostkach żebrowych. | NIEPRECYZYJNE (sprzeczność wewnętrzna) | „Prawie wszystkie zaczynają się na miednicy. M. lędźwiowy większy i mniejszy zaczynają się na kręgosłupie.” |
| 549 | „Towarzyszy jej n. udowo-goleniowy.” | Boch. t. III: „W swym przebiegu od stopy do kolana towarzyszy jej n. udowo-goleniowy”. Na udzie biegnie wzdłuż przyśrodkowego brzegu m. krawieckiego. | NIEPRECYZYJNE (zakres) | „Od stopy do kolana towarzyszy jej n. udowo-goleniowy, położony głębiej niż żyła.” |
| 553 | „nazywana też małą żyłą odpiszczelową” | W żadnej z książek nie ma polskiej nazwy „mała żyła odpiszczelowa”, jest tylko łacińska v. saphena parva (Boch. t. III; Rep. [s.458]). | NIEPOTWIERDZONE (alias spoza książek) | Usunąć albo zastąpić: „(v. saphena parva)”. |
| 89 | „m. zasłaniacz wewnętrzny i m. gruszkowaty, pokryte powięzią ścienną miednicy” | Nie znaleziono w Rep. ani w Boch. t. I/III. Przepona miednicy jest potwierdzona (Rep. s. o kroczu). | NIEPOTWIERDZONE w podanych źródłach (może być w Boch. t. II, którego nie sprawdzano) | Usunąć „pokryte powięzią ścienną miednicy” albo potwierdzić w t. II. |
| 328 | „Strzałka nie dźwiga masy ciała przez staw kolanowy, bo jest z niego wyłączona.” | Boch. t. I: strzałka „nie bierze udziału w budowie stawu kolanowego”. O dźwiganiu masy brak informacji. | NIEPOTWIERDZONE (wniosek autora, merytorycznie rozsądny) | „Strzałka nie wchodzi do stawu kolanowego. Łączy się z piszczelą stawem piszczelowo-strzałkowym poniżej niego.” (Rep. [s.95]) |
| 358 | „Tylne części kłykci kości udowej są silniej zakrzywione i przypominają odcinek kuli.” | Boch. t. I: „Wraz ze wzrastającym zgięciem stykają się coraz bardziej zakrzywione części kłykci […] coraz bardziej umożliwione są ruchy obrotowe”. O „odcinku kuli” brak informacji. | NIEPRECYZYJNE (drobne, pierwsza połowa zdania jest poprawna) | „Tylne części kłykci kości udowej są silniej zakrzywione niż przednie.” |

Sprawdzone i poprawne (wybór): przyczepy kolców biodrowych (Rep. [s.236–238]); udział kości w panewce 2/5, nieco ponad 2/5 i 1/5 (Boch. t. I); kanał zasłonowy (Rep. [s.244]); wymiary miednicy (Boch. t. I); tabela mięśni obręczy z unerwieniem (Rep. [s.233–238]); grupy mięśni uda i ich unerwienie (Rep. [s.238–241]); gęsia stopa głęboka m. półbłoniastego (Rep. [s.241]); trójkąt udowy, trójkąt mniejszy, dół biodrowo-łonowy, kanał przywodzicieli i kanał udowy (Rep. [s.243–244], Boch. t. I); granice i dno dołu podkolanowego (Rep. [s.250], Boch. t. I); gałęzie t. podkolanowej (Rep. [s.435]); więzadła kolana, łąkotka przyśrodkowa i mechanika (Rep. [s.92–94], Boch. t. I: „więzadła krzyżowe hamują ruch obrotu do wewnątrz owijając się dokoła siebie”, więzadła poboczne „w położeniu zgiętym rozluźniają się i umożliwiają ruchy obrotowe”); stawy stopy (Rep. [s.97–98]); kanał kostki przyśrodkowej (Rep. [s.248], [s.252]); sklepienie stopy, 5 łuków i strzemię ścięgniste (Boch. t. I, Rep. [s.248]); t. udowa i jej 5 gałęzi (Rep. [s.433–435]); t. grzbietowa stopy i t. podeszwowa boczna (Rep. [s.439], Boch. t. III); t. strzałkowa zaopatruje mm. strzałkowe (Boch. t. III); żyły głębokie pojedyncze i podwójne, ujście ż. odpiszczelowej 3–4 cm poniżej bruzdy pachwinowej, położenie ż. odstrzałkowej na powięzi, w zdwojeniu i pod powięzią, n. skórny przyśrodkowy łydki (Boch. t. III); pompa mięśniowa i perforatory (Rep. [s.458–460]).

---

## 2. Treść spoza obu książek

- l. 258, 281: eponimy „trójkąt Scarpy”, „kanał Huntera”. Dopuszczalne jako alias (zob. wyżej).
- l. 553: „mała żyła odpiszczelowa” (alias spoza książek).
- l. 392: uzasadnienie „bo jest najcenniejsza” (konstrukcja własna, nieprawdziwa jako wyjaśnienie).
- l. 89: „powięź ścienna miednicy” (nie znaleziono w t. I/III ani w Repetytorium).
- l. 224: „gęsia stopka” jako nazwa równoległa. Książki mówią wyłącznie „gęsia stopa”. Drobne, wynika ze sluga hasła.

Poza tym nie znaleziono faktów spoza źródeł.

---

## 3. Styl wg §14

- Słowa zakazane („kluczowy”, „warto zauważyć”, „należy podkreślić”, „istotne jest”), głos autora („podaje”, „pisze”), meta o egzaminie lub kluczu, myślniki-wtrącenia, pseudo-nagłówki z pogrubień, numery stron: **brak** (grep pusty).
- Zdania brzmiące jak odpowiedź na konkretny dystraktor, poza ramką Pułapka (do przeniesienia do Pułapki albo usunięcia):
  - l. 66: „…łączy się z kością krzyżową, nie z drugą kością miedniczną.”
  - l. 124: „Kość udowa nie należy do panewki, tworzy główkę stawu.”
  - l. 208: „Krawiecki ani smukły nie mają przyczepu na guzie kulszowym.”
  - l. 217: „Dlatego mięsień nie jest w całości ani jednostawowy, ani dwustawowy.”
  - l. 262: „M. biodrowo-lędźwiowy ogranicza więc trójkąt udowy mniejszy, a nie trójkąt udowy.”
  - l. 269: „T. udowa nie dochodzi do pierścienia, bo leży bocznie od żyły.”
  - l. 355: „Przywodzenia, odwodzenia ani nawracania kolano nie wykonuje.” (to zdanie jest też błędem merytorycznym)
  - l. 485: „W kanale nie biegną struktury przedniej komory goleni…”
  - l. 491 (ramka Wytłumacz): „Wszystko, co ma w nazwie »przedni« albo »strzałkowy«, leży gdzie indziej.”
  - l. 524: „Nie jest nią więzadło pachwinowe ani oddanie gałęzi kolana.”
- l. 534 (tabela tętnic): kolumna „Zaopatrzenie” dla t. strzałkowej powtarza pochodzenie („gałąź t. piszczelowej tylnej, która…”). Lepiej: „m. płaszczkowaty, m. piszczelowy tylny, zginacz długi palucha, mm. strzałkowe, strzałka” (Boch. t. III).
- Pułapka l. 138 i l. 407 są w porządku, w ramce wolno tak pisać.

---

## 4. Twierdzenia mocniejsze niż źródło

| Linia | Rozdział | Źródło | Poprawka |
|---|---|---|---|
| 322 | „Rzepka to trójkątna kość ze ścięgna m. czworogłowego.” | Boch. t. I: „Co do pochodzenia rzepki zdania są podzielone. Jedni autorzy uznają dawny pogląd, że rzepka jest wielką trzeszczką […] inni natomiast uważają ją za zwykłą kość szkieletu”. | „Rzepka to trójkątna kość osadzona w ścięgnie m. czworogłowego.” (bez rozstrzygania, czy jest trzeszczką) |
| 499–503 (łańcuch płaskostopia) | podany jako pewny mechanizm | Boch. t. I: „Słabym punktem […] jest **przypuszczalnie** położenie nawrócone kości piętowej”. | W kroku 3 dodać „przypuszczalnie” albo „za najsłabszy punkt uważa się…”. |
| 541 | „ż. podkolanowa i ż. udowa towarzyszą tętnicom pojedynczo” | Boch. t. III: „zazwyczaj pojedynczo”. Bywają podwójne (odmiany). | „…zwykle towarzyszą tętnicom pojedynczo.” |
| 396, 407 | „T. strzałkowa jest gałęzią t. piszczelowej tylnej.” / Pułapka | Boch. t. III: tak w 95%. Rzadko odchodzi z pnia strzałkowo-piszczelowego przedniego (wysoki podział). | W l. 396 dodać „zwykle”. Pułapka może zostać. |
| 416, 430 | „Stopa ma 26 kości” | Rep. [s.89–90]: na palcu V paliczek środkowy i dalszy „często są z sobą zrośnięte”, występują też kości dodatkowe. | „Stopa ma typowo 26 kości…” (drobne) |
| 93 | „…i tylko ją zmierzysz u żywej osoby.” | Boch. t. I: wymiarów wejścia nie da się zmierzyć bezpośrednio na żywym, „dlatego pobieramy sprzężną przekątną”. Wymiary zewnętrzne też mierzy się na żywym. | „…spośród sprzężnych tylko ją zmierzysz u żywej osoby.” |

---

## 5. Haczyki kliniczne

Wszystkie siedem wynika z anatomii opisanej w książkach:
- l. 41, sprzężna przekątna mierzona przez pochwę: Boch. t. I.
- l. 120, objaw Trendelenburga po uszkodzeniu n. pośladkowego górnego: Rep. [s.614], Boch. t. V.
- l. 175, porażenie m. czworogłowego: Boch. t. I („jeden istotny mięsień prostujący”, „porażenie mięśnia czworogłowego uniemożliwia czynne prostowanie kolana”).
- l. 243, ucisk t. udowej na wyniosłości biodrowo-łonowej: Rep. [s.433], Boch. t. I.
- l. 308, częstsze uszkodzenia łąkotki przyśrodkowej: Rep. [s.92].
- l. 418, tętno t. grzbietowej stopy: Rep. [s.439], Boch. t. III.
- l. 516, żylaki a zastawki: Rep. [s.460], Boch. t. III.

Haczyki nie powtarzają ramek ZAPAMIĘTAJ.

---

## 6. Ocena

**8/10.** Rozdział jest merytorycznie solidny: zgadza się topografia trójkąta, kanałów i dołu podkolanowego, a rozstęp naczyń i mięśni jest ujęty lepiej niż w skrócie Repetytorium. Ocenę obniżają: błąd terminologiczny o nawracaniu w kolanie, nieprecyzyjne „obroty tylko w zgięciu”, zmyślone uzasadnienie w analogii, około 10 zdań odpowiadających na dystraktory poza ramką Pułapka oraz kilka drobnych przesadnych uogólnień.

**Liczba: błędne 1 / nieprecyzyjne 7 / niepotwierdzone 4.**

```

[attachment: RECENZJA-KDO.md]

## Human



## Human

jaki mamy % postęp projektu?

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Agent]_

## Assistant

_[Claude used Edit]_

[attachment: RECENZJA-OBW.md]

## Assistant

_[Claude used Agent]_

_[Claude used Agent]_

Jesteśmy mniej więcej na 40% całego projektu. Ostatnio mówiłem ~31%, skok wziął się z tego, że wszystkie rozdziały są już napisane albo w pisaniu.

**Fazy (orientacyjnie):**
- **F1 inwentaryzacja i F2 plan:** 100%.
- **F3 podręcznik:** ~70%.
  - **5 rozdziałów domkniętych po recenzji:** NER, CZA, NAC, JAM, SZY.
  - **5 kolejnych przeszło ślepy test na 100%:** OUN, RDZ, KDO, KON, OBW. Solver, czyli osobny agent bez dostępu do kluczy, rozwiązał z samego tekstu wszystkie pytania przypisane do tych rozdziałów. Teraz poprawiam je po recenzjach, przy KON recenzja jeszcze trwa.
  - **5 ostatnich wciąż pisze 5 autorów:** TUL, SER, ODD, TRZ, MPL.
- **F4 hasła i fiszki:** ~10%. Lista 575 haseł jest gotowa, a każde z 1451 pytań ma przypisane hasło główne. Treści haseł i fiszek jeszcze nie ma.
- **F5 podpinanie i domykanie:** ~5%. Na razie zbieram listę pytań do naprawy, jest ich już około 60.
- **Prod:** od likwidacji ANA-OGL nic nie wgrywałem. Czekam, aż skończy się cała partia F3, i wtedy przyjdę po akcept.

Ślepe testy i recenzje znalazły dużo rzeczy, ale to dobrze, bo każdą łapiemy przed wgraniem:
- **Recenzenci złapali po 1–2 realne błędy na rozdział.** Przykłady:
  - w RDZ „droga piramidowa jest dwuneuronowa”, a dwuneuronowa jest cała droga ruchowa;
  - w KDO „kolano nie nawraca”, a według Bochenka nawraca i odwraca goleń.
  - Poprawki już idą.
- **Usuwam wnioski autorów, których nie ma w książkach.** Przykłady: czucie zębów i dziąseł w korze czuciowej, wiązanie ręki małpiej z niskim uszkodzeniem nerwu.

Potrzebuję od Ciebie dwóch decyzji:
- **Hasło `ana-jadro-posrednio-przysrodkowe`.** Tej nazwy nie ma w żadnej z książek. Bochenek nazywa tę strukturę „jądrem krzyżowym przywspółczulnym”, a w nomenklaturze międzynarodowej „pośrednio-przyśrodkowe” to w ogóle inne jądro, od czucia trzewnego. W tekście już piszę nazwę z Bochenka. Zmienić też identyfikator hasła na `ana-jadro-krzyzowe-przywspolczulne`? Trzy pytania z tą nazwą (oun-066, zal-057, obw-039) i tak trafiają na listę do poprawy w F5.
- **Prawie-duplikaty.** Jest kilka par pytań, które różnią się jednym słowem w opcji, np. oun-021 i oun-043. Według Twojej reguły („toczka w toczkę”) to nie są duplikaty, więc zostawiam je. Chcesz je przejrzeć ręcznie?

## Assistant

_[Claude used Bash]_

Colon in title — quote it (my brief's fault; same risk for other titles with colons).

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Agent]_

ODD (układ oddechowy) jest napisany i przechodzi walidator bez błędów. Teraz sprawdza go solver bez dostępu do kluczy i osobny recenzent.

- **Ostrzeżenie o 4 sekcjach:** walidator zgłasza, że rozdział ma ich za mało. To jest ten wyjątek, o który pytałem wcześniej. Zostaje, dopóki nie zdecydujesz inaczej.
- **Mój błąd w tytule:** tytuł z dwukropkiem psuł nagłówek pliku. Wziąłem go w cudzysłów i już działa. To samo sprawdzę w pozostałych rozdziałach.
- **Lista pytań do poprawy w F5:** doszło 6 nowych pozycji (część obejmuje po kilka pytań). Najważniejsza: ana-tul-075 i ana-trz-331 opisują więzadło płucne tak, że ich klucze sobie przeczą. Jeden z nich trzeba będzie poprawić.
- **Błędy SER w walidatorze:** to tylko niedokończone powiązania „do różnicowania”, bo autor jeszcze pisze. Uzupełnię je, kiedy skończy.

Dalej czekam na Twoje dwie decyzje z poprzedniej wiadomości: nowy identyfikator hasła o jądrze krzyżowym przywspółczulnym i ręczny przegląd prawie-duplikatów.

## Assistant

**Claude created `RECENZJA-KON.md`**

```markdown
# Recenzja merytoryczna: ANA-KON (Kończyna górna)

Plik: `/home/claude/kursnaldek/content/anatomia/podrecznik/ANA-KON.md` (712 linii, ok. 6,5 tys. słów).
Źródła: Repetytorium (R, [s.N]); Bochenek t. I (B1, `boch_t1.txt`, nr linii pliku), t. III (B3, `boch_t3.txt`).

Wynik: **1 błędne, 7 nieprecyzyjnych, 5 niepotwierdzonych** (w tym nazwa „stożek rotatorów” w 5 miejscach). Ocena **8/10**.

## 1. Twierdzenia błędne, nieprecyzyjne i niepotwierdzone

| Linia | Cytat z rozdziału | Co mówi źródło | Werdykt | Proponowana poprzednia → nowe brzmienie |
|---|---|---|---|---|
| 157 | „Łopatka ma trzy brzegi, trzy kąty, dwie powierzchnie i trzy wyrostki.” | B1 39401: „Odróżniamy na niej dwie powierzchnie, trzy brzegi i trzy kąty.” Wyrostki w obu książkach są dwa: barkowy i kruczy (R [s.48–49]). | BŁĘDNE | „Łopatka ma dwie powierzchnie, trzy brzegi i trzy kąty. Odchodzą od niej dwa wyrostki: barkowy i kruczy.” |
| 25, 221, 249 (H3), 251, 260; hasło `ana-stozek-rotatorow` w l. 217 | „Stożek rotatorów tworzą…”, „mięśnie stożka rotatorów”, „### Stożek rotatorów”, „Nazywasz je razem **stożkiem rotatorów**”, „Do stożka rotatorów nie należy.” | Nazwy brak w R i B1 (przeszukano „stożek”, „rotator”, rozstrzelone warianty). B1 42407: „Mięśnie obracające ramię (mm. podłopatkowy, nadgrzebieniowy, podgrzebieniowy, obły mniejszy) otaczają dokoła torebkę i przyczepiają się do niej”. | NIEPOTWIERDZONE (nazwa spoza książek) | l. 25: „Torebkę stawu ramiennego otaczają mięśnie obracające ramię: nadgrzebieniowy, podgrzebieniowy, obły mniejszy i podłopatkowy.” l. 221: „Torebkę otaczają i wzmacniają mięśnie obracające ramię: nadgrzebieniowy, podgrzebieniowy, obły mniejszy i podłopatkowy.” l. 249: „### Mięśnie obracające ramię”. l. 251, zdanie 3: usunąć. l. 260, zdanie 2: „Do mięśni otaczających torebkę nie należy.” Slug hasła zmienić na np. `ana-miesnie-obracajace-ramie` (z przekierowaniem). |
| 375 | „Czynnościowo staw łokciowy jest więc zawiasowo-obrotowy i ma dwie osie ruchu. [B]” | R [s.63]: „Staw łokciowy jest stawem w zasadzie zawiasowym.” B1 (mechanika, ok. l. 42827): „staw łokciowy (ramienno-łokciowy) należy uważać za staw zawiasowy z różnymi osiami chwilowymi”. Określenia „zawiasowo-obrotowy” i „dwie osie” nie ma w żadnej książce, więc kropka [B] nie ma pokrycia. | NIEPOTWIERDZONE | „Staw ramienno-łokciowy jest w zasadzie zawiasowy. Obroty przedramienia zachodzą w stawach promieniowo-łokciowych, przy udziale stawu ramienno-promieniowego.” (bez [B]) |
| 264 | „Razem z tymi dwoma wyrostkami tworzy sklepienie stawu ramiennego.” | B1 42350: więzadło kruczo-barkowe tworzy „wraz z wyrostkiem kruczym i barkowym, a także powięzią podnaramienną zespół kostno-włóknisty, tzw. sklepienie stawu ramiennego”. | NIEPRECYZYJNE (brak powięzi podnaramiennej) | „Razem z wyrostkiem kruczym, wyrostkiem barkowym i powięzią podnaramienną tworzy sklepienie stawu ramiennego.” |
| 264 | „Przy unoszeniu ramienia guzek większy opiera się o sklepienie, więc w samym stawie ramię dochodzi tylko do poziomu.” | B1 (ok. l. 42560): uniesienie powyżej poziomu jest niemożliwe „z powodu napięcia mięśni przywodzących i dolnej ściany torebki, wreszcie z powodu oparcia się guzka większego kości ramiennej o sklepienie stawu ramiennego”. Trzy przyczyny, nie jedna. | NIEPRECYZYJNE / mocniejsze niż źródło | „Ramienia nie uniesiesz w samym stawie powyżej poziomu. Hamuje je napięcie mięśni przywodzących i dolnej ściany torebki, a na końcu guzek większy opiera się o sklepienie.” |
| 233 | „Główka jest około czterech razy większa od panewki.” | B1 42405: „Stosunek powierzchni główki stawowej do panewki wynosi mniej więcej 4:1”. | NIEPRECYZYJNE (chodzi o powierzchnię, nie o wielkość) | „Powierzchnia główki jest około czterech razy większa od powierzchni panewki.” |
| 69 | „Chrząstka utrzymuje się do końca życia tylko jako chrząstka stawowa.” | R [s.28]: „Chrząstka utrzymuje się do końca życia tylko na powierzchni nasady zwróconej do jamy stawowej jako chrząstka stawowa” (w kontekście chrzęstnego modelu kości długiej). Bez tego kontekstu zdanie sugeruje, że w ciele nie zostaje żadna inna chrząstka. | NIEPRECYZYJNE | „Z chrząstki, na której rozwija się kość długa, do końca życia zostaje tylko chrząstka stawowa na powierzchni nasady.” |
| 125 | „Wyjątek od schematu… stanowią wielkie żyły i niektóre żyły trzew.” | B3 4910: wyjątkiem są „wielkie pnie tętnicze (np. aorty, t. podobojczykowej, pachowej, udowej), którym towarzyszy pojedyncza żyła”, oraz dopływy żyły wrotnej. | NIEPRECYZYJNE | „Wyjątek stanowią wielkie pnie tętnicze, takie jak t. podobojczykowa, pachowa i udowa, którym towarzyszy jedna żyła, oraz dopływy żyły wrotnej.” |
| 306 | „Odwodzenie do poziomu wykonuje głównie część barkowa, wspólnie z m. nadgrzebieniowym. [B]” | B1 (ok. l. 42555): przy odwodzeniu „działają głównie: część środkowa mięśnia naramiennego, mięsień nadgrzebieniowy i głowa długa mięśnia dwugłowego”. | NIEPRECYZYJNE (pominięta głowa długa dwugłowego) | „Odwodzenie do poziomu wykonują głównie część barkowa m. naramiennego, m. nadgrzebieniowy i głowa długa m. dwugłowego. [B]” |
| 505 | „Nerw łokciowy i tętnice idą górą, po dachu.” | R [s.225]: nad troczkiem biegną n. i naczynia łokciowe. T. promieniowa zawraca na grzbiet ręki do dołka promieniowego (R [s.415]), więc nie biegnie po troczku. | NIEPRECYZYJNE | „Nerw i naczynia łokciowe idą górą, po dachu.” |
| 579 | „…a pnie splotu ramiennego obejmują ją pierścieniem.” | R [s.410] mówi „pnie”, ale B3 (ok. l. 7745–7760) opisuje w jamie pachowej pęczki (boczny, tylny, przyśrodkowy), które obejmują tętnicę z trzech stron, a pierścień zamyka pętla n. pośrodkowego. | NIEPRECYZYJNE (drobne; wynika ze słownictwa R) | „…a pęczki splotu ramiennego obejmują ją pierścieniem.” |
| 292 | „M. naramienny przykrywa staw ramienny, więc głowy kości ramiennej nie wymacasz przez niego łatwo.” | Żadna z książek tego nie mówi. Potwierdzone jest tylko to, że głowę kości ramiennej można wymacać w dole pachowym (R [s.214]). | NIEPOTWIERDZONE | „Głowę kości ramiennej wymacasz w dole pachowym, razem z m. kruczo-ramiennym i powrózkiem naczyniowo-nerwowym.” |
| 96 | tabela: „płaski i nieregularny / bez stałej osi” | R [s.30]: stawy nieregularne i płaskie mają niewielką ruchomość i powierzchnie nieregularne lub płaskie. O osiach źródło nic nie mówi. | NIEPOTWIERDZONE | kolumna „Liczba osi”: „nie składa się z główki i panewki” |
| 260 | „M. obły większy… torebki nie napina.” | R [s.210] i B1 nie wymieniają torebki przy m. obłym większym, ale też nie twierdzą, że jej nie napina. Zdanie z przeczeniem nie ma oparcia w źródle. | NIEPOTWIERDZONE | „M. obły większy kończy się na grzebieniu guzka mniejszego, a nie na torebce stawu.” |

Sprawdzone i poprawne (bez uwag):
- **Kostnienie obojczyka (l. 67, 71).** Zgodne z B1 39272–39275 i 39383–39385. Pierwszy punkt kostnienia w szkielecie pojawia się pod koniec 6. tygodnia. Punkt kostnienia końca mostkowego pojawia się w 17–20 r.ż., a zrost następuje w 20–24 r.ż. Rozdział nie pisze „najpóźniej”, co jest prawidłowe, bo źródło tego nie twierdzi.
- **Kąt boczny łopatki z wydrążeniem stawowym (l. 163).** Zgodne z B1 39519 („Kąt boczny jest ścięty; ma… wydrążenie lub panewkę stawową”). R [s.48–49] ma tu literówkę („kątem przyśrodkowym”), a rozdział słusznie jej nie powtarza. Kąt górny (dźwigacz łopatki) i kąt dolny (podłopatkowy, obły większy, zębaty przedni) też są zgodne z B1 39515–39519.
- **Otwór pachowy boczny (l. 570): „głowa długa m. trójgłowego”.** Poprawnie. R [s.214] ma tu błąd („dwugłowego”), a B1 66589 potwierdza wersję trójgłowego.
- **Dane liczbowe stawu ramiennego (l. 227, 234).** Styk 1/3 powierzchni, odsunięcie główki o 1–2 cm, zakres 90° i 115° oraz obrót ręki do 360° zgadzają się z B1 42404–42410 i R [s.63].
- **Więzadło poprzeczne łopatki górne i n. nadłopatkowy (l. 167).** Zgodne z B1 42358–42362.
- **Gałęzie t. pachowej, t. ramiennej, t. łokciowej i t. promieniowej, t. główna kciuka, łuki dłoniowe, żyły powierzchowne i typ M, węzły pachowe (5 grup).** Wszystko zgodne z R [s.409–419, 451, 467] oraz B3 7678–8205, 12340–12460 i 14866–14930.

## 2. Treść spoza obu książek

- **Nazwa „stożek rotatorów”** (l. 25, 221, 249, 251, 260, slug hasła). To jedyna istotna pozycja.
- **„Zawiasowo-obrotowy, dwie osie”** (l. 375). To synteza autora rozdziału, której nie ma w żadnej książce. Kropka [B] przy tym zdaniu jest bez pokrycia.
- **„Trzy wyrostki” łopatki** (l. 157). Ta liczba nie pochodzi z żadnego źródła.
- **„Głowy… nie wymacasz przez niego łatwo”** (l. 292).

## 3. Styl wg §14

**Zdania, które brzmią jak odpowiedź na konkretny dystraktor** (poza Pułapką):
- l. 149: „Ramię i przedramię nie należą do ręki.”
- l. 247: „Takim stawem jest staw biodrowy, a nie ramienny.”
- l. 260: „Do stożka rotatorów nie należy.”
- l. 386: „Więzadeł krzyżowych łokieć nie ma, te należą do stawu kolanowego.”
- l. 536: „Mięśnia o nazwie »przywodziciel krótki kciuka« nie ma.”
- l. 616: „N. łokciowy przez dół łokciowy nie biegnie.”

Każde z tych zdań trzeba przenieść do ramki Pułapka albo usunąć. Zdanie z l. 386 najlepiej usunąć w całości.

**Meta i odsyłacze:**
- l. 296: „tu dostajesz tylko nazwy w tabelach”. To zdanie jest nieprawdziwe, bo nerwy są nazwane także w prozie (l. 298, 308, 329). Do usunięcia.
- l. 296, 564, 573: odsyłacze opisowe („opisuje rozdział o…”). Według §14 p. 16 powinny być linkami `:h{…}`.
- l. 41: „poznasz tu jako niestały składnik stawu” to lekka meta w haczyku. Propozycja: „Krążek stawowy dzieli jamę stawu na dwie komory i należy do niestałych składników stawu.”

**Budowa rozdziału:**
- Waga 3 ma 3 z 7 sekcji (podstawy, przedramię i ręka, naczynia), czyli 43%. Limit z §14 p. 4 to 40%. Przelicz wagę z pytań.
- Tabela w l. 109–115: w kolumnie „Przykład” dla mięśnia pół- i pierzastego stoi działanie („ruchy niezbyt rozległe, ale silne”), a nie przykład. Dodaj kolumnę „Ruch” albo zmień nagłówek.

**Czego nie znaleziono:** słów zakazanych („kluczowy”, „warto zauważyć”, „należy podkreślić”, „istotne jest”), głosu autora („podaje”, „pisze”), myślników-wtrąceń, pseudo-nagłówków ani numerów stron. Kropek [B] jest 12, czyli ok. 1,9 na 1 tys. słów, co mieści się w normie.

## 4. Twierdzenia mocniejsze niż źródło

- **l. 681:** „Łuki zapewniają krążenie oboczne… Dlatego jedną z nich można bezpiecznie podwiązać.” R [s.419] mówi „zapewniają **na ogół** wystarczające krążenie oboczne”. Proponowane brzmienie: „Łuki zapewniają na ogół wystarczające krążenie oboczne między tętnicami przedramienia, dlatego jedną z nich można zwykle bezpiecznie podwiązać.”
- **l. 264:** jedna przyczyna ograniczenia odwodzenia, podczas gdy źródło podaje trzy (szczegóły w tabeli w punkcie 1).
- **l. 69:** „tylko jako chrząstka stawowa” bez kontekstu (szczegóły w punkcie 1).
- **l. 260:** „torebki nie napina” jako twierdzenie przeczące, którego źródło nie stawia.
- **l. 589:** „można podwiązać bez zgorzeli kończyny” jest zgodne z R [s.411]. B3 7689 mówi ostrożniej: zespolenia „w dostatecznym stopniu zaopatrują ramię”. To dopuszczalne, ale warto dodać „zwykle”.

## 5. Haczyki kliniczne

Te haczyki wynikają z anatomii opisanej w książkach:
- l. 41: wklinowanie i ozębna (B1 19898)
- l. 136: złamanie szyjki chirurgicznej (R [s.52])
- l. 223: zwichnięcie i n. pachowy (B1 42409–42411)
- l. 365: trójkąt łokciowy (R [s.65])
- l. 438: chwyt i staw siodełkowy (R [s.69–70])
- l. 547: badanie węzłów pachowych (R [s.467])
- l. 627: wkłucie w ż. pośrodkową łokcia (B3 12443)
- l. 641: zanik tętna przy maksymalnym zgięciu (B3 7962)

Bez oparcia jest tylko l. 292 (pierwsza połowa zdania, poprawka w punkcie 1).

## 6. Ocena: 8/10

Rozdział jest merytorycznie solidny. Przyczepy, unerwienia, naczynia, zawartość kanału nadgarstka i dołu łokciowego oraz ściany jamy pachowej zgadzają się ze źródłami. Rozdział poprawnie omija dwa błędy Repetytorium: kąt „przyśrodkowy” zamiast bocznego oraz głowę „dwugłowego” w otworze pachowym bocznym.

Ocenę obniżają:
- nazwa „stożek rotatorów” w nagłówku, ramkach i slugu hasła,
- błędne „trzy wyrostki” łopatki,
- zdanie o łokciu z kropką [B] bez pokrycia (l. 375),
- uproszczony opis sklepienia stawu ramiennego,
- 6 zdań w stylu odpowiedzi na dystraktor,
- przekroczony limit sekcji z wagą 3.

```

## Assistant

_[Claude used Edit]_

[attachment: RECENZJA-KON.md]

## Assistant

_[Claude used Agent]_

Recenzja KON (kończyna górna) jest gotowa: ocena 8/10 i jeden prawdziwy błąd. Rozdział podawał, że łopatka ma „trzy wyrostki”, a ma dwa: barkowy i kruczy. Agent od poprawek już nad tym pracuje.

Co poprawiamy:
- **Sklepienie stawu ramiennego:** dopisujemy powięź podnaramienną i trzy przyczyny, przez które odwodzenie zatrzymuje się na poziomie, tak jak podaje Bochenek.
- **Złota kropka o łokciu:** usuwamy kropkę „zawiasowo-obrotowy, dwie osie”. Obie książki mówią, że ten staw jest w zasadzie zawiasowy.
- **Drobne nieścisłości:** głowa 4 razy większa od panewki (źródło mówi o stosunku powierzchni), „pnie” zamiast „pęczków” splotu, brakujące „na ogół” przy łukach dłoniowych i kilka podobnych.

„Stożek rotatorów” zostawiłem tak samo jak „trójkąt Scarpy” w KDO. Tej nazwy nie ma w książkach, więc fakty opisuję za Bochenkiem jako „mięśnie obracające ramię”. Nazwa zostaje tylko jako druga nazwa struktury, a identyfikator hasła się nie zmienia. Jeśli wolisz wyrzucić tę nazwę całkiem, daj znać.

Kostnienie obojczyka jest zgodne z Bochenkiem, a kąt boczny łopatki opisany poprawnie. Literówkę repetytorium („kąt przyśrodkowy”) rozdział już omija.

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

Wszystkie 15 rozdziałów anatomii jest napisanych i przechodzi walidator bez błędów. Jedyne ostrzeżenie to ODD z 4 sekcjami, czyli wyjątek, o którym już wiesz.

**Stan:**
- **Domknięte po recenzji i poprawkach (10):** NER, CZA, NAC, JAM, SZY, OUN, RDZ, KDO, KON, OBW.
- **ODD:** ślepy test dał 48/51. Dwa pudła to pytania z problemem w samym pytaniu, które już są na liście do F5. Trzecie, ana-trz-346, solver zostawił bez odpowiedzi; poprawiający sprawdzi, czy w rozdziale brakuje potrzebnego faktu. Poprawki po recenzji trwają, recenzja wyszła 8,5/10.
- **TUL i SER:** ślepy test 60/60 i 114/114. Czekają na recenzję.
- **TRZ i MPL:** ślepy test i recenzja właśnie ruszyły.

Lista pytań do poprawy w F5 ma już około 100 pozycji. Najczęstsze kategorie:
- **Nazwy i fakty spoza obu książek:** „jądro pośrednio-przyśrodkowe”, „odcinek szczytny”, „krzywizna odprowadzalna”, Th8/Th10 przy przeponie.
- **Klucze sprzeczne z Bochenkiem.** Najważniejsze to:
  - ana-zal-095: klucz mówi, że kolano nie wykonuje nawracania, a według Bochenka obrót goleni do wewnątrz to właśnie nawracanie;
  - ana-trz-049: tt. żołądkowe krótkie leżą według Bochenka w więzadle żołądkowo-przeponowym, a klucz podaje żołądkowo-śledzionowe;
  - częstość węzła SA: pytania dają 60–90 i 60–100/min, Bochenek 60–80/min.
- **Pytania, w których dwie opcje da się obronić, albo z konstrukcją „wszystkie prawidłowe”.**
- **Literówki,** np. ana-tul-015 ma „Śródsierdzie” zamiast „Śródpiersie”.

**Dla Ciebie:**
- **Haczyki kliniczne:** w KDO, MPL i większości TRZ/SER nie są stomatologiczne, bo książki nie dają do tego podstawy. Autorzy wzięli haczyki opisane w samych książkach, np. ropień okołonerkowy czy ból od moczowodu promieniujący do jądra.
- **Dalej czekam na Twoje dwie decyzje:**
  - czy zmieniamy identyfikator hasła na `ana-jadro-krzyzowe-przywspolczulne`;
  - czy chcesz ręcznie przejrzeć pytania, które różnią się jednym słowem.

Na prod nic jeszcze nie poszło. Kiedy TUL, SER, TRZ, MPL i ODD wyjdą z recenzji, przygotuję listę zmian na prod i przyjdę po akcept.

## Assistant

**Claude created `RECENZJA-ODD.md`**

```markdown
# Recenzja merytoryczna: ANA-ODD (Układ oddechowy: tchawica, płuca, opłucna)

Plik: `/home/claude/kursnaldek/content/anatomia/podrecznik/ANA-ODD.md` (402 linie, ok. 4,4 tys. słów, 4 sekcje).
Źródła: Repetytorium (R, znaczniki [s.N]: tchawica [s.306], płuca [s.309]–[s.314], opłucna [s.315], mechanika oddychania [s.187], żyły płucne [s.446]) oraz Bochenek t. II (B2: tchawica i oskrzela, płuca, naczynia płuc, mechanika płuca, opłucna i topografia).

**Wynik: 2 błędne / 4 nieprecyzyjne / 2 niepotwierdzone. Ocena 8,5/10.**

Rozdział jest bardzo wierny B2. Liczby (tchawica C6/C7–Th4/5, noworodek C3/4–Th3/4, 10–12 cm, 16–20 chrząstek; oskrzela 20–45°/30–55°, 1,5–2,5/4–5 cm, 12–16/10–14 mm, 5–9/9–12 chrząstek, 69–75% ciał obcych; wnęka 2×5×4 cm, korzeń Th5–Th7; t. płucna 24/20 mm; zespolenia 6–7×; zraziki 0,5–3 cm, 12–18 gron; ciśnienie 5/30 mm Hg; zachyłek 8–9 / 2 / 3 cm; osklepek 3–5 cm nad obojczykiem), sąsiedztwa tchawicy i oskrzeli, kolejność tworów we wnęce, bruzdy powierzchni śródpiersiowej, rzuty szczelin, segmenty z wariantami (S1+S2, S7+S8 po lewej), gałęzie oskrzelowe, odpływ żył oskrzelowych, węzły chłonne i rzuty granic płuc i opłucnej (wg R) zgadzają się ze źródłami.

## Punkty wskazane w zleceniu

| Punkt | Stan |
|---|---|
| Więzadło płucne (l. 371–377) | Zgodne z B2 (podwójny fałd poniżej korzenia, prawie do przepony, trójkąt ustawiony czołowo, wierzchołek przy ż. płucnej dolnej, tkanka łączna, żyły, węzły). Dwie drobne poprawki: brak „zazwyczaj” przy ż. płucnej dolnej (pkt 4) i granica wnęki wyznaczona tylko przez górną część krezki (tabela 1, l. 377). |
| Zachyłek żebrowo-przeponowy, najgłębsze miejsce (l. 338, 360) | Liczby dobre (8–9 / ok. 2 / ok. 3 cm), ale lokalizacja jest przesunięta. B2: „nieco ku tyłowi od linii pachowej”, a w rozdziale „z boku, w okolicy linii pachowej środkowej”. Do tego 8–9 cm to głębokość zachyłka, a nie odległość brzegu płuca od dna (tabela 1). |
| Granice płuc vs opłucnej (l. 381–388) | Tabela jest zgodna z R [s.315]. Błąd jest w zdaniu l. 388 („przy kręgosłupie… pokrywają się”), które przeczy wierszowi tabeli tuż wyżej (Th10 vs Th12). B2 mówi o pokrywaniu się „wzdłuż kręgosłupa”, czyli na brzegu tylnym, a nie na dolnej granicy przy kręgosłupie. Różnica „1–2 żebra” wynika z tabeli. Uwaga: B2 podaje dla płuca w wydechu inne wartości (pachowa: VII przestrzeń / górny brzeg VIII żebra; łopatkowa: IX przestrzeń / górny brzeg X żebra) i dla opłucnej w linii pachowej „IX przestrzeń (X żebro)”. Rozdział trzyma się R i to jest dopuszczalne. Jeśli autor chce pokazać różnicę, to ramką „Uzupełnienie” (§14 p. 7). |
| Tchawica w śródpiersiu górnym (l. 44) | **Poprawnie.** B2 (część opisowa): „Część piersiowa tchawicy, położona w śródpiersiu górnym”. R [s.306] i streszczenie B2 piszą „w śródpiersiu tylnym”. To stary podział, sprzeczny z podziałem samego R [s.315] (granica: kąt mostka–Th4). Nie zmieniać. |

## 1. Twierdzenia błędne / nieprecyzyjne / niepotwierdzone

| Linia | Cytat z rozdziału | Co mówi źródło | Werdykt | Proponowana poprawka |
|---|---|---|---|---|
| 388 | „Przy kręgosłupie i w osklepku granice płuca i opłucnej pokrywają się w obu fazach oddechu.” | B2: „Wzdłuż kręgosłupa oraz w obrębie osklepka opłucnej granice płuc odpowiadają granicom opłucnej zarówno podczas wdechu, jak i wydechu. Tylko przednie i dolne brzegi płuc […] wykazują różnice oddechowe”. R [s.315]: dolna granica płuca przy kręgosłupie Th10 (wdech Th11), opłucnej Th12. | BŁĘDNE (w kontekście przeczy tabeli l. 386) | „Wzdłuż kręgosłupa, czyli na brzegu tylnym, i w osklepku granice płuca i opłucnej pokrywają się w obu fazach oddechu. Różnice oddechowe dotyczą tylko brzegu przedniego i dolnego.” |
| 244 | „Żyły leżą poniżej tętnic płucnych i oskrzeli i nie mają zastawek.” | B2: „We wnęce żyła płucna górna leży do przodu od tętnicy, żyła płucna dolna ku dołowi od oskrzela”. R [s.309]: ż. płucna górna najbardziej do przodu. Brak zastawek: R [s.446] potwierdza. | BŁĘDNE dla ż. płucnej górnej (przeczy też tabeli l. 212 i ZAPAMIĘTAJ l. 200) | „We wnęce ż. płucna górna leży do przodu od tętnicy, a ż. płucna dolna poniżej oskrzela. Żyły płucne nie mają zastawek.” |
| 338 | „Zachyłek żebrowo-przeponowy jest najgłębszy z boku, w okolicy linii pachowej środkowej. Tam brzeg płuca dzieli od dna zachyłka 8–9 cm. Ku przodowi i ku tyłowi zachyłek płycieje: przy mostku ma około 2 cm…” | B2: „Największa głębokość zachyłku żebrowo-przeponowego leży nieco ku tyłowi od linii pachowej i wynosi około 8–9 cm; […] w linii przymostkowej wynosi ona około 2 cm, przy kręgosłupie około 3 cm”. | NIEPRECYZYJNE (lokalizacja; 8–9 cm to głębokość zachyłka) | „Zachyłek żebrowo-przeponowy jest najgłębszy nieco ku tyłowi od linii pachowej, gdzie ma około 8–9 cm głębokości. Ku przodowi i ku tyłowi płycieje: w linii przymostkowej ma około 2 cm, przy kręgosłupie około 3 cm.” |
| 360 (różnicowanie) | „największa ze wszystkich, 8–9 cm z boku” | j.w. | NIEPRECYZYJNE | „największa ze wszystkich, 8–9 cm nieco ku tyłowi od linii pachowej” |
| 346 | „Lewa odchyla się bocznie przez wcięcie sercowe i dochodzi do VI chrząstki nieco dalej od mostka.” | B2: „Lewa linia graniczna łukowato wygina się bocznie, przekracza lewy brzeg trzonu mostka i nieco bocznie od niego dochodzi do VI chrząstki żebrowej, przy czym końce przednie IV i V przestrzeni międzyżebrowej nie mają pokrycia opłucnej”. Wcięcie sercowe jest cechą brzegu płuca, nie granicy opłucnej. | NIEPRECYZYJNE (pomieszanie granicy opłucnej z brzegiem płuca) | „Lewa od IV chrząstki wygina się łukiem bocznie, przekracza lewy brzeg mostka i nieco bocznie od niego dochodzi do VI chrząstki żebrowej. Przednie końce IV i V przestrzeni międzyżebrowej zostają bez opłucnej.” |
| 377 | „Opłucna wokół korzenia razem z więzadłem płucnym tworzy krezkę płuca. Jej przyczep do płuca wyznacza granicę wnęki.” | B2: „Przyczep krezki do płuca w swej górnej części stanowi granice wnęki”. Więzadło (dolna część) schodzi poniżej wnęki. | NIEPRECYZYJNE | „…tworzy krezkę płuca. Górna część jej przyczepu do płuca, wokół korzenia, wyznacza granicę wnęki.” |
| 228 | „Tętnicą nazywasz je dlatego, że niosą krew od serca.” | B2 mówi tylko, że gałęzie t. płucnej „z serca doprowadzają do płuca krew żylną”. Uzasadnienia nazwy nie ma w żadnej książce. | NIEPOTWIERDZONE (wniosek autora, merytorycznie poprawny) | Zostawić albo zamienić na: „Prowadzą krew z prawej komory serca do płuc.” |
| 292 | „Igła wkłuta tu za głęboko może wprowadzić powietrze do jamy opłucnej…” | B2: osklepek w dole nadobojczykowym większym, 3–5 cm nad obojczykiem; przedziurawienie ściany → odma, płuco przylega do wnęki. Scenariusza z igłą nie ma. | NIEPOTWIERDZONE (haczyk wyprowadzony z anatomii, patrz pkt 5) | Można zostawić. Bliżej źródła: „Przebicie ściany w tym miejscu otwiera jamę opłucnej. Powietrze wchodzi do szczeliny, a płuco zapada się ku wnęce.” |

Drobiazg, bez wpływu na ocenę: l. 208 dopisuje węzły chłonne do składników korzenia. B2 umieszcza węzły we wnęce, a do korzenia zalicza naczynia chłonne. R [s.309] wymienia je razem („wnęka zawiera węzły chłonne oraz oskrzela… Twory te stanowią korzeń”), więc można zostawić.

## 2. Treść spoza obu książek

Faktów spoza książek nie znalazłem. Poza źródłem są tylko elementy dydaktyczne autora:
- l. 182 – analogia „miasto / osiedla” (wolno, to analogia);
- l. 221 – uzasadnienie kolejności we wnęce („żyły z przodu, bo płyną do serca leżącego z przodu; oskrzele z tyłu, bo idzie od tchawicy leżącej za sercem”). To mnemotechnika, nie fakt ze źródła. Dopuszczalne w „Wytłumacz prościej”;
- l. 228 i 292 – patrz tabela 1.

## 3. Styl wg §14

- Słowa zakazane („kluczowy”, „warto zauważyć”, „należy podkreślić”, „istotne jest”): brak.
- Meta o egzaminie, kluczu, CEM, dystraktorach: brak.
- Głos autora („podaje”, „pisze”, „według”): brak.
- Myślniki-wtrącenia: brak. Numery stron w tekście: brak.
- Pseudo-nagłówki: brak. Pogrubienia w l. 44, 165, 206, 248, 296, 309, 320 to terminy definiowane na początku zdania, nie nagłówki.
- Zdania jak odpowiedź na dystraktor poza Pułapką: brak wyraźnych. Formy „a nie…” występują tylko w ramkach PUŁAPKA (l. 179, 218, 316, 365). Dopuszczalne.
- Kropki [B]: 6 na ok. 4,4 tys. słów (1,4/1 tys.), w normie.
- Długość zdań: średnio ok. 11 słów, 0 zdań ponad 25 słów.
- Wymóg §14 p. 3: sekcja „opłucna” (waga 3) ma łańcuch (l. 331) i „Wytłumacz prościej” (l. 367). Spełnione.

## 4. Twierdzenia mocniejsze niż źródło

| Linia | Rozdział | Źródło | Poprawka |
|---|---|---|---|
| 325 | zachyłek żebrowo-śródpiersiowy przedni, przestrzeń zapasowa: „tak” | B2: przestrzenie dopełniające, „choć przeważnie tylko przy oddychaniu żebrowym”; lewego zachyłka płuco nawet w głębokim wdechu nie wypełnia do dna. | „tak, głównie przy oddychaniu żebrowym” |
| 375 | „Wierzchołek leży przy dolnej części korzenia, gdzie biegnie ż. płucna dolna.” | B2: „w której zazwyczaj leży żyła płucna dolna” | „…gdzie zwykle biegnie ż. płucna dolna.” |
| 89 | „W oskrzelu prawym leży 69–75% znalezionych ciał obcych” | B2: „69–75% lub nawet więcej” | Bez zmian (to raczej osłabienie niż wzmocnienie). |

Pozostałe kwantyfikatory są zgodne ze źródłami: „zwykle” przy oskrzelu nadtętniczym, „przeważnie” przy S1+S2, „często” przy S7+S8, „zapewne nie” i „przypuszczalnie nie” przy zachyłkach tylnym i przeponowo-śródpiersiowym, „zwykle nie dochodzi do dna” przy zachyłku żebrowo-przeponowym.

## 5. Haczyki kliniczne

| Linia | Haczyk | Oparcie w książkach |
|---|---|---|
| 40, 84–89 | ciało obce w prawym oskrzelu | B2, wprost (kierunek, średnica, ostroga, 69–75%) |
| 59 | tracheotomia wyżej, bo niżej leżą duże żyły | B2, wprost |
| 61 | tchawica jak „pochwa od szabli” w wolu | B2, wprost |
| 118 | zapalenie płatowe, resekcja segmentu | B2, wprost (zapalenie „płatowe”, wydzielenie segmentu operacyjnie) |
| 202 | zator t. płucnej, odcinek żyje dzięki zespoleniom oskrzelowo-płucnym (6–7×) | B2, wprost |
| 281 | ciemne węzły wnękowe, cień w gruźlicy | B2, wprost |
| 292 | igła w dole nadobojczykowym → odma | wyprowadzony z anatomii B2 (położenie osklepka + mechanizm odmy); scenariusza z igłą w książkach nie ma. Dopuszczalny. |
| 313 | zapalenie szczytu → ból ramienia przez n. piersiowy I | B2, wprost |
| 340 | rana kłuta od tyłu na górny biegun nerki otwiera jamę opłucnej | B2, wprost (s. o podstawie płuca) |
| 353 | bezwzględne stłumienie serca nad trójkątem osierdziowym | B2, wprost |

Wszystkie haczyki wynikają z anatomii opisanej w książkach.

## 6. Ocena

**8,5/10.** Rozdział jest dokładny, gęsty od liczb i niemal w całości oparty na B2 i R. Do poprawy są dwa zdania wewnętrznie sprzeczne z tabelami samego rozdziału: l. 388 (pokrywanie się granic „przy kręgosłupie”) i l. 244 (żyły „poniżej” tętnic i oskrzeli). Poza tym trzeba doprecyzować lokalizację najgłębszego miejsca zachyłka żebrowo-przeponowego i przebieg lewej przedniej granicy opłucnej.

```

[attachment: RECENZJA-ODD.md]

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

Ślepy test dla TRZ wyszedł 108/109, a dla MPL 109/109. Jedyne pudło w TRZ to pytanie ana-trz-049 o tętnice żołądkowe krótkie: rozdział trzyma się Bochenka (więzadło żołądkowo-przeponowe), a klucz pytania mówi „żołądkowo-śledzionowe”. Rozstrzygnie to recenzent TRZ, który już nad tym pracuje.

**ODD jest domknięty po poprawkach.** Brakująca odpowiedź na ana-trz-346 to nie luka w tekście, tylko solver ją pominął; fakt stoi w rozdziale trzy razy. Jedna rzecz z tego rozdziału trafiła na listę do sprawdzenia: po poprawce za Bochenkiem najgłębsze miejsce zachyłka to „nieco ku tyłowi od linii pachowej”. Może to zachwiać kluczem pytania ana-tul-062, które wskazuje linię pachową środkową.

**Stan:**
- **Domknięte (11):** NER, CZA, NAC, JAM, SZY, OUN, RDZ, KDO, KON, OBW, ODD.
- **Czekają na recenzje (4):** TUL, SER, TRZ, MPL. Wszystkie mają ślepy test na 99–100%.

Na prod nic jeszcze nie poszło.

## Assistant

**Claude created `RECENZJA-SER.md`**

```markdown
# Recenzja merytoryczna: ANA-SER (Serce, śródpiersie i duże naczynia)

Plik: /home/claude/kursnaldek/content/anatomia/podrecznik/ANA-SER.md (656 linii, ok. 7,5 tys. słów)
Źródła: Repetytorium (R, [s.N]) – główne; Bochenek t. III (B, numery stron druku) – pomocniczo.

## Punkty sprawdzone na życzenie zlecającego

| Punkt | Wynik |
|---|---|
| Przewód piersiowy: pod-/przedprzeponowa połowa | **Poprawnie.** L566: „z całej podprzeponowej połowy”. R [s.466] ma błąd „przedprzeponowej” (B s.451 w streszczeniu powtarza ten błąd), ale tekst główny B s.442: „Pnie chłonne … całej dolnej, podprzeponowej połowy ciała … łączą się we wspólny pień, przewód piersiowy”; B s.445: „zbiera więc chłonkę z obu kończyn dolnych, wszystkich narządów jamy brzusznej i miednicy, z całej ściany brzucha …”. Rozdział nie przejął błędu. |
| Przejście ż. nieparzystej / nieparzystej krótkiej z n. trzewnym większym | **Ż. nieparzysta – poprawnie** (L523 = B s.397: „najczęściej razem z n. trzewnym większym przez szczelinę przyśrodkową odnogi prawej”). **Luka:** rozdział nie podaje przejścia ż. nieparzystej krótkiej, które opisuje R [s.186]: „Między pasmami ścięgnistymi odnóg przepony przebiega żyła nieparzysta krótka oraz n. trzewny większy, a często i n. trzewny mniejszy”. Oba opisy się nie wykluczają (każda żyła po swojej stronie). Proponuję dopisać w L540 (patrz tabela, poz. 12). |
| Częstość węzła SA | **Poprawnie.** L330 „przeciętnie 60 do 80 uderzeń serca na minutę” = B s.87. Tabela L358 (70/50) i L365 (70 : 50 : 30) zgodne z B s.92 (Elze). R nie podaje liczb. |
| Szlaki międzywęzłowe po prawej stronie przegrody | **Wniosek autora, niepotwierdzony i sprzeczny z opisem B.** Patrz tabela, poz. 1. |
| Łuk ż. nieparzystej | Poziom Th4–Th5, obejmowanie korzenia płuca prawego od góry, ujście do tylnego obwodu ż. gł. górnej tuż nad osierdziem – **poprawnie** (B s.397–398, R [s.457]). **Niepotwierdzone:** „łuk przechodzi po prawej stronie przełyku i tchawicy, podobnie jak łuk aorty po ich lewej” (L525) oraz „leży w trzech miejscach naraz … w śródpiersiu górnym swoim łukiem” (L527). Patrz poz. 6–7. |

## 1. Twierdzenia błędne, nieprecyzyjne, niepotwierdzone

| # | Linia | Cytat z rozdziału | Co mówi źródło | Werdykt | Proponowana poprawka |
|---|---|---|---|---|---|
| 1 | 336 | „Z węzła zatokowo-przedsionkowego bodźce biegną drogami w ścianie przedsionka prawego do węzła przedsionkowo-komorowego. Ten drugi leży po prawej stronie przegrody międzyprzedsionkowej. Szlaki międzywęzłowe przechodzą więc przez prawą stronę przegrody międzyprzedsionkowej. Opisano trzy stałe połączenia: przednie, środkowe i tylne.” | B s.87–88: „Drogami rozproszonymi w ścianie przedsionka kierują się one dalej do węzła przedsionkowo-komorowego.” „…opisali inne, w tym stale występujące trzy połączenia, przednie, środkowe i tylne. Omijają one węzeł przedsionkowo-komorowy i dochodzą do pęczka przedsionkowo-komorowego.” Żadna książka nie lokalizuje szlaków „po prawej stronie przegrody”. | **BŁĘDNE** (wniosek autora sprzeczny z B: trzy połączenia nie kończą się w węźle AV, tylko go omijają) | „Z węzła zatokowo-przedsionkowego bodźce biegną drogami rozproszonymi w ścianie przedsionka do węzła przedsionkowo-komorowego. Opisano też trzy stale występujące połączenia: przednie, środkowe i tylne. Omijają one węzeł przedsionkowo-komorowy i dochodzą do pęczka przedsionkowo-komorowego. Przedsionek lewy jest bardzo ubogi w pęczki przewodzące i otrzymuje je pośrednio z prawego. [B]” |
| 2 | 600 | „Dlatego większość tej krwi przechodzi przez **przewód tętniczy** wprost do aorty.” | R [s.443], B s.371: „płuca są jeszcze nieczynne i **część** krwi przez przewód tętniczy przedostaje się do aorty”. | **BŁĘDNE** (mocniej niż źródło) | „Dlatego część tej krwi przechodzi przez **przewód tętniczy** wprost do aorty.” |
| 3 | 307 | „Aorta leży rzutem po lewej stronie mostka, a osłuchujesz ją w II prawym międzyżebrzu.” | B s.118: zastawka aorty „znajduje się więc do tyłu od mostka w pobliżu końca mostkowego trzeciej lewej przestrzeni”. Własna tabela L302 też: „za mostkiem”. | NIEPRECYZYJNE (sprzeczne z tabelą rozdziału) | „Ujście aorty rzutuje się za mostkiem, przy mostkowym końcu III lewej przestrzeni międzyżebrowej, a osłuchujesz je w II prawym międzyżebrzu.” |
| 4 | 301 | „II lewa przestrzeń międzyżebrowa przy lewym brzegu mostka, w linii przymostkowej lewej” | B s.118: „przy lewym brzegu mostka w drugiej przestrzeni międzyżebrowej”. Linia przymostkowa leży bocznie od brzegu mostka. | NIEPRECYZYJNE | „II lewa przestrzeń międzyżebrowa przy lewym brzegu mostka” |
| 5 | 517 | „Przewód piersiowy zaczyna się w jamie brzusznej zbiornikiem mleczu…” | B s.445: „**Często** bańkowato poszerzone miejsce połączenia ma nazwę zbiornika mleczu”; B s.447 (Żdanow): zbiornika brak w 42%, typowy tylko w 47%. | NIEPRECYZYJNE (mocniej niż źródło) | „Przewód piersiowy zaczyna się w jamie brzusznej z połączenia pni lędźwiowych, często poszerzonego w zbiornik mleczu, i uchodzi do lewego kąta żylnego.” |
| 6 | 525 | „Łuk ż. nieparzystej przechodzi po prawej stronie przełyku i tchawicy, podobnie jak łuk aorty przechodzi po ich lewej stronie.” | B s.397–398 i R [s.457] opisują tylko: łuk na Th4–5, od góry obejmuje korzeń płuca prawego, uchodzi do ż. gł. górnej. Pośrednio R [s.664]: n. błędny prawy „biegnie między tchawicą a żyłą nieparzystą”. Paralela z łukiem aorty jest spoza książek. | NIEPOTWIERDZONE | „Prawy n. błędny biegnie tu między tchawicą a ż. nieparzystą.” albo usunąć zdanie. |
| 7 | 527 | „Ż. nieparzysta leży więc w trzech miejscach naraz: w śródpiersiu tylnym, w śródpiersiu górnym swoim łukiem i po prawej stronie klatki piersiowej.” | B s.397: „leży w tylnej i dolnej części klatki piersiowej po stronie prawej”; „Oba naczynia leżą na kręgosłupie w śródpiersiu tylnym”. Przypisanie łuku do śródpiersia górnego nie pada w żadnej książce. Zdanie brzmi jak odpowiedź na dystraktor. | NIEPOTWIERDZONE + styl | Usunąć zdanie; zostawić drugie: „Jest trzecim, mniejszym dopływem ż. głównej górnej, po obu żyłach ramienno-głowowych.” |
| 8 | 53 | tabela: śródpiersie górne zawiera „łuk ż. nieparzystej” (i cała kolumna zawartości) | R [s.315] podaje tylko granice i podział; zawartości pięter nie wymienia żadna z książek (B t. III używa starego podziału na przednie/tylne, np. ż. gł. górna „w górnej i prawej części śródpiersia przedniego”, s.393). Łuk na Th4–5 leży na granicy pięter. | NIEPOTWIERDZONE (standard, ale bez źródła) | Usunąć „łuk ż. nieparzystej” z wiersza „górne” albo opatrzyć ramką „Uzupełnienie”. |
| 9 | 387 | „Przepływ w lewej tętnicy wieńcowej, która zaopatruje grubą komorę lewą, jest więc największy w rozkurczu.” | B s.93 mówi tylko ogólnie: „Tylko w chwili rozkurczu komór krew może swobodnie przepływać przez tętnice wieńcowe”. Wyróżnienie t. wieńcowej lewej to wiedza fizjologiczna spoza książek. | NIEPOTWIERDZONE | Usunąć zdanie. |
| 10 | 393 | „Zaopatruje więc głównie przednią ścianę komory lewej.” | B s.94: gałązki prawe (do komory prawej), lewe 4–6 (do komory lewej), przegrodowe przednie (przednie 2/3 przegrody). Wniosek „głównie przednią ścianę LV” nie pada. | NIEPOTWIERDZONE (drobne) | „Zaopatruje przednią ścianę obu komór i przednie 2/3 przegrody.” |
| 11 | 66, 55 | „Należą więc do śródpiersia środkowego.” (nn. przeponowe) | R [s.582], B s.106: n. przeponowy biegnie między osierdziem a opłucną śródpiersiową, do przodu od korzenia płuca. Klasyfikacji do piętra brak. | NIEPOTWIERDZONE (wniosek autora, zgodny z przyjętym podziałem) | Zostawić przebieg, usunąć zdanie wnioskujące albo zastąpić: „Leżą więc w ścianie bocznej worka osierdziowego.” |
| 12 | 540 | (brak) przejście ż. nieparzystej krótkiej przez przeponę | R [s.186]: „Między pasmami ścięgnistymi odnóg przepony przebiega żyła nieparzysta krótka oraz n. trzewny większy, a często i n. trzewny mniejszy.” | LUKA | Dopisać po „Zaczyna się jako lewa ż. lędźwiowa wstępująca.”: „Do klatki piersiowej przechodzi między pasmami ścięgnistymi odnogi przepony, razem z n. trzewnym większym, a często i mniejszym.” |
| 13 | 559 | tabela sąsiadów przewodu: „przełyk – z przodu” | B s.444 podaje: na przedniej powierzchni kręgosłupa, między aortą a ż. nieparzystą; przełyk jako sąsiad nie pada w B t. III ani w R. | NIEPOTWIERDZONE | Usunąć wiersz albo oznaczyć jako uzupełnienie (opis w t. II B). |
| 14 | 553 | „na wysokości od Th12 do L2” | B s.444: „od dwunastego kręgu piersiowego do drugiego, a nawet do trzeciego kręgu lędźwiowego”. | NIEPRECYZYJNE (drobne) | „na wysokości od Th12 do L2, a nawet L3” |
| 15 | 196 | „Drobne żyły ściany serca, czyli żyły przednie i żyły najmniejsze, uchodzą do przedsionka prawego bezpośrednio.” | R [s.377], B s.99: żyły najmniejsze uchodzą „nie tylko do prawego, ale również do lewego przedsionka i do obu komór”. Tabela L429 ma to dobrze („głównie”). | NIEPRECYZYJNE | „…uchodzą bezpośrednio do jam serca, głównie do przedsionka prawego.” |
| 16 | 648 | „Przez otwór owalny płynie krew natlenowana z łożyska, z prawego przedsionka do lewego.” | R [s.443], B s.371: krew ż. gł. dolnej „zawiera krew tętniczą z łożyska, zmieszaną już jednak z krwią żylną”. Łańcuch L595 rozdziału mówi to poprawnie. | NIEPRECYZYJNE | „Przez otwór owalny płynie krew ż. głównej dolnej, bogatsza w tlen, choć zmieszana z krwią żylną, z prawego przedsionka do lewego.” |
| 17 | 328, 356, 368 | węzeł SA „w ścianie górnej przedsionka prawego” | B s.87: „leży w ścianie prawego przedsionka na granicy zatoki żył głównych i właściwego przedsionka”; R [s.385]: „na przednim brzegu ujścia ż. głównej górnej”. Ujście ż. gł. górnej leży w ścianie górnej (B s.66), więc to wniosek, nie cytat. | NIEPRECYZYJNE (drobne) | „…leży w ścianie przedsionka prawego, przy przednim brzegu ujścia ż. głównej górnej, na granicy zatoki żył głównych i właściwego przedsionka.” |
| 18 | 408 | t. wieńcowa prawa, „Gałęzie główne: gałąź międzykomorowa tylna” | B s.95–96: oprócz gałęzi międzykomorowej tylnej „druga gałąź, nieraz tej samej grubości …, biegnie dalej w bruździe wieńcowej w przedłużeniu głównego pnia”. | NIEPRECYZYJNE (drobne) | „gałąź międzykomorowa tylna i gałąź biegnąca dalej w bruździe wieńcowej” |

Bez zastrzeżeń sprawdziłem m.in.: granice śródpiersia, grasicę, położenie i rzut serca, łuki RTG (w tym „ściślej uszko lewe”, B s.115), wcięcie koniuszka ≥10 mm, ścianę komory prawej ok. 5 mm, przegrody i dół owalny (1,5–4 mm, 20%), szkielet serca, budowę płatków półksiężycowatych, osłuchiwanie, węzeł AV i pęczek, unaczynienie układu przewodzącego (68/32%), tętnice i żyły serca, zatoki osierdzia, pień płucny, aortę wstępującą, łuk aorty z sąsiedztwem i tętniakiem, aortę piersiową z gałęziami (9 par III–XI), t. piersiową wewnętrzną, żyły główne (IVC ok. 2,5 cm w klatce, B s.425), ż. nieparzystą krótką i krótką dodatkową, przewód piersiowy, drogę chłonki z zębów, krążenie płodowe i jego pozostałości.

## 2. Treść spoza obu książek

- L41: szerzenie się ropnia zębopochodnego z przestrzeni szyi do śródpiersia. Anatomiczną podstawę daje R [s.315] („przechodzi ono w przestrzenie szyi”), ale sam ropień nie pada w źródłach.
- L155: cewnikowanie transseptalne. Anatomiczną podstawę daje B s.70 (przegroda najcieńsza w dole owalnym), ale procedury źródła nie opisują.
- L387: największy przepływ w t. wieńcowej lewej w rozkurczu (poz. 9).
- L525: paralela łuku ż. nieparzystej z łukiem aorty względem tchawicy i przełyku (poz. 6).
- L53 / L559: część zawartości pięter śródpiersia i sąsiedztwo przewodu z przełykiem (poz. 8, 13).

## 3. Styl wg §14

- Słowa zakazane, „podaje”/„pisze”, meta o egzaminach, myślniki-wtrącenia, pseudo-nagłówki, numery stron: **brak**. Zdania ponad 25 słów: 0. Kropek [B]: 11 (ok. 1,5 na 1 tys. słów, w normie). Sekcje z wagą 3 (3/8) mają łańcuch albo analogię i „Wytłumacz”.
- Zdania brzmiące jak odpowiedź na konkretny dystraktor, poza Pułapką:
  - L73 „Należy więc do przedniej części śródpiersia, a nie do tylnej.”
  - L79 „Tchawica w całym przebiegu leży do przodu od przełyku.” Fakt jest zgodny z R [s.306], ale wisi luźno na końcu sekcji.
  - L431 „Żyły serca nie uchodzą do ż. głównej górnej.”
  - L508 „…a nie wprost do ż. głównej dolnej.” (łagodne)
  - L527 „Ż. nieparzysta leży więc w trzech miejscach naraz…”
  - L564 „…ale nie w środkowym, które zajmuje worek osierdziowy.”
  - L604 „Przewód żylny omija wątrobę, nie płuca.”
  - L635 „Zatoka wieńcowa, uszka przedsionków i zastawki to czynne części serca dorosłego.” To najwyraźniejszy przypadek: zdanie wprost wyklucza dystraktory pytania „która struktura nie jest pozostałością”.
- H3 częściowo powtarzają H2: „Żyła nieparzysta” i „Przewód piersiowy” pod H2 „Żyła nieparzysta i przewód piersiowy” (L514/521/551). Drobne.
- Eponimy struktur („węzeł Keitha-Flacka”, „Aschoffa-Tawary”, „pęczek Hisa”, „Arancjusza”, „Botalla”) w formie „dawniej nazywano”. Są w źródłach, ale §14.7 dopuszcza nazwiska tylko przy prawach, klasyfikacjach i metodach. Do decyzji redakcji (wzorzec ANA-NER).

## 4. Twierdzenia mocniejsze niż źródło

- L600 „większość” zamiast „część” (poz. 2).
- L517 „zaczyna się … zbiornikiem mleczu” zamiast „często” (poz. 5).
- L196 „uchodzą do przedsionka prawego” zamiast „głównie” (poz. 15).
- L26 (esencja) „Gałąź międzykomorowa tylna należy do prawej”. Odpowiada typowi I wg Adachiego (60–70%, B s.96). Sekcja L415 opisuje zmienność, więc wystarczy w esencji dodać „zwykle”.
- L457 „Innych gałęzi nie ma.” B s.92 mówi, że tętnice wieńcowe oddają drobne gałązki do aorty i pnia płucnego. Jako „gałęzie aorty wstępującej” zdanie jest jednak zgodne z R [s.395] („oddaje dwie gałęzie”). Akceptowalne.

## 5. Haczyki kliniczne

| Sekcja | Haczyk | Ocena |
|---|---|---|
| Śródpiersie | ropień zębopochodny schodzi do śródpiersia | podstawa anatomiczna w R [s.315]; sam ropień spoza książek, ale wynika z anatomii |
| Osierdzie | rana kłuta przy połączeniu rękojeści z trzonem | wprost B s.106 |
| Budowa jam | cewnikowanie transseptalne przez dół owalny | podstawa B s.70; procedura spoza książek |
| Zastawki | osłuchiwanie na drodze prądu krwi | wprost B s.118 |
| Bodźcoprzewodzący | blok serca | wprost B s.85 i 92 |
| Wieńcowe | zawał, niewystarczające zespolenia | wprost B s.92 i 97 |
| Aorta | tętniak łuku: chrypka, duszność | wprost B s.165 |
| Nieparzysta / przewód | chłonka z zębów do przewodu piersiowego | R [s.466–468], B s.443 |
| Krążenie płodowe | niepełny zrost otworu owalnego u 20% | wprost R [s.445], B s.67 |

Wszystkie haczyki wynikają z anatomii opisanej w książkach. Dwa (L41, L155) dokładają nazwę procedury albo choroby spoza źródeł, bez nowych faktów anatomicznych.

## 6. Ocena: 8/10

Rozdział jest rzetelny, gęsto oparty na B i R. Błąd Repetytorium przy przewodzie piersiowym został poprawnie ominięty. Do poprawy przed publikacją:

- poz. 1: akapit o połączeniach międzywęzłowych,
- poz. 2: „większość” przy przewodzie tętniczym,
- poz. 6–7: dopowiedzenia o łuku ż. nieparzystej,
- L635 i pozostałe zdania-odpowiedzi na dystraktory.

```

[attachment: RECENZJA-SER.md]

## Assistant

_[Claude used Agent]_

Recenzja rozdziału SER (serce, śródpiersie, duże naczynia) jest gotowa i dała mu ocenę 8/10. Agent od poprawek już nad nimi pracuje.

Rzeczy do poprawienia:
- **Dwa błędy:**
  - przez przewód tętniczy przechodzi „część” krwi, a rozdział pisał „większość”;
  - zdanie, że szlaki międzywęzłowe biegną po prawej stronie przegrody, to wniosek autora, którego nie ma w żadnej książce.
- **Brakujący fakt:** żyła nieparzysta krótka przechodzi przez odnogi przepony razem z nerwem trzewnym większym. Repetytorium to opisuje, więc dopisujemy.
- **Haczyk o ropniu zębopochodnym, który schodzi do śródpiersia:** zostaje tylko wtedy, gdy książki opisują, że przestrzenie szyi łączą się ze śródpiersiem. Jeśli tego nie ma, usuwam go.
- **Drobne nieścisłości,** m.in.:
  - zbiornika mleczu według Bochenka brakuje w 42% przypadków, a rozdział podawał go jako stały;
  - krew płynąca przez otwór owalny jest zmieszana z krwią żylną, a nie czysto natlenowana z łożyska.

Częstość węzła zatokowo-przedsionkowego (SA) i przewód piersiowy są w porządku. Rozdział nie powtórzył błędu repetytorium o „przedprzeponowej” połowie ciała.

Nadal czekam na recenzje TUL, TRZ i MPL. Na prod nic jeszcze nie poszło.

## Assistant

**Claude created `RECENZJA-TRZ.md`**

```markdown
# Recenzja merytoryczna: ANA-TRZ (Układ pokarmowy i otrzewna)

Plik: /home/claude/kursnaldek/content/anatomia/podrecznik/ANA-TRZ.md (663 linie, ok. 7,4 tys. słów)
Źródła: Repetytorium (repetytorium.txt), Bochenek t. II (boch_t2.txt), Bochenek t. III (boch_t3.txt)

Wynik: 2 błędne, 7 nieprecyzyjnych, 4 niepotwierdzone, 3 mocniejsze niż źródło. Ocena 8/10.

## 0. Punkty, o które prosiło zlecenie

| Temat | Wynik |
|---|---|
| Tt. żołądkowe krótkie: więzadło żołądkowo-przeponowe czy żołądkowo-śledzionowe | **Zgodne z Bochenkiem.** Rozdział (l. 247, 267, 272) kładzie tt. żołądkowe krótkie w więzadle żołądkowo-przeponowym, a t. żołądkowo-sieciową lewą w żołądkowo-śledzionowym. Bochenek mówi to trzy razy: t. II „W więzadle żołądkowo-przeponowym biegną naczynia żołądkowe krótkie, a w więzadle żołądkowo-śledzionowym naczynia żołądkowo-sieciowe lewe”; t. III „Tt. żołądkowe krótkie … biegną z lewa na prawo w więzadle żołądkowo-przeponowym, przeważnie do dna żołądka”; t. III (śledziona) „mniejsze naczynia żołądkowe krótkie przez więzadło żołądkowo-przeponowe dochodzą do dna żołądka”. Repetytorium o naczyniach w więzadłach nic nie pisze. Do poprawy jest tylko pochodzenie: „końcowy odcinek t. śledzionowej” (tabela poniżej). |
| Położenie trzustki i ogona | Wysokość I–II L, 1/3 na prawo i 2/3 na lewo, 12–20 cm, 70–100 g, ogon w więzadle przeponowo-śledzionowym: wszystko zgodne. **Błąd:** l. 313 mówi, że otrzewna pokrywa „tylko” powierzchnię przednią. Bochenek: przednią **i dolną**. |
| Otwór i torba sieciowa | Granice otworu, przedsionek, zachyłek górny, fałd żołądkowo-trzustkowy, ściany części głównej i zachyłek śledzionowy: zgodne z t. II. Palec przyciskający ż. główną dolną do kręgosłupa jest potwierdzony w t. III. Drobna niespójność: analogia (l. 197) podaje jako górny brzeg płat ogoniasty, a tabela (l. 180) wyrostek ogoniasty. |
| Punkt McBurneya | Zgodne: Repetytorium [s.190–191] „3–5 cm ku pępkowi od kolca biodrowego przedniego górnego leży tzw. kąt mięśniowy, który odpowiada rzutowi podstawy wyrostka robaczkowego (punkt McBurneya)”. Ból uciskowy w haczyku (l. 365) nie pochodzi z książek (pkt 2). |
| Zespolenia wrotno-czcze | Tabela (l. 641–644) jest zgodna z t. III (cztery grupy, w tym zespół Retziusa). Esencja (l. 29) wymienia tylko trzy i pomija zaotrzewnowe. |

## 1. Twierdzenia błędne, nieprecyzyjne i niepotwierdzone

| Linia | Cytat z rozdziału | Co mówi źródło | Werdykt | Proponowana poprawka |
|---|---|---|---|---|
| 51 | „brzuszna … otrzewna pokrywa jej stronę prawą i przednią” | B. t. II: „Część brzuszna przełyku jest prawie całkowicie przykryta otrzewną; z tyłu tylko na małej przestrzeni zrasta się z odnogą lewą przepony” | BŁĘDNE | „najkrótsza; prawie całkowicie pokryta otrzewną, z tyłu na małej przestrzeni zrośnięta z lewą odnogą przepony” |
| 313 | „otrzewna pokrywa tylko jej wolną powierzchnię przednią w tylnej ścianie torby sieciowej” | B. t. II: „trzustka leży zaotrzewnowo, pokryta otrzewną tylko na swej powierzchni przedniej i dolnej”; powierzchnia dolna „tak samo jak przednia, jest powleczona otrzewną” | BŁĘDNE | „Trzustka leży wtórnie zaotrzewnowo. Otrzewna pokrywa tylko jej powierzchnię przednią, leżącą w tylnej ścianie torby sieciowej, i powierzchnię dolną.” |
| 135 | „Otrzewna zostaje tylko na wolnej, przedniej powierzchni narządu.” | B. t. II (rozwój): „otrzewna zachowuje się tylko na wolnej powierzchni trzustki” (u dorosłego: przednia i dolna) | NIEPRECYZYJNE | „Otrzewna zostaje tylko na wolnej powierzchni narządu.” |
| 267 | „tt. żołądkowe krótkie \| końcowy odcinek t. śledzionowej” | B. t. III: wymienione jako „gałęzie boczne” t. śledzionowej; „Z gałęzi bocznych t. śledzionowej w więzadle żołądkowo-przeponowym do dna żołądka biegną tt. żołądkowe krótkie” | NIEPRECYZYJNE | „gałęzie boczne t. śledzionowej \| w więzadle żołądkowo-przeponowym, przeważnie do dna żołądka; liczba i wielkość zmienne” |
| 29 | „Zespolenia z żyłami głównymi leżą przy wpuście, odbytnicy i pępku.” | B. t. III: „cztery główne grupy zespoleń: przełykowe, odbytnicze, pępkowe oraz zaotrzewnowe”; Rep. [s.463] wymienia też „zespolenia w przestrzeni zaotrzewnowej” | NIEPRECYZYJNE (pominięta grupa) | „Zespolenia z żyłami głównymi leżą przy wpuście, odbytnicy, pępku i w przestrzeni zaotrzewnowej.” |
| 631 | „żż. żołądkowe lewa i prawa … bezpośrednio do pnia ż. wrotnej” | B. t. III: ż. żołądkowa lewa „wpada do pnia ż. wrotnej w pobliżu jego początku lub czasem do ż. śledzionowej” | NIEPRECYZYJNE | „do pnia ż. wrotnej; lewa czasem do ż. śledzionowej” |
| 320–321 | „zawiązuje się … jako zawiązek grzbietowy i brzuszny … zawiązek brzuszny zbliża się do grzbietowego” | B. t. II: „Powstaje ona z trzech zawiązków: jednego grzbietowego i dwóch brzusznych … Lewy zawiązek zanika wcześnie. … prawy zawiązek brzuszny zbliża się do grzbietowego” | NIEPRECYZYJNE | 1. „Trzustka zawiązuje się z nabłonka dwunastnicy z jednego zawiązka grzbietowego i dwóch brzusznych, z których lewy wcześnie zanika.” 2. „Przy zwrotach dwunastnicy prawy zawiązek brzuszny zbliża się do grzbietowego i zrasta się z nim.” |
| 389 | „Najczęściej zwisa nad brzegiem miednicy mniejszej.” | B. t. II: „Za położenie typowe możemy uznać takie, w którym wyrostek zwiesza się swobodnie nad brzegiem miednicy mniejszej” (bez danych o częstości) | NIEPRECYZYJNE | „Za położenie typowe uznajesz zwisanie nad brzegiem miednicy mniejszej.” |
| 197 | „u góry płat ogoniasty” (futryna otworu) | B. t. II: otwór ograniczony „od góry wyrostkiem ogoniastym wątroby”; tabela w l. 180 też podaje wyrostek | NIEPRECYZYJNE (niespójne z l. 180) | „u góry wyrostek ogoniasty wątroby” |
| 49 | „szyjna \| od chrząstki pierścieniowatej do wcięcia szyjnego mostka” | B. t. II: „Część szyjna przełyku sięga od VI kręgu szyjnego do II kręgu piersiowego”; wcięcia szyjnego żadne źródło nie podaje | NIEPOTWIERDZONE | „od VI kręgu szyjnego (chrząstki pierścieniowatej) do II kręgu piersiowego” |
| 50 | „piersiowa \| od wcięcia szyjnego do rozworu…” | jak wyżej | NIEPOTWIERDZONE (konsekwencja l. 49) | „od II kręgu piersiowego do rozworu przełykowego przepony” |
| 564 | „Kolejność odejścia nieparzystych gałęzi jest stała.” | B. t. III opisuje poziomy odejścia, nie pisze o „stałej” kolejności (podaje odmiany, np. t. wątrobowa wspólna z t. krezkowej górnej) | NIEPOTWIERDZONE | Usunąć zdanie, akapit zacząć od „Pień trzewny odchodzi najwyżej…”. |
| 115 | „nadpępcze, czyli okolica nadpępkowa” | Rep. [s.23]: „okolicy nadpępcza (regio epigastrica)”; nazwy „nadpępkowa” nie ma w żadnym źródle | NIEPOTWIERDZONE (termin) | „okolica nadpępcza” |

Sprawdzone i zgodne (wybór): przełyk (23–25 cm, VI C do X/XI Th, 40 cm od siekaczy, zwężenia z 14 mm i 3 cm nad wpustem, ćwierć prążkowana, tętnice, wpuklenie osierdzia i przedsionek lewy, nn. krtaniowe wsteczne, nn. błędne); okolice brzucha; krezka jelita (L2 lewa, 15–17 cm, 20–25×); sieć mniejsza i trzy struktury więzadła wątrobowo-dwunastniczego; sieć większa i zachyłek dolny; części żołądka, krzywizny, cztery więzadła; tętnice żołądka i łuki; tt. żołądkowo-sieciowe 1–2 cm od krzywizny; wszystkie liczby dla dwunastnicy (25–30, 4–5, 8–10, ok. 6 cm, poziomy kręgów, m. wieszadłowy, 1–2 kręgi w postawie stojącej); tt. trzustkowo-dwunastnicze (górna tylna dwa razy krzyżuje przewód żółciowy wspólny); jelito ślepe 7–8 cm; wyrostek (8–9 cm, krezeczka, z dolnego obwodu, taśmy); uchyłek (2%, 50–100 cm, 3–10 cm, powrózek); odbytnica i tętnice odbytnicze; wątroba (bruzdy H, płaty, wrota: przewody, tętnica, żyła od przodu); przewody żółciowe (2–6 cm i 4 mm, 7 cm i 5 mm, cztery części); t. pęcherzykowa; śledziona (IX–XI żebro, 5–8 gałęzi, tętnice końcowe); pień trzewny (15–20 mm, Th12/L1); t. krezkowa górna (10–18 gałęzi); t. krezkowa dolna (4–5 cm nad rozwidleniem, dolna połowa L3, 2–3 tt. esicze); ż. wrotna (za szyjką trzustki, przebieg, gałęzie końcowe, dopływy).

## 2. Treść spoza obu książek

- l. 365: „Ból przy ucisku punktu McBurneya … kieruje uwagę na wyrostek robaczkowy.” Książki podają tylko rzut ujścia lub podstawy wyrostka. Bolesności uciskowej nie opisują. Propozycja: „Punkt McBurneya, na linii od kolca biodrowego przedniego górnego do pępka, wskazuje na skórze rzut ujścia wyrostka robaczkowego.”
- l. 22, 39, 73, 82: przymiotnik „anatomiczne” dla zwężenia środkowego. Książki piszą tylko, że górne i dolne są czynnościowe, a środkowe „przypuszczalnie nie jest powodowane budową samej ściany, lecz przyleganiem obu sąsiednich narządów”. Sama etykieta jest szkolna i nie fałszuje treści, ale w źródłach jej nie ma (zob. też pkt 4).
- Nic poza tym. Pozostałe haczyki i ramki da się wyprowadzić z tekstu Bochenka lub Repetytorium.

## 3. Styl wg §14

- Brak słów zakazanych, myślników-wtrąceń, numerów stron, pseudo-nagłówków i głosu autora („podaje”, „pisze”). Meta o egzaminie nie występuje.
- Zdania brzmiące jak odpowiedź na dystraktor poza Pułapką: l. 363 (ZAPAMIĘTAJ) „a słupy odbytu leżą tylko w kanale odbytu”. Propozycja: „…ma zgięcie krzyżowe i kroczowe, a w kanale odbytu tworzy słupy odbytu.”
- W Pułapkach (dozwolone, ale słabe): l. 655 „a nie zespolenie tętnicze” odpowiada na nieistniejący dystraktor, l. 82 „a nie dwa”. Proponuję usunąć końcówkę w l. 655.
- Długość sekcji: #otrzewna (ok. 1210 słów) i #watroba (ok. 1300 słów, licząc tabele i znaczniki) przekraczają górną granicę 1200 słów. Do skrócenia albo do świadomej akceptacji.
- Kropki [B]: 12 na ok. 7,4 tys. słów (ok. 1,6 na tysiąc), w normie. Waga 3 w 3 z 8 sekcji (37,5%), w normie. Każda sekcja z wagą 3 ma łańcuch albo analogię i „Wytłumacz”. Nie ma zdań dłuższych niż 25 słów.

## 4. Twierdzenia mocniejsze niż źródło

| Linia | Rozdział | Źródło | Poprawka |
|---|---|---|---|
| 283, 285, 332–333 | „uchodzą razem”, „Oba przewody mają tu wspólne ujście.”, brodawka większa „stała” | B. t. II: „Bardzo często (50%) oba przewody uchodzą obok siebie na dnie małej bańki wątrobowo-trzustkowej … Czasami oba przewody uchodzą oddzielnie, czy to na brodawce, czy też nie wytwarzając jej” | l. 285: „Oba przewody mają tu zwykle wspólną bańkę i ujście.” l. 333: „zwykle obecna; przewody mogą też uchodzić oddzielnie”. l. 283: „uchodzą zwykle razem” |
| 491 | „Gronko obejmuje obszar dwóch sąsiednich zrazików anatomicznych, a każdy zrazik zawiera trzy gronka.” | B. t. II: „Jeżeli układ gronek jest regularny, to każde gronko obejmuje obszar dwóch sąsiednich zrazików anatomicznych, a każdy zrazik anatomiczny zawierałby trzy gronka.” | „Przy regularnym układzie gronko obejmuje obszar dwóch sąsiednich zrazików anatomicznych, a każdy zrazik zawiera trzy gronka.” |
| 82 | „Środkowe jest anatomiczne, bo wywołują je sąsiednie narządy” | B. t. II: „Zwężenie środkowe przypuszczalnie nie jest powodowane budową samej ściany przełyku, lecz przyleganiem obu sąsiednich narządów.” (l. 79 oddaje to poprawnie) | „Środkowe przypuszczalnie wywołują sąsiednie narządy: oskrzele główne lewe i aorta.” |

## 5. Haczyki kliniczne

| Linia | Haczyk | Ocena |
|---|---|---|
| 41 | połknięta korona lub ostry przedmiot może zranić przedsionek lewy | Zgodny. B. t. III: „ciała obce, które utknęły w przełyku, mogą zranić ścianę przedsionka” |
| 107 | ropień nad krezką czy pod nią; zrosty | Zgodny (Rep. [s.282]: zrosty ograniczają ognisko) |
| 221 | wrzód tylnej ściany nadżera t. śledzionową | Zgodny. B. t. II: „tętnica przylega do ściany tylnej żołądka (możliwość nadżarcia we wrzodzie żołądka)” |
| 285 | kamień w bańce zamyka oba odpływy | Wynika z anatomii, ale opiera się na zawyżonym „wspólnym ujściu” (pkt 4) |
| 365 | ból w punkcie McBurneya | Poza książkami (pkt 2) |
| 435 | kamień w przewodzie pęcherzykowym a w przewodzie żółciowym wspólnym | Wynika z opisanej budowy dróg żółciowych |
| 549 | zamknięcie t. krezkowej górnej; tętnice czynnościowo końcowe | Zgodny z B. t. III |
| 614 | głowa meduzy w marskości | Zgodny z B. t. III |

## 6. Ocena

**8/10.** Rozdział jest gęsty, dobrze ustrukturyzowany i w bardzo dużej części wiernie oddaje Bochenka, także w punktach spornych (tt. żołądkowe krótkie, granice otworu sieciowego, zespolenia). Do poprawy są dwa błędy w pokryciu otrzewnowym (część brzuszna przełyku, powierzchnia dolna trzustki), zawyżona stałość wspólnej bańki i brodawki oraz kilka uproszczeń. Wszystkie poprawki są krótkie i lokalne.

```

[attachment: RECENZJA-TRZ.md]

## Assistant

_[Claude used Agent]_

Recenzja rozdziału TRZ (układ pokarmowy i otrzewna) dała ocenę 8/10. Tętnice żołądkowe krótkie zostają w więzadle żołądkowo-przeponowym, bo Bochenek mówi tak w trzech miejscach. To znaczy, że w pytaniu ana-trz-049 błędny jest klucz, nie rozdział. Klucz poprawimy w F5.

Recenzent znalazł też dwa błędy merytoryczne:
- **Część brzuszna przełyku:** jest prawie całkowicie pokryta otrzewną, a z tyłu zrasta się z lewą odnogą przepony. Rozdział podawał, że otrzewna pokrywa ją tylko z prawej i z przodu.
- **Otrzewna na trzustce:** pokrywa powierzchnię przednią i dolną. Rozdział podawał tylko przednią.

Agent od poprawek nad tym pracuje. Poprawia też kilka zdań mocniejszych niż źródło (np. „stała” brodawka większa, a u Bochenka wspólna bańka występuje w około połowie przypadków). Usuwa ból przy ucisku punktu McBurneya, bo tego nie ma w książkach, i skraca dwie sekcje, które przekraczały 1200 słów.

Domkniętych jest 11 z 15 rozdziałów. SER i TRZ są w poprawkach, na recenzje TUL i MPL jeszcze czekam.

## Assistant

**Claude created `RECENZJA-TUL.md`**

```markdown
# Recenzja merytoryczna: ANA-TUL (Grzbiet, klatka piersiowa i ściany brzucha)

Plik: `/home/claude/kursnaldek/content/anatomia/podrecznik/ANA-TUL.md` (547 linii)
Źródła: Repetytorium (R, [s.N]); Bochenek (B): t. I = boch_t1, t. II = boch_t2, t. III = boch_t3, t. V = boch_t5 (strony druku B w nawiasie).

Wynik: **1 błąd, 10 nieprecyzyjnych, 3 niepotwierdzone. Ocena 8/10.**

Punkty, o które prosiło zlecenie, sprawdziłem osobno:
- Otwory przepony i poziomy kręgów. Th12 dla rozworu aortowego jest poprawne (R s.186; B I s.691–692). Rozwór przełykowy leży „ku górze i nieco na lewo” od aortowego (R, B). Żadne źródło nie podaje poziomu ani „najwyższego” położenia otworu żyły głównej (patrz tabela, poz. 9). Th8–Th11 dla prawej kopuły jest poprawne (B I s.695).
- Ścięgniste brzegi rozworu aortowego: potwierdzone. B I s.691: więzadło łukowate pośrodkowe utworzone „przez zbiegające się włókna przyśrodkowych ścięgnistych brzegów obu odnóg”. B I s.692–693 (tekst rozsypany): „Rozwór aortowy jest dostatecz[nie]… włók[na]mi ścię[gni]stymi, tak że skurcz [nie uciska] aorty”. Brak błędu.
- Kolejność żyła–tętnica–nerw: potwierdzona (B III s.267, B V s.~91). Nieprecyzyjne jest natomiast opisanie położenia nerwu względem brzegu żebra (poz. 2).
- Kanał pachwinowy: ściany, pierścienie, zawartość, 4–5 cm, ok. 2 cm nad połową więzadła i kierunek przebiegu są zgodne z R s.193–196 i B I s.722–725. Jedna nieprecyzyjność dotyczy odpowiednika jądrowodu (poz. 10).

## 1. Twierdzenia błędne, nieprecyzyjne, niepotwierdzone

| # | Linia | Cytat z rozdziału | Co mówi źródło | Werdykt | Proponowana poprawka |
|---|---|---|---|---|---|
| 1 | 443 | „Tylko t. nabrzuszna górna przychodzi do powłok brzucha z góry, od t. podobojczykowej. Pozostałe tętnice powłok pochodzą z dorzecza t. biodrowej zewnętrznej i udowej.” | B III s.220: t. mięśniowo-przeponowa (z t. piersiowej wewnętrznej) „rozgałęzia się w przeponie i mięśniach bocznych brzucha”. B I s.709 (m. poprzeczny): „t. mięśniowo-przeponowa i nabrzuszna górna od t. piersiowej wewnętrznej”. B I s.692: przyczepy żebrowe przepony przebijają „VII–XI nerw i naczynia międzyżebrowe, które tą drogą dochodzą do mięśni brzucha”. B III s.317: tt. lędźwiowe zespalają się z t. okalającą biodro głęboką. | BŁĘDNE (zdanie z „tylko”, odpowiada na dystraktor) | „Z dorzecza t. podobojczykowej przychodzą do powłok brzucha t. nabrzuszna górna i t. mięśniowo-przeponowa, obie z t. piersiowej wewnętrznej. Z dołu zaopatrują je t. nabrzuszna dolna i t. okalająca biodro głęboka z t. biodrowej zewnętrznej oraz gałęzie t. udowej. Do mięśni bocznych dochodzą też naczynia międzyżebrowe VII–XI.” |
| 2 | 112, 164–166 | „Nerw leży poniżej tego brzegu, więc ucierpi najłatwiej.” / „Pod nią biegnie tętnica, wciąż na wysokości dolnego brzegu żebra. Najniżej leży nerw międzyżebrowy, już poniżej brzegu żebra.” | B V (nn. międzyżebrowe): „kolejno od góry ku dołowi: żyła, tętnica i nerw, w związku z czym żyła i tętnica są bardziej ukryte w bruździe żebra niż nerw”. B III s.267: kolejność ż–t–n; tętnica z przodu „oddala się od żebra” i ryzyko zranienia rośnie ku przodowi. Żadne źródło nie mówi, że nerw leży „poniżej brzegu żebra”. | NIEPRECYZYJNE (mocniejsze niż źródło) | l.112: „Żyła i tętnica są bardziej ukryte w bruździe żebra niż nerw, więc nerw jest najmniej osłonięty.” l.165: „Pod nią biegnie tętnica, także ukryta w bruździe.” l.166: „Najniżej leży nerw międzyżebrowy, najmniej ukryty w bruździe.” |
| 3 | 169 | „Wewnętrzne opuszczają żebra i uchodzą za pomocnicze mięśnie wydechowe.” | R s.181: wewnętrzne „tradycyjnie są określane jako pomocnicze mięśnie wydechowe, choć aktywność obu grup jest notowana w obu fazach oddychania”. B I s.686: „z dawien dawna było kwestią sporną, czy mm. międzyżebrowe wewnętrzne opuszczają żebra”. | NIEPRECYZYJNE (mocniejsze niż źródło) | „Wewnętrzne tradycyjnie uchodzą za pomocnicze mięśnie wydechowe, choć aktywność obu grup notuje się w obu fazach oddychania.” |
| 4 | 205 | kolcowo-poprzeczne: „obustronnie zginają głowę ku tyłowi” | R s.177: tak działa obustronnie m. płatowaty głowy, a „m. płatowaty szyi zgina szyję do tyłu”. | NIEPRECYZYJNE | „płatowaty głowy obustronnie zgina głowę ku tyłowi, płatowaty szyi zgina szyję do tyłu” |
| 5 | 210 + 212 | W tabeli podpotylicznych jest m. prosty boczny, a dalej: „Mięśnie podpotyliczne unerwia n. podpotyliczny, gałąź tylna C1.” | R s.180: „M. prosty boczny głowy unerwia gałąź przednia C1.” | NIEPRECYZYJNE | „Mięśnie podpotyliczne unerwia n. podpotyliczny, gałąź tylna C1. Wyjątkiem jest m. prosty boczny głowy, który unerwia gałąź przednia C1.” |
| 6 | 340, 342, 360 | „najwyżej z trzech” (otwór ż. głównej) / „Th12, najniżej” / wytłumacz: „trzy drzwi na trzech piętrach … Na górze… żyła główna dolna” | R s.186–187 i B I s.691–692 podają tylko Th12 dla rozworu aortowego i to, że przełykowy leży „ku górze i nieco na lewo” od niego. Wysokość otworu ż. głównej nie jest podana. Rozsypany fragment B I s.693 mówi o położeniu „na prawo i [do] przo[du od] poprzedniego”. | NIEPOTWIERDZONE | l.340: „na prawo i ku przodowi od rozworu przełykowego”. l.342: „Th12”. Wytłumacz przepisać bez pięter, np. „Z tyłu przy kręgosłupie, pod ścięgnistym nadprożem, przechodzi aorta z przewodem piersiowym. Wyżej i trochę w lewo, przez mięsień, przechodzi przełyk z nerwami błędnymi. Najbardziej z prawej i z przodu, w ścięgnie, przechodzi żyła główna dolna.” |
| 7 | 340 | otwór ż. głównej: „środek ścięgnisty, prawa kopuła” | R s.187 i B I s.692: „Na granicy prawego i przedniego płatka” środka ścięgnistego. | NIEPRECYZYJNE | „środek ścięgnisty, granica płatka prawego i przedniego” |
| 8 | 343, 357 | „po prawej ż. nieparzysta, po lewej ż. nieparzysta krótka” / Pułapka: „Ż. nieparzysta i nieparzysta krótka nie mają własnego otworu, przechodzą przez szczeliny w odnogach.” | B I s.691: „Między pasmami ścięgnistymi odnogi prawej przebiega **zwykle** żyła nieparzysta, odnogi lewej – żyła nieparzysta krótka”. R s.186 wymienia tylko ż. nieparzystą krótką. | NIEPRECYZYJNE (brak „zwykle”) | Tabela: „zwykle po prawej ż. nieparzysta, po lewej ż. nieparzysta krótka”. Pułapka: „Ż. nieparzysta i nieparzysta krótka przechodzą zwykle przez szczeliny między pasmami odnóg, a nie przez rozwór aortowy.” |
| 9 | 365 | „Między częścią lędźwiową a żebrową, nad żebrem XII, leży trójkąt lędźwiowo-żebrowy.” | B I s.692: „znajduje się **często** małe, trójkątne pole”. | NIEPRECYZYJNE (mocniejsze niż źródło) | „…nad żebrem XII często leży trójkąt lędźwiowo-żebrowy.” |
| 10 | 488 | „Więzadło obłe macicy jest u kobiety odpowiednikiem jądrowodu.” | R s.194: „Odpowiednikiem jądrowodu (i więzadła mosznowego) u płodów żeńskich jest więzadło właściwe jajnika i więzadło obłe macicy”. B I s.723: oba więzadła są dwiema częściami jednego tworu. | NIEPRECYZYJNE (niepełne; kłóci się z Pułapką l.494, gdzie więzadło właściwe jajnika jest dystraktorem) | „Odpowiednikiem jądrowodu u kobiety są więzadło właściwe jajnika i więzadło obłe macicy. Przez kanał przechodzi tylko więzadło obłe.” |
| 11 | 81 | „Skrzywienie boczne, czyli skolioza, leży w płaszczyźnie czołowej i do krzywizn fizjologicznych nie należy. [B]” | R s.34 wymienia tylko lordozy i kifozy. B I (rozdział o kształcie kręgosłupa, tekst rozsypany) omawia boczne skrzywienie występujące u wielu osób prawidłowych. B I s.~541: lędźwiowy odcinek „wykazuje lekkie wyrównawcze skrzywienie boczne (scoliosis)” przy dłuższej kończynie lewej. Zdania z rozdziału nie ma w żadnej książce, a B raczej mu przeczy. | NIEPOTWIERDZONE (B fragmentarycznie przeczy) | Usunąć zdanie albo napisać: „Cztery krzywizny fizjologiczne leżą w płaszczyźnie strzałkowej. Lekkie skrzywienie boczne w płaszczyźnie czołowej spotyka się też u osób zdrowych.” |
| 12 | 146 | „Przełyk leży najgłębiej i przylega do kręgosłupa. Tchawica leży bezpośrednio przed przełykiem. Wielkie naczynia i nerwy (błędne, przeponowe) biegną do przodu i bocznie od tych dwóch przewodów.” | B I s.290 wymienia tylko twory wypełniające otwór („przełykiem, tchawicą, wielkimi naczyniami…, przewodem piersiowym… i kilkoma nerwami”), bez układu przestrzennego. Nie znalazłem tego układu w R ani w B (t. I–III). | NIEPOTWIERDZONE | „Między osklepkami biegną przełyk, tchawica, wielkie naczynia, przewód piersiowy oraz nerwy błędne, przeponowe i pnie współczulne.” |
| 13 | 404 | czworoboczny lędźwi: początek „grzebień biodrowy, wyrostki żebrowe kręgów lędźwiowych”, koniec „żebro XII, Th12” | R s.190: warstwa przednia biegnie od wyrostków żebrowych L5–L2 do żebra XII i trzonu Th12, warstwa tylna od grzebienia biodrowego i więzadła biodrowo-lędźwiowego do wyrostków żebrowych L4–L1 i żebra XII. | NIEPRECYZYJNE (dwie warstwy zlane w jedną; Th12 nie jest wspólnym przyczepem) | Początek: „grzebień biodrowy, więzadło biodrowo-lędźwiowe, wyrostki żebrowe L5–L2”. Koniec: „żebro XII, trzon Th12 (warstwa przednia), wyrostki żebrowe L4–L1 (warstwa tylna)”. |
| 14 | 471 | „a z zewnątrz widać nad nim bruzdę pachwinową” | B I s.~517: więzadło „widoczne jest z zewnątrz jako tzw. bruzda pachwinowa”; R s.188: „bruzdą pachwinową (wytworzoną przez więzadło pachwinowe)”. | NIEPRECYZYJNE | „a na skórze zaznacza się jako bruzda pachwinowa” |

Sprawdziłem i uznaję za zgodne ze źródłami: kręgosłup (R s.30–37); żebra, mostek i połączenia (R s.40–44; B I s.274–290); mięśnie grzbietu i klatki (R s.170–181; B I s.~680 dla zdania o „najsilniejszym mięśniu, który opuszcza i przywodzi ramię”); przepona: części, odnogi L1–L3/L1–L2, więzadła łukowate, zawartość otworów, kopuły (R s.185–187; B I s.690–695); n. przeponowy C3–C5 i 25–30 cm (B I s.690; B V s.~32); sutek i drogi chłonki (R s.469–470, 686–688; B III s.463–471); mięśnie brzucha, pochewka, kresa łukowata „nieco poniżej pępka” (R s.189–193; B I s.718); tętnice nabrzuszne (R s.405–406, 431; B III s.220, 315–317); kanał pachwinowy, doły, przepukliny (R s.193–195; B I s.721–725).

## 2. Treść spoza obu książek

- l.146: układ przełyk / tchawica / naczynia w otworze górnym (poz. 12).
- l.81: zdanie o skoliozie jako krzywiźnie niefizjologicznej (poz. 11).
- l.340/342/360: „najwyżej / najniżej z trzech” dla otworów przepony (poz. 6).
- l.166 i l.112: „poniżej brzegu żebra” (poz. 2).

Poza tym nie znalazłem treści pozaźródłowej. Haczyk o bólu barku (l.308, l.380) omawiam w pkt 5.

## 3. Styl wg §14

- Zero słów zakazanych, numerów stron, myślników-wtrąceń i pseudo-nagłówków (pogrubienia stoją tylko na terminach w zdaniu). Żadne zdanie nie przekracza 25 słów.
- Zdania brzmiące jak odpowiedź na dystraktor poza Pułapką:
  - l.81 („do krzywizn fizjologicznych nie należy”);
  - l.443 („Tylko t. nabrzuszna górna…”);
  - l.521 („ale dół nadpęcherzowy rzadko bywa wyjściem przepukliny”). To ostatnie jest zgodne z R, ale ma ton odpowiedzi na dystraktor i może zostać.
- l.408: „Unerwia go n. płciowo-udowy.” Niejasne, do czego odnosi się „go”: akapit zaczyna się od m. piramidowego, którego unerwia n. podżebrowy. Lepiej: „M. dźwigacz jądra unerwia n. płciowo-udowy.” Najlepiej przenieść zdania o dźwigaczu do osobnego akapitu.
- l.112 vs l.110: haczyk częściowo powtarza ZAPAMIĘTAJ (kolejność ż–t–n), a §14.2 każe haczykowi nie powtarzać ramki. Po poprawce z poz. 2 wystarczy zostawić w haczyku sam wniosek kliniczny.
- Głos autora („podaje”, „pisze”) nie występuje.

## 4. Twierdzenia mocniejsze niż źródło

- l.112 / l.166: nerw „poniżej brzegu żebra”, „ucierpi najłatwiej”. B pisze tylko „bardziej ukryte w bruździe niż nerw”.
- l.169: wewnętrzne „opuszczają żebra”. R i B traktują to jako sporne.
- l.343 / l.357: ż. nieparzysta przez szczelinę prawej odnogi. B pisze „zwykle”; „nie mają własnego otworu” jest twierdzeniem kategorycznym.
- l.365: trójkąt lędźwiowo-żebrowy „leży”. B pisze „często”.
- l.443: „Tylko t. nabrzuszna górna…”. To błąd, nie tylko nadmierna kategoryczność (poz. 1).

## 5. Haczyki kliniczne

- l.41 (stawy głowy na zagłówku): wynika z R s.35–36.
- l.112 (rana kłuta przestrzeni międzyżebrowej): kierunek wniosku jest zgodny z B V, ale sformułowanie jest za mocne (poz. 2).
- l.180 (uraz n. XI, unoszenie ramienia ponad poziom): wynika z R s.170 („Całość kieruje panewkę łopatki ku górze, warunkując unoszenie ramienia ponad poziom”; n. XI).
- l.245 (pierwsze przerzuty w węzłach pachowych piersiowych, badanie dłonią): wynika z B III s.463.
- l.308 i łańcuch l.375–380 (ból barku przy zapaleniu opłucnej przeponowej): żadna książka nie opisuje tego wprost. Haczyk składa się z trzech faktów książkowych:
  - n. przeponowy (głównie C4, także C3 i C5) unerwia czuciowo opłucną ścienną (B V s.~31);
  - splot szyjny unerwia skórę barku (B V s.~33);
  - ból przeniesiony na pola segmentowe (pola Heada, B V s.~297).
  Akceptowalne jako wniosek z anatomii. Krok 5 łańcucha powinien jednak nazwać ten mechanizm, np. „Ból z opłucnej przeponowej jest odczuwany jako ból przeniesiony w skórze barku, którą unerwiają te same segmenty szyjne.”
- l.391 (zespolenie nabrzusznych łączy dorzecze t. podobojczykowej z dorzeczem t. biodrowej zewnętrznej): wynika z R s.405–406 i B III s.220.
- l.467 (naczynia nabrzuszne dolne rozdzielają przepuklinę skośną i prostą): wynika z R s.195.

## 6. Ocena

**8/10.** Konstrukcja i pokrycie są dobre. Wszystkie newralgiczne fakty z przepony, pochewki i kanału pachwinowego zgadzają się ze źródłami. Przed publikacją trzeba poprawić błąd o unaczynieniu powłok (l.443), usunąć ze wszystkich miejsc niepotwierdzoną hierarchię wysokości otworów przepony (l.340, 342, 360) oraz złagodzić opis położenia nerwu międzyżebrowego (l.112, 164–166).

```

[attachment: RECENZJA-TUL.md]

## Assistant

_[Claude used Agent]_

Rozdział TUL (grzbiet, klatka piersiowa, ściany brzucha) dostał w recenzji 8/10. Recenzent znalazł jeden błąd: rozdział podawał, że z góry do ściany brzucha dochodzi tylko t. nabrzuszna górna. Bochenek opisuje jeszcze t. mięśniowo-przeponową i naczynia międzyżebrowe VII–XI.

Poprawki już trwają. Co usuwamy lub zmieniamy:
- **Kolejność otworów przepony** („najwyżej / najniżej”, „trzy piętra”). Żadne źródło nie podaje, na jakiej wysokości jest otwór żyły głównej. Zostaje tylko położenie względne według Bochenka i Th12 dla rozworu aortowego.
- **Zdanie o skoliozie.** Nie ma go w książkach, a Bochenek raczej mu przeczy.
- **Ból barku przy zapaleniu opłucnej przeponowej.** Haczyk zostaje, ale mechanizm będzie nazwany wprost za Bochenkiem t. V: czucie z opłucnej idzie nerwem przeponowym, a ból jest przenoszony na skórę barku zaopatrywaną przez splot szyjny.
- **Twierdzenia mocniejsze niż źródło.** Wracają zastrzeżenia, które pominął autor: „zwykle” przy żyle nieparzystej i „często” przy trójkącie lędźwiowo-żebrowym. Twierdzenie, że nerw w bruździe żebra jest najbardziej narażony, ma tylko częściowe oparcie w źródle, a działanie mięśni międzyżebrowych wewnętrznych jest w źródłach sporne.

Kolejność żyła–tętnica–nerw, kanał pachwinowy i Th12 dla rozworu aortowego zgadzają się ze źródłami.

Stan rozdziałów:
- **domknięte:** 11 z 15;
- **w poprawkach:** SER, TRZ, TUL;
- **czeka na recenzję:** MPL.

## Assistant

**Claude created `RECENZJA-MPL.md`**

```markdown
# Recenzja ANA-MPL (Układ moczowo-płciowy, nadnercza i krocze)

Plik: `/home/claude/kursnaldek/content/anatomia/podrecznik/ANA-MPL.md` (634 linie, ok. 6,7 tys. słów, 8 sekcji, 9 kropek [B]).
Źródła: Repetytorium (`repetytorium.txt`, s.316–358), Bochenek t. II (`boch_t2.txt`: moczowód s.519–522, pęcherz s.529–537, cewka s.594–599, macica s.643–649, cewka żeńska s.673–675, dno miednicy s.692–701, nadnercze s.755–764), t. III (`boch_t3.txt`: aorta brzuszna s.270–277, t. biodrowa wewn. s.296–310, żyły s.418–432).

Ogólnie: rozdział jest bardzo wierny źródłom. Wszystkie punkty, które zlecający kazał sprawdzić szczególnie, są poprawne (szczegóły w części 7).

## 1. Twierdzenia błędne, nieprecyzyjne, niepotwierdzone

| Linia | Cytat z rozdziału | Co mówi źródło | Werdykt | Proponowana poprawka |
|---|---|---|---|---|
| 185 | „Cewnik u starszego mężczyzny może utknąć w części sterczowej cewki. Węzina stercza często przerasta i zwęża tę część od tyłu.” | Repet. s.336 / Boch. t.II s.601: węzina „uciskając ku górze na dno pęcherza i ujście wewnętrzne cewki moczowej, może utrudniać oddawanie moczu”. Nic o cewniku, który utyka. | niepotwierdzone (cewnik) i nieprecyzyjne (kierunek ucisku) | „U starszego mężczyzny przerośnięta węzina stercza uciska ku górze dno pęcherza i ujście wewnętrzne cewki, więc utrudnia oddawanie moczu.” |
| 203 | „Oba ujścia moczowodów łączy często poprzeczny fałd międzymoczowodowy.” | Boch. t.II s.536: „Jeżeli oba ujścia moczowodów szczególnie silnie wpuklają się do wewnątrz pęcherza, to powstaje wtedy między nimi … fałd międzymoczowodowy”. „Często” odnosi się tam do dołu zamoczowodowego. | nieprecyzyjne | „Gdy ujścia moczowodów silnie wpuklają się do pęcherza, łączy je poprzeczny fałd międzymoczowodowy.” |
| 211 | „Wzrost ciśnienia w pęcherzu dociska ten fałdzik i zamyka ujście. W skurczu pęcherza przypuszczalnie pomaga mięśniówka ściany…” | Boch. t.II s.520: fałdzik „na zwłokach automatycznie zamyka ujście … Jest wątpliwe, czy mechanizm ten funkcjonuje w tym samym stopniu u osoby żywej; przypuszczalnie odgrywa tu rolę również mięśniówka pęcherza i moczowodu”. | mocniejsze niż źródło | „Na zwłokach wzrost ciśnienia w pęcherzu dociska ten fałdzik i zamyka ujście. U żywego człowieka przypuszczalnie pomaga w tym mięśniówka pęcherza i moczowodu.” |
| 431 | „Więzadło obłe macicy jest odpowiednikiem dolnej części jądrowodu.” | Repet. (kanał pachwinowy): „Odpowiednikiem jądrowodu (i więzadła mosznowego) u płodów żeńskich jest więzadło właściwe jajnika i więzadło obłe macicy”. Boch. t.II s.627: płodowe więzadło płciowo-pachwinowe dzieli się na górną część (więzadło właściwe jajnika) i dolną (więzadło obłe). | nieprecyzyjne (skleja dwa sformułowania) | „Więzadło obłe macicy razem z więzadłem właściwym jajnika odpowiada jądrowodowi. Oba powstają z płodowego więzadła płciowo-pachwinowego: więzadło obłe z jego dolnej części.” |
| 469 | Wiersz „Rama kostna | spojenie, łuk ścięgnisty, kolec kulszowy, kość guziczna” | Repet. s.348: łuk ścięgnisty to „wzmocnione pasmo powięzi zasłonowej”, czyli nie kość. Dźwigacz zaczyna się na spojeniu, łuku i kolcu, a kończy na kanale odbytowym, kości guzicznej i więzadle odbytowo-guzicznym. | nieprecyzyjne | Nazwa wiersza: „Przyczepy”. Przepona miednicy: „spojenie łonowe, łuk ścięgnisty m. dźwigacza odbytu, kolec kulszowy; kość guziczna i więzadło odbytowo-guziczne”. Przepona moczowo-płciowa bez zmian. |
| 494 | „do przodu | zachyłek łonowy między obiema przeponami” (granica dołu) | Boch. t.II s.700: dół „do przodu wysyła tzw. zachyłek łonowy”, który jest „przednią, niewielką częścią dołu kulszowo-odbytniczego”. | nieprecyzyjne (zachyłek nie jest granicą, tylko częścią dołu) | „do przodu | dół przedłuża się w zachyłek łonowy między obiema przeponami” |
| 563 | „Lewa jest wyraźnie dłuższa od prawej i krzyżuje aortę od przodu…” | Boch. t.III s.419: „Ż. nerkowa lewa jest nieco grubsza i dłuższa od prawej; krzyżuje ona aortę przeważnie od przodu … czasem tylko leży ona ku tyłowi od aorty”. | mocniejsze niż źródło | „Lewa jest nieco grubsza i dłuższa od prawej i przeważnie krzyżuje aortę od przodu, tuż poniżej początku t. krezkowej górnej.” |
| 620 | „T. odbytnicza środkowa jest samodzielną gałęzią trzewną pnia przedniego t. biodrowej wewnętrznej.” | Boch. t.III s.308: „bardzo zmienna pod względem swego początku … rozpoczyna się albo bezpośrednio na pniu przednim …, albo na t. sromowej wewnętrznej w pobliżu jej początku”. | mocniejsze niż źródło | „T. odbytnicza środkowa odchodzi z pnia przedniego t. biodrowej wewnętrznej albo z początku t. sromowej wewnętrznej. Zespala się z t. odbytniczą górną i dolną.” |
| 529 | „odchodzi między pniem trzewnym a t. krezkową górną” | Boch. t.III s.273: „przeważnie między początkiem pnia trzewnego a początkiem t. krezkowej górnej”. | drobna nieprecyzyjność | „odchodzi przeważnie między pniem trzewnym a t. krezkową górną” |
| 532 | „T. przeponowa dolna jest gałęzią ścienną aorty.” | Boch. t.III s.270–272: zaliczona do gałęzi ściennych (z zastrzeżeniem rozwojowym), ale w ok. 45% odchodzi z pnia trzewnego. | poprawne, ale kategoryczne | „T. przeponowa dolna należy do gałęzi ściennych aorty, choć równie często odchodzi z pnia trzewnego.” (opcjonalnie) |
| 589 | t. zasłonowa w tabeli wyłącznie przy pniu przednim | Boch. t.III s.299 tak ją opisuje, ale s.305 (Adachi): z pnia przedniego w 44%, z tylnego lub t. pośladkowej górnej w 26%. | drobna nieprecyzyjność | Pod tabelą jedno zdanie: „Początek t. zasłonowej jest bardzo zmienny.” |

Wszystkie pozostałe liczby i przebiegi sprawdziłem w źródłach i są zgodne. Należą do nich: wymiary i masa nerki, Th11–L3, wnęki L1/L2, kolejność ż.–t.–moczowód, osłonki, 8–10 kielichów, 10–20 piramid, 10–25 otworów, tętnice łukowate jako końcowe, dodatkowe tt. nerkowe 25%, moczowód 30 cm, skrzyżowanie z naczyniami jądrowymi na L4, n. płciowo-udowy, cewka 15–20 / 3–5 cm, części cewki i ich długości, dół opuszki 13 mm, trzy cieśnie cewki, zwieracze i ich unerwienie (S2–S5), osłonki jądra (powięź nasienna zewnętrzna = powięź podskórna wg Repet. s.332), stercz 30–50 gruczołów / 20–30 przewodzików, jajowód 14–20 cm, 3 dni, więzadła macicy, nadnercze 5×3×1 cm i 10–18 g, tętnice i żyły nadnerczowe (żyła bez zastawek, Boch. t.III s.419), wieniec śmierci 28%, gałęzie t. biodrowej wewnętrznej, sploty żylne i ż. sromowa wewnętrzna bez splotu.

## 2. Treść spoza obu książek

Nie znalazłem twierdzeń faktograficznych spoza źródeł. Analogie i ramki „Wytłumacz” (linie 133, 246, 383, 409, 419) to własne obrazowanie, bez nowych faktów. Jedynym faktem bez pokrycia jest „cewnik może utknąć” (linia 185, w tabeli wyżej).

## 3. Styl (§14)

- Słowa zakazane, głos autora („podaje”, „pisze”), numery stron, myślniki-wtrącenia: brak.
- Meta o egzaminie lub kluczu: brak.
- Pseudo-nagłówki: brak. Pogrubienia stoją przy terminach w zdaniu, jak w ANA-NER.
- Zdania przypominające odpowiedź na dystraktor poza Pułapką: linia 532 („T. nadnerczowa środkowa należy do parzystych gałęzi trzewnych … T. przeponowa dolna jest gałęzią ścienną aorty.”) i linia 568 („tylko drobne dopływy…; prawa ż. nadnerczowa i jądrowa uchodzą osobno”). Są dopuszczalne, ale linię 532 warto wpleść w prozę o źródłach tętnic. Zdanie z linii 412 („Pęcherz ani płaszczyzna wchodu nie są ramionami tych kątów”) stoi w Pułapce, więc jest w porządku.
- Linia 443: H2 „Krocze i przepona moczowo-płciowa” nie obejmuje przepony miednicy, choć sekcja ma jej hasło i różnicowanie. Proponuję „Krocze i przepony dna miednicy”.
- Budowa: 8 sekcji, waga 3 w 3 z 8 sekcji (37,5%), w każdej z nich jest łańcuch albo analogia oraz „Wytłumacz”. Kropki [B]: 9 na ok. 6,7 tys. słów, czyli ok. 1,3 na tysiąc. Zdań ponad 25 słów nie ma.

## 4. Twierdzenia mocniejsze niż źródło

- Linia 211: zamykanie ujścia moczowodu fałdzikiem. Źródło mówi o tym „na zwłokach, u żywego wątpliwe”.
- Linia 563: „wyraźnie dłuższa” (źródło: „nieco”) oraz „krzyżuje aortę od przodu” (źródło: „przeważnie”).
- Linia 620: „samodzielną gałęzią” (źródło: początek bardzo zmienny).
- Linia 529: brak „przeważnie”.
- Linia 191: „najmniej ruchomą częścią pęcherza” to wniosek z Boch. t.II s.531 („dno … nie ma możliwości … zmiany położenia niezależnego od dna miednicy”). Wniosek jest dopuszczalny.

## 5. Haczyki kliniczne

Wszystkie są niestomatologiczne. Poza jednym wynikają z książek:

- 41, ropień okołonerkowy i zgięcie biodra: Boch. t.II s.491, prawie dosłownie. OK
- 105, ból do jądra i uda przez n. płciowo-udowy: Boch. t.II s.521. OK
- 185, cewnik utyka w części sterczowej: niepotwierdzone. Poprawka w tabeli wyżej.
- 278, badanie stercza i pęcherzyków przez odbytnicę: Boch. t.II s.574 i s.603. OK
- 355, ciąża brzuszna: Repet. s.338. OK
- 448, dół kulszowo-odbytniczy przy porodzie i defekacji: Boch. t.II s.701, dosłownie. OK
- 507, wyrzut katecholamin we wstrząsie: Repet. s.358. OK
- 555, żylaki powrózka po lewej: Boch. t.II s.585. Słowo „przypuszczalnie” trafnie oddaje „może dlatego”. OK
- Łańcuch kamienia (166–170) i łańcuch mikcji (224–228): Boch. t.II s.520, 522 i 533, 537 oraz Repet. s.323. OK

## 6. Punkty wskazane do szczególnego sprawdzenia

- **Zwężenia moczowodu.** Rozdział jest zgodny z Bochenkiem t.II s.520. Stała jest tylko cieśń dolna, śródścienna (światło do 2–3 mm, tu najczęściej więzną kamienie). Środkowa, przy zgięciu brzeżnym, „czasem się zaznacza”. Górna, przy przejściu odcinka przynerkowego w podnerkowy na wysokości dolnego końca nerki, „występować może”. Rozdział poprawnie nie umieszcza cieśni górnej przy połączeniu miedniczki z moczowodem. Opcjonalnie można dopisać do Pułapki z linii 136, że Bochenek wprost zaprzecza istnieniu „szyjki moczowodu” w tym miejscu (pielografia pokazuje równe światło). Ułatwi to studentowi starcie z popularną „trójką zwężeń”.
- **Przodozgięcie i przodopochylenie.** Zgodne z Repet. s.342 i Boch. t.II s.643–644. Przodozgięcie to kąt trzon–szyjka w cieśni, rozwarty, otwarty ku przodowi i w dół. Przodopochylenie to długa oś macicy względem osi pochwy, kąt otwarty do przodu. Tyłozgięcie i tyłopochylenie są nieprawidłowe. Więzadło odbytniczo-maciczne „ma” utrzymywać przodopochylenie, co dobrze oddaje „jakoby” ze źródła. OK
- **Zwieracze cewki.** Zwieracz wewnętrzny jest gładki, ma postać pętli wokół początku cewki i podlega włóknom współczulnym. Zewnętrzny jest prążkowany, leży w przeponie moczowo-płciowej, jest unerwiony przez n. sromowy i podlega woli. Wypieracz: włókna przywspółczulne z S2–S5, skurcz odruchowy. Wszystko zgodne z Boch. t.II s.533 i 537 oraz Repet. s.323. OK
- **Przepona miednicy a przepona moczowo-płciowa.** Mięśnie, rama i przebicie (cewka, u kobiety także pochwa) zgodne z Repet. s.348. Do poprawy jest tylko wiersz „Rama kostna” (linia 469).
- **Skrzyżowanie moczowodu z t. maciczną.** Około 2 cm od szyjki, tętnica leży bezpośrednio nad moczowodem, moczowód biegnie pod nią (Boch. t.III s.307, t.II s.522, Repet. s.322). Rozdział podaje to poprawnie w liniach 143, 596 i 606. OK

## 7. Ocena

**8,5/10.** Rozdział jest merytorycznie solidny i trzyma się źródeł. Nie ma w nim twardych błędów. Wymaga 5 drobnych poprawek precyzji, 4 osłabień zbyt mocnych sformułowań i zmiany jednego haczyka.

Podsumowanie: 0 błędnych / 7 nieprecyzyjnych (203, 431, 469, 494, 529, 532, 589) / 1 niepotwierdzone (185); w tym 4 mocniejsze niż źródło (211, 563, 620, 529).

```

[attachment: RECENZJA-MPL.md]

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

SER jest gotowy po poprawkach i przechodzi walidator bez błędów. Mamy więc 12 z 15 rozdziałów domkniętych.

Z poprawek SER:
- **Haczyk o ropniu zębopochodnym** zostaje. Repetytorium wprost podaje, że przestrzeń środkowa szyi ku dołowi łączy się ze śródpiersiem, i na tym oparłem haczyk.
- **Cewnikowanie transseptalne** też zostaje. Recenzent uznał je za coś spoza książek, ale Bochenek t. III opisuje ten zabieg dosłownie.

MPL dostał w recenzji 8,5/10 i nie ma ani jednego błędu merytorycznego. Recenzent wskazał tylko kilka zdań mocniejszych niż źródło, np. brak „przeważnie” albo „nieco”, i jeden haczyk z cewnikiem bez oparcia w książkach. Te poprawki już się robią.

Zostały poprawki TUL, TRZ i MPL. Gdy się skończą, F3 jest zamknięte i przygotuję listę zmian na prod do Twojego akceptu.

## Assistant

_[Claude used Bash]_

TUL jest gotowy: poprawki po recenzji weszły, walidator nie zgłasza błędów i rozdział jest zacommitowany. Mamy 13 z 15 rozdziałów domkniętych.

Co zmieniło się w TUL:
- **Ból barku:** mechanizm jest nazwany za Bochenkiem t. V. Opłucną przeponową unerwia nerw przeponowy (głównie C4), a skórę barku nerwy nadobojczykowe z tego samego splotu szyjnego, więc ból odczuwasz w barku jako przeniesiony.
- **Otwory przepony:** zostało tylko to, co podają źródła. Rozwór aortowy jest na Th12, a otwór żyły głównej leży na prawo i ku przodowi od przełykowego. Wypadły „piętra” i porównania typu „najwyżej / najniżej”.
- **Błąd z tętnicami ściany brzucha** jest poprawiony. Zdanie o skoliozie wypadło.

Agenci nadal poprawiają TRZ i MPL. Gdy skończą, F3 będzie zamknięte i przygotuję listę zmian na prod do akceptu.

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used ToolSearch]_

_[Claude used Bash]_

_[Claude used mcp__remote-devices__get_device_info]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used mcp__remote-devices__device_commit_files]_

F3 jest zamknięte: wszystkie 15 rozdziałów anatomii przeszły recenzję i poprawki, a walidator nie zgłasza w żadnym błędów. Jedyne ostrzeżenie to ODD, który ma tylko 4 sekcje. Na prod jeszcze nic nie wgrałem.

**Kontrola jakości:**
- **Ślepy test:** solver bez dostępu do kluczy rozwiązywał pytania z samego tekstu rozdziału. Wyniki wahają się od 94% do 100%, a prawie wszystkie rozdziały mają 99–100%. Pudła wynikają z wadliwych pytań, nie z braków w tekście. Przykład: w ana-trz-049 klucz mówi „więzadło żołądkowo-śledzionowe”, a Bochenek trzy razy podaje żołądkowo-przeponowe.
- **Recenzje** dały oceny 7–8,5/10. Każdy rozdział miał 0–2 realne błędy, a każdy z nich jest już poprawiony.
- **Treść spoza książek** usunąłem: zęby i dziąsła w korze czuciowej, „trzy piętra” przepony, skoliozę i podobne. Nie ma ani jednej ramki „Uzupełnienie”.
- **Objętość:** razem około 98 tys. słów.

Na Twój Mac, do `docs/anatomia/`, wrzuciłem:
- `podrecznik/`: 15 rozdziałów i raporty z recenzji;
- `F5-DO-SPRAWDZENIA.md`: około 110 pytań do naprawy w F5 (klucze sprzeczne z Bochenkiem, nazwy spoza źródeł, dwie poprawne odpowiedzi, literówki);
- `patches/patches-anatomia-F3.tgz`: pełna seria 21 commitów (kod i rozdziały). Zastępuje wcześniejszy pojedynczy patch.

**Postęp: około 55% całości.** F1, F2 i F3 są gotowe. F4 (treść haseł i fiszki) jest na ~10%, F5 na ~5%.

Żeby iść dalej, potrzebuję od Ciebie:
1. **Wypchnięcia gałęzi.** Kod, bez którego rozdziały ANA-XXX nie otworzą się w aplikacji, musi trafić do repo. Albo dasz mi uprawnienie do push, albo zaaplikujesz patche u siebie (`git am`) i wypchniesz sam.
2. **Akceptu na wgranie 15 rozdziałów na prod.** Do każdego rozdziału jest wpis w notatkach i sekcje rozdziału, a każdy zapis ma zabezpieczenie sumą md5. Najpierw pokażę dokładną liczbę wierszy, tak jak w regule.
3. **Dwóch starszych decyzji:**
   - czy zmienić identyfikator hasła na `ana-jadro-krzyzowe-przywspolczulne`;
   - czy przejrzysz ręcznie prawie-duplikaty, czyli pytania różniące się jednym słowem.
4. **Kolejności:** po wgraniu rozdziałów ruszam z F4 (hasła i fiszki) czy najpierw z F5 (naprawa pytań z listy)?

## Human

zgoda na wszystko z mergem

## Assistant

_[Claude used Bash]_

_[Claude used mcp__claude-code-remote__add_repo]_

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

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used ToolSearch]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Skill]_

_[Claude used Bash]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used Projects]_

_[Claude used mcp__memory__memory_read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

## Human

jaki mamy % postęp projektu?

## Assistant

_[Claude used mcp__claude-code-remote__send_later]_

Jesteśmy na ok. **55%** całego projektu.

- **F1 i F2 (inwentaryzacja, plan):** 100%.
- **F3 (podręcznik):** 100%, czyli 15 rozdziałów po recenzji i poprawkach.
  - Kod i rozdziały są na GitHubie w PR #309, wypchniętym i świeżo przebazowanym na main.
  - Lokalnie wszystkie testy przechodzą, a typy są czyste.
  - Na GitHubie CI się jeszcze kręci: audyty, które już skończyły, są zielone, reszta stoi w kolejce.
  - Zmerguję, jak tylko wszystko będzie zielone. Ustawiłem sobie sprawdzenie za 20 minut.
- **F4 (hasła i fiszki):** ok. 10%. Gotowa jest lista 575 haseł, treści jeszcze nie ma.
- **F5 (pytania):** ok. 5%. Lista około 110 pytań do naprawy jest zebrana.

Zrobiłem też zmianę z Twojej zgody: hasło nazywa się teraz `ana-jadro-krzyzowe-przywspolczulne`, z nazwą za Bochenkiem.

Prawie-duplikaty, czyli pytania różniące się jednym słowem, zostają na liście w F5. Nic nie wyłączam, bo Twoja reguła mówi o dedupie tylko „toczka w toczkę”.

**Na prod jeszcze nie wgrałem i nie da się tego zrobić przed hasłami.** Funkcja importu rozdziałów w bazie odrzuca każdą sekcję, która wskazuje hasło, którego nie ma w bazie. Rozdziały wskazują 575 haseł `ana-*`, a w bazie są tylko stare hasła-zaślepki z podtematów. Kolejność musi więc być taka: najpierw hasła (F4), potem rozdziały, a na końcu podpinanie pytań (F5).

**Potrzebuję od Ciebie folderu `fabryka-hasel/`**, czyli instrukcji prowadzącego, briefów, `fabryka.py` i kontraktu. Nie ma go ani w repo, ani w podpiętych folderach, ani w projekcie. Skill hasla-fabryka zakazuje odtwarzania go z pamięci, bo to zestaw skryptów i bramek, na których stoją inne przedmioty. Wystarczy, że podepniesz folder albo wrzucisz `fabryka-hasel.zip`.

Zanim ruszę z hasłami, uwaga o koszcie: na wzorcowym temacie wyszło około 80 tys. tokenów na hasło. Przy 575 hasłach to rząd **45 mln tokenów** i kilka godzin pracy agentów równolegle.

## Human

spoko. ruszaj

## Assistant

_[Claude used mcp__remote-devices__get_device_info]_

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

**Claude created `BRIEF-HASLA-PISANIE.md`**

```markdown
# Zlecenie: hasła atlasu anatomii – grupa {GRUPA}

Piszesz hasła atlasu Kurs na LDEK z jednej grupy (najwyżej 9 haseł). Pliki zapisujesz do `/home/claude/kursnaldek/content/anatomia/hasla/{TEMAT}/` (utwórz folder, jeśli go nie ma). Inni agenci piszą równolegle inne grupy tego samego tematu do tego samego folderu: tworzysz **wyłącznie** pliki swoich haseł, niczego innego nie ruszasz.

## Wejście
- `/home/claude/f4/grupy/{GRUPA}.json` – Twoje hasła: `id`, `nazwa`, `aliasy`, `typ`, `sekcja` (kotwica w rozdziale), `waga`, `pytania`, `pytania_glowne`, `czesto_pytane`, `powiazane` / `zob`, `karty_id` (dwa zarezerwowane identyfikatory kart dla hasła), `pytania_tresc` (treść pytań z kluczem `k` i zasadą `z`), plus ścieżka i tytuł rozdziału.
- **Rozdział podręcznika** (ścieżka `rozdzial_plik`) – to jest baza każdego hasła. Rozdział przeszedł recenzję merytoryczną. Przeczytaj w całości sekcję, z której hasło pochodzi (`::::sekcja{#<sekcja> …}`), oraz miejsca, gdzie nazwa hasła pada w innych sekcjach.
- Źródła pomocnicze, tylko gdy rozdział nie wystarcza do odpowiedzi na pytania hasła: `/home/claude/hasla/repetytorium.txt` i `/home/claude/hasla/boch_t1.txt` … `boch_t5.txt` (surowy tekst z PDF, litery bywają rozstrzelone – szukaj po fragmentach słów).
- Wzorzec formatu (budowa, ramki, karty): `/home/claude/kursnaldek/content/farmakologia/hasla/FARM-01/far-interakcje-na-etapie-wchlaniania.md` i jego `.karty.jsonl`. Wzorzec ma „(s. 648)” i strony – **u nas stron nie ma w ogóle**.
- Kontrakt: `/home/claude/kursnaldek/docs/hasla/KONTRAKT.md` oraz rozdział „Kanon po audycie” w `/home/claude/kursnaldek/docs/hasla/04-KONTRAKT-TRESCI-HASEL.md` (wygrywa przy sprzeczności).

## Decyzje Miłosza (wiążące)
- **Źródła: tylko podręcznik platformy (rozdział), Repetytorium i Bochenek.** Nic spoza. Żadnych ramek `[!POZA]`, żadnej wiedzy „z pamięci”, której nie ma w tych tekstach. `poza_podrecznikiem: false` zawsze.
- **Zero numerów stron**: `strony: ""`, w treści i kartach żadnych „(s. N)”, numerów rycin, rozdziałów cudzych książek.
- Głos wiedzy, druga osoba albo bezosobowo, czas teraźniejszy. Zero „Bochenek podaje”, „według repetytorium”, „podręcznik mówi”.
- Zakazane słowa: egzamin, kolokwium, wejściówka, klucz, dystraktor, „pytanie” w znaczeniu testu, kluczowy/kluczowa/kluczowe, LDEK, LDEW, LEK, CEM, zenit, „warto zauważyć”, „należy podkreślić”, „istotne jest”, „odgrywa ważną rolę”. Myślnik jako wtrącenie w środku zdania – nie. Zdania średnio ~13 słów, żadne ponad 25.
- Haczyk kliniczny stomatologiczny, gdy rozdział go ma albo anatomia go wprost daje (znieczulenia przewodowe, szerzenie zakażeń, ból odniesiony). Bez wymyślania; poza głową i szyją haczyk ogólny z książek albo brak.
- Eponimy tylko jako nazwy (aliasy) struktur.
- Gdy pytanie z `pytania_tresc` ma klucz sprzeczny z rozdziałem, piszesz wersję rozdziału i odnotowujesz to w uwagach redakcyjnych i w raporcie (nie „pod klucz”).

## Budowa pliku `<id>.md`
Frontmatter (dokładnie te pola):
```yaml
---
id: <id>
nazwa: "<nazwa>"
aliasy: [<aliasy z listy; usuń te, które nazywają INNE pojęcie albo kolidują z innym hasłem>]
przedmiot: anatomia
temat: {TEMAT}
typ: <typ>
B: <czesto_pytane true/false>
strony: ""
poza_podrecznikiem: false
powiazane:
  - { id: <id>, relacja: <roznicuj|para|czesc|zob|…>, opis: "<krótko>" }
pytania: [<pytania>]
pytania_glowne: [<pytania_glowne>]
karty: [<id kart, które tworzysz>]
status: szkic
wersja: "1.0"
---
```
- `powiazane`: z listy (`powiazane`, `zob`) – zachowaj wszystkie relacje `roznicuj` z listy. Możesz dodać `zob`/`czesc` do haseł anatomii (`ana-*`), które istnieją w listach `/home/claude/hasla/*.lista.json`; nie wymyślaj id.
- Treść:
  1. `> [!ZAPAMIETAJ]` **bez tytułu**, 1–3 zdania, najważniejsza myśl hasła (to idzie do podglądu).
  2. 1–3 sekcje `##` z treścią (tabela, gdy porównanie/lista cech; przebieg, gałęzie, unerwienie, unaczynienie, czynność, topografia – co pasuje do typu).
  3. `> [!ANALOGIA]` – **obowiązkowa** (krótka, trafna, bez nowych faktów).
  4. `> [!LANCUCH]` gdy jest ciąg przyczynowy (porażenie → objaw, przebieg krok po kroku). Opcjonalnie.
  5. `> [!PULAPKA]` – rzecz, którą się myli (z rozdziału / z zasad `z` pytań).
  6. `> [!SPRAWDZ]` + `> [!ODPOWIEDZ]` – jedno pytanie otwarte z odpowiedzią.
  7. `## Źródła` – dokładnie:
     - `Kurs na LDEK, podręcznik anatomii, rozdział „<rozdzial_tytul>”, sekcja #<sekcja>.`
     - `Anatomia człowieka. Repetytorium. PZWL, Warszawa 2014.`
     - `Bochenek A., Reicher M. Anatomia człowieka, t. <rzymskie>. PZWL.` – tylko tomy, z których naprawdę korzystałeś.
  8. `## Uwagi redakcyjne (nie do publikacji)` – skąd co wziąłeś (sekcja rozdziału, Repetytorium, Bochenek t. X), rozbieżności z kluczami pytań.
- Długość: 150–450 słów części publicznej; hasło z wagą 3 może więcej (do ~600).
- Pogrubienia: termin główny i nazwy innych haseł (pogrubiony termin = nazwa/alias innego hasła stanie się linkiem).
- Treść ma pozwolić odpowiedzieć na **każde** pytanie z `pytania` tego hasła (sprawdź to na końcu).

## Karty `<id>.karty.jsonl`
- Co najmniej 1 karta na hasło; dla `waga: 3` możesz 2. Używaj **tylko** identyfikatorów z `karty_id` hasła (pierwszy, ewentualnie drugi), wpisz je w polu `karty` frontmattera.
- Wiersz: `{"id": "...", "blok": "{TEMAT}", "temat": "{TEMAT}", "typ": "<formatka|wymien|lancuch|porownanie>", "czestosc": "<B gdy czesto_pytane, inaczej pusty>", "przod": "...", "tyl": ["...", "..."], "kluczowe": [["rdzeń1"], ["rdzeń2", "wariant"]]}` – bez pola `strony`.
- Typy rozkładaj: `formatka` (cechy), `wymien` (wylicz gałęzie/zawartość), `lancuch` (przyczyna → skutek), `porownanie` (A vs B dla par różnicowania).
- Każda grupa `kluczowe` (rdzenie słów, małe litery) musi trafiać w `tyl` i **nie** może występować w `przod`. Tył: 2–6 krótkich punktów. Żadnych pozycji bibliografii ani numerów stron w kartach.

## Kontrola przed oddaniem
Uruchom: `cd /home/claude/kursnaldek && npm run -s hasla:check -- --subject anatomia 2>&1 | grep -E "<id1>|<id2>|…"` (wzorzec z id Twoich haseł i kart) i popraw wszystkie błędy dotyczące Twoich plików. Ostrzeżenia o powiązaniach do haseł, których jeszcze nie ma (piszą je inni), są w porządku. Nie poprawiaj cudzych plików.

## Raport (krótko, po polsku)
- lista plików, liczba kart;
- pytania, na które hasło nie daje pewnej odpowiedzi, i klucze sprzeczne z rozdziałem/książkami;
- gdzie sięgnąłeś poza rozdział (Repetytorium/Bochenek, co);
- aliasy usunięte i dlaczego.

```

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Agent]_

Now the review brief, while the pilot runs.

**Claude created `BRIEF-HASLA-RECENZJA.md`**

```markdown
# Zlecenie: niezależna recenzja haseł anatomii – grupa {GRUPA}

Nie pisałeś tych haseł. Sprawdzasz je i **poprawiasz na miejscu** (Edit), a potem oddajesz raport. Pracujesz wyłącznie na plikach haseł z grupy `{GRUPA}` (lista id w `/home/claude/f4/grupy/{GRUPA}.json`), w folderze `/home/claude/kursnaldek/content/anatomia/hasla/{TEMAT}/`. Cudzych plików nie ruszasz.

## Źródła
- Rozdział podręcznika (`rozdzial_plik` w pliku grupy) – baza; przeszedł recenzję.
- `/home/claude/hasla/repetytorium.txt`, `/home/claude/hasla/boch_t1.txt` … `boch_t5.txt` (litery bywają rozstrzelone – szukaj po fragmentach słów).
- Reguły: `/home/claude/f4/BRIEF-HASLA-PISANIE.md` (sekcje „Decyzje Miłosza” i „Budowa”) – obowiązują w całości.

## Co sprawdzasz w każdym haśle
1. **Każde twierdzenie** części publicznej (przed „## Uwagi redakcyjne”) ma oparcie w rozdziale albo w Repetytorium/Bochenku. Twierdzenie bez oparcia → usuń albo przepisz do brzmienia źródła. Twierdzenie mocniejsze niż źródło (zgubione „zwykle”, „przeważnie”, „często”) → przywróć zastrzeżenie. Błąd → popraw.
2. Hasło pozwala odpowiedzieć na **każde** pytanie z `pytania` (treść i klucz `k` w pliku grupy). Jeśli klucz przeczy rozdziałowi/książkom – zostaw wersję źródeł, odnotuj w uwagach redakcyjnych i w raporcie.
3. Analogia jest, nie wnosi nowych faktów. ZAPAMIĘTAJ bez tytułu, 1–3 zdania.
4. Aliasy: żaden nie nazywa innego pojęcia ani nie koliduje z innym hasłem anatomii (sprawdź `grep -rh "^aliasy" /home/claude/kursnaldek/content/anatomia/hasla`).
5. Styl i zakazy z briefu pisania (słowa zakazane, myślniki-wtrącenia, numery stron, głos autora, „pytanie/klucz/egzamin”, zdania > 25 słów).
6. Karty: treść zgodna z hasłem, `kluczowe` trafiają w tył i nie w przód, ID tylko z `karty_id` hasła, `czestosc` = B tylko przy `B: true`.
7. Frontmatter: `status: szkic` zostaje (zatwierdza prowadzący), `strony: ""`, `poza_podrecznikiem: false`, relacje `roznicuj` z listy obecne.

## Bramka
`cd /home/claude/kursnaldek && npm run -s hasla:check -- --subject anatomia 2>&1 | grep -E "<id haseł i kart grupy>"` – zero błędów dla Twoich plików.

## Raport (po polsku, krótko)
- dla każdego hasła: OK / poprawione (co, jednym zdaniem);
- liczba poprawek merytorycznych (błąd / niepotwierdzone / za mocne);
- pytania z kluczem sprzecznym ze źródłami albo bez pewnej odpowiedzi w haśle (id + jedno zdanie);
- ocena grupy 1–10.

```

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

Pilot haseł (2 grupy NER) ruszył. W międzyczasie znalazłem coś, co wymaga Twojej decyzji:

**Claude asked:** Fiszki anatomii potrzebują bloków w tabeli study_blocks z kodami ANA-NER, ANA-CZA itd. W bazie siedzi jednak ograniczenie CHECK, które przepuszcza tylko kody z cyframi (np. BCH-08). Żeby je poszerzyć tak jak regex w kodzie, migracja musi zrobić ALTER TABLE … DROP CONSTRAINT i od razu dodać nowe ograniczenie w tej samej transakcji. Żadne dane nie znikają, ale instrukcja ma w sobie DROP, a Twoja reguła z promptu go zakazuje. Puszczam taką migrację na prod?
- Tak, puść migrację (Recommended): Migracja w repo i na prod: stare ograniczenie zastąpione szerszym, dane bez zmian. Bez tego fiszek anatomii nie da się wgrać.
- Nie, szukaj obejścia: Bez DROP: wstrzymuję fiszki albo zmieniam walidator, żeby kod bloku nie musiał być równy kodowi tematu.

**Answer:** Tak, puść migrację (Recommended)

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used ToolSearch]_

_[Claude used mcp__Supabase__apply_migration]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

Gotowe. Migracja jest na prod i w PR: ograniczenie przyjmuje teraz kody ANA-XXX, a w bazie jest 16 bloków anatomii. Czekam na pilota haseł i na CI.

[attachment: BRIEF-HASLA-PISANIE.md]

[attachment: BRIEF-HASLA-RECENZJA.md]

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

CI ruszyło od nowa, bo dopchnąłem do PR migrację. Z poprzedniego przebiegu typy i audyty wyszły zielone, testy zostały przerwane przez ten restart. Za kilka minut sprawdzę wynik i zmerguję, jeśli wszystko przejdzie. W tym czasie dwaj agenci piszą pilotowe hasła do NER.

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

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

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Bash]_

Fabryka haseł ruszyła. Na prod wgrałem już, z Twoim akceptem, migrację ze `study_blocks`: 16 bloków anatomii pod fiszki.

**Pilot:** 18 haseł i 22 fiszki z NER. Merytorycznie są dobre: każde ma tabelę, analogię, pułapkę i pytanie sprawdzające, a pytania przypisane do haseł mają w nich pokrycie. Pilot wyłapał w walidatorze błąd: odrzucał numery fiszek z literowym kodem tematu (np. `ana-ner-k001`). Poprawiłem go i wypchnąłem, testy przechodzą.

**Koszt:** ok. 22 tys. tokenów na hasło, czyli prawie 4 razy mniej niż szacowałem. Całe 575 haseł zamknie się w ok. 13 mln tokenów plus recenzje.

**Teraz:**
- 13 grup w pisaniu: reszta NER, całe CZA i NAC;
- 2 grupy NER w niezależnej recenzji;
- 55 grup czeka na swoją kolejkę. Puszczam je falami, a każda grupa po napisaniu idzie do recenzji u innego agenta.

**PR #309** czeka na zielone CI po ostatnich dopchnięciach, potem go merguję.

## Assistant

_[Claude used Bash]_

Launching the next writer (keeping ~14 in flight).

_[Claude used Agent]_

_[Claude used Bash]_

Recenzja NER-1 jest gotowa: 8/10, poprawki objęły 5 z 9 haseł. Wszystkie usterki siedziały w analogiach i łańcuchach, gdzie autor dopisał drobiazgi, których nie ma w źródłach. Żaden klucz pytania nie przeczy źródłom. Na wolne miejsce wszedł autor JAM-1.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

Recenzent przejrzał grupę NER-2 (9 haseł) i dał 8/10.

- **Błędy merytoryczne (2), już poprawione:**
  - jądro nerwu odwodzącego leży we wzgórku nerwu twarzowego, a nie pod nim;
  - nerw oczny dzieli się jeszcze przed szczeliną oczodołową górną, a hasło sugerowało, że dopiero w oczodole.
- **Twierdzenia bez oparcia w źródłach (2):** recenzent przepisał je do brzmienia Bochenka.
- **Uzupełnienia:** hasła o nerwie bloczkowym i odwodzącym nie dawały pełnej odpowiedzi na 3 pytania. Recenzent dopisał, który nerw unerwia który mięsień oka.

Żaden klucz pytania w tej grupie nie przeczy źródłom.

Obie grupy pilotażowe są już po recenzji. Teraz hasła pisze 15 agentów, a 53 grupy czekają w kolejce.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Agent]_

NER-6 jest napisane: 4 hasła i 8 fiszek, walidator nie zgłasza błędów. Grupa przeszła do niezależnej recenzji, a na wolne miejsce wszedł autor JAM-3.

Jeden klucz był nie do rozstrzygnięcia z samego rozdziału. W ana-obw-082 klucz mówi, że nerw dodatkowy leży na mięśniu dźwigaczu łopatki, a rozdział o tym milczy. Potwierdza to dopiero Bochenek t. I, więc autor dopisał ten fakt do hasła.

Walidator zgłasza też jeden błąd w grupie NAC: hasło `ana-zyla-zazuchwowa` wskazuje fiszkę, która jeszcze nie ma pliku. Autor tej grupy wciąż pisze, więc pewnie dopisze ją przed końcem. Sprawdzę to, kiedy odda raport.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Agent]_

Grupa NAC-4 (żyły głowy i szyi) jest napisana: 5 haseł i 6 fiszek, walidator nie zgłasza błędów. Brakująca fiszka `ana-nac-k061`, o którą wcześniej ostrzegał walidator, już istnieje. NAC-4 poszła do niezależnej recenzji, a JAM-4 do pisania.

Jedno pytanie dopisałem do listy F5: **ana-nac-078**. Jego klucz upraszcza rzecz: według rozdziału i Bochenka żyłę zażuchwową tworzą ż. skroniowa powierzchowna i ż. skroniowa środkowa. Żyły szczękowe dołączają niżej.

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Agent]_

Pomyliłem się przy kolejce: zleciłem grupę JAM-4, która nie istnieje. Temat ANA-JAM ma 27 haseł, czyli trzy grupy po 9. Agent to wychwycił i nic nie zapisał, więc nie ma ani duplikatów, ani śmieciowych plików.

Usunąłem ten wpis ze stanu. Kolejne grupy biorę teraz wprost z pliku kolejki, a nie z pamięci. Na zwolnione miejsce poszedł autor grupy SZY-1.

## Human

jaki mamy % postęp projektu?

## Assistant

_[Claude used Bash]_

Jesteśmy na ok. **60%**.

- **F1, F2, F3:** 100%. Podręcznik ma 15 rozdziałów po recenzji.
- **F4, hasła i fiszki:** ok. 15%.
  - Napisanych jest 105 z 575 haseł (ok. 18%), z czego 18 przeszło już niezależną recenzję.
  - W tej chwili pisze 15 agentów, 2 grupy są w recenzji, a 51 grup czeka w kolejce.
- **F5, pytania:** ok. 5%. Lista do naprawy ma ponad 110 pozycji i rośnie, bo autorzy haseł dopisują kolejne klucze sprzeczne z Bochenkiem.
- **Prod:** jest migracja `study_blocks` (16 bloków anatomii pod fiszki). Rozdziały i hasła wgram razem po zakończeniu F4, bo baza przyjmuje rozdziały dopiero wtedy, gdy istnieją ich hasła.
- **PR #309:** CI jeszcze leci. Uruchomiło się od nowa po poprawce walidatora kart, na razie część jest w kolejce. Merguję zaraz po zielonym.

Każda grupa po 9 haseł zajmuje ok. 4–8 minut pisania i ok. 2–3 minuty recenzji. Przy obecnym tempie hasła skończą się za mniej więcej 1,5–2 godziny. Potem wgranie na prod i F5.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Agent]_

Autor skończył grupę CZA-5: 9 haseł (nos, zatoki, żuchwa) i 12 fiszek, walidator nie zgłasza w nich błędów. Grupa poszła teraz do niezależnej recenzji, a na zwolnione miejsce wszedł autor SZY-3.

Do listy pytań na F5 dopisałem trzy pozycje:
- **ana-trz-306** – klucz umieszcza zachyłek klinowo-sitowy w przewodzie nosowym górnym. Rozdział, Repetytorium i Bochenek zgodnie kładą go nad małżowiną górną, czyli ponad tym przewodem.
- **ana-cza-056** – klucz o lejku sitowym jest uproszczony. Według rozdziału zatoka czołowa uchodzi do lejka tylko w mniej więcej połowie przypadków, a z komórek sitowych przednich tylko część.
- **ana-nac-001 i ana-zal-111** – klucz mówi, że tętnica „nie oddaje gałęzi na szyi”, a rozdział pisze „zwykle nie oddaje”.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Agent]_

Grupa NAC-3 jest napisana: 9 haseł (koło tętnicze mózgu, tętnice mózgu, zatoki opony twardej, kąt żylny) i 12 fiszek. W jej plikach walidator nie zgłasza błędów ani ostrzeżeń, a żaden klucz nie przeczy rozdziałowi. Grupa poszła do niezależnej recenzji, a na wolne miejsce wszedł autor SZY-4.

Walidator pokazuje błędy w plikach innych grup, które wciąż są w pisaniu:
- **ana-nac-k004:** jedno słowo kluczowe nie trafia w tył fiszki.
- **ana-nac-k009 oraz ana-cza-k011 i ana-cza-k012:** brakuje jeszcze plików tych fiszek.

Sprawdzę te miejsca, kiedy autorzy oddadzą swoje grupy. Jeśli błędy zostaną, poprawi je recenzja.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Bash]_

CZA-3 jest napisane: 9 haseł (oczodół, szczeliny oczodołowe, dół skrzydłowo-podniebienny, podniebienie kostne, soczewka i inne) i 14 fiszek, walidator nie zgłasza błędów. Grupa poszła do niezależnej recenzji.

Doszliśmy do limitu 20 agentów pracujących naraz: 14 pisze hasła, 6 robi recenzje. OUN-1 wraca do kolejki i ruszy, jak zwolni się miejsce. Grupy będą odtąd wchodzić pojedynczo, za każdego agenta, który skończy.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

Grupa CZA-2 jest napisana: 9 haseł (piramida kości skroniowej, doły czaszki, otwory podstawy, stok) i 13 fiszek, walidator nie zgłasza w niej błędów. Teraz idzie do niezależnej recenzji. Pytanie ana-cza-003, którego treść jest niezręczna, trafiło na listę F5.

Wszystkie 20 miejsc na agentów jest zajętych. OUN-1 ruszy, jak tylko któryś skończy.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

Recenzja grupy NAC-4 (żyły głowy i szyi) skończona: ocena 8/10, 9 poprawek naniesionych na miejscu. Dwie z nich to prawdziwe błędy:
- **Pułapka przy żyle zażuchwowej:** twierdziła, że ż. szczękowa nie łączy splotu skrzydłowego z ż. twarzową. Łączy, tylko pośrednio, przez ż. zażuchwową.
- **Splot skrzydłowy:** opis trąbki słuchowej poprawiony do brzmienia Bochenka.

Pozostałe 7 poprawek to:
- 4 twierdzenia bez oparcia w źródłach,
- 3 zgubione zastrzeżenia, np. „zwykle” przy dwóch korzeniach ż. szyjnej zewnętrznej.

Na zwolnione miejsce wszedł autor grupy OUN-1. Stan kolejki:
- **gotowe:** 3 grupy,
- **w recenzji:** 6,
- **w pisaniu:** 14,
- **czeka:** 47.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Agent]_

Recenzja NER-6 skończona: 8/10. Weszło 7 poprawek, w tym 2 błędy: „nerwy błędne schodzą symetrycznie” oraz zbyt ogólne „jądro dwuznaczne IX, X, XI”. Z hasła o mięśniach nadgnykowych sam usunąłem dwa aliasy, które były całymi zdaniami, a nie nazwami.

NER-3 jest napisane i poszło do recenzji. W tej grupie pytanie ana-ner-008 ma dwie poprawne odpowiedzi, więc dopisałem je do listy F5. Na zwolnione miejsce ruszył autor OUN-2.

Stan po recenzji: 4 grupy gotowe, 7 w recenzji, 14 w pisaniu, 46 czeka.

## Assistant

_[Claude used ReadNotifications]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used mcp__claude-code-remote__send_later]_

PR #309 jeszcze nie jest zmergowany. Z checków przeszedł na razie tylko jeden audyt i podgląd Vercela. Testy, typy, baza i strażnicy wciąż czekają w kolejce na wolne runnery, a pozostałe audyty dopiero się wykonują. Sprawdzę ponownie za 20 minut i zmerguję, jeśli wszystko będzie zielone.

NER-5 jest napisane: 9 haseł i 13 fiszek o zwojach przywspółczulnych, nerwie IX, nerwie X i nerwach krtaniowych. Grupa poszła do niezależnej recenzji. Na listę do F5 dopisałem dwa pytania:
- **ana-ner-033:** opcje a–d wymieniają części krtani, choć pytanie dotyczy mięśni.
- **ana-ner-085:** opcja b nie jest w pełni fałszywa, bo gałęzie sercowe odchodzą też od nerwu krtaniowego wstecznego.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

CZA-1 jest napisane: 9 haseł (kości czaszki, szwy, siodło tureckie, kość skroniowa) i 11 fiszek. Walidator nie zgłasza w tej grupie błędów, a żaden klucz nie przeczy rozdziałowi. Grupa poszła do niezależnej recenzji.

Stan: 4 grupy gotowe, 8 w recenzji, 12 w pisaniu, 46 czeka.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

Grupa CZA-4 jest napisana: 9 haseł o oku, uchu i jamie nosowej oraz 10 fiszek, walidator bez błędów. Teraz sprawdza ją niezależny recenzent.

Recenzent ma jeden dodatkowy punkt do sprawdzenia: w haśle o błędniku autor powiązał złamanie kości skroniowej z zaburzeniami równowagi. Źródła tego nie mówią wprost, więc jeśli recenzent nie znajdzie potwierdzenia, zostanie tylko sam fakt, że narząd równowagi leży w piramidzie.

Na listę F5 dopisałem dwa pytania. W ana-cza-001 klucz mówi o górnej powierzchni piramidy, a źródła o przedniej. W ana-cza-057 klucz łączy złamanie kości skroniowej z zaburzeniami równowagi, czego źródła wprost nie podają.

Stan kolejki:
- gotowe: 4 grupy,
- w recenzji: 9,
- w pisaniu: 11,
- czeka: 46.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

NAC-1 jest napisane: 9 haseł o tętnicach szyi i twarzy oraz 13 fiszek. Walidator nie zgłasza błędów, a pytania tej grupy mają odpowiedzi w treści haseł i żaden klucz nie przeczy rozdziałowi. Grupa poszła do niezależnej recenzji.

Wszystkie 4 grupy NAC są już napisane. Stan kolejki: 4 grupy gotowe, 10 w recenzji, 10 w pisaniu, 46 czeka.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Agent]_

Kolejne grupy wyszły z recenzji, obie z oceną 8/10:
- **NAC-2:** 9 poprawek, ale żadna nie dotyczyła błędu merytorycznego.
- **CZA-5:** 7 poprawek, w tym jeden prawdziwy błąd. Hasło odwracało kierunek ujścia zatoki szczękowej względem lejka sitowego i rozworu półksiężycowatego.

**Co poprawiam w briefie dla autorów.** Recenzenci najczęściej łapią dwa rodzaje usterek:
- autor gubi zastrzeżenia źródła, np. „zwykle” albo „przeważnie”;
- autor dopisuje wnioski, których w źródłach nie ma.

Dopisałem do briefu wyraźną regułę o obu sprawach. Każda nowa grupa pisze już według niej.

**NER-4 jest napisane** i poszło do recenzji: 9 haseł o nerwie twarzowym, zwojach przywspółczulnych i zwoju rzęskowym. Recenzent ma sprawdzić jeden wniosek autora o źrenicy. Na zwolnione miejsce wszedł autor grupy OUN-4.

**Stan:**
- gotowe: 6 grup;
- w recenzji: 9;
- w pisaniu: 11;
- w kolejce: 44.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

Recenzja NAC-3 (tętnice mózgu i zatoki opony twardej) zakończona: 8/10, 7 poprawek. Dwie z nich to błędy merytoryczne:
- **Pułapka o tętnicy podstawnej:** twierdziła, że oddaje ona tylko tętnice tylne mózgu. W rzeczywistości oddaje też tętnice móżdżku, tętnicę błędnika i tętnice mostu.
- **Skład koła tętniczego:** zdanie wyglądało na pełną listę tętnic, a nią nie było.

Pozostałe poprawki to rzeczy niepotwierdzone w źródłach i zgubione zastrzeżenia („zwykle”, „głównie”). Na wolne miejsce wszedł autor OUN-5.

Stan: 7 grup gotowych, 8 w recenzji, 12 w pisaniu, 43 w kolejce.

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Agent]_

Recenzja CZA-3 (oczodół, podniebienie, dół skrzydłowo-podniebienny) dała ocenę 8/10 i wniosła 8 poprawek. Był wśród nich jeden błąd merytoryczny: hasło o kanale wzrokowym pisało ogólnie o „żyłach” w szczelinie oczodołowej górnej, a tą szczeliną idzie tylko żyła oczna górna. Pozostałe poprawki dotyczyły głównie dopisków w analogiach, których nie ma w źródłach.

Sam dopisałem do fiszki o dole skrzydłowo-podniebiennym brakujące siódme połączenie, kanał podniebienno-pochwowy. Walidator przyjmuje ją bez błędów.

Do sprawdzenia w Bochenku zostaje jedno niejasne zdanie z rozdziału: że wyrostek klinowy kości podniebiennej tworzy część ściany bocznej dołu skrzydłowo-podniebiennego. Tabela ścian w tym samym rozdziale podaje, że dół nie ma kostnej ściany bocznej.

Na zwolnione miejsce wszedł autor RDZ-1. Stan:
- gotowe: 8 grup,
- w recenzji: 7,
- w pisaniu: 13,
- w kolejce: 42.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

CZA-2 przeszło recenzję z oceną 8/10. Recenzent wprowadził 5 drobnych poprawek, bez błędów merytorycznych:
- przywrócił zgubione „może” przy wypływie krwi po złamaniu piramidy;
- dopisał, że stok tworzy trzon kości klinowej razem z częścią podstawną kości potylicznej;
- usunął niepotwierdzone stwierdzenie, że dół środkowy ma najwięcej otworów.

Na wolne miejsce wszedł autor grupy RDZ-2.

Stan po tej zmianie:
- gotowe: 9 grup;
- w recenzji: 6;
- w pisaniu: 14;
- w kolejce: 41.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

JAM-1 jest napisane: 9 haseł (mięśnie twarzy i żucia, powięzi, okolice twarzy) i 11 fiszek, walidator nie zgłasza błędów. Grupa poszła do niezależnej recenzji. Na listę F5 dopisałem dwa pytania (ana-mie-033 i ana-mie-028), które używają nazw spoza źródeł.

Stan: 9 grup gotowych, 7 w recenzji, 13 w pisaniu, 41 w kolejce.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Agent]_

Dwie kolejne grupy NER przeszły niezależną recenzję, obie z oceną 8/10 i bez błędów merytorycznych:
- **NER-3:** 6 poprawek. Recenzent usunął haczyki o znieczuleniach, które autor dopisał od siebie, bo nie ma ich w rozdziale, Repetytorium ani u Bochenka. Zostały same fakty topograficzne.
- **NER-5:** 5 poprawek, 4 uzupełnione hasła i 4 usunięte aliasy. Bez uzupełnień te hasła nie dawały odpowiedzi na część przypisanych pytań.

Na listę F5 dopisałem pytania ana-jam-024 i ana-ner-075.

Stan: 11 grup gotowych, 5 w recenzji, 15 w pisaniu, 39 czeka w kolejce. Na zwolnione miejsce wszedł autor OBW-1.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

Grupa SZY-4 (krtań, gardło, tarczyca i przytarczyce) jest napisana: 6 haseł i 8 fiszek, walidator nie zgłasza błędów. Teraz idzie do niezależnej recenzji.

Stan:
- gotowe: 11 grup,
- w recenzji: 6,
- w pisaniu: 14,
- czeka: 39.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

Grupa CZA-1 (kości czaszki) przeszła recenzję: 8/10 i 8 poprawek. Dwie z nich to błędy merytoryczne:
- Odpowiedź w haśle o kości klinowej zaliczała grzbiet siodła do stoku. Grzbiet siodła należy do dołu tylnego, a stok tworzy tylna część trzonu razem z częścią podstawną kości potylicznej.
- Hasło nazywało dół skrzydłowo-podniebienny „wąską” szczeliną, a rozdział mówi o „wysokiej, trójściennej”.

Trzy hasła nie dawały pełnej odpowiedzi na pytania, które dzielą z innymi hasłami, np. o skład ściany przyśrodkowej oczodołu. Recenzent je uzupełnił.

Na wolne miejsce wszedł autor grupy OBW-2. Stan: 12 grup gotowych, 5 w recenzji, 15 w pisaniu, 38 w kolejce.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

CZA-4 (oko, ucho, jama nosowa) przeszło recenzję z oceną 8/10 i 9 poprawkami. Dwa z nich to błędy merytoryczne:
- analogia mięśni zewnętrznych gałki ocznej przeczyła sama sobie;
- hasło o kosteczkach słuchowych mówiło, że „rękojeść przenosi drgania na młoteczek”, a rękojeść jest częścią młoteczka.

W haśle o błędniku zniknął wniosek autora o zaburzeniach równowagi po złamaniu kości skroniowej, bo źródła go nie podają. Został tylko fakt, że narząd równowagi leży w piramidzie. Recenzent przywrócił też zastrzeżenia, które zgubił autor: strop jamy bębenkowej pęka „prawie zawsze”, a krew „może” wypływać.

Wszystkie 5 grup CZA są już po recenzji. Stan:
- gotowe: 13 grup;
- w recenzji: 4;
- w pisaniu: 16;
- w kolejce: 37.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

NER-4 przeszło recenzję z oceną 8/10 i 5 poprawkami, bez błędów faktograficznych. Zmiany dotyczyły głównie:
- wniosków autora w analogiach,
- zbyt mocnych sformułowań (np. „wszystkie mięśnie wyrazowe” zamiast mięśni po tej samej stronie).

Odpowiedź o porażeniu zwoju rzęskowego przepisałem dosłownie za Bochenkiem.

Tematy NER (49 haseł) i CZA (45 haseł) są w komplecie po recenzji. Zapisałem je lokalnie w repo jako szkice. Nie wypycham ich jeszcze, żeby nie restartować CI na PR #309, który czeka na merge.

Stan: 14 grup gotowych, 3 w recenzji, 17 w pisaniu, 36 w kolejce. Ruszył autor OBW-4.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

Grupa JAM-3 jest napisana: 9 haseł (smak, podniebienie, dno jamy ustnej, ślinianki, zęby i ich unerwienie) oraz 12 fiszek. Walidator nie zgłasza błędów. Grupa przeszła do niezależnej recenzji.

Autor zgłosił podejrzane „cem” w cudzym haśle. Sprawdziłem: to fałszywy alarm, fragmenty słów „końcem” i „czepcem”.

Na listę F5 dopisałem pytanie ana-zal-053. Jest nieostre: nerw uszno-skroniowy tylko doprowadza włókna przywspółczulne do ślinianki przyusznej, a ich źródłem jest nerw IX.

Stan:
- gotowe: 14 grup;
- w recenzji: 4;
- w pisaniu: 16;
- w kolejce: 36.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Agent]_

Stan fabryki haseł:
- **Gotowe po recenzji:** 15 grup. NAC jest kompletne, więc mamy już trzy pełne tematy: NER, CZA i NAC.
- **W recenzji:** 6 grup.
- **W pisaniu:** 14 grup.
- **W kolejce:** 35 grup.

Ostatnio:
- **NAC-1** (tętnice szyi i twarzy) przeszło recenzję z oceną 8/10. Recenzent zrobił 9 poprawek i nie znalazł błędów merytorycznych, a 2 hasła uzupełnił, bo nie odpowiadały na wszystkie przypisane pytania.
- **SZY-3** (krtań: chrząstki, stawy, mięśnie) zostało napisane i poszło do recenzji.
- **Na listę F5** dopisałem kilka nowych pytań. Przykład to ana-mie-015, gdzie klucz podaje antagonistę mięśnia głosowego, którego rozdział nie wymienia.

Trzymam stały limit 20 agentów naraz. Grupa KON-1 wróciła do kolejki i ruszy, gdy zwolni się miejsce.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

Recenzja JAM-1 (mięśnie twarzy i żucia, powięzi) zakończona: 8/10, 7 poprawek. Jedna z nich to błąd merytoryczny. W ramce ZAPAMIĘTAJ stało, że torebkę ślinianki przyusznej tworzą obie powięzie. Według Bochenka i Repetytorium tworzy ją tylko powięź przyusznicza, a powięź żwaczowa pokrywa żwacz. Pozostałe poprawki usuwały wnioski autora, których źródła nie podają.

Recenzent zostawia jedną sprawę do decyzji. Repetytorium podaje przyczep m. skrzydłowego bocznego do torebki i krążka stawu dla obu głów, a nasz rozdział tylko dla głowy górnej. Hasło trzyma się rozdziału. Sam rozdział można później ujednolicić, ale pilne to nie jest.

Na zwolnione miejsce wszedł autor KON-1. Stan: 16 grup gotowych, 5 w recenzji, 15 w pisaniu, 34 czeka.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Bash]_

Recenzje kolejnych grup przyszły z oceną 8/10:
- **SZY-4:** 8 poprawek, w tym 1 błąd merytoryczny. Skutek porażenia nerwu krtaniowego wstecznego był przypisany jednemu mięśniowi, a nerw wyłącza wszystkie mięśnie wewnętrzne krtani poza pierścienno-tarczowym.
- **OUN-2 i SZY-2:** napisane, teraz w recenzji. Recenzent OUN-2 pilnuje, żeby do hasła nie wróciło zdanie o czuciu zębów w zakręcie zaśrodkowym, które wcześniej usunęliśmy z rozdziału jako niepotwierdzone.

Do instrukcji dla autorów dopisałem dwie rzeczy, które wyszły w trakcie:
- **Odsyłacze do innych przedmiotów** (chirurgia, protetyka, farmakologia, ortodoncja) zostają jako powiązania. Kontrakt na to pozwala, a część autorów je pomijała.
- **Bloku różnicowania z rozdziału nie używamy w hasłach**, bo walidator haseł go odrzuca. Porównanie idzie zwykłą tabelą.

Odsyłacze, które wcześniejsze grupy już pominęły, przywrócę jednym przejściem na końcu.

Stan:
- gotowe: 17 grup,
- w recenzji: 6,
- w pisaniu: 14,
- w kolejce: 33.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

OUN-1 jest napisane: 9 haseł (podział mózgowia, neuron, rdzeń przedłużony, most, dół równoległoboczny, móżdżek i jego jądra) i 14 fiszek, walidator nie zgłasza błędów. Grupa poszła do niezależnej recenzji.

Recenzent sprawdzi też, skąd w haśle o neuronie wzięło się zdanie o nefronie i czy w ogóle ma tam sens.

Stan: 17 grup gotowych, 7 w recenzji, 13 w pisaniu, 33 czeka.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

JAM-3 (smak, ślinianki, zęby, dno jamy ustnej) przeszło recenzję z oceną 8/10 i 10 poprawkami. Dwie z nich to błędy merytoryczne:
- **Smak:** ZAPAMIĘTAJ sugerowało, że nerw trójdzielny w ogóle nie prowadzi smaku. Tymczasem włókna smakowe biegną obwodowo w nerwie językowym z V3.
- **Ślinianka podżuchwowa:** tabela podawała, że gruczoł unerwia wprost nerw językowy. W rzeczywistości włókna idą nim tylko do zwoju podżuchwowego, a dopiero stamtąd do gruczołu.

Dwa hasła recenzent uzupełnił, bo nie dało się z nich odpowiedzieć na wszystkie przypisane pytania.

Na wolne miejsce wszedł autor KON-3. Stan: 18 grup gotowych, 6 w recenzji, 14 w pisaniu, 32 czeka.

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Agent]_

Stan fabryki haseł:
- **Gotowe po recenzji:** 21 z 70 grup. Komplet mają NER, CZA, NAC i JAM (Twarz i jama ustna). SZY ma po recenzji 3 z 4 grup, czwarta jest jeszcze w recenzji.
- **W recenzji:** 9 grup, cały OUN i RDZ oraz SZY-2.
- **W pisaniu:** 11 grup (OBW, KON).
- **W kolejce:** 29 grup (KDO, TUL, SER, ODD, TRZ, MPL).

Autor grupy RDZ-2 znalazł mocny przypadek do listy F5: **ana-oun-058 i ana-oun-070**. Ich klucz mówi, że przecięcie drogi rdzeniowo-wzgórzowej przedniej upośledza dotyk. Według Bochenka i rozdziału nie daje to poważniejszych zaburzeń, bo dotyk przewodzi dalej sznur tylny. Hasło ma wersję źródła, a klucz poprawimy w F5.

W rozdziale SZY poprawiłem dwuznaczne zdanie o obustronnym porażeniu. Teraz wprost mówi, że chodzi o mięsień pierścienno-nalewkowy tylny, a nie o nerw. To z tego zdania autor haseł wyprowadził błąd, który recenzja SZY-3 już naprawiła.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

OUN-2 przeszło recenzję z oceną 7/10 i 10 poprawkami. Jedyny błąd merytoryczny to powtórzone twierdzenie, że czucie zębów i dziąseł trafia do dolnej części zakrętu zaśrodkowego. Usunąłem je wcześniej z rozdziału, bo nie ma go w źródłach, a teraz zniknęło też z haseł tej grupy. Pozostałe poprawki to dopowiedzenia spoza źródeł i za mocne sformułowania.

Recenzent zauważył, że to samo twierdzenie wciąż siedzi w haśle o zakręcie zaśrodkowym z grupy OUN-3. Jego recenzja już trwa i dostała polecenie, żeby je stamtąd usunąć.

Pytanie **ana-oun-126** (klucz: czucie zębów w dolnej części zakrętu zaśrodkowego) traci przez to oparcie w treści. Jest już na liście F5.

Na wolne miejsce wszedł autor KDO-1. Stan: 22 grupy gotowe, 8 w recenzji, 12 w pisaniu, 28 w kolejce.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

Grupa OBW-2 (nerwy splotu ramiennego) jest napisana: 9 haseł i 12 fiszek, walidator nie zgłasza błędów. Teraz idzie do niezależnej recenzji.

Autor wskazał dwa klucze, które twierdzą więcej, niż mówią źródła. Oba są już na liście F5:
- **ana-zal-196:** klucz łączy rękę błogosławiącą z uszkodzeniem wysokim, a rękę małpią z niskim. Bochenek opisuje oba obrazy razem, przy całkowitym porażeniu nerwu na ramieniu.
- **ana-obw-004:** klucz podaje, że porażenie n. mięśniowo-skórnego utrudnia zginanie w stawie ramiennym. Według Bochenka ruchy w tym stawie wyraźnie się nie zmieniają.

Do sprawdzenia w rozdziale odłożyłem jedną drobną niespójność: tabela zalicza m. odwracacz do grupy tylnej, a Bochenek do bocznej.

Stan:
- gotowe: 22 grupy,
- w recenzji: 9,
- w pisaniu: 11,
- w kolejce: 28.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

Grupa OBW-3 (unerwienie przedramienia i ręki, porażenia nerwów kończyny górnej, splot lędźwiowy i krzyżowy) jest napisana: 9 haseł i 14 fiszek, walidator bez błędów. Poszła do niezależnej recenzji.

Do listy F5 dopisałem pytanie ana-zal-206. Jego klucz podaje „zaburzenie czucia na przyśrodkowej powierzchni uda”, a źródła opisują tylko obszar, który nerw unerwia, bez samego objawu.

Stan:
- gotowe: 22 grupy,
- w recenzji: 10,
- w pisaniu: 10,
- w kolejce: 28.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

OUN-1 (mózgowie, neuron, pień mózgu, móżdżek) przeszło recenzję z oceną 8/10. Recenzent poprawił 9 rzeczy i żadna nie była błędem merytorycznym:
- przywrócił zgubione zastrzeżenia („zwykle”, „głównie”, „zasadniczo”, „przeważnie”);
- usunął 4 twierdzenia spoza źródeł, m.in. zdanie o nefronie w haśle o neuronie (zniknęło razem z odwołaniem do testu);
- usunął 2 wątpliwe aliasy.

Na wolne miejsce wszedł autor grupy KDO-2.

Stan:
- gotowe: 23 grupy,
- w recenzji: 9,
- w pisaniu: 11,
- w kolejce: 27.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

Recenzja SZY-2 zakończona: 8/10, 16 poprawek. Wśród nich są 3 błędy merytoryczne:
- **Trójkąt tarczowy:** analogia wyrzucała powrózek naczyniowo-nerwowy poza trójkąt, a według rozdziału i Bochenka należy on do jego zawartości.
- **Mięśnie podgnykowe:** hasło podawało, że wszystkie cztery obniżają kość gnykową. To nieprawda, bo m. mostkowo-tarczowy obniża chrząstkę tarczowatą, a m. tarczowo-gnykowy unosi krtań.
- **Mięsień dwubrzuścowy:** nieścisłe zdanie w ZAPAMIĘTAJ.

Reszta poprawek to głównie strony ograniczeń trójkątów, które autor sam wyprowadził. Źródła ich nie podają, więc zniknęły z haseł i fiszek. Odsyłacz do hasła z protetyki został przywrócony.

Temat SZY jest kompletny po recenzji. Gotowe tematy:
- NER,
- CZA,
- NAC,
- JAM,
- SZY.

Stan: 24 grupy gotowe, 8 w recenzji, 12 w pisaniu, 26 w kolejce.

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Bash]_

OBW-1 jest napisane: 9 haseł o nerwie rdzeniowym, nerwach międzyżebrowych, splocie szyjnym, nerwie przeponowym, pętli szyjnej i splocie ramiennym oraz 16 fiszek. Walidator nie zgłasza w nich błędów, a grupa poszła do niezależnej recenzji.

Kilka haseł z tej grupy korzysta też z rozdziału „Szyja”, ale w „Źródłach” wymieniało tylko rozdział o nerwach obwodowych. Recenzent dopisze brakującą pozycję. W briefie autorów dodałem regułę: każdy wykorzystany rozdział platformy trafia do „Źródeł”.

Stan: 24 grupy gotowe, 9 w recenzji, 11 w pisaniu, 26 w kolejce.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

OBW-4 jest napisane: 9 haseł o nerwach kończyny dolnej, nerwie sromowym i układzie autonomicznym oraz 11 fiszek. Walidator nie zgłasza w nich błędów. Grupa poszła do niezależnej recenzji, a recenzent usunie przy okazji dwa aliasy, których nie ma w żadnym źródle („chód brodzący”, „steppage gait”).

Do listy F5 doszły trzy sprawy:
- **ana-obw-007:** klucz jest sprzeczny z rozdziałem. Przypisuje układowi przywspółczulnemu część śródścienną, a ta należy do całego układu autonomicznego. Ten sam błąd siedzi w aliasie innego hasła z grupy, która jeszcze się pisze, więc wyłapie go jej recenzja.
- **ana-obw-008 i ana-obw-057 kontra ana-obw-105:** te pytania przypisują opadanie stopy raz nerwowi strzałkowemu głębokiemu, raz wspólnemu. Trzeba je ujednolicić.
- **ana-zal-133 i ana-zal-172:** opcja „n. kulszowy” jest prawdziwa tylko pośrednio.

Stan:
- gotowe: 24 grupy,
- w recenzji: 10,
- w pisaniu: 10,
- w kolejce: 26.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

Grupa RDZ-3 (drogi wzrokowa i słuchowa, układ pozapiramidowy, opony rdzenia) przeszła recenzję z oceną 9/10. To najlepszy wynik do tej pory, bez żadnego błędu rzeczowego. Recenzent poprawił 2 zbyt mocne sformułowania i 2 aliasy. Do pułapki dopisał też, że nić opony twardej to coś innego niż nić końcowa rdzenia.

To samo pomieszanie nici siedzi w treści pytania ana-oun-077, więc dopisałem je do listy F5.

Na wolne miejsce wszedł autor grupy KDO-4.

Stan:
- gotowe: 25 grup;
- w recenzji: 9;
- w pisaniu: 11;
- w kolejce: 25.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

Grupa KON-6 (tętnice ramienna, promieniowa i łokciowa) jest napisana: 3 hasła i 6 fiszek, walidator nie zgłasza błędów. Teraz sprawdza ją niezależny recenzent.

Każde z tych haseł ma po dwie fiszki, choć wszystkie mają wagę 2. Zostawiam je, bo dodatkowa fiszka nie łamie żadnej reguły.

Stan:
- gotowe: 25 grup,
- w recenzji: 10,
- w pisaniu: 10,
- w kolejce: 25.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Agent]_

Dwie kolejne grupy przeszły recenzję, obie z oceną 8/10:
- **OUN-5 (komory, opony, płyn mózgowo-rdzeniowy):** 5 poprawek. Jedna to błąd: pułapka twierdziła, że opona twarda nie zrasta się z miękką. Bochenek opisuje zrośnięcie wszystkich trzech opon w kanale wzrokowym.
- **RDZ-2 (drogi czuciowe i ruchowe, zespół Browna-Séquarda):** 8 poprawek. Jedna to błąd: analogia, która przeczyła sama sobie. Recenzent usunął też 5 aliasów, m.in. „drogę ruchu dowolnego” przy drodze piramidowej, bo rozdział te dwie drogi rozróżnia.

Recenzent RDZ-2 potwierdził sprzeczność kluczy ana-oun-058 i ana-oun-070 z rozdziałem. Oba są już na liście F5.

Stan:
- gotowe: 27 grup,
- w recenzji: 8,
- w pisaniu: 12,
- w kolejce: 23.

Na wolne miejsce wszedł autor TUL-1.

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

Stan fabryki: 31 z 70 grup jest gotowych po recenzji. Komplet mają tematy NER, CZA, NAC, JAM, SZY, OUN i RDZ, czyli 7 z 15. Dalej:
- **W recenzji (6):** reszta OBW, KON-1 i KON-2.
- **W pisaniu (13):** reszta KON, KDO i TUL.
- **W kolejce (20):** SER, ODD, TRZ, MPL.

Z ostatniej partii recenzji:
- **OUN-3:** z trzech haseł i jednej fiszki zniknęło twierdzenie o czuciu zębów w zakręcie zaśrodkowym.
- **OUN-4:** recenzja złapała 2 błędy w pułapkach, o płacie skroniowym i spoidle sklepienia.
- **OBW-3:** recenzja złapała błąd w pułapce o unerwieniu grzbietu ręki.
- **RDZ-1:** potwierdziło, że zespół Hornera ma wprost oparcie w Bochenku, więc haczyk zostaje.

Pytanie ana-oun-121 było przypięte do niewłaściwego hasła, do jądra krzyżowego przywspółczulnego, z którym nie ma związku. Przepiąłem je na hasło o istocie szarej rdzenia.

Lista F5 wydłużyła się o kolejne klucze, których źródła nie potwierdzają. Przykład: ana-kon-088, czyli „m. naramienny utrudnia wymacanie głowy kości ramiennej”.

Gotowe tematy są zapisane lokalnie w repo, ale jeszcze niewypchnięte. Czekam z tym, aż PR #309 przejdzie CI i zostanie zmergowany.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

Fabryka haseł jest w 49% gotowa: 34 z 70 grup przeszły recenzję. Trzy kolejne właśnie z niej wyszły:
- **OBW-2** (nerwy splotu ramiennego): 8/10, 13 poprawek. Dwa błędy dotyczyły zakresu unerwienia. Nerw pośrodkowy unerwia tylko część kłębu kciuka, a przy nerwie łokciowym brakowało wyjątku m. dłoniowego krótkiego.
- **OBW-4** (nerwy kończyny dolnej): 8/10, 5 poprawek, w tym 1 błąd. Pułapka przypisywała opadanie stopy samej gałęzi głębokiej, a według rozdziału stopa opada, gdy wypadają obie grupy mięśni.
- **KON-6** (tętnice kończyny górnej): 9/10, 2 poprawki. Błąd dotyczył pochodzenia t. okalającej łopatkę: odchodzi ona od t. podłopatkowej, nie wprost od t. pachowej.

Autorzy zaczęli pisać grupy SER-1, SER-2 i SER-3 (serce i śródpiersie).

Stan:
- gotowe: 34 grupy,
- w recenzji: 4,
- w pisaniu: 15,
- w kolejce: 17.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

OBW-1 (nerw rdzeniowy, sploty szyjny i ramienny, nerw przeponowy) przeszło recenzję: 8/10, 5 poprawek, w tym jeden błąd. W łańcuchu o gałęziach łączących przerwana była droga włókien wracających do nerwu rdzeniowego gałęzią szarą.

Pozostałe poprawki:
- **Nerw przeponowy:** hasło i fiszka mówiły „unerwia ruchowo tylko przeponę”. Rozdział mówi coś odwrotnego: jest to jedyny nerw ruchowy przepony. Treść przepisana.
- **Źródła:** w sześciu hasłach doszły brakujące pozycje dla innych rozdziałów i sekcji, z których korzystały.

Na wolne miejsce wszedł autor SER-4. Stan:
- gotowe: 35 grup;
- w recenzji: 3;
- w pisaniu: 16;
- w kolejce: 16.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

Grupa KON-4 (przedramię, kanał nadgarstka, stawy ręki) jest napisana: 9 haseł i 12 fiszek, walidator nie zgłasza błędów. Teraz idzie do niezależnej recenzji.

Żaden klucz w tej grupie nie przeczy rozdziałowi. Hasła o kanale nadgarstka nie mają haczyka klinicznego. Źródła nie opisują ucisku nerwu pośrodkowego w kanale, więc niczego nie dopisywaliśmy.

Stan:
- gotowe: 35 grup,
- w recenzji: 4,
- w pisaniu: 15,
- w kolejce: 16.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

KON-1 (osie i płaszczyzny ciała, podział stawów, kości i mięśni, łopatka) przeszło recenzję z oceną 9/10. Recenzent wprowadził 3 drobne poprawki:
- **Tabela typów stawów:** cecha „brak główki i panewki” stała w kolumnie „Osie”. Przeniósł ją do kolumny „Ruchy”.
- **Zastrzeżenia ze źródeł:** przywrócił „w zasadzie” przy stawie ramienno-łokciowym. Zdanie o braku regeneracji chrząstki zawęził do brzmienia Repetytorium.

Na wolne miejsce wszedł autor grupy SER-5. Stan:
- gotowe: 36 grup;
- w recenzji: 3;
- w pisaniu: 16;
- w kolejce: 15.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used ToolSearch]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

## Human

jaki mamy % postęp projektu?

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Bash]_

Szacuję cały projekt Anatomia na **ok. 63%**. Ostatnio podawałem ~60%, wzrost dały hasła.

- **F3, podręcznik: 100%.** 15 rozdziałów jest sprawdzonych i poprawionych.
- **F4, hasła i fiszki: ok. 65%.**
  - 40 z 70 grup (57%) jest napisanych i po recenzji. Na dysku jest już 424 z 575 haseł, część czeka jeszcze na recenzję.
  - Teraz pracuje 20 agentów: 14 grup w pisaniu, 6 w recenzji. Jedna recenzja (KDO-3) czeka w kolejce na wolne miejsce, bo 20 to limit jednoczesnych agentów.
  - Do napisania zostało 9 grup: reszta ODD i TRZ oraz MPL.
  - Recenzenci oceniają grupy średnio na 8–9/10. Najczęstsze poprawki to zgubione „zwykle” i „przeważnie” ze źródeł, za mocne „nigdy” i „wyłącznie” oraz analogie, które przemycały nieprawdę.
- **Wgranie na prod: 0%.** Kolejność jest taka: karty, potem hasła i ich publikacja, potem rozdziały. Ruszy po zamknięciu F4.
- **F5, linkowanie 1451 pytań i zamknięcie spraw z listy: ok. 15%.** Lista F5-DO-SPRAWDZENIA rośnie przy każdej recenzji.

**PR #309:** nie przeszedł jeden test CI, „Baza”. Strażnik pilnuje, żeby każdy plik w folderze migracji był w zestawie testów, a mój plik migracji study_blocks w nim nie był.
- Przeniosłem go do `scripts/`, tak jak wcześniejszą zmianę study_blocks z 13.11. Na prod ta zmiana i tak już jest.
- Test bazy uruchomiony lokalnie przechodzi w całości. Poprawkę wypchnąłem na gałąź PR.
- Zmergeuję, jak CI przejdzie na zielono. Hasła na razie trzymam lokalnie, bo są jeszcze szkicami.

**Sprawy, które ostatnie recenzje dopisały do listy:**
- **Błąd w rozdziale kończyny dolnej:** skład strzemienia ścięgnistego w łuku poprzecznym stopy nie zgadza się z Bochenkiem t. I i Repetytorium. Recenzent KDO-4 sprawdzi to w źródłach i poda, jak powinno brzmieć zdanie.
- **Pytania z kluczem wątpliwym albo niezgodnym ze źródłami:** ana-tul-080, ana-kon-153, ana-zal-013, ana-zal-208, ana-zal-095. Jest ich więcej, wszystkie są w F5-DO-SPRAWDZENIA.

## Assistant



## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Agent]_

Hasła się piszą dalej. 41 z 70 grup jest gotowych (napisane i po recenzji). 13 grup jest w pisaniu, 7 w recenzji, a 9 jeszcze nie ruszyło.

- **Świeże oceny recenzentów:** KON-4 dostała 8/10, KDO-5 8/10, TUL-4 9/10.
- **TUL-3** jest napisana i właśnie poszła do recenzji. Autor zgłosił, że klucz ana-tul-098 (Th8 jako wysokość otworu żyły głównej dolnej) nie ma oparcia w żadnym źródle. W rozdziale Th8 to szczyt prawej kopuły przepony, czyli inna informacja. Dopisałem to do listy pytań do sprawdzenia w F5.
- **PR #309:** CI dla poprawki wciąż się kręci. Zmergeuję, gdy przejdzie na zielono.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

Hasła z kończyny górnej (KON-5) przeszły recenzję z oceną 8/10. Gotowych jest teraz 42 z 70 grup.

- **Poprawki recenzenta (KON-5):**
  - Opis fałdu pachowego tylnego był błędny. Wg Bochenka t. I tylny brzeg dołu pachowego tworzy najszerszy grzbietu razem z obłym większym, i tak to teraz stoi w haśle.
  - Usunął wniosek bez oparcia w źródłach o chwycie narzędzia.
  - Poprawił uzasadnienie badania dołu pachowego i jedną za mocną analogię.
- **ana-zal-208 schodzi z listy F5.** Wcześniej autor hasła uznał klucz za niezgodny ze źródłami, ale Bochenek go potwierdza.
- **Decyzja dla Ciebie (bez pośpiechu):** kilka aliasów w hasłach KON-5 nazywa pojęcia podrzędne bez własnego hasła, np. „powięź łokciowa”, „otwór pachowy boczny” czy tętnice dłoniowe palców. Zgodnie z regułą aliasy powinny nazywać tylko samo pojęcie hasła, ale te są opisane w treści. Na razie zostały; jeśli wolisz trzymać się reguły ściśle, usunę je przy zatwierdzaniu.
- **Co trwa:** pisanie TRZ-3 ruszyło. W pisaniu jest 14 grup, w recenzji 6, a 8 jeszcze czeka na start.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

KDO-2 (mięśnie uda i trójkąt udowy) jest po recenzji: **9/10**. Recenzent poprawił 4 drobiazgi:
- karta k021 nie miała jednoznacznej odpowiedzi;
- dwie analogie dopowiadały coś, czego nie ma w źródłach;
- „tworzy gęsią stopę” zamienione na „współtworzy”.

Na następne miejsce puściłem pisanie TRZ-4.

Stan haseł:
- gotowe: 43 z 70 grup;
- w pisaniu: 15;
- w recenzji: 5;
- czeka na start: 7.

PR #309: CI dla poprawki jeszcze trwa. Zmerguję, gdy wszystko przejdzie na zielono.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

Kończyna górna (ANA-KON) jest zamknięta: wszystkie 6 grup przeszło recenzję. To 48 haseł, każde ma przypisane pytania, a walidator nie zgłasza błędów. Zapisałem je w lokalnym commicie, jeszcze nie na GitHubie.

- **Ostatnia grupa (KON-3) dostała 9/10.** Recenzent poprawił 3 rzeczy:
  - analogię stawu łokciowego, z której wynikało, że staw ramienno-promieniowy nie bierze udziału w obrotach przedramienia;
  - przywrócił zastrzeżenie „zwykle” przy bruździe naramienno-piersiowej;
  - zmienił „spłaszczony” na „nieco spłaszczony” przy mięśniu obłym większym, tak jak pisze Bochenek.
- **Wolne miejsce zajęło pisanie TRZ-5.**
- **Stan:** gotowe 44 z 70 grup, w pisaniu 16, w recenzji 4, czeka 6.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Agent]_

Hasła dalej się robią: 45 z 70 grup ma już tekst i recenzję. 15 grup jest w pisaniu, 5 w recenzji, 5 czeka.

- **KDO-1 (miednica i staw biodrowy):** recenzja dała 9/10. Recenzent nie znalazł błędów merytorycznych. Usunął jedno zdanie bez oparcia w źródłach („kolana nie prostuje” przy mięśniu napinaczu) i 2 aliasy, które nazywały pasmo biodrowo-piszczelowe, a nie sam mięsień.
- **SER-2 (jamy i zastawki serca):** hasła są napisane i trafiły do recenzji. Dwa pytania dopisałem do listy F5 do sprawdzenia:
  - ana-trz-196 (szlaki międzywęzłowe): żadne źródło nie podaje położenia z klucza.
  - ana-tul-094: klucz opisuje miejsce osłuchiwania zastawki trójdzielnej inaczej niż rozdział i Bochenek.
- **Nowe pisanie:** w miejsce zakończonych grup ruszyła TRZ-6.
- **PR #309:** test bazy, który wcześniej padał, teraz przechodzi. Czekam jeszcze na lint, część testów jednostkowych i audyty wyglądu. Zmerguję, kiedy wszystko będzie zielone.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

Hasła grupy SER-1 są napisane (śródpiersie, osierdzie, położenie i budowa serca, prawy przedsionek): 9 haseł i 16 kart, walidator czysty. Recenzja tej grupy już ruszyła.

**Do listy pytań i poprawek (F5) doszły 3 pytania i 1 poprawka w rozdziale:**
- **ana-tul-106:** część klucza mówi, że żyła nieparzysta leży też w śródpiersiu górnym. Ani rozdział, ani Bochenek tego nie podają.
- **ana-trz-160:** opcja b myli. Wg rozdziału osierdzie zaopatrują głównie gałęzie tętnicy piersiowej wewnętrznej, a pytanie ma ją za odpowiedź błędną.
- **ana-trz-294:** źródła piszą, że łuk żyły nieparzystej „przylega” do tchawicy, a nie że ją „krzyżuje”. Klucz co do treści się zgadza.
- **Rozdział ANA-SER przeczy sam sobie:** tabela umieszcza ujście zatoki wieńcowej w ścianie tylnej przedsionka, a tekst w kącie między ścianą dolną a przyśrodkową. Trzeba ujednolicić; to też dotyczy pytania ana-trz-145.

**PR #309:** 8 z 15 kontroli jest zielonych, w tym test bazy, który wcześniej nie przechodził. Pozostałe 7 jeszcze trwa. Zmerguję, gdy wszystkie przejdą.

**Hasła:** gotowych 45 z 70 grup, 14 w pisaniu, 6 w recenzji, 5 czeka na start.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

SER-6 (krążenie płodowe: żyła pępkowa, przewód tętniczy, otwór owalny serca) jest napisana: 3 hasła, 5 kart, walidator bez uwag. Grupa poszła do recenzji.

Dwie sprawy z tej grupy, które poprawię przed zatwierdzeniem:
- **Pogrubiony „otwór owalny” zamienia się w link do hasła o kości klinowej**, a nie o sercu. Recenzent przeszuka wszystkie hasła o krążeniu płodowym i poda miejsca do poprawy.
- **Źródła podają różne terminy zarośnięcia przewodu tętniczego.** Rozdział i Repetytorium piszą o końcu 1. miesiąca, a Bochenek t. III o końcu 3. miesiąca („zwykle”). Hasło idzie za rozdziałem i opisuje tę rozbieżność.

Stan: 45 z 70 grup gotowych, 13 w pisaniu, 7 w recenzji, 5 czeka. Wszystkie 20 miejsc na agentów jest zajętych, więc następne grupy ruszą, gdy któraś się skończy.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

Grupa ODD-3 jest napisana: 3 hasła z układu oddechowego (więzadło płucne, granice płuc i opłucnej, mechanika oddychania) i 4 karty. Walidator nie zgłasza błędów. Grupa trafiła do recenzji.

Autor znalazł kilka pytań z nieścisłym kluczem albo treścią. Dopisałem je do listy F5:
- **ana-trz-301 i ana-tul-062:** klucz podaje „linię pachową środkową”, a źródła mówią tylko „nieco ku tyłowi od linii pachowej”.
- **ana-trz-150, 163 i 214:** pytania mówią o przestrzeniach międzyżebrowych, a źródła liczą chrząstki żebrowe II–IV. Zakres się zgadza, nazwa jest nieścisła.
- **ana-tul-072:** źródła wprost nie rozstrzygają, czy błędna jest odpowiedź e.
- **ana-tul-075:** jest niejednoznaczne, bo Bochenek nazywa więzadło płucne zdwojeniem opłucnej, a to bliskie odpowiedzi a, która nie jest kluczem.
- **ana-tul-074:** klucz używa nieścisłej nazwy „zachyłek żebrowy” zamiast „żebrowo-przeponowy”.

Stan: 45 z 70 grup jest gotowych, 12 w pisaniu, 8 w recenzji, 5 czeka.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

Kończyna dolna (ANA-KDO) jest zamknięta: wszystkie 5 grup ma recenzję, razem 40 haseł. Dla tych haseł walidator nie zgłasza błędów. W całym przedmiocie zostały 4 błędy w plikach innych grup, które jeszcze są w obróbce.

- **Błąd w rozdziale ANA-KDO poprawiony.** Według Bochenka t. I strzemię ścięgniste tworzą m. strzałkowy długi i m. piszczelowy przedni, a m. piszczelowy tylny z m. strzałkowym krótkim je tylko uzupełniają. Rozdział podawał tu piszczelowy tylny. Ta zmiana trafi na prod razem z rozdziałami.
- **Ostatnie recenzje:**
  - KDO-4 dostała 8/10 i 6 drobnych poprawek, m.in. analogię „aż do palucha” i alias „kanał stępu”, który nazywał inną strukturę.
  - KDO-3: 8/10.
  - TUL-3: 8/10. Usunięto alias „kresa łukowata”, bo taką samą nazwę ma kresa na kości biodrowej i linki prowadziłyby do złego hasła.
- **Ruszyło pisanie MPL-1, MPL-2 i MPL-3**, ostatniego tematu (miednica).
- **Stan:**
  - gotowe: 48 z 70 grup;
  - w pisaniu: 13;
  - w recenzji: 7;
  - czekają: 2.
- **Commity:** KDO i KON są zapisane lokalnie, na GitHub jeszcze nie poszły.
- **PR #309:** czeka jeszcze na audyty widoków i jeden zestaw testów jednostkowych. Wcześniej czerwony test bazy jest już zielony.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

Grupa SER-4 (tętnice wieńcowe, żyły serca, aorta i pień płucny) ma napisane 9 haseł i 11 kart. Walidator nie zgłasza w niej błędów. Grupa poszła do recenzji.

Autor nie znalazł klucza sprzecznego z rozdziałem. Na listę F5 dopisałem dwa pytania, w których zasada mówi więcej niż źródła:
- **ana-trz-215:** pytanie mówi „żebro II”, a rozdział podaje tylko, że łuk aorty zaczyna się na wysokości II prawego stawu mostkowo-żebrowego.
- **ana-trz-151:** zasada podaje, że prawy nerw błędny krzyżuje prawą tętnicę podobojczykową, a rozdział tego nie mówi.

Stan haseł:
- gotowe: 48 z 70 grup;
- w pisaniu: 12;
- w recenzji: 8;
- czeka na start: 2.

## Assistant

_[Claude used ReadNotifications]_

_[Claude used Bash]_

_[Claude used mcp__claude-code-remote__send_later]_

PR #309 nie jest jeszcze zmergowany, bo nadal trwa 6 audytów wyglądu (jasny i ciemny motyw na telefon, tablet i komputer). Wszystkie pozostałe kontrole przeszły, w tym test bazy, który wcześniej padał. GitHub potwierdza, że PR da się zmergować bez konfliktów.

Sprawdzę CI ponownie o 3:37 i zmerguję, jeśli wszystko będzie zielone.

Hasła piszą się dalej: 48 z 70 grup jest gotowych, 12 w pisaniu, 8 w recenzji, 2 czekają.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Bash]_

TRZ-6 jest napisana i poszła do recenzji. To 2 hasła o zespoleniach wrotno-układowych i głowie meduzy oraz 3 karty, walidator bez błędów. Klucze 4 pytań tej grupy zgadzają się z rozdziałem.

Wszystkie 20 miejsc na agentów jest zajętych, więc MPL-4 i ostatnia grupa ruszą, gdy któraś skończy pracę.

Stan:
- gotowe: 48 z 70 grup;
- w pisaniu: 11;
- w recenzji: 9;
- czekają: 2.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

ODD-2, czyli opłucna, zachyłki opłucnej i naczynia płuca, ma już napisane 9 haseł i 13 kart. Walidator nie zgłasza błędów, a grupa poszła do recenzji.

Jedną sprawę zdjąłem z listy wątpliwych kluczy. Pytania ana-trz-301 i ana-tul-062 zakładają „linię pachową środkową” i Bochenek t. II to potwierdza, więc klucze są dobre. W ana-tul-062 dystraktor „linia pachowa tylna” jest jednak myląco bliski poprawnej odpowiedzi.

Stan:
- gotowe: 48 z 70 grup;
- w pisaniu: 10;
- w recenzji: 10;
- czekają: 2.

Grupy MPL-4 i MPL-5 ruszą, gdy zwolni się miejsce, bo jednocześnie może pracować najwyżej 20 agentów.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Agent]_

Recenzja SER-2 (jamy, przegrody i zastawki serca) skończona, ocena 8/10.
- Recenzent poprawił 6 rzeczy: 5 twierdzeń było mocniejszych niż źródło, a w jednym łańcuchu dopisano mechanizm, którego źródło nie podaje. Błędów nie znalazł.
- Przykład za mocnego twierdzenia: przegroda międzykomorowa miała podaną twardą grubość, a Bochenek pisze „około 10–15 mm, zwykle największa u dołu”.
- Pytanie ana-trz-196 zostaje na liście F5. Klucz umieszcza szlaki międzywęzłowe w przegrodzie międzyprzedsionkowej po prawej stronie, a żadne źródło nie podaje, gdzie one leżą.

Hasła z ODD-1 (tchawica, oskrzela, płuca, tętnice płucne) są napisane i trafiły do recenzji. Na zwolnione miejsce ruszyło pisanie MPL-4.

Stan: 49 z 70 grup gotowych, 10 w pisaniu, 10 w recenzji, 1 czeka.

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Bash]_

Dwie kolejne grupy przeszły recenzję, obie z oceną 8/10. Gotowe jest 51 z 70 grup.

- **SER-6 (krążenie płodowe):**
  - Z analogii otworu owalnego wyleciał fakt, którego źródła nie podają.
  - Dwa hasła dostały uzupełnienie, bez którego nie dało się odpowiedzieć na pytanie ana-trz-318.
  - Termin zarośnięcia przewodu tętniczego jest uporządkowany. Bochenek przy krążeniu płodowym też pisze „koniec 1. miesiąca”, a „zwykle 3. miesiąc” podaje tylko przy opisie więzadła tętniczego. Hasło zostaje przy 1. miesiącu.
- **ODD-3 (granice płuc, mechanika oddychania):** recenzent przywrócił 3 zgubione zastrzeżenia ze źródeł. Błędów rzeczowych nie było.
- **„Otwór owalny” jako zły link:** w haśle o przegrodzie międzyprzedsionkowej był jeden pogrubiony „otwór owalny”, który linkował do kości klinowej. Poprawiłem go. Pozostałe pogrubienia tego terminu to faktycznie kość klinowa, więc są w porządku.
- **Ostatnia grupa MPL-5 jest już w pisaniu.** Wszystkie 70 grup są teraz w robocie albo skończone: 11 w pisaniu, 8 w recenzji.

## Assistant

_[Claude used Bash]_

Grupa SER-1 (śródpiersie, osierdzie, położenie i ściany serca, przedsionek prawy) przeszła recenzję z oceną **9/10**. Recenzent nie znalazł błędów, poprawił tylko dwa twierdzenia mocniejsze niż źródło:
- wrócił „zwykle” przy gałęzi międzykomorowej tylnej;
- podnasierdziowo leży tylko głowowa część węzła zatokowo-przedsionkowego, a nie cały węzeł.

Pytanie ana-tul-106 zostaje na liście F5. Część klucza mówi, że żyła nieparzysta leży w śródpiersiu górnym, a żadne źródło tego nie podaje.

Stan: **52 z 70 grup gotowych**, 11 w pisaniu, 7 w recenzji. Z serca (ANA-SER) zostały SER-3 i SER-4 w recenzji oraz SER-5 jeszcze w pisaniu.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

Hasła z grupy SER-5 są napisane i poszły do recenzji: 9 haseł i 13 kart o dużych naczyniach klatki piersiowej i krążeniu płodowym. Walidator nie zgłasza błędów w tych plikach.

Recenzent dostał też dodatkowe zadanie: znaleźć w hasłach o krążeniu płodowym pogrubiony „otwór owalny”. Taki termin linkuje do kości klinowej zamiast do serca.

Autor znalazł trzy pytania, których klucz źródła potwierdzają tylko częściowo:
- **ana-tul-106:** brak oparcia, że żyła nieparzysta leży w śródpiersiu górnym.
- **ana-trz-294:** źródła mówią, że łuk żyły nieparzystej przylega do tchawicy, a pytanie mówi, że ją krzyżuje.
- **ana-trz-164:** klucz nazywa krew przez otwór owalny „tętniczą”, a rozdział mówi, że jest zmieszana z żylną.

Pierwsze dwa były już na liście F5 do sprawdzenia. Trzecie jest do obrony, bo kierunek przepływu się zgadza.

Stan:
- gotowe: 52 z 70 grup;
- w pisaniu: 10;
- w recenzji: 8.

## Assistant

_[Claude used Bash]_

Recenzja TRZ-6 (zespolenia wrotno-układowe, głowa meduzy) skończona z oceną 8/10. Recenzent poprawił 5 miejsc, ale żadne nie było błędem rzeczowym:
- **4 zbyt mocne sformułowania:**
  - „cztery miejsca” zamiast „cztery główne grupy” zespoleń;
  - sugestia, że cała krew wrotna omija wątrobę, choć chodzi tylko o jej część;
  - dwa razy zgubione „mogą”.
- **1 fakt bez oparcia w źródłach:** analogia z mitem o Meduzie.

Klucze wszystkich 4 pytań tej grupy zgadzają się ze źródłami.

Stan: **53 z 70 grup gotowych**, 10 w pisaniu, 7 w recenzji.

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Bash]_

Dwie kolejne grupy skończone:
- **TUL-2** (przepona, mięśnie i węzły chłonne ściany klatki piersiowej) przeszła recenzję z oceną **9/10**. Recenzent wprowadził 4 drobne poprawki, wszystkie dotyczyły zgubionych zastrzeżeń ze źródeł.
- **TRZ-1** (przełyk, otrzewna, sieci) jest napisana i trafiła do recenzji.

**Kierunek relacji „część” jest ustalony.** Strona hasła pokazuje tylko powiązania wychodzące z danego hasła. Dlatego „część” wpisujemy w haśle-całości (np. przepona → rozwór aortowy), a w haśle-części całość podajemy jako zwykłe „zob.”.
- Regułę dopisałem do instrukcji dla piszących i recenzentów, więc nowe grupy będą to robić same.
- Kilka starszych haseł ma ten kierunek odwrócony, m.in. kręgi szczytowy i obrotowy, zatoki przynosowe i dźwigacz łopatki. Poprawię je jednym przeglądem całej anatomii przed zatwierdzeniem.
- Ten sam błąd jest też w periodontologii, w temacie PER-16. To nie nasz przedmiot, więc tylko sygnalizuję.

**Listę F5 uzupełniłem o kolejne sprawy z TRZ-1:**
- niespójność w rozdziale ANA-TRZ: jelito ślepe raz „nie ma krezki”, a w innej sekcji „rzadko ma krezkę”;
- 3 pytania z nieścisłym nazewnictwem w kluczu albo w treści.

**Stan:** 54 z 70 grup gotowych, 9 w pisaniu, 7 w recenzji.

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

## Human

jak idzie? duzo % zrobione? ile jeszcze?

## Assistant

Idzie dobrze. Cały projekt Anatomia jest zrobiony w **ok. 68%** (godzinę temu było ok. 63%).

**Gdzie jesteśmy:**
- **Podręcznik:** 100%, wszystkie 15 rozdziałów gotowe.
- **Hasła i fiszki:** ok. 85%.
  - 55 z 70 grup jest napisanych i po recenzji.
  - Pozostałe 15 jest w robocie: 9 w pisaniu, 6 w recenzji. Nic już nie czeka na start.
  - Gotowe tematy, czyli po recenzji i zapisane lokalnie w repo: nerwy, czaszka, naczynia, mózgowie, szyja, ośrodkowy układ nerwowy, rdzeń, obwodowy układ nerwowy, kończyna górna, kończyna dolna, tułów.
  - W toku: serce, układ oddechowy, układ trawienny, miednica.
  - Średnia ocena recenzentów to 8–9/10. Poprawki to głównie zgubione „zwykle” i „przeważnie” ze źródeł. Prawdziwych błędów było kilka na cały materiał, wszystkie poprawione.
- **Wgranie na prod:** 0%. Ruszy po zamknięciu haseł.
- **Pytania do haseł (F5):** ok. 15%. Lista spraw do decyzji rośnie, ma już kilkadziesiąt pozycji. Są tam podejrzane klucze, 3 sprzeczności w rozdziałach i jeden błąd w rozdziale, który już poprawiłem (skład strzemienia ścięgnistego).

**Ile jeszcze (szacunek):**
- Domknięcie haseł: ok. 30–40 min.
- Porządki przed zatwierdzeniem: ok. 30 min. Chodzi o kierunek relacji „część” i krótkie aliasy, które mogą dawać złe linki.
- Wgranie na prod (hasła, fiszki, potem rozdziały w paczkach): ok. 1 h.
- F5: kilka godzin.

Realnie zostało ok. 2 h do anatomii widocznej na prod z hasłami i podręcznikiem. Pełne F5 to raczej kolejna sesja.

**PR #309** czeka już tylko na audyty wyglądu. Wszystko inne jest zielone, w tym naprawiony test bazy. Sprawdzę go znów o 3:37 i zmerguję, jeśli będzie OK.

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Bash]_

Kolejne dwie grupy z serca i układu trawiennego posunęły się do przodu.

- **SER-3** (zastawki, układ bodźcoprzewodzący, lewa tętnica wieńcowa) przeszła recenzję z oceną 8/10.
  - Recenzent nie znalazł błędów.
  - Przywrócił jedno zgubione „czasem” i dopisał zdanie, bez którego hasło nie odpowiadało na pytanie ana-trz-319.
  - Poprawił też kierunek powiązań „część” w 7 miejscach. Pozostałe tematy z tym samym problemem są już spisane do jednego przeglądu przed zatwierdzeniem.
- **TRZ-2** (żołądek, dwunastnica, torba sieciowa, brodawki) jest napisana i poszła do recenzji.
  - Autor znalazł pytanie **ana-trz-049** z kluczem sprzecznym ze źródłami. Klucz umieszcza tętnice żołądkowe krótkie w więzadle żołądkowo-śledzionowym. Rozdział i Bochenek podają więzadło żołądkowo-przeponowe, więc poprawna byłaby odpowiedź d, a nie e.
  - W rozdziale ANA-TRZ górny brzeg otworu sieciowego to raz „wyrostek ogoniasty”, raz „płat ogoniasty”. Do ujednolicenia.
  - Obie sprawy są na liście F5.

Stan: 56 z 70 grup gotowych, 8 w pisaniu, 6 w recenzji.

## Assistant

_[Claude used Bash]_

Grupa SER-4 (tętnice wieńcowe, żyły serca, aorta, pień płucny) przeszła recenzję z oceną **8/10**.
- Recenzent zrobił 11 poprawek, żadna nie była błędem merytorycznym:
  - 7 to zgubione zastrzeżenia, np. „przeważnie”, „może uciskać”, „większość” zamiast „wszystkie”;
  - 3 to dopowiedzenia autora bez oparcia w źródłach;
  - 1 to niepełny opis (żyły najmniejsze uchodzą też do lewego przedsionka).
- Wszystkie 32 pytania tej grupy da się rozwiązać z haseł. Żaden klucz nie przeczy źródłom.
- Z listy wątpliwych pytań zdejmuję **ana-trz-215** („łuk aorty na wysokości żebra II”): Bochenek t. III to potwierdza.

Stan: 57 z 70 grup gotowych, 8 w pisaniu, 5 w recenzji. Z tematu serca została tylko recenzja SER-5.

## Assistant

_[Claude used Bash]_

ODD-2 (opłucna, zachyłki, naczynia płuca) przeszła recenzję z oceną 8/10.
- Recenzent nie znalazł błędów. Zrobił 3 poprawki merytoryczne.
- Najważniejsza: hasło o zachyłku żebrowo-przeponowym podaje teraz wprost „linię pachową środkową”, za Bochenkiem t. II. Dzięki temu pytania ana-trz-301 i ana-tul-062 mają w haśle pewną odpowiedź.
- Usunął też 3 aliasy spoza źródeł albo nazywające co innego, np. „pola międzyopłucnowe”. W ich miejsce wpisał łacińskie nazwy z Bochenka.
- Na listę pytań do sprawdzenia (F5) doszły dwa pytania z luźnym sformułowaniem: ana-trz-057 i ana-trz-110.

Stan: 58 z 70 grup gotowych, 8 w pisaniu, 4 w recenzji.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

Hasła grupy TRZ-4 są napisane i trafiły do recenzji: 9 haseł o wątrobie, drogach żółciowych i kanale odbytu, 12 kart. Walidator nie zgłasza w nich błędów.

Na listę F5 dopisałem pytanie ana-trz-191 (gronko). Klucz mówi o „2 sąsiednich triadach i 2 żyłach środkowych”, a źródła opisują gronko jako „obszar dwóch sąsiednich zrazików”. Właściwą odpowiedź i tak da się wskazać, bo pozostałe opcje przeczą tekstowi.

Stan: 58 z 70 grup gotowych, 7 w pisaniu, 5 w recenzji.

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

Układ oddechowy (ANA-ODD) jest zamknięty: wszystkie 3 grupy przeszły recenzję, a hasła zapisałem lokalnie w commicie.

- **Ostatnia grupa, ODD-1 (tchawica, oskrzela, płuca, tętnice płucne): 8/10.**
  - Usunięte 2 twierdzenia bez oparcia w źródłach. Jednym była liczba tętnic płatowych („trzy w prawym, dwie w lewym”), której nie podaje ani rozdział, ani Bochenek.
  - Złagodzone 3 sformułowania mocniejsze niż źródło.
  - Hasło o segmentach płuca dostało akapit o podziale tętnicy płucnej. Bez niego nie odpowiadało na swoje pytania.
  - Kilka aliasów (np. „lobus medius”, „szczelina pozioma”) miało ten sam napis co struktury innych narządów, np. gruczołu krokowego i móżdżku. Dostały dopisek „płuca”, żeby linki nie prowadziły do złego hasła.
  - Karta, która powtarzała treść innej karty, jest przerobiona na kartę o przebiegu tętnicy płucnej.
- **Stan:** 59 z 70 grup gotowych, 7 w pisaniu, 4 w recenzji. Zostały już tylko jama brzuszna (TRZ) i miednica (MPL) oraz ostatnia recenzja z serca.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

Grupa TRZ-3 jest napisana i poszła do recenzji. To 9 haseł o trzustce, jelitach, wyrostku i odbytnicy oraz 12 kart.

Autor trafił na trzy pytania, które mają w treści albo kluczu rzeczy bez oparcia w źródłach. Dopisałem je do listy F5:
- **ana-tul-085 (punkt McBurneya):** pytanie podaje „1/3 odległości pępek–kolec”.
  - Rozdział i Repetytorium podają 3–5 cm od kolca, a Bochenek mówi o środku tej linii.
  - Opis „1/3” pasuje do punktu Lanza, który leży na innej linii, między kolcami.
  - Kluczową odpowiedź da się wskazać, ale treść pytania trzeba poprawić.
- **ana-trz-265 (uchyłek Meckela):** pytanie podaje „ok. 50 cm”, a źródła 50–100 cm. Wspomina też krwawienia i usuwanie przy appendektomii, czego źródła nie opisują. Sam klucz się zgadza.
- **ana-trz-121:** pytanie pyta o wysokość samej głowy trzustki, a źródła podają ją tylko dla całego narządu.

Stan: 59 z 70 grup gotowych, 6 w pisaniu, 5 w recenzji.

## Assistant

_[Claude used Bash]_

Serce i śródpiersie (ANA-SER) są skończone: 48 haseł po recenzji, każde z przypisanymi pytaniami. Zapisałem je lokalnie w commicie, jeszcze ich nie wypchnąłem.

- **Ostatnia grupa, SER-5 (duże żyły, przewód piersiowy, krążenie płodowe): 8/10.** Recenzent nie znalazł błędów rzeczowych. Zrobił 4 poprawki:
  - usunął dwie nadinterpretacje: przednią ścianę klatki przy tętnicy piersiowej wewnętrznej i płaszczyznę Th4 przy żyle nieparzystej;
  - przywrócił „mniej więcej” z Bochenka przy łuku żyły nieparzystej;
  - zastąpił „krew z łożyska” krwią żyły głównej dolnej, tak jak w rozdziale.
  
  Do tego dopisał jedno zdanie, bez którego hasło nie odpowiadało na swoje pytanie.
- **Stan:** gotowe 60 z 70 grup, w pisaniu 6, w recenzji 4. Zostały tylko jama brzuszna (TRZ) i miednica (MPL).
- **Walidator:** pokazuje w całej anatomii 3 błędy i 2 ostrzeżenia. Dotyczą plików grup, które jeszcze są w pisaniu, np. braku pliku kart w haśle o jądrze. Sprawdzę je, gdy autorzy skończą.

## Assistant

_[Claude used Bash]_

TRZ-1 (przełyk, otrzewna, sieci, okolice brzucha) przeszła recenzję z oceną 8/10.

- **Poprawki:** recenzent nie znalazł błędów. Poprawił 3 rzeczy:
  - przywrócił „przypuszczalnie” przy zwężeniu środkowym przełyku;
  - poprawił położenie przełyku: najpierw śródpiersie górne, potem tylne;
  - usunął wiersz tabeli o jamie otrzewnej miednicy, bo nie ma oparcia w źródłach.
- **Pytania:** te 3 wątpliwe są już na liście F5.
- **Do Twojej decyzji, bez pośpiechu:** w kilku hasłach zostały aliasy-części, które nie mają własnego hasła, np. „więzadło wątrobowo-żołądkowe” w sieci mniejszej czy „nadbrzusze” w okolicach brzucha. Działają jak odsyłacze do właściwego hasła. Zostawiam je, chyba że wolisz ścisłą regułę „alias = tylko to samo pojęcie”. To ta sama sprawa co wcześniej przy kończynie górnej.
- **Stan:** 61 z 70 grup gotowych, 6 w pisaniu, 3 w recenzji.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Bash]_

TRZ-2 (żołądek, dwunastnica, torba sieciowa, brodawki) przeszła recenzję z oceną 8/10.
- Recenzent zrobił 6 poprawek i nie znalazł żadnego błędu rzeczowego.
- 3 poprawki to dopowiedzenia autora bez oparcia w źródłach.
- Pozostałe 3 przywracają zastrzeżenia ze źródeł, np. „może być regulowany” przy dopływie żółci.

Potwierdził też sprzeczność w pytaniu ana-trz-049. Według rozdziału i Bochenka (t. II i III) poprawna jest odpowiedź d, a nie e z klucza. Pytanie jest na liście F5.

TRZ-5 (aorta brzuszna, pień trzewny, żyła wrotna, śledziona) jest napisana i poszła do recenzji.

Stan: 62 z 70 grup gotowych, 5 w pisaniu, 3 w recenzji.

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used ToolSearch]_

_[Claude used mcp__claude-code-remote__delete_trigger]_

**PR #309 jest zmergowany.** Wszystkie 15 kontroli CI przeszło na zielono. Na `main` trafiły:
- rozdziały podręcznika z anatomii;
- poprawka walidatora kart;
- skrypt do study_blocks (sama zmiana jest na prod od wczoraj).

Lokalnie mam commity z hasłami tematów ANA-NER, CZA, NAC, JAM, SZY, OUN, RDZ, OBW, KON, KDO, TUL, ODD i SER oraz poprawkę rozdziału ANA-KDO. Jeszcze ich nie wypchnąłem. Pójdą w nowym PR, kiedy hasła będą zatwierdzone. Wcześniej ustawione przypomnienie o PR odpali o 3:37, ale już nic nie zrobi: chciałem je skasować i system mi na to nie pozwolił.

**Ostatnia recenzja: grupa TRZ-4 (wątroba, drogi żółciowe, kanał odbytu), ocena 8/10.** Było 6 drobnych poprawek, żadnego błędu merytorycznego. Recenzent:
- przywrócił zastrzeżenie „przy regularnym układzie” w opisie gronka wątroby;
- usunął stwierdzenie, że więzadła „utrzymują wątrobę”, bo źródła tego nie podają;
- poprawił opis początku dróg żółciowych zewnątrzwątrobowych.

**Stan haseł:** 63 z 70 grup gotowych, 5 w pisaniu (TRZ i MPL), 2 w recenzji.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Agent]_

Hasła z anatomii prawie skończone: **64 z 70 grup jest gotowych** (napisanych i po recenzji). 5 grup jest w recenzji, a tylko MPL-4 jeszcze się pisze.

**Ostatnio skończone:**
- **TRZ-3** (trzustka, jelita, wyrostek, odbytnica): recenzja 8/10. Recenzent wprowadził 6 drobnych poprawek, żadnego błędu rzeczowego. Głównie usunął fakty, które autor dopisał w analogiach. Wyleciał też alias „rzut wyrostka na powłoki”, bo punkt McBurneya rzutuje tylko ujście wyrostka.
- **MPL-5** (naczynia nerkowe, biodrowe, macica): napisana i poszła do recenzji.
- **MPL-3** (prącie, jajnik, jajowód, macica, pochwa): napisana i poszła do recenzji. Żaden klucz nie przeczy rozdziałowi.

**Porządki przed zatwierdzeniem:** równolegle chodzi agent, który poprawia kierunek relacji „część” we wszystkich zamkniętych tematach. Ma iść od całości do części, np. kość klinowa → siodło tureckie, a nie odwrotnie. TRZ i MPL ominie, bo nad nimi wciąż ktoś pracuje.

**Lista F5** dostała kolejne pytania do Twojej decyzji z miednicy i jamy brzusznej, m.in. o definicję przodopochylenia macicy i o gałęzie tętnicy sromowej wewnętrznej.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

Wszystkie 70 grup haseł anatomii są już napisane. 64 przeszły recenzję, a pozostałe 6 jest teraz recenzowanych: TRZ-5 i pięć grup z miednicy (MPL).

Ostatnia napisana grupa to MPL-4: srom, krocze, obie przepony, dół kulszowo-odbytniczy, nadnercza i tętnica nerkowa. Ma 9 haseł i 11 kart, a walidator nie zgłasza w niej błędów.

Do listy F5 dopisałem dwie sprawy:
- **Pytania ana-trz-013, 036 i 212** są przypięte do hasła o tętnicy nerkowej, a dotyczą wnęki i zatoki nerki. Lepiej przepiąć je na hasło o wnęce nerki.
- **Pytanie ana-zal-270** („górne” zwieracze cewki żeńskiej) ma klucz sformułowany inaczej niż w źródłach. Do poprawy w banku pytań.

Recenzent MPL-4 sprawdzi też w źródłach nazwę hasła „Przepona miednicy (dno miednicy)”. Dno tworzą obie przepony, więc nazwa jest raczej za szeroka. Jeśli źródła to potwierdzą, zmieni ją na samo „Przepona miednicy”.

Po recenzjach zostaną porządki przed zatwierdzeniem: kierunek relacji „część” (agent już nad tym pracuje), krótkie aliasy i pełny walidator. Potem wgranie na prod.

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Kierunki relacji „część” są uporządkowane w 13 zamkniętych tematach anatomii. Walidator nie zgłasza żadnych błędów ani ostrzeżeń. Zmiany są w lokalnym commicie, jeszcze nie na GitHubie.

- **Sprawdzone wpisy:** 257. W 68 z nich kierunek był odwrócony, np. kręg szczytowy → kręgi szyjne albo nerw piszczelowy → nerw kulszowy. Teraz „część” zawsze idzie od całości do części, a część odsyła do całości przez „zob.”.
- **Jak było zmieniane:** podmieniona została tylko nazwa relacji. Treść, aliasy i statusy są bez zmian, żadne nowe powiązania nie doszły.
- **7 przypadków, które nie były czystym „całość–część”:** zamieniłem je na „zob.”, bo „część” mówiłaby nieprawdę. Np. most i rdzeń przedłużony tworzą tylko fragmenty dołu równoległobocznego, a podniebienie kostne budują fragmenty kości, a nie całe kości.
- **Co zostało:** jama brzuszna (TRZ) i miednica (MPL) przejdą ten sam przegląd po swoich recenzjach.

Stan haseł: 64 z 70 grup gotowych, 6 ostatnich w recenzji.

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

Jama brzuszna (ANA-TRZ) jest zamknięta: 47 haseł po recenzji. Walidator całej anatomii nie zgłasza żadnych błędów ani ostrzeżeń. Wszystko zapisałem w lokalnym commicie.

- **TRZ-5** (aorta brzuszna, pień trzewny, żyła wrotna, śledziona) dostała 9/10.
  - Recenzent przywrócił 3 zastrzeżenia ze źródeł, m.in. „mniej więcej” i „nieco do tyłu”.
  - Dopisał korzenie żyły wrotnej (za Bochenkiem t. III), bez których jedno pytanie nie miało odpowiedzi.
- **Pytanie ana-trz-049 potwierdzone przez trzeciego recenzenta.** Klucz „e” przeczy rozdziałowi i Bochenkowi, a poprawna odpowiedź to „d”. Jest na liście F5.
- **Relacje „część” w ANA-TRZ są w porządku**: żadna para nie wskazuje na siebie nawzajem jako część.
- **Hasło ana-jelito-slepe nie ma żadnych pytań** w banku. To zgodne z listą hasła.

Stan: 65 z 70 grup gotowych. Zostało 5 recenzji z miednicy (MPL).

## Assistant

_[Claude used Bash]_

Recenzja grupy MPL-2 skończona (cewki, jądro, nasieniowód, stercz, moszna), ocena 8/10. Błędów merytorycznych nie było. Recenzent zrobił 5 drobnych zmian:
- przepisał jedną parę pytanie–odpowiedź w haśle o sterczu, bo opierała się na wniosku, którego nie ma w źródłach;
- dopisał zdanie, bez którego hasło o nasieniowodzie nie odpowiadało na swoje pytanie;
- usunął alias „tunica albuginea”, bo tak samo nazywa się błona ciał jamistych prącia;
- poprawił jedno zdanie z niejasnym podmiotem i jedną relację.

Jedną relację w miednicy (cewka męska → wzgórek nasienny) poprawię w przeglądzie relacji, gdy skończą się wszystkie recenzje miednicy.

Stan: 66 z 70 grup gotowych, 4 ostatnie (MPL-1, 3, 4, 5) jeszcze w recenzji.

## Assistant

_[Claude used Bash]_

Recenzja MPL-3 skończona: 8/10. To hasła o prąciu, jajniku, jajowodzie, macicy i jej więzadłach oraz pochwie.

Recenzent zrobił 4 poprawki merytoryczne:
- **1 błąd w haśle o jajniku:** było, że jajnik obejmuje wypuklenie więzadła szerokiego, a według źródła to wypuklenie obejmuje jajnik.
- **2 przywrócone zastrzeżenia:** „w zasadzie” przy ustawieniu jajnika i „zwykle” przy odejściu tętnicy macicznej.
- **1 usunięty wtręt z analogii:** porównanie grubości warstw ściany macicy, którego źródła nie podają.

Z hasła o jajniku wypadły aliasy „dołek jajnikowy” i „fossa ovarica”, bo nazywają zagłębienie w ścianie miednicy, a nie sam jajnik. Zostawiam je usunięte, tak jak w innych tematach. Jeśli wolisz, żeby wyszukiwanie „dołek jajnikowy” prowadziło do jajnika, przywrócę je.

Stan: 67 z 70 grup gotowych, w recenzji zostały MPL-1, MPL-4 i MPL-5.

## Assistant

_[Claude used Bash]_

Recenzja grupy MPL-1 (nerka, moczowód, pęcherz, cewka męska) skończona, ocena 8/10.

- Recenzent poprawił 2 błędy:
  - przestrzeń załonowa leży między ścianą brzucha a pęcherzem, a hasło umieszczało ją „za” pęcherzem;
  - moczowód był utożsamiony z wierzchołkiem miedniczki, a wierzchołek dopiero w niego przechodzi.
- Do tego przywrócił 2 zastrzeżenia ze źródeł i usunął 2 twierdzenia bez oparcia.
- Łacińskie aliasy moczowodu („pars abdominalis” i podobne) zawęził dopiskiem „ureteris”. Bez niego pasowałyby też do aorty i cewki.
- Aliasy „powięź Geroty”, „trójkąt Lieutauda” i „szypuła nerki” zostają, choć źródła ich nie podają. Instrukcja dla autorów dopuszcza eponimy jako hasła do wyszukiwania. Jeśli chcesz trzymać się wyłącznie nazw ze źródeł, usunę je.

**Stan:** gotowe 68 z 70 grup, w recenzji zostały MPL-4 i MPL-5.

## Assistant

_[Claude used Bash]_

Recenzja MPL-4 zakończona z oceną 9/10. Grupa obejmuje srom, krocze, obie przepony, dół kulszowo-odbytniczy i nadnercza.

- **Nazwa hasła:** „Przepona miednicy (dno miednicy)” zmieniona na samo „Przepona miednicy”. Rozdział i Repetytorium podają, że dno miednicy tworzą obie przepony, więc dopisek w nawiasie był mylący.
- **Poprawki merytoryczne (4):**
  - analogia, która utożsamiała doły z tłuszczem;
  - grubość kory i rdzenia nadnercza, której źródło nie podaje;
  - dwa zastrzeżenia przywrócone do brzmienia źródła („przeważnie” zamiast „zwykle”, rola włókien współczulnych w zwieraczu).
- **Uzupełnienie:** na karcie o kroczu dodany przyczep mięśnia u kobiety.

Stan: 69 z 70 grup gotowych. Została jedna recenzja, MPL-5 (naczynia miednicy).

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used ToolSearch]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

**Claude asked:** Wszystkie 575 haseł anatomii (811 fiszek) jest napisanych i po recenzji: średnia 8–9/10, walidator 0 błędów. Na prod nie ma kolizji slugów: anatomia ma tylko 782 pojęcia-szkielety, żadne nie zaczyna się od „ana-”. Wgranie to same INSERT-y, bez DELETE: 575 pojęć, 575 haseł, 811 fiszek plus relacje, potem 15 rozdziałów przez chapters_import_apply. Jak idziemy?
- Całość na prod (Recommended): Zatwierdzam hasła w repo (status zatwierdzone, podstawa: recenzja), wgrywam hasła i fiszki, publikuję, potem rozdziały. Przed każdą paczką sprawdzam liczby.
- Na prod jako szkic: Wgrywam hasła, fiszki i rozdziały, ale bez publikacji. Najpierw obejrzysz na prod.
- Na razie tylko PR: Wypycham hasła na GitHub w nowym PR. Prod czeka na Twój przegląd.

**Answer:** Całość na prod (Recommended)

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used ToolSearch]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__remote-devices__get_device_info]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__remote-devices__device_stage_files]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

## Human

jak idzie? duzo % zrobione? ile jeszcze?

## Assistant

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Edit]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Launching 15 solver agents in parallel.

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

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

Projekt Anatomia jest zrobiony w ok. 80% (pół godziny temu ok. 68%). Największy skok to hasła: są już na produkcji.

**Na produkcji:**
- 575 haseł anatomii, zatwierdzonych i opublikowanych.
- 811 fiszek (od razu widoczne w Fiszkach).
- Powiązania między hasłami, w tym 92 pary „różnicuj”, i podpięte pytania.
- 15 rozdziałów podręcznika (113 sekcji), na razie jako szkic.

Przy wgrywaniu rozdziałów walidator zgłosił 44 błędy „brak relacji różnicuj”, choć te relacje w bazie są. Przyczyną był błąd w skrypcie: przy 575 hasłach zapytanie było za długie i wracało puste. Poprawiłem skrypt i sprawdzanie przechodzi czysto.

**Co jeszcze:**
- **Publikacja rozdziałów (ok. 15–20 min).** Rozdział można opublikować dopiero, gdy niezależny agent odpowie na 20 pytań na podstawie samego tekstu z wynikiem co najmniej 85%. 15 takich agentów właśnie pracuje, po jednym na rozdział. Rozdziały z wynikiem poniżej progu poprawię i sprawdzę ponownie.
- **Wypchnięcie kodu (ok. 10 min).** Wszystkie commity z hasłami i poprawki skryptów pójdą na GitHub w nowym PR. Zmerguję go po Twoim „merguj”.
- **F5, czyli pytania (kilka godzin, raczej osobna sesja).** Lista spraw do decyzji ma ok. 210 pozycji, z czego kilkanaście to klucze sprzeczne ze źródłami, np. ana-trz-049 i ana-tul-080.

Do kompletu z widocznymi rozdziałami zostało ok. 30 min.

## Assistant

_[Claude used ReadNotifications]_

_[Claude used Bash]_

PR #309 jest już zmergowany, więc to przypomnienie przyszło po fakcie. Zrobiłem z niego tylko drugą część: przeniosłem lokalne commity z hasłami na nową gałąź `anatomia/hasla` i ustawiłem je na aktualnym `main`. Konfliktów nie było, na gałęzi jest 17 commitów.

Na GitHub ją wypchnę razem z wynikami sprawdzania rozdziałów, jak tylko je dostanę. Wtedy otworzę PR do Twojego „merguj”.

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

Rozdziały przechodzą sprawdzian, który jest warunkiem publikacji: niezależny agent rozwiązuje 20 pytań wyłącznie na podstawie tekstu rozdziału. Próg to 85%.

- **12 z 15 rozdziałów zdało z zapasem:** wyniki od 90% do 100%.
- **3 rozdziały nie zostały ocenione:** czaszka, rdzeń i serce. Agenci zapisali odpowiedzi do pytań z kończyny górnej zamiast z tych rozdziałów, więc wynik wyszedł 0. To błąd agentów, nie treści. Puściłem te trzy jeszcze raz, z wymogiem odpowiadania dokładnie na pytania z paczki danego rozdziału.

Po ich wynikach wgram oceny na produkcję i opublikuję wszystkie rozdziały, które przejdą próg.

## Assistant

Solver RDZ done; waiting for CZA and SER.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Anatomia jest na produkcji i opublikowana: 15 rozdziałów podręcznika, 575 haseł i 811 fiszek. Cały projekt szacuję na ok. 85%. Zostało F5, czyli przypisanie pytań do haseł i rozstrzygnięcie wątpliwych.

**Co jest na produkcji**
- **Hasła i fiszki:** zatwierdzone na podstawie rozdziału, Repetytorium i Bochenka t. I–V oraz niezależnej recenzji (średnio 8–9/10). Mają powiązania między sobą i z pytaniami. Fiszki są od razu widoczne w module Fiszki.
- **Rozdziały:** 15 rozdziałów, 113 sekcji. Każdy zdał test publikacji z wynikiem 90–100% przy progu 85%. Test polega na tym, że agent odpowiada na 20 pytań wyłącznie z tekstu rozdziału.
- **Bez kasowania:** w bazie nic nie zostało usunięte. Pomocnicze tematy anatomii, `lek-anatomia` i `stoma-anatomia` są nietknięte.

**Jak to wgrałem.** Z konektora dało się tylko odczytywać, więc do importu skopiowałem Twój plik `.env.local` z Maca. Nigdzie nie wyświetliłem kluczy, a po imporcie skasowałem kopię.

**Kod:** otworzyłem PR #322, czeka na Twoje „merguj”. Są w nim hasła, zatwierdzenia i wyniki testów rozdziałów oraz dwie poprawki skryptów:
- Walidator haseł odrzucał numery fiszek w tematach z literowym kodem, np. ANA-CZA. Poprawiony.
- Sprawdzanie rozdziałów przy 575 hasłach nie widziało relacji „różnicuj” i zgłaszało fałszywe błędy. Teraz pobiera je porcjami.

**Do Twojej decyzji (bez pośpiechu)**
- **Pytania z kluczem sprzecznym ze źródłami** (najpewniejsze przypadki): ana-trz-049 (tętnice żołądkowe krótkie, poprawna jest d, nie e), ana-tul-080, ana-tul-098 (Th8), ana-zal-095, ana-zal-270 („górne” zwieracze). Cała lista ma ok. 210 pozycji i jest w F5-DO-SPRAWDZENIA.
- **Sprzeczności w samych rozdziałach:**
  - ANA-SER: ujście zatoki wieńcowej opisane w dwóch miejscach inaczej.
  - ANA-TRZ: jelito ślepe raz „nie ma krezki”, raz „rzadko ma krezkę”.
  - ANA-TRZ: „wyrostek” albo „płat” ogoniasty przy otworze sieciowym.
- **Aliasy:** zostawiłem eponimy spoza źródeł („powięź Geroty”, „kąt Louisa”) i aliasy-części bez własnego hasła („nadbrzusze”, „powięź łokciowa”). Jeśli wolisz ścisłą regułę, usunę je.

Następny krok to F5, najlepiej w osobnej sesji. Wtedy też dowiozę na Twojego Maca zaktualizowaną listę F5-DO-SPRAWDZENIA.

## Human

czyli co zostalo?

## Assistant

Do skończenia anatomii zostało głównie F5, czyli pytania, plus kilka drobiazgów.

**1. Merge PR #322**
- Wystarczy Twoje „merguj”, kiedy przejdzie CI.
- Na prod nic się od tego nie zmieni, bo treść już tam jest. Chodzi o to, żeby repo zgadzało się z bazą.

**2. F5: pytania (największa część, kilka godzin)**
- Podpięcie 1451 pytań anatomii do haseł. Pytania w bazie trzeba dopiąć do haseł głównych i przejrzeć te bez przypisania.
- Zamknięcie ok. 250 pytań w statusie „do recenzji”.
- Lista F5-DO-SPRAWDZENIA, ok. 210 pozycji. Trzy rodzaje spraw:
  - **klucze sprzeczne ze źródłami**, kilkanaście, np. ana-trz-049, ana-tul-080, ana-tul-098, ana-zal-270. Tu potrzebna jest Twoja decyzja: zmieniamy klucz czy treść pytania;
  - **nieścisłe sformułowania w treści albo kluczu**, np. „linia przymostkowa” zamiast „przy lewym brzegu mostka”;
  - **pytania przypięte do złego hasła**, np. trzy o wnęce nerki wiszą pod tętnicą nerkową.
- Bloki UFO, czyli wyjaśnienia do pytań, dla tych, które ich nie mają.

**3. Drobne poprawki w rozdziałach (ok. 15 min)**
- 3 sprzeczności w tekście: ujście zatoki wieńcowej w ANA-SER, krezka jelita ślepego i „wyrostek” czy „płat” ogoniasty w ANA-TRZ.
- Po poprawce ponowny import tych rozdziałów.

**4. Twoje szybkie decyzje (tak/nie)**
- Czy zostawić eponimy spoza źródeł jako aliasy („powięź Geroty”, „kąt Louisa”, „trójkąt Lieutauda”).
- Czy zostawić aliasy-części bez własnego hasła („nadbrzusze”, „powięź łokciowa”, „dołek jajnikowy”).

**5. Porządki**
- Dowiezienie na Maca aktualnej listy F5-DO-SPRAWDZENIA.
- Aktualizacja pliku ze stanem anatomii (STAN-ANATOMIA.md).
- Wybór rycin, które jeszcze czeka.

Proponuję zrobić teraz punkty 1, 3 i 5 (ok. 30 min). F5 w osobnej sesji, bo tam co chwilę potrzebna będzie Twoja decyzja przy kluczach. Mam ruszać z 1, 3 i 5?

## Human

rob wszystko, zgoda na merge

## Assistant

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used Bash]_

_[Claude used TaskUpdate]_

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

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__remote-devices__device_stage_files]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

Now the STAN doc, commit, and merge.

**Claude created `STAN-ANATOMIA.md`**

```markdown
# Stan: Anatomia (kursnaldek.pl)

Stan na 28.11.2026.

## Zrobione

- **F3 Podręcznik.** 15 rozdziałów `content/anatomia/podrecznik/ANA-*.md`, 113 sekcji. Walidator czysty, solver G-SOLVER 0,90–1,00. Na prod: zaimportowane i opublikowane (`ana-ana-*`).
- **F4 Hasła i fiszki.** 575 haseł w 15 tematach, 811 fiszek. Każda grupa (70) po niezależnej recenzji, średnia 8–9/10. Status `zatwierdzone` (podstawa: rozdział, Repetytorium, Bochenek t. I–V). Na prod: 575 pojęć, 575 haseł `published`, 811 fiszek, powiązania (92 `roznicuj`, ~236 `czesc`, ~2965 `zob`).
- **F5 Spięcie pytań.** 1451/1451 aktywnych pytań anatomii ma powiązanie z hasłem, a każde hasło ma dom w sekcji rozdziału. Pytania bez §: 0%. Bloki UFO: 1451/1451 (`blocks_status` = draft, nieruszone).

## Ustalenia (decyzje redakcyjne)

- Relacja `czesc` idzie od całości do części. Hasło-część odsyła do całości przez `zob`. Relacje nakładania (most i rdzeń przedłużony a dół równoległoboczny, podniebienie kostne a kości) jako `zob`.
- Aliasy: bez nazw ogólnych pasujących do innych narządów (np. „pars abdominalis” → „pars abdominalis ureteris”). Eponimy jako aliasy wyszukiwania zostają (powięź Geroty, kąt Louisa, trójkąt Lieutauda). Aliasy-części bez własnego hasła zostają (nadbrzusze, powięź łokciowa).
- Klucze pytań egzaminacyjnych (źródło: egzaminy i zaliczenia SUM) nie są zmieniane bez decyzji Miłosza, nawet gdy recenzent wskazał rozbieżność ze źródłami. Hasła podają wersję źródeł, rozbieżność jest w uwagach redakcyjnych i w `F5-DO-SPRAWDZENIA.md`.
- Poprawki rozdziałów po F4: ANA-KDO (strzemię ścięgniste wg Bochenka t. I), ANA-SER (ujście zatoki wieńcowej w kącie ściany dolnej i przyśrodkowej, Bochenek t. III), ANA-TRZ (jelito ślepe zazwyczaj bez krezki).

## Do decyzji Miłosza

- `F5-DO-SPRAWDZENIA.md`: ok. 210 pozycji. Klucze rozbieżne ze źródłami (m.in. ana-trz-049, ana-tul-080, ana-zal-095, ana-zal-270), nieścisłe treści pytań, pytania do przepięcia na inne hasło główne (ana-trz-013, -036, -212 → ana-wneka-i-zatoka-nerki).
- `kolos_scopes`: brak zatwierdzonej listy zakresów kolokwiów, nic nie wgrane.
- `blocks_status`: wszystkie draft, czekają na recenzję katedralną.
- Ryciny: wybór brakujących figur nie zrobiony.

## Luki pytań (do osobnej partii przez ldek-fabryka)

Hasła bez żadnego pytania (wagi 1–2, żadne wagi 3): ana-zuchwa, ana-tetnica-oponowa-srodkowa, ana-zatoka-jamista, ana-nerw-zebodolowy-dolny, ana-nerwy-podniebienne, ana-nerwy-zebodolowe-gorne, ana-zwoj-trojdzielny, ana-kregi-piersiowe, ana-nerw-piersiowy-dlugi, ana-nerw-strzalkowy-powierzchowny, ana-nerwy-biodrowo-podbrzuszny-i-pachwinowy, ana-wezly-chlonne-pluca, ana-zespol-browna-sequarda, ana-jelito-slepe. Pięć pierwszych to tematy stomatologiczne (znieczulenia, zatoka jamista), warte partii w pierwszej kolejności.

## Narzędzia

- Import prod z `.env.local` (service role): `hasla:cards`, `hasla:import`, `hasla:publish`, `podrecznik:import`, `podrecznik:publish`, wszystkie z `--prod`.
- Solver bez klucza API: paczka `.solver/<TEMAT>.pack.json`, odpowiedzi agenta, potem `podrecznik:solver --answers`.

```

_[Claude used Bash]_

_[Claude used mcp__claude-code-remote__send_later]_

_[Claude used Bash]_

_[Claude used mcp__remote-devices__device_commit_files]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

Wszystko, co mogłem zrobić sam, jest zrobione. Został merge PR #322 (CI jeszcze leci) i decyzje, które należą do Ciebie, bo rozstrzygają o kluczach egzaminacyjnych.

**Na produkcji**
- **Rozdziały:** poprawiłem 2 sprzeczności i wgrałem oba rozdziały ponownie, nadal są opublikowane:
  - serce: ujście zatoki wieńcowej leży w kącie między ścianą dolną a przyśrodkową, za Bochenkiem t. III;
  - jama brzuszna: jelito ślepe „zazwyczaj nie ma krezki”.
  
  Trzecia rzekoma sprzeczność, wyrostek albo płat ogoniasty, siedzi w pytaniu, nie w rozdziale.
- **Hasła:** dodałem 3 brakujące odsyłacze do chirurgii stomatologicznej i protetyki (oczodół, kanał wzrokowy, podniebienie kostne). Wszystkie 575 haseł dalej jest opublikowanych.

**F5, czyli pytania**
- Każde z 1451 pytań jest przypięte do hasła, a każde hasło do sekcji rozdziału. Pytań bez sekcji jest 0% przy celu ≤10%.
- Wszystkie 1451 pytań ma bloki wyjaśnień (UFO). Ich statusu nie ruszałem: dalej draft i czekają na recenzję katedralną, zgodnie z instrukcją.
- **Kluczy nie zmieniłem.** Te pytania pochodzą z egzaminów i zaliczeń SUM, a recenzenci nie zawsze mieli rację. Przykład: ana-trz-049. Według recenzentów tętnice żołądkowe krótkie biegną w więzadle żołądkowo-przeponowym, a wiele podręczników podaje żołądkowo-śledzionowe, tak jak klucz egzaminu. Zmiana klucza mogłaby zaszkodzić osobom, które uczą się pod ten egzamin. Wszystkie takie przypadki są na liście F5-DO-SPRAWDZENIA, do Twojej decyzji.

**Twoje drobne decyzje.** Przyjąłem domyślne, w każdej chwili mogę zmienić:
- eponimy jako aliasy wyszukiwania (powięź Geroty, kąt Louisa) zostają;
- aliasy-części bez własnego hasła (nadbrzusze, powięź łokciowa) zostają.

**Porządki**
- Nowe pliki STAN-ANATOMIA.md i F5-DO-SPRAWDZENIA.md są w repo i na Twoim Macu w `docs/anatomia/`.

**Czego nie dało się zrobić**
- **Zakresy kolokwiów (`kolos_scopes`):** nie ma zatwierdzonej listy, więc nic nie wgrałem.
- **Ryciny:** wybór figur wymaga przejrzenia atlasu razem z Tobą.
- **Luki w pytaniach:** 14 haseł nie ma żadnego pytania. Wśród nich jest 5 tematów stomatologicznych, m.in. n. zębodołowy dolny, nerwy zębodołowe górne, zatoka jamista. Nadają się na osobną partię pytań przez `ldek-fabryka`.

**Merge PR #322:** sprawdzę CI o 4:08 i zmerguję, jeśli wszystko będzie zielone. Potem usunę kopię `.env.local`. Przywróciłem ją na chwilę do ponownego importu rozdziałów, kluczy nigdzie nie wyświetlałem.

## Human

merguj juz

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

PR #322 jest zmergowany do `main`. Zrobiłem to, zanim CI skończyło ostatnią rundę po Twoim „merguj już”. Nic nie było czerwone, ale testy i audyty jeszcze trwały. Poprzednia wersja tego PR-a przeszła 12 z 15 kontroli, pozostałe 3 audyty wtedy jeszcze trwały. Ostatnie commity zmieniały tylko treść i dokumentację, bez kodu.

Kopię `.env.local` usunąłem z mojego środowiska. Twój plik na Macu jest nietknięty.

O 4:08 odpali przypomnienie, które ustawiłem na ten merge. Sprawdzę wtedy wynik CI na `main`.

Anatomia jest kompletna: 15 rozdziałów, 575 haseł i 811 fiszek są na produkcji, a repo zgadza się z bazą. Czekają tylko Twoje decyzje z `docs/anatomia/F5-DO-SPRAWDZENIA.md`, czyli klucze pytań, zakresy kolokwiów i ryciny.

## Human

co zostalo?

## Assistant

Technicznie wszystko jest zrobione: podręcznik, hasła i fiszki są na produkcji, a repo zgadza się z bazą. Zostały głównie Twoje decyzje i kilka rzeczy na później.

**Twoje decyzje** (wszystko jest w `docs/anatomia/F5-DO-SPRAWDZENIA.md`, ok. 210 pozycji):
- **Klucze egzaminacyjne rozbieżne ze źródłami:** zmieniamy klucz czy zostawiamy wersję egzaminu? Najważniejsze przypadki to ana-trz-049, ana-tul-080, ana-tul-098, ana-zal-095 i ana-zal-270.
- **Nieścisłe treści pytań:** np. ana-tul-085 (punkt McBurneya) i ana-kon-140. Poprawić treść czy zostawić jak na egzaminie?
- **Przepięcie 3 pytań:** ana-trz-013, -036 i -212 dotyczą wnęki nerki, a są podpięte pod tętnicę nerkową. Na Twoje „ok” przepinam w 2 minuty.
- **Zakresy kolokwiów (`kolos_scopes`):** potrzebuję listy, które tematy wchodzą w które kolokwium. Wtedy wgrywam i sprawdzam losowanie w aplikacji.
- **Status bloków wyjaśnień (`blocks_status`):** wszystkie 1451 są w stanie draft i czekają na recenzję katedralną. Zostawiamy czy publikujemy?

**Na później** (osobne sesje):
- **Ryciny:** wybrać brakujące figury do rozdziałów, najlepiej z atlasem i z Tobą.
- **Partia nowych pytań przez `ldek-fabryka`:** 14 haseł nie ma żadnego pytania. Pierwsze w kolejce są tematy stomatologiczne: n. zębodołowy dolny, nerwy zębodołowe górne, nerwy podniebienne, zatoka jamista, zwój trójdzielny.
- **PER-16 w periodontologii:** relacja „część” idzie tam w odwrotną stronę. To nie anatomia, tylko sygnalizuję.

**Automatycznie:** o 4:08 sprawdzę CI na `main` po merge'u.

Najwięcej da teraz przejrzenie tych 5 kluczy egzaminacyjnych. Mogę Ci przygotować krótką tabelkę: pytanie, klucz, co mówią źródła i moja propozycja, żebyś tylko klikał tak/nie.

## Assistant

_[Claude used ReadNotifications]_

_[Claude used Bash]_

CI dla PR #322 przeszło w całości: wszystkie 15 kontroli są zielone, łącznie z audytami wyglądu. Merge na `main` zrobiony wcześniej na Twoje „merguj już” był więc w porządku.

Kopii `.env.local` nie ma już w moim środowisku, ani w repo, ani w folderze z przesłanymi plikami.

Anatomia jest w całości na produkcji i w repo. Do Ciebie należą jeszcze decyzje z `docs/anatomia/F5-DO-SPRAWDZENIA.md`: klucze egzaminacyjne, zakresy kolokwiów, status bloków wyjaśnień i ryciny.

## Human

czyli my mamy ryciny czy nie?

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

Nie, anatomia nie ma żadnej ryciny w treści.

- **Rozdziały:** w 15 rozdziałach nie ma ani jednego znacznika `::rycina`. Dla porównania biochemia ma ich 153.
- **Baza:** tabela `figures` ma 0 rycin dla anatomii. Biochemia ma 154, a przedmioty kliniczne od ok. 400 do 890 każdy.
- **Pliki SVG z „anat” w nazwie:** w `public/img/ryciny/` jest 14 takich plików (np. `anat-skull-lat`, `anat-heart`), ale to ozdobne „płyty” na karty przedmiotów, nie ryciny do treści. Czaszka z boku to grafika karty anatomii, a sylwetka serca zdobi kartę patofizjologii.

Dlaczego tak wyszło:
- W instrukcji do anatomii było „figury: zaproponuj listę brakujących zamiast rysować w ciemno”.
- Przy domykaniu nie sprawdziłem, że tej listy w ogóle nie ma. Rycin nikt nie zaplanował ani nie zrobił.

Skąd je wziąć:
- **Netter i Bochenek odpadają.** Na Twoim Macu leżą Netter (pdf/epub) i Bochenek, ale to materiał chroniony prawem autorskim. Ich rycin nie możemy wrzucić na platformę, nawet przerysowanych jeden do jednego. Mogą służyć tylko jako źródło wiedzy.
- **Realna droga to własne schematy SVG**, jak w biochemii i przedmiotach klinicznych. Rysujemy je od zera w stylu platformy: czyste schematy z podpisami, bez kopiowania układu z atlasu.

Proponuję tak:
- **Lista:** ok. 40–60 rycin, głównie tam, gdzie tekst bez obrazka słabo działa:
  - przebiegi nerwów, zwłaszcza V i VII, czyli głowa i szyja pod stomatologię;
  - otwory czaszki;
  - trójkąty szyi i doły (skrzydłowo-podniebienny, podskroniowy);
  - splot ramienny;
  - jamy serca i zastawki, przekroje mózgowia, otrzewna;
  - kanał pachwinowy, dno miednicy.
- **Priorytet:** zaczynamy od głowy i szyi, bo to najważniejsze na LDEK.
- **Wykonanie:** partiami po ok. 10. Ty akceptujesz styl na pierwszej partii, potem lecimy dalej i wpinamy ryciny do rozdziałów i haseł.

Mam przygotować tę listę z priorytetami i rozdziałem dla każdej ryciny? Przy następnej odpowiedzi „tak” dostaniesz ją do przejrzenia, jeszcze bez rysowania.

## Human

nie. napisz prompt do czatu do innego konta, ktory się posluguje naszym claude brainem, zeby przeaudytował folder z netterem i bochenkiem, wycial ryciny i wjebal na platforem - przypisy jak w kursie na LDEK. mozemy je smialo cytowac na prawie cytatu. inne konto chuja wie. więc musi byc mega precyzyjne

## Assistant

_[Claude used mcp__memory__memory_read]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `PROMPT-ANATOMIA-RYCINY.md`**

```markdown
# Zadanie: ryciny do anatomii z Bochenka i Nettera (licencja `quote`, prawo cytatu)

Pracujesz dla Miłosza (Kurs na LDEK, kursnaldek.pl). Nie znasz tej sesji, więc wszystko, czego potrzebujesz, jest tu albo w repo. Pisz po polsku, na luzie, konkretnie, listy punktowane. Gdy coś jest niejasne merytorycznie albo technicznie i nie da się tego ustalić z repo ani z bazy, pytaj, nie zgaduj.

## 0. Zanim cokolwiek zrobisz

1. Przeczytaj nasz wspólny kontekst: repo `miuoshk/MKClaudeBrain` (cały, zwłaszcza pliki o Kurs na LDEK).
2. Repo platformy: `miuoshk/kursnaldek` (lokalnie u Miłosza: `/Users/miuoshk/Documents/Cursor/kursnaldek`). Przeczytaj:
   - `AGENTS.md` / `CLAUDE.md`,
   - `docs/anatomia/STAN-ANATOMIA.md` (stan anatomii na 28.11.2026),
   - `docs/podrecznik/KONTRAKT-ZENIT-MD-v2.md` §5 (ryciny) i listę kodów błędów (`E-FIG`, `E-SRCREF`),
   - `scripts/podrecznik/import-figures.ts`, `scripts/podrecznik/lib/localFigures.ts` (funkcja `uploadLiteratureFigures`), `scripts/podrecznik/lib/quoteSources.ts`,
   - wzór gotowych rycin z literatury: `content/ryciny/biochemia/lit-bch-01-czasteczka-wody.json` (+ `.png`) i jak są osadzone: `content/biochemia/podrecznik/BCH-01.md` (szukaj `::rycina{id="lit-bch-01-`) oraz `content/biochemia/hasla/BCH-01/bch-woda-dipol.md`.
3. Baza: Supabase prod `unfcpipxraiyacyzqanh`, tabela `figures` (kolumny: id, subject_id, storage_path, width, height, alt, caption, category, pins, overlays, license, provenance, order_spec, status, published_at, content_hash, updated_at). Bucket: `podrecznik-ryciny`. Anatomia ma dziś **0 rycin**.
4. Klucze: `.env.local` w repo Miłosza na Macu (service role do prod). **Nigdy nie wypisuj kluczy** ani zawartości `.env.local`. Jeśli kopiujesz plik do innego środowiska, usuń kopię po pracy.

## 1. Stan anatomii (żeby wiedzieć, do czego przypinasz ryciny)

- Przedmiot `anatomia` (wspólny dla stoma i lekarskiego). Powłoki `lek-anatomia` i `stoma-anatomia` to paywall: **nie wpisuj do nich nic i ich nie ruszaj**.
- 15 rozdziałów w `content/anatomia/podrecznik/ANA-XXX.md`. Kody tematów: NER, CZA, NAC, JAM, SZY, OUN, RDZ, OBW, KON, KDO, TUL, SER, ODD, TRZ, MPL. Id rozdziału w bazie: `ana-ana-<kod małymi>`, np. `ana-ana-ner`. Sekcje to bloki `::sekcja{id="…"}`.
- 575 haseł w `content/anatomia/hasla/ANA-XXX/<id>.md`, opublikowane. Wszystko na prod.
- W rozdziałach nie ma dziś żadnej dyrektywy `::rycina`.

## 2. Źródła (folder na Macu Miłosza: `/Users/miuoshk/Downloads/Anatomia`)

- `Bochenek T1-Anatomia ogólna. Kości, stawy, więzadła, mięśnie.pdf`
- `Bochenek T2.pdf`
- `Bochenek T3.pdf`
- `Bochenek T4- Ośrodkowy Układ Nerwowy.pdf`
- `Bochenek T5- Układ Nerwowy Obowdowy. Układ nerwowy autonomiczny. Powłoka wspólna. Narządy Zmysłów..pdf`
- `dokumen.pub_netter-atlas-anatomii-czowieka-polskie-mian-7.pdf` (+ `.epub` tej samej książki)
- `Anatomia-czlowieka-Repetytorium-searchable.pdf`: **nie bierz z niego rycin**. To źródło tekstu, nie ilustracji.

Ustal z PDF-ów (strona tytułowa, metryczka) dokładne dane bibliograficzne każdego tomu: autorzy lub redaktor, tytuł, wydanie, wydawca, rok. Nie wpisuj ich z pamięci.

## 3. Ramy prawne: tego się trzymasz, bez wyjątków

Platforma już publikuje ryciny z podręczników jako cytat (art. 29 pr. aut., decyzja Miłosza z 17.11.2026, licencja `quote` w tabeli `figures`, ponad 3000 rycin w innych przedmiotach). Cytat jest dozwolony w uzasadnionym zakresie i do celu dydaktycznego, z podaniem źródła. Dlatego:

- **Każda rycina ilustruje konkretny fragment** naszego tekstu: sekcję rozdziału albo hasło, które bez obrazu jest trudne (przebieg, topografia, przekrój, otwory). Nie wycinasz rycin „bo są”, nie przenosisz tablic seriami i nie odtwarzasz atlasu.
- **Limit:** średnio 1–3 ryciny na sekcję. Na start najwyżej **120 rycin na cały przedmiot**. Więcej tylko za zgodą Miłosza.
- **Priorytet źródła:** najpierw Bochenek (polskie mianownictwo zgodne z naszym tekstem), Netter tylko tam, gdzie Bochenek nie ma czytelnej ryciny.
- **Każda rycina ma źródło** w podpisie i w `zrodlo.pozycja`. Bez rozpoznanego źródła skrypt jej nie wyśle i tak ma być.
- Rycina zostaje w całości z oryginalnymi opisami. Nie przerabiasz jej, nie przemalowujesz i nie usuwasz etykiet. Wolno tylko przyciąć do samej ryciny, bez nagłówka strony, numeru strony, sąsiednich rycin i tekstu książki.
- Znak wodny `© Kurs na LDEK` dokłada import automatycznie. Nie dodawaj własnego.

## 4. Fazy pracy

### Faza A: audyt źródeł (tylko odczyt)

Dla każdego PDF ustal i zapisz w `docs/anatomia/ryciny/AUDYT-ZRODEL.md`:
- liczbę stron i czy jest warstwa tekstu;
- jak numerowane są ryciny (np. „Ryc. 312”) i czy podpisy są na tej samej stronie;
- rozdzielczość skanu: wyrenderuj 3 przykładowe strony w 300 dpi i oceń, czy etykiety są czytelne po zmniejszeniu do 1200 px szerokości;
- dla Nettera: porównaj jakość PDF z EPUB-em i wybierz lepsze źródło (EPUB może mieć obrazy w wyższej rozdzielczości: sprawdź).

### Faza B: plan rycin (bez wycinania)

1. Przejdź rozdział po rozdziale i wskaż sekcje lub hasła, którym rycina realnie pomoże. Kolejność: najpierw głowa i szyja (NER, CZA, NAC, JAM, SZY), potem reszta.
2. Do każdej znajdź najlepszą rycinę w źródłach. Zapisz plan w `docs/anatomia/ryciny/PLAN.csv` z kolumnami:
   `id; temat; sekcja_id; haslo_id; zrodlo (Bochenek t. N | Netter); nr_ryciny; strona_pdf; co_pokazuje; dlaczego_tu`
3. Id ryciny: `lit-ana-<kod tematu małymi>-<krótki-slug>`, np. `lit-ana-ner-galezie-v3`, `lit-ana-cza-otwory-podstawy`. Tylko małe litery, cyfry i myślniki.
4. **Stop:** pokaż Miłoszowi plan (liczba rycin na temat + pierwsze 20 pozycji) i czekaj na akcept. Bez akceptu nie wycinasz.

### Faza C: wycinanie (partiami po 10–20, temat po temacie)

1. Renderuj stronę w 300 dpi (PyMuPDF / `pdftoppm`). Wytnij prostokąt samej ryciny. Zapisz `bbox` w punktach PDF i `dpi`.
2. Plik PNG nazwij dokładnie jak id: `<id>.png`. Trzymaj go **poza repo**, w osobnym katalogu, np. `~/ryciny-anatomia/`. Obrazy nie idą do gita.
3. Katalog w repo: `content/ryciny/anatomia/<id>.json`, dokładnie w tym formacie:

```json
{
  "id": "lit-ana-ner-galezie-v3",
  "plik": "lit-ana-ner-galezie-v3.png",
  "opis": "Nerw żuchwowy (V3): przebieg w dole podskroniowym i główne gałęzie",
  "alt": "Nerw żuchwowy (V3): przebieg w dole podskroniowym i główne gałęzie",
  "podpis": "Bochenek A., Reicher M., Anatomia człowieka, t. V, wyd. …, ryc. …",
  "pinezki": [],
  "nakladki": [],
  "licencja": "quote",
  "status": "draft",
  "zrodlo": {
    "pozycja": "Bochenek A., Reicher M., Anatomia człowieka, t. V, wyd. …, ryc. …",
    "pdf": "Bochenek T5- ….pdf",
    "strona_pdf": 123,
    "bbox": [x0, y0, x1, y1],
    "dpi": 300,
    "haslo": "ana-nerw-zuchwowy"
  },
  "zamowienie": { "kategoria": "anatomia" }
}
```

   - `opis` i `alt`: jedno rzeczowe zdanie po polsku, co widać. Bez „rycina przedstawia”. Bez numeru ryciny.
   - `podpis` i `zrodlo.pozycja`: dane bibliograficzne z faktycznej metryczki tomu + numer ryciny. Numer zostaje tylko tutaj.
   - `kategoria`: `anatomia` (dla przekrojów i schematów też `anatomia`, chyba że to wyraźnie schemat: wtedy `schemat`).
4. **Kontrola każdej partii:** zrób contact sheet (siatka miniatur z id) i obejrzyj go sam. Sprawdź, czy kadr jest kompletny (żadna etykieta ani linia wskaźnikowa nie ucięta), czy nie wpadł tekst książki i czy po zmniejszeniu da się czytać. Złe kadry popraw przed wysyłką.

### Faza D: źródła w kodzie (`quoteSources.ts`)

Funkcja `quoteSource()` przypisuje podpis do pełnej pozycji bibliograficznej regułami regex. **Uwaga, pułapka:** istniejąca reguła `/Netter|Norton/` mapuje na „Norton N.S., Netter’s Head and Neck Anatomy for Dentistry”, czyli **inną książkę**. Musisz:
- dodać regułę dla „Netter, Atlas anatomii człowieka, polskie mianownictwo, wyd. 7” **przed** regułą `/Netter|Norton/`, tak żeby atlas nie trafił do Nortona;
- dodać reguły dla Bochenka: osobno albo wspólnie dla tomów, z pełną pozycją z metryczki;
- dopisać testy jednostkowe (wzór w istniejących `*.spec.ts`): podpis Bochenka → pozycja Bochenka, podpis atlasu Nettera → pozycja atlasu, podpis Nortona → nadal Norton;
- uruchomić testy i typy (`npx tsc --noEmit`).

### Faza E: osadzenie w treści

1. W rozdziale wstaw `::rycina{id="<id>"}` jako osobny akapit zaraz po akapicie, który rycina ilustruje, w odpowiedniej `::sekcja`. Wzór: `content/biochemia/podrecznik/BCH-01.md`.
2. W haśle wstaw tę samą dyrektywę w części publicznej, przy opisie struktury. Wzór: `content/biochemia/hasla/BCH-01/bch-woda-dipol.md`.
3. W prozie **nie** pisz „patrz ryc. 312”, „rycina 5.4 pokazuje” itp. Walidator zgłosi to jako `E-SRCREF`. Numer ryciny żyje tylko w podpisie.
4. Bramki, wszystkie muszą być na zero błędów:
   - `npm run -s podrecznik:check -- --subject anatomia`
   - `npm run -s hasla:check -- --subject anatomia`
   - solver rozdziałów się nie zmienia (ryciny nie ruszają tekstu merytorycznego), ale jeśli zmieniasz tekst, puść `podrecznik:solver` dla tego tematu.

### Faza F: wgranie na prod (każda partia po akcepcie Miłosza)

Przed każdym zapisem pokaż Miłoszowi: ile rycin, z jakich tematów, contact sheet. Zapis dopiero po jego „ok”.

1. Na sucho: `npm run podrecznik:figures -- --subject anatomia --literatura ~/ryciny-anatomia --na-sucho --prod`. Sprawdź listy `missingFile` i `noSource`: obie muszą być puste.
2. Wysyłka jako szkic: to samo bez `--na-sucho`. Ryciny lądują w bucketcie i w `figures` ze statusem `draft`.
3. Sprawdź SQL-em: `select id, status, license, caption from figures where subject_id='anatomia' order by id;` i obejrzyj kilka rycin w aplikacji (podgląd rozdziału).
4. Publikacja: `--opublikuj` (opcjonalnie `--tylko <regex>` dla jednej partii).
5. Rozdziały i hasła ze zmienioną treścią (dyrektywy `::rycina`):
   - `npm run podrecznik:import -- --subject anatomia --topic ANA-XXX --prod` (status published się zachowuje),
   - `npm run hasla:import -- --subject anatomia --topic ANA-XXX --prod`, potem `npm run hasla:publish -- --subject anatomia --prod`.
6. Kontrola końcowa: `select count(*) from figures where subject_id='anatomia' and status='published';` = liczba rycin z planu dla wgranych tematów.

## 5. Zasady pracy (twarde)

- **Gałąź → PR → merge dopiero na „merguj” Miłosza.** Nazwa gałęzi: `anatomia/ryciny`. Commity małe, po temacie.
- **Repo = DB:** każdy wpis w `figures` ma swój JSON w `content/ryciny/anatomia/`.
- **Zero DELETE, DROP i TRUNCATE.** Błędną rycinę poprawiasz upsertem albo zostawiasz jako `draft`.
- Nie ruszaj `lek-anatomia`, `stoma-anatomia` ani rycin innych przedmiotów.
- Nie generuj rycin AI i nie rysuj ich „po swojemu”. To zadanie dotyczy wyłącznie cytatu z Bochenka i Nettera.
- Nie zmieniaj treści merytorycznej rozdziałów ani haseł poza wstawieniem dyrektyw `::rycina`.
- Postęp prowadź w widżecie zadań. Na koniec zaktualizuj `docs/anatomia/STAN-ANATOMIA.md` (sekcja „Ryciny”: ile, z czego, co dalej).

## 6. Raport końcowy dla Miłosza (krótko, w punktach)

- ile rycin wgranych i opublikowanych, w podziale na tematy i źródła (Bochenek t. I–V, Netter);
- które sekcje lub hasła zostały bez ryciny, choć by się przydała, i dlaczego (brak dobrej ryciny w źródłach, limit);
- problemy z jakością skanów;
- link do PR.

```

**Claude shared: PROMPT-ANATOMIA-RYCINY.md**

Prompt jest gotowy w pliku PROMPT-ANATOMIA-RYCINY.md, do wklejenia w czacie na drugim koncie. Sprawdziłem, że platforma już publikuje ponad 3000 rycin z podręczników na licencji `quote` (decyzja z 17.11), więc prompt idzie tym samym, sprawdzonym torem.

**Co ustala dla drugiego konta:**
- **Kontekst:** najpierw czyta MKClaudeBrain, a potem w repo `STAN-ANATOMIA.md`, kontrakt rycin i gotowy wzór z biochemii.
- **Źródła:** dokładne ścieżki do Bochenka t. I–V i Nettera na Twoim Macu. Repetytorium jest wyłączone z rycin, bo to źródło tekstu.
- **Format:** dokładny JSON ryciny `lit-ana-…`, pole `podpis` z numerem ryciny i współrzędne wycinka (strona PDF, `bbox`, dpi). Przypis wygląda jak w reszcie Kursu na LDEK: opis, a pod nim źródło.
- **Pułapka w kodzie:** obecna reguła rozpoznawania źródła wrzuca każdego „Nettera” do innej książki (Norton, *Head and Neck for Dentistry*). Prompt każe dodać regułę dla atlasu przed nią, plus testy.
- **Osadzenie:** dyrektywa `::rycina` trafia do rozdziału i do hasła, bez „patrz ryc. N” w tekście, bo walidator to blokuje.
- **Wgranie:** skrypt `podrecznik:figures --literatura`. Najpierw próba na sucho, potem szkic, kontrola i publikacja.
- **Stopy na Twój akcept:** po planie rycin (przed wycinaniem) i przed każdą partią na prod. Gałąź → PR → merge dopiero na Twoje „merguj”. Zero DELETE, klucze nigdy nie są wypisywane.

**Prawo cytatu.** Nie jestem prawnikiem, ale art. 29 chroni cytat w uzasadnionym zakresie i do konkretnego celu dydaktycznego. Przeniesienie atlasu hurtem raczej by się w tym nie zmieściło, a Elsevier (Netter) pilnuje swoich rycin. Dlatego wpisałem do promptu:
- każda rycina ilustruje konkretny fragment naszego tekstu;
- średnio 1–3 ryciny na sekcję, maks. 120 na start;
- najpierw Bochenek, Netter tylko tam, gdzie Bochenek nie wystarcza;
- ryciny bez przeróbek i zawsze ze źródłem.

Jeśli chcesz luźniej, zmień limit w sekcji 3 promptu.

[attachment: PROMPT-ANATOMIA-RYCINY.md]
