# Fizjologia STO: poprawki kluczy i karta „Doczytaj w podręczniku” (05.12.2026)

Ciąg dalszy raportu `2026-12-05-fizjologia-sto-audyt-i-wsad.md`. Zlecenie Darka (czat projektu):
- „jawnie przestarzałe – uzupełniasz nową wiedzą, reszta Górski i Traczyk”;
- „ESC 2024 – jak najbardziej, tam gdzie są z tego pytania”;
- nowe pytania mają mieć kartę „Doczytaj w podręczniku” i hasła, jak w przedmiotach zrobionych już po nowemu; stare też, jeśli ich nie mają.

## 1. Klucze i brzmienia (34 pytania, wszystkie na produkcji)

Zasada: klucz wg Górskiego i Traczyka. Gdy książka jest jawnie przestarzała, obowiązuje wiedza aktualna. Klasyfikacja ciśnienia tętniczego wg ESC 2024: niepodwyższone < 120/70, podwyższone 120–139/70–89, nadciśnienie ≥ 140/90 mm Hg. Kategorii sprzed 2024 („optymalne”, „wysokie prawidłowe”) nie używamy.

Każda zmiana ma wpis w `question_edits` (`editor_role='batch'`, `changes.source='FIZSTO-poprawki-kluczy-2026-12-05'`, `changes.before` = pełny stary wiersz), więc da się ją cofnąć. Kontrola: md5 tekstu, opcji, klucza i bloków w bazie zgadza się z plikiem patcha (32/32). Pole `explanation` w SBA przerenderował trigger.

| Pytanie | Zmiana | Klucz |
|---|---|---|
| kol-001 | „tysiące wielojądrowych komórek” → P (G 101) | a → a,c |
| kol-027 | zdublowane „–90 mV” → „od –60 do –80 mV” F (T 60) | b,c → b |
| kol-056 | „tymocyty kory grasicy… odporne na kortyzol” F (T 295) | bez zmian |
| kol-082 | protrombina → P (lista czynników agregujących, T 318) | d,e → c,d,e |
| kol-086 | przestarzałe podtypy M → M1/M3/M5 → IP₃+DAG, M2/M4 → ↓cAMP (wiedza aktualna) | d → a,b,d |
| kol-134, kol-135 | płuco w wydechu podąża za opłucną ścienną → P (G 175) | a,b → a,b,c |
| kol-148 | „pojemność minutowa płuc” → „wentylacja minutowa płuc” (T 410) | bez zmian |
| kol-166, kol-167 | pęczek Hisa 2,5–4 m/s → F (pęczek 1–2 m/s, Purkinje 2–4; G 139, T 339) | b,c → b |
| kol-231 | insuliny → inuliny, P (G 270) | a → a,c |
| kol-237 | insulina → inulina; „ani wchłaniana, ani wydzielana” → P (T 482) | c,d → b,c,d |
| kol-239 | amoniak → kwas moczowy (organiczny), F (T 491) | bez zmian |
| kol-254 | „K⁺ w kanaliku bliższym” (G 272) | bez zmian |
| kol-256 | podpunkt a przeredagowany na jednoznacznie błędny | c → a,c |
| kol-263 | „przy braku / w obecności wazopresyny” (T 487, 490) | bez zmian |
| kol-278 | „aktywuje kolipazę” → „aktywuje enterokinazę”, F | bez zmian |
| kol-282 | nerw sromowy jako droga aferentna → P (T 450, ryc. 242) | c → a,c |
| kol-284 | „wyłącznie na języku”, F (G 243) | bez zmian |
| kol-295 | „wyłącznie na języku” F; „efektor: mięśnie gładkie” → F (G 243) | a,b,c → b,c |
| kol-289 | CCK hamuje motorykę i wydzielanie żołądkowe → P (G 253 + wiedza aktualna; T 452 uznany za przestarzały) | b,c,d → a,b,c,d |
| kol-314, kol-343 | „trawienie” witamin → „wchłanianie” | bez zmian |
| kol-316 | bilans snu i czuwania → P (G 188) | b,c,d,e → a,b,c,d,e |
| kol-317 | „gruczoły błony śluzowej żołądka” (G 251) | bez zmian |
| kol-330 | PPM „uwzględnia rytm dobowy” → F (G 188) | a,b,c,d,e → a,b,c,e |
| kol-352 | literówki liczebników I–IV; IV okres F (T 510) | bez zmian |
| kol-078 (P/F) | ESC 2024: „ciśnienie podwyższone” | d,e → a,c,d,e |
| kol-078-m1 | ESC 2024, opcje wymienione | bez zmian |
| exam-948, exam-923, cx-374 | ESC 2024: „niepodwyższone”, opcje i bloki przebudowane | bez zmian |
| exam-227 | „16–20 000 Hz” → „20–20 000 Hz” (T 155) | bez zmian |
| cx-373 (nowe) | lewogram „od 0° do −90°” → „od −30° do −90°” (T 347, ryc. 174) | bez zmian |

Sprawdzone i pozostawione (klucz zgodny z Górskim): exam-865 (SAR pobudzane przez histaminę i serotoninę, G s. 184) i exam-687 (największą pojemność buforową ma bufor hemoglobinowy, G).

Uwagi do ewentualnych odwołań:
- kol-166/167: Górski ma przypis „niektóre źródła podają 2–4 m/s”.
- kol-082: P wynika z listy Traczyka; współcześnie płytki pobudza trombina, a nie protrombina.
- kol-148: podpunkty d i e mówią teraz prawie to samo.
- MCQ `-m1` do zmienionych P/F sprawdzone: żaden nie przeczy nowym kluczom.

## 2. „Doczytaj w podręczniku” i hasła

Stan przed: sekcje rozdziałów PHYS-S1…S9 i PHYS-CX miały puste `concept_ids`, więc karta działała tylko dla 105 pytań z bezpośrednim `question_ids`. Nowe pytania nie miały haseł. Mechanizm: RPC `chapter_sections_for_questions` łączy pytanie z sekcją przez `question_concepts` (primary/transfer) i `chapter_sections.concept_ids`.

Zrobione:
- **Hasła nowych pytań:** 1230 pytań → 2532 powiązania `question_concepts` (`transfer`, waga 0.15, `source='manual'`, czyli tak jak w imporcie haseł), 1–4 hasła na pytanie. Hasło główne trafia do `pytania_glowne` w pliku hasła. Przypisywały je agenty per temat. 133 pytania bez dobrego hasła we własnym temacie przeszły drugie przypisanie z hasłami wszystkich tematów (np. pytania S3 o potencjał czynnościowy → hasła S1). md5 par pytanie–hasło: baza = pliki.
- **Hasła sekcji:** wszystkie 105 sekcji ma `concept_ids` (826 powiązań). Hasło domowe wybrał agent, uzupełnienie dało dopasowanie słownikowe jak w `podrecznik:link`, a szum (hasła w ponad 4 sekcjach) jest przycięty. Każde z 539 haseł ma co najmniej jedną sekcję. Ręcznie: S3 `potencjal-czynnosciowy-i-przewodzenie` ← hasła S1, S2 `termoregulacja-i-cisnienie` ← termoregulacja i homeostaza, S7 `plyny-i-elektrolity` ← przestrzenie wodne i bilans.
- **Wynik (zapytanie jak RPC):** Doczytaj działa dla 1558/1558 starych i 1230/1230 nowych pytań PHYS.
- **Repo aplikacji:** PR miuoshk/KursNaLDEK#384 (gałąź `fizjologia-sto-hasla-doczytaj`, tylko `content/fizjologia`): frontmatter 457 haseł i atrybut `hasla=` w 105 sekcjach. Bez tego kolejny import z repo nadpisałby bazę. `hasla:check`: 0 błędów.

„Odniesienie w wyjaśnieniach do podręcznika”: żaden przedmiot nie wstawia linku do podręcznika w tekst wyjaśnienia. Odniesieniem są chipy haseł i karta Doczytaj pod wyjaśnieniem. Nowe pytania mają teraz jedno i drugie.

## 3. Brakujące hasła (do fabryki haseł)

32 pytania mają hasło zastępcze, bo w liście nie ma właściwego (Doczytaj i tak działa, przez najbliższe hasło):
- Serotonina (5-HT): synteza, receptory, funkcje (4): exam-771, exam-830, kol-470, exam-1104
- Cytokiny (IL, TNF-α, LIF) (4): exam-686, exam-696, kol-425, kol-425-m1
- Immunoglobuliny: klasy, budowa, funkcje (3): exam-685, kol-447, kol-447-m1
- Istota szara i biała, rodzaje włókien (2): kol-452, kol-452-m1
- Po 1 pytaniu:
  - kinaza białkowa A (exam-751)
  - kierunek przewodzenia (exam-918)
  - reakcje antygen–przeciwciało (exam-660)
  - lepkość krwi (exam-975)
  - fagocytoza i opsonizacja (exam-1072)
  - płyny infuzyjne (kol-427)
  - wstrząs rdzeniowy (exam-733)
  - receptory dopaminowe (exam-734)
  - skład włókien nerwów (exam-760)
  - budowa kory mózgu (exam-1112)
  - rdzeń kręgowy: korzenie (kol-469)
  - melanopsyna (exam-618)
  - hiperkapnia (exam-850)
  - bloki przewodzenia w EKG (exam-901)
  - zjawisko Bowditcha (exam-944)
  - krążenie skórne (exam-973)
  - klirens wolnej wody (exam-691)
  - siły Starlinga w naczyniach okołokanalikowych (exam-1155)
  - transport przez łożysko (kol-534-m1)

Drobna niespójność treści: sedno haseł `phys-uklady-buforowe-krwi` i `phys-bufor-wodoroweglanowy` mówi, że największą pojemność ma bufor wodorowęglanowy (ok. 50%). Górski i rozdział wskazują hemoglobinowy. Hasła do poprawy przy najbliższym przeglądzie.

## 4. RLS

Tabela `public.backup_imm_questions_20261129` (kopia immunologii, 2663 wiersze) ma wyłączone RLS i jest czytelna przez publiczny klucz anon. Wyjaśnione Darkowi; poprawka (`ENABLE ROW LEVEL SECURITY`) czeka na jego zgodę.
